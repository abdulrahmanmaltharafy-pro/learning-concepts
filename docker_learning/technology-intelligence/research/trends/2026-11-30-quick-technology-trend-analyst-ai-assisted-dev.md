# تقرير الاستخبارات التقنية — Trend Analysis

> الموضوع: AI-assisted software development | الفترة: 2025-10-16 → 2026-11-30
> النمط: Trend Analysis | العمق: Quick | التاريخ: 2026-11-30 | فحص التكرار: تم — لا يوجد تقرير اتجاه سابق ولا ملاحظة `knowledge/trends/ai-assisted-development.md`؛ فُحصت `knowledge/INDEX.md`، و[Radar 2026-11-30](../radar/2026-11-30-technology-radar-ai-assisted-dev.md)، و[Daily Radar 2026-11-30](../daily/2026-11-30-daily-radar.md)، و[Deep Research: Agent Skills](../deep-research/2026-11-30-agent-skills.md)، و[Deep Research: MCP & Skills](../deep-research/2026-11-30-mcp-and-skills-discovery.md)، و[Trend: OpenCode](2026-11-30-trend-analysis-opencode.md).
> ضبط النطاق: محور واحد لكل اتجاه؛ ملاحظة واحدة مؤرخة = `baseline established` وليست اتجاهًا؛ الأرقام تُقل حرفيًا من مصدر رسمي فُتح في هذه الجولة وتُوسم «ادعاء الناشر» لا إثبات جودة؛ لا حلقة radar ولا roadmap ولا حكم على صحة مستودع في هذا التقرير.
> ملفات سابقة استُخدمت كملاحظات مؤرخة فقط ولم تُعدَّل؛ `knowledge/INDEX.md` خارج نطاق هذه الجولة.

## 1. الملخص التنفيذي (Executive Summary)

- **الحالة العامة: STABLE** لاستمرار أدوات وتنسيقات AI-assisted development، مع **EMERGING** لمحور «Skills over MCP» ولوحة تحكم automations في OpenCode. لا يوجد دليل على DECLINING ولا على FADED / HYPE.
- **أقوى دليلين بتاريخيهما:** (1) [Anthropic 2026-11-24](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) يعلن Skills over MCP كـ public beta في Claude وClaude Code، وTasks وElicitation كـ GA، و(2) [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) المؤرخ 2026-11-29 يضيف موافقة لكل إصدار عند تحميل skill من MCP (#66731) وعرض Automations (#66393, #66899). ملاحظتان على محور «المهارات المُقدَّمة عبر MCP» تدعمان EMERGING.
- **ما لا يمكن تأكيده:** لا توجد مقاييس تبني مستقلة، ولا تاريخ GA لـ Official MCP Registry، ولا محتوى مواصفة `agentskills.io` (تعذّر فتحه سابقًا)، ولا سجل CHANGELOG مقروء لـ Claude Code أو Cursor في هذه الجولة. هذه البنود `غير موثّق` أو `baseline` ولا تُبنى عليها حالة اتجاه.

## 2. أحدث أخبار التقنية (Latest Technology News)

| التاريخ | الملاحظة | القيمة الموثّقة | المصدر | التقرير السابق |
|---|---|---|---|---|
| 2025-10-16 | Anthropic تُطلق Agent Skills | إعلان رسمي مؤرخ 2025-10-16 | [Introducing Agent Skills](https://www.anthropic.com/news/skills) | `baseline` |
| 2025-10-24 | Official MCP Registry يدخل API freeze v0.1، حالة preview | محور حالة المنتج | [MCP Registry](https://github.com/modelcontextprotocol/registry) | [Radar 2026-11-30](../radar/2026-11-30-technology-radar-ai-assisted-dev.md) |
| 2025-12-18 | تحديث على الإعلان نفسه: نشر Agent Skills كمعيار مفتوح للتنقل | تحديث مؤرخ 2025-12-18 في الصفحة ذاتها | [Introducing Agent Skills](https://www.anthropic.com/news/skills) | [Deep Research: Agent Skills](../deep-research/2026-11-30-agent-skills.md) |
| 2026-11-16 | أحدث commit مرصود في `anthropics/skills` | `e4bb5d9`، 2026-11-16T14:22:47Z، تحديث docx/pptx/xlsx | [GitHub API](https://api.github.com/repos/anthropics/skills/commits?per_page=1) | [Deep Research: MCP & Skills](../deep-research/2026-11-30-mcp-and-skills-discovery.md) |
| 2026-11-24 | Skills over MCP في public beta؛ Tasks وElicitation GA؛ File Uploads «rolling out soon» | توفر رسمي معلن في Claude وClaude Code | [Anthropic article](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) | — (ملاحظة جديدة في هذه الجولة) |
| 2026-11-26 | v2.4.2: automations تستمر بعد فشل تشغيل | changelog مؤرخ 2026-11-26 | [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2) | [Trend: OpenCode](2026-11-30-trend-analysis-opencode.md) |
| 2026-11-27 | `inspector` v2.17.0 و`servers` v2.6.0 | إشارات صيانة من GitHub API | [inspector commits](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1) | [Radar 2026-11-30](../radar/2026-11-30-technology-radar-ai-assisted-dev.md) |
| 2026-11-29 | v2.4.3 مستقر: Automations view، موافقة MCP لكل إصدار، `context.tool.call` | `stable`، 2026-11-29، #66731 / #66393 / #66899 | [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) | [Daily Radar 2026-11-30](../daily/2026-11-30-daily-radar.md) |
| 2026-11-30 | commit في `modelcontextprotocol/registry` لإصلاح تحقق المعرّفات | `e7178ca`، 2026-11-30T14:16:57Z؛ إصلاح صحة لا أمني حسب وصفه | [GitHub API](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1) | — (ملاحظة جديدة) |
| 2026-11-30 | commit في `vercel-labs/skills` يضيف تنبيهًا للتحديثات الأعلى | `2816232`، 2026-11-30T04:24:04Z | [GitHub API](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) | — (ملاحظة جديدة) |
| 2026-11-30 | وثائق OpenCode Skills مفتوحة بلا تاريخ نشر | `n/a` للتاريخ | [Skills docs](https://opencode.ai/docs/skills/) | [Deep Research: Agent Skills](../deep-research/2026-11-30-agent-skills.md) |

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

- **الحقائق المؤكدة:** في 2026-11-24 نشر Anthropic أن MCP servers يمكنها شحن Skills مع أدواتها (Skills over MCP) في public beta، وأن Tasks وElicitation أصبحا GA، وأن File Uploads «rolling out soon». المصدر نفسه يذكر – كادعاء ناشر – «over 700 million monthly SDK downloads» و«over 10,000 MCP connectors» و«over 85%» خفض في سياق تعريفات الأدوات مع tool search في إعدادات متعددة الخوادم. [المصدر](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)، نُشر 2026-11-24، وُصول 2026-11-30.
- **التحليل:** هذه قدرات على بروتوكول/منصة وليست أداة مستقلة جديدة؛ الأرقام ادعاءات ناشر بلا قياس مستقل ولا محور زمني ثانٍ، لذلك `baseline established` بتاريخ 2026-11-24 ولا تُستخدم لإثبات تسارع.
- **الحالة:** موثّق للتواريخ ونص المقال؛ `غير موثّق` لاستقلالية الأرقام ولتاريخ توفر File Uploads.
- **فجوة:** ظهر في قائمة مقالات المصدر عنوان مؤرخ «Introducing Claude Ship» (2026-11-23) لكنه لم يُفتح في هذه الجولة؛ تفاصيله `غير موثّق`.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

- **OpenCode V2 MCP + Skills — STABLE:** وثائق رسمية لـ `mcp.servers` و`disabled` و`.opencode/skills` و`.agents/skills` و`skills[]` وكتالوجات HTTP، بلا تاريخ نشر للصفحة. [MCP docs](https://opencode.ai/docs/mcp-servers/)، [Skills docs](https://opencode.ai/docs/skills/) — وُصول 2026-11-30. أربع ملاحظات إصدار مؤرخة (2026-11-18، 2026-11-23، 2026-11-26، 2026-11-29) تدعم STABLE؛ [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8).
- **Skills over MCP — EMERGING:** ملاحظتان على نفس المحور: beta في 2026-11-24 من جانب الخادم، وموافقة لكل إصدار عند التحميل من خادم MCP في 2026-11-29 (#66731) من جانب العميل. [Anthropic](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3).
- **`skills` CLI — baseline established 2026-11-30:** الترخيص MIT وأمر `npx skills add` موثّقان سابقًا؛ أحدث commit اليوم يضيف تنبيهًا عند وجود تحديث أعلى للمهارات المثبّتة. [skills](https://github.com/vercel-labs/skills)، [GitHub API](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1)، وُصول 2026-11-30. ملاحظة واحدة بتاريخ واحد لا تكفي لاتجاه.
- **GitHub MCP Server — STABLE على محور الصيانة:** commit 2026-11-27 موثّق في تقارير سابقة؛ التوافق مع مخطط V2 مختلط لأن دليل GitHub يستخدم `mcp.github` و`enabled`. [repo](https://github.com/github/github-mcp-server)، [OpenCode guide](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md).

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

- **الحقائق المؤكدة:** مراجعة MCP `2026-07-28` هي التي يفحصها OpenCode V2 افتراضيًا مع fallback إلى `initialize`؛ الخيارات `auto` / `legacy` / `2026-07-28`. ومقال 2026-11-24 يصف المواصفة بأنها stateless ومدعومة عبر منتجات Claude، ويشير إلىTasks وElicitation كامتدادات على المواصفة المفتوحة. [MCP docs](https://opencode.ai/docs/mcp-servers/)؛ [Anthropic 2026-11-24](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more).
- **التحليل:** هذا توفر موثّق لمراجعة بروتوكول قائمة، لا إصدار إطار عمل جديد في هذه الجولة. متطلبات Node الموثقة سابقًا (20+، 22.20+، 24+) تظل كما هي؛ إصدار Node في هذه البيئة `غير موثّق`.
- **الحالة:** موثّق للنص الرسمي؛ `غير موثّق` لأي ادعاء بتغيير إصداري أحدث في تنسيق `SKILL.md` نفسه.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

- **الحقائق المؤكدة:** `context.tool.call` في v2.4.3 يستدعي أدوات مسجلة أخرى مع الحفاظ على تحقق الإدخال وhooks وفحوصات الصلاحيات (#66919)؛ وموافقة MCP لكل إصدار تقلل تحميل سكيل مختلف بصمت عند تغيير الإصدار. [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3)، نُشر 2026-11-29. وثائق سابقة توصي بالبدء بـ `--read-only` وتقليل toolsets و`{env:NAME}` و`disabled: true` و`--frozen-lockfile`.
- **التحليل:** الممارسة المستقرة هي تقليل الصلاحيات ومراجعة مصدر السكيل قبل تفعيله؛ لا يوجد تغيير موثّق في الممارسة داخل الفترة يصل إلى درجة «اتجاه» جديد، لذلك يُسجّل كـ STABLE لا كـ ACCELERATING.
- **الحالة:** موثّق من وثائق رسمية؛ لم تُنفَّذ أي تجربة محلية في هذه الجولة.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

| المستودع | إشارة الصيانة الموثّقة | المصدر | ملاحظة للمحور |
|---|---|---|---|
| `anthropics/skills` | commit `e4bb5d9`، 2026-11-16T14:22:47Z | [GitHub API](https://api.github.com/repos/anthropics/skills/commits?per_page=1) | مرجع قالب `SKILL.md`؛ نطاق Apache 2.0 تعميمه `غير موثّق` |
| `vercel-labs/skills` | commit `2816232`، 2026-11-30T04:24:04Z | [GitHub API](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) | يثبّت في `.agents/skills` الذي يفهمه V2 |
| `modelcontextprotocol/registry` | commit `e7178ca`، 2026-11-30T14:16:57Z | [GitHub API](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1) | preview؛ GA `غير موثّق` |
| `modelcontextprotocol/inspector` | commit 2026-11-27، v2.17.0 | [GitHub API](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1) | أداة تحقق؛ لا تُعدّ دليل تبني |
| `github/github-mcp-server` | commit 2026-11-27 | [GitHub API](https://api.github.com/repos/github/github-mcp-server/commits?per_page=1) | دليل OpenCode بمخطط قديم |
| `microsoft/playwright-mcp` | commit 2026-11-30 | [GitHub API](https://api.github.com/repos/microsoft/playwright-mcp/commits?per_page=1) | README يفضّل CLI+Skills للوكلاء البرمجيين |

تواريخ الـ commit تواريخ نشاط لا تواريخ إصدار رسمي؛ أُهملت أرقام Stars والتنزيلات عمدًا.

## 8. التحليل التقني (Technical Analysis)

### 8.1 سجل الملاحظات

```text
2025-10-16 | signal: Anthropic announces Agent Skills with portable SKILL.md folders | value: official announcement date 2025-10-16 | source: https://www.anthropic.com/news/skills | report: baseline
2025-10-24 | signal: Official MCP Registry API freeze v0.1 while preview | value: preview state | source: https://github.com/modelcontextprotocol/registry | report: research/radar/2026-11-30-technology-radar-ai-assisted-dev.md
2025-12-18 | signal: Agent Skills published as open standard on agentskills.io | value: dated update on official page | source: https://www.anthropic.com/news/skills | report: research/deep-research/2026-11-30-agent-skills.md
2026-11-16 | signal: anthropics/skills latest commit updates docx/pptx/xlsx skills | value: e4bb5d9, 2026-11-16T14:22:47Z | source: https://api.github.com/repos/anthropics/skills/commits?per_page=1 | report: research/deep-research/2026-11-30-mcp-and-skills-discovery.md
2026-11-24 | signal: Skills over MCP public beta; Tasks and Elicitation GA | value: official availability, File Uploads rolling out soon | source: https://claude.com/resources/articles/skills-over-mcp-tasks-and-more | report: this report (new observation)
2026-11-26 | signal: OpenCode v2.4.2 automations continue after failed run | value: stable, changelog dated 2026-11-26 | source: https://opencode.ai/changelog/v2.4.2 | report: research/trends/2026-11-30-trend-analysis-opencode.md
2026-11-27 | signal: MCP Inspector v2.17.0 and servers v2.6.0 merged | value: v2.17.0 / v2.6.0 | source: https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1 | report: research/radar/2026-11-30-technology-radar-ai-assisted-dev.md
2026-11-29 | signal: OpenCode v2.4.3 ships Automations view and per-version MCP skill approval | value: stable, #66731, #66393, #66899 | source: https://opencode.ai/changelog/v2.4.3 | report: research/daily/2026-11-30-daily-radar.md
2026-11-30 | signal: registry validator correctness fix | value: e7178ca, 2026-11-30T14:16:57Z | source: https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1 | report: this report (new observation)
2026-11-30 | signal: skills CLI adds upstream-update notice | value: 2816232, 2026-11-30T04:24:04Z | source: https://api.github.com/repos/vercel-labs/skills/commits?per_page=1 | report: this report (new observation)
2026-11-30 | signal: OpenCode Skills docs opened without publication date | value: n/a for date | source: https://opencode.ai/docs/skills/ | report: research/deep-research/2026-11-30-agent-skills.md
```

### 8.2 اختبار Hype مقابل Progress

| المعيار | الدليل |
|---|---|
| توفر فعلي (stable release) | OpenCode v2.4.3 stable في 2026-11-29؛ Tasks وElicitation GA في 2026-11-24؛ Skills over MCP لا يزال public beta في 2026-11-24 – توفر فعلي محدود وليس GA. |
| توثيق رسمي | [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3)، [Anthropic 2026-11-24](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)، [Skills docs](https://opencode.ai/docs/skills/) بلا تاريخ نشر (`غير موثّق` زمنيًا). |
| صيانة أمنية | موافقة لكل إصدار عند تحميل skill من MCP (#66731) و`context.tool.call` يحفظ hooks والصلاحيات (#66919) في 2026-11-29؛ إصلاح تحقق المعرّفات في Registry في 2026-11-30 وُصف بأنه correctness لا security. |
| استخدام إنتاجي موثّق | `غير موثّق`: لا دراسة حالة مستقلة ولا مقاييس تبني مُتحقق منها؛ أرقام Anthropic ادعاء ناشر بلا محور زمني ثانٍ. |
| الحكم: hype أم تقدّم تقني | **تقدّم تقني** في الإصدارات والوثائق والصيانة؛ لا FADED / HYPE. التحفظ يقتصر على beta وغياب مقاييس تبني مستقلة. |

### 8.3 تفسير التغيير

- انتقال Skills من تنسيق ملفات محلي (2025-10-16 / 2025-12-18) إلى(shipped-by-server) عبر MCP في 2026-11-24، ثم موافقة العميل لكل إصدار في 2026-11-29، هو تغيير موثّق بنصوص رسمية على نفس المحور – لذلك EMERGING لا انطباع.
- استمرار أربع إصدارات OpenCode مستقرة وصيانة `anthropics/skills` و`vercel-labs/skills` و`registry` حتى 2026-11-30 يدعم STABLE؛ لا زيادة مطّردة ولا إعلان إيقاف، فلا ACCELERATING ولا DECLINING.
-Registry ما زال preview بين 2025-10-24 و2026-11-30: ثبات حالة لا تقدّم، وGA `غير موثّق`.
-Tasks وElicitation (2026-11-24)، وتنبيه تحديث المهارات في `skills` CLI (2026-11-30)، وأرقام Anthropic (2026-11-24) كلها `baseline established` لأن لكل منها ملاحظة مؤرخة واحدة؛ لا استنتاج زمني منها.

## 9. التوصيات (Recommendations)

- **الحالة:** STABLE إجمالًا؛ EMERGING لـ Skills over MCP ولوحة Automations؛ `baseline` لكل ما ذُكر أعلاه كـ baseline؛ `غير موثّق` لفجوات الأدلة.
- **السب:** التوفر الرسمي والإصدارات والصيانة موثّقة بتواريخ، لكن التبني المستقل غير مثبت.
- **الدليل:** [Anthropic 2026-11-24](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3)؛ [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8)؛ [Trend: OpenCode](2026-11-30-trend-analysis-opencode.md).
- **المخاطر / الأدلة المفقودة:** Skills over MCP beta وليس GA؛ لا تاريخ GA للـ Registry؛ لا محتوى موثّق لـ `agentskills.io`؛ لا CHANGELOG مقروء لـ Claude Code أو Cursor؛ لا تجربة محلية في هذه الجولة.
- **الخطوة التالية:** متابعة (monitor) فقط في هذه الجولة؛ إعادة الفحص عند إعلان GA لـ Skills over MCP أو Registry، أو عند ظهور سجل مقارن ثانٍ لأرقام التبني. لا تثبيت ولا اعتماد ولا تغيير مشروع في هذه الجولة.

## 10. المصادر (Sources)

- [Introducing Agent Skills](https://www.anthropic.com/news/skills) — Anthropic، نُشر 2025-10-16 (تحديث 2025-12-18)، وُصول 2026-11-30
- [MCP servers can now ship skills, run tasks, and more with Claude](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) — Anthropic / Claude، نُشر 2026-11-24، وُصول 2026-11-30
- [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30
- [OpenCode changelog v2.4.2](https://opencode.ai/changelog/v2.4.2) — opencode.ai، نُشر 2026-11-26، وُصول 2026-11-30
- [OpenCode MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a، وُصول 2026-11-30
- [OpenCode Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30
- [GitHub API releases: anomalyco/opencode](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) — GitHub API، نُشر n/a (بيانات حيّة)، وُصول 2026-11-30
- [GitHub API: anthropics/skills latest commit](https://api.github.com/repos/anthropics/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-16، وُصول 2026-11-30
- [GitHub API: vercel-labs/skills latest commit](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30
- [GitHub API: modelcontextprotocol/registry latest commit](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30
- [GitHub API: modelcontextprotocol/inspector latest commit](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30
- [GitHub API: github/github-mcp-server latest commit](https://api.github.com/repos/github/github-mcp-server/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30
- [GitHub API: microsoft/playwright-mcp latest commit](https://api.github.com/repos/microsoft/playwright-mcp/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30
- [MCP Registry repository](https://github.com/modelcontextprotocol/registry) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30
- تقارير سابقة: [Daily Radar 2026-11-30](../daily/2026-11-30-daily-radar.md)؛ [Deep Research: Agent Skills](../deep-research/2026-11-30-agent-skills.md)؛ [Deep Research: MCP & Skills](../deep-research/2026-11-30-mcp-and-skills-discovery.md)؛ [Technology Radar 2026-11-30](../radar/2026-11-30-technology-radar-ai-assisted-dev.md)؛ [Trend Analysis: OpenCode](2026-11-30-trend-analysis-opencode.md)
- ملاحظة الاتجاه: [Trend note: AI-assisted development](../../knowledge/trends/ai-assisted-development.md)
