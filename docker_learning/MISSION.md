# Mission: Docker Mastery

## Why

Become a backend engineer who can design, debug, and operate Docker-based systems — from the first principles of containerization through production-grade images, networking, storage, and security. The goal is not "can run `docker run`", but "can explain what happens inside the machine and make sound engineering choices".

## Success looks like

- Explain what a container is, how it differs from a VM, and what Docker adds on top of Linux kernel primitives.
- Inspect a running Docker setup and interpret images, layers, containers, networks, and volumes from real output.
- Build efficient images with a working understanding of the build cache and layering.
- Diagnose container networking, DNS, and storage problems instead of guessing.
- Apply production security and operational practices with explicit trade-offs.

## Constraints

- Session replies and on-screen chat output: English only, with no Arabic text.
- Lesson files: explain every concept in Arabic prose, with English technical terminology kept in code or English form. Diagrams may remain in English.
- One tightly-scoped lesson at a time; never skip definitions; explain WHY, HOW, and what happens internally.
- For comparisons, use a table with explicit comparison axes and concise cells. Use diagrams for structure, flow, and internals, not as the primary comparison format.
- Every diagram must be accompanied by an Arabic walkthrough: how to read it, the workflow in numbered steps, an interaction table, and the main takeaway.
- All lesson pages default to dark mode through the shared `assets/theme.js` and `assets/course.css`; a light-mode toggle is available and the choice is remembered.
- Ground every technical claim in trusted primary sources, recorded in `RESOURCES.md`.
- Include practical experiments and retrieval questions in every lesson.
- Safety: read-only inspection first; explain commands before executing; never delete Docker objects or change system configuration without approval; prefer isolated disposable lab containers.
- Draw comparisons with ASP.NET Core, .NET, and Spring Boot when they clarify an idea.
- Learner is a backend developer comfortable with Linux and OpenCode, but new to Docker internals.

## Out of scope

- Kubernetes, Swarm, and cloud-specific orchestration platforms until explicitly requested.
- Windows containers: default focus is Linux containers.
- Deep implementation of runc/containerd internals before the fundamentals are solid.
