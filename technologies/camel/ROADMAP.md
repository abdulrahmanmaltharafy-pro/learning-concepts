# Apache Camel Roadmap — From Zero to Production Integration Engineering

Pacing: **6–8 h/week → ~16–20 weeks**. Weights are uneven on purpose: routing, failure semantics, testing and production operations carry the professional value; Karavan and advanced architecture come after the engine is understood.

## Version pin (verified 2026-12-13)

- **Apache Camel 4.22.3 LTS** — the LTS line; supports Java 17, 21 and 25.
- **Java 21** — matches the local Temurin 21.0.12 runtime.
- **Spring Boot 4.1.3** — the version Camel 4.22.3's Spring Boot starter was upgraded to (`CAMEL-27254` in the 4.22.3 release notes).
- **Apache Camel Karavan 4.22.2** — latest Karavan release, aligned with the 4.22.x Camel line.
- Latest non-LTS Camel is 4.24.0 (released 2026-12-02); not chosen, because this curriculum targets production stability.

Re-verify at each pin gate: <https://camel.apache.org/releases/> and <https://camel.apache.org/camel-spring-boot/4.22.x/>.

## Key comparisons (the short version)

| Camel | Nearest known concept | Essential difference |
|---|---|---|
| `Route` (`from` → steps → `to`) | ASP.NET Core middleware pipeline / Spring Integration flow | A route is a declarative data path, not an HTTP-only pipeline |
| `Endpoint` (`direct:`, `kafka:`, `sql:`) | Named `HttpClient` / MassTransit receive endpoint | One URI scheme per protocol; swapping the scheme changes the transport, not the logic |
| `Exchange` | `HttpContext` / MassTransit `ConsumeContext` | Per-message envelope: body, headers, properties, error state, pattern (InOnly/InOut) |
| `Component` | A client library adapter | Pluggable transport implementation behind a URI scheme |
| `CamelContext` | DI container + hosted service | Owns routes, components, type converters and lifecycle for the application |
| EIP (`choice`, `split`, `aggregate`) | Hand-written `if`/loops in a consumer | Named, tested patterns with defined semantics for correlation and completion |
| Camel + RabbitMQ | MassTransit + RabbitMQ | Camel mediates protocols; MassTransit abstracts one broker. Complementary, not equivalent |
| Karavan | Camunda Modeler | Designs Camel routes, not BPMN processes; no long-running state engine |

## Phase 1 — Integration Fundamentals [Core]

**Objective:** judge when an integration framework is justified, and describe what a mediation layer does.

| # | Lesson | Focus | Status |
|---|---|---|---|
| 1.1 | Why integration frameworks exist | N×M problem, mediation responsibilities, Camel as a library | **Delivered — awaiting demonstration** |
| 1.2 | Sync vs async, request/reply, event-driven | Transport and timing choices; brokers; when a broker is enough | **Delivered — awaiting demonstration** |
| 1.3 | Middleware, ESB and API integration | Where Camel fits vs ESB/iPaaS; when *not* to use Camel | Not started |

- **Gate:** explain the N×M problem and the difference between Camel, a broker and an ESB without notes.
- **Completion:** correctly classify three real integrations as "plain client", "broker" or "mediation layer", with a stated reason.

## Phase 2 — Camel Fundamentals [Core]

**Objective:** own the runtime model before touching patterns.

- **Concepts:** `CamelContext`; routes and `RouteBuilder`; consumer vs producer endpoints; `Exchange` and `Message`; headers vs properties vs body; processors; `ProducerTemplate`; `FluentProducerTemplate`; type converters; registry and bean binding; Java DSL structure; route lifecycle (start/stop/suspend); auto-configuration in Spring Boot.
- **First runnable lab:** one Spring Boot app with a `timer:` → `log` route, then `direct:` → `bean` → `mock`, then a REST endpoint feeding a route.
- **Gate:** trace one exchange through a route from memory: who creates it, who mutates the body, who completes it.
- **Completion:** write a two-route flow unaided and explain each method call.
- **Resources:** official *Getting Started*, *Exchange* and *Java DSL* pages.

## Phase 3 — Enterprise Integration Patterns [Core]

**Objective:** choose the right pattern instead of hand-rolling control flow.

- **Concepts:** content-based router (`choice`); filter; recipient list; multicast; splitter and aggregation strategy; aggregator (correlation, completion size/timeout); resequencer; wire tap; routing slip; dynamic router; idempotent consumer; dead letter channel; circuit breaker; saga.
- **Exercises:** route by currency; split a batch then aggregate results; deduplicate with an idempotent repository; add a dead letter path.
- **Gate:** for a scenario, name the pattern, the correlation key and the failure behaviour.
- **Completion:** implement splitter + aggregator and explain its completion conditions.

## Phase 4 — Components and Transports [Core]

**Objective:** connect real systems without memorising option names.

- **Concepts:** `direct`, `seda`, `timer`, `scheduler`, `file`, `http`, `rest`, `platform-http`, `sql`, `jdbc`, `rabbitmq`, `jms`, `kafka`; endpoint options, URI syntax, component configuration, connection pooling; when each transport is appropriate.
- **Gate:** pick a transport for a stated requirement and justify durability, ordering and back-pressure implications.
- **Completion:** build one route per transport family (file, HTTP, SQL, broker) with verified option usage.

## Phase 5 — Transformation and Data Formats [Core]

**Objective:** move between JSON, XML, CSV and Java types deliberately.

- **Concepts:** type converters; `marshal`/`unmarshal`; Jackson, JAXB, CSV; JSONPath, XPath, Simple language; `convertBodyTo`; bean validation; stream caching and large payloads; canonical data model.
- **Gate:** explain when conversion is automatic and when it must be explicit.
- **Completion:** translate a provider payload into a domain DTO via a Spring service, not a hand-written mapper inside the route.

## Phase 6 — Reliability and Failure Semantics [Core]

**Objective:** make failure a designed behaviour.

- **Concepts:** `onException`; redelivery policy and delays; dead letter channel; circuit breaker; timeouts; idempotency and deduplication; poison messages; transactional boundaries; acknowledgment modes; graceful shutdown; compensation with saga.
- **Gate:** for each route, state what happens on: transient failure, permanent failure, duplicate delivery, and shutdown mid-flight.
- **Completion:** demonstrate a retry that eventually dead-letters, with evidence.

## Phase 7 — Spring Boot and RabbitMQ Integration [Core]

**Objective:** run Camel as a well-behaved Spring Boot application.

- **Concepts:** starters and auto-configuration; `@ConfigurationProperties`; profiles; bean wiring; `CamelContext` customisation; RabbitMQ exchanges, queues and bindings; publisher confirms; consumer acknowledgments; retry and DLX queues; prefetch; transactions.
- **Gate:** explain who acknowledges what, and what happens if the JVM dies after side effects.
- **Completion:** a working publisher/consumer pair with a dead-letter path and measured redelivery behaviour.

## Phase 8 — Testing Routes [Core]

**Objective:** prove route behaviour without deploying.

- **Concepts:** `camel-test-spring-junit5`; `MockEndpoint`; `adviceWith`; route templates; Testcontainers for RabbitMQ and PostgreSQL; testing error handlers; deterministic time with `timer`/`mock`.
- **Gate:** a failing-route test is as normal as a happy-path test.
- **Completion:** a test suite covering happy path, retry, and dead letter for one route.

## Phase 9 — Observability and Operations [Core]

**Objective:** answer "what is happening in production?" in minutes.

- **Concepts:** structured logging; correlation IDs via headers; route and processor metrics; Actuator health and readiness; Micrometer and Prometheus; Grafana dashboards; OpenTelemetry traces; message history and tracing in non-production.
- **Gate:** name the metric or log that proves a route is healthy or stuck.
- **Completion:** one dashboard and one alert tied to a real failure mode.

## Phase 10 — Karavan [Advanced]

**Objective:** design and ship routes visually without losing code review.

- **Concepts:** Karavan architecture (designer, runner, deployment modes); projects and file layout; YAML DSL editing; component catalog; Kamelets and bindings; REST designer and OpenAPI; custom beans and endpoints; Git integration; local run, build and deploy; debugging.
- **Gate:** the learner can explain what Karavan generates and how it lands in Git.
- **Completion:** a route designed in Karavan, exported, reviewed as a diff, and run from the generated project.

## Phase 11 — Production Deployment [Advanced]

**Objective:** operate the service like any other production workload.

- **Concepts:** container image build; configuration and secrets; Compose for local stacks; CI/CD pipeline; deployment strategies; rollback; resource limits; readiness/liveness; log aggregation; troubleshooting checklist.
- **Gate:** a rollback can be executed without rebuilding from a laptop.
- **Completion:** the Financial Integration Service deployed with health checks and a rollback path.

## Phase 12 — Architecture and Advanced Patterns [Advanced]

**Objective:** design integration systems, not just routes.

- **Concepts:** reusable routes and route templates; Kamelets as platform contracts; multi-provider integration; high availability and scaling; back-pressure; performance and throughput; resilience patterns; governance and ownership; legacy migration strategy; when to split into services.
- **Gate:** defend an architecture decision against at least two alternatives.
- **Completion:** a written architecture decision record for the project's final shape.

## Progressive project — Financial Integration Service

Built across phases, not generated up front:

1. **Phase 2:** Throwaway route lab (timer → log → mock).
2. **Phase 4:** Provider adapter routes (REST/HTTP, file/SFTP, SQL).
3. **Phase 6:** Retry, dead letter, idempotency.
4. **Phase 7:** RabbitMQ between ingestion and processing.
5. **Phase 8–9:** Test suite, metrics, health.
6. **Phase 10:** Karavan-designed route, exported to Git.
7. **Phase 11:** Docker Compose stack + CI.
8. **Phase 12:** Documented architecture and ADRs.

Business logic stays in Spring services; Camel routes orchestrate.
