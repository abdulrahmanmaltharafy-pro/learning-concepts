---
title: Apache Camel
type: roadmap
status: mixed
sources:
  - https://camel.apache.org/releases/
  - https://camel.apache.org/download/
  - https://camel.apache.org/releases/release-4.22.3/
  - https://camel.apache.org/manual/camel-jbang-getting-started.md
  - https://camel.apache.org/manual/camelcontext.md
  - https://camel.apache.org/camel-spring-boot/next/index.md
updated: 2026-11-30
---

# Apache Camel — learning roadmap

## Essential prerequisites

- Java 21 or later for the Camel CLI installer, as stated in the official CLI Getting Started page. The `4.22.3 LTS` release itself supports Java 17, 21 and 25, so Java 21 is the verified common choice.
- Basic messaging vocabulary: `Consumer`, `Producer`, `Exchange`, `Message` (body, headers, attachments), `Endpoint` and endpoint URI. Source: `manual/camelcontext.md`.
- Core EIPs: Content-Based Router, Filter, Splitter, Aggregator and Dead Letter Channel. Source: `components/4.22.x/eips/enterprise-integration-patterns.md`.
- Maven/Gradle and Spring Boot dependency management: `camel-spring-boot-bom` plus `camel-spring-boot-starter`; routes in `@Component` classes are auto-detected. Source: `camel-spring-boot/next/index.md`.
- Error handling and testing basics: `DefaultErrorHandler`, `Dead Letter Channel`, `onException`, `MockEndpoint`, `AdviceWith`. Sources: `manual/error-handler.md`, `manual/testing.md`.

## Optional advanced topics

- Camel `4.23` additions such as Switch EIP, Cache EIP, Semantic language and Kafka Share; the Semantic language is marked `preview` in the official 4.23 article.
- Quarkus runtime and native compilation, after the Spring Boot path is working.
- Kamelets, Route Templates and canonical YAML DSL validation, after the route/message model is understood.
- Camel MCP Server and AI-assisted route authoring, treated as productivity tooling rather than a core prerequisite.
- `4.24` changes (Java 21 minimum, CLI work) are in development/preview in the opened sources and are not part of the stable path.
- .NET support: unverified from the official pages opened in this round; no .NET path is asserted.

## Ordered steps and checkpoints

1. Pin `4.22.3 LTS` with Java 21 → `camel version` matches the version in the project.
2. Run `camel init hello.yaml` and `camel run hello.yaml --dev` → a saved edit reloads without a full restart.
3. Learn `Exchange`, `Message`, headers and variables → a custom header is read with `${header.name}` in `simple`.
4. Add Choice, Filter and Split → two different inputs reach two distinct, observable branches.
5. Add `onException`, redelivery and a dead-letter endpoint → one forced failure is retried and then lands in the dead-letter endpoint.
6. Move the route into a Spring Boot `RouteBuilder` → the application starts the route automatically.
7. Add a `MockEndpoint` test and one `AdviceWith` case → the test passes normally and fails when routing is deliberately broken.
8. Decide on Kafka or database components only from a documented use case → the reason for each new component is written down.

All time estimates are labelled `estimate` in the report and are not source-backed; checkpoints are outcome-based.

## Hands-on project

Spring Boot `Order Intake`: read `file:data/inbox?noop=true`, branch on `${header.CamelFileName}` with Choice, log `Priority order` / `Standard order`, and send failed exchanges to `file:data/dead` after three redeliveries. Use `camel-spring-boot-bom` version `4.22.3` and `camel-spring-boot-starter`; verify with two sample files and one forced failure. This is adapted to the user's Java/Spring Boot stack and Docker/messaging stack; no .NET implementation is claimed.

Full report: [Learning Roadmap 2026-11-30](../../research/roadmaps/2026-11-30-learning-roadmap-apache-camel.md). Prior report or note: baseline established; no prior Apache Camel entry was found.
