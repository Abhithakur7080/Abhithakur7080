# 🌐 System Design: How DNS Works & Distributed Name Resolution

A complete technical reference and interview study guide covering the 10-step DNS lookup lifecycle, recursive vs. authoritative nameservers, multi-tier DNS caching, TTL trade-offs, DNS load balancing, and security hardening.

---

## 🏛️ High-Level Architecture Overview

<div align="center">
  <img src="./how-dns-works.png" alt="How DNS Works Architecture Cheat Sheet" width="100%" />
</div>

---

## 🔍 1. The 10-Step DNS Resolution Process

When a user enters `www.example.com` into their browser, DNS resolves it to an IP address (`93.184.216.34`) through a strict hierarchy:

1. **User Query**: User enters `www.example.com` in the browser.
2. **Browser Cache Check**: Browser inspects its internal DNS cache first.
3. **Operating System Cache Check**: On a miss, the query goes to the OS stub resolver and local `hosts` file.
4. **Local DNS Resolver Query**: On an OS miss, the packet goes to the **Recursive DNS Resolver** (ISP or `1.1.1.1` / `8.8.8.8`).
5. **Root DNS Server Query**: On a resolver miss, it queries one of the **13 logical Root Server clusters** (`.`). The Root server returns a referral to the `.com` TLD server.
6. **TLD Server Query**: The resolver queries the `.com` **Top-Level Domain (TLD)** server, which returns the NS referral for the domain's authoritative provider.
7. **Authoritative DNS Query**: The resolver queries the domain's **Authoritative Nameserver** (e.g., AWS Route 53, Cloudflare).
8. **IP Address Retrieval**: The Authoritative server returns the definitive `A` (IPv4) or `AAAA` (IPv6) IP record along with its **TTL**.
9. **Response Caching**: The recursive resolver caches the result for the TTL duration and sends the IP back to the client.
10. **Website Access**: The browser initiates a TCP + TLS handshake with the returned IP (`93.184.216.34:443`) to fetch the website.

```mermaid
sequenceDiagram
    autonumber
    actor User as Client (Browser + OS Cache)
    participant Resolver as Recursive Resolver (1.1.1.1)
    participant Root as Root DNS (13 Clusters .)
    participant TLD as TLD Server (.com)
    participant Auth as Authoritative DNS (Route 53)
    participant Origin as Web Server (93.184.216.34)

    User->>Resolver: Query www.example.com (Browser/OS cache miss)
    Resolver->>Root: Ask for www.example.com
    Root-->>Resolver: Referral → .com TLD server IP
    Resolver->>TLD: Ask for www.example.com
    TLD-->>Resolver: Referral → Authoritative NS IP
    Resolver->>Auth: Ask for www.example.com
    Auth-->>Resolver: Answer: 93.184.216.34 (TTL = 300s)
    Resolver-->>User: Return 93.184.216.34 (Cached by TTL)
    User->>Origin: TCP + TLS Handshake → HTTPS GET /
```

---

## 🔄 2. Recursive vs. Authoritative DNS Servers

| Aspect | Recursive DNS Server ("The Fetcher") | Authoritative DNS Server ("The Source of Truth") |
| :--- | :--- | :--- |
| **Role** | Intermediary that fetches answers on behalf of the client | Final repository storing official zone files for a domain |
| **Data Stored** | Cached responses with remaining TTL timers | Master records (`A`, `AAAA`, `CNAME`, `MX`, `TXT`, `NS`) |
| **Resolution Scope** | Walks the entire Root → TLD → Authoritative tree | Answers ONLY for domains it explicitly owns |
| **Operators / Examples** | ISPs, Cloudflare (`1.1.1.1`), Google (`8.8.8.8`), Quad9 | AWS Route 53, Cloudflare Authoritative DNS, NS1, GoDaddy |

---

## ⚡ 3. DNS Caching Tiers & TTL (Time-To-Live)

### Where DNS Caching Occurs:
1. **Browser Cache**: Fastest lookup inside browser memory for recently accessed tabs/domains.
2. **OS Stub Resolver Cache**: Maintains system-wide lookup cache shared across applications.
3. **Recursive Resolver Cache**: Served to thousands/millions of end users behind an ISP or public resolver, dramatically lowering traffic to Root/TLD tiers.

### TTL Trade-Offs:
- **Short TTL (e.g., `60s`)**: Essential before migrations, blue-green cutovers, or active failover; increases query volume to authoritative servers.
- **Long TTL (e.g., `86400s` / 24h)**: Maximizes cache hit rate and reduces resolution latency, but causes slow global propagation if an origin IP changes unexpectedly.

---

## ⚖️ 4. DNS-Based Load Balancing

| Strategy | How It Works | Best Used For |
| :--- | :--- | :--- |
| **Round-Robin DNS** | Rotates the order of returned IP records per query | Basic horizontal distribution across server pools |
| **Geolocation Routing** | Inspects requester region and returns nearest regional IP | Multi-region global apps & data-residency compliance |
| **Failover DNS** | Runs active health checks; removes unhealthy IPs automatically | Active-passive disaster recovery & high availability |
| **BGP Anycast DNS** | Announces identical IP across global PoPs; BGP routes to closest node | Global low-latency DNS & DDoS absorption (`1.1.1.1`) |

---

## 🛡️ 5. Common DNS Security Threats & Mitigations

| Attack Vector | Mechanism | Standard Mitigation |
| :--- | :--- | :--- |
| **DNS Spoofing / Cache Poisoning** | Injects forged IP records into resolver cache to hijack traffic | **DNSSEC** (cryptographically signs records for chain-of-trust validation) |
| **DDoS / Amplification** | Floods authoritative/recursive DNS nodes until domains fail | **BGP Anycast**, distributed edge load balancing, and rate limiting |
| **Man-in-the-Middle (MitM)** | Intercepts plaintext UDP port 53 DNS traffic in transit | **DoH (DNS-over-HTTPS, TCP 443)** or **DoT (DNS-over-TLS, TCP 853)** |
| **NXDOMAIN Floods** | Bombards resolvers with random non-existent subdomains to bypass cache | **Response Rate Limiting (RRL)** and managed DNS Firewalls |

---

## 📁 Repository Links
- **LinkedIn Post Copy**: [`../linkedin/posts/how-dns-works.md`](../linkedin/posts/how-dns-works.md)
- **High-Res Architecture Infographic**: [`./how-dns-works.png`](./how-dns-works.png)
- **Previous Guide (IP Addresses)**: [`./ip-addresses.md`](./ip-addresses.md)
