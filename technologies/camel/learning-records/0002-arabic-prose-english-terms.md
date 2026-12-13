# Lesson language: Arabic prose, English technical terms

On 2026-12-13 the learner asked for lesson explanations in Arabic while every technical term stays English. This supersedes the earlier "English only" presentation rule for learner-facing lesson prose; it does not change the language of the workspace's instruction layer.

**Decision.** `lessons/*.html` are written in Arabic (`lang="ar" dir="rtl"`). Technical terms, identifiers, API names, URIs, option values and all code stay English, marked with `class="en"` inline or already isolated by the `code`/`pre` rules in `assets/course.css`. `AGENTS.md`, `MISSION.md`, `ROADMAP.md`, `GLOSSARY.md`, `RESOURCES.md`, `NOTES.md` and learning records stay English so that rules and decisions remain unambiguous to the agent and to future sessions.

**Why this shape.** Translating the term itself is what makes Arabic technical writing fail: a reader cannot search for "وسيط" and find `mediator` in the docs. Keeping the English token preserves searchability, matches the official Camel documentation the learner will read, and avoids inventing Arabic equivalents for concepts that have none. Prose is Arabic so the explanation is comfortable; vocabulary is English so the knowledge transfers.

**Consequences for future lessons.** Every new lesson opens with `lang="ar" dir="rtl"`. Tables keep English column keywords (the cells carry the Arabic). Quiz stems and feedback are Arabic; quiz *options* that quote an identifier stay English. No Arabic translation of the glossary is produced, because two vocabularies would drift.
