# Prior knowledge, mission and version baseline established

The learner is a backend engineer with C#, ASP.NET Core, Java, Spring Boot, SQL, Clean Architecture, DDD, CQRS, RabbitMQ/MassTransit, Docker and Camunda experience, but **no prior Apache Camel exposure**. The mission is production-grade integration engineering: designing, building, testing and operating integrations where Camel mediates and Spring services own the business rules.

**Implications:** define Camel vocabulary (`route`, `endpoint`, `Exchange`, `component`) from zero but never re-teach HTTP, messaging or Spring fundamentals. Anchor every concept to a known counterpart (middleware, MassTransit consumer, Spring Integration channel) and name the cases with no equivalent. The baseline was pinned on 2026-12-13: Camel 4.22.3 LTS, Java 21, Spring Boot 4.1.3, Karavan 4.22.2. Karavan stays out of the curriculum until Phase 10, and the first runnable route is deliberately deferred to Phase 2.
