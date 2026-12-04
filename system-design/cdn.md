# 🌐 System Design: Content Delivery Networks (CDN)

A comprehensive technical reference and interview study guide covering CDN architecture, Origin vs. Edge PoPs, Cache Hit/Miss lifecycles, TTL & Cache Invalidation, Edge Optimization, DDoS protection, SSL offloading, Adaptive Bitrate Video Streaming, and Multi-CDN failover.

---

## 🏛️ Visual Architecture Cheat Sheet

<div align="center">
  <img src="./cdn.png" alt="CDN System Design Blueprint" width="100%" />
</div>

---

## 🎯 1. What Is a CDN, and Why Do Systems Need It?

A **Content Delivery Network (CDN)** is a globally distributed fleet of edge servers (**Points of Presence / PoPs**) that cache static and dynamic assets physically close to end users.

### Without a CDN:
- High cross-ocean latency due to geographic distance.
- Overloaded origin servers under traffic spikes.
- Expensive outbound egress bandwidth bills.
- Direct exposure to volumetric DDoS floods.

### With a CDN:
- ✅ **Reduced Latency**: Content served from the nearest PoP (`<20ms`).
- ✅ **Lower Bandwidth Costs**: Origin handles only Cache Misses instead of every asset download.
- ✅ **Higher Availability**: Traffic spreads across global PoPs with automatic failover.
- ✅ **Edge Security**: Absorbs DDoS floods and offloads TLS handshakes away from origin.

---

## 🏗️ 2. Origin Server vs. Edge PoPs & Request Routing

| Component | Logistics Analogy | Responsibility |
| :--- | :--- | :--- |
| **Origin Server** | **Main Warehouse** | Central source of truth (S3 / App cluster); serves content only when a cache miss or TTL expiry occurs. |
| **Edge Server (PoP)** | **Local Distribution Center** | Regional datacenter caching popular assets physically near users for low-latency delivery. |

### How Requests Route to the Optimal PoP:
- **Geo-Based Routing**: Maps client IP region to the geographically closest PoP.
- **Latency-Based Routing**: Routes to the PoP offering the lowest real-time network RTT.
- **Load-Aware Routing**: Balances traffic across PoPs when a regional node approaches saturation.

---

## ⚡ 3. Cache Hit vs. Cache Miss & Invalidation Strategies

```mermaid
sequenceDiagram
    autonumber
    actor User as Global User (Mumbai)
    participant PoP as Nearest Edge PoP
    participant Origin as Origin Server (Virginia)

    User->>PoP: Request asset (hero.webp)
    alt Cache Hit (Before TTL Expires)
        PoP-->>User: Serve cached asset instantly (<20ms)
    else Cache Miss (Not Cached / TTL Expired)
        PoP->>Origin: Fetch fresh asset from Origin
        Origin-->>PoP: Return asset + Cache-Control TTL
        Note over PoP: Store asset at Edge until TTL expires
        PoP-->>User: Deliver asset to User
    end
```

### Keeping Edge Caches Fresh (Invalidation Strategies):
1. **TTL (Time-To-Live)**: Controls how long objects remain fresh at the edge before automatic re-fetch.
2. **Manual / API Purge**: Explicitly evicts outdated URLs from edge nodes immediately upon deployment.
3. **Stale-While-Revalidate**: Serves the stale cached copy immediately to keep latency near zero while asynchronously fetching a fresh version in the background.
4. **Asset Versioning**: Appends content hashes or version tags (`image_v2.png`) to URLs so browsers and PoPs fetch new assets cleanly with zero purge delay.

---

## 🚀 4. Optimization, Security & Advanced Streaming

### Edge Payload Optimization
- **Compression**: Automatic **Gzip** and **Brotli** compression to reduce transfer bytes.
- **Minification**: Strips whitespace/comments from JS & CSS assets.
- **Image Optimization**: Transcodes images dynamically into **WebP / AVIF** formats based on browser support.

### Security & Reliability
- **DDoS Defense**: Enforces per-IP rate limiting, malicious traffic filtering, and **BGP Anycast routing** to absorb floods across hundreds of PoPs simultaneously.
- **SSL/TLS Offloading**: Terminates HTTPS connections at the edge, freeing origin CPUs from cryptographic handshake overhead.
- **PoP Failover**: If an edge PoP goes down, traffic automatically shifts to the next closest healthy PoP.

### Multi-CDN & Large-Scale Video Streaming
- **Multi-CDN Architecture**: Uses two or more CDN providers simultaneously for provider-level redundancy, regional performance tuning, and instant failover.
- **Video Streaming Design**: Combines **Segmented Chunk Caching** (storing small 2–6s video slices across PoPs) + **Adaptive Bitrate Streaming (ABR)** (switching quality dynamically per user bandwidth) + distributed PoP load balancing.

---

## 📁 Repository Links
- **LinkedIn Post Copy**: [`../linkedin/posts/cdn.md`](../linkedin/posts/cdn.md)
- **High-Res Architecture Infographic**: [`./cdn.png`](./cdn.png)
- **Previous Guide (API Gateway)**: [`./api-gateway.md`](./api-gateway.md)
