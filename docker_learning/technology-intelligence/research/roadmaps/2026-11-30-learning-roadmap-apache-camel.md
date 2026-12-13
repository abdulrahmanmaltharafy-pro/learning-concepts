# تقرير الاستخبارات التقنية — Learning Roadmap

> الموضوع: Apache Camel | التاريخ: 2026-11-30
> النمط: Learning Roadmap | مرتبط بتقييم التطبيق: لا يوجد تقييم سابق (baseline established)

## 1. الملخص التنفيذي (Executive Summary)

- الهدف: بناء مسار تعلّم عملي ينتقل من أول `route` إلى خدمة تكامل تعمل داخل Spring Boot، مع فصل واضح بين المتطلبات الأساسية والموضوعات المتقدمة الاختيارية.
- المدخل الضروري الأول: بيئة Java 21 فأعلى لتشغيل Camel CLI وفق صفحة Getting Started الرسمية، مع فهم أساسي لـ messaging وHTTP وJSON؛ الإصدار المستهدف في المسار الأساسي هو `4.22.3 LTS`.
- أول مشروع عملي: خدمة Spring Boot تقرأ ملفات الطلبات من مجلد، وتوجّها باستخدام Content-Based Router، وتسجّل الفشل في Dead Letter Channel، مع اختبار `MockEndpoint`.
- كل المدد الزمنية في هذا التقرير هي `estimate` وغير مستندة إلى مصدر رسمي؛ تعتمد الخطة على نقاط تحقق قابلة للتنفيذ بدل الجداول الزمنية.

## 2. أحدث أخبار التقنية (Latest Technology News)

### إصدارات LTS المدعومة — stable

- الحقائق المؤكدة: سجل إصدارات Apache Camel يذكر `4.22.3 LTS` بتاريخ `2026-11-26` و`4.18.6 LTS` بتاريخ `2026-11-29`. صفحة Downloads تعرض الاثنين كإصدارات مدعومة، مع دعم `4.22.3` لـ Java 17 و21 و25 حتى Aug 2027، ودعم `4.18.6` لـ Java 17 و21 حتى Feb 2027.
- التحليل: اعتماد `4.22.3 LTS` كهدف للتعلّم يمنح مسارًا أطول للدعم مقارنة بـ `4.18.6 LTS`؛ هذا اختيار تعليمي وليس حكمًا رسميًا بالتفوق.
- الحالة: موثّق.
- المصادر: [Releases archive](https://camel.apache.org/releases/) — Publisher: Apache Camel، نُشر 2026-11-30 (صفحة سجل محدّثة؛ أحدث صفوفها مؤرخة)، وُصول 2026-11-30؛ [Downloads](https://camel.apache.org/download/) — Publisher: Apache Camel، نُشر غير موثّق (صفحة تنزيلات)، وُصول 2026-11-30.

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

لا توجد تطورات مؤكدة ضمن نافذة زمنية محددة، لأن هذا التقرير مسار تعلّم دون نافذة أخبار محددة.

توضيح: صفحات Camel الرسمية تذكر ميزات AI وMCP ضمن `4.23` و`next`، لكنها ليست ضمن المسار الأساسي لهذه الخطة؛ تُدرج في القسم 8.2 ك موضوعات متقدمة اختيارية فقط، وبحالة `preview` حيث ذكر المصدر ذلك صراحةً.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### Camel CLI — stable

- الحقائق المؤكدة: تصفحة Getting Started للـ CLI تنص على أن أداة التثبيت تتطلب Java 21 أو أحدث، وتعرض الأوامر `camel init hello.yaml` و`camel run hello.yaml` و`camel run hello.yaml --dev` و`camel doctor`. صفحة Export to Maven تعرض `camel export --runtime=spring-boot --gav=...` لإنتاج مشروع Maven.
- التحليل: البدء بـ YAML عبر CLI يقلّل الاعتماد على معرفة Java DSL قبل فهم نموذج Route وExchange، ثم يأتي التصدير إلى Spring Boot لربط التعلّم ببيئة العمل الفعلية.
- الحالة: موثّق.
- المصادر: [Camel CLI - Getting Started](https://camel.apache.org/manual/camel-jbang-getting-started.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30؛ [Camel CLI - Export to Maven](https://camel.apache.org/manual/camel-jbang-projects.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.

### Spring Boot integration — stable

- الحقائق المؤكدة: توثيق Camel Spring Boot يوضح استخدام `camel-spring-boot-bom` و`camel-spring-boot-starter`، وإضافة starters للمكوّنات، وأن Route المُعلَّمة بـ `@Component` تُكتشف تلقائيًا وتُضاف إلى CamelContext. ملاحظة رسمية: استيراد Camel BOM قبل Spring Boot BOM موصى به.
- التحليل: هذا هو المسار الأنسب للمشروع العملي لأنه يستخدم نفس الإصدار `4.22.3` ويبقي التركيز على التكامل لا على إعداد البنية الأساسية.
- الحالة: موثّق.
- المصادر: [Camel Spring Boot Documentation Index](https://camel.apache.org/camel-spring-boot/next/index.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق `next`)، وُصول 2026-11-30؛ [Camel 4.22.3 Release](https://camel.apache.org/releases/release-4.22.3/) — Publisher: Apache Camel، نُشر 2026-11-26، وُصول 2026-11-30.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

### الإصدار المستهدف — stable

- الحقائق المؤكدة: `4.22.3 LTS` صدر في `2026-11-26` ويدعم Java 17 و21 و25. `4.23.0` مدرج في صفحة Downloads بتاريخ Oct 2026 ويدعم Java 17 و21 و25.
- التحليل: خطة التعلّم تثبّت `4.22.3 LTS`، وتتعامل مع `4.23.0` كمرجع للميزات الأحدث فقط، دون خلط الإصدارات في نفس المشروع.
- الحالة: موثّق.
- المصادر: [Releases archive](https://camel.apache.org/releases/) — Publisher: Apache Camel، نُشر 2026-11-30 (صفحة سجل)، وُصول 2026-11-30؛ [Downloads](https://camel.apache.org/download/) — Publisher: Apache Camel، نُشر غير موثّق، وُصول 2026-11-30.

### Camel 4.24 — in development / preview

- الحقائق المؤكدة: مقال Camel 4.23 What's New يقول إن الإصدار التالي `4.24` مخطط له في December، وإن Java 21 سيصبح الحد الأدنى. صفحة `llms.txt` على موقع Camel تصنّف توثيق `next` كفرع main غير مُصدَر، وتذكر أن قوائم معينة ضمن 4.24 في حالة preview.
- التحليل: لا يُبنى المسار الأساسي على `4.24`؛ يُذكر فقط كعنصر متابعة لاحق.
- الحالة: غير موثّق كإصدار مستقر؛ موثّق كخطة معلنة في المقال.
- المصادر: [Apache Camel 4.23 What's New](https://camel.apache.org/blog/2026/10/camel423-whatsnew/) — Publisher: Apache Camel، نُشر 2026-10 (اليوم غير موثّق؛ الشهر مأخوذ من مسار المقال)، وُصول 2026-11-30؛ [Apache Camel (llms.txt)](https://camel.apache.org/) — Publisher: Apache Camel، نُشر غير موثّق، وُصول 2026-11-30.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

### Error handling واختبار المسارات — stable

- الحقائق المؤكدة: يشرح دليل Error Handler الفروق بين `DefaultErrorHandler` و`Dead Letter Channel` و`onException`، ويذكر أن `Dead Letter Channel` يعيد المحاولة حتى 6 مرات بفاصل 1 second افتراضيًا. دليل Testing يسرد وحدات `camel-test-junit5` و`camel-test-junit6` و`camel-test-spring-junit5`، و(endpoints) مثل `Mock` و`Direct` و`SEDA`، وأدوات `AdviceWith` و`NotifyBuilder` و`Test Infra`.
- التحليل: تعلّم Error Handling بالتوازي مع أول route يمنع configuration خاطئًا يظهر لاحقًا عند وصول broker حقيقي؛ والاختبار بـ `MockEndpoint` يوفّر حلقة تحقق سريعة قبل إدخال Docker أو Kafka.
- الحالة: موثّق.
- المصادر: [Error Handler](https://camel.apache.org/manual/error-handler.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30؛ [Testing](https://camel.apache.org/manual/testing.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

### مشروع Apache Camel — stable

- الحقائق المؤكدة: يعرّف الموقع الرسمي Camel بأنه إطار تكامل مفتوح المصدر مرخّص تحت Apache License 2.0، ويعمل كـ library يُضمن في تطبيقات Spring Boot أو Quarkus أو standalone. صفحة Downloads توفّر مصادر الإصدار وSBOM بصيغ XML وJSON مع تواقيع ومجاميع تحقق.
- التحليل: غياب رسوم ترخيص ووجود SBOM يسهِلان التجربة المحلية، لكن مسؤولية التحديثات وفحص التبعيات تقع على الفريق؛ لم تُفتح صفحات GitHub للمستودعات في هذه الجولة، لذا لا يُذكر رقم stars أو تاريخ commit.
- الحالة: موثّق للترخيص وطبيعة المشروع؛ غير موثّق لمقاييس المستودع.
- المصادر: [Apache Camel](https://camel.apache.org/) — Publisher: Apache Camel، نُشر غير موثّق، وُصول 2026-11-30؛ [Downloads](https://camel.apache.org/download/) — Publisher: Apache Camel، نُشر غير موثّق، وُصول 2026-11-30.

## 8. التحليل التقني (Technical Analysis)

### 8.1 المتطلبات الأساسية (Essential)

- Java 21 فأعلى لتثبيت Camel CLI وتشغيله وفق صفحة Getting Started؛ والإصدار `4.22.3 LTS` يدعم رسميًا Java 17 و21 و25. اختيار Java 21 هو توفيق موثّق بين الصفحتين. — مصدر: `camel-jbang-getting-started.md` و`download/`.
- مفاهيم messaging الأساسية: producer/consumer، Message وExchange، وendpoint URI؛ تشرح صفحة CamelContext أن Consumer ينشئ Exchange ثم يمرّ عبر سلسلة processors قبل Producer. — مصدر: `manual/camelcontext.md`.
- EIP الأساسية: Content-Based Router وFilter وSplitter وAggregator وDead Letter Channel؛ صفحة EIP الرسمية تصنّف هذه الأنماط وتشرحها. — مصدر: `components/4.22.x/eips/enterprise-integration-patterns.md`.
- أساسيات Maven أو Gradle وSpring Boot dependencies؛ توثيق Spring Boot يوضح BOM وstarter وكيفية اكتشاف Route. — مصدر: `camel-spring-boot/next/index.md`.
- فهم الفرق بين Header وExchange Property وVariable؛ توثيق CamelContext يوصي بـ Variables للبيانات التي يضيفها المستخدم، ويوضح أن Headers تنتقل للأنظمة الخارجية بينما Properties لا تنتقل. — مصدر: `manual/camelcontext.md`.

### 8.2 موضوعات متقدمة اختيارية (Optional Advanced)

- `4.23` features: Switch EIP وCache EIP وSemantic language وKafka Share وAI tooling؛ تُضاف بعد إتقان المسار الأساسي، مع ملاحظة أن المقال صنّف Semantic language كـ Preview. — مصدر: `blog/2026/10/camel423-whatsnew/`.
- Quarkus runtime وnative compilation؛ وردت في صفحة What is Apache Camel كخيار cloud-native، لكنها خارج مسار المشروع المختار. — مصدر: `what-is-apache-camel/index.md`.
- Kamelets وRoute Templates وYAML canonical validation؛ تُدرَس بعد فهم رحلة الرسالة داخل Route. — مصدر: `camel.apache.org/` (llms.txt).
- Camel CLI MCP Server وAI agent tooling؛ مفيد للإنتاجية فقط بعد تثبيت عادات التحقق من route. — مصدر: `camel.apache.org/` (llms.txt).
- `4.24` changes such as Java 21 minimum and CLI improvements: تُتابع لاحقًا فقط لأنها في development/preview بحسب المصادر المفتوحة. — مصدر: `blog/2026/10/camel423-whatsnew/` و`camel.apache.org/`.
- مسار .NET: غير موثّق ضمن المصادر الرسمية التي فُتحت؛ لا يُدرج كمتطلب ولا كمسار بديل في هذه الخطة.

### 8.3 موارد رسمية

- [Releases archive](https://camel.apache.org/releases/) — Apache Camel، أحدث الصفوف مؤرخة `2026-11-29` و`2026-11-26`، وُصول 2026-11-30.
- [Downloads](https://camel.apache.org/download/) — Apache Camel، Nov 2026 للإصدارات المدعومة، وُصول 2026-11-30.
- [Apache Camel 4.22.3 Release](https://camel.apache.org/releases/release-4.22.3/) — Apache Camel، نُشر 2026-11-26 (حسب سجل الإصدارات)، وُصول 2026-11-30.
- [Apache Camel 4.18.6 Release](https://camel.apache.org/releases/release-4.18.6/) — Apache Camel، نُشر 2026-11-29 (حسب سجل الإصدارات)، وُصول 2026-11-30.
- [Apache Camel 4.23 What's New](https://camel.apache.org/blog/2026/10/camel423-whatsnew/) — Apache Camel، نُشر 2026-10 (اليوم غير موثّق)، وُصول 2026-11-30.
- [What is Apache Camel?](https://camel.apache.org/what-is-apache-camel/index.md) — Apache Camel، تاريخ نشر غير معلن في الصفحة، وُصول 2026-11-30.
- [When to use Apache Camel](https://camel.apache.org/when-to-use/index.md) — Apache Camel، تاريخ نشر غير معلن في الصفحة، وُصول 2026-11-30.
- [Getting Started](https://camel.apache.org/manual/getting-started.md) — Apache Camel، تاريخ نشر غير معلن في الصفحة، وُصول 2026-11-30.
- [CamelContext](https://camel.apache.org/manual/camelcontext.md) — Apache Camel، تاريخ نشر غير معلن في الصفحة، وُصول 2026-11-30.
- [Enterprise Integration Patterns](https://camel.apache.org/components/4.22.x/eips/enterprise-integration-patterns.md) — Apache Camel، توثيق مسار `4.22.x`، تاريخ نشر غير معلن، وُصول 2026-11-30.
- [Camel CLI - Getting Started](https://camel.apache.org/manual/camel-jbang-getting-started.md) — Apache Camel، تاريخ نشر غير معلن، وُصول 2026-11-30.
- [Camel CLI - Export to Maven](https://camel.apache.org/manual/camel-jbang-projects.md) — Apache Camel، تاريخ نشر غير معلن، وُصول 2026-11-30.
- [Camel Spring Boot Documentation Index](https://camel.apache.org/camel-spring-boot/next/index.md) — Apache Camel، صفحة `next`، تاريخ نشر غير معلن، وُصول 2026-11-30.
- [Error Handler](https://camel.apache.org/manual/error-handler.md) و[Testing](https://camel.apache.org/manual/testing.md) — Apache Camel، تاريخ نشر غير معلن، وُصول 2026-11-30.

### 8.4 ترتيب خطوات التعلّم

> تنبيه: كل تقدير زمني في هذه القائمة هو `estimate` وغير مستند إلى مصدر رسمي؛ نقاط التحقق أدناه هي المعيار.

1. ثبّت الإصدار وافهم حدوده: اقرأ صفحتي Releases وDownloads، واختر `4.22.3 LTS` مع Java 21. النتيجة: بيئة قابلة للتكرار بإصدار معلوم. التحقق: `camel version` يُظهر الإصدار المثبّت، والـ pom يستخدم `camel-spring-boot-bom` بالنسخة نفسها.
2. شغّل أول route عبر CLI: `camel init hello.yaml` ثم `camel run hello.yaml` ثم تعديله مع `--dev`. النتيجة: فهم دورة consumer → processor → producer. التحقق: تغيير نص الرسالة في الملف يظهر في السجل بعد الحفظ دون إعادة تشغيل كاملة.
3. تعلّم نموذج الرسالة: اقرأ CamelContext وطبّق `setBody` و`setHeader` و`log`. النتيجة: التمييز بين Body وHeader وVariable. التحقق: إضافة header مخصص وقراءته بـ `${header.اسم}` داخل `simple`.
4. أضف التوجيه والتحويل: استخدم Choice Filter وSplit في ملف YAML واحد. النتيجة: route يتفرّع حسب المحتوى. التحقق: إرسال رسالتين مختلفتين يؤدي إلى سجلين مختلفين واضحين.
5. أضف الصمود: اقرأ Error Handler وطبّق `onException` مع redelivery وDead Letter Channel. النتيجة: فشل متعمّد لا يوقف التطبيق. التحقق: حقن خطأ مرة واحدة ينتج إعادة محاولة ثم وصول الرسالة إلى dead-letter endpoint.
6. اربط بـ Spring Boot: أنشئ مشروعًا بـ `camel-spring-boot-starter`، وانقل الـ route إلى `RouteBuilder`. النتيجة: نفس المنطق يعمل داخل سياق التطبيق (Application Context). التحقق: تشغيل التطبيق يبدأ الـ route تلقائيًا ويطبع نفس نتيجة CLI.
7. اختبر المسار: استخدم `camel-test-spring-junit5` مع `MockEndpoint`، ثم جرّب `AdviceWith` لمسار يتصل بمصدر خارجي. النتيجة: اختبار آلي بدون خدمة خارجية. التحقق: اختبار يفشل عند تغيير التوجيه عمدًا ويمرّ بعد إصلاحه.
8. قيّم التكامل الأوسع: اقرأ When to use Camel ووحدات Testing/Integration Testing، وقرر إن كان المشروع يحتاج Kafka أو قاعدة بيانات. النتيجة: قرار مسند بالحاجة لا برغبة في تجميع أدوات. التحقق: كتابة سطرين يوضّحان سبب اختيار component أو الاستغناء عنه.

### 8.5 نقاط التحقق (Checkpoints)

- يعمل `camel version` ويُطابق الإصدار المثبّت في المشروع قبل الانتقال من الخطوة 1.
- يتغيّر سلوك Route بعد حفظ ملف YAML في وضع `--dev` قبل الانتقال من الخطوة 2.
- يمكن تفسير كل من Exchange وMessage وEndpoint URI دون الرجوع للوثيقة قبل الانتقال من الخطوة 3.
- تصل رسائل اختبار مختلفة إلى فروع مختلفة قبل الانتقال من الخطوة 4.
- يُستقبل الفشل المتعمّد في Dead Letter Channel قبل الانتقال من الخطوة 5.
- يبدأ تطبيق Spring Boot الـ route تلقائيًا قبل الانتقال من الخطوة 6.
- يمرّ اختبار `MockEndpoint` ويفشل عند إفساد التوجيه قبل الانتقال من الخطوة 7.
- لا يُضاف component جديد إلا بسبب حالة استخدام موثّقة من صفحة When to use Camel قبل إنهاء الخطوة 8.

### 8.6 مشروع عملي: Order Intake مع Spring Boot

الوصف: خدمة Spring Boot تقرأ طلبات من مجلد، وتفرّعها حسب اسم الملف، وتسجّل الأخطاء في dead-letter endpoint، وتُختبر بـ `MockEndpoint`. هذا مكيّف مع stack المستخدم (Java/Spring Boot) ومع إصدار `4.22.3 LTS`.

```java
@Component
public class OrderRoute extends RouteBuilder {
    @Override
    public void configure() {
        errorHandler(deadLetterChannel("file:data/dead")
            .maximumRedeliveries(3)
            .redeliveryDelay(1000));

        from("file:data/inbox?noop=true")
            .choice()
                .when(simple("${header.CamelFileName} contains 'priority'"))
                    .to("direct:priority")
                .otherwise()
                    .to("direct:standard");

        from("direct:priority")
            .log("Priority order: ${body}");

        from("direct:standard")
            .log("Standard order: ${body}");
    }
}
```

الربط بـ Maven وفق توثيق الإصدار: استيراد `camel-spring-boot-bom` بالإصدار `4.22.3`، ثم إضافة `camel-spring-boot-starter` وstarter للمكوّن الملفي المستخدم. التحقق النهائي: ملفان بأسماء مختلفة يظهران في سجلين مختلفين، وخطأ مُحقن يصل إلى `data/dead` بعد ثلاث محاولات.

### 8.7 الرابط بتقييم التطبيق (Applicability)

لا يوجد تقييم applicability سابق في `technology-intelligence/research` أو `technology-intelligence/knowledge` لهذا الموضوع؛ سُجّل هذا كـ baseline established دون تعديل أي ملف آخر.

## 9. التوصيات (Recommendations)

```text
Finding: Apache Camel learning path on Camel 4.22.3 LTS with Spring Boot
Rating: HIGH PRIORITY
Reason: Official docs verify a stable LTS release, a low-friction CLI entry point, and a
        first-class Spring Boot runtime; the project maps directly to the user's Java/Spring Boot stack.
Evidence: [Releases archive](https://camel.apache.org/releases/),
          [Downloads](https://camel.apache.org/download/),
          [Camel CLI - Getting Started](https://camel.apache.org/manual/camel-jbang-getting-started.md),
          [Camel Spring Boot Documentation Index](https://camel.apache.org/camel-spring-boot/next/index.md)
Risk / limitation: Documentation pages mostly lack publication dates; the CLI installer requires Java 21
        while the release supports 17/21/25; .NET support was not verified; 4.24 material is preview only.
Next action: Build the Spring Boot Order Intake project, then add one MockEndpoint test and one
        forced-failure check before considering Kafka or Quarkus.
```

- التقييم: HIGH PRIORITY.
- السبب: استقرار الإصدار + توثيق رسمي كافٍ + ملاءمة مباشرة لـ Spring Boot.
- مشروع عملي مقترح: Order Intake كما في 8.6، ثم توسيعه لاحقًا إلى Kafka إن ظهرت حاجة موثّقة.
- المخاطر / القيود: خلط توثيق `next` مع إصدار LTS؛ الاعتماد على ميزات `4.23` Preview؛ افتراض دعم .NET دون دليل رسمي؛ اعتبار المدد الزمنية حقائق.
- الخطوة التالية: تثبيت `4.22.3 LTS` على Java 21، تشغيل `camel init`، ثم نقل المسار إلى مشروع Spring Boot واختباره.

## 10. المصادر (Sources)

- [Apache Camel](https://camel.apache.org/) — Publisher: Apache Camel، نُشر غير موثّق، وُصول 2026-11-30.
- [What is Apache Camel?](https://camel.apache.org/what-is-apache-camel/index.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.
- [When to use Apache Camel](https://camel.apache.org/when-to-use/index.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.
- [Getting Started](https://camel.apache.org/manual/getting-started.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.
- [CamelContext](https://camel.apache.org/manual/camelcontext.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.
- [Enterprise Integration Patterns](https://camel.apache.org/components/4.22.x/eips/enterprise-integration-patterns.md) — Publisher: Apache Camel، نُشر غير موثّق (توثيق `4.22.x`)، وُصول 2026-11-30.
- [Camel CLI - Getting Started](https://camel.apache.org/manual/camel-jbang-getting-started.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.
- [Camel CLI - Export to Maven](https://camel.apache.org/manual/camel-jbang-projects.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.
- [Camel Spring Boot Documentation Index](https://camel.apache.org/camel-spring-boot/next/index.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة `next`)، وُصول 2026-11-30.
- [Releases archive](https://camel.apache.org/releases/) — Publisher: Apache Camel، نُشر 2026-11-30 (صفحة سجل محدّثة؛ أحدث الصفوف 2026-11-29)، وُصول 2026-11-30.
- [Downloads](https://camel.apache.org/download/) — Publisher: Apache Camel، نُشر Nov 2026، وُصول 2026-11-30.
- [Apache Camel 4.22.3 Release](https://camel.apache.org/releases/release-4.22.3/) — Publisher: Apache Camel، نُشر 2026-11-26 (حسب سجل الإصدارات)، وُصول 2026-11-30.
- [Apache Camel 4.18.6 Release](https://camel.apache.org/releases/release-4.18.6/) — Publisher: Apache Camel، نُشر 2026-11-29 (حسب سجل الإصدارات)، وُصول 2026-11-30.
- [Apache Camel 4.23 What's New](https://camel.apache.org/blog/2026/10/camel423-whatsnew/) — Publisher: Apache Camel، نُشر 2026-10 (اليوم غير موثّق)، وُصول 2026-11-30.
- [Error Handler](https://camel.apache.org/manual/error-handler.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.
- [Testing](https://camel.apache.org/manual/testing.md) — Publisher: Apache Camel، نُشر غير موثّق (صفحة توثيق)، وُصول 2026-11-30.
