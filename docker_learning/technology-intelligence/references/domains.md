# Domain map

The orchestrator uses this table to select skills. One owner per domain; adjacent skills contribute only where the boundary says so.

| Domain | Owner skill | Boundary / adjacent owner |
|---|---|---|
| Tech news, announcements, releases, industry developments, security advisories | `tech-news-researcher` | Framework release detail → `framework-researcher`; AI product news → `ai-tools-researcher`; developer tool update → `developer-tools-researcher` |
| AI assistants, agents, LLMs, multimodal models, AI platforms, automation, RAG, vector DBs | `ai-tools-researcher` | MCP server products → `developer-tools-researcher`; skill/plugin catalogs → `skills-discovery` |
| OpenCode, Claude Code, Cursor, Copilot, VS Code, IntelliJ, CLI tools, MCP servers, productivity tools | `developer-tools-researcher` | General AI model news → `ai-tools-researcher`; Agent Skills marketplace → `skills-discovery` |
| SOLID, Clean/Hexagonal/Vertical Slice, DDD, CQRS, EDA, microservices, modular monolith, testing, performance, security practices, maintainability | `engineering-best-practices` | Product-specific implementation → `framework-researcher` |
| C#, Java, Python, JS/TS, Go, Rust; ASP.NET Core, Spring Boot, Django, FastAPI, Node.js, React, Angular, Vue; databases, messaging, REST/gRPC, DevOps/cloud-native | `framework-researcher` | Security advisories → `tech-news-researcher`; architecture principles → `engineering-best-practices` |
| Agent Skills, AI Hero Skills, MCP server catalogs, AI plugins/extensions, useful GitHub repos, reusable workflows | `skills-discovery` | A single tool's release notes → `developer-tools-researcher` |
| Distributed systems, API design, database engineering | `framework-researcher` + `engineering-best-practices` | `framework-researcher` covers products and versions; `engineering-best-practices` covers principles and patterns |
| Trend tracking, adoption-signal changes, hype checks across dated reports | `technology-trend-analyst` | One-off news → `tech-news-researcher`; repository health snapshot → `github-intelligence` |
| GitHub repository health, release cadence, contributor/community evidence, license and docs checks | `github-intelligence` | Skill/plugin catalog → `skills-discovery`; longitudinal verdict → `technology-trend-analyst` |
| ADOPT / TRIAL / ASSESS / HOLD radar decisions | coordinator via `radar-classification.md` | Priority rating stays in `evaluation-framework.md`; trend state stays in `trend-analysis.md` |
| Learning roadmaps, prerequisites, ordered steps, hands-on projects | coordinator via `learning-roadmap.md` | Product docs → `framework-researcher`; stack fit → `project-applicability.md` |
| Project applicability by stack (.NET, Java/Spring, Python/Django, Docker/Kubernetes, messaging, databases, distributed systems, DDD, AI-assisted development) | coordinator via `project-applicability.md` | Product releases → `framework-researcher`; principles → `engineering-best-practices` |

## Selection rule

Pick the narrowest owner for each requested domain. If a request spans owners, launch or load each owner once and let the orchestrator merge the handoffs. Never send the same source to two owners with different instructions.
