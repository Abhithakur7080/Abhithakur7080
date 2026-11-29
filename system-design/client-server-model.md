# 🏛️ System Design: The Client-Server Architecture

A comprehensive technical reference and interview guide covering foundational to advanced client-server concepts, communication protocols, scalability patterns, and security mitigations.

<div align="center">
  <img src="./client-server-architecture.gif" alt="Client-Server Architecture Animated Flow" width="100%" />
</div>

---

## 📌 High-Level Architecture Overview

```mermaid
flowchart LR
    subgraph Clients["Clients (Frontend)"]
        Browser["🌐 Web Browser"]
        Mobile["📱 Mobile App"]
    end

    subgraph Edge["Edge Layer"]
        DNS["🌍 DNS Server"]
        CDN["⚡ CDN (Static Assets)"]
        LB["⚖️ Load Balancer"]
    end

    subgraph Compute["Stateless Backend Servers"]
        API1["⚙️ App Server 1"]
        API2["⚙️ App Server 2"]
        API3["⚙️ App Server 3"]
    end

    subgraph CacheLayer["In-Memory Cache"]
        Redis[("🔥 Redis / Memcached")]
    end

    subgraph Storage["Database Layer"]
        DBPrimary[("🗄️ Primary DB (Writes)")]
        DBReplica[("📖 Read Replica (Reads)")]
    end

    Clients --> DNS
    Clients --> CDN
    Clients --> LB
    LB --> API1
    LB --> API2
    LB --> API3
    API1 & API2 & API3 <--> Redis
    API1 & API2 & API3 --> DBPrimary
    API1 & API2 & API3 --> DBReplica
    DBPrimary -. Replication .-> DBReplica
```

---

## 1. Fundamentals

### 1.1 What is the Client-Server Model?
The **Client-Server Model** is a distributed computing architecture that partitions tasks between service requesters (**clients**) and service providers (**servers**).
- **Client**: Initiates communication, triggers requests, and renders data for user interaction (e.g., Google Chrome, React.js Single Page App, iOS mobile app).
- **Server**: Passively listens on a designated port (e.g., port 80/443 for HTTP/HTTPS), processes incoming business logic, queries data stores, and returns structured responses.
- **Common Protocols**: HTTP/HTTPS, TCP/IP, WebSockets, DNS, FTP, SMTP/IMAP.

### 1.2 The Request-Response Cycle (Step-by-Step)
When a user visits `https://example.com/index.html`:
1. **DNS Resolution**: The browser checks local DNS cache; if missing, it queries recursive DNS resolvers to resolve `example.com` to an IP address (e.g., `93.184.216.34`).
2. **TCP 3-Way Handshake**: A reliable transport connection is established via `SYN` → `SYN-ACK` → `ACK`.
3. **TLS Handshake**: Cryptographic negotiation ensures encrypted communication over HTTPS.
4. **HTTP Request**: The client sends `GET /index.html HTTP/1.1` with request headers and authentication tokens.
5. **Server Processing**: The web server processes the request, retrieves necessary assets or database queries, and packages the payload.
6. **HTTP Response**: The server sends an HTTP response containing a status code (`200 OK`) and body (`HTML/JSON`).
7. **Client Rendering**: The browser builds the DOM and CSSOM, executes JavaScript, and paints pixels to the screen.

---

## 2. Communication Protocols

| Metric | Traditional HTTP (REST) | WebSockets | Server-Sent Events (SSE) |
| :--- | :--- | :--- | :--- |
| **Connection** | Request-Response (Short-lived or keep-alive) | Full-Duplex, Persistent TCP Pipe | Unidirectional (Server-to-Client stream) |
| **Direction** | Client $\rightarrow$ Server | Client $\longleftrightarrow$ Server | Server $\rightarrow$ Client |
| **Overhead** | Header sent on every request | Handshake once; low-latency lightweight frames | Lightweight HTTP streaming |
| **Best For** | CRUD APIs, static resources, forms | Live chat, multi-player gaming, stock tickers | Live news feeds, notification tickers |

---

## 3. Architecture & State Management

### 3.1 Stateless vs. Stateful Architecture

#### Stateless Servers (Recommended for Modern Cloud)
- **Concept**: The server retains **zero client session context** in memory between requests. Every request carries all required credentials (e.g., signed JWT bearer tokens).
- **Advantage**: Extreme horizontal scalability. Any server in an auto-scaling cluster can process any request from any client behind a round-robin load balancer.

#### Stateful Servers
- **Concept**: The server preserves client state and session data in local server RAM.
- **Trade-off**: Requires **Sticky Sessions** (session affinity) on the load balancer, which limits failover resilience. If an instance restarts, active user sessions are terminated unless backed by a distributed session cache (Redis).

---

## 4. Scalability & High-Traffic Design

### 4.1 The 4-Tier Caching Hierarchy
Caching reduces latency and offloads strain from downstream databases:

1. **Browser Cache**: Caches immutable static assets (JS bundles, CSS, fonts) using HTTP headers (`Cache-Control: max-age=31536000, immutable`).
2. **CDN (Content Delivery Network)**: Globally distributed edge points-of-presence (PoPs) like Cloudflare or AWS CloudFront deliver content geographically closest to the user.
3. **Application Cache (Redis / Memcached)**: High-speed in-memory key-value stores cache frequent database queries (e.g., user profiles, trending feed items).
4. **Database Query Cache**: Internal database buffer pools and index caching in RAM.

### 4.2 Load Balancing Algorithms
Load balancers evenly distribute traffic across server clusters to eliminate bottlenecks:
- **Round Robin**: Distributes incoming traffic sequentially across all available nodes.
- **Least Connections**: Evaluates active connections and directs the new request to the server with the lowest current workload.
- **IP Hashing**: Hashes the client's IP address to ensure consistent routing to the same backend server (useful when stateful persistence is mandatory).

---

## 5. Security & Risk Mitigations

| Vulnerability | Attack Vector | Prevention & Mitigation Strategy |
| :--- | :--- | :--- |
| **MITM (Man-in-the-Middle)** | Intercepting plaintext communication on public networks | Enforce **HTTPS / TLS encryption** with HSTS headers. |
| **DDoS Attacks** | Overwhelming server bandwidth with malicious requests | Deploy **Cloudflare / AWS Shield**, rate limiting, and CAPTCHA gates. |
| **SQL Injection (SQLi)** | Malicious SQL inputs manipulating database queries | Use **Parameterized Queries / Prepared Statements** and ORMs. |
| **Cross-Site Scripting (XSS)** | Injecting unauthorized client-side scripts into web pages | Sanitize user input, encode HTML output, and set **Content Security Policy (CSP)**. |

---

## 6. Blueprint: Scaling to 1,000,000+ Users

To scale a client-server architecture from MVP to enterprise scale:
1. **Decouple into Microservices**: Split monolithic backends into independent microservices (Auth, Payment, Notification) communicated via REST / gRPC or message queues (Kafka, RabbitMQ).
2. **Database Read Replicas**: Separate database writes (handled by a single Primary DB) from high-volume reads (serviced by multiple Read Replicas).
3. **Database Sharding & Indexing**: Index frequently queried columns (B-Trees) and partition massive tables across database shards.
4. **Asynchronous Task Queues**: Offload heavy computations (image processing, email dispatch) to background workers using Redis BullMQ / Celery.
5. **Horizontal Auto-scaling**: Configure cloud auto-scaling groups based on CPU/RAM threshold triggers.
