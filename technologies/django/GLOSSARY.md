# Django Glossary

Approved terminology for this workspace: English term + definition. Alternatives listed under _Avoid_ are not used in lessons.

## Fundamentals

**MVT**:
Django's architectural pattern — Model (data), View (request handling/business entry), Template (presentation). Analogous in spirit, not in mechanics, to MVC.

**Project vs App**:
A _project_ is the whole deployment (settings, root URLconf). An _app_ is a reusable, self-contained component (models, views, urls) inside it.

**WSGI / ASGI**:
WSGI is the synchronous Python web-server interface; ASGI additionally supports async and long-lived connections (websockets). _Avoid_: server, handler (unqualified).

**FBV / CBV**:
Function-Based View / Class-Based View. FBV is a plain function `(request) -> response`; CBV dispatches to methods (`get`, `post`, ...) on a class.

**Middleware**:
Onion-model components wrapping request handling: request passes inward in list order, response passes outward in reverse.

**Handler**:
Django's entry object (`get_response`) that receives the WSGI/ASGI environ/scope, drives middleware, resolution, and the view, then returns the response to the server.

**URLconf / URL resolver**:
The `ROOT_URLCONF` module (and `include()`d sub-modules) mapping URL patterns to views; the resolver matches a path and captures converter arguments as view kwargs.

**Decorator**:
A callable that receives a function/class and returns a replacement callable; `@dec` above a `def` is equivalent to `name = dec(name)`. Application happens once at import time; the returned wrapper runs per call.

**Wrapper**:
The inner function a decorator returns; it captures the original (`__wrapped__` when `functools.wraps` is used) and must forward `*args, **kwargs`.

**`functools.wraps`**:
Convenience form of `update_wrapper`: copies `__module__`, `__name__`, `__qualname__`, `__annotations__`, `__doc__`, updates `__dict__`, and sets `__wrapped__` on the wrapper — without it, attribute-based framework hooks and readable logs break.

**`method_decorator`**:
`django.utils.decorators.method_decorator` adapts a function decorator to a class-based-view method (class form needs `name="dispatch"`; the target method must accept compatible parameters or `TypeError` is raised). When given a list, decorators wrap in reverse order so call order matches list order.

**Signal**:
Django's publisher/subscriber mechanism (`django.dispatch.Signal`): receivers run when a sender emits. No direct ASP.NET Core equivalent; use sparingly.

**Migration**:
An auto-generated, versioned record of model-state changes applied to the database schema via a schema editor.

## ORM

**Model**:
A class mapping to one database table, carrying fields and closely related behavior (Active Record style). _Avoid_: entity (unless discussing DDD contrast).

**Field**:
A column definition on a model: type, constraints, defaults, relations.

**QuerySet**:
A lazy, chainable description of a database query. No SQL runs until evaluated (iteration, `len`, `bool`, slicing, `list`, ...). _Avoid_: query, queryset object (unqualified).

**Manager (`objects`)**:
The entry point for building QuerySets (`Model.objects`), customizable per model.

**F() / Q() expressions**:
`F()` references another field's value in a query/update; `Q()` composes complex `WHERE` conditions with `&`, `|`, `~`.

**select_related / prefetch_related**:
`select_related` joins related objects in one SQL query (foreign key / one-to-one). `prefetch_related` runs separate queries and stitches results (many-to-many / reverse FK). Both exist to kill the N+1 problem.

**Related manager**:
The reverse-side accessor Django generates for relations (e.g. `author.book_set`), itself a QuerySet factory.

## Architecture (this workspace's adopted vocabulary)

**Service layer**:
Plain functions/classes implementing use cases and transaction boundaries, called by views/serializers. Dependencies passed explicitly.

**Selector**:
A function returning a QuerySet/result for a read use case; keeps read logic out of views. Optional pattern.

**Transaction boundary**:
The point where `transaction.atomic()` guarantees all-or-nothing DB effects for one use case; lives in the service layer here.

## DRF

**Serializer**:
Defines an object's API representation and validates inbound data; `ModelSerializer` derives fields from a model. _Avoid_: DTO (in Django contexts; DTO is the ASP.NET-side term in contrasts).

**ViewSet / Router**:
A ViewSet groups list/detail/create/update actions for a resource; a Router auto-generates its URL routes.

**Permission class**:
A reusable check (view-level or object-level) deciding whether a request may proceed.

**Throttling**:
Rate limiting of requests per client/identity, returning 429 when exceeded.
