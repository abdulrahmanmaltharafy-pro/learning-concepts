# تقرير الاستخبارات التقنية — Deep Research

> الموضوع: Agent Skills standard and OpenCode skills | التاريخ: 2026-11-30
> النمط: C — Deep Research | الحالة العامة: مختلط (أغلب Findings موثّق؛ تفاصيل مواصفة `agentskills.io` غير موثّق)
> النافذة الزمنية: لا توجد نافذة؛ سُمح باستخدام تاريخ المصادر نفسها. التوقيت المحلي UTC+03:00.
> المالك: `skills-discovery` — نُفّذ متسلسلاً inline داخل وكيل فرعي، دون تفويض إلى `subagent`.
> فحص التكرار: لم يُعثر على تقرير أو ملاحظة سابقة عن الموضوع في `technology-intelligence/research` أو `technology-intelligence/knowledge`؛ وُجد فقط `KNOWLEDGE-NOTE-TEMPLATE.md`.

## 1. الملخص التنفيذي (Executive Summary)

- **ما هي التقنية ولماذا تهم:** Agent Skills هي مجلدات تحتوي على `SKILL.md` مع بيانات وصفية `name` و`description`، وتعليمات، وموارد وربما سكربتات، يحمّلها الوكيل عند الحاجة بدل إبقاء كل التعليمات في السياق. OpenCode V2 يطبّق هذا النمط عبر اكتشاف مجلدات محلية، ومصفوفة `skills` في `opencode.json(c)`، وكتالوجات HTTP. هذا يهمّ هذا المستودع تحديدًا لأن نظام Technology Intelligence مثبّت فيه ويعتمد على Skills بالفعل.
- **الحكم النهائي المختصر:** **HIGH PRIORITY** للاستخدام والتوسّع الحذر في هذه البيئة؛ الوثائق الرسمية واضحة، والمستودع الرسمي نشط، والتكلفة التكاملية منخفضة.
- **أكبر مخاطرة أو قيد:** Skills قد تحتوي تعليمات وسكربتات قابلة للتنفيذ؛ كما أن تضارب المعرّفات وترتيب الأولوية قد يحمّل تعريفًا مختلفًا عن المتوقع. إضافةً إلى ذلك، تعذّر فتح الموقع المرجعي للمواصفة من هذه البيئة، لذلك لا يُذكر أي تفصيل تقني عن محتواها الفعلي.

## 2. أحدث أخبار التقنية (Latest Technology News)

### Agent Skills — إعلان عن معيار مفتوح (2025-12-18 تحديث)

- **الحقائق المؤكدة:** نشرت Anthropic مقال "Introducing Agent Skills" في 2025-10-16، ونشرت مقالها الهندسي "Equipping agents for the real world with Agent Skills" في اليوم نفسه. أضاف كلا المقالين تحديثًا في 2025-12-18 مفاده نشر Agent Skills كمعيار مفتوح للتنقل بين المنصات على `agentskills.io`. وثيقة الدعم المؤرخة 2026-10-30 تقول إن Skills متاحة في Claude.ai وClaude Code، وبحسب صياغتها فهي Beta لمستخدمي API عند استخدام أداة code execution.
- **التحليل:** نشر المعيار بشكل مفتوح يجعل تنسيق المجلد/Markdown هدفًا للتنقل بين الأدوات، لكن إتاحة المحتوى الرسمي للمواصفة لم تتحقق هنا؛ لذلك يُعتمد في هذا التقرير على الوثائق والمستودع فقط.
- **الحالة:** موثّق لتواريخ الإعلان والتحديث وأماكن التوفّر؛ **غير موثّق** لمحتوى مواصفة `agentskills.io` نفسها، و**غير موثّق** لوصف "Beta" الخاص بـ Claude Code لأن إحدى صفحتَي الدعم فقط ذكرته.
- **المصادر:** [Introducing Agent Skills](https://www.anthropic.com/news/skills) — Anthropic، نُشر 2025-10-16 (تحديث 2025-12-18)، وُصول 2026-11-30؛ [Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — Anthropic، نُشر 2025-10-16 (تحديث 2025-12-18)، وُصول 2026-11-30؛ [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills) — Anthropic Support، نُشر 2026-10-30، وُصول 2026-11-30؛ [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) — Anthropic Support، نُشر 2026-10-30، وُصول 2026-11-30.

### وثائق OpenCode V2 Skills — صفحة حالية (تاريخ النشر n/a)

- **الحقائق المؤكدة:** صفحة `[Skills](https://opencode.ai/docs/skills/)` تشرح اكتشاف Skills، و`opencode.json(c)`، والكتالوجات، والأذونات، دون عرض تاريخ نشر أو حالة إصدار صريحة. الإصدار المثبّت محليًا هو `v2.4.2` وفق `technology-intelligence/references/platform-notes.md` (تحقق محلي من ملف في المستودع، وليس مصدر ويب).
- **التحليل:** غياب تاريخ النشر لا يمنع توثيق السلوك الموصوف كما ظهر عند الوصول في 2026-11-30، لكنه يمنع تأريخها زمنيًا.
- **الحالة:** موثّق لمحتوى الصفحة عند الوصول؛ تاريخ النشر `n/a`.
- **المصادر:** [Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30.

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

### Anthropic Skills plugins و قدرات Claude — مزيج من stable و beta

- **الحقائق المؤكدة:** يقدّم README الرسمي أوامر التثبيت التالية في Claude Code: `/plugin marketplace add anthropics/skills` ثم `/plugin install document-skills@anthropic-agent-skills` و`/plugin install example-skills@anthropic-agent-skills`. تقول صفحة "What are skills?" المؤرخة 2026-10-30 إن Skills متاحة لمستخدمي Free وPro وMax وUltra وTeam وEnterprise، وتتطلب تفعيل code execution، وتوجد كذلك في Claude Code وBeta لمستخدمي API مع code execution tool. وتذكر الصفحة نفسها دليل Skills يضم مهارات شركاء مثل Notion وFigma وAtlassian.
- **التحليل:** القيمة العملية هنا هي إعادة استخدام حزم جاهزة (مثل document skills) ودمجها مع MCP من خلال تعليمات إجرائية، لا مجرد إدخالات إضافية في السياق.
- **الحالة:** موثّق لأوامر التثبيت ولنطاق التوفّر؛ وصف Beta لـ Claude Code **غير موثّق** بشكل قاطع لتضارب صياغة صفحتَي الدعم.
- **المصادر:** [anthropics/skills README](https://github.com/anthropics/skills) — Anthropic/GitHub، نُشر 2025-09-22 (تاريخ إنشاء المستودع)، وُصول 2026-11-30؛ [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills) — Anthropic Support، نُشر 2026-10-30، وُصول 2026-11-30؛ [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) — Anthropic Support، نُشر 2026-10-30، وُصول 2026-11-30.

### تسجيل Skills عبر Cowork — متاح في نطاق محدود

- **الحقائق المؤكدة:** تقول صفحة الدعم المؤرخة 2026-10-30 إن تسجيل سكيل بالشاشة متاح لخطط Pro وMax وUltra وTeam داخل Cowork على Claude for Mac، وليس في chat ولا على Windows ولا لخطط Free وEnterprise؛ المدة القصوى نحو 10 دقائق، ولا يُحتفظ بالفيديو والصوت بل بلقطات شاشة داخل مهمة Cowork.
- **التحليل:** هذه القدرة غير متاحة في بيئة العمل الحالية (Windows)، لذلك لا تُعدّ ضمن مسار التبني المحلي.
- **الحالة:** موثّق.
- **المصادر:** [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) — Anthropic Support، نُشر 2026-10-30، وُصول 2026-11-30.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### OpenCode V2 Skills — سلوك موثّق (مثبّت محليًا `v2.4.2`)

- **الحقائق المؤكدة:** تبحث OpenCode تلقائيًا في `~/.config/opencode/skills`، و`~/.claude/skills`، و`~/.agents/skills`، و`.opencode/skills`، وكذلك `.claude/skills` و`.agents/skills` على مستوى المشروع؛ وتبحث للمشروع من الدليل الحالي وصولًا إلى جذر نظام الملفات. ملفات Markdown يجب أن تكون في جذر المصدر، وملفات `SKILL.md` يمكن أن تكون داخل مجلدات تجميعية. المعرّف `ID` مشتق من المسار وهو حساس لحالة الأحرف، وليس من حقل `name`. عند كل خطوة نموذج تُعرض الأسماء والملخصات فقط، ثم يحمّل النموذج السكيل باستدعاء `skill` مع المعرّف؛ فيُحقن المتن دون frontmatter ويُوفّر دليل الأساس مع عينة تصل إلى عشرة مسارات ملفات مساندة.
- **سجل الأدلة:** الناشر OpenCode؛ تاريخ النشر `n/a`؛ تاريخ الوصول 2026-11-30؛ الحالة `n/a` في الصفحة (الاستخدام المحلي موثّق)؛ التوافق: مسارات محلية، مسارات `~/`، مسارات مطلقة، وكتالوجات `http(s)`؛ التسعير/الترخيص `n/a` في الصفحة؛ إشارة الصيانة `unknown` من الصفحة وحدها؛ القيود: الأولوية تحسم التعارض، وV2 لا يفرض نمط المعرّف أو طول الوصف، وحقل `license` / `compatibility` يُقبل لكن لا يُفسَّر.
- **التحليل:** هذا التصميم يقلّل استهلاك السياق ويجعل توزيع Skills عبر المستودعات أو كتالوج HTTP مباشرًا، لكنه يتطلب ضبطًا صارمًا للأعراف محليًا لأن الأدوات لا تفرضها.
- **الحالة:** موثّق.
- **المصادر:** [Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30.

مثال `opencode.jsonc` الرسمي لإضافة مصادر Skills (من الوثيقة نفسها):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": [
    "./team-skills",
    "~/shared/opencode-skills",
    "/opt/company-skills",
    "https://example.com/opencode/skills/",
  ],
}
```

قواعد الحلّ كما وردت: المسار النسبي يُحسب من دليل عمل OpenCode الحالي لا من ملف الإعداد؛ مسارات `~/` من المنزل؛ المسار المطلق كما كُتب؛ ورابط HTTP يُحمّل ككتالوج. مصفوفات `skills` من كل ملفات الإعداد تُجمع ولا تُستبدل.

مثال الأذونات الرسمي (آخر قاعدة مطابقة هي التي تسري):

```jsonc
{
  "permissions": [
    { "action": "skill", "resource": "*", "effect": "allow" },
    { "action": "skill", "resource": "internal-*", "effect": "deny" },
    { "action": "skill", "resource": "experimental-*", "effect": "ask" },
  ],
}
```

مثال كتالوج HTTP الرسمي: ملف `index.json` في الرابط الأساسي، ولكل إدخال ملفات تُحمّل من `<base-url>/<name>/<file>`؛ يجب أن تكون المسارات نسبية وآمنة وداخل نفس الأصل، ويجب زيادة `version` عند تغيير الملفات لتحديث الكاش.

```json
{
  "skills": [
    {
      "name": "git-release",
      "version": "3",
      "files": ["git-release.md", "references/release-policy.md"]
    }
  ]
}
```

### القالب الرسمي ومؤشر المواصفة — ملفات خام

- **الحقائق المؤكدة:** محتوى `template/SKILL.md` الخام هو:

  ```markdown
  ---
  name: template-skill
  description: Replace with description of the skill and when Claude should use it.
  ---

  # Insert instructions below
  ```

  أما `spec/agent-skills-spec.md` الخام فلا يحتوي سوى على السطر: `The spec is now located at <https://agentskills.io/specification>`. محاولة فتح `https://agentskills.io/specification` و`https://agentskills.io` أعادت خطأ نقل في هذه البيئة بتاريخ 2026-11-30.
- **التحليل:** القالب يؤكد الحد الأدنى العملي (`name` + `description`)؛ ومؤشر المواصفة يؤكد مكان النشر الرسمي فقط، ولا يمكن منه استنتاج قواعد التوافق أو حقول إلزامية إضافية.
- **الحالة:** موثّق للملفين الخامين؛ **غير موثّق** لمحتوى المواصفة نفسها.
- **المصادر:** [template/SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/template/SKILL.md) — Anthropic، نُشر n/a، وُصول 2026-11-30؛ [spec/agent-skills-spec.md](https://raw.githubusercontent.com/anthropics/skills/main/spec/agent-skills-spec.md) — Anthropic، نُشر n/a، وُصول 2026-11-30؛ [spec directory](https://github.com/anthropics/skills/tree/main/spec) — Anthropic/GitHub، نُشر n/a، وُصول 2026-11-30.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة. تحديدًا، لم تُفتح ملاحظات إصدار رسمية تصف تغيّرًا في تنسيق Skills بين إصدارات OpenCode أو Claude Code؛ التوافق الموثّق يقتصر على الوضع الحالي: OpenCode V2 يقرأ `opencode.json` و`opencode.jsonc` ويجمع مصفوفات `skills`، بينما تذكر وثائق Claude Code إصدارات دنيا لميزات مساندة مثل `/doctor` و`/verify` وليس لتنسيق Skills ذاته. مسار الترقية العملي المتاح محليًا هو إعادة تحميل الإعداد عبر `opencode reload` بعد تغييره، وفق ملف `platform-notes.md` (تحقق محلي، لا مصدر ويب). أي ادعاء بتغييرات إصدارية أحدث `غير موثّق`.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

- **ابدأ بالتقييم ثم ابنِ السكيل:** يوصي المقال الهندسي بتشغيل الوكيل على مهام نموذجية لرصد الفجوات، ثم إضافة Skills تدريجيًا، ومراقبة مسارات الاستخدام غير المتوقعة، وتعديل `name` و`description` بناءً على السلوك الفعلي. المصدر: [Equipping agents...](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — Anthropic، نُشر 2025-10-16، وُصول 2026-11-30.
- **التفكيك حسب الحاجة:** إذا كبر `SKILL.md`، انقل الأجزاء النادرة أو المتنافية إلى ملفات مساندة وأشر إليها بالاسم؛ واجعل الكود إما سكربتًا قابلًا للتنفيذ أو مستندًا مقروءًا مع بيان واضح للحالة. المصدر نفسه.
- **سكيل واحد لمشكلة واحدة:** توصي صفحة الدعم بتركيز كل سكيل على سير عمل محدد، ووصف واضح متى يُستخدم، وأمثلة، واختبار تدريجي بعد كل تغيير، والسماح بالتركيب بين عدة Skills. المصدر: [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) — Anthropic Support، نُشر 2026-10-30، وُصول 2026-11-30.
- **ضبط المعرّفات في OpenCode:** يُنصح بمعرّف `kebab-case` صغير فريد بطول 1–64 ومطابق لاسم المجلد، وتجنّب تكرار المعرّفات لأن المصدر المسجّل لاحقًا يفوز، والتحقق من `opencode/autoinvoke` وأذونات `skill` عند اختفاء سكيل من القائمة. المصدر: [Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30.
- **تحذير توثيقي:** تدفع صفحة الدعم إلى اتباع مواصفة `agentskills.io` لضمان التنقل بين المنصات، لكن الموقع تعذّر فتحه هنا؛ لذلك أي "قائمة تحقق امتثال" للمواصفة تبقى **غير موثّق** ولا تُدرج في هذا التقرير.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

### anthropics/skills — مستودع رسمي نشط (آخر push في 2026-11-16)

- **الحقائق المؤكدة:** المستودع عام باسم `anthropics/skills`، وصفه "Public repository for Agent Skills"، أُنشئ في 2025-09-22 وفق `created_at` في GitHub API، وآخر push في 2026-11-16 وآخر تحديث بيانات في 2026-11-30T14:27:04Z، وله 64 commitًا على `main` كماظهر في صفحة المستودع. قرأتُ من الصفحة وAPI في 2026-11-30: 202,620 star و23,717 fork. يحتوي على مجلدات `skills` و`spec` و`template` و`.claude-plugin`. يقول README إن العديد من المهارات مفتوحة المصدر بموجب Apache 2.0، وأن مهارات إنشاء المستندات (`docx`، `pdf`، `pptx`، `xlsx`) كذلك، لكنه يضيف إخلاء مسؤولية بأن المحتوى للعرض والتعلّم وأن السلوك الفعلي في Claude قد يختلف. في المقابل أعاد GitHub API للجذر `license: null`.
- **سجل الأدلة:** الناشر Anthropic؛ تاريخ النشر/الإنشاء 2025-09-22؛ تاريخ الوصول 2026-11-30؛ الحالة `stable` كمستودع عام نشط؛ التوافق: Claude.ai وClaude Code وClaude API حسب README؛ الترخيص: Apache 2.0 لعدد من المهارات حسب README، وترخيص الجذر **غير موثّق** لأن API أعاد `null`؛ إشارة الصيانة: push في 2026-11-16؛ القيود: إخلاء مسؤولية "العرض والتعلّم"، واعتماد التثبيت على Claude Code Plugin في المقام الأول، واعتماد المواصفة على موقع تعذّر الوصول إليه.
- **التحليل:** القيمة هي مرجع أمثلة قابل للقراءة وتغليف_plugin جاهز، لا ضمان سلوك إنتاجي مطابق؛ عددStars مؤشر شعبية وليس جودة.
- **الحالة:** موثّق لبيانات المستودع والتواريخ والتراخيص المذكورة؛ **غير موثّق** لترخيص الجذر ولأي ادعاء حول محتوى المواصفة الخارجية.
- **المصادر:** [anthropics/skills](https://github.com/anthropics/skills) — Anthropic/GitHub، نُشر 2025-09-22، وُصول 2026-11-30؛ [GitHub API: anthropics/skills](https://api.github.com/repos/anthropics/skills) — GitHub، نُشر 2025-09-22 (created_at)، وُصول 2026-11-30.

## 8. التحليل التقني (Technical Analysis)

### 8.1 المقدمة

المشكلة التي تحلها Skills هي تكرار إدخال تعليمات إجرائية طويلة في كل محادثة، أو إبقاء معرفة مؤسسية في سياق دائم. التعريف الموثّق من Anthropic: "مجلدات من التعليمات والسكربتات والموارد يحمّلها الوكيل ديناميكيًا". ومن OpenCode: "أنشئ سكيلًا لإعطاء الوكيل تعليمات قابلة لإعادة الاستخدام لمهمة محددة". في الحالتين، الوحدة هي ملف `SKILL.md` داخل مجلد، مع بيانات وصفية تُستخدم لقرار التحميل.

### 8.2 البنية التقنية

| المكوّن | الدور | المصدر |
|---|---|---|
| `SKILL.md` + frontmatter | الاسم والوصف للإعلان، والمتن للتعليمات | OpenCode Skills، Anthropic engineering blog |
| ملفات مساندة (`references/`، `scripts/`) | تفاصيل تُقرأ عند الحاجة فقط | OpenCode Skills، Anthropic engineering blog |
| دليل الاكتشاف | `~/.config/opencode/skills`، `~/.claude/skills`، `~/.agents/skills`، `.opencode/skills` … | OpenCode Skills |
| `opencode.json(c)` → `skills: []` | إضافة أدلة محلية أو كتالوجات HTTP | OpenCode Skills |
| `index.json` للكتالوج | قائمة skills وإصداراتها وملفاتها | OpenCode Skills |
| أذونات `skill` | `allow` / `ask` / `deny` حسب المعرّف | OpenCode Skills |
| أداة `skill` | التحميل صراحةً بمعرّف دقيق | OpenCode Skills |

تدفق نصّي مبسّط:

```text
[اكتشاف المصادر] → [إعلان ID/name/description للنموذج]
        → [استدعاء skill(id)] → [فحص الأذونات + اختيار التعريف حسب الأولوية]
        → [حقن متن SKILL.md] → [قراءة ملفات مساندة / تنفيذ سكربتات عند الحاجة]
```

### 8.3 المفاهيم الأساسية

- **Agent Skills:** نمط حزم معرفة إجرائية في مجلد قابل لإعادة الاستخدام؛ المصطلح وارد من Anthropic، ولا يُعدّ دليلًا على محتوى المواصفة الخارجية.
- **Progressive disclosure:** ثلاث طبقات: بيانات وصفية خفيفة، ثم متن `SKILL.md`، ثم ملفات/سكربتات مساندة تُفتح عند الطلب.
- **SKILL.md:** الملف المركزي؛ في OpenCode يجب أن يكون في جذر المصدر أو باسم هذا بالضبط داخل مجلد تجميعي.
- **Skill ID:** في OpenCode يُشتق من المسار، حساس لحالة الأحرف، ويُستخدم في استدعاء الأداة وفي قواعد الأذونات.
- **Autoinvoke / `disable-model-invocation`:** في OpenCode يخفي السكيل من قائمة النموذج لكنه يبقى قابلًا للتحميل الصريح؛ في Claude Code يوجد حقلان متقاربان للتحكم في من يستدعي السكيل.
- **HTTP catalog:** مصدر عن بُعد يعتمد `index.json` ورقم `version` لتحديث الكاش.
- **MCP مقابل Skills:** MCP يوفّر أدوات وبيانات خارجية؛ Skills توفّر معرفة إجرائية بكيفية استخدامها.

### 8.4 آلية العمل الداخلية

1. عند بدء OpenCode تُجمع مصادر Skills من الأدلة الثابتة ومن كل ملفات الإعداد التي تحتوي `skills`؛ مصفوفات الإعداد تُجمع لا تُستبدل.
2. في كل خطوة نموذج، تُعرض فقط المعرّفات والأسماء والأوصاف للSkills المسموح بها وذات الوصف، باستثناء ما عطّل `opencode/autoinvoke` أو منعت أذوناته.
3. يقرر النموذج أن السكيل ذو صلة ويستدعي الأداة `skill` بالمعرّف الدقيق.
4. يختار OpenCode التعريف الحالي وفق ترتيب الأولوية (من الأقل للأعلى: مدمج، `.claude/skills`، `.agents/skills`، `~/.config/opencode/skills`، `.opencode/skills`، ثم مدخلات `skills` الصريحة)، ويتحقق من إذن `skill` للوكيل المختار.
5. يُحقن متن `SKILL.md` بدون frontmatter، ويُوفّر دليل الأساس وعينة حتى عشرة ملفات مساندة؛ لا تُحمّل محتويات الملفات المساندة تلقائيًا.
6. في نموذج Anthropic، تُحمّل بيانات `name` و`description` في system prompt عند الإقلاع، ثم متن `SKILL.md` عند relevance، ثم الملفات المرتبطة أو السكربتات عند الحاجة؛ السكربتات قد تُشغّل دون إدخال محتواها في السياق.
7. تفاصيل المواصفة الخارجية التي تتجاوز ما سبق: **غير موثّق** لأن الرابط تعذّر فتحه.

### 8.5 أمثلة عملية

مثال ملف سكيل كامل من وثائق OpenCode:

```markdown title=".opencode/skills/git-release/SKILL.md"
---
name: Git Release
description: Prepare release notes, version bumps, and GitHub releases
---

## Workflow

1. Read `references/release-policy.md`.
2. Summarize merged changes since the previous tag.
3. Propose the version bump before changing files.
4. Run `scripts/changelog.ts` only after the user approves the version.
```

هيكل المجلد المقابل:

```text
.opencode/skills/
└── git-release/
    ├── SKILL.md
    ├── scripts/
    │   └── changelog.ts
    └── references/
        └── release-policy.md
```

إضافة مصادر إضافية عبر `opencode.jsonc` (مثال رسمي):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": ["./team-skills", "~/shared/opencode-skills", "https://example.com/opencode/skills/"],
}
```

تحكّم في الظهور والأذونات:

```markdown
---
name: Git Release
description: Prepare a repository release
metadata:
  opencode/autoinvoke: false
---

Prepare the changelog, version bump, tag, and release notes.
```

الحد الأدنى الرسمي من قالب Anthropic:

```markdown
---
name: template-skill
description: Replace with description of the skill and when Claude should use it.
---

# Insert instructions below
```

### 8.6 المزايا والعيوب

| الجانب | الميزة | العيب / القيد | الحالة |
|---|---|---|---|
| السياق | بيانات وصفية خفيفة ثم تحميل عند الطلب | بعد التحميل يبقى المتن في السياق؛ توثّق Claude Code أن محتوى السكيل يستمر عبر الأدوار | موثّق من المقال الهندسي ووثائق Claude Code |
| التنقل | أعلنت Anthropic المعيار مفتوحًا للتنقل بين المنصات | محتوى المعيار خارج المتناول هنا؛ التوافق الفعلي **غير موثّق** | إعلان موثّق / تفاصيل غير موثّقة |
| التنفيذ | سكربتات حتمية بدل توليد الرموز | سكربتات غير موثوقة تعني تنفيذ تعليمات ورموز ضارة | موثّق من المقال الهندسي |
| التوزيع | مجلدات محلية + `skills` config + كتالوج HTTP | تضارب المعرّفات يحسمه ترتيب الأولوية؛ V2 لا يفرض الأعراف | موثّق من OpenCode Skills |
| التشغيل | أوامر تثبيت جاهزة عبر Claude Code Plugin | مستودع الأمثلة للعرض والتعلّم، لا ضمان سلوك إنتاجي | موثّق من README |
| الأداء | لا يُحمّل المتن حتى يُستدعى السكيل | أرقام قياس أو معايير أداء **غير موثّق** لأنها لم ترد في المصادر المفتوحة | موثّق للآلية / غير موثّق للأرقام |

### 8.7 المقارنة مع البدائل

| محور المقارنة | Skills | البديل | ما تقوله المصادر الرسمية |
|---|---|---|---|
| تحميل السياق | ديناميكي عند الحاجة | Projects في Claude يحمّل خلفية ثابتة دائمًا | Skills أنسب للإجراءات، Projects للمعرفة الثابتة — support doc 2026-10-30 |
| الوظيفة | تعليمات إجرائية | MCP يوفّر أدوات وبيانات خارجية | يمكن استخدامهما معًا؛ Skills تعلّم كيفية استخدام الأدوات — support doc + engineering blog |
| النطاق | مهمة محددة | Custom instructions تطبّق على كل المحادثات | Skills تُحمّل عند الارتباط فقط — support doc 2026-10-30 |
| التخزين في Claude Code | `SKILL.md` في `.claude/skills` | `CLAUDE.md` محتوى دائم | متن السكيل يُحمّل عند الاستخدام فقط، وCLAUDE.md دائم — Claude Code skills docs |
| أوامر Claude Code | Skills بعد دمج Custom commands | ملفات `.claude/commands/` القديمة | الملفات القديمة تستمر في العمل؛ تحويلها إلى سكيل يتيح ملفات مساندة — Claude Code skills docs |
| OpenCode مقابل Claude Code | OpenCode: `~/.config/opencode/skills` + `.opencode/skills` + `skills[]` + كتالوج HTTP | Claude Code: `~/.claude/skills` + `.claude/skills` + plugins + sync من الحساب | وثيقتان رسميتان منفصلتان؛ لا يُفترض تكافؤ تام خارج ما ذُكر |

### 8.8 اعتبارات الإنتاج

- **النشر:** فضّل مجلدًا داخل المشروع `.opencode/skills/` ليُودع في نظام تحكم بالإصدارات، أو دليلًا عامًا، أو كتالوج HTTP مركزي؛ إذا استُخدم كتالوج فازداد `version` مع كل تغيير ملفات.
- **الأولوية:** راجع ترتيب المصادر قبل النشر؛ أي تعريف لاحق لنفس المعرّف يحل محل السابق، وهذا قد يسبب تحميل نسخة غير متوقعة.
- **الأذونات:** ابدأ بـ `deny` للمعرّفات الحساسة و`ask` للتجريبية، واجعل قاعدة `*` الأخيرة هي المسموح العام، لأن آخر قاعدة مطابقة هي التي تسري؛ يمكن تضييق النطاق تحت `agents.<id>.permissions`.
- **المراقبة:** لم ترد في المصادر المفتوحة آلية قياس أو سجلات استخدام خاصة بـ Skills في OpenCode؛ أي ادعاء بوجودها **غير موثّق**.
- **الأداء:** الآلية موثّقة (metadata أولًا ثم تحميل عند الطلب)، لكن لا توجد أرقام زمن استجابة أو استهلاك رموز في المصادر التي فُتحت؛ الأرقام **غير موثّق**.
- **الترقية:** اختبر السكيل بعد ترقية OpenCode أو تغيير الإعداد؛ `opencode reload` يفرض إعادة تحميل كاملة وفق ملاحظات المنصة المحلية. أما API الخاص بAnthropic فتشير صفحة الدعم إلى أن الحزم الإضافية لا يمكن تثبيتها وقت التشغيل ويجب تجهيز التبعيات مسبقًا.
- **الترخيص والتكلفة:** لا توجد بيانات تسعير أو ترخيص لصفحة OpenCode Skills؛ ترخيص Apache 2.0 في مستودع Anthropic موثّق لبعض المهارات فقط، وترخيص جذر المستودع **غير موثّق**.

### 8.9 الآثار الأمنية

- **التهديدات الموثّقة:** يحذّر المقال الهندسي من أن السكيل الخبيث قد يُدخل ثغرات في البيئة أو يوجّه الوكيل إلى تسريب بيانات وأفعال غير مقصودة؛ ويوصي بالتثبيت من مصادر موثوقة فقط، وتدقيق السكيل الأقل ثقة بقراءة كل ملفاته، الانتباه للتبعيات والصور والسكربتات، ومراجعة التعليمات التي تأمر بالاتصال بمصادر شبكية غير موثوقة.
- **إضافات رسمية:** تقول صفحة "How to create custom skills" بعدم تضمين مفاتيح أو كلمات سر، ومراجعة أي سكيل مُنزَّل قبل تفعيله، واستخدام MCP مناسب للوصول للخدمات الخارجية. وتذكر صفحة "What are skills?" أن خطط Enterprise يمكنها تفعيل فحص Skills وplugins بحثًا عن محتوى خبيث.
- **ضبط OpenCode:** أذونات `skill` تدعم `allow` و`ask` و`deny`؛ وإخفاء السكيل بـ `opencode/autoinvoke: false` يمنع إعلانه للنموذج لكن التحميل الصريح بالمعرّف يبقى ممكنًا. كتالوج HTTP يشترط مسارات نسبية آمنة ضمن نفس الأصل.
- **التنبيهات:** لم تُفتح أي نشرة أمنية أو CVE تتعلق بهذه الميزات في المصادر الرسمية التي رُوجعت؛ لذلك لا يُذكر أي تأثير أمني خارج النص الرسمي، وأي ادعاء بوجود CVE محدد **غير موثّق**.

### 8.10 موارد التعلّم

1. [OpenCode Skills docs](https://opencode.ai/docs/skills/) — المصدر الأول لآلية الاكتشاف والإعداد والأذونات في هذه البيئة.
2. [Anthropic engineering: Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — المقال الهندسي عن progressive disclosure والتقييم والأمان.
3. [Introducing Agent Skills](https://www.anthropic.com/news/skills) — الإعلان والتحديث الزمني.
4. [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills) و[How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) — دعم المستخدم والتوافر والقيود.
5. [Extend Claude with skills](https://docs.claude.com/en/docs/claude-code/skills) — مقارنة Claude Code وخيارات frontmatter.
6. [anthropics/skills](https://github.com/anthropics/skills)، [template/SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/template/SKILL.md)، [spec pointer](https://raw.githubusercontent.com/anthropics/skills/main/spec/agent-skills-spec.md) — أمثلة ومرجع القالب ومؤشر المواصفة.
7. `technology-intelligence/references/platform-notes.md` — ملاحظة محلية مُتحقّق منها للإصدار `v2.4.2` ومسارات التسجيل؛ ليست مصدر ويب.

## 9. التوصيات (Recommendations)

### الحكم

**Finding:** Agent Skills standard and OpenCode V2 Skills for this workspace
**التقييم:** HIGH PRIORITY
**السبب:** الآلية مدعومة بوثائق OpenCode الرسمية، ومستودع Anthropic نشط حتى 2026-11-16، والنظام مستخدم فعليًا في هذه البيئة بإصدار `v2.4.2`؛ لذلك فائدة التوسيع مباشرة وتكلفة التكامل منخفضة.
**الدليل:** [OpenCode Skills docs](https://opencode.ai/docs/skills/)؛ [Anthropic engineering blog](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)؛ [anthropics/skills](https://github.com/anthropics/skills)؛ [GitHub API](https://api.github.com/repos/anthropics/skills).
**المخاطر / القيود:** سكربتات وتعليمات غير موثوقة، وتضارب المعرّفات الناتج عن ترتيب الأولوية، وغياب تحقق محلي من محتوى مواصفة `agentskills.io`، وغياب أرقام أداء منشورة.
**الخطوة التالية:** الاستمرار في استخدام Skills الحالية مع سكيلات قصيرة ذات أوصاف دقيقة، وتثبيت معرّفات فريدة، وتدقيق أي مصدر جديد قبل تفعيله، وتجربة كتالوج HTTP في بيئة اختبار فقط.

**Finding:** محتوى مواصفة `agentskills.io`
**التقييم:** LOW PRIORITY (متابعة فقط)
**السبب:** وُجد مؤشر رسمي إلى الموقع، لكن الرابط تعذّر فتحه من هذه البيئة، فلا يمكن إثبات تفاصيله.
**الدليل:** [spec pointer](https://raw.githubusercontent.com/anthropics/skills/main/spec/agent-skills-spec.md)؛ [spec directory](https://github.com/anthropics/skills/tree/main/spec)؛ محاولتا وصول فاشلتان إلى `https://agentskills.io/specification` و`https://agentskills.io` في 2026-11-30.
**المخاطر / القيود:** اعتماد قواعد امتثال غير موثّقة قد ينتج سكيلات غير قابلة للتنقل بين الأدوات.
**الخطوة التالية:** إعادة المحاولة لاحقًا؛ حتى ذلك الحين يُقال فقط إن المعيار أُعلن، ولا تُذكر تفاصيله.

## 10. المصادر (Sources)

- [Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30.
- [anthropics/skills](https://github.com/anthropics/skills) — Anthropic/GitHub، نُشر 2025-09-22 (created_at)، وُصول 2026-11-30.
- [GitHub API: anthropics/skills](https://api.github.com/repos/anthropics/skills) — GitHub، نُشر 2025-09-22 (created_at)، وُصول 2026-11-30.
- [template/SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/template/SKILL.md) — Anthropic، نُشر n/a، وُصول 2026-11-30.
- [spec/agent-skills-spec.md](https://raw.githubusercontent.com/anthropics/skills/main/spec/agent-skills-spec.md) — Anthropic، نُشر n/a، وُصول 2026-11-30.
- [spec directory](https://github.com/anthropics/skills/tree/main/spec) — Anthropic/GitHub، نُشر n/a، وُصول 2026-11-30.
- [Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — Anthropic، نُشر 2025-10-16 (تحديث 2025-12-18)، وُصول 2026-11-30.
- [Introducing Agent Skills](https://www.anthropic.com/news/skills) — Anthropic، نُشر 2025-10-16 (تحديث 2025-12-18)، وُصول 2026-11-30.
- [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills) — Anthropic Support، نُشر 2026-10-30، وُصول 2026-11-30.
- [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) — Anthropic Support، نُشر 2026-10-30، وُصول 2026-11-30.
- [Extend Claude with skills](https://docs.claude.com/en/docs/claude-code/skills) — Anthropic Docs، نُشر n/a، وُصول 2026-11-30.
- روابط تعذّر فتحها أو لم تُعد محتوى، سُجّلت للشفافية ولا تُعدّ أدلة: `https://agentskills.io/specification` و`https://agentskills.io` (خطأ نقل في 2026-11-30)؛ `https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview` (عرض "App unavailable" في 2026-11-30).
