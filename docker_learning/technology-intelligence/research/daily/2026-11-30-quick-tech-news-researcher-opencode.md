# تقرير الاستخبارات التقنية — Daily Radar

> النافذة الزمنية: 2026-11-29 18:12 → 2026-11-30 18:12 (UTC+03:00) / 2026-11-29 15:12 → 2026-11-30 15:12 (UTC)
> النمط: A — Daily Radar | التاريخ: 2026-11-30
> العمق: Quick | النطاق: OpenCode فقط | إلغاء التكرار: `research/daily/2026-11-30-daily-radar.md`

## 1. الملخص التنفيذي (Executive Summary)
- أهم اكتشاف: الإصدار `v2.4.3` من OpenCode متاح كإصدار `stable`؛ نُشر في `2026-11-29T19:38:33Z` (22:38 UTC+03:00)، أي داخل النافذة الزمنية. بيانات GitHub API تُظهر `draft: false` و`prerelease: false` و`immutable: true`.
- إلغاء التكرار: العنصر نفسه موثّق بالفعل في `2026-11-30-daily-radar.md`؛ لا يُعدّ اكتشافًا جديدًا، بل توثيقًا مستقلًا بنافذة أحدث. لم يظهر إصدار OpenCode أحدث في قائمة GitHub Releases المنشورة ولا في فهرس changelog عند الفحص.
- فروق التواريخ: صفحة changelog تذكر `2026-11-29` فقط، بينما RSS الخاص بها يعطي `Sun, 29 Nov 2026 12:00:00 GMT` (خارج النافذة)، في حين أن تاريخ إتاحة GitHub Release داخل النافذة. لذلك يُعتمد تاريخ GitHub للإتاحة، ويُسجّل تاريخ الإعلان منفصلًا.
- فجوات التحقق `غير موثّق`: المسودات غير المنشورة لا تظهر في GitHub API غير المصادق عليه؛ لم يُختبر سلوك الإصدار محليًا؛ ولم تُفحص سجلات التنبيهات الأمنية في هذه الجولة المركّزة. لا يُستنتج من ذلك وجود تحديث أو غيابه خارج المصادر المفتوحة.

## 2. أحدث أخبار التقنية (Latest Technology News)

### OpenCode v2.4.3 — stable
- الحقائق المؤكدة: نُشر الإصدار `v2.4.3` في `2026-11-29T19:38:33Z`، وبيانات GitHub API تؤكد `draft: false` و`prerelease: false` و`immutable: true` و`asset_count: 27`. تتضمن الأصول المرفقة installers لـ Desktop على Windows وmacOS وLinux، وأرشفة CLI لـ darwin وlinux وwindows، وملف `SHA256SUMS`. صفحة changelog الرسمية تربط التغييرات بالإصدار وتذكر التاريخ `2026-11-29`؛ RSS يعطي تاريخ `12:00 GMT` للعنصر نفسه. المستودع `anomalyco/opencode` يحمل ترخيص `MIT`، وآخر push مسجّل في `2026-11-30T14:58:03Z` وآخر تحديث بيانات في `2026-11-30T15:10:19Z` عند الفحص.
- سجل الدليل (ledger مضغوط):
  - المصدر الأصلي: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco؛ و[Automations in Desktop — v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai.
  - Publisher / maintainer: GitHub / `anomalyco` و`opencode.ai` (المصدر الرسمي للمشروع).
  - تاريخ النشر: changelog `2026-11-29`، RSS `2026-11-29 12:00 GMT`؛ تاريخ الإتاحة: `2026-11-29T19:38:33Z`؛ تاريخ الوصول: `2026-11-30`.
  - الحالة: `stable` (`draft: false`, `prerelease: false`, `immutable: true`).
  - التوافق والمنصات: أصول Desktop وCLI لـ Windows وmacOS وLinux؛ ملاحظات الإصدار تشير إلى مكوّنات Desktop وTerminal/TUI وSDK وExtensions. لم يُتحقق من سلوك التثبيت داخل هذه البيئة.
  - الترخيص/التكلفة: `MIT` وفق بيانات المستودع؛ لا تذكر المصادر المفتوحة تغيّرًا في الترخيص ضمن الإصدار.
  - إشارة الصيانة: أحدث إصدار منشور `v2.4.3`، وآخر push في `2026-11-30T14:58:03Z`.
  - القيود المعروفة: `agent()` / `llm()` خلف `codemode_agents`، وworker الخاص بـ Windows خلف `machines`، و`Find in session` خلف `experimental["session-find"]`؛ لم يُختبر أي منها محليًا.
- التحليل: الأثر الأساسي في طبقة التحكم لا في نموذج جديد: إدارة automations تصبح مرئية من Desktop، وموافقة MCP ترتبط بإصدار الـ skill، ويمرّ استدعاء الأدوات عبر مسار يحفظ validation وhooks وpermission checks. هذا يهم سيناريوهات الوكلاء متعددة الخطوات، لكنه يزيد أهمية مراجعة الإعدادات بعد الترقية.
- الحالة: موثّق
- المصادر: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30؛ [Automations in Desktop — v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30؛ [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub API، نُشر 2026-11-29، وُصول 2026-11-30

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)
خارج نطاق هذه الجولة المركّزة على OpenCode؛ لم يُجمع دليل في هذا القسم، لذلك لا يُذكر أي تطور.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### OpenCode v2.4.3 — تغييرات موجهة للمطورين
- الحقائق المؤكدة: يضيف الإصدار عرض **Automations** في Desktop لعرض الجدولة أو event trigger والمجلد والمنشئ والجلسة المستهدفة، مع pause/resume/delete؛ و11 ثيمًا جديدًا مع معايرة 35 ثيمًا غير افتراضي لتوافق WCAG 2.2؛ وOpenMono مع أيقونات Nerd Font كخط افتراضي للكود والطرفية المدمجة مع بقاء إعدادات الخط المخصصة كما هي؛ ودعم حقل `name` في frontmatter لملفات agent Markdown؛ ومطالبات موافقة لكل إصدار عند تحميل skill من خادم MCP؛ و`agent()` / `llm()` مع JSON Schema اختياري خلف `codemode_agents`، وworker أصلي لـ Windows خلف `machines`؛ و`context.tool.call(name, input)` مع الحفاظ على input validation وhooks وpermission checks. من الإصلاحات: `read` يعيد أسطرًا كاملة، و`grep` يعالج الأسطر الطويلة ويقيد الناتج بـ 50 KB، و`edit` يستبدل كل التطابقات في تمريرة واحدة، وتأكيد روابط `opencode://open-project` و`opencode://new-session` قبل فتح مجلد.
- التحليل: التغيير يوسّع طبقة التأليف والتحكم بدل إضافة قدرة نموذجية جديدة. تسمية agents صراحةً وربط موافقة MCP بالإصدار يقللان احتمال تحميل skill مختلف بصمت، بينما يبقى جزء من القدرات مشروطًا ب flags، لذلك لا تُعدّ افتراضية.
- الحالة: موثّق
- المصادر: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30؛ [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30

## 5. تحديثات الأطر واللغات (Framework and Language Updates)
خارج نطاق هذه الجولة المركّزة على OpenCode؛ لم يُجمع دليل في هذا القسم، لذلك لا يُذكر أي تطور.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)
خارج نطاق هذه الجولة المركّزة على OpenCode؛ لم يُجمع دليل في هذا القسم، لذلك لا يُذكر أي تطور.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

### anomalyco/opencode — active (MIT)
- الحقائق المؤكدة: يعرّف GitHub المستودع بأنه "The open source coding agent."، والترخيص `MIT`. تاريخ الإنشاء `2025-04-30T20:08:00Z`، وآخر push `2026-11-30T14:58:03Z`، وآخر تحديث بيانات `2026-11-30T15:10:19Z`، وأحدث إصدار منشور `v2.4.3` بتاريخ `2026-11-29T19:38:33Z`. الأصول المنشورة تغطي Desktop وCLI لعدة منصات. القيود: ميزات خلف flags وexperiments، وعدم إجراء اختبار تثبيت محلي في هذه الجولة.
- التحليل: التواريخ تشير إلى صيانة نشطة داخل النافذة، والترخيص MIT يقلل قيود التبني من ناحية الترخيص. في المقابل، الاعتماد على ميزات مشروطة يتطلب تمكينها صراحةً واختبارها قبل تعميمها.
- الحالة: موثّق
- المصادر: [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات مستودع حيّة)، وُصول 2026-11-30؛ [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30

## 8. التحليل التقني (Technical Analysis)
- الحقائق المستندة إلى المصادر: `v2.4.3` هو أحدث إursor منشور يظهر في GitHub API عند الفحص، وتاريخ إتاحته داخل النافذة. RSS لصفحة changelog يعطي وقت `12:00 GMT` خارج النافذة، بينما تاريخ صفحة changelog هو `2026-11-29` دون وقت. العنصر مكرر من Daily Radar الموجود مسبقًا، وليس تطورًا إضافيًا. بيانات المستودع تُظهر pushًا وتحديث بيانات داخل اليوم نفسه.
- التحليل: القيمة العملية للإصدار تكمن في جعل automations كائنات قابلة للفحص والتحكم من Desktop، وربط موافقة MCP بالإصدار، وتوحيد مسار استدعاء الأدوات عبر `context.tool.call`. هذا مفيد للوكلاء متعدد الخطوات، لكن تغيير الخط الافتراضي وسلوك التشغيل في الخلفية قد يغيّر السلوك المتوقع، وبعض القدرات ليست افتراضية.
- `غير موثّق`: المسودات أو prereleases غير المنشورة لا تُرى عبر GitHub API غير المصادق عليه؛ لم يُجرَّ تثبيت أو تشغيل فعلي للإصدار في هذه البيئة؛ لم تُفحص قواعد بيانات التنبيهات الأمنية، لذلك لا يُقال إنه "لا يوجد تنبيه خاص بـ OpenCode"؛ لا يُعتمد أي أثر خارج ما ذكرته ملاحظات الإصدار الرسمية.

## 9. التوصيات (Recommendations)

### OpenCode v2.4.3
- التقييم: HIGH PRIORITY
- السبب: إصدار `stable` داخل النافذة، ويرتبط مباشرة بأداة مستخدمة في البيئة، ويضيف إدارة automations وموافقات MCP وإصلاحات موثوقية تؤثر على سير عمل الوكلاء والـ skills. العنصر مكرر من التقرير اليومي السابق، لذا التوصية هي متابعة منظمة لا استعجال.
- الدليل: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)؛ [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3)؛ [GitHub API release tag](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3)؛ [GitHub API releases list](https://api.github.com/repos/anomalyco/opencode/releases?per_page=5)
- المخاطر / القيود: `codemode_agents` و`machines` و`experimental["session-find"]` مشروطة؛ تغيّر OpenMono الافتراضي وإعداد **Keep running in the background** قد يغيّر السلوك؛ لم يُختبر الإصدار محليًا؛ فجوات التحقق المذكورة في القسم 8 `غير موثّق`.
- الخطوة التالية: تجربة الترقية في مشروع عزل فقط، ثم التحقق من بقاء flags متوقفة، واختبار مطالبة موافقة skill من MCP، ومراجعة إعداد التشغيل في الخلفية قبل أي تعميم. لا تثبيت ولا adoption ضمن هذه الجولة.

### فجوات التحقق
- التقييم: LOW PRIORITY
- السبب: غياب الرؤية للمسودات وعدم اختبار السلوك محليًا وعدم فحص التنبيهات لا يمنع استخدام الحقائق الموثّقة، لكنه يمنع أحكامًا أوسع.
- الدليل: [GitHub API releases list](https://api.github.com/repos/anomalyco/opencode/releases?per_page=5)؛ [OpenCode changelog RSS](https://opencode.ai/changelog.xml)
- المخاطر / القيود: `غير موثّق`؛ لا يُستنتج من فجوة الفحص وجود تحديث أو غيابه.
- الخطوة التالية: متابعة مصادر رسمية إضافية عند الحاجة، دون تعديل automations أو المشاريع الحالية.

## 10. المصادر (Sources)
- [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30
- [Automations in Desktop — v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30
- [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub API، نُشر 2026-11-29، وُصول 2026-11-30
- [GitHub API releases list](https://api.github.com/repos/anomalyco/opencode/releases?per_page=5) — GitHub API، نُشر n/a (قائمة منشورات حيّة؛ أحدث عنصر `v2.4.3`)، وُصول 2026-11-30
- [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات مستودع حيّة)، وُصول 2026-11-30
- [OpenCode Changelog](https://opencode.ai/changelog/) — opencode.ai، نُشر n/a (صفحة فهرس؛ أحدث عنصر `v2.4.3` بتاريخ 2026-11-29)، وُصول 2026-11-30
- [OpenCode changelog RSS](https://opencode.ai/changelog.xml) — opencode.ai، نُشر 2026-11-29 12:00 GMT لأحدث عنصر، وُصول 2026-11-30
