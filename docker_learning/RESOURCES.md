# Docker Resources

## Knowledge

- [Docker Learn: "What is a container?" (Docker, published/verified 2026-10-21)](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)
  Primary source for Lesson 01: the problem containers solve, container vs VM, images as immutable layered packages, writable layer, and reading `docker.io/library/node:22-slim`. Use for: fundamentals and exact Docker wording.

- [Docker Engine overview](https://docs.docker.com/engine/)
  Primary source for architecture: Docker Engine is client-server — `dockerd`, APIs, and the `docker` CLI; the daemon manages images, containers, networks, and volumes. Use for: client/daemon architecture and Docker's role.

- [`dockerd` CLI reference](https://docs.docker.com/reference/cli/dockerd/)
  Primary source for the daemon's internals: persistent process, OCI-compliant runtime invoked via `containerd`, `runc` default, namespaces/cgroups/SELinux interface, sockets, storage drivers. Use for: internals lessons (later).

- [Open Container Initiative](https://opencontainers.org/)
  Standards body founded by Docker and others; runtime-spec, image-spec, distribution-spec. Use for: OCI lessons and precise wording about image/runtime standards.

- [Linux man page: namespaces(7)](https://man7.org/linux/man-pages/man7/namespaces.7.html)
  Primary Linux source for the isolation primitives behind a container's "own view". Use for: namespace lesson.

- [Linux man page: cgroups(7)](https://man7.org/linux/man-pages/man7/cgroups.7.html)
  Primary Linux source for resource limiting and accounting. Use for: cgroups lesson.

## Container lifecycle (Lesson 02)

- [`docker container create`](https://docs.docker.com/reference/cli/docker/container/create/)
  Primary source for the `Created` state: the daemon prepares a writable container layer and configuration, prints the container ID, and does not start the process. Use for: create vs run, prepared containers.

- [`docker container run`](https://docs.docker.com/reference/cli/docker/container/run/)
  Primary source for `docker run`: pulls the image if needed, creates and starts a new container; `docker start` restarts a stopped container with changes intact. Use for: run = create + start, log output.

- [`docker container start`](https://docs.docker.com/reference/cli/docker/container/start/)
  Primary source for starting an existing stopped container, with optional attach and interactive flags. Use for: `Exited` back to `Running`.

- [`docker container pause`](https://docs.docker.com/reference/cli/docker/container/pause/)
  Primary source for `Paused`: on Linux it uses the freezer cgroup and the suspended process cannot detect the pause. Use for: pause vs stop.

- [`docker container stop`](https://docs.docker.com/reference/cli/docker/container/stop/)
  Primary source for graceful shutdown: `SIGTERM` then `SIGKILL` after a grace period; default timeout is 10 seconds for Linux containers. Use for: signals and stop semantics.

- [`docker container restart`](https://docs.docker.com/reference/cli/docker/container/restart/)
  Primary source for restart behavior, custom signals, timeouts, and the `STOPSIGNAL` default from the image config. Use for: `Restarting` state.

- [`docker container rm`](https://docs.docker.com/reference/cli/docker/container/rm/)
  Primary source for removal: `--force` uses `SIGKILL`, `-v` removes anonymous volumes, and the image is not deleted. Use for: `Removed` state and safety rules.

- [`docker container ls`](https://docs.docker.com/reference/cli/docker/container/ls/)
  Primary source for read-only inspection: `--all` includes stopped containers; `--filter`, `--no-trunc`, `--quiet`, and `--format` control output. Use for: reading `STATUS` and container IDs.

## Wisdom (Communities)

- [Docker Community Forums](https://forums.docker.com/)
  Official Docker forum. Use for: real-world troubleshooting and design questions after forming your own hypothesis.
- [Stack Overflow — `docker` tag](https://stackoverflow.com/questions/tagged/docker)
  High-reputation Q&A with strong moderation. Use for: concrete error messages and version-specific behaviour.
- [r/docker](https://www.reddit.com/r/docker/)
  Active community; filter advice against official docs before adopting it.

## Gaps

- Arabic-language primary Docker documentation: not available for the exact guides above. Lessons are authored in Arabic from the English primary sources; technical terms stay in English to preserve searchability.
- Local community: none identified yet.
