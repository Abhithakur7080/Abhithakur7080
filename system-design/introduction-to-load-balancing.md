# ⚖️ System Design: Introduction to Load Balancing

A complete foundational reference and interview study guide covering single-server bottlenecks, vertical vs. horizontal scaling, single entry-point traffic distribution, high availability, fault isolation, and the 3-stage evolution of scalable web architectures.

---

## 🏛️ High-Level Architecture Cheat Sheet

<div align="center">
  <img src="./introduction-to-load-balancing.png" alt="Introduction to Load Balancing Architecture Cheat Sheet" width="100%" />
</div>

---

## 🎯 1. What Problem Does Load Balancing Solve?

As user traffic grows, a **single application server** eventually becomes overwhelmed by incoming requests. A **load balancer** acts as a central traffic distribution layer that spreads requests evenly across multiple servers so no single machine bears the entire workload—improving:
- **System performance & throughput**
- **Incremental scalability**
- **High availability** even during server failures or deployments

---

## ⚠️ 2. Why Does a Single Server Eventually Become a Bottleneck?

Every individual server has **finite physical resources**:
- CPU compute cycles
- RAM / memory capacity
- Storage I/O
- Network interface bandwidth

Once concurrent traffic hits those limits:
1. Response latencies rise sharply.
2. Incoming requests begin queuing.
3. Users experience timeouts (`504`) and failed requests (`503`).

---

## 📈 3. Vertical Scaling vs. Horizontal Scaling

| Attribute | Vertical Scaling ("Scale Up") | Horizontal Scaling ("Scale Out") |
| :--- | :--- | :--- |
| **Mechanism** | Upgrade existing host (more CPU cores, RAM, NVMe) | Add multiple independent servers & distribute load |
| **Simplicity** | Simpler (application stays on a single machine) | Requires a Load Balancer & stateless server design |
| **Growth Limits** | Hits strict physical & hardware ceilings | Nearly limitless incremental expansion |
| **Cost Curve** | Becomes exponentially expensive at top tiers | Predictable cost with commodity auto-scaled nodes |
| **Fault Tolerance** | Low — 1 crash brings down the entire system | High — surviving nodes continue serving users |

### Why Horizontal Scaling Is Preferred at Scale:
Horizontal scaling provides sustainable long-term growth without single-machine hardware dependency, allowing capacity to expand as demand climbs while isolating hardware failures.

---

## 🔀 4. Multi-Server Challenges & The Role of a Load Balancer

### What Breaks Without a Load Balancer?
When an app runs across multiple servers without coordination:
- Clients should **never** need to know individual backend server IPs.
- Traffic becomes uneven—one server gets overloaded while others remain underutilized.

### What a Load Balancer Solves:
1. **Single Entry Point (Abstraction)**: Clients send all requests to one unified Load Balancer endpoint (VIP/domain), simplifying client interactions.
2. **Incremental Scalability**: New backend instances can join the pool dynamically as traffic surges without architectural rewrites.
3. **High Availability & Redundancy**: Minimizes downtime across unexpected outages, traffic spikes, and rolling maintenance.

---

## 🛡️ 5. What Happens When One Server Fails?

```mermaid
flowchart LR
    Users["Clients (1 VIP)"] --> LB["Load Balancer\n(Health Probes /healthz)"]
    LB -->|"✓ Healthy Traffic"| S1["Server 1 (Healthy)"]
    LB -.->|"✕ Crashed — Removed"| S2["Server 2 (Failed)"]
    LB -->|"✓ Healthy Traffic"| S3["Server 3 (Healthy)"]
```

In a load-balanced architecture:
1. Active health checks detect when **Server 2** stops responding.
2. The load balancer immediately **removes Server 2 from active traffic routing**.
3. Requests continue flowing to **Server 1 & Server 3** with minimal user disruption, isolating the failure blast radius.

---

## 🔄 6. Architecture Evolution: MVP to Distributed Scale

1. **Stage 1 — Single-Server MVP**: Fast, simple, low cost on day one; eventually saturates CPU/RAM/network under traffic growth.
2. **Stage 2 — Vertical Scaling**: Upgrading that single machine provides short-term relief before hitting cost ceilings and Single Point of Failure limits.
3. **Stage 3 — Horizontal Scaling + Load Balancer**: Adding a cluster of backend servers behind a Load Balancer unlocks larger workloads, elastic capacity, high availability, and resilience to failures.

---

## 📁 Repository Links
- **LinkedIn High-Visibility Post Copy**: [`../linkedin/posts/introduction-to-load-balancing.md`](../linkedin/posts/introduction-to-load-balancing.md)
- **High-Res Architecture Infographic**: [`./introduction-to-load-balancing.png`](./introduction-to-load-balancing.png)
- **Previous Guide (Forward vs. Reverse Proxy)**: [`./forward-vs-reverse-proxy.md`](./forward-vs-reverse-proxy.md)
