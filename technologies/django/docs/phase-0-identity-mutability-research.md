# Python object identity and mutability — primary-source research

Scope: official Python documentation and official Django documentation only.
Pages actually fetched for this note showed Python **3.15.3** documentation and
Django **6.1** documentation (the Django `stable` alias resolved to 6.1).

Reading guide:

- **Fact** = what the cited official page actually says (brief paraphrase, with
  short quoted fragments only where the exact wording matters).
- **Inference** = a conclusion drawn from those facts for the lesson. Inference
  is labelled as such and is not presented as official wording.

---

## 1. Everything is an object; variables are names/bindings; assignment does not copy

**Claim:** Every value in Python is an object; variables are bindings/names
referencing objects; assignment rebinds a name and does not copy the object.

**Sources**

- https://docs.python.org/3/reference/datamodel.html#objects-values-and-types
- https://docs.python.org/3/reference/executionmodel.html#binding-of-names
- https://docs.python.org/3/faq/programming.html#why-did-changing-list-y-also-change-list-x
- https://docs.python.org/3/faq/programming.html#when-can-i-rely-on-identity-tests-with-the-is-operator

**What the sources actually say**

- Fact (Data model, 3.1): “All data in a Python program is represented by
  objects or by relations between objects. Even code is represented by objects.”
  Every object has an identity, a type and a value; identity never changes once
  created. The Data model also notes `(e = f = [])` “assigns the *same* object
  to both *e* and *f*.”
- Fact (Execution model, 4.2.1): “*Names* refer to objects. Names are introduced
  by name binding operations,” and assignment targets that are identifiers are
  listed among the constructs that bind names.
- Fact (Programming FAQ, “Why did changing list ‘y’ also change list ‘x’?”):
  “Variables are simply names that refer to objects. Doing `y = x` doesn’t
  create a copy of the list – it creates a new variable `y` that refers to the
  same object `x` refers to.”
- Fact (Programming FAQ, identity tests): “Assignments create new names but do
  not change object identity. After the assignment `new = old`, it is guaranteed
  that `new is old`.”

**Verdict:** Supported. The “does not copy” part is stated most directly for
`y = x` in the FAQ; the general binding model is stated in the Execution model.

**Inference (lesson wording):** A plain name assignment such as `b = a` makes
`b` refer to the already-existing object; it is not a copy operation. (Stated
only for name assignment — see the `+=` nuance in §3.)

---

## 2. Identity (`is`, `id()`) vs equality (`==`); `is` for singletons such as `None`

**Claim:** `is`/`id()` test identity (same object), `==` tests value equality,
and `is` is the correct test for singletons such as `None`.

**Sources**

- https://docs.python.org/3/reference/expressions.html#is-not
- https://docs.python.org/3/reference/expressions.html#value-comparisons
- https://docs.python.org/3/library/functions.html#id
- https://docs.python.org/3/faq/programming.html#when-can-i-rely-on-identity-tests-with-the-is-operator

**What the sources actually say**

- Fact (Expressions, 6.10.3): “The operators `is` and `is not` test for an
  object’s identity: `x is y` is true if and only if *x* and *y* are the same
  object. An Object’s identity is determined using the `id()` function.”
- Fact (Expressions, 6.10.1): “The operators `<`, `>`, `==`, `>=`, `<=`, and `!=`
  compare the values of two objects.”
- Fact (Built-in functions, `id()`): `id()` returns an integer “guaranteed to be
  unique and constant for this object during its lifetime. Two objects with
  non-overlapping lifetimes may have the same `id()` value.” (CPython detail:
  the address in memory.)
- Fact (Expressions, 6.10.1): “`None` and `NotImplemented` are singletons. PEP 8
  advises that comparisons for singletons should always be done with `is` or
  `is not`, never the equality operators.”
- Fact (Programming FAQ): identity tests “can *only* be substituted for equality
  tests when object identity is assured,” listing as guaranteed cases (1)
  assignment and (2) container storage of references, and (3) singletons: “After
  the assignments `a = None` and `b = None`, it is guaranteed that `a is b`
  because `None` is a singleton.” The FAQ also calls an identity test “the
  preferred way to check for `None`” per PEP 8.

**Verdict:** Supported, with the `id()` lifetime nuance below.

**Nuances in the sources**

- Fact: default equality for `object` is identity-based, motivated by wanting
  `x is y` to imply `x == y`; but the consistency rules (reflexivity etc.) are
  ones types “should” follow — “Python does not enforce these consistency
  rules.” Counterexample given in the same section: for `x = float('NaN')`,
  `x == x` is false.
- Inference: teach `is` for singleton checks (`None`, `NotImplemented`) and for
  “same object?” questions; teach `==` for value questions. Do not teach
  “`is` implies `==`” as a language guarantee for custom types.

---

## 3. Immutable vs mutable types; shallow tuple immutability; aliasing

**Claim:** Immutable types include `int`, `str`, `tuple`, `frozenset`; mutable
types include `list`, `dict`, `set`. “Changing” an immutable creates a new
object and rebinds; mutating a mutable is visible through all aliases. Tuple
immutability is shallow.

**Sources**

- https://docs.python.org/3/reference/datamodel.html#objects-values-and-types
- https://docs.python.org/3/reference/datamodel.html#immutable-sequences
- https://docs.python.org/3/reference/datamodel.html#mutable-sequences
- https://docs.python.org/3/reference/datamodel.html#set-types
- https://docs.python.org/3/reference/datamodel.html#dictionaries
- https://docs.python.org/3/faq/programming.html#why-did-changing-list-y-also-change-list-x

**What the sources actually say**

- Fact (Data model, 3.1): “numbers, strings and tuples are immutable, while
  dictionaries and lists are mutable.” Mutability “is determined by its type.”
- Fact (Data model, 3.2.5.1): an immutable sequence “cannot change once it is
  created. (If the object contains references to other objects, these other
  objects may be mutable and may be changed; however, the collection of objects
  directly referenced by an immutable object cannot change.)” Strings and
  tuples are listed as immutable sequences.
- Fact (Data model, 3.2.5.2): “Mutable sequences can be changed after they are
  created.” Lists are listed there.
- Fact (Data model, 3.2.6): sets “represent a mutable set” modifiable via e.g.
  `add()`; frozensets “represent an immutable set” and are hashable.
- Fact (Data model, 3.2.7.1): “Dictionaries are mutable.”
- Fact (Data model, 3.1, containers paragraph): “if an immutable container (like
  a tuple) contains a reference to a mutable object, its value changes if that
  mutable object is changed.” The same section says the value of an immutable
  container containing a mutable object can change, yet “the container is still
  considered immutable, because the collection of objects it contains cannot be
  changed.”
- Fact (Programming FAQ): for a mutable object “we can use some specific
  operations to mutate it and all the variables that refer to it will see the
  change”; for an immutable object, “operations that transform that value into
  a new value always return a new object.” Its worked example: `x = x + 1` does
  not mutate the int `5`; it creates “a new object (the int `6`) and assigning
  it to `x` (that is, changing which object `x` refers to).”

**Verdict:** Supported in substance; two source-level nuances matter for precise
lesson wording (next bullets).

**Nuances in the sources**

- Fact (FAQ, augmented assignment): “`+=` mutates lists but not tuples or ints”
  (`a_list += [1, 2, 3]` is equivalent to `extend` and mutates; `some_tuple += …`
  and `some_int += 1` create new objects). So “rebinds vs mutates” depends on the
  operation and the type, not only on mutability.
- Fact (Data model, 3.1, last paragraph) qualifies the FAQ’s “always return a
  new object”: for immutable types, “operations that compute new values may
  actually return a reference to any existing object with the same type and
  value.” See §4.
- Fact (Data model, 3.2.7.2, Python 3.15 docs): a new immutable mapping type,
  `frozendict`, was added in 3.15. The claim’s type lists are therefore
  illustrative, not exhaustive.
- Inference: for the lesson, say an operation on an immutable *produces a value
  bound to the name only if you assign it* (or use `+=` on that name type); a
  bare expression such as `x + 1` by itself rebinds nothing. The sources’
  observable guarantee is the rebinding/aliasing behaviour, not the allocation
  of a fresh object every time.

---

## 4. CPython may cache/canonicalize some objects; `is` on values is not reliable

**Claim:** CPython may cache/canonicalize some objects (small ints, interned
strings), so `is` results for values are implementation details and must not be
relied on.

**Sources**

- https://docs.python.org/3/reference/datamodel.html#objects-values-and-types
- https://docs.python.org/3/reference/expressions.html#literals-and-object-identity
- https://docs.python.org/3/library/sys.html#sys.intern
- https://docs.python.org/3/faq/programming.html#when-can-i-rely-on-identity-tests-with-the-is-operator

**What the sources actually say**

- Fact (Data model, 3.1): for immutable types an implementation may reuse an
  existing object with the same type and value. “For example, after `a = 1; b = 1`,
  *a* and *b* may or may not refer to the same object with the value one,
  depending on the implementation… This behaviour depends on the implementation
  used, so should not be relied upon.”
- Fact (Expressions, 6.2.3.1): “Multiple evaluations of literals with the same
  value … may obtain the same object or a different object with the same value.”
  Marked “CPython implementation detail”: small integers evaluate to the same
  object (`x = 7; y = 7; x is y` → `True`), large integers to different objects
  (`123456789` → `False`); “This behavior may change in future versions of
  CPython. In particular, the boundary between ‘small’ and ‘large’ integers has
  already changed in the past.”
- Fact (`sys.intern`): “Enter *string* in the table of ‘interned’ strings and
  return the interned string – which is *string* itself or a copy.” It adds:
  “Normally, the names used in Python programs are automatically interned, and
  the dictionaries used to hold module, class or instance attributes have
  interned keys.”
- Fact (Programming FAQ): “identity tests should not be used to check constants
  such as `int` and `str` which aren’t guaranteed to be singletons,” with
  examples `10_000_000 is (5_000_000 + 5_000_000)` → `False` and
  `'Python' is ('Py' + 'thon')` → `False`.

**Verdict:** Supported. The fetched pages do **not** state a specific small-int
range; they deliberately present only examples and warn the boundary has changed
before and may change again.

**Nuances in the sources**

- Fact: automatic interning as described covers program names and attribute
  dictionary keys; `sys.intern()` is the explicit canonicalization API. The
  sources do not guarantee that arbitrary equal string literals/expressions are
  the same object (FAQ counterexample above).
- Inference: teach “equal immutable values may or may not be the same object”;
  use `==` for values and reserve `is` for the guaranteed cases in §2. Do not
  present a numeric small-int range as a language guarantee on the basis of
  these pages.

---

## 5. Mutable default argument pitfall

**Claim:** Default values are evaluated once at function definition time and
shared across calls.

**Sources**

- https://docs.python.org/3/tutorial/controlflow.html#default-argument-values
- https://docs.python.org/3/faq/programming.html#why-are-default-values-shared-between-objects
- https://docs.python.org/3/reference/expressions.html#calls

**What the sources actually say**

- Fact (Tutorial, 4.9.1): “The default values are evaluated at the point of
  function definition in the *defining* scope.” **Important warning:** “The
  default value is evaluated only once. This makes a difference when the default
  is a mutable object such as a list, dictionary, or instances of most classes.”
  The worked example `def f(a, L=[])` accumulates `[1]`, `[1, 2]`, `[1, 2, 3]`
  across calls; the recommended fix is `L=None` plus creating a new list inside.
- Fact (Programming FAQ): “Default values are created exactly once, when the
  function is defined. If that object is changed … subsequent calls to the
  function will refer to this changed object.” It calls using `None` and
  creating a fresh object inside “good programming practice,” and notes
  immutable defaults such as numbers, strings, tuples and `None` are “safe from
  change.”
- Fact (Expressions, 6.3.3 Calls): “Default values are calculated, once, when
  the function is defined; thus, a mutable object such as a list or dictionary
  used as default value will be shared by all calls that don’t specify an
  argument value for the corresponding slot; this should usually be avoided.”

**Verdict:** Supported, in nearly identical wording across all three pages.

**Inference (nuance from §3):** “Tuples are safe” holds only shallowly — a tuple
default that *contains* a mutable object can still be affected through that
contained object, per the Data model’s shallow-immutability rule. The FAQ’s
“safe from change” wording should not be taught as deep immutability.

---

## 6. Django preview: QuerySet chaining returns a new QuerySet; evaluation is lazy

**Claim:** QuerySet chaining methods such as `filter()` return a NEW QuerySet
(a clone) and do not mutate the original; evaluation is lazy.

**Sources**

- https://docs.djangoproject.com/en/stable/topics/db/queries/#filtered-querysets-are-unique
- https://docs.djangoproject.com/en/stable/topics/db/queries/#querysets-are-lazy
- https://docs.djangoproject.com/en/stable/topics/db/queries/#caching-and-querysets
- https://docs.djangoproject.com/en/stable/ref/models/querysets/#when-querysets-are-evaluated
- https://docs.djangoproject.com/en/stable/ref/models/querysets/#methods-that-return-new-querysets
- https://docs.djangoproject.com/en/stable/ref/models/querysets/#django.db.models.query.QuerySet.all

**What the sources actually say**

- Fact (Making queries, “Filtered `QuerySet`s are unique”): “Each time you refine
  a `QuerySet`, you get a brand-new `QuerySet` that is in no way bound to the
  previous `QuerySet`. Each refinement creates a separate and distinct
  `QuerySet`.” Worked example concludes: “The initial `QuerySet` (`q1`) is
  unaffected by the refinement process.”
- Fact (Making queries, `filter()`/`exclude()` definitions): each “Returns a new
  `QuerySet` containing objects that match / do *not* match the given lookup
  parameters.”
- Fact (QuerySet API reference, class doc): “To make this work, most `QuerySet`
  methods return new querysets.”
- Fact (QuerySet API reference, “Methods that return new `QuerySet`s”): “These
  methods do not run database queries, therefore they are safe to run in
  asynchronous code.”
- Fact (QuerySet API reference, `all()`): “Returns a *copy* of the current
  `QuerySet` (or `QuerySet` subclass).”
- Fact (Making queries, “`QuerySet`s are lazy”): “the act of creating a
  `QuerySet` doesn’t involve any database activity… Django won’t actually run
  the query until the `QuerySet` is *evaluated*.”
- Fact (QuerySet API reference, “When `QuerySet`s are evaluated”): “a `QuerySet`
  can be constructed, filtered, sliced, and generally passed around without
  actually hitting the database. No database activity actually occurs until you
  do something to evaluate the queryset.” Evaluation triggers listed: iteration,
  asynchronous iteration, slicing (with caveats), pickling, `repr()`, `len()`,
  `list()`, and boolean testing.

**Verdict:** Supported for refinement/chaining methods, with the scope nuances
below. The word “clone” does not appear on the fetched pages; official wording
is “brand-new … separate and distinct”, “new `QuerySet`”, and (for `all()`)
“a *copy*”.

**Nuances in the sources**

- Fact: “most” methods return new querysets (class doc). The reference groups
  methods into “Methods that return new `QuerySet`s” (non-blocking) versus
  methods that do not return querysets — e.g. `get()`/`first()` “force execution
  of the queryset and are blocking” (Making queries, asynchronous queries
  section: https://docs.djangoproject.com/en/stable/topics/db/queries/#queryset-and-manager-methods).
  So “all chaining methods are lazy / non-mutating” would overstate the docs.
- Fact (Making queries, “Caching and `QuerySet`s”): on first evaluation Django
  “saves the query results in the `QuerySet`’s cache”; subsequent evaluations
  reuse it. So evaluating a `QuerySet` mutates *that object’s cache state* even
  though refinement does not mutate the original’s query.
- Fact (QuerySet API reference, slicing): slicing an unevaluated `QuerySet`
  “usually returns another unevaluated `QuerySet`”, but using a slice “step”
  parameter executes the query and returns a list; slicing an evaluated
  `QuerySet` also returns a list.
- Inference: precise lesson wording is “refinement methods (`filter`, `exclude`,
  `order_by`, …) return a new, unevaluated `QuerySet` and leave the original’s
  query unaffected; nothing hits the database until evaluation — and evaluation
  caches results on that `QuerySet` object.”

---

## Contradictions and nuances found (summary)

1. **“Immutable change always creates a new object” is an oversimplification in
   the FAQ.** The Data model (§3.1) explicitly allows operations on immutables
   to return an existing object with the same type/value, and §6.2.3.1 shows
   small-int literals reusing one object. The reliable, teachable guarantee is
   name/alias behaviour, not fresh allocation.
2. **`+=` breaks the simple mutable/immutable story.** It mutates lists in place
   but rebinds ints/tuples to new objects (FAQ). A bare expression (`x + 1`)
   rebinds nothing at all.
3. **Identity guarantees are narrower than “`is` = `==` for the same object.”**
   `id()` values can be reused after an object’s lifetime ends; `x is y ⇒ x == y`
   is a should-follow rule Python does not enforce (`float('NaN')` counterexample
   in the docs). Guaranteed `is` cases per the FAQ: assignment, container
   storage, and singletons (`None`).
4. **No small-int range is stated in the fetched official pages** — only examples
   (7 vs 123456789) plus a warning that the boundary “has already changed in the
   past” and may change. Likewise, interning guarantees in the sources cover
   `sys.intern()` and automatically interned names/attribute keys, not arbitrary
   equal strings (`'Python' is 'Py' + 'thon'` is `False` in the FAQ).
5. **Django wording is narrower than “clone / never mutates.”** Docs say most
   refinement methods return a “brand-new”/“new” `QuerySet` and the original is
   “unaffected by the refinement process”; `all()` “Returns a *copy*”. But
   non-refinement methods evaluate (and block), slicing with a step evaluates
   and returns a list, and evaluation populates the same `QuerySet`’s cache.
   “Clone” is not official terminology on the fetched pages.
6. **Type lists are illustrative, not exhaustive.** The fetched Python 3.15 docs
   add `frozendict` as an immutable mapping (Added in version 3.15), and the
   shallow-immutability rule means even “safe” immutable defaults/containers can
   be affected through contained mutable objects.
