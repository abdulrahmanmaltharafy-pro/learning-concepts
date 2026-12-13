# تقرير الاستخبارات التقنية — Daily Radar

> النافذة الزمنية: 2026-11-29 17:32 → 2026-11-30 17:32 (UTC+03:00) / 2026-11-29 14:32 → 2026-11-30 14:32 (UTC)
> النمط: A — Daily Radar | التاريخ: 2026-11-30

## 1. الملخص التنفيذي (Executive Summary)
- أهم اكتشاف: أصدر maintainers مستودع `anomalyco/opencode` الإصدار `v2.4.3` في 2026-11-29T19:38:33Z، أي 22:38 UTC+03:00، داخل النافذة الزمنية. الإصدار غير `draft` وغير `prerelease`، ويضيف عرض **Automations** في Desktop، و11 ثيمًا جديدًا مع معايرة WCAG 2.2، وخط OpenMono الافتراضي، وتحسينات `name` frontmatter وMCP approvals و`context.tool.call`.
- اكتشاف أمني مؤكد: تنبيهان نُشرا في 2026-11-29: `CVE-2026-138443` الخاص بـ `agentdock <= 1.2.0` و`CVE-2026-138445` الخاص بـ `umami <= 3.5.0`. لم يُعتمد أي تنبيه أمني إضافي كتطور جديد لأن أقدم مصادره الرسمية تقع خارج النافذة أو لأن سجله لم يُفحص فحصًا تفصيليًا.
- فجوة تحقق: تعذّر فتح صفحتي `Claude Code CHANGELOG` و`Cursor changelog` الرسميتين ضمن هذه الجولة، و websearch أعاد HTTP 403. أي استنتاج حول إصدارات هاتين الأداتين داخل النافذة يظل `غير موثّق`.
- لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة في أقسام أدوات الذكاء الاصطناعي الجديدة، وتحديثات الأطر واللغات، وأفضل ممارسات هندسة البرمجيات.

## 2. أحدث أخبار التقنية (Latest Technology News)

### OpenCode v2.4.3 — stable
- الحقائق المؤكدة: نُشر الإصدار `v2.4.3` في 2026-11-29T19:38:33Z؛ وصف صفحة الإصدار أنه released في 29 Nov 19:38، وبيانات GitHub API تؤكد `draft: false` و`prerelease: false`. تتضمن الملاحظات الرسمية: عرض **Automations** لعرض الجدولة والمحفزات وإيقاف/استئناف/حذف automations؛ إضافة 11 ثيمًا ومعايرة 35 ثيمًا غير افتراضي لتتناسب مع WCAG 2.2؛ اعتماد OpenMono مع أيقونات Nerd Font افتراضيًا للكود والطرفية المدمجة؛ دعم حقل `name` في ملفات agent Markdown؛ موافقة لكل إصدار عند تحميل skill من MCP؛ gzip لطلبات endpoints؛ و`agent()` / `llm()` مع JSON Schema اختياري خلف flag باسم `codemode_agents`؛ وعامل Windows أصلي خلف flag باسم `machines`. المنصات/المكونات المذكورة: Desktop وTerminal وSDK وExtensions. الترخيص: MIT وفق بيانات المستودع. تاريخ آخر push للمستودع: 2026-11-30T13:49:08Z. القيود المعروفة من المصدر: عدة ميزات لا تزال خلف flags أو تجارب، ولا يذكر المصدر إصدارًا مُصلَحًا لأي ثغرة خاصة بـ OpenCode ضمن النافذة.
- التحليل: الترقية تهم المستخدمين الذين يديرون automations عبر عدة servers لأنها تنقل إدارة الجدولة إلى واجهة Desktop بدل الاعتماد على الفحص اليدوي. موافقة MCP لكل إصدار تقلل احتمال تحميل skill مختلف بصمت عند تغيير الإصدار، لكنها لا تلغي الحاجة إلى مراجعة محتوى الـ skill نفسه. ميزات `codemode_agents` و`machines` و`experimental["session-find"]` ما زالت مشروطة، لذا لا تُعدّ ميزات افتراضية متاحة للجميع.
- الحالة: موثّق
- المصادر: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30؛ [Automations in Desktop — v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30؛ [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub API، نُشر 2026-11-29، وُصول 2026-11-30

### CVE-2026-138443 — advisory (LOW)
- الحقائق المؤكدة: نشر VulnCheck التنبيه في 2026-11-29، وسجّل NVD نفس CVE في 2026-11-29T23:17:01.557 مع حالة `Received`. التأثير المذكور حرفيًا: `agentdock <= 1.2.0` يحتوي غياب مصادقة في endpoint باسم `GET /context` يسمح بقراءة capability index دون تحقق من Host أو Origin؛ ويذكر المصدر إمكانية استخدام DNS rebinding مقابل إعدادات loopback بدون token أو tunnels مكشوفة للوصول إلى مسارات ملفات وقوائم إضافات وبيانات ذاكرة وصفية. الشدة: CVSS v4.0 بقيمة 2.3 وCVSS v3.1 بقيمة 3.1، وCWE-306. لا يذكر التنبيه إصدارًا مُصلَحًا مؤكدًا.
- التحليل: الأثر العملي محدود بحسب تقييم المصدر، لكنه يهم أي نشر محلي لأدوات agent تعتمد على loopback غير المحمي. لا يُستنتج من التنبيه تنفيذ تعسفي للكود أو اختراق شامل؛ الوصف يقتصر على تسريب معلومات capability index.
- الحالة: موثّق
- المصادر: [VulnCheck: uvwt agentdock through 1.2.0 Missing Authentication via /context Endpoint](https://www.vulncheck.com/advisories/uvwt-agentdock-through-1.2.0-missing-authentication-via-context-endpoint) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30؛ [NVD CVE-2026-138443](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138443) — NVD، نُشر 2026-11-29، وُصول 2026-11-30

### CVE-2026-138445 — advisory (CRITICAL)
- الحقائق المؤكدة: نشر VulnCheck التنبيه في 2026-11-29، وسجّل NVD نفس CVE في 2026-11-29T23:17:01.870 مع حالة `Received`. التأثير المذكور: `umami <= 3.5.0` يسمح لحاملي share token أو المستخدمين المصادق عليهم بحقن SQL عبر حقل `prefix` في مرشحات Reports API؛ توصل الطلبات إلى `/api/reports/` وتُدمج غير مقتبسة في عبارات Postgres WHERE، مما يسمح بقراءة أو تعديل بيانات خارج الموقع المطلوب وفق وصف التنبيه. الشدة: CVSS v4.0 بقيمة 9.4 وCVSS v3.1 بقيمة 9.9، وCWE-89. يشير المصدر إلى patch commit، لكن تاريخ availability لإصدار مُصلَح لم يُتحقق منه ضمن النافذة.
- التحليل: الخطورة مرتفعة في أي نشر يستخدم Umami مع واجهة Reports متاحة لمستخدمين موثوقين جزئيًا. التوصية مشروطة بالاستخدام الفعلي؛ لا يُفترض أن هذا النظام منشور في البيئة الحالية.
- الحالة: موثّق
- المصادر: [VulnCheck: Umami through 3.5.0 SQL Injection via Reports API Filter Prefix](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30؛ [NVD CVE-2026-138445](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138445) — NVD، نُشر 2026-11-29، وُصول 2026-11-30

### فحص خلاصات الأمن — لا تنبيهات أساسية جديدة داخل النافذة
- الحقائق المؤكدة: أحدث تنبيه مرئي في GitHub Advisory Database عند الفحص كان بتاريخ 2026-11-25، وأحدث مشاركة في صفحة Node.js Vulnerability blog كانت 2026-11-11، ولم تُظهر خلاصة CISA KEV أي `dateAdded` بتاريخ 2026-11-29 أو 2026-11-30. في المقابل، أظهر استعلام NVD 1689 سجلًا منشورًا داخل النافذة، ومنها التنبيهان المفصلان أعلاه.
- التحليل: لا تُعدّ سجلات NVD وحدها developments جديدة إذا كان أصلها التنبيهي أقدم؛ التنبيهان المحققان فقط هما اللذان يملكان تاريخ نشر 2026-11-29 في VulnCheck وNVD معًا. تُستبعد بقية السجلات من التوصيات لهذا اليوم لأنها لم تُفحص فحصًا تفصيليًا حالة بحالة.
- الحالة: موثّق
- المصادر: [GitHub Advisory Database API](https://api.github.com/advisories?per_page=20&sort=published&direction=desc) — GitHub، نُشر n/a (API حيّ؛ أحدث عنصر 2026-11-25)، وُصول 2026-11-30؛ [Node.js Vulnerability Blog](https://nodejs.org/en/blog/vulnerability/) — Node.js Project، نُشر n/a (صفحة فهرس؛ أحدث مشاركة 2026-11-11)، وُصول 2026-11-30؛ [CISA Known Exploited Vulnerabilities JSON](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) — CISA، نُشر n/a (خلاصة حيّة؛ بلا `dateAdded` داخل النافذة)، وُصول 2026-11-30؛ [NVD query for the 24-hour window](https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=2026-11-29T14:32:00.000&pubEndDate=2026-11-30T14:32:00.000&resultsPerPage=5) — NVD، نُشر n/a (استعلام حيّ؛ 1689 نتيجة)، وُصول 2026-11-30

### فحص مصادر الموردين — لا عناصر داخل النافذة
- الحقائق المؤكدة: أحدث عنصر مرئي في GitHub Changelog كان 2026-11-25، وفي VS Code Updates كان الإصدار 1.148 بتاريخ 2026-11-25، وفي OpenAI News كان 2026-11-24، وفي OpenAI Product release notes كان 2026-11-17، وفي Anthropic Announcements كان 2026-11-20، وفي Gemini API changelog كان 2026-11-19. لم يظهر عنصر مؤرخ 2026-11-29 أو 2026-11-30 في هذه الصفحات عند الفحص، ولم يُعثر على عنصر مؤرخ داخل النافذة في صفحة Hugging Face Blog.
- التحليل: تُستبعد هذه العناصر من "أحدث أخبار التقنية" لأن تاريخها يسبق بداية النافذة؛ مجرد اكتشافها أثناء الفحص لا يجعلها جديدة.
- الحالة: موثّق
- المصادر: [GitHub Changelog](https://github.blog/changelog/) — GitHub، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-25)، وُصول 2026-11-30؛ [Visual Studio Code Updates](https://code.visualstudio.com/updates) — Microsoft، نُشر n/a (صفحة فهرس؛ 1.148 في 2026-11-25)، وُصول 2026-11-30؛ [OpenAI News](https://openai.com/news/) — OpenAI، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-24)، وُصول 2026-11-30؛ [OpenAI Product release notes](https://openai.com/products/release-notes/) — OpenAI، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-17)، وُصول 2026-11-30؛ [Anthropic Announcements](https://www.anthropic.com/news/announcements) — Anthropic، نُشر n/a (صفحة فهرس؛ أحدث مقالة 2026-11-20)، وُصول 2026-11-30؛ [Gemini API Release notes](https://ai.google.dev/gemini-api/docs/changelog) — Google، نُشر n/a (صفحة إصدارات؛ أحدث تحديث 2026-11-19)، وُصول 2026-11-30؛ [Hugging Face Blog](https://huggingface.co/blog) — Hugging Face، نُشر n/a (صفحة فهرس؛ لا عنصر مؤرخ داخل النافذة)، وُصول 2026-11-30

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)
لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### OpenCode v2.4.3 — stable
- الحقائق المؤكدة: يضيف الإصدار دعم حقل `name` في ملفات agent Markdown ضمن `.opencode/agents/**/*.md` و`~/.config/opencode/agents/**/*.md` لتعيين معرّف agent؛ ويضيف مطالبات موافقة لكل إصدار عند تحميل skill من خادم MCP؛ ويضيف `agent()` و`llm()` مع JSON Schema اختياري في Code Mode خلف `codemode_agents`، ومعالج Windows أصلي خلف `machines`؛ ويتيح `context.tool.call(name, input)` للأدوات استدعاء أدوات مسجلة أخرى مع الحفاظ على تحقق الإدخال وhooks وفحوصات الصلاحيات. تشمل الإصلاحات: `read` يعيد أسطرًا كاملة، و`grep` يقطع الأسطر الطويلة ويقيد الناتج بـ 50 KB، و`edit` يستبدل كل التطابقات في تمريرة واحدة، وإصلاحات OAuth وconnection pooling وACP وCLI. المنصات/المكونات: Desktop وTerminal وSDK وExtensions؛ الترخيص MIT؛ حالة المستودع: آخر push في 2026-11-30T13:49:08Z.
- التحليل: التغيير الأهم هنا هو توسيع طبقة التأليف بدل إضافة نموذج جديد؛ agents القائمة على Markdown أصبحت قابلة للتسمية الصريحة، واستدعاء الأدوات داخل Code Mode يمر الآن عبر مسار صلاحيات موحّد. هذا يقلل الاحتمال العملي لتجاوز hooks عند تركيب أدوات متعددة، لكن flags ما زالت تجعل جزءًا من القدرات غير افتراضي.
- الحالة: موثّق
- المصادر: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30؛ [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30؛ [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات مستودع حيّة)، وُصول 2026-11-30

## 5. تحديثات الأطر واللغات (Framework and Language Updates)
لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)
لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

### anomalyco/opencode — active (MIT)
- الحقائق المؤكدة: يعرّف GitHub المستودع بأنه "The open source coding agent"، ويظهر ترخيص `MIT` في بيانات المستودع. تاريخ الإنشاء 2025-04-30T20:08:00Z، وآخر push مسجّل 2026-11-30T13:49:08Z، وآخر تحديث بيانات 2026-11-30T14:33:31Z، وأحدث إصدار مرقّم `v2.4.3` نُشر 2026-11-29T19:38:33Z. حالة الصيانة المُستنتجة من التواريخ: نشطة داخل النافذة. القيود المعروفة: بعض القدرات خلف `codemode_agents` و`machines` و`experimental["session-find"]`؛ ولا يوجد تنبيه أمني خاص بـ OpenCode ضمن النافذة في المصادر التي فُحصت.
- التحليل: الترخيص MIT يقلل قيود التبني، وتواتر الإصدار والpush الأخير يشيران إلى صيانة مستمرة. في المقابل، الاعتماد على ميزات خلف flags يتطلب تثبيت القيم صراحةً واختبارها قبل تعميمها.
- الحالة: موثّق
- المصادر: [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات مستودع حيّة)، وُصول 2026-11-30؛ [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30

## 8. التحليل التقني (Technical Analysis)
- الحقائق المستندة إلى المصادر: OpenCode v2.4.3 هو إصدار OpenCode الوحيد ذو الصلة المباشرة بالنطاق الذي نُشر داخل النافذة من مصادر رسمية قابلة للقراءة. تنبيها `CVE-2026-138443` و`CVE-2026-138445` نُشرا داخل النافذة بواسطة VulnCheck وسُجّلا في NVD. لم تُظهر الخلاصات الرسمية الأخرى مواد مؤرخة داخل النافذة، وواجهتان رسميتان تعذّر فتحهما.
- التحليل: أثر OpenCode ليس في نموذج جديد بل في طبقة التحكم: automations تصبح كائنات قابلة للعرض والإيقاف من Desktop، وMCP skills تحصل موافقة مرتبطة بالإصدار، واستدعاء الأدوات داخل Code Mode يمر عبر مسار يحفظ hooks والصلاحيات. هذا يفيد سيناريوهات الوكلاء متعددة الخطوات، لكنه يزيد أهمية مراجعة الإعدادات عند الترقية لأن خط OpenMono الافتراضي وسلوك التشغيل في الخلفية تغيّرا.
- التحليل الأمني: تنبيه agentdock يخص تسريب capability index عبر loopback/tunnels، بينما تنبيه Umami يخص حقن SQL في Reports API. لا علاقة سببية بينهما وبين OpenCode، ولا يُوسّع التأثير إلى أنظمة أخرى إلا إذا ثبت استخدام هاتين الأداتين فعليًا.
- `غير موثّق`: لم تُقرأ صفحتا `Claude Code CHANGELOG` و`Cursor changelog` بسبب أخطاء في الوصول، ولم يُجرِ websearch بسبب HTTP 403، لذلك لا يُذكر أي إصدار أو ميزة لهما داخل النافذة.

## 9. التوصيات (Recommendations)

### OpenCode v2.4.3
- التقييم: HIGH PRIORITY
- السبب: الإصدار داخل النافذة، وغير prerelease، ويرتبط مباشرة بأداة مستخدمة في البيئة، ويضيف إدارة automations وموافقات MCP وإصلاحات موثوقية تؤثر على سير عمل الوكلاء والـ skills.
- الدليل: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)؛ [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3)؛ [GitHub API release tag](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3)
- المخاطر / القيود: `codemode_agents` و`machines` و`experimental["session-find"]` مشروطة؛ تغيّر خط OpenMono الافتراضي وإعداد **Keep running in the background** قد يغيّر السلوك المتوقع؛ لا يوجد تنبيه أمني خاص بـ OpenCode ضمن النافذة لكن واجهات MCP والـ skills تتطلب مراجعة بعد الترقية.
- الخطوة التالية: تجربة الترقية في مشروع عزل، ثم التحقق من بقاء flags متوقفة، واختبار مطالبة موافقة skill من MCP، ومراجعة إعداد التشغيل في الخلفية قبل التعميم.

### CVE-2026-138445 — Umami
- التقييم: MEDIUM PRIORITY
- السبب: التقييم درجة حرجة (CVSS 9.4) ووصف التنبيه واضح، لكن الارتباط بالبيئة الحالية غير مؤكد؛ لذلك التوصية مشروطة بالاستخدام الفعلي.
- الدليل: [VulnCheck advisory](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix)؛ [NVD CVE-2026-138445](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138445)
- المخاطر / القيود: حالة NVD ما زالت `Received`؛ التنبيه يشير إلى patch commit لكن إصدارًا مُصلَحًا منشورًا لم يُتحقق منه ضمن النافذة؛ لا يُفترض تأثير خارج ما ورد في التنبيه.
- الخطوة التالية: التحقق مما إذا كان Umami مستخدمًا؛ إن كان كذلك، مراجعة patch commit المذكور وتقييم نشر نسخة مُصلَحة أو تقييد الوصول إلى `/api/reports/` حتى اكتمال الترقية.

### CVE-2026-138443 — agentdock
- التقييم: LOW PRIORITY
- السبب: الشدة منخفضة (CVSS 2.3) والتأثير المذكور محدود بقراءة capability index، لكنه يهم نمط نشر loopback بدون token في أدوات الوكلاء.
- الدليل: [VulnCheck advisory](https://www.vulncheck.com/advisories/uvwt-agentdock-through-1.2.0-missing-authentication-via-context-endpoint)؛ [NVD CVE-2026-138443](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138443)
- المخاطر / القيود: لا يذكر التنبيه إصدارًا مُصلَحًا؛ تعتمد القابلية للاستغلال على إعدادات Host/Origin والتعرض عبر tunnels وفق وصف المصدر فقط.
- الخطوة التالية: متابعة دون استعجال؛ في حال استخدام agentdock، تدقيق تحقق Host/Origin على `GET /context` وتجنب كشفه عبر tunnels.

### فجوة تحقق: Claude Code وCursor
- التقييم: LOW PRIORITY
- السبب: كلاهما داخل نطاق أدوات المطورين، لكن غياب مصدر رسمي مقروء داخل النافذة يمنع أي حكم؛ لا يوجد دليل كافٍ لرفع الأولوية.
- الدليل: فحوص مباشرة لصفحتي `Claude Code CHANGELOG` و`Cursor changelog` ضمن هذه الجولة؛ لم تُدرج عناوينهما في قائمة المصادر لأن الوصول لم يكتمل.
- المخاطر / القيود: `غير موثّق`؛ لا يُستنتج من الفشل وجود تحديث أو غيابه.
- الخطوة التالية: متابعة وإعادة المحاولة لاحقًا من صفحات رسمية بديلة أو API عند توفر الوصول.

## 10. المصادر (Sources)
- [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30
- [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30
- [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub API، نُشر 2026-11-29، وُصول 2026-11-30
- [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات مستودع حيّة)، وُصول 2026-11-30
- [VulnCheck: uvwt agentdock through 1.2.0 Missing Authentication via /context Endpoint](https://www.vulncheck.com/advisories/uvwt-agentdock-through-1.2.0-missing-authentication-via-context-endpoint) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30
- [NVD CVE-2026-138443](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138443) — NVD، نُشر 2026-11-29، وُصول 2026-11-30
- [VulnCheck: Umami through 3.5.0 SQL Injection via Reports API Filter Prefix](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30
- [NVD CVE-2026-138445](https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-138445) — NVD، نُشر 2026-11-29، وُصول 2026-11-30
- [GitHub Advisory Database API](https://api.github.com/advisories?per_page=20&sort=published&direction=desc) — GitHub، نُشر n/a (API حيّ؛ أحدث عنصر 2026-11-25)، وُصول 2026-11-30
- [Node.js Vulnerability Blog](https://nodejs.org/en/blog/vulnerability/) — Node.js Project، نُشر n/a (صفحة فهرس؛ أحدث مشاركة 2026-11-11)، وُصول 2026-11-30
- [CISA Known Exploited Vulnerabilities JSON](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) — CISA، نُشر n/a (خلاصة حيّة؛ بلا `dateAdded` داخل النافذة)، وُصول 2026-11-30
- [NVD query for the 24-hour window](https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=2026-11-29T14:32:00.000&pubEndDate=2026-11-30T14:32:00.000&resultsPerPage=5) — NVD، نُشر n/a (استعلام حيّ؛ 1689 نتيجة)، وُصول 2026-11-30
- [GitHub Changelog](https://github.blog/changelog/) — GitHub، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-25)، وُصول 2026-11-30
- [Visual Studio Code Updates](https://code.visualstudio.com/updates) — Microsoft، نُشر n/a (صفحة فهرس؛ 1.148 في 2026-11-25)، وُصول 2026-11-30
- [OpenAI News](https://openai.com/news/) — OpenAI، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-24)، وُصول 2026-11-30
- [OpenAI Product release notes](https://openai.com/products/release-notes/) — OpenAI، نُشر n/a (صفحة فهرس؛ أحدث عنصر 2026-11-17)، وُصول 2026-11-30
- [Anthropic Announcements](https://www.anthropic.com/news/announcements) — Anthropic، نُشر n/a (صفحة فهرس؛ أحدث مقالة 2026-11-20)، وُصول 2026-11-30
- [Gemini API Release notes](https://ai.google.dev/gemini-api/docs/changelog) — Google، نُشر n/a (صفحة إصدارات؛ أحدث تحديث 2026-11-19)، وُصول 2026-11-30
- [Hugging Face Blog](https://huggingface.co/blog) — Hugging Face، نُشر n/a (صفحة فهرس؛ لا عنصر مؤرخ داخل النافذة)، وُصول 2026-11-30
