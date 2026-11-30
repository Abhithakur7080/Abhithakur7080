# 🌐 System Design: IP Addressing & Network Routing

A comprehensive technical reference and interview guide covering IP addressing, IPv4 vs. IPv6, RFC 1918 private subnets, NAT/PAT gateways, IP-based load balancing, and DNS resolution at enterprise scale.

---

## 🏛️ High-Level Architecture Overview

<div align="center">
  <img src="./ip-addresses.gif" alt="IP Addressing & Routing Architecture Diagram" width="100%" />
</div>

> **Diagram Flow**:
> 1. **Client Device (`192.168.1.42`)** initiates a connection from a private local network.
> 2. **NAT Gateway / Home Router (`203.0.113.19`)** performs Port Address Translation (PAT) and issues a DNS query.
> 3. **DNS Anycast (`1.1.1.1` / `8.8.8.8`)** resolves the domain to the nearest edge IP via BGP routing.
> 4. **Cloud Load Balancer (`198.51.100.8`)** terminates TLS and inspects L4 (IP/port) or L7 (HTTP headers/paths).
> 5. **Private VPC Cluster (`10.0.1.15`)** receives internal traffic in an isolated subnet with zero public internet exposure.
> 6. **Database Tier (`10.0.2.80`)** handles queries in a strictly isolated subnet with no direct egress/ingress to the web.

---

## 🎯 1. How Do IPv4 and IPv6 Addresses Differ?

| Feature | IPv4 | IPv6 |
| :--- | :--- | :--- |
| **Address Length** | 32 bits (4 bytes) | 128 bits (16 bytes) |
| **Address Space** | $\approx 4.29 \times 10^9$ (~4.3 Billion) | $\approx 3.4 \times 10^{38}$ (~340 Undecillion) |
| **Notation Format** | Dotted Decimal: `192.168.1.1` (0–255) | Hexadecimal Colon-separated: `2001:0db8:85a3::8a2e:0370:7334` |
| **Configuration** | Manual or DHCP | DHCPv6 or Stateless Address Auto-Configuration (SLAAC) |
| **Header Size** | 20–60 bytes (variable length) | Fixed 40 bytes (faster hardware parsing) |
| **Security** | IPSec is optional (added as an add-on) | IPSec support is built directly into the standard |
| **Packet Fragmentation**| Performed by both host and intermediate routers | Performed strictly by the sending host (PMTUD) |

### 💡 Interview Tip:
*“IPv4 has a 32-bit address space which is virtually exhausted. IPv6 solves this with a 128-bit space ($3.4 \times 10^{38}$ addresses), while optimizing network performance through fixed-length headers, eliminating router fragmentation, and embedding native IPSec encryption.”*

---

## 🔒 2. Why Do We Need Private IPs in System Design?

Private IP addresses are non-routable over the public internet, defined under **RFC 1918**:

- **Class A**: `10.0.0.0` to `10.255.255.255` (`10.0.0.0/8` — 16.7M hosts)
- **Class B**: `172.16.0.0` to `172.31.255.255` (`172.16.0.0/12` — 1M hosts)
- **Class C**: `192.168.0.0` to `192.168.255.255` (`192.168.0.0/16` — 65K hosts)

### Why Private IPs Are Critical in Distributed Systems:
1. **Address Conservation**: Millions of enterprises can use `10.0.1.15` simultaneously within their private VPCs without collision.
2. **Security Perimeter Isolation**: Internal microservices, caching layers (Redis), and databases (PostgreSQL, MongoDB) must NEVER have public IP addresses assigned. This removes 90%+ of external attack surfaces.
3. **Cost Efficiency**: Public IPv4 addresses on cloud providers (AWS, GCP, Azure) incur hourly charges. Private IPs are free.

---

## 🔄 3. How Does NAT (Network Address Translation) Work?

NAT bridges the boundary between private internal subnets and the public internet.

```
[ Private Client: 192.168.1.42:51200 ]
                  │
                  ▼ (Internal LAN)
┌──────────────────────────────────────────────┐
│ NAT Gateway (Public IP: 203.0.113.19)        │
│ Translation Table:                           │
│ 192.168.1.42:51200 <---> 203.0.113.19:62001  │
└──────────────────────────────────────────────┘
                  │
                  ▼ (Public Internet)
[ Destination Web Server: 198.51.100.8:443 ]
```

### Key Functions of NAT:
- **Port Address Translation (PAT / NAPT)**: Maps thousands of internal private IP sockets to one public Elastic IP by assigning distinct source ports (`62001`, `62002`).
- **Security by Default**: State tracking permits outbound traffic responses while blocking unsolicited inbound connection attempts from the public internet.
- **Enterprise Use**: In cloud architectures (AWS VPC), worker nodes in private subnets reach external package repos or third-party APIs through a managed NAT Gateway located in a public subnet.

---

## ⚖️ 4. IP-Based Load Balancing: L4 vs. L7

Load balancing routes incoming traffic across backend server pools using IP addresses at multiple OSI layers:

### 1. DNS Load Balancing & BGP Anycast
- **Geo-DNS**: Returns different IP addresses based on the client’s geographic location (e.g., US client gets US IP, European client gets EU IP).
- **Anycast BGP**: The same single IP address is advertised from multiple Points of Presence (PoPs) globally. Internet routing protocols (BGP) automatically steer users to the topologically closest datacenter.

### 2. Layer 4 Load Balancing (Transport Layer)
- **Protocol**: TCP / UDP.
- **Routing Decision**: Based purely on source/destination **IP addresses** and **Port numbers**.
- **Performance**: Extremely fast (millions of requests per second); no inspection of payload data.
- **Example**: AWS Network Load Balancer (NLB), HAProxy (TCP mode), IPVS.

### 3. Layer 7 Load Balancing (Application Layer)
- **Protocol**: HTTP, HTTPS, gRPC, WebSockets.
- **Routing Decision**: Inspects HTTP headers, cookies, URL paths, and hostnames.
- **Features**: SSL/TLS offloading, path-based microservice routing (`/api/users` vs. `/api/orders`), sticky sessions.
- **Example**: AWS Application Load Balancer (ALB), NGINX, Envoy Proxy.

---

## 🔍 5. The DNS-to-IP Resolution Chain in Large-Scale Systems

Before any IP packet can be routed, the domain name must resolve to an IP:

```mermaid
sequenceDiagram
    autonumber
    actor Client as Browser / Mobile App
    participant Resolver as Recursive DNS Resolver (ISP / 1.1.1.1)
    participant Root as Root DNS Server (.)
    participant TLD as TLD DNS Server (.com)
    participant Auth as Authoritative DNS (Route 53)
    participant Edge as Load Balancer VIP (198.51.100.8)

    Client->>Resolver: Query "api.netflix.com"
    Note over Resolver: Check local DNS cache (TTL)
    Resolver->>Root: Query Root server (.)
    Root-->>Resolver: Referral to .com TLD server
    Resolver->>TLD: Query .com TLD server
    TLD-->>Resolver: Referral to Authoritative Nameserver
    Resolver->>Auth: Query Authoritative DNS for "api.netflix.com"
    Auth-->>Resolver: Return A (IPv4) / AAAA (IPv6) Record
    Resolver-->>Client: Return IP: 198.51.100.8 (Cached)
    Client->>Edge: Establish TCP / TLS Handshake to 198.51.100.8
```

---

## 💡 System Design Interview Cheat Sheet

| Question | Recommended Interview Answer |
| :--- | :--- |
| **How to secure databases in a cloud architecture?** | Place DBs in private subnets with RFC 1918 private IPs (`10.0.2.x`). Allow zero direct internet routing. Ingress only via Security Groups from application servers. |
| **How to reduce global latency for international users?** | Implement **BGP Anycast routing** on edge load balancers/CDNs so a single IP routes traffic to the nearest global Point of Presence (PoP). |
| **How does a system scale beyond IPv4 limits?** | Implement dual-stack networking (IPv4 + IPv6), utilize internal private IP subnets with NAT/PAT gateways, and assign public IPv4 only to edge ingress points. |
| **When to pick L4 vs. L7 load balancers?** | Pick **Layer 4** for high-throughput, latency-critical systems (video streaming, gaming, raw TCP/UDP). Pick **Layer 7** for microservices requiring content-based routing, header authentication, or TLS termination. |

---

## 📁 Repository Links
- **LinkedIn Post Ready Copy**: [`../linkedin/posts/ip-addresses.md`](../linkedin/posts/ip-addresses.md)
- **High-Res Static Diagram**: [`./ip-addresses.png`](./ip-addresses.png)
- **Animated Flow Diagram**: [`./ip-addresses.gif`](./ip-addresses.gif)
- **Client-Server Architecture Guide**: [`./client-server-model.md`](./client-server-model.md)
