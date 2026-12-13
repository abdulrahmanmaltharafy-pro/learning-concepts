# تقرير الاستخبارات التقنية — Daily Radar

> النافذة الزمنية: 2026-11-29 18:13 → 2026-11-30 18:13 (UTC+03:00) / 2026-11-29 15:13 → 2026-11-30 15:13 (UTC)
> النمط: A — Daily Radar | العمق: Quick | التاريخ: 2026-11-30
> التنفيذ: Orchestrated Mode مع sequential-inline fallback؛ بدون subagents وبدون تحميل مهارات إضافية.
> إزالة التكرار: النتائج نفسها مسجّلة بالفعل في `research/daily/2026-11-30-daily-radar.md`؛ هذا التقرير نسخة Quick مُوحّدة أُعيد فتح مصادرها الأساسية فيها، ولم يُعد كتابة التقرير السابق.

## 1. الملخص التنفيذي (Executive Summary)
- أهم اكتشاف: إصدار `v2.4.3` من `anomalyco/opencode` نُشر في 2026-11-29T19:38:33Z داخل النافذة، وبيانات GitHub API تؤكد `draft: false` و`prerelease: false`؛ changelog يضيف عرض Automations في Desktop وموافقة لكل إصدار عند تحميل skill من MCP و`context.tool.call`.
- اكتشاف أمني: تنبيهان نُشرا في 2026-11-29 وسُجّلا في NVD: `CVE-2026-138445` (Umami، CVSS v4.0 = 9.4) و`CVE-2026-138443` (agentdock، CVSS v4.0 = 2.3).
- فجوة تحقق `غير موثّق`: صفحتا `Claude Code CHANGELOG` و`Cursor changelog` لم تُفتحا في هذه الجولة، وخطأ HTTP 403 لwebsearch مسجّل في التقرير اليومي السابق؛ لا يُستنتج من ذلك وجود تحديث أو غيابه.
- لا توجد تطورات مؤكدة داخل النافذة في أقسام أدوات الذكاء الاصطناعي الجديدة، وتحديثات الأطر واللغات، وأفضل ممارسات هندسة البرمجيات.

## 2. أحدث أخبار التقنية (Latest Technology News)

### OpenCode v2.4.3 — stable
- الحقائق المؤكدة: نُشر الإصدار في 2026-11-29T19:38:33Z؛ بيانات API تقول `draft: false` و`prerelease: false` و`immutable: true`. يضيف changelog عرض **Automations** في Desktop لعرض الجدولة أو المحفز والمجلد والمنشئ والجلسة المستهدفة مع إيقاف/استئناف/حذف، و11 ثيمًا جديدًا ومعايرة 35 ثيمًا غير افتراضي لـ WCAG 2.2، وخط OpenMono الافتراضي، وحقل `name` في ملفات agent Markdown، وموافقة لكل إصدار عند تحميل skill من MCP، و`agent()` / `llm()` مع JSON Schema اختياري خلف `codemode_agents`، وعامل Windows أصلي خلف `machines`، و`context.tool.call(name, input)` في Extensions.
- التحليل: التغيير يقع في طبقة التحكم والصلاحيات لا في نموذج جديد؛ إدارة automations transf到 واجهة Desktop، واستدعاء الأدوات يمر عبر مسار يحفظ hooks والتحقق والصلاحيات. الميزات المشروطة بالأعلام لا تُعدّ متاحة افتراضيًا.
- الحالة: موثّق
- سجل الأدلة: الحالة `stable`؛ المنصات Desktop / Terminal / SDK / Extensions؛ الترخيص MIT؛ إشارة الصيانة: آخر push للمستودع 2026-11-30T14:58:03Z؛ القيود: `codemode_agents` و`machines` و`experimental["session-find"]` خلف أعلام، ولا يذكر المصدر إصدارًا مُصلَحًا خاصًا بـ OpenCode داخل النافذة.
- المصادر: [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub API، نُشر 2026-11-29، وُصول 2026-11-30؛ [Automations in Desktop — v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30

### CVE-2026-138445 — advisory (CRITICAL)
- الحقائق المؤكدة: نشر VulnCheck التنبيه في 2026-11-29، وسجّل NVD التاريخ 2026-11-29T23:17:01.870 بالحالة `Received`. الوصف: `umami <= 3.5.0` يسمح بحامل share token أو مستخدم مصادق عليه بحقن SQL عبر حقل `prefix` في مرشحات Reports API، وتُدمج القيم غير المقتبسة في عبارات Postgres WHERE، مما يسمح بقراءة أو تعديل بيانات خارج الموقع المطلوب وفق التنبيه. الشدة CVSS v4.0 = 9.4 وCVSS v3.1 = 9.9، والتصنيف CWE-89.
- التحليل: الأولوية مشروطة باستخدام Umami فعليًا؛ لا يُفترض وجوده في البيئة الحالية، ولا يُوسّع الأثر إلى أنظمة أخرى.
- الحالة: موثّق
- سجل الأدلة: الحالة `advisory` / `Received`؛ الإصدارات المتأثرة `umami <= 3.5.0`؛ السعر والترخيص `n/a`؛ إشارة الصيانة `unknown`؛ القيود: الن تنبيه يشير إلى patch commit لكن تاريخ توفر إصدار مُصلَح لم يُتحقق منه، وحالة NVD لم تتجاوز `Received`.
- المصادر: [VulnCheck: Umami through 3.5.0 SQL Injection via Reports API Filter Prefix](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30؛ [NVD CVE-2026-138445](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138445) — NVD، نُشر 2026-11-29، وُصول 2026-11-30

### CVE-2026-138443 — advisory (LOW)
- الحقائق المؤكدة: نشر VulnCheck التنبيه في 2026-11-29، وسجّل NVD التاريخ 2026-11-29T23:17:01.557 بالحالة `Received`. الوصف: `agentdock <= 1.2.0` يفتقر إلى مصادقة على `GET /context` دون تحقق Host أو Origin، مع إمكانية DNS rebinding مقابل إعدادات loopback بدون token أو tunnels مكشوفة للوصول إلى مسارات ملفات وقائمة إضافات وبيانات ذاكرة وصفية. الشدة CVSS v4.0 = 2.3 وCVSS v3.1 = 3.1، والتصنيف CWE-306.
- التحليل: الأثر المذكور محدود بقراءة capability index؛ لا يستنتج منه تنفيذ تعسفي للكود أو اختراق شامل.
- الحالة: موثّق
- سجل الأدلة: الحالة `advisory` / `Received`؛ الإصدارات المتأثرة `agentdock <= 1.2.0`؛ السعر والترخيص `n/a`؛ إشارة الصيانة `unknown`؛ القيود: لا يذكر التنبيه إصدارًا مُصلَحًا، والقابلية للاستغلال مرتبطة بإعدادات Host/Origin والتعرض وفق وصف المصدر فقط.
- المصادر: [VulnCheck: uvwt agentdock through 1.2.0 Missing Authentication via /context Endpoint](https://www.vulncheck.com/advisories/uvwt-agentdock-through-1.2.0-missing-authentication-via-context-endpoint) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30؛ [NVD CVE-2026-138443](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138443) — NVD، نُشر 2026-11-29، وُصول 2026-11-30

### فحص صفحات الموردين — لا عناصر مؤرخة داخل النافذة
- الحقائق المؤكدة: أحدث عنصر مرئي في [GitHub Changelog](https://github.blog/changelog/) كان 2026-11-25، وفي [Visual Studio Code Updates](https://code.visualstudio.com/updates) الإصدار 1.148 بتاريخ 2026-11-25، وفي [OpenAI News](https://openai.com/news/) 2026-11-24، وفي [Anthropic Announcements](https://www.anthropic.com/news/announcements) 2026-11-20، وفي [Gemini API Release notes](https://ai.google.dev/gemini-api/docs/changelog) 2026-11-19. كلها تسبق بداية النافذة 2026-11-29 15:13 UTC.
- التحليل: اكتشاف صفحة قديمة أثناء الفحص لا يجعلها تطورًا جديدًا؛ لذلك لا تُدرج عناصرها في التوصيات.
- الحالة: موثّق
- سجل الأدلة: الحالة `n/a` (صفحات فهرس)؛ المنصات `n/a`؛ الترخيص `n/a`؛ إشارة الصيانة `n/a`؛ القيود: فحص صفحات الفهرس فقط، دون فتح كل مقالة مرتبطة.
- المصادر: [GitHub Changelog](https://github.blog/changelog/) — GitHub، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-25)، وُصول 2026-11-30؛ [Visual Studio Code Updates](https://code.visualstudio.com/updates) — Microsoft، نُشر n/a (صفحة فهرس؛ 1.148 في 2026-11-25)، وُصول 2026-11-30؛ [OpenAI News](https://openai.com/news/) — OpenAI، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-24)، وُصول 2026-11-30؛ [Anthropic Announcements](https://www.anthropic.com/news/announcements) — Anthropic، نُشر n/a (صفحة فهرس؛ أحدث مقالة 2026-11-20)، وُصول 2026-11-30؛ [Gemini API Release notes](https://ai.google.dev/gemini-api/docs/changelog) — Google، نُشر n/a (صفحة إصدارات؛ أحدث تحديث 2026-11-19)، وُصول 2026-11-30

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)
لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)
التطور المؤكد الوحيد ضمن النافذة هو `OpenCode v2.4.3` المفصّل في القسم 2، ويشمل تغييرات تخص المطورين: `name` frontmatter في ملفات agent Markdown، وموافقة MCP لكل إصدار، و`context.tool.call`، وإصلاحات `read` و`grep` و`edit` وMCP OAuth. لم يُرصد اكتشاف مستقل إضافي لهذا القسم، ولم تُفتح صفحتا `Claude Code CHANGELOG` و`Cursor changelog`؛ أي حكم حولهما يظل `غير موثّق`.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)
لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)
لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

### anomalyco/opencode — active (MIT)
- الحقائق المؤكدة: يعرّف GitHub المستودع بأنه "The open source coding agent"، والترخيص MIT في بيانات المستودع. تاريخ الإنشاء 2025-04-30T20:08:00Z، وآخر push عند الوصول 2026-11-30T14:58:03Z، وآخر تحديث بيانات 2026-11-30T15:10:19Z. أحدث إصدار مرقّم `v2.4.3` نُشر 2026-11-29T19:38:33Z.
- التحليل: تواريخ الإصدار والpush تدعم حكم "نشط"؛ الترخيص MIT يقلل قيود التبني. لا يتضمن هذا الحكم اختبارًا محليًا للترقية.
- الحالة: موثّق
- سجل الأدلة: الحالة `active`؛ المنصات Linux / macOS / Windows حسب أصول الإصدار؛ الترخيص MIT؛ إشارة الصيانة: push في 2026-11-30T14:58:03Z؛ القيود: بيانات المستودع لقطة حيّة، وبعض القدرات خلف أعلام، ولا يوجد تنبيه أمني خاص بالمستودع ضمن المصادر المفتوحة.
- المصادر: [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات مستودع حيّة)، وُصول 2026-11-30؛ [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub API، نُشر 2026-11-29، وُصول 2026-11-30

## 8. التحليل التقني (Technical Analysis)
- الحقائق المستندة إلى المصادر: ثلاثة发现ات مؤكدة داخل النافذة: إصدار OpenCode `v2.4.3`، وتنبيها `CVE-2026-138443` و`CVE-2026-138445`. صفحات الموردين الخمس المفتوحة لم تعرض عناصر مؤرخة 2026-11-29 أو 2026-11-30. النتائج مطابقة لما سجّله `research/daily/2026-11-30-daily-radar.md`، مع إعادة فتح المصادر الأساسية هنا.
- التحليل: أثر OpenCode عملي في إدارة automations وموافقات MCP وسلامة استدعاء الأدوات، لا في قدرات نموذجية جديدة. التنبيهان منفصلان عنه؛ الأول تسريب capability index عبر loopback/tunnels، والثاني حقن SQL في Reports API. لا علاقة سببية بينهما وبين OpenCode، ولا يُفترض تأثيرهما في هذه البيئة دون دليل استخدام.
- `غير موثّق`: لم تُفتح صفحتا `Claude Code CHANGELOG` و`Cursor changelog` في هذه الجولة، وخطأ HTTP 403 لwebsearch مسجّل في التقرير السابق؛ لا يُذكر أي إصدار أو ميزة لهما داخل النافذة. تاريخ توفر إصدار مُصلَح لـ Umami و إصدار مُصلَح لـ agentdock كلاهما `غير موثّق`.
- حدود Quick depth: لم يُجرَ فحص حالة بحالة لسجلات NVD الأخرى، ولم يُثبّت أو يُختبر أي إصدار محليًا.

## 9. التوصيات (Recommendations)

### OpenCode v2.4.3
- التقييم: HIGH PRIORITY
- السبب: إصدار مستقر داخل النافذة، ويرتبط مباشرة بأداة مستخدمة في البيئة، ويضيف إدارة automations وموافقات MCP وإصلاحات موثوقية.
- الدليل: [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3)؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3)؛ [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode)
- المخاطر / القيود: الميزات الجديدة خلف أعلام؛ تغيّر خط OpenMono الافتراضي وإعداد后台 قد يغيّر السلوك؛ الترقية لم تُختبر محليًا في هذه الجولة.
- الخطوة التالية: تجربة في مشروع عزل، ثم التحقق من بقاء الأعلام متوقفة واختبار مطالبة موافقة skill من MCP.

### CVE-2026-138445 — Umami
- التقييم: MEDIUM PRIORITY
- السبب: شدة حرجة ووصف تنبيه واضح، لكن الارتباط بالبيئة الحالية غير مؤكد.
- الدليل: [VulnCheck advisory](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix)؛ [NVD CVE-2026-138445](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138445)
- المخاطر / القيود: حالة NVD ما زالت `Received`؛ الإصدار المُصلَح `غير موثّق`.
- الخطوة التالية: متابعة؛ إن ثبت استخدام Umami، مراجعة patch commit وتقييد `/api/reports/` حتى اكتمال الترقية.

### CVE-2026-138443 — agentdock
- التقييم: LOW PRIORITY
- السبب: شدة منخفضة وتأثير محدود بقراءة capability index، لكنه يهم نمط loopback بدون token.
- الدليل: [VulnCheck advisory](https://www.vulncheck.com/advisories/uvwt-agentdock-through-1.2.0-missing-authentication-via-context-endpoint)؛ [NVD CVE-2026-138443](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138443)
- المخاطر / القيود: لا إصدار مُصلَح مؤكد؛ الاستغلال مشروط بإعدادات Host/Origin وتعرض tunnels وفق المصدر.
- الخطوة التالية: متابعة فقط؛ عند الاستخدام، تدقيق `GET /context` وتجنب كشفه عبر tunnels.

### فجوة تحقق: Claude Code وCursor
- التقييم: LOW PRIORITY
- السبب: غياب مصدر رسمي مقروء داخل النافذة يمنع أي حكم؛ لا دليل كافٍ لرفع الأولوية.
- الدليل: التقرير اليومي السابق `research/daily/2026-11-30-daily-radar.md` سجّل تعذّر فتح الصفحتين وHTTP 403 لwebsearch؛ لم تُعَد المحاولة هنا، لذلك لا تُدرج عناوينهما في القسم 10.
- المخاطر / القيود: `غير موثّق`؛ فشل الوصول لا يعني وجود تحديث أو غيابه.
- الخطوة التالية: متابعة وإعادة المحاولة لاحقًا من صفحات رسمية بديلة أو API متاح.

## 10. المصادر (Sources)
- [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub API، نُشر 2026-11-29، وُصول 2026-11-30
- [Automations in Desktop — v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30
- [VulnCheck: Umami through 3.5.0 SQL Injection via Reports API Filter Prefix](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30
- [NVD CVE-2026-138445](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138445) — NVD، نُشر 2026-11-29، وُصول 2026-11-30
- [VulnCheck: uvwt agentdock through 1.2.0 Missing Authentication via /context Endpoint](https://www.vulncheck.com/advisories/uvwt-agentdock-through-1.2.0-missing-authentication-via-context-endpoint) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30
- [NVD CVE-2026-138443](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138443) — NVD، نُشر 2026-11-29، وُصول 2026-11-30
- [GitHub Changelog](https://github.blog/changelog/) — GitHub، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-25)، وُصول 2026-11-30
- [Visual Studio Code Updates](https://code.visualstudio.com/updates) — Microsoft، نُشر n/a (صفحة فهرس؛ 1.148 في 2026-11-25)، وُصول 2026-11-30
- [OpenAI News](https://openai.com/news/) — OpenAI، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-24)، وُصول 2026-11-30
- [Anthropic Announcements](https://www.anthropic.com/news/announcements) — Anthropic، نُشر n/a (صفحة فهرس؛ أحدث مقالة 2026-11-20)، وُصول 2026-11-30
- [Gemini API Release notes](https://ai.google.dev/gemini-api/docs/changelog) — Google، نُشر n/a (صفحة إصدارات؛ أحدث تحديث 2026-11-19)، وُصول 2026-11-30
- [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات مستودع حيّة)، وُصول 2026-11-30
