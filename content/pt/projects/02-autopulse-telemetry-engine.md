---
title: AutoPulse Telemetry Engine
summary: PoC de telemetria veicular conectada de alta vazão baseada em Arquitetura Orientada a Eventos (EDA), desacoplando ingestão MQTT na borda com Kafka e isolando alertas críticos em tempo real (Hot Path) da persistência histórica em lote (Cold Path).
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

## Problema Resolvido

Frotas conectadas geram picos massivos de telemetria em redes móveis instáveis; APIs REST acopladas sofrem com falhas de backpressure e gargalos no banco de dados atrasam alertas críticos de colisão.

## Decisões Arquiteturais (ADRs)

1. **MQTT na Borda + Backbone Kafka (ADR-001):** Broker Eclipse Mosquitto na borda absorve conexões instáveis dos veículos com baixo overhead, encaminhando eventos validados ao Apache Kafka (KRaft) para absorção de picos (backpressure).
2. **Separação Hot Path vs. Cold Path (ADR-002):** Isolamento via Consumer Groups independentes no Kafka — o `emergency-group` dispara alertas críticos em <1s via Redis Pub/Sub, enquanto o `storage-group` agrupa micro-lotes (500 registros ou 2s) para Bulk Insert no TimescaleDB (reduzindo até 95% de I/O de escrita) e atualiza o Digital Twin no Redis.
3. **Particionamento por VIN & Idempotência (ADR-003):** Uso do chassi (`vin`) como Partition Key garante ordenação cronológica estrita por veículo, enquanto `eventId` (UUIDv4) validado com Redis `SETNX` elimina alertas duplicados.
4. **Gateway NestJS + Fastify de Alta Vazão (ADR-004):** Ingestion gateway stateless com `@nestjs/platform-fastify` e validação Zod para maximizar throughput e reduzir latência p99.
