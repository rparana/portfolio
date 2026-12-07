---
title: AutoPulse Telemetry Engine
summary: High-throughput connected vehicle telemetry PoC built on Event-Driven Architecture (EDA), decoupling edge MQTT ingestion via Kafka and isolating sub-second emergency alerts (Hot Path) from batched time-series persistence (Cold Path).
year: '2026'
featured: true
order: 2
stack:
  - Node.js
  - NestJS
  - Fastify
  - Apache Kafka
  - MQTT
  - Redis
  - TimescaleDB
  - React
repoUrl: https://github.com/rparana/autopulse_telemetry_engine
---

## Problem Solved

Connected fleets generate massive concurrent sensor bursts over unstable mobile networks, where coupled REST APIs suffer from backpressure failures and database bottlenecks delay life-critical collision alerts.

## Key Architectural Decisions (ADRs)

1. **Edge MQTT + Apache Kafka Backbone (ADR-001):** Lightweight Eclipse Mosquitto broker at the edge absorbs unstable 4G/5G vehicle connections, forwarding validated payloads to Kafka (KRaft) as a distributed buffer against traffic spikes.
2. **Hot Path vs. Cold Path Isolation (ADR-002):** Bulkhead pattern via independent Kafka Consumer Groups—`emergency-group` triggers sub-second collision/overheating alerts via Redis Pub/Sub, while `storage-group` micro-batches 500 records/2s into TimescaleDB (reducing DB write I/O by up to 95%) and updates vehicle Digital Twins in Redis.
3. **VIN Partitioning & Idempotency (ADR-003):** Partitioning Kafka topics by vehicle chassis (`vin`) guarantees strict per-vehicle event ordering, while origin-generated UUIDv4 `eventId` keys validated via Redis `SETNX` prevent duplicate emergency alerts.
4. **High-Throughput NestJS + Fastify Gateway (ADR-004):** Stateless ingestion gateway using `@nestjs/platform-fastify` and Zod schema validation to maximize requests/sec and minimize p99 latency.
