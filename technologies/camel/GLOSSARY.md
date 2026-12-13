# Apache Camel Glossary

Canonical language for this workspace. Definitions are short on purpose: the glossary records compressed understanding, not a dictionary to study from.

## Terms

**Integration**:
Making two or more systems exchange data or events so that each keeps its own model, protocol and lifecycle.
_Avoid_: Connection, hook-up, plumbing

**Point-to-point integration**:
A direct link between two systems, where each side owns the protocol and format translation for that pair.
_Avoid_: Direct call, hard wiring

**Mediation**:
Placing one component between systems so that translation, routing and failure handling happen in a single, owned place instead of in every pair.
_Avoid_: Middleware magic, ESB

## Pending promotion

These appear in Lesson 1 and move here only after you can use them correctly without looking them up:

- `route`, `endpoint`, `Exchange`, `component`, `CamelContext`, `consumer`, `producer`, `Enterprise Integration Pattern`.
