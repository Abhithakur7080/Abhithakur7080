# 🛡️ System Design: API Gateway Architecture & Microservices Routing

A comprehensive technical reference and interview guide covering API Gateway fundamentals, Load Balancer vs. API Gateway comparison, Authentication (`JWT`, `OAuth 2.0`, `mTLS`, `SAML`), Rate Limiting algorithms, Caching strategies, DDoS defense, large-scale HA design, and common implementation challenges.

---

## 🏛️ High-Level Architecture Blueprint

<div align="center">
  <img src="./api-gateway.png" alt="API Gateway System Design Blueprint" width="100%" />
</div>

---

## 🎯 1. What Is an API Gateway & How Does It Differ from a Load Balancer?

An **API Gateway** sits at the Application Layer (**Layer 7**) as a unified entry point between external clients (web, mobile, IoT) and internal backend microservices.

| Capability | Load Balancer | API Gateway |
| :--- | :--- | :--- |
| **OSI Layer** | Layer 4 (TCP/UDP) or Layer 7 | Strictly Layer 7 (Application Layer) |
| **Core Purpose** | Distribute network traffic evenly across servers | Auth, routing, rate limit, transform, cache & telemetry |
| **Security & Auth** | Basic TLS termination & IP ACLs | Full JWT, OAuth 2.0, API Keys, mTLS, SAML/LDAP |
| **Protocol / Payload** | Does not modify payload formats | Converts REST ↔ GraphQL / gRPC, JSON ↔ XML |
| **Composition** | Routes 1 request to 1 node | Aggregates multiple microservice responses into 1 reply |

---

## 🔐 2. Authentication, Security & DDoS Protection

### Identity & Access Control
1. **API Keys**: Unique client identifiers for quota attribution and basic access tracking.
2. **OAuth 2.0 & JWT**: Stateless cryptographic token verification at the perimeter before requests reach origin pods.
3. **mTLS (Mutual TLS)**: Bi-directional certificate verification for zero-trust client-to-API security.
4. **LDAP & SAML**: Enterprise single sign-on federation.

### DDoS Protection Layers
- **Rate Limiting & Throttling**: Stops floods before downstream services exhaust connections.
- **IP Whitelisting / Blacklisting**: Drops requests from malicious CIDRs at the perimeter.
- **Web Application Firewall (WAF)**: Filters SQLi, XSS, and malformed payloads via security rulesets.
- **Bot Detection & CAPTCHA**: Identifies automated scrapers and enforces human verification.
- **TLS Termination**: Centralizes HTTPS decryption and mitigates Man-in-the-Middle attacks.

---

## 🚦 3. Rate Limiting & Throttling Algorithms

- **Rate Limiting**: Hard cap per user/IP per window (e.g., `100 req/min` → `429 Too Many Requests`).
- **Throttling**: Intentionally delays/queues excess calls rather than dropping them immediately.
- **Burst Limits**: Temporarily permits short traffic spikes based on usage patterns.

| Algorithm | How It Works | Best Used For |
| :--- | :--- | :--- |
| **Token Bucket** | Bucket refills at steady rate; requests spend tokens | Handling natural short bursts while capping sustained rate |
| **Leaky Bucket** | Requests queue and drain at a strict fixed outflow rate | Smoothing erratic bursty traffic into steady backend load |
| **Fixed / Sliding Window** | Counts requests within exact or rolling time buckets | Clean user/API-key quota enforcement |

---

## ⚡ 4. Caching & Protocol Transformation

- **In-Memory Caching**: Sub-millisecond cached hits via **Redis / Memcached**.
- **Edge Caching (CDN)**: Global low-latency caching close to end users.
- **Per-Route Caching + TTL**: Cache idempotent `GET` endpoints (e.g., product catalog for 5 mins) while bypassing mutations (`POST`/`PUT`/`DELETE`).
- **Request Transformation & API Versioning**: Cleanly expose `/v1/resource` and `/v2/resource` externally while translating JSON $\leftrightarrow$ XML or REST $\leftrightarrow$ gRPC internally.

---

## 🏗️ 5. Designing for Millions of Users & Avoiding Pitfalls

```mermaid
flowchart LR
    Clients["Clients (Web / Mobile / IoT)"] --> CDN["CDN Edge Cache + WAF"]
    CDN --> LB["Load Balancer Pool (HA)"]
    LB --> GW1["API Gateway Pod 1\n(Kong / Envoy / AWS)"]
    LB --> GW2["API Gateway Pod 2\n(Auto-Scaled HPA)"]
    GW1 & GW2 <--> Redis["Redis Cluster\n(Rate Limits + Cache)"]
    GW1 & GW2 -->|/v1/auth| Auth["Auth Service"]
    GW1 & GW2 -->|/v1/catalog| Cat["Catalog Service"]
    GW1 & GW2 -->|/v1/orders| Pay["Orders Service"]
```

| Production Challenge | Architectural Mitigation |
| :--- | :--- |
| **Single Point of Failure (SPOF)** | Deploy multiple stateless API Gateway replicas behind a Load Balancer with multi-region failover. |
| **Added Request Latency** | Keep plugins minimal, offload SSL cleanly, and enable Redis/Edge response caching. |
| **Scaling Bottlenecks** | Run gateways on Kubernetes Horizontal Pod Autoscaling (HPA) to handle IoT & web surges. |
| **Microservices Policy Sprawl** | Manage routing, telemetry, and versioning (`/v1`, `/v2`) via Kong, Apigee, or AWS API Gateway. |

---

## 📁 Repository Links
- **LinkedIn Post Copy**: [`../linkedin/posts/api-gateway.md`](../linkedin/posts/api-gateway.md)
- **High-Res Architecture Blueprint**: [`./api-gateway.png`](./api-gateway.png)
- **Previous Guide (Introduction to Load Balancing)**: [`./introduction-to-load-balancing.md`](./introduction-to-load-balancing.md)
