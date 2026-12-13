# تقرير الاستخبارات التقنية — Project Applicability

> التقنية: RabbitMQ في ASP.NET Core backend | التاريخ: 2026-11-30
> النمط: Project Applicability | السياق: لا يوجد مشروع ASP.NET Core فعلي داخل مساحة العمل؛ خلفية المطوّر في .NET موثّقة من ملفات السجلات فقط
> النافذة: لا توجد نافذة زمنية مفروضة في هذا النمط؛ التواريخ أدناه هي تواريخ النشر أو الإصدار كما وردت في المصادر، وتاريخ الوصول إلى المصادر 2026-11-30

## 1. الملخص التنفيذي (Executive Summary)

- **الحكم: UNKNOWN** — التوافق التقني العام بين RabbitMQ وASP.NET Core موثّق من توثيق رسمي، لكن ملاءمة المشروع نفسه لا يمكن حسمها لأن مساحة العمل لا تحتوي على مشروع `.NET` فعلي ولا على إصدار `TargetFramework` أو نشر broker.
- **أقوى فائدة موثّقة:** فصل العمل طويل الأمد عن دورة طلب HTTP عبر `IHostedService` / `BackgroundService`، مع `publisher confirms` و`manual acknowledgements` و`quorum queues` لحماية البيانات.
- **أكبر تكلفة أو خطر:** بناء مسار موثوق (acks، إعادة تسليم، idempotence، DLX، مراقبة، أمان، Erlang/OTP متوافق) دون وجود كود محلي أو SLA معروف لمعايرته؛ إضافة إلى أن MassTransit v9 أصبح منتجًا تجاريًا يتطلب ترخيصًا.
- **القراءة السريعة:** الحكم ليس `NO FIT` لأن لا يوجد تعارض تقني مثبت؛ وليس `FIT` لأن الدليل المحلي المطلوب غائب. التوصية هي تجربة محدودة (spike) بعد توفير المشروع الفعلي.

## 2. أحدث أخبار التقنية (Latest Technology News)

> لا نافذة 24 ساعة أو 7 أيام في هذا النمط؛ ما يلي هو أحدث ما ورد في صفحات الإصدار الرسمية وقت الوصول.

### RabbitMQ 4.4.1 — stable
- **الحقائق المؤكدة:** صفحة Release Information تُظهر أن `4.4.1` صدر في 16 Nov 2026، وأن `4.4.0` صدر في 20 Oct 2026، وأن دعم مجتمع `4.4.x` ينتهي في 31 Jul 2027. صفحة Installing RabbitMQ تُظهر أن `4.4.1` هو أحدث إصدار.
- **التحليل:** الإصدار الحالي حديث نسبيًا ويقع ضمن سلسلة مدعومة مجتمعيًا، ما يجعله مرجعًا صالحًا للتجربة، لكنه لا يثبت ما هو منشور فعليًا لدى المستخدم.
- **الحالة:** موثّق
- **المصادر:** [Release Information](https://www.rabbitmq.com/news.html) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [Installing RabbitMQ](https://www.rabbitmq.com/docs/download) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30

### .NET 11.0.0 و.NET 10.0.15 — stable
- **الحقائق المؤكدة:** صفحة Download .NET تُظهر أن `11.0.0` و`10.0.15` صدرا في 10 Nov 2026 وكلاهما في مرحلة Active، وأن `9.0` و`8.0` انتهى دعمهما في 10 Nov 2026.
- **التحليل:** أي تجربة عملية يجب أن تستهدف `.NET 10` أو `.NET 11` ما لم توجد قيود مشروع أخرى؛ لا يمكن تأكيد إصدار المستخدم لأنه غير موجود في مساحة العمل.
- **الحالة:** موثّق
- **المصادر:** [Download .NET](https://dotnet.microsoft.com/en-us/download/dotnet) — Microsoft، نُشر n/a، وُصول 2026-11-30

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

لا توجد تطورات مؤكدة ضمن النطاق.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### أدوات الدمج الرسمية — stable
- **الحقائق المؤكدة:** توثيق RabbitMQ يُظهر `dotnet add package RabbitMQ.Client` للعميل الكلاسيكي، و`dotnet add package RabbitMQ.AMQP.Client` لعميل AMQP 1.0، ويوفر قالب `dotnet new worker` مع `Microsoft.NET.Sdk.Worker`. ويُظهر توثيق التثبيت أمر حاوية محلية: `docker run -it --rm --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:4-management`، مع أدوات `rabbitmqctl` و`rabbitmqadmin` لإدارة المستخدمين والصلاحيات.
- **التحليل:** مسار التجربة التقني متاح بالكامل بأدوات رسمية، لكن التنفيذ عمليًا يتطلب daemon يعمل؛ ملاحظة محلية في `NOTES.md` بتاريخ 2026-11-30 تُفيد بأن daemon لم يكن قابلًا للوصول على `npipe:////./pipe/dockerDesktopLinuxEngine`. هذه ملاحظة بيئية، وليست دليلًا على فشل RabbitMQ نفسه.
- **الحالة:** موثّق (التوثيق الرسمي) / غير موثّق (توفر daemon محليًا وقت التنفيذ)
- **المصادر:** [RabbitMQ tutorial — Hello World (.NET)](https://www.rabbitmq.com/tutorials/tutorial-one-dotnet) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [RabbitMQ tutorial — Hello World (.NET AMQP 1.0)](https://www.rabbitmq.com/tutorials/tutorial-one-dotnet-amqp10) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [Background tasks with hosted services in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-9.0) — Microsoft، نُشر 2026-10-05، وُصول 2026-11-30؛ [Installing RabbitMQ](https://www.rabbitmq.com/docs/download) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ ملف محلي: `NOTES.md`

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

### مصفوفة التوافق — stable
- **الحقائق المؤكدة:** دليل API لـ .NET يذكر أن `7.0.x` و`6.8.x` من `RabbitMQ.Client` تتطلب `.NET Framework 4.6.1+` أو `.NET Standard 2.0+`. ويذكر أن RabbitMQ يوصي للتطبيقات الجديدة بعميل AMQP 1.0 `RabbitMQ.AMQP.Client`، وهو يتطلب RabbitMQ `4.0+` ويعمل على المنفذ `5672` نفسه. صفحة Erlang تُظهر أن RabbitMQ `4.4.1` يدعم Erlang/OTP من `27.0` إلى `29.x`. صفحة ASP.NET Core Hosted Services (تاريخ المادة 2026-10-05، آخر تحديث 2026-11-16) تشرح `IHostedService` و`BackgroundService` و`AddHostedService`، وتنبيهًا إلى أن hosted service يُسجّل كـ singleton وأن الخدمات scoped تحتاج إلى إنشاء نطاق صريح، وأن مهلة الإغلاق الافتراضية 30 ثانية.
- **التحليل:** لا يوجد تعارض مع ASP.NET Core الحديث من حيث التوثيق؛ لكن اختيار عميل (`RabbitMQ.Client` مقابل `RabbitMQ.AMQP.Client`) وإصدار الـ broker وإصدار Erlang يجب أن يُحسموا داخل المشروع الفعلي قبل التبني.
- **الحالة:** موثّق
- **المصادر:** [.NET/C# Client API Guide](https://www.rabbitmq.com/dotnet-api-guide.html) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [.NET/C# RabbitMQ Client Library](https://www.rabbitmq.com/client-libraries/dotnet) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [Erlang Version Requirements](https://www.rabbitmq.com/docs/which-erlang) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [Background tasks with hosted services in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-9.0) — Microsoft، نُشر 2026-10-05، وُصول 2026-11-30

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

### ممارسات الموثوقية الرسمية — stable
- **الحقائق المؤكدة:** توثيق RabbitMQ يذكر أن `publisher confirms` و`consumer acknowledgements` أساسيان لأمان البيانات، وأن ack التلقائي "غير آمن"، وأن `prefetch` المحدود يمنع تضخم الذاكرة؛ وتوصي القيم `100` إلى `300` كنطاق شائع مع التنويه إلى أن الرقم يعتمد على الحمل. وتذكر الصفحة أن الرسائل غير المؤكدة تُعاد تسليمها بعد فقدان الاتصال، لذلك يجب تصميم المستهلك مع `idempotence` في الاعتبار. وتصف صفحة `quorum queues` أنها الخيار المفضل للطوابير الحرجة طويلة العمر، وأن نسخ classic mirror أُزيلت في RabbitMQ 4.0، وأن الطوابير غير الدائمة وغير الحصرية مُهملة ومعطّلة افتراضيًا منذ 4.3.
- **التحليل:** هذه قواعد تصميم قابلة للتطبيق على أي backend، وتستتبع تكلفة حقيقية: منع الكتابة المزدوجة (no dual-write) يحتاج `outbox`، والمستهلك يحتاج معرّفًا ثابتًا لتجنب الأثر المزدوج، والطابور يحتاج DLX وسياسة `delivery-limit`. توثيق MassTransit يذكر مفاهيم `Outbox` و`Saga State Machines` و`Unit Testing`، لكن استخدامه مرتبط بترخيص تجاري في الإصدار 9.
- **الحالة:** موثّق (توثيق RabbitMQ وMassTransit) / غير موثّق (انطباقها على بنية Clean Architecture أو DDD لدى المستخدم، لغياب أي ملفات كود محلية)
- **المصادر:** [Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/confirms) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [Quorum Queues](https://www.rabbitmq.com/docs/quorum-queues) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [Production Deployment Guidelines](https://www.rabbitmq.com/docs/production-checklist) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [Introduction to Concepts (MassTransit)](https://masstransit.io/documentation/concepts) — MassTransit / Massient، نُشر n/a، وُصول 2026-11-30

**مثال مفاهيمي (ليس كودًا محليًا):** تسجيل مستهلك داخل web app وتأكيد يدوي بعد المعالجة، وفق واجهات موثّقة في `IHostedService` و`AsyncEventingBasicConsumer`:

```csharp
builder.Services.AddHostedService<OrdersConsumer>();

consumer.ReceivedAsync += async (ch, ea) =>
{
    // deserialize and process first
    await ch.BasicAckAsync(ea.DeliveryTag, false);
};
```

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

### التراخيص والصيانة — stable / commercial
- **الحقائق المؤكدة:** ملف `LICENSE` الرسمي في مستودع `rabbitmq/rabbitmq-server` يذكر أن خادم RabbitMQ والإضافات الأساسية مرخّصة بـ MPL 2.0، وبعض ملفات OCF بـ Apache 2.0. دليل عميل .NET يذكر ترخيصًا مزدوجًا Apache 2.0 / MPL 2.0. صفحة Commercial Features تذكر أن VMware Tanzu RabbitMQ يضيف دعمًا موسعًا وميزات مثل FIPS وDR مقابل ترخيص تجاري. توثيق MassTransit يذكر أن v9 وما بعده منتج تجاري يتطلب مفتاح ترخيص (`MT_LICENSE` أو `MT_LICENSE_PATH`)، وأن الترخيص يُتحقق منه محليًا بدون خادم مركزي. إشارة الصيانة المتاحة: أحدث إصدار broker موثّق هو `4.4.1` بتاريخ 2026-11-16؛ تاريخ أحدث إصدار لعميل .NET وMassTransit غير معروف من الصفحات التي فُتحت.
- **التحليل:** الجزء مفتوح المصدر كافٍ لتجربة RabbitMQ دون تكلفة ترخيص، لكن تكلفة MassTransit v9 والدعم التجاري المحتمل يجب إدراجها في قرار الترحيل؛ لا يُعدّ popularity أو توفر ترخيص دليلًا على ملاءمة المشروع.
- **الحالة:** موثّق لمصادر الترخيص الرسمية / غير موثّق لتاريخ إصدارات العملاء
- **المصادر:** [rabbitmq-server LICENSE](https://raw.githubusercontent.com/rabbitmq/rabbitmq-server/main/LICENSE) — rabbitmq/rabbitmq-server (GitHub)، نُشر n/a، وُصول 2026-11-30؛ [.NET/C# RabbitMQ Client Library](https://www.rabbitmq.com/client-libraries/dotnet) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [Commercial Features](https://www.rabbitmq.com/commercial-features) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30؛ [License Configuration (MassTransit)](https://masstransit.io/configuration/license) — MassTransit / Massient، نُشر n/a، وُصول 2026-11-30

## 8. التحليل التقني (Technical Analysis)

| المحور | الحكم | الدليل |
|---|---|---|
| فائدة الدمج | فائدة تقنية واضحة على المستوى العام، لكن غير محسومة للمشروع | `IHostedService` / `BackgroundService` + `AddHostedService` في توثيق ASP.NET Core؛ `publisher confirms` و`manual acks` في توثيق RabbitMQ |
| تكلفة الترحيل | متوسطة إلى عالية وغير قابلة للقياس محليًا | مطلوب حزمة عميل، DI، publisher/consumer، ack/retry/DLQ، outbox، broker، مراقبة، أمان، وتدريب على AMQP 1.0 مقابل 0-9-1؛ لا يوجد كود محلي لمقارنته |
| التوافق | توافق رسمي مع .NET الحديث، وغير مُتحقق منه مع إصدار المستخدم | `.NET Standard 2.0+` لـ `RabbitMQ.Client`، `RabbitMQ 4.0+` لعميل AMQP 1.0، Erlang `27.0–29.x` لـ `4.4.1`، `.NET 10/11` في مرحلة Active؛ لا يوجد `TargetFramework` في مساحة العمل |
| المخاطر | تشغيلية وأمنية وترخيصية | `guest` محلي فقط، تعطيل anonymous، TLS، عدم تشفير RabbitMQ للبيانات على القرص، حدود الذاكرة/القرص، 4 CPU/4GiB كحد أدنى إنتاجي، طابور quorum بثلاثة أعضاء، MassTransit v9 تجاري |
| حالة استخدام عملية | `OrderCreated` → طابور `orders.created` → Worker Service | حدث بعد حفظ الطلب، يُنشر مع `publisher confirms` إلى durable quorum queue، ويُستهلك بـ manual ack وprefetch محدود ومعرّف `OrderId` لضمان idempotence، مع DLX بعد تجاوز حد التسليم |

### الحقائق المؤكدة

- **من مصادر رسمية:** RabbitMQ 4.4.1 هو أحدث إصدار موثّق، ويقبل Erlang/OTP `27.0–29.x`؛ عميل .NET الكلاسيكي 7.0.x يقبل `.NET Standard 2.0+`، وعميل AMQP 1.0 يتطلب RabbitMQ 4.0+؛ `.NET 10.0.15` و`11.0.0` active في 2026-11-30؛ `publisher confirms` و`manual acknowledgements` مطلوبان لأمان البيانات؛ الرسائل غير المؤكدة تُعاد تسليمها؛ `quorum queues` مخصصة للبيانات الحرجة ولا تدعم الطوابير المؤقتة أو exclusivity؛ الإنتاج يحتاج تخزينًا متينًا ومراقبة وحدود موارد.
- **من مساحة العمل (قراءة فقط):** `MISSION.md` و`NOTES.md` و`learning-records/0001-prior-knowledge-and-mission.md` يوثّقان خلفية المطوّر في C#/.NET/ASP.NET Core واستخدامه لـ Docker، لكنهما وثائق تعليمية. لا توجد ملفات `*.csproj` أو `*.sln` أو `*.cs` أو ملفات ضبط خدمة داخل المستودع. `NOTES.md` يسجّل أن Docker daemon لم يكن قابلًا للوصول في 2026-11-30.
- **السجل السابق:** بحث في `technology-intelligence/research/` و`technology-intelligence/knowledge/` و`knowledge/INDEX.md` لم يعثر على تقرير أو ملاحظة عن RabbitMQ؛ هذه الحالة `baseline established`.

### التحليل

- التوافق *العام* مرتفع، لكن التوافق *مع هذا المشروع* مجهول: لا يوجد إصدار target، ولا يوجد broker منشور، ولا يوجد تعريف لما إذا كان النظام monomers أو microservices أو أي وسيط مستخدم حاليًا.
- فائدة RabbitMQ تظهر في حالة استخدام محددة لا في ادعاء عام: إزالة العمل البطيء من طلب HTTP، وتحمل إعادة التسليم، وترتيب الرسائل داخل قناة واحدة. لكن تحقيق ذلك يضيف تعقيدًا تشغيليًا على العميل والبنية التحتية معًا.
- تكلفة الترحيل تعتمد على وجود `outbox` بالفعل، وعلى ما إذا كانت الرسائل تحتاج ترتيبًا صارمًا أو fan-out واسعًا؛ في الحالة الأخيرة تشير الوثائق إلى أن streams أنسب من quorum queues. لا يمكن ترجمة أي من ذلك إلى رقم تكلفة دون كود وSLA.
- الخطر الأكبر ليس في العميل نفسه بل في التشغيل: إدارة user/vhost/TLS، تجنّب `guest`، ضبط disk/memory watermarks، اختيار عناصر الطابور، والتعامل مع إعادة التسليم والرسائل المسمّمة. خطر ترخيصي منفصل يظهر عند التفكير في MassTransit v9.

### توصية مبدئية

تجربة محدودة فقط بعد توفير المشروع الفعلي؛ لا يُتخذ قرار اعتماد نهائي الآن. التفاصيل في القسم 9.

## 9. التوصيات (Recommendations)

- **الحكم:** UNKNOWN
- **التقييم حسب evaluation-framework:** MEDIUM PRIORITY — الوعد موجود في توثيق رسمي، لكن الملاءمة جزئية وغير مُثبتة محليًا.
- **السبب:** التوافق التقني العام مؤكد، بينما الأدلة الخاصة بالمشروع (الكود، الإصدار، النشر، المتطلبات التشغيلية) غائبة؛ لذلك لا يمكن منح `FIT` ولا يمكن وصف التقنية بأنها غير ملائمة.
- **الدليل:** روابط المصادر الرسمية في القسم 10؛ ملفات `MISSION.md` و`NOTES.md` و`learning-records/0001-prior-knowledge-and-mission.md`؛ نتيجة فحص للقراءة فقط بعدم وجود ملفات مشروع `.NET`.
- **المخاطر / القيود:** إعادة التسليم تتطلب idempotence؛ فقدان الرسائل أثناء انقطاع الاتصال ممكن بدون publisher confirms؛ الطوابير غير الدائمة موقوفة افتراضيًا منذ 4.3؛ نسخ classic mirror أُزيلت في 4.0؛ MassTransit v9 يتطلب ترخيصًا؛ Docker daemon غير متاح حاليًا حسب ملاحظة محلية؛ لا توجد قياسات أداء أو أرقام إنتاج من المستخدم.
- **الخطوة التالية (spike محدود بعد توفير الأدلة):** (1) الحصول على المشروع الفعلي و`TargetFramework` وإصدار RabbitMQ/Erlang إن وُجد؛ (2) تشغيل حاوية `rabbitmq:4-management` محلية بعد السماح بـ daemon، وإنشاء مستخدم غير `guest`؛ (3) تنفيذ `OrderCreated` مع `publisher confirms` وطابور quorum ومستهلك `BackgroundService` بـ manual ack وprefetch `100`؛ (4) اختبار فقدان اتصال وإعادة تسليم، وإضافة DLX؛ (5) مقارنة النتيجة بالحل الحالي قبل أي قرار اعتماد.
- **الأدلة الناقصة صراحةً:** مشروع ASP.NET Core فعلي (`.csproj`/`.sln`)، إصدار `.NET` المستهدف، إصدار broker وErlang المنشور، آلية المراسلة الحالية، متطلبات الترتيب/الإنتاجية/التوافر، قيود الأمان والامتثال، ميزانية ترخيص MassTransit v9، وتوفر Docker daemon وقت التجربة.

## 10. المصادر (Sources)

- [Release Information](https://www.rabbitmq.com/news.html) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [Installing RabbitMQ](https://www.rabbitmq.com/docs/download) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [Download .NET](https://dotnet.microsoft.com/en-us/download/dotnet) — Microsoft، نُشر n/a، وُصول 2026-11-30
- [RabbitMQ tutorial — Hello World (.NET)](https://www.rabbitmq.com/tutorials/tutorial-one-dotnet) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [RabbitMQ tutorial — Hello World (.NET AMQP 1.0)](https://www.rabbitmq.com/tutorials/tutorial-one-dotnet-amqp10) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [.NET/C# RabbitMQ Client Library](https://www.rabbitmq.com/client-libraries/dotnet) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [.NET/C# Client API Guide](https://www.rabbitmq.com/dotnet-api-guide.html) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/confirms) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [Quorum Queues](https://www.rabbitmq.com/docs/quorum-queues) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [Authentication, Authorisation, Access Control](https://www.rabbitmq.com/docs/access-control) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [Production Deployment Guidelines](https://www.rabbitmq.com/docs/production-checklist) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [Erlang Version Requirements](https://www.rabbitmq.com/docs/which-erlang) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [Commercial Features](https://www.rabbitmq.com/commercial-features) — RabbitMQ / Broadcom، نُشر n/a، وُصول 2026-11-30
- [rabbitmq-server LICENSE](https://raw.githubusercontent.com/rabbitmq/rabbitmq-server/main/LICENSE) — rabbitmq/rabbitmq-server (GitHub)، نُشر n/a، وُصول 2026-11-30
- [Background tasks with hosted services in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-9.0) — Microsoft، نُشر 2026-10-05، وُصول 2026-11-30
- [Introduction to Concepts (MassTransit)](https://masstransit.io/documentation/concepts) — MassTransit / Massient، نُشر n/a، وُصول 2026-11-30
- [License Configuration (MassTransit)](https://masstransit.io/configuration/license) — MassTransit / Massient، نُشر n/a، وُصول 2026-11-30
- ملفات محلية: `MISSION.md`، `NOTES.md`، `learning-records/0001-prior-knowledge-and-mission.md`، `GLOSSARY.md`، `technology-intelligence/README.md`، `lessons/0001-containerization-fundamentals.html` (مثال تعليمي فقط)
- نتيجة فحص محلي: لا توجد ملفات `*.csproj` أو `*.sln` أو `*.cs` أو ملف ضبط خدمة في مساحة العمل
