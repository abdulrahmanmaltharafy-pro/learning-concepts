# Python decorators as used by Django and DRF — primary-source research

Scope: official Python documentation (`docs.python.org`), official Django
documentation (`docs.djangoproject.com`), and the official DRF documentation.
Pages fetched for this note showed Python **3.15.3**, Django **6.1** (the
`stable` alias resolved to 6.1), and PEP 318 (status: Final).

Fetch date: 2026-12-10. Every quotation below was taken from a page actually
fetched during this session; URLs are given per section.

Reading guide:

- **Fact (source wording)** = what the cited page says, quoted where the exact
  wording matters, otherwise closely paraphrased.
- **Fact vs inference** = separates the official statement from any conclusion
  the lesson might draw from it. Anything not found in a primary source is
  marked **UNVERIFIED**.

Access note on DRF: `https://www.django-rest-framework.org/api-guide/views/`
was **not reachable** from this environment (TLS/connection failure on repeated
attempts, `www` and non-`www`, HTTP and HTTPS). Claim 7 is therefore verified
against two other official DRF artifacts instead: the documentation source file
that renders that page, and the decorator's own source code. Both are labelled
explicitly where used, and the rendered-site wording remains **UNVERIFIED**.

---

## 1. Decorator syntax is equivalent to rebinding the name to the decorator's return value

**Claim:** `@decorator` above a function definition is equivalent to
`func = decorator(func)`; the decorator is called with the function object and
its return value is bound to the name.

**Sources**

- https://docs.python.org/3/reference/compound_stmts.html#function-definitions
- https://peps.python.org/pep-0318/ (historical rationale, Python 2.4)

**Fact (source wording)**

The Python Language Reference, §8.7 "Function definitions":

> "A function definition may be wrapped by one or more decorator expressions.
> Decorator expressions are evaluated when the function is defined, in the scope
> that contains the function definition. The result must be a callable, which is
> invoked with the function object as the only argument. The returned value is
> bound to the function name instead of the function object. Multiple decorators
> are applied in nested fashion."

The reference then gives the two-decorator example and says it is
"roughly equivalent to":

```python
def func(): pass
func = f1(arg)(f2(func))
```

> "except that the original function is not temporarily bound to the name `func`."

PEP 318, "Current Syntax", states the same equivalence for the no-argument case:

> "This is equivalent to: `func = dec2(dec1(func))` — without the intermediate
> assignment to the variable `func`."

PEP 318 also documents the argument-passing form:

> "The current syntax also allows decorator declarations to call a function that
> returns a decorator … `func = decomaker(argA, argB, ...)(func)`."

**Fact vs inference**

- Fact: evaluation happens at definition time, in the enclosing scope; the
  decorator expression must evaluate to a callable; that callable receives the
  function object as its **only** argument; its return value is what the name
  is bound to.
- Fact: the docs say "**roughly** equivalent", and explicitly carve out the
  intermediate binding of `func`.
- Inference (safe for teaching): `@f1(arg)` first evaluates `f1(arg)` and calls
  the resulting callable with the function — it is not `f1(func, arg)`.
- Nuance: the equivalence is a rebinding, not an in-place mutation of the
  function object. A decorator that returns its argument unchanged is legal and
  is a documented pattern (PEP 318 example `@onexit`: "the function isn't
  actually 'wrapped' in the usual sense").

---

## 2. Multiple decorators: application order

**Claim:** Application order is bottom-up (the decorator closest to `def` is
applied first), so the topmost decorator wraps the result.

**Sources**

- https://docs.python.org/3/reference/compound_stmts.html#function-definitions
- https://peps.python.org/pep-0318/#current-syntax

**Fact (source wording)**

The Python Reference states only that "Multiple decorators are applied in nested
fashion", and demonstrates it with:

```python
@f1(arg)
@f2
def func(): pass
```

being roughly equivalent to `func = f1(arg)(f2(func))`. It does **not** use the
words "bottom-up" or "top-down".

PEP 318 does state the direction explicitly, under "Current Syntax":

> "The rationale for the order of application (bottom to top) is that it matches
> the usual order for function-application. In mathematics, composition of
> functions (g o f)(x) translates to g(f(x)). In Python, `@g @f def foo()`
> translates to `foo=g(f(foo)`."

**Fact vs inference**

- Fact: the innermost/closest-to-`def` decorator is applied first; the topmost
  decorator is applied last and therefore wraps everything below it.
- Fact: "bottom-up" is PEP 318 wording; the current Language Reference expresses
  the same thing as "nested fashion" plus the `f1(arg)(f2(func))` example.
- Inference (safe): `@g` runs after `@f`, so `g` receives whatever `f` returned.
  A decorator that returns a non-function value changes what the next decorator
  up receives.
- Caution for the lesson: Django's `method_decorator` accepts a **list** and
  documents the *opposite* end-result convention (first element processes the
  request first). See §6 — do not transfer Python's stacking order to that list
  unthinkingly.

---

## 3. `functools.wraps`: what it copies and why

**Claim:** `functools.wraps` copies `__name__`, `__doc__`, `__dict__`,
`__wrapped__` (and more) from the wrapped function onto the wrapper, so the
wrapper does not lose the original function's metadata.

**Sources**

- https://docs.python.org/3/library/functools.html#functools.wraps
- https://docs.python.org/3/library/functools.html#functools.update_wrapper

**Fact (source wording)**

`functools.wraps` is documented as a convenience over `update_wrapper`:

> "This is a convenience function for invoking `update_wrapper()` as a function
> decorator when defining a wrapper function. It is equivalent to
> `partial(update_wrapper, wrapped=wrapped, assigned=assigned, updated=updated)`."

The copying rules themselves are documented under `update_wrapper`:

> "Update a *wrapper* function to look like the *wrapped* function. The optional
> arguments are tuples to specify which attributes of the original function are
> assigned directly to the matching attributes on the wrapper function and which
> attributes of the wrapper function are updated with the corresponding
> attributes from the original function. The default values for these arguments
> are the module level constants `WRAPPER_ASSIGNMENTS` (which assigns to the
> wrapper function's `__module__`, `__name__`, `__qualname__`,
> `__annotations__`, `__type_params__`, and `__doc__`, the documentation string)
> and `WRAPPER_UPDATES` (which updates the wrapper function's `__dict__`, i.e.
> the instance dictionary)."

`__wrapped__` is documented in the same entry:

> "To allow access to the original function for introspection and other purposes
> (e.g. bypassing a caching decorator such as `@lru_cache`), this function
> automatically adds a `__wrapped__` attribute to the wrapper that refers to the
> function being wrapped."

And the stated motivation:

> "The main intended use for this function is in decorator functions which wrap
> the decorated function and return the wrapper. If the wrapper function is not
> updated, the metadata of the returned function will reflect the wrapper
> definition rather than the original function definition, which is typically
> less than helpful."

The `wraps` example shows the effect: `example.__name__` is `'example'` and
`example.__doc__` is `'Docstring'`, with the note:

> "Without the use of this decorator factory, the name of the example function
> would have been `'wrapper'`, and the docstring of the original `example()`
> would have been lost."

Version details stated on the page: `__wrapped__` is added automatically since
3.2; `__annotations__` copied by default since 3.2; `__wrapped__` always refers
to the wrapped function since 3.4; `__type_params__` copied by default since
3.12.

**Fact vs inference**

- Fact: the copy list belongs to `update_wrapper`/`WRAPPER_ASSIGNMENTS`; `wraps`
  is the decorator-shaped convenience wrapper around it. Attributing the list to
  `wraps` alone is a common but imprecise teaching shortcut.
- Fact: `__dict__` is *updated*, not replaced (documented as `WRAPPER_UPDATES`),
  and `__wrapped__` is added by `update_wrapper`, not by a separate mechanism.
- Inference (safe): losing `__name__`/`__doc__` matters in Django because
  introspection surfaces read those attributes — URL pattern names, admin
  display, DRF schema generation, and error messages all expose the callable's
  metadata.
- Not stated: the docs do not promise that `wraps` preserves the signature for
  calling purposes. `inspect.signature` follows `__wrapped__`, which is a
  consequence of the attribute, not a stated guarantee of `wraps`.

---

## 4. Class decorators are legal; a function decorator is not automatically a method decorator

**Claim:** Class decorators are legal and receive the class object; a decorator
written for plain functions cannot simply be applied to a method.

**Sources**

- https://docs.python.org/3/reference/compound_stmts.html#class-definitions
- https://docs.djangoproject.com/en/stable/topics/class-based-views/intro/#decorating-the-class

**Fact (source wording)**

Python Language Reference, §8.8 "Class definitions":

> "Classes can also be decorated: just like when decorating functions,
> `@f1(arg) @f2 class Foo: pass` is roughly equivalent to
> `class Foo: pass` / `Foo = f1(arg)(f2(Foo))`. The evaluation rules for the
> decorator expressions are the same as for function decorators."

The grammar in the same section shows `classdef: [decorators] "class" classname ...`,
i.e. decorators are part of the class statement itself. The reference also notes
decorators were introduced by PEP 318 (functions/methods) and PEP 3129 (classes).

Django's class-based-view documentation states the method limitation directly:

> "A method on a class isn't quite the same as a standalone function, so you
> can't just apply a function decorator to the method – you need to transform it
> into a method decorator first. The `method_decorator` decorator transforms a
> function decorator into a method decorator so that it can be used on an
> instance method."

**Fact vs inference**

- Fact: a class decorator receives the class object as its single argument and
  its return value is bound to the class name.
- Fact: Django documents that a function decorator cannot be applied directly to
  an instance method, and provides `method_decorator` for that purpose.
- Inference (safe): the reason is the descriptor protocol — a plain function
  becomes a bound method on attribute access, so a wrapper that assumes a
  `request`-first signature will not receive `self` correctly. The Django docs
  state the *rule*; the descriptor explanation is Python data-model knowledge,
  not wording from the Django page.
- Boundary: "class decorator" in Python and "decorating a Django CBV class" are
  different acts. `@method_decorator(..., name="dispatch")` on a class is a
  Python class decorator whose job is to patch one method of that class.

---

## 5. Django view decorators for cross-cutting policy

**Claim:** Django ships decorators for HTTP-method restriction, authentication,
authorization, CSRF exemption, and cache prevention.

**Sources**

- https://docs.djangoproject.com/en/stable/topics/http/decorators/
- https://docs.djangoproject.com/en/stable/topics/auth/default/
- https://docs.djangoproject.com/en/stable/ref/csrf/

**Fact (source wording)**

| Family | Documented behaviour (quoted/paraphrased) | Page |
|---|---|---|
| `require_http_methods`, `require_GET`, `require_POST`, `require_safe` | "The decorators in `django.views.decorators.http` can be used to restrict access to views based on the request method. These decorators will return a `django.http.HttpResponseNotAllowed` if the conditions are not met." `require_http_methods` usage note: "request methods should be in uppercase." `require_safe` requires GET and HEAD. | topics/http/decorators |
| `login_required` | "If the user isn't logged in, redirect to `settings.LOGIN_URL`, passing the current absolute path in the query string. Example: `/accounts/login/?next=/polls/3/`." Also: "If the user is logged in, execute the view normally." Optional `login_url` and `redirect_field_name` (default `"next"`). Explicit note: "The `login_required` decorator does NOT check the `is_active` flag on a user, but the default `AUTHENTICATION_BACKENDS` reject inactive users." | topics/auth/default |
| `user_passes_test` | "performs a redirect when the callable returns `False`"; takes a callable receiving a `User` and returning `True`/`False`; `login_url` "defaults to `settings.LOGIN_URL` if you don't specify one"; `redirect_field_name` can be set to `None`. Explicit note: it "does not automatically check that the `User` is not anonymous." | topics/auth/default |
| `permission_required` | Permission names take the form `"<app label>.<permission codename>"`; accepts an iterable, in which case "the user must have all of the permissions"; "`login_url` defaults to `settings.LOGIN_URL`"; with `raise_exception` it raises `PermissionDenied`, "prompting the 403 (HTTP Forbidden) view instead of redirecting to the login page". | topics/auth/default |
| `csrf_exempt` | "This decorator marks a view as being exempt from the protection ensured by the middleware." | ref/csrf |
| `never_cache` | "This decorator adds an `Expires` header to the current date/time." and "adds a `Cache-Control: max-age=0, no-cache, no-store, must-revalidate, private` header … Each header is only added if it isn't already set." | topics/http/decorators |

Additional documented details worth carrying into the lesson:

- `require_safe` vs `require_GET`: the docs note that since some software (link
  checkers) relies on HEAD requests, "you might prefer using `require_safe`
  instead of `require_GET`".
- `login_required` composes with `permission_required(..., raise_exception=True)`:
  the docs show stacking `@login_required` above it, which "also avoids a
  redirect loop" when `LoginView`'s `redirect_authenticated_user=True`.
- Django provides CBV mixin equivalents: `LoginRequiredMixin`,
  `UserPassesTestMixin`, `PermissionRequiredMixin`, and `AccessMixin` for
  configuring denial behaviour.

**Fact vs inference**

- Fact: all six families named in the claim exist and are documented at the URLs
  above; the default redirect target for `login_required`,
  `user_passes_test` and `permission_required` is `settings.LOGIN_URL`.
- Fact: the redirect for `login_required` includes the current absolute path in
  the `next` query parameter — teaching it as "just redirects to LOGIN_URL"
  loses documented behaviour.
- Inference (safe): these decorators are policy at the view boundary; they do
  not replace model-level or service-level authorization. The docs state the
  decorator contracts, not an architecture rule.
- Not stated: the docs do not claim `csrf_exempt` is safe or appropriate for
  APIs generally; the page only defines the exemption. Any security
  recommendation around it is outside the documented wording.

---

## 6. `django.utils.decorators.method_decorator`

**Claim:** `method_decorator` adapts a function decorator for use on class-based
view methods; the documented class-level pattern is
`@method_decorator(login_required, name='dispatch')`.

**Sources**

- https://docs.djangoproject.com/en/stable/ref/utils/#django.utils.decorators.method_decorator
- https://docs.djangoproject.com/en/stable/topics/class-based-views/intro/#decorating-the-class

**Fact (source wording)**

Reference entry:

> "Converts a function decorator into a method decorator. It can be used to
> decorate methods or classes; in the latter case, `name` is the name of the
> method to be decorated and is required."
>
> "`decorator` may also be a list or tuple of functions. They are wrapped in
> reverse order so that the call order is the order in which the functions
> appear in the list/tuple."

That last sentence is the precise mechanism behind the CBV page's statement:

> "The decorators will process a request in the order they are passed to the
> decorator. In the example, `never_cache()` will process the request before
> `login_required()`."

Documented usage patterns (CBV intro, "Decorating class-based views"):

1. **URLconf, per instance:**
   `path("about/", login_required(TemplateView.as_view(template_name="secret.html")))`
   — "This approach applies the decorator on a per-instance basis. If you want
   every instance of a view to be decorated, you need to take a different
   approach."
2. **Method level:**
   ```python
   class ProtectedView(TemplateView):
       template_name = "secret.html"

       @method_decorator(login_required)
       def dispatch(self, *args, **kwargs):
           return super().dispatch(*args, **kwargs)
   ```
3. **Class level:**
   ```python
   @method_decorator(login_required, name="dispatch")
   class ProtectedView(TemplateView):
       template_name = "secret.html"
   ```
   introduced as "Or, more succinctly, you can decorate the class instead and
   pass the name of the method to be decorated as the keyword argument `name`".

Also documented:

> "`method_decorator` passes `*args` and `**kwargs` as parameters to the
> decorated method on the class. If your method does not accept a compatible set
> of parameters it will raise a `TypeError` exception."

And the docs note that the same protection as `login_required` is available via
`LoginRequiredMixin`.

**Fact vs inference**

- Fact: `method_decorator` is required when a function decorator must apply to a
  method; `name` is required when decorating the class, and is the method to
  patch (conventionally `dispatch`).
- Fact: a list/tuple is wrapped in **reverse order** so that call order matches
  list order — the list behaves like reading order, not like stacked `@` lines.
- Fact: the class-level form is described as "more succinct", not as more
  correct. The docs present three strategies and do not rank mixins vs
  decorators.
- Inference (safe): decorating `dispatch` covers every HTTP verb, which is why
  it is the documented target; decorating `get`/`post` individually would cover
  only those verbs.
- **UNVERIFIED:** the claim that the docs "recommend" decorating the class rather
  than the method. The word used is "more succinctly"; no recommendation
  sentence exists on either page.

---

## 7. DRF `@api_view` and `@permission_classes`

**Claim:** `@api_view([...])` and `@permission_classes([...])` come from
`rest_framework.decorators`; `@api_view` turns a function-based view into an
APIView-compatible view (a subclass of `APIView`).

**Sources**

- Rendered page **UNREACHABLE**:
  `https://www.django-rest-framework.org/api-guide/views/` (connection/TLS
  failure on repeated attempts).
- Official documentation **source file** for that page:
  https://raw.githubusercontent.com/encode/django-rest-framework/master/docs/api-guide/views.md
- Official implementation:
  https://raw.githubusercontent.com/encode/django-rest-framework/master/rest_framework/decorators.py

**Fact (source wording)**

From the documentation source file, "Function Based Views":

> "REST framework also allows you to work with regular function based views. It
> provides a set of simple decorators that wrap your function based views to
> ensure they receive an instance of `Request` (rather than the usual Django
> `HttpRequest`) and allows them to return a `Response` (instead of a Django
> `HttpResponse`), and allow you to configure how the request is processed."

`@api_view()`:

> "**Signature:** `@api_view(http_method_names=['GET'])`"
>
> "The core of this functionality is the `api_view` decorator, which takes a
> list of HTTP methods that your view should respond to."
>
> "By default only `GET` methods will be accepted. Other methods will respond
> with '405 Method Not Allowed'."

API policy decorators:

> "To override the default settings, REST framework provides a set of additional
> decorators which can be added to your views. These must come *after* (below)
> the `@api_view` decorator."

The available decorators are listed as `@renderer_classes`, `@parser_classes`,
`@authentication_classes`, `@throttle_classes`, `@permission_classes`,
`@content_negotiation_class`, `@metadata_class`, `@versioning_class`, and:

> "Each of these decorators is equivalent to setting their respective api policy
> attributes."
>
> "All decorators take a single argument. The ones that end with `_class` expect
> a single class while the ones ending in `_classes` expect a list or tuple of
> classes."

From the implementation (`rest_framework/decorators.py`), the `api_view`
docstring states:

> "Decorator that converts a function-based view into an APIView subclass.
> Takes a list of allowed methods for the view as an argument."

The body confirms it: it builds `WrappedAPIView = type('WrappedAPIView', (APIView,), ...)`,
sets `http_method_names` from the supplied methods (plus `options`), installs a
`handler` for each named method, and copies `__name__`, `__module__`, and the
policy attributes (`renderer_classes`, `parser_classes`, …) from the decorated
function.

**Fact vs inference**

- Fact: `api_view` takes a list/tuple of HTTP method names; the default is GET;
  disallowed methods produce 405.
- Fact: the DRF decorators are API-policy decorators mirroring `APIView`
  attributes, and they "must come *after* (below) the `@api_view` decorator".
- Fact (from the project's own code, not the prose page): `api_view` returns a
  class that subclasses `APIView`, rather than a plain closure over the original
  function. The prose docs describe the *contract* (Request/Response adaptation,
  policy configuration); "APIView subclass" is the implementation's own wording.
- **UNVERIFIED:** the rendered documentation page's exact hyperlink text and
  headings, because the site could not be fetched. Do not quote the DRF site's
  navigation or anchors in the lesson without re-checking from a networked
  environment.
- Inference (safe): because the returned object is a class, calling it is
  Django's normal view-callable path, and `APIView.dispatch` provides the
  authentication/permission/throttle pipeline described on the same page.

---

## 8. Documented caveats: decorating CBVs, and decorator order

**Claim:** There are documented caveats about applying function decorators to
class-based views, and about decorator order (including `csrf_exempt`).

**Sources**

- https://docs.djangoproject.com/en/stable/topics/class-based-views/intro/#decorating-class-based-views
- https://docs.djangoproject.com/en/stable/ref/utils/#django.utils.decorators.method_decorator
- https://docs.djangoproject.com/en/stable/ref/csrf/#django.views.decorators.csrf.csrf_exempt
- https://raw.githubusercontent.com/encode/django-rest-framework/master/docs/api-guide/views.md
- https://raw.githubusercontent.com/django/django/stable/6.1.x/django/views/decorators/csrf.py
- https://raw.githubusercontent.com/django/django/stable/6.1.x/django/middleware/csrf.py

**Fact (source wording)**

Class-based views (documented):

- "Since class-based views aren't functions, decorating them works differently
  depending on if you're using `as_view()` or creating a subclass."
- "A method on a class isn't quite the same as a standalone function, so you
  can't just apply a function decorator to the method – you need to transform it
  into a method decorator first."
- "`method_decorator` passes `*args` and `**kwargs` as parameters to the
  decorated method on the class. If your method does not accept a compatible set
  of parameters it will raise a `TypeError` exception."
- URLconf decoration applies "on a per-instance basis"; class decoration is
  needed so that "every instance of `ProtectedView` will have login protection".

Ordering (documented):

- Python: decorators are applied "in nested fashion"; PEP 318 states the order
  is "bottom to top".
- `method_decorator` with a list/tuple: "They are wrapped in reverse order so
  that the call order is the order in which the functions appear in the
  list/tuple."
- CBV page: "The decorators will process a request in the order they are passed
  to the decorator. In the example, `never_cache()` will process the request
  before `login_required()`."
- DRF: policy decorators "must come *after* (below) the `@api_view` decorator."

CSRF (documented):

- `csrf_exempt`: "This decorator marks a view as being exempt from the
  protection ensured by the middleware." Nothing on the page states a rule about
  its position relative to other decorators.

CSRF (official implementation, **not** prose documentation):

```python
def csrf_exempt(view_func):
    """Mark a view function as being exempt from the CSRF view protection."""
    ...
    _view_wrapper.csrf_exempt = True
    return wraps(view_func)(_view_wrapper)
```

and the middleware reads that marker:

```python
if getattr(callback, "csrf_exempt", False):
    return None
```

**Fact vs inference**

- Fact: Django documents that function decorators cannot be applied directly to
  methods, that `method_decorator` is the adapter, that class-level decoration
  requires `name`, that `*args`/`**kwargs` must be compatible or `TypeError` is
  raised, and that list order equals call order.
- Fact: DRF documents that its policy decorators go below `@api_view`.
- **UNVERIFIED:** any documented statement about how decorator order interacts
  with `csrf_exempt`. The reference page documents the exemption only; it says
  nothing about stacking position.
- Inference from official source (label as inference, optionally demonstrate in
  a lesson): the exemption is an **attribute** (`csrf_exempt = True`) on the
  callable the middleware inspects. Therefore a decorator applied *above*
  `csrf_exempt` that returns a fresh wrapper without copying that attribute
  would hide the marker. This follows from the source shown above, not from
  prose documentation, and should be verified experimentally if taught.
- Inference (safe): `wraps(view_func)` inside `csrf_exempt` means decorating
  order relative to `functools.wraps`-based decorators behaves consistently;
  decorators that rebuild the callable without `wraps` are the risk case.

---

## Contradictions and nuances

Common teaching simplifications, set against the official wording:

1. **"`@decorator` is exactly `func = decorator(func)`."** The Python Reference
   says "**roughly** equivalent" and adds "except that the original function is
   not temporarily bound to the name `func`". The difference matters for
   introspection and for recursive references during definition.

2. **"Decorators apply bottom-up."** The current Language Reference never says
   "bottom-up"; it says "applied in nested fashion" and shows
   `f1(arg)(f2(func))`. The explicit "bottom to top" rationale lives in PEP 318.
   Also easy to miss: `@f1(arg)` calls `f1(arg)` **first**, then applies the
   result to the function.

3. **"`functools.wraps` copies `__name__`, `__doc__`, `__dict__` and
   `__wrapped__`."** The authoritative list is `WRAPPER_ASSIGNMENTS` /
   `WRAPPER_UPDATES` under `update_wrapper`, and it also includes `__module__`,
   `__qualname__`, `__annotations__` and (3.12+) `__type_params__`. `wraps`
   itself is documented as `partial(update_wrapper, ...)`. `__wrapped__` is
   added by `update_wrapper`, not by `wraps` specifically.

4. **"A decorator is a decorator."** Python class decorators are legal and
   receive the class (PEP 3129; Reference §8.8), but Django explicitly documents
   that a function decorator cannot be dropped onto an instance method — it must
   be converted with `method_decorator`. The two facts are often merged into one
   inaccurate sentence.

5. **"`login_required` redirects to `LOGIN_URL`."** True, but incomplete: it also
   appends the current absolute path as `?next=...`, accepts `login_url` and
   `redirect_field_name`, and does **not** check `is_active`. Similarly,
   `permission_required` defaults `login_url` to `settings.LOGIN_URL` and only
   produces a 403 when `raise_exception=True`.

6. **"Use `method_decorator` on the class; that's the recommended way."** The
   docs say "more succinctly", not "recommended". They present three strategies
   (URLconf per-instance, method-level, class-level) and also point at
   `LoginRequiredMixin`. The only hard requirements stated are `name` for
   class-level use and `*args`/`**kwargs` compatibility.

7. **"Decorator order is always Python's bottom-up order."** Not for
   `method_decorator` lists: the docs state the list is wrapped "in reverse
   order so that the call order is the order in which the functions appear in
   the list/tuple", i.e. `[never_cache, login_required]` runs `never_cache`
   first. DRF has its own rule too: policy decorators must sit **below**
   `@api_view`. This is the single most likely place for a lesson to teach a
   wrong mental model.

8. **"Decorator order doesn't matter for `csrf_exempt`."** No official prose
   statement covers ordering for `csrf_exempt`. The documented fact is only that
   it "marks a view as being exempt". The attribute-based mechanism is visible in
   the official source but is **not** documented as a rule — mark any ordering
   advice as inference until demonstrated.

9. **"`@api_view` just wraps the function in a closure."** The project's own
   docstring says it "converts a function-based view into an APIView subclass";
   the implementation creates `WrappedAPIView(APIView)`. The prose page instead
   emphasises the Request/Response adaptation and policy configuration. Teaching
   only the closure picture misdescribes what the decorator returns.

10. **PEP 318 is historical.** It predates PEP 614 (Python 3.9), and still says
    "arbitrary expressions will not work". The current Reference notes that since
    3.9 "Functions may be decorated with any valid `assignment_expression`".
    Quote PEP 318 for the *order rationale*, not for current grammar limits.
