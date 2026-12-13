# Apache Camel Resources

Curated for this workspace. Prefer the official sources; books and blogs are for concepts and opinion, never as API reference.

## Knowledge

- [What is Apache Camel? (official)](https://camel.apache.org/what-is-apache-camel/)
  The project's own definition, runtime options and numbers. Use for: explaining what Camel is and is not, and the "library, not a server" distinction.
- [When to use Apache Camel (official)](https://camel.apache.org/when-to-use/)
  Use cases, fit criteria, and an explicit "when Camel is not the best fit" section. Use for: the decision framework in Phase 1 and every architecture argument later.
- [FAQ: What is Camel? (official)](https://camel.apache.org/manual/faq/what-is-camel.html)
  Compact statement of DSLs, URIs, components and the single Exchange API. Use for: precise wording of core definitions.
- [Camel Spring Boot documentation (4.22.x)](https://camel.apache.org/camel-spring-boot/4.22.x/)
  BOM setup, auto-configuration, starters and Spring integration. Use for: every Spring Boot wiring question in Phases 2 and 7.
- [Component catalog (4.22.x)](https://camel.apache.org/components/4.22.x/index.html)
  The authoritative option list for each endpoint. Use for: verifying any URI or option before writing it. Never guess an option.
- [Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/)
  The canonical pattern language (Hohpe & Woolf), technology-independent. Use for: understanding what a pattern guarantees before reaching for Camel's implementation.
- [Book: _Camel in Action_, 2nd edition](https://www.manning.com/books/camel-in-action-second-edition)
  The most complete Camel book: routing, transformation, testing, running in production. Written for Camel 3 — use for concepts, verify APIs against current docs.
- [Apache Camel examples (official repo)](https://github.com/apache/camel-examples)
  Runnable standalone examples. Use for: seeing a working route when the docs are too abstract.
- [Camel Spring Boot examples (official repo)](https://github.com/apache/camel-spring-boot-examples)
  Runnable Spring Boot integrations. Use for: project skeletons and wiring patterns.
- [Apache Camel blog](https://camel.apache.org/blog/)
  Release notes, security deep dives, testing and observability write-ups by maintainers. The highest-signal ongoing source; subscribe to its feed.
- [InfoQ: Apache Camel news](https://www.infoq.com/ApacheCamel/news/)
  Industry-level release coverage. Use for: tracking what changed without reading the full release notes.
- [Spring Boot reference documentation](https://docs.spring.io/spring-boot/index.html)
  Use for: configuration, profiles, Actuator, health and metrics that Camel relies on.
- [RabbitMQ tutorials and docs](https://www.rabbitmq.com/docs)
  Use for: exchanges, queues, bindings, acknowledgments, confirms and dead-lettering in Phase 7.
- [Kai Wähner's integration blog](https://www.kai-waehner.de/blog/)
  Architecture and market opinion on integration, iPaaS, Kafka and Camel. Use for: perspective — never as an API reference.

## Wisdom (Communities)

- [Apache Camel Zulip](https://camel.zulipchat.com/)
  The project's live chat, with maintainers present. Use for: design questions and "is this idiomatic?" checks.
- [users@camel.apache.org mailing list](https://camel.apache.org/community/mailing-list/)
  Durable technical threads and searchable history. Use for: problems worth keeping on the record.
- [Stack Overflow — `apache-camel`](https://stackoverflow.com/questions/tagged/apache-camel)
  Practical troubleshooting. Use for: concrete errors; verify accepted answers against the current component docs.

## Gaps

- No dedicated high-frequency Camel-only newsletter exists beyond the official blog feed. The blog plus InfoQ coverage is the realistic substitute.
- No book verified to cover Camel 4 APIs. _Camel in Action_ 2nd edition is Camel 3 era; treat its API details as historical.
- Karavan documentation is still thin outside the project repo and site; primary learning for Phase 10 will lean on the official docs and hands-on use.
