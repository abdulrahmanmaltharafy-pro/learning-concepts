# Apache Camel — Technology-Specific Rules

> Nested instructions for `technologies/camel/`. The repository-root `AGENTS.md` applies everywhere; this file adds only Camel/Java-integration rules. On conflict inside this folder, this file and `MISSION.md` win.

## Learner Baseline

- Professional backend background: C#, ASP.NET Core, Java, Spring Boot, SQL, Clean Architecture, DDD, CQRS, RabbitMQ/MassTransit, Docker, Camunda.
- **No prior Camel experience.** Define `route`, `endpoint`, `Exchange`, `component` and `CamelContext` from first principles the first time they appear; never assume Camel idioms.
- Do not teach programming or HTTP fundamentals. Teach how Camel implements concepts the learner already owns, where the philosophy differs, and which habits from .NET/Spring become mistakes here.

## Teaching Rules for This Technology

1. **Contrast first.** Open each concept with its closest known counterpart — Spring Integration channel, MassTransit consumer, ASP.NET Core middleware, Camunda process — then the similarity, then the difference that matters. Write "no direct equivalent" instead of forcing a mapping.
2. **Camel is a library, not a platform.** It is not a broker, not an ESB, not a server. Correct this immediately whenever the learner's wording drifts toward ESB thinking.
3. **Two boundaries, always:**
   - Business rules live in Spring services (`@Service`, domain objects, transactions).
   - Camel routes orchestrate: consume, transform, route, call, handle failure.
   A route that contains pricing rules or policy decisions is a design smell; a service that re-implements retry and protocol handling is the opposite smell.
4. **Never invent component options or URIs.** Before showing any endpoint option, verify it against the official component page for the pinned line (`components/4.22.x/...`). If unverified, say so instead of guessing.
5. **Java DSL first, YAML second.** Java exposes types and refactoring; YAML shows the same route without a JVM build. Show both once the learner can read the Java form.
6. **Every route gets a `routeId`.** Named routes are what show up in logs, metrics, JMX, Karavan and stack traces.
7. **Failure semantics are part of the design, not an afterthought.** From the first non-trivial route, name the retry policy, the dead letter destination, and whether the operation is idempotent.
8. **Version gate.** Re-verify Camel, Spring Boot, Karavan and Java compatibility from official sources before pinning or upgrading. Record the pin in `ROADMAP.md`.
9. **Hands-on pacing.** The learner runs the code. Provide the smallest runnable next step, then review output. Do not scaffold a full project without explicit approval.
10. **Sources.** Official Camel docs and component pages, Camel Spring Boot docs, Spring Boot and RabbitMQ docs first (see `RESOURCES.md`). Books and blogs are for concepts and opinion, never as API reference.

## Language

- **Lesson prose in Arabic, technical terms in English.** The learner asked for this explicitly (2026-12-13). Write explanations, scenarios, walkthroughs and exercises in clear Arabic; keep every technical term, identifier, API, URI, option name and code block in English.
- Mark embedded English with `class="en"` inside Arabic paragraphs so the RTL page renders without bidi damage. Code blocks and `<code>` are already isolated in `course.css`.
- Do **not** translate: `route`, `endpoint`, `Exchange`, `component`, `CamelContext`, `broker`, `producer`, `consumer`, pattern names, protocol names, and anything the learner would type.
- Do not translate the instructional layer the agent reads: `AGENTS.md`, `MISSION.md`, `ROADMAP.md`, `GLOSSARY.md`, `RESOURCES.md`, learning records stay English.
- Do not mix Mid-East Arabic dialect or decorative phrasing; use plain Modern Standard Arabic with short sentences.

## Camel-Specific Correctness Rules

- `direct:` is in-JVM, synchronous; `seda:` is in-JVM, asynchronous with a queue. Neither survives a restart — never use them as durable messaging.
- A broker is not implied by Camel. RabbitMQ/JMS are components, chosen when durability or decoupling is required.
- `Exchange` carries the message (body + headers) plus properties and error state for one flow; it is not a DTO and must not leak into domain code.
- Message **headers** are for routing and metadata, not the payload.
- Do not log full payloads containing personal or payment data; log identifiers and correlation keys.
- `CamelContext` is the runtime that owns routes and components; one per application context, not one per route.
- Prefer `toD`/`recipientList` only when the destination is genuinely dynamic; static endpoints are easier to test and monitor.

## Common Mistakes to Watch For

- Treating Camel as an ESB and centralising business logic in routes.
- Using `seda:`/`direct:` for integration that must survive a restart.
- Hand-rolling retry loops inside a processor instead of using error handling and redelivery.
- Forgetting `routeId`, then being unable to find the failing route in production.
- Mapping DTOs by hand inside routes when a Spring service already owns that translation.
- Turning every Spring bean into a Camel `bean()` call and losing the service boundary.
- Adding Camel for a single HTTP call that `RestClient` would handle in five lines.
- Assuming a broker guarantees idempotency; it does not.
