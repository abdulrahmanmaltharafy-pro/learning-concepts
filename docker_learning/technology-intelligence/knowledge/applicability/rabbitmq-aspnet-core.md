---
title: RabbitMQ in ASP.NET Core backend
type: applicability
status: mixed
sources:
  - https://www.rabbitmq.com/news.html
  - https://www.rabbitmq.com/docs/download
  - https://dotnet.microsoft.com/en-us/download/dotnet
  - https://www.rabbitmq.com/tutorials/tutorial-one-dotnet
  - https://www.rabbitmq.com/tutorials/tutorial-one-dotnet-amqp10
  - https://www.rabbitmq.com/client-libraries/dotnet
  - https://www.rabbitmq.com/dotnet-api-guide.html
  - https://www.rabbitmq.com/docs/confirms
  - https://www.rabbitmq.com/docs/quorum-queues
  - https://www.rabbitmq.com/docs/access-control
  - https://www.rabbitmq.com/docs/production-checklist
  - https://www.rabbitmq.com/docs/which-erlang
  - https://www.rabbitmq.com/commercial-features
  - https://raw.githubusercontent.com/rabbitmq/rabbitmq-server/main/LICENSE
  - https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-9.0
  - https://masstransit.io/documentation/concepts
  - https://masstransit.io/configuration/license
updated: 2026-11-30
verdict: UNKNOWN
---

# RabbitMQ in ASP.NET Core backend — project applicability

| Date | Verdict | Benefit | Migration cost | Compatibility | Risk | Evidence |
|---|---|---|---|---|---|---|
| 2026-11-30 | UNKNOWN | Decouples long-running work from the HTTP request cycle via `IHostedService` / `BackgroundService`; documented delivery safety with `publisher confirms`, `manual acknowledgements`, bounded `prefetch`, and `quorum queues` for critical data | Medium-to-high and unquantified locally: client package, DI registration, publisher/consumer wiring, ack/retry/DLX/outbox, broker deployment, monitoring, TLS/access control, and a choice between AMQP 1.0 and AMQP 0-9-1 clients | Officially compatible with modern .NET (`RabbitMQ.Client` 7.0.x needs .NET Framework 4.6.1+ or .NET Standard 2.0+; AMQP 1.0 client needs RabbitMQ 4.0+; RabbitMQ 4.4.1 supports Erlang/OTP 27.0–29.x; .NET 10/11 are Active), but unverified for this project because no `.csproj`/`sln`/`.cs` or target framework exists in the workspace | Operational and licensing: redelivery requires idempotence; messages can be lost during an outage without publisher confirms; non-durable queues disabled by default since 4.3; classic mirrors removed in 4.0; `guest` is local-only; disk/memory watermarks and a 3-node quorum need planning; MassTransit v9 is commercial | [Release Information](https://www.rabbitmq.com/news.html), [.NET API guide](https://www.rabbitmq.com/dotnet-api-guide.html), [Hosted services](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-9.0), [Confirms](https://www.rabbitmq.com/docs/confirms), [Quorum queues](https://www.rabbitmq.com/docs/quorum-queues), local read-only scan; full report: [2026-11-30-project-applicability-rabbitmq-aspnet-core.md](../research/applicability/2026-11-30-project-applicability-rabbitmq-aspnet-core.md) |

## Practical use case

Publish an `OrderCreated` event after the order is persisted, with `publisher confirms` to a durable `quorum queue` (`orders.created`), and consume it from an ASP.NET Core `BackgroundService` registered with `AddHostedService`. The consumer deserializes first, then issues a manual `BasicAckAsync` only after processing succeeds, uses a bounded `prefetch` (100–300 as a common range, workload-dependent), and keys idempotence on `OrderId` because unacknowledged messages are redelivered after a connection loss. A dead-letter exchange plus a `delivery-limit` policy handles poison messages, and an outbox pattern avoids dual writes between the database and the broker. This is a design sketch derived from official documentation, not evidence of an implemented local workflow.

## Evidence split

- **Verified (official sources):** RabbitMQ 4.4.1 is the current documented release (16 Nov 2026) with community support to 31 Jul 2027; .NET 10.0.15 and 11.0.0 are Active; the .NET client and ASP.NET Core hosted-service models are documented and mutually usable; delivery-safety primitives and operational limits above are stated in RabbitMQ docs; RabbitMQ server/core plugins are MPL 2.0 and the .NET client is dual Apache 2.0 / MPL 2.0.
- **Unverified / absent (local workspace):** `MISSION.md`, `NOTES.md`, and `learning-records/0001-prior-knowledge-and-mission.md` document the learner's C#/.NET/ASP.NET Core background only. No `.csproj`, `.sln`, `.cs`, or service configuration exists; no deployed broker, target framework, current messaging mechanism, traffic profile, ordering/availability requirement, or security/compliance constraint is recorded. `NOTES.md` records that the Docker daemon was unreachable on 2026-11-30.

## Recommendation and review trigger

Do not adopt or reject yet. Run a bounded spike only after the actual project and requirements are supplied: confirm `TargetFramework` and broker/Erlang versions, start `rabbitmq:4-management` locally, create a non-`guest` user, implement the `OrderCreated` path above, and inject a connection failure plus a redelivery/DLX test. Compare the outcome with the existing solution, then re-issue the verdict. Review trigger: provision of the real ASP.NET Core codebase or a written SLA/throughput/ordering requirement.

## Missing evidence

Actual ASP.NET Core project files (`.csproj`/`.sln`), target .NET version, deployed RabbitMQ and Erlang versions, existing messaging choice, ordering/throughput/availability requirements, security and compliance constraints, MassTransit v9 licensing budget, and Docker daemon availability at spike time.
