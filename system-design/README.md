# 🏛️ System Design & Distributed Architecture

Welcome to the **System Design** repository index. This directory contains detailed technical deep dives, architectural blueprints, and interview preparation guides.

---

## 📚 Topics & Modules

| Module | Topic | Key Concepts | Status |
| :--- | :--- | :--- | :--- |
| **01** | [**Client-Server Model & Scalability**](./client-server-model.md) | Request-Response, DNS, Load Balancing, 4-Tier Caching, Stateless vs Stateful, WebSockets, Security Mitigations | ✅ Completed |
| **02** | [**IP Addresses & Network Routing**](./ip-addresses.md) | IPv4 vs. IPv6, RFC 1918 Private IPs, NAT/PAT Gateways, L4 vs. L7 Load Balancing, DNS Resolution Chain | ✅ Completed |
| **03** | [**How DNS Works & Name Resolution**](./how-dns-works.md) | 10-Step Resolution Flow, Recursive vs. Authoritative, 3-Tier Caching, TTL, DNS Load Balancing, DNSSEC / DoH | ✅ Completed |
| **04** | [**Forward Proxy vs. Reverse Proxy**](./forward-vs-reverse-proxy.md) | Client Anonymity vs. Origin Shield, SSL Termination, DDoS Mitigation, Load Balancing, Cloudflare vs. NGINX vs. HAProxy | ✅ Completed |
| **05** | [**Introduction to Load Balancing**](./introduction-to-load-balancing.md) | Single-Server Bottlenecks, Vertical vs. Horizontal Scaling, Single Entry Point, Health Checks & Failover, 3-Stage Evolution | ✅ Completed |
| **06** | [**API Gateway Architecture**](./api-gateway.md) | Layer 7 Control Tower, Gateway vs. Load Balancer, JWT/OAuth2/mTLS, Token/Leaky Bucket Rate Limiting, Per-Route Caching, HA | ✅ Completed |
| **07** | [**Content Delivery Network (CDN)**](./cdn.md) | Origin vs. Edge PoPs, Cache Hit/Miss, TTL & Invalidation, Brotli/WebP Optimization, Anycast DDoS & TLS Offloading, ABR Video | ✅ Completed |

---

## 🎯 Architecture Visuals

<div align="center">
  <img src="./client-server-architecture.png" alt="Client-Server Architecture Diagram" width="100%" />
</div>

```mermaid
graph TD
    Client["Client (Web / Mobile)"]
    DNS["DNS Resolver"]
    CDN["Content Delivery Network"]
    LB["Load Balancer (Nginx / ALB)"]
    AppServers["Stateless App Servers (Node.js / FastAPI)"]
    Cache["In-Memory Cache (Redis)"]
    DB_Write["Primary DB (Writes)"]
    DB_Read["Read Replicas (Reads)"]

    Client -->|1. Resolve Domain| DNS
    Client -->|2. Fetch Static Assets| CDN
    Client -->|3. API Request| LB
    LB --> AppServers
    AppServers <--> Cache
    AppServers -->|Write Operations| DB_Write
    AppServers -->|Read Operations| DB_Read
    DB_Write -. Replicate .-> DB_Read
```

---

## 🛠️ Resources & Further Reading
- [System Design Primer (Donne Martin)](https://github.com/donnemartin/system-design-primer)
- High Scalability Architecture Case Studies
- LinkedIn Social Post Copy: [`../linkedin/posts/client-server-model.md`](../linkedin/posts/client-server-model.md)
