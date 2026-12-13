# Mission: Production-Grade Integration Engineering with Apache Camel

## Why

Move from writing hand-rolled glue code between systems to engineering integrations deliberately: payment routing across providers, nightly reconciliation, legacy SOAP bridges, event fan-out. The outcome is integrations that a team can read, test, operate and change — because Apache Camel handles the transport, routing and failure mechanics while Spring services keep the business rules.

## Success looks like

- Decide per integration whether Camel earns its place, or whether a plain HTTP client or a broker is the better tool.
- Write Camel routes in Java DSL and YAML DSL inside Spring Boot, with business logic in Spring services.
- Apply Enterprise Integration Patterns on purpose: content-based router, splitter, aggregator, recipient list, dead letter channel, idempotent consumer, circuit breaker.
- Connect RabbitMQ, REST/HTTP, SQL and file endpoints with correct acknowledgment, retry and poison-message semantics.
- Test routes with Camel Test, `MockEndpoint` and Testcontainers, including failure paths.
- Observe routes in production: correlation IDs, route metrics, health checks, Actuator, Micrometer, OpenTelemetry.
- Design routes visually in Karavan and ship the result through Docker and CI/CD.
- Explain the difference between Camel, a broker, Spring Integration, MassTransit and a workflow engine without confusing their roles.

## Constraints

- Learner background: C#, ASP.NET Core, Java, Spring Boot, SQL, Clean Architecture, DDD, CQRS, RabbitMQ/MassTransit, Docker, Camunda. **No prior Camel experience** — vocabulary is defined from zero.
- **Lesson prose is Arabic; technical terms stay English** (learner request, 2026-12-13). Explanations, scenarios and exercises are Arabic; terms, identifiers, APIs, URIs and code remain English and untranslated. Workspace documents the agent maintains (`AGENTS.md`, `MISSION.md`, `ROADMAP.md`, `RESOURCES.md`, `GLOSSARY.md`, learning records) stay in English.
- Version baseline pinned 2026-12-13: **Camel 4.22.3 LTS**, **Java 21**, **Spring Boot 4.1.3**, **Karavan 4.22.2**.
- Every lesson uses the dark theme; the toggle exists but dark is the default.
- One tightly scoped lesson per session; no advanced topic before its prerequisites are established.
- The learner writes and runs the code. The agent explains, demonstrates small pieces and reviews; it does not scaffold whole projects silently.
- Karavan is deferred to Phase 10.
- No dependency installs, project scaffolding or destructive changes without explicit approval.

## Out of scope (for now)

- Camel K, Camel Quarkus and Kubernetes-native runtimes — compared, not taught as the main runtime.
- Deep migration of an existing Red Hat Fuse / legacy ESB estate.
- Frontend work for the project beyond a minimal test console.
- Kafka internals beyond what a Camel endpoint needs in order to behave correctly.
