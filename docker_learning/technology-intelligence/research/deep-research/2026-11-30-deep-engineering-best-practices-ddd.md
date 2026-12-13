# تقرير الاستخبارات التقنية — Deep Research

> الموضوع: ممارسات Domain-Driven Design (DDD) الحديثة | التاريخ: 2026-11-30
> النمط: C — Deep Research | الحالة العامة: مختلط | العمق: Deep | النمط التنفيذي: Direct / `@engineering-best-practices`
> ضبط النطاق: يغطي التقرير ممارسات التصميم ومصادرها الأصلية/الأولية فقط، ولا يغطي إصدارات المنتجات أو ملاحظات الإصدار. كل حكم تحليلي مفصول عن الحقائق، وما لا يدعمه مصدر مفتوح يُوسم `غير موثّق`.

## 1. الملخص التنفيذي (Executive Summary)

- **الحقائق المؤكدة:** يعرّف Domain-Driven Design بأنه نهج لتطوير برمجيات الاحتياجات المعقدة عبر ربط التنفيذ بنموذج متطوّر لمفاهيم العمل الأساسية، وليس تقنية ولا منهجية بحد ذاتها ([What is Domain-Driven Design?](https://www.dddcommunity.org/learning-ddd/what_is_ddd/) — Domain-Driven Design Community، نُشر 2007-03-28، وُصول 2026-11-30). ويُقسّم Microsoft الممارسة إلى strategic DDD لتحديد البنية واسعة النطاق و tactical DDD لتصميم نموذج المجال داخل bounded context ([Use Domain Analysis to Model Microservices](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) — Microsoft، نُشر 2026-02-23، وُصول 2026-11-30).
- **الحكم المختصر:** HIGH PRIORITY لتعلّم DDD وتجربته في المجالات المعقدة ضمن سياق.backend engineering و .NET/Java/Python/JS وتعلّم Docker، بشرط تطبيقه انتقائيًا لكل bounded context لا كقالب شامل لكل خدمة ([Designing a DDD-oriented microservice](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/ddd-oriented-microservice) — Microsoft، نُشر 2021-01-13، وُصول 2026-11-30).
- **أكبر مخاطرة:** تحويل CQRS و Event-Driven Architecture إلى افتراض افتراضي يضيف eventual consistency، وتكرار الرسائل، وتعقيد المراقبة دون حاجة معمارية تبرّره ([CQRS Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs) — Microsoft، نُشر 2025-02-20، وُصول 2026-11-30؛ [CQRS](https://martinfowler.com/bliki/CQRS.html) — Martin Fowler، نُشر 2011-07-14، وُصول 2026-11-30؛ [Event-Driven Architecture Style](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven) — Microsoft، نُشر 2026-03-06، وُصول 2026-11-30).
- **التحليل:** «الحداثة» في DDD هنا تعني نضجًا في تطبيق المبادئ القديمة داخل خدمات/حاويات وأنظمة غير متزامنة، لا ظهور إصدار جديد من DDD؛ لأن المصدر الأصلي يؤكد أنه ليس تقنية أو methodology ([What is Domain-Driven Design?](https://www.dddcommunity.org/learning-ddd/what_is_ddd/) — 2007-03-28).
- **التوصية:** ابدأ بـ Ubiquitous Language و Bounded Contexts و Aggregates، ثم أضف CQRS أو Outbox فقط عند وجود حاجة مُثبتة بالتزامن أو بتباين读/write. لا شيء من هذا التقرير يُعد اعتمادًا أو تعديلًا لمشروع إنتاجي.

## 2. أحدث أخبار التقنية (Latest Technology News)

**الحقائق المؤكدة — الخلفية الزمنية للمصادر التي فُتحت فعليًا:**

| التاريخ | الحدث الموثّق في المصدر | المصدر |
|---|---|---|
| 2007-03-28 | نشر تعريف DDD الذي يركّز على core domain والتعاون مع domain experts. | [S2] |
| 2011-07-14 | نشر Fowler لمصطلح CQRS ونسب أوّل ما سمعه منه إلى Greg Young، مع تحذير صريح من تعقيده. | [S3] |
| 2020-01-30 / 2021-01-13 | نشرإرشادات Microsoft لـ `.NET` حول domain model و DDD-oriented microservice. | [S5] / [S4] |
| 2025 (سنة فقط) | OWASP Top 10:2025 هو «الإصدار الأحدث» حسب صفحة المشروع، دون يوم نشر مذكور في الصفحة التي فُتحت. | [S11] / [S12] |
| 2025-02-20 | تاريخ `ms.date` لصفحة CQRS في Azure Architecture Center. | [S7] |
| 2026-02-23 | تاريخ `ms.date` لصفحتي domain analysis و transactional outbox. | [S6] / [S8] |
| 2026-03-06 | تاريخ `ms.date` لصفحة Event-Driven Architecture Style. | [S10] |
| 2026-08-13 | تاريخ `ms.date` لصفحة Idempotent Consumer. | [S9] |
| 2026-11-30 | تاريخ الوصول لكل المصادر في هذا التقرير. | كل المصادر |

**التحليل:** لا توجد «أخبار إصدار» لـ DDD نفسه ضمن النطاق المسموح؛ التواريخ أعلاه تواريخ نشر/تحديث وثائق ومعايير، وليست تواريخ إصدار ممارسة أو حزمة. صفحة [DDD Resources](https://www.domainlanguage.com/ddd/) تعرض غلاف كتاب بعنوان «Eric Evans 2004» وتشير إلى DDD Reference باسم ملف `DDD_Reference_2015-03.pdf`، لكن تاريخ نشر الصفحة نفسها وتاريخ环形 المرجع داخل المستند لم يتأكدا من المستند لأن قارئ PDF لم يفتح النص؛ لذلك يُوسم تاريخ المرجع بـ `غير موثّق`. لم تُفتح مصادر إصدارات منتجات، التزامًا بمنع الانحراف إلى product release notes.

**التوصيات:** لا تستخدم هذا القسم كقائمة «جديد هذا الأسبوع»؛ الاستنتاج الزمني الوحيد المفيد هو أن إرشادات Microsoft للأنماط المرتبطة بـ DDD خضعت لتحديثات في 2026، بينما المفاهيم الأساسية أقدم بعقود.

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

**الحقائق المؤكدة:** لا ينطبق هذا القسم على موضوع ممارسات DDD؛ لم تُفتح أو تُقيَّم أي أداة ذكاء اصطناعي، واستُبعدت مواد مثل مقالات context mapping المرتبطة بـ AI لتجنّب توسيع النطاق خارج Direct Mode.

**التحليل:** بعض صفحات Microsoft المستخدمة تحمل وسم `ai-assisted` في بياناتها الوصفية ([S6] و [S9])؛ هذا وسم لعملية إعداد الوثيقة، وليس دليلًا على أداة DDD أو على جودة النص، ولا يُستخدم كمرجع لتوصية تقنية.

**التوصيات:** لا توصية في هذا القسم. أي ادعاء حول «أدوات AI حديثة لـ DDD» ضمن هذه الجولة يُوسم `غير موثّق`.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

**الحقائق المؤكدة — أدوات/موارد مساندة مذكورة في المصادر الأولية، ولم تُثبّت أو تُعتمد:**

- [OWASP ASVS V8 Authorization](https://github.com/OWASP/ASVS/blob/master/5.0/en/0x17-V8-Authorization.md) و [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) مذكوران داخل [OWASP Top 10:2025 A01](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/) كمراجع للوقاية ([S12]).
- [OpenAPI specification](https://spec.openapis.org/oas/latest.html) مذكور في إرشادات Microsoft كوسيط لوصف واجهات REST بين bounded contexts ([S6]).
- عيّنات Microsoft: `eShopOnContainers` و `Azure-Samples/transactional-outbox-pattern` مذكورة داخل الوثائق كمراجع تنفيذية ([S4]، [S5]، [S8]). لم تُفتح مستودعاتها GitHub مباشرة في هذه الجولة، لذلك حالة الترخيص والصيانة لها `غير موثّق`.
- مهارات قابلة لإعادة الاستخدام لا تُعد برمجيات: domain analysis، defining bounded contexts، context map، event storming، وてصميم aggregates؛ وردت صراحة في [S6].

**التحليل:** هذه الموارد تدعم تطبيق DDD لكنها لا تُعرّف DDD؛ الاعتماد عليها كـ«أدوات DDD رسمية» سيكون توسّعًا غير مدعوم بالنصوص المفتوحة.

**التوصيات:** اقرأ المواصفات والمعايير قبل أي عيّنة كود؛ لا تُضف أي حزمة أو مستودع إلى مشروعك بناءً على هذا التقرير.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

**الحقائق المؤكدة:**

- لا يوجد «إصدار DDD» موثّق في المصادر؛ DDD وُصف بأنه approach و structure of practices و terminology، لا technology ولا methodology ([S2]).
- إرشادات .NET تذكر أن الطبقة domain model يجب أن تكون POCOs بلا تبعية مباشرة على infrastructure، وأن EF Core 2.0 وما بعده يتضمّن Owned Entities لتسهيل value objects ([S5])؛ هذا بيان قدرة داخل وثيقة إرشادية، وليس إعلان إصدار جديد في هذه الجولة.
- OWASP Top 10:2025 هو الإصدار الأحدث المعروض في صفحة المشروع، بترخيص CC BY 3.0 الظاهر في صفحة الإصدار ([S11]، [S12]).
- صفحات Azure Architecture Center التي استُخدمت تحمل تواريخ `ms.date` و `updated_at` موضحة في القسم 2 والقسم 10.

**التحليل:** مسار «الترقية» في DDD ليس ترقية حزمة بل إعادة نظر في الحدود والنماذج cuando تتغيّر المتطلبات؛ ويُصرّح Microsoft بأن تقييم حدود الخدمة جهد مستمر وقد يعيد تعريف الحدود ([S6]). لا توجد أدلة أولية مفتوحة في هذه الجولة تخص تطبيق DDD في بإصدارات Java أو Python أو JS محددة؛ أي مقارنة إصدارية لهذه اللغات `غير موثّق`.

**التوصيات:** تعامل مع تواريخ الوثائق كتواريخ مرجعية فقط، ولا تستنتج توافقًا إصداريًا لمشروعك من هذا التقرير. الخطوة العملية: راجع وثائق اللغة/الإطار الخاصة بمشروعك قبل تطبيق أي مثال.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

### 6.1 Ubiquitous Language — المصدر الأصلي: Eric Evans / DDD Community

- **الحقائق المؤكدة:** Microsoft يصف Ubiquitous Language بأنها مفردات مشتركة يبنيها المطوّرون وخبراء المجال داخل كل bounded context، وتُستخدم في المحادثات والتوثيق والكود؛ وكلمة واحدة مثل `account` قد تعني أشياء مختلفة في سياقات مختلفة ([S6]). صفحة DDD الأصلية تجعل التعاون الإبداعي بين التقنيين وخبراء المجال جزءًا من premis المعلن ([S2]).
- **التحليل:** الفائدة تقليل سوء الفهم، لكن التكلفة التنظيمية حقيقية: تحتاج维持 المصطلحات عبر الكود والوثائق والاختبارات. لا يوجد في المصادر المفتوحة رقم مُقاس لتحسين الإنتاجية؛ أي نسبة تحسين `غير موثّق`.
- **التوصيات:** درجة HIGH PRIORITY؛ ابدأ بمعجم مصطلحات لكل bounded context قبل تغيير أي بنية.

### 6.2 Strategic DDD: Bounded Contexts و Context Map و Subdomain Types

- **الحقائق المؤكدة:** bounded context هو الحد الذي ينطبق داخله نموذج مجال محدد؛ وتصنيف subdomains إلى core و supporting و generic يوجّه مقدار الجهد التصميمي ([S6]). Microsoft يذكر علاقات Context Map incl. Customer-Supplier و Open Host Service / Published Language و Anti-corruption Layer و Separate Ways، ويشير إلى Evans والممارسين اللاحقين ([S6]). وفي إرشاد .NET، «DDD is about boundaries»، وقد يتكوّن BC واحد من عدة خدمات فيزيائية ([S4]).
- **التحليل:** الحدود الأصغر ليست هدفًا تلقائيًا؛ المصدر يحذّر من توازن بين cohesion و chatty communication ويقول إن الخدمتين اللتين تتعاونان كثيرًا ربما يجب أن تكونا خدمة واحدة ([S4]). هذا هو المكان الذي يلتقي فيه DDD بتعلّم Docker: الحاوية وحدة نشر، و BC وحدة نموذج/لغة، ولا يوجد في المصدر ما يفرض tooth واحدة لكل BC.
- **التوصيات:** HIGH PRIORITY؛ ارسم context map قبل تقسيم الحاويات، وأعد تقييم الحدود مع تغيّر المجال.

### 6.3 Tactical DDD: Entity و Value Object و Aggregate Root

- **الحقائق المؤكدة:** الكيان يُعرَّف أساسًا بهويته؛ Value Object يصف خصائص بلا هوية مفاهيمية؛ Aggregate مجموعة كيانات وسلوك تعامل كوحدة متماسكة، و Aggregate Root هو نقطة الدخول الوحيدة للتعديل لضمان invariants ([S5]). المصدر ينقل عن Evans تعريف الطبقات: domain model يمثل مفاهيم العمل وقواعده، و application layer رقيقة تُنظّم المهام دون أن تحمل قواعد العمل، و infrastructure تتولّى الحفظ ([S4]). ويُذكر أن النموذج الغني ليس مناسبًا لكل خدمة؛ CRUD البسيطة قد تُدار بنموذج أبسط ([S4]، [S5]).
- **التحليل:** المقايضة واضحة: rich model يزيد تكلفة التصميم والاختبار، لكنه يمنع تبعثر القواعد في service classes. وفق Microsoft، الوصف «anemic domain model» ليس دائمًا anti-pattern؛ الحكم يتوقف على تعقيد المجال ([S5]). هذه نقطة خلافية في مجتمع DDD، لكن المصادر هنا تقدّمها كحكم مشروط لا كإجماع مطلق.
- **التوصيات:** HIGH PRIORITY للمجالات المعقدة؛ LOW PRIORITY لخدمة CRUD بسيطة. لا تطبّق Aggregate Root كشكل إلزامي لكل كيان.

**مثال كود C# صغير تعليمي (لا يُثبّت حزمة ولا يعدّل مشروعًا):**

```csharp
using System;
using System.Collections.Generic;
using System.Linq;

public sealed record Money(decimal Amount, string Currency);

public sealed record OrderLine(Guid ProductId, int Quantity, Money UnitPrice)
{
    public Money LineTotal => new(UnitPrice.Amount * Quantity, UnitPrice.Currency);
}

// Aggregate root: التعديل يمر عبر methods الكيان لا عبر setters عامة.
public sealed class Order
{
    private readonly List<OrderLine> _lines = new();

    public Guid Id { get; } = Guid.NewGuid();
    public IReadOnlyCollection<OrderLine> Lines => _lines.AsReadOnly();

    public Money Total => new(
        _lines.Sum(line => line.LineTotal.Amount),
        _lines.FirstOrDefault()?.UnitPrice.Currency ?? "USD");

    public void AddLine(Guid productId, int quantity, decimal unitPrice)
    {
        if (quantity <= 0) throw new ArgumentOutOfRangeException(nameof(quantity));
        if (unitPrice < 0) throw new ArgumentOutOfRangeException(nameof(unitPrice));

        _lines.Add(new OrderLine(productId, quantity, new Money(unitPrice, "USD")));
    }
}
```

> **التحليل على المثال:** `Order` هو aggregate root؛ `AddLine` يحمي invariant الكمية والسعر، و `Lines` للقراءة فقط. المثال يستخدم ميزات لغة C# الحديثة؛ توافق الإصدار الدقيق مع مشروعك `غير موثّق` لأنه لم يُختبر هنا. لم يُضف event أو repository حتى يبقى المثال صغيرًا، وهذا لا يعني أنهما غير مهمين في الإنتاج.

### 6.4 CQRS — المصدر الأصلي للمصطلح: Greg Young كما نقل Fowler

- **الحقائق المؤكدة:** CQRS يفصل نموذج الكتابة (commands) عن نموذج القراءة (queries)؛ قد يتشاركان قاعدة بيانات أو يفترقا، وفي الحالة الثانية يلزم مزامنة وتقبّل eventual consistency ([S7]). Fowler ينسب أوّل ما سمعه من المصطلح إلى Greg Young ويحذّر من أن «الغالبية من الحالات التي رآها لم تكن جيدة»، وأن CQRS يجب أن يُطبّق على أجزاء محددة من النظام (bounded context) لا على النظام كله ([S3]). Microsoft يسرد حالات ملاءمة: بيئات تعاونية، واجهات task-based، ضبط أداء القراءة/الكتابة بشكل منفصل، وفرق تطوير منفصلة، وأنظمة تتطور؛ ويستبعده في المجالات البسيطة أو CRUD البسيط ([S7]).
- **التحليل:** يوجد توتر منهجي موثّق لا تناقض: [S7] يعرض فوائد مشروطة، و [S3] يشدّد على أن الفائدة أقلية وأن التعقيد حقيقي. كلا المصدرين يتفقان على أن «افتراض CQRS لكل شيء» Line غير مبرّر. لا توجد قياسات أداء مُعدّة من المصدرين تدعم رقمًا معيّنًا؛ أي ادعاء بنسبة تحسين `غير موثّق`.
- **التوصيات:** MEDIUM PRIORITY؛ استخدمه داخل BC محدد عند وجود read/write asymmetry أو قواعد تزامن فعلية، لا كقرار معماري عام.

### 6.5 Domain Events + Transactional Outbox + Idempotent Consumer

- **الحقائق المؤكدة:** يوضّح Microsoft أن حفظ الكيان ثم نشر الحدث في خطوتين منفصلتين قد يفقد الحدث عند فشل الشبكة أو الوسيط؛ و Transactional Outbox يحفظ التغيير والحدث في نفس المعاملة ثم يرسله عامل خلفي ([S8]). صفحة CQRS توصي بـ outbox وجعل مستهلك القراءة idempotent عند استخدام متاجر منفصلة ([S7]). ويذكر Microsoft أن معظم الوسطاء يوفّرون at-least-once delivery، وأن deduplication يجب أن يُحفظ بمعرّف ثابت وتُكتب العلامة مع التأثير الجانبي في معاملة واحدة، مع uniqueness constraint لمنع السباق ([S9]).
- **التحليل:** هذه، لا Event Sourcing، هي الممارسة الأكثر ارتباطًا بتشغيل DDD داخل حاويات وعدد خدمات: المشكلة ليست فلسفية بل فقدان/تكرار رسائل. التكلفة هي مخزن dedup، TTL، وترتيب الأحداث؛ والمصدر يحذّر من أن duplicate detection على الوسيط لا يُغني عن idempotent consumer ([S9]). عيّنة Cosmos DB في [S8] موصوفة بأنها ليست جاهزة للإنتاج بسبب قيود multithreading؛ لا يُفترض غير ذلك.
- **التوصيات:** MEDIUM PRIORITY؛ HIGH إذا كان BC ينشر أحداثًا تُغذّي خدمات أخرى. الخطوة التالية: نمذجة outbox/inbox على الورق قبل اختيار وسيط.

### 6.6 Security Practice المرتبطة بـ DDD

- **الحقائق المؤكدة:** OWASP Top 10:2025 A01 يذكر صراحة: «Unique application business limit requirements should be enforced by domain models»، ويشترط deny by default و access control في كود خادم موثوق واختبارات وحدة وتكامل للوصول ([S12]). A06 يصنّف مخاطر التصميم المعماري و business logic flaws، ويوصي بـ threat modeling و secure design patterns واختبارات misuse-cases ([S12]).
- **التحليل:** Aggregate Root و invariants ليسا بديلًا عن authorization؛ هما طبقة إضافية لحماية قواعد العمل. إرسال كل حقول الكيان داخل events قد يكشف بيانات غير مقصودة؛ إرشاد EDA يوصي بـ «assume breach» وتقليل ما يحمله Event payload ([S10]).
- **التوصيات:** HIGH PRIORITY؛ أدرج قواعد العمل وحدود الوصول في نموذج المجال وفي اختباراته، مع threat modeling منفصل لل flows الحرجة.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

**الحقائق المؤكدة:**

- Microsoft يشير إلى `eShopOnContainers` كمثال تطبّق DDD في Ordering microservice و CRUD أبسط في Catalog microservice ([S4]، [S5]).
- Microsoft يشير إلى عيّنة `Azure-Samples/transactional-outbox-pattern` مع ملفات نشر وتعليمات، ويصف العيّنة بأنها ليست production-ready ([S8]).
- OWASP Top 10 germ手持 مستودع `OWASP/Top10` الرسمي، وصفحة الإصدار تعرض ترخيص CC BY 3.0 ([S11]، [S12]).
- DDD Community و Domain Language مواقع مجتمع/مرجعية، لا مستودعات برمجية؛ لم تفتح صفحات ترخيص مستودعات العيّنات في هذه الجولة.

**التحليل:** لا يُستنتج من مجرد وجود عيّنة أنها مُحدّثة أو آمنة أو متوافقة مع مشروع القارئ. الترخيص وتاريخ آخر commit وحالة الصيانة لـ `eShopOnContainers` و `transactional-outbox-pattern` كلها `غير موثّق` في هذه الجولة لأن مستودعاتها لم تُفتح مباشرة. OWASP Top 10 نفسه معياريّ الترخيص، لكنه وثيقة توعية لا حزمة DDD.

**التوصيات:** LOW PRIORITY للاعتماد المباشر؛ استخدم العيّنات كمراجع تصميم فقط. أي قرار adoption يتطلب جولة github-intelligence منفصلة، وهذا خارج Direct Mode الحالي.

## 8. التحليل التقني (Technical Analysis)

### 8.1 المقدمة

**الحقائق المؤكدة:** المشكلة التي يعالجها DDD هي أن التعقيد الأكبر في كثير من التطبيقات ليس تقنيًا بل في مجال العمل نفسه، وأن التصميم إذا لم يتعامل مع هذا التعقيد فلن ينفع تحسين الطبقة التقنية وحدها ([S2]). ويضيف Microsoft أن DDD يوفّر إطارًا لتصميم خدمات م loosen coupling و high functional cohesion حول business capabilities لا حول طبقات أفقية مثل data access أو messaging ([S6]).

**التحليل:** لذلك لا يُقرأ DDD كـ«طريقة تنظيم ملفات» بل كقرار عن معنى الكلمات وحدود النماذج ومن يملك القاعدة. في بيئة Docker، هذا يسبق قرار تقسيم الحاويات؛ وإلا ستنقل فوضى المجال إلى توزيع شبكي.

### 8.2 البنية التقنية

| المستوى | العناصر | ما الذي تملكه | المصدر |
|---|---|---|---|
| Strategic | domain analysis، core/supporting/generic subdomains، bounded contexts، context map | حدود النموذج واللغة والعلاقات بين السياقات | [S6] |
| Tactical | Entity، Value Object، Aggregate/Aggregate Root، domain services | القواعد والحالة داخل BC واحد | [S5]، [S6] |
| Application | use cases، commands، queries، integration events | تنسيق دون احتكار قواعد العمل | [S4] |
| Infrastructure | repositories، ORM، قاعدة البيانات، broker، outbox/inbox | الحفظ والإرسال والتكرار الآمن | [S5]، [S7]، [S8]، [S9] |
| Operation | correlation ID، schema versioning، DLQ، observability | تشغيل نظام غير متزامن قابل للتتبّع | [S10] |

**التدفق النصي:** تحليل المجال ← تحديد bounded contexts ورسم context map ← اختيار tactical patterns داخل كل BC ← تحديد الخدمات/الحاويات ← عند الحاجة فقط فصل read/write models أو إرسال domain events عبر outbox ← مستهلكات idempotent. المصدر يؤكد أن هذه العملية تكرارية وأن الحدود ليست ثابتة ([S6]).

### 8.3 المفاهيم الأساسية

| المصطلح | المعنى المضبوط حسب المصدر |
|---|---|
| Ubiquitous Language | مفردات مشتركة بين مطورين وخبراء مجال داخل كل bounded context، تُستخدم في الكلام والتوثيق والكود ([S6]). |
| Bounded Context | الحد الذي ينطبق داخله نموذج مجال محدد؛ قد يختلف معنى `account` بين سياقين ([S6]). |
| Context Map | توثيق علاقات السياقات مثل Customer-Supplier و Open Host Service / Published Language و Anti-corruption Layer و Separate Ways ([S6]). |
| Core / Supporting / Generic subdomains | تصنيف يوجّه استثمار التصميم؛ core لتميّز تنافسي، supporting للتشغيل، generic لحلول جاهزة ([S6]). |
| Entity | كيان تُعرّفه هويته واستمراره الزمني قبل صفاته ([S5]). |
| Value Object | وصف خصائص بلا هوية مفاهيمية؛ قد يكون `Address` value object في سياق و entity في آخر ([S5]). |
| Aggregate / Aggregate Root | مجموعة تُعامل كوحدة اتساق، والنقطة الوحيدة للتعديل هيRoot الذي يحمي invariants ([S5]). |
| Persistence Ignorance | ألا تعتمد فئات النموذج مباشرة على إطار حفظ البيانات؛ المصدر يقرّر باستثناءات عملية في بعض NoSQL/Actor models ([S4]). |
| CQRS | فصل نموذج commands عن نموذج queries، وربما فصل متاجر البيانات مع eventual consistency ([S7]). |
| Transactional Outbox | كتابة الكيان والحدث في معاملة واحدة ثم ترحيل الحدث إلى الوسيط ([S8]). |
| Idempotent Consumer | جعل تكرار الرسالة نفس التأثير مع علامة dedup ثابتة وكتابة ذرية ([S9]). |

### 8.4 آلية العمل الداخلية

1. الطلب يصل إلى application layer؛ تُترجم بيانات العرض إلى أوامر/مدخلات نموذج المجال، ولا يُسرَّب domain entity إلى ViewModel ([S4]).
2. application layer يستدعي Aggregate Root؛ الجذر يتحقق من invariants ويحدّث الحالة عبر methods، لا عبر setters عامة ([S5]).
3. infrastructure يحفظ الحالة عبر repository؛ المصدر يوصي بأن يعتمد infrastructure على domain لا العكس ([S4]).
4. إن وُجد نشر أحداث، تُسجَّل تغييرات النطاق وتُكتب إلى outbox في نفس المعاملة؛ عامل منفصل يقرأOutbox وينشر إلى الوسيط ([S8]).
5. عند فصل متجر القراءة، يُحدَّث read model من الأحداث؛ قد يظهر stale data ويجب أن يتعامل معه Ui/المستخدم ([S7]).
6. المستهلك يستخرج dedup key ثابتًا، يتحقق من مخزن العلامات، وينفّذ العملية ويكتب العلامة ذريًا، ثم يعترف بالرسالة؛ المنافسة تُحسم بـ uniqueness constraint ([S9]).
7.对于每个 event يُضاف correlation ID، وتُخطَّط نسخة الـ schema، لأن المستهلكين يُنشرون بشكل مستقل ([S10]).

**التحليل:** كل خطوة خارج聚合 تضيف قيدًا تشغيليًا حقيقيًا؛ لذلك «الأتمتة» ليست مجانية. الحقائق تدعم الآلية، لكن اختيار تطبيقها في مشروع تعلّم Docker قرار تحليلي وليس إلزامًا مصدرِيًا.

### 8.5 أمثلة عملية

المثال في القسم 6.3 يوضّح invariant داخل aggregate root. مثال ثانٍ مختصر يوضّح الفكرة التشغيلية لـ idempotency دون الاعتماد على Cosmos DB:

```csharp
// análise: المعرّف ثابت عبر إعادة التسليم؛ الرسالة المكرّرة تُكتشف قبل تنفيذ الأثر.
public sealed record OrderCreated(string MessageId, Guid OrderId);

public sealed class ProcessedMessages
{
    // },
    //Implement with a UNIQUE constraint on MessageId in your real store.
    public bool TryMarkOnce(string messageId) => throw new NotImplementedException();
}

public sealed class OrderCreatedConsumer
{
    private readonly ProcessedMessages _seen = new();

    public void Handle(OrderCreated message)
    {
        if (!_seen.TryMarkOnce(message.MessageId)) return; // duplicate: no side effects
        // Apply the business change and commit it atomically with the marker.
    }
}
```

> **التحليل:** `ProcessedMessages` واجهة فكرة لا تنفيذ إنتاج؛ المصدر يشترط أن تكون كتابة العلامة والأثر في معاملة واحدة وأن تُحمى بمنافسة على مستوى قاعدة البيانات ([S9]). ترك `NotImplementedException` مقصود كي لا يُفهم المثال كاعتماد أو كود جاهز.

### 8.6 المزايا والعيوب

| الممارسة | الميزة الموثّقة | العيب/القيد الموثّق | الحكم التحليلي |
|---|---|---|---|
| Strategic DDD | يوجّه التصميم إلى business capabilities ويقلّل الاقتران ([S6]) | لا توجد عملية ميكانيكية تنتج الحدود الصحيحة؛ التقييم مستمر ([S6]) | عالية القيمة، تعتمد على عمل مجالي مستمر. |
| Tactical DDD | يجمع البيانات والسلوك ويحمي invariants ([S5]) | تكلفة تصميم أعلى؛ قد لا يناسب CRUD بسيط ([S4]، [S5]) | استخدمه حسب تعقيد BC. |
| CQRS | scaling مستقل و schemas محسّنة وفصل اهتمامات ([S7]) | تعقيد، messaging، eventual consistency ([S3]، [S7]) | متوسط؛ مشروط. |
| Outbox + Idempotency | منع فقدان الأحداث وتكرار الآثار ([S8]، [S9]) | مخزن إضافي، TTL، ترتيب، side effects خارج المعاملة ([S8]، [S9]) | متوسط إلى عالٍ عند الحاجة. |
| EDA | فصل producers/consumers وتوسّع مستقل ([S10]) | مراقبة أصعب، فقدان بيانات، schema evolution، eventual consistency ([S10]) | ليس بديلًا افتراضيًا لـ request-response بسيط. |
| OWASP alignment | قواعد العمل تُفرض في domain model والوصول يُختبر ([S12]) | لا يُغني عن authorization أو threat modeling ([S12]) | عالي القيمة، تكاملي. |

**بيانات مفقودة صريحة:** لا توجد قياسات أداء أو إنتاجية مُقارِنة في المصادر التي فُتحت؛ كل criterion «Performance» في إطار التقييم يُسجَّل `unknown`، وأي رقم حول تحسين زمن الاستجابة أو تقليل العيوب `غير موثّق`.

### 8.7 المقارنة مع البدائل

| محور المقارنة | الخيار A | الخيار B | الدليل المصدرِي | التحليل |
|---|---|---|---|---|
| نموذج المجال | Rich domain model مع aggregates | Persistence model / anemic للـ CRUD | Microsoft يوضّح أن rich model مفيد عند قواعد متغيّرة، وأن النموذج الأبسيط مقبول لـ CRUD بسيط ([S4]، [S5]) | ليس انتصارًا مطلقًا؛ القرار داخل كل BC. |
| قراءة/كتابة | نموذج واحد | CQRS بنماذج منفصلة | [S7] يسرد الحالات الملائمة؛ [S3] يحذّر من الأغلبية غير الملائمة | CQRS أداة انتقائية لا default. |
| التواصل | Synchronous request-response | Event-driven عبر broker | [S10] يستبعد EDA للطلب/الاستجابة البسيط وللاتساق القوي | استخدم EDA عند تعدد المستهلكين أو الحاجة للتوسّع، لا تلقائيًا. |
| نشر الحدث | حفظ ثم Publish مباشر | Transactional Outbox | [S8] يوضّح نافذة الفقد في الخيار الأول | Outbox أقوى عند الاعتماد على الحدث، بتكلفة تشغيلية. |
| حماية القواعد | قواعد في service classes | قواعد داخل Aggregate Root | [S5] يصنّف أولجودة behavior في الخدمات كـ anemic model في المجالات المعقدة | النموذج الغني أفضل للقواعد المعقدة، لا للكل. |
| حدود الخدمة | حدود تقنية/طبقية | حدود business capability | [S6] يوصي بالثانية ويحذّر من تسريب organizational/technology boundaries | يدعم تصميم الدордить قبل حاويات Docker. |

### 8.8 اعتبارات الإنتاج

**الحقائق المؤكدة:** يذكر Microsoft أن BC أو الخدمة التجارية قد تتكوّن من عدة خدمات فيزيائية ([S4])، وأن EDA يتطلّب correlation ID في كل حدث، واستراتيجية versioning للـ schema، ومعالجة DLQ وأخطاء الطلبات، وتنبيهًا عند تكرار الرسائل ([S9]، [S10]). ويصف عيّنة Outbox بأنها تحتاج TTL مناسبًا وأنها ليست production-ready ([S8]). ويذكر CQRS أن المستخدم قد يتعامل مع بيانات stale ويجب دراسة ذلك بعناية ([S7]).

**التحليل:** في تعلّم Docker، الترجمة العملية هي: ابدأ بخدمة واحدة منضبطة داخل حدود BC، ثم استخدم الحاويات لتغليف النشر لا لتعريف المجال. المراقبة والاختبارات غير المتزامنة تحتاج تصميمًا من البداية لأن retrofit أصعب حسب [S10]. لا توجد توصيات إنتاج خاصة بنظام القارئ محلي أو بنسخة Docker محددة في المصادر؛ ذلك `غير موثّق`.

### 8.9 الآثار الأمنية

**الحقائق المؤكدة:** OWASP A01 يوصي deny by default، ومنع IDOR، وفرض حدود الأعمال الفريدة داخل domain models، واختبارات access control ([S12]). OWASP A06 يربط مخاطر التصميم بـ business logic flaws ويوصي بـ threat modeling و misuse-case tests ([S12]). إرشاد EDA يحذّر من أن الأحداث تُرى غالبًا من مكوّنات متعددة، ويوصي بعقلية «assume breach» عند اختيار محتوى الـ payload ([S10]). لم يرد في المصادر المفتوحة أي CVE أو advisory مرتبط بممارسة DDD نفسها؛ لذلك لا يُستنتج impact أمني إضافي.

**التحليل:** Aggregate invariants هي «قاعدة عمل» وليست «تحقق أمني»؛忘掉 الفصل بينهما يؤدي إلى حماية غير مكتملة. Event payloads المُصغّرة بالمفاتيح فقط تقلّل التعرّض لكنها تزيد استعلامات المستهلك حسب [S10] — مقايضة موثّقة.

### 8.10 موارد التعلّم

1. [What is Domain-Driven Design?](https://www.dddcommunity.org/learning-ddd/what_is_ddd/) — التعريف الأصلي المبسّط (2007-03-28).
2. [DDD Resources](https://www.domainlanguage.com/ddd/) — موارد Eric Evans/Domain Language، مع تنبيه أن تاريخ الصفحة غير موثّق.
3. [Use Domain Analysis to Model Microservices](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) — strategic DDD و subdomains و context map.
4. [Designing a microservice domain model](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/microservice-domain-model) — tactical patterns.
5. [Designing a DDD-oriented microservice](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/ddd-oriented-microservice) — الطبقات والحدود.
6. [CQRS Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs) و [CQRS — Martin Fowler](https://martinfowler.com/bliki/CQRS.html) — الفوائد المشروطة والتحذير.
7. [Transactional Outbox](https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos) و [Idempotent Consumer](https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer) — تشغيل الأحداث بأمان.
8. [Event-Driven Architecture Style](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven) — متى لا تستخدمها.
9. [OWASP Top 10:2025](https://owasp.org/Top10/2025/) و [A01](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/) و [A06](https://owasp.org/Top10/2025/A06_2025-Insecure_Design/) — بُعد التصميم الآمن.

## 9. التوصيات (Recommendations)

### الحكم

- **التقييم:** HIGH PRIORITY لـ DDD كمنهج انتقائي؛ MEDIUM PRIORITY لـ CQRS/EDA/Outbox في سياق تعلّم Docker؛ NOT RECOMMENDED لجعل CQRS أو Event Sourcing افتراضًا شاملًا.
- **السبب:** المصادر الأصلية تدعم بقوة تقليل الغموض عبر bounded contexts و Ubiquitous Language وحماية invariants، لكنها تُقيّد فوائد الفصل غير المتزامن بحالات محددة وتحذّر من تعقيده ([S2]، [S6]، [S5]، [S3]، [S7]، [S10]).
- **الدليل:** روابط القسم 10، وبخاصة [S2]، [S4]، [S5]، [S6]، [S3]، [S7]، [S8]، [S9]، [S10]، [S12].
- **المخاطر / القيود:** لا توجد قياسات أداء/إنتاجية موثّقة؛ صفحات Microsoft مرجعية وليست ضمان توافق مع إصدارك؛ عيّنات Outbox ليست production-ready؛ تواريخ بعض صفحات المجتمع والترخيص `غير موثّق`.
- **الخطوة التالية:** تجربة تعليمية محلية: اختر مجالًا بسيطًا ذا قواعد فعلية، اكتب معجمًا و context map،叙 implement aggregate واحدًا مع invariants، ثم أضف outbox/idempotency فقط если أردت محاكاة حدثين بين حاويتين. لا adopt ولا تعديل مشروع إنتاجي.

### سجل قرارات الممارسات

```text
Finding: Strategic DDD (Ubiquitous Language + Bounded Contexts + Context Map)
Rating: HIGH PRIORITY
Reason: يعالج تعقيد المجال ويوجّه الحدود قبل أي تقسيم نشر.
Evidence: [S2], [S4], [S6]
Risk / limitation: لا عملية ميكانيكية للحدود؛ التقييم مستمر؛ لا أرقام إنتاجية موثّقة.
Next action: ارسم context map ومعجم مصطلحات لمجال تعلّمي واحد.

Finding: Tactical DDD (Entity / Value Object / Aggregate Root)
Rating: HIGH PRIORITY
Reason: يمنع تبعثر قواعد العمل ويحمي invariants داخل BC.
Evidence: [S4], [S5]
Risk / limitation: تكلفة تصميم أعلى؛ غير مناسب لكل خدمة CRUD.
Next action: طبّق aggregate واحدًا ب methods بدل setters عامة.

Finding: CQRS داخل bounded context محدد
Rating: MEDIUM PRIORITY
Reason: فوائد مشروطة بتباين القراءة/الكتابة أو تعقيد التزامن.
Evidence: [S3], [S7]
Risk / limitation: تعقيد، eventual consistency، ومخاطرة إساءة التطبيق حسب Fowler.
Next action: اكتب حالة استخدام واحدة تبرّر الفصل قبل إضافة نموذج قراءة.

Finding: Transactional Outbox + Idempotent Consumer
Rating: MEDIUM PRIORITY (HIGH عند نشر أحداث بين خدمات)
Reason: يمنع فقدان الأحداث وتكرار الآثار تحت at-least-once delivery.
Evidence: [S7], [S8], [S9]
Risk / limitation: مخزن dedup، TTL، ترتيب، وقيود عيّنة Microsoft غير الجاهزة للإنتاج.
Next action: نمذجة المعاملة والعلامة الفريدة على الورق أولًا.

Finding: Event-Driven Architecture
Rating: MEDIUM PRIORITY
Reason: مناسب لتعدد المستهلكين والتوسّع، لا للطلب/الاستجابة البسيط.
Evidence: [S10]
Risk / limitation: مراقبة واختبار أصعب، schema evolution، eventual consistency.
Next action: قارنها صراحةً بـ request-response قبل اختيارها.

Finding: Domain security alignment (OWASP A01/A06)
Rating: HIGH PRIORITY
Reason: قواعد العمل وحدود الوصول جزء من التصميم الآمن الموثّق.
Evidence: [S12], [S10]
Risk / limitation: لا تُغني عن authorization المستقل ولا threat modeling.
Next action: أضف misuse-case test لقاعدة عمل واحدة.

Finding: CQRS / Event Sourcing كافتراض لكل subdomain
Rating: NOT RECOMMENDED
Reason: المصدران يصفان الحالات الملائمة بالأقلية ويحذّران من أثر التعقيد.
Evidence: [S3], [S7]
Risk / limitation: إهدار جهد وتأخير تسليم دون حاجة مثبتة.
Next action: تجاهل هذا الخيار إلا بقرار لكل BC على حدة.

Finding: توصيات إصدارية خاصة بـ Java / Python / JS
Rating: LOW PRIORITY
Reason: لا مصادر أولية مفتوحة في هذه الجولة تغطيها.
Evidence: n/a
Risk / limitation: الحكم `غير موثّق`؛ عدم وجود دليل لا يعني عدم ملاءمة.
Next action: افتح وثائق اللغة المستهدفة في جولة منفصلة قبل أي استنتاج.

Finding: Performance gain الناتج عن DDD أو CQRS
Rating: LOW PRIORITY (للاستنتاج لا للممارسة)
Reason: لا قياسات موثّقة في المصادر المفتوحة هنا.
Evidence: n/a
Risk / limitation: أي رقم أو نسبة سيكون `غير موثّق`.
Next action: قِس في بيئتك إذا لزم الأمر؛ لا تنقل أرقامًا من خارج المصادر.
```

## 10. المصادر (Sources)

- [DDD Resources](https://www.domainlanguage.com/ddd/) — Domain Language, Inc.، تاريخ نشر الصفحة `غير موثّق`، وُصول 2026-11-30.
- [What is Domain-Driven Design?](https://www.dddcommunity.org/learning-ddd/what_is_ddd/) — Domain-Driven Design Community / Domain Language, Inc.، نُشر 2007-03-28، وُصول 2026-11-30.
- [CQRS](https://martinfowler.com/bliki/CQRS.html) — Martin Fowler / Thoughtworks، نُشر 2011-07-14، وُصول 2026-11-30.
- [Designing a DDD-oriented microservice](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/ddd-oriented-microservice) — Microsoft، نُشر 2021-01-13، وُصول 2026-11-30.
- [Designing a microservice domain model](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/microservice-domain-model) — Microsoft، نُشر 2020-01-30، وُصول 2026-11-30.
- [Use Domain Analysis to Model Microservices](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) — Microsoft، نُشر 2026-02-23، وُصول 2026-11-30.
- [CQRS Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs) — Microsoft، نُشر 2025-02-20، وُصول 2026-11-30.
- [Implement the Transactional Outbox Pattern by Using Azure Cosmos DB](https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos) — Microsoft، نُشر 2026-02-23، وُصول 2026-11-30.
- [Idempotent Consumer Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer) — Microsoft، نُشر 2026-08-13، وُصول 2026-11-30.
- [Event-Driven Architecture Style](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven) — Microsoft، نُشر 2026-03-06، وُصول 2026-11-30.
- [OWASP Top 10 (main project page)](https://owasp.org/www-project-top-ten/) — OWASP Foundation، تاريخ نشر الصفحة `غير موثّق`، وُصول 2026-11-30.
- [OWASP Top 10:2025 + A01 + A06](https://owasp.org/Top10/2025/) — OWASP Top 10 Team، إصدار 2025 (يوم النشر `غير موثّق`)، وُصول 2026-11-30.

### جدول دليل الأدلة (Evidence Ledger)

| ID | المصدر الأصلي | الناشر | تاريخ النشر | تاريخ الإصدار | الحالة | التوافق/المنصة | السعر/الترخيص | إشارة الصيانة | القيود/مخاطر الاعتماد | علامة التوثيق |
|---|---|---|---|---|---|---|---|---|---|---|
| S1 | [DDD Resources](https://www.domainlanguage.com/ddd/) | Domain Language, Inc. | `غير موثّق` | n/a | stable / مرجعية | n/a | `غير موثّق` | تذييل © 2026 وأحداث 2026/2027 مذكورة؛ آخر تحديث `غير موثّق` | ملف PDF المرجع لم يُقرأ؛ تاريخ `DDD_Reference_2015-03` من اسم الملف فقط | مختلط |
| S2 | [What is DDD?](https://www.dddcommunity.org/learning-ddd/what_is_ddd/) | DDD Community / Domain Language, Inc. | 2007-03-28 | n/a | stable article | n/a | `غير موثّق` | `غير موثّق` | مقال تعريفي قديم، ليس معيارًا مُحدَّثًا | موثّق |
| S3 | [CQRS](https://martinfowler.com/bliki/CQRS.html) | Martin Fowler / Thoughtworks | 2011-07-14 | n/a | stable bliki | n/a | `غير موثّق` | `غير موثّق` | رأي هندسي مُسنَد إلى Greg Young، لا معيار رسمي | موثّق |
| S4 | [Designing a DDD-oriented microservice](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/ddd-oriented-microservice) | Microsoft | 2021-01-13 | n/a | stable docs | .NET / containerized microservices | Microsoft docs terms not stated on page | updated 2022-04-13 | مبني على eShopOnContainers؛ ليس قاعدة كونية | موثّق |
| S5 | [Designing a microservice domain model](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/microservice-domain-model) | Microsoft | 2020-01-30 | EF Core 2.0+ capability mentioned | stable docs | .NET / EF Core / POCO | Microsoft docs terms not stated on page | updated 2026-04-28 | value objects أصعب في relational/ORM حسب المصدر؛ استثناءات NoSQL | موثّق |
| S6 | [Use Domain Analysis to Model Microservices](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) | Microsoft | 2026-02-23 | n/a | stable docs | Azure architecture guidance | Microsoft docs terms not stated on page | updated 2026-05-30؛ وسم `ai-assisted` في البيانات الوصفية | مثال drone مختصر وغير شامل؛ لا يثبت توافق إصداري | موثّق |
| S7 | [CQRS Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs) | Microsoft | 2025-02-20 | n/a | stable design pattern | Azure / storage-agnostic concepts | Microsoft docs terms not stated on page | updated 2026-10-11 | complexity، eventual consistency، messaging failures | موثّق |
| S8 | [Transactional Outbox with Cosmos DB](https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos) | Microsoft | 2026-02-23 | n/a | stable guide | Cosmos DB + Service Bus؛ relational/EF Core mentioned | Microsoft docs terms not stated on page | updated 2026-10-15 | العيّنة ليست production-ready؛ قيود multithreading وترتيب الأحداث | موثّق |
| S9 | [Idempotent Consumer Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer) | Microsoft | 2026-08-13 | n/a | stable design pattern | Service Bus / Event Hubs / Kafka / RabbitMQ وغيرها | Microsoft docs terms not stated on page | updated 2026-11-24؛ وسم `ai-assisted` | dedup TTL، concurrent duplicates، side effects خارج المعاملة | موثّق |
| S10 | [Event-Driven Architecture Style](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven) | Microsoft | 2026-03-06 | n/a | stable architecture style | Azure architecture guidance | Microsoft docs terms not stated on page | updated 2026-11-17 | observability، schema evolution، data loss، eventual consistency | موثّق |
| S11 | [OWASP Top 10 main page](https://owasp.org/www-project-top-ten/) | OWASP Foundation | `غير موثّق` | latest version 2025 (يوم غير مذكور) | stable / flagship project | web application security documentation | OWASP nonprofit; ترخيص الصفحة نفسها `غير موثّق` | Latest Version 2025؛ آخر commit `غير موثّق` | عدد المرئيات في الصفحة ليس مقياس جودة | مختلط |
| S12 | [OWASP Top 10:2025](https://owasp.org/Top10/2025/) + [A01](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/) + [A06](https://owasp.org/Top10/2025/A06_2025-Insecure_Design/) | OWASP Top 10 Team | `غير موثّق` (© 2021-2025) | 2025 (سنة فقط) | stable / current release | web applications | CC BY 3.0 | إصدار 2025 معروض؛ تاريخ commit `غير موثّق` | وثيقة توعية؛ لا تغني عن ASVS/اختبارات محددة | مختلط |

**ملخص الفجوات الصريحة:** تاريخ نشر صفحتي S1 و S11، ويوم إصدار OWASP 2025، وتراخيص S1–S10 غير المذكورة في الصفحات، وحالة صيانة مستودعات العيّنات، وقياسات الأداء/الإنتاجية، وتوصيات DDD الخاصة بإصدارات Java/Python/JS، ومحتوى DDD Reference PDF كلها `غير موثّق` ضمن هذه الجولة. لم يُستبدل أي منها بمصدر أضعف أو برأي غير موثّق.
