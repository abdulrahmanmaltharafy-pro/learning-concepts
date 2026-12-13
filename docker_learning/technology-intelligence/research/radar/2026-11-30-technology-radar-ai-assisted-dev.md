# تقرير الاستخبارات التقنية — Technology Radar

> النطاق: مساحة تعلّم Docker على Windows (Docker CLI 29.7.2، context `desktop-linux`؛ الـ daemon لم يكن متصلًا وقت الفحص) مع خلفيات ASP.NET Core / .NET وSpring Boot، وOpenCode كأداة عمل فعلية. القرارات خاصة بهذا المستخدم وليست توصية عامة.
> النمط: Technology Radar | التاريخ: 2026-11-30 | مراجعة سابقة: `baseline established` (لا يوجد قرار radar سابق في `knowledge/radar/`).
> أساس الأدلة: [Daily Radar 2026-11-30](daily/2026-11-30-daily-radar.md)، [Deep Research: MCP & Skills](deep-research/2026-11-30-mcp-and-skills-discovery.md)، و`references/platform-notes.md`. جميع المصادر أدناه وُصلت في 2026-11-30 وفق تلك الجولات؛ لم تُفتح مصادر خارجية جديدة في هذه الجولة، ولا يُضاف رابط لم يُفتح سابقًا.
> قاعدة الحلقة: لا تُمنح حلقة ADOPT أو TRIAL بالإعلان وحده؛ يلزم دليل توفّر (إصدار مستقر، وثائق رسمية، صيانة حديثة، ترخيص، ومسار تكامل مع OpenCode V2).

## 1. الملخص التنفيذي (Executive Summary)

- أهم تغيير: تأسيس خط أساس للقرارات؛ لا توجد حلقة سابقة يُستند إليها، لذلك كل الحلقات أدناه جديدة وليست «تغييرًا عن حلقة سابقة».
- التوزيع: ADOPT واحدة (OpenCode V2)؛ TRIAL اثنتان (GitHub MCP Server و`skills` CLI)؛ ASSESS اثنتان (Official MCP Registry و`anthropics/skills`)؛ HOLD واحدة (Claude Code).
- أكبر قيد في الأدلة: غياب التحقق المحلي. الـ daemon غير متصل، وإصدار OpenCode المثبّت هو v2.4.2 بينما الإصدار المستقر الأحدث v2.4.3 لم يُجرّب هنا، وإصدار Node المحلي لم يُفحص، ولا توجد صفحة رسمية مقروءة لـ Claude Code في هذه الجولة. لذلك لا تستند أي حلقة إلى إعلان منفرد.
- الفصل الإلزامي: التقييم (`HIGH`/`MEDIUM`/`LOW`) يجيب عن «الأهمية الآن»، والحلقة تجيب عن «موقف الاعتماد»؛ لذلك يبقى GitHub MCP Server و`skills` CLI في TRIAL رغم تقييم `HIGH PRIORITY`.

## 2. أحدث أخبار التقنية (Latest Technology News)

| التاريخ | الحدث المؤثر على القرار | المصدر |
|---|---|---|
| 2025-10-24 | Official MCP Registry يدخل «API freeze (v0.1)»؛ حالة preview ما زالت قائمة | README الرسمي للمستودع |
| 2026-07-28 | مراجعة بروتوكول MCP التي يفحصها OpenCode V2 افتراضيًا، مع fallback إلى `initialize` | [OpenCode MCP docs](https://opencode.ai/docs/mcp-servers/) |
| 2026-11-16 | آخر commit مرصود في `anthropics/skills` | GitHub API |
| 2026-11-27 | آخر commit مرصود في `github/github-mcp-server` و`modelcontextprotocol/inspector` و`modelcontextprotocol/servers` (v2.6.0) | GitHub API |
| 2026-11-29 | إصدار OpenCode `v2.4.3` مستقر (غير `draft` وغير `prerelease`)؛ آخر push للمستودع 2026-11-30 | [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) |
| 2026-11-30 | آخر commit مرصود في `modelcontextprotocol/registry` و`vercel-labs/skills` و`microsoft/playwright-mcp` | GitHub API |

### OpenCode v2.4.3 — stable
- الحقائق المؤكدة: نُشر الإصدار في 2026-11-29T19:38:33Z، وبيانات GitHub API تؤكد `draft: false` و`prerelease: false`. الترخيص MIT، وآخر push في 2026-11-30T13:49:08Z. يضيف عرض Automations في Desktop، وموافقة لكل إصدار عند تحميل skill من MCP، وحقل `name` في ملفات agent Markdown، و`context.tool.call`. ميزات `codemode_agents` و`machines` خلف flags.
- التحليل: التغيير في طبقة التحكم لا في نموذج جديد؛ هذا يدعم الاعتماد على OpenCode كمنصة، لكنه لا يبرر تعميم الميزات المشروطة قبل اختبارها.
- الحالة: موثّق
- المصادر: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30؛ [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30.

### تنبيهات أمنية في النافذة — سياق فقط
- الحقائق المؤكدة: `CVE-2026-138443` يخص `agentdock <= 1.2.0` (CVSS v4.0 = 2.3)، و`CVE-2026-138445` يخص `umami <= 3.5.0` (CVSS v4.0 = 9.4)، كلاهما نُشر 2026-11-29. لا يذكر Daily Radar تنبيهًا خاصًا بـ OpenCode داخل النافذة.
- التحليل: لا توجد علاقة سببية بين هذين التنبيهات والتقنيات المصنّفة هنا؛ لا يُوسّع التأثير إلى أنظمة لم يُثبت استخدامها.
- الحالة: موثّق
- المصادر: [VulnCheck agentdock advisory](https://www.vulncheck.com/advisories/uvwt-agentdock-through-1.2.0-missing-authentication-via-context-endpoint) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30؛ [VulnCheck Umami advisory](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30.

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

### MCP Inspector v2.17.0 — stable v2 line
- الحقائق المؤكدة: حزمة `@modelcontextprotocol/inspector` توفّر Web وCLI وTUI و`mcpdo` (تجريبي)؛ دُمج إصدار v2.17.0 في 2026-11-27؛ الترخيص في انتقال من MIT إلى Apache-2.0؛ يتطلّب Node `^22.23.4 || ^24.22.1 || >=26.12.1`؛ يحفظ الأسرار في OS keychain إن وُجد وإلا في `~/.mcp-inspector/secrets.json` غير المشفّر.
- التحليل: أداة اختبار مفيدة قبل توصيل أي خادم بـ OpenCode، لكنها تؤثر على الحلقة فقط كوسيلة تحقق، لا كتقنية مُصنّفة في الاستراتيجية.
- الحالة: موثّق
- المصادر: [MCP Inspector](https://github.com/modelcontextprotocol/inspector) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30.

### Official MCP Registry — preview، API freeze v0.1
- الحقائق المؤكدة: يصف نفسه بأنه «app store for MCP servers»؛ ما زال preview؛ آخر commit مرصود 2026-11-30؛ النشر عبر `mcp-publisher`؛ فحص OSV.dev عند النشر وفي مسح يومي؛ تاريخ GA `غير موثّق`.
- التحليل: دليل discovery مفيد لكنه ليس ضمانة جودة، وحالة preview تمنع تجربة مُقَيّدة بثبات بياناتها.
- الحالة: موثّق للحالة؛ غير موثّق لتاريخ GA
- المصادر: [MCP Registry repository](https://github.com/modelcontextprotocol/registry) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30؛ [Official MCP Registry](https://registry.modelcontextprotocol.io/) — MCP contributors، نُشر n/a، وُصول 2026-11-30.

### Claude Code — فجوة تحقق
- الحقائق المؤكدة: تعذّر فتح صفحة `Claude Code CHANGELOG` الرسمية في Daily Radar، وأعاد websearch HTTP 403؛ لا يوجد إصدار أو ميزة مؤرخة داخل النافذة لهذا المنتج. أوامر `/plugin` المذكورة في `anthropics/skills` خاصة بـ Claude Code وليست دليلًا على إصدار منتج.
- التحليل: غياب المصدر المقروء لا يعني غياب التطورات؛ يعني فقط أنه لا يمكن بناء حلقة عليه في هذه الجولة.
- الحالة: غير موثّق
- المصادر: لا توجد صفحة رسمية مقروءة؛ السجل محفوظ في [Daily Radar 2026-11-30](daily/2026-11-30-daily-radar.md) (قسم «فجوة تحقق: Claude Code وCursor»).

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### OpenCode V2 native MCP + Skills — stable
- الحقائق المؤكدة: وثائق V2 تنص على `mcp.servers` (لا `mcp.<name>`) و`disabled` (لا `enabled`)، وخيارات `codemode` (افتراضي `true`) و`protocol` (`auto` / `legacy` / `2026-07-28`). مسارات Skills تشمل `.opencode/skills` و`.agents/skills` و`.claude/skills` و`~/.config/opencode/skills`. هذه المساحة تسجّل Skills globally عبر `~/.config/opencode/opencode.json`، والإصدار المثبّت محليًا v2.4.2.
- التحليل: هذا هو المسار الذي يمرّ عبره كل اكتشاف آخر؛ أي دليل خارجي بمخطط قديم يحتاج ترجمة قبل التنفيذ.
- الحالة: موثّق
- المصادر: [OpenCode MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a، وُصول 2026-11-30؛ [OpenCode Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30؛ [OpenCode Config](https://opencode.ai/docs/config/) — OpenCode، نُشر n/a، وُصول 2026-11-30.

### GitHub MCP Server — MIT، صيانة 2026-11-27
- الحقائق المؤكدة: خادم GitHub الرسمي؛ نسخة بعيدة على `https://api.githubcopilot.com/mcp/` وصورة `ghcr.io/github/github-mcp-server`؛ toolsets مثل `repos` و`issues` و`pull_requests` و`context`؛ وضع `--read-only` وضبط `GITHUB_TOOLSETS`؛ يوجد دليل تثبيت OpenCode في المستودع لكنه يستخدم `mcp.github` و`enabled: true`، وهو مخطط لا يطابق V2.سير عمل Issue tracker في هذا المستودع معرّف حاليًا بـ `gh` CLI في `AGENTS.md`.
- التحليل: التوافق مع V2 موثّق جزئيًا فقط؛ الفائدة المحتملة موجودة لكنها تتطلب ترجمة الإعداد وتجربة محدودة قبل استبدال `gh`.
- الحالة: مختلط
- المصادر: [github/github-mcp-server](https://github.com/github/github-mcp-server) — GitHub، نُشر n/a، وُصول 2026-11-30؛ [Install GitHub MCP Server in OpenCode](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md) — GitHub، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/github/github-mcp-server/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30.

### `skills` CLI + skills.sh — MIT، صيانة 2026-11-30
- الحقائق المؤكدة: مستودع `vercel-labs/skills` يصف نفسه بأنه «The open agent skills tool - npx skills» وترخيصه MIT؛ الأمر الرسمي `npx skills add <owner>/<repo>`؛ يتطلّب Node.js 22.20+؛ يثبّت ملفات `SKILL.md` في `.agents/skills`؛ `skills-lock.json` إصدار 2 يسجّل `computedHash` و`commit` ويدعم `--frozen-lockfile`؛ التيليمتريا مفعّلة افتراضيًا ويمكن تعطيلها بـ `DISABLE_TELEMETRY=1` أو `DO_NOT_TRACK=1`؛ آخر commit مرصود 2026-11-30. ادعاء «75 وكيلًا إضافيًا» وارد في README لكنه غير موثّق مستقلًا.
- التحليل: مسار التثبيت يتقاطع مع مسار discovery الذي يفهمه OpenCode V2، لكن جودة المهارات الخارجية وثبات معرّفاتها ليست مضمونة.
- الحالة: موثّق للأوامر والترخيص والصيانة؛ غير موثّق لعدد الوكلاء المدعومين
- المصادر: [skills](https://github.com/vercel-labs/skills) — Vercel Labs، نُشر n/a، وُصول 2026-11-30؛ [Skills for OpenCode](https://skills.sh/agent/opencode) — skills.sh / Vercel، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.

### `anthropics/skills` — مرجع تصميمي، ترخيص جزئي
- الحقائق المؤكدة: مستودع Anthropic الرسمي يحوي `skills/` و`spec/` و`template/`؛ README يقول إن مهارات كثيرة مفتوحة بموجب Apache 2.0؛ قالب `SKILL.md` يتطلّب `name` و`description`؛ آخر commit مرصود 2026-11-16؛ لا يظهر ملف `LICENSE` في جذر المستودع؛ أوامر `/plugin marketplace add anthropics/skills` و`/plugin install` مخصّصة لـ Claude Code.
- التحليل: القيمة كمرجع قالب، لا كمصدر أوامر تثبيت لـ OpenCode V2؛ تعميم Apache 2.0 وتوافق `/plugin` مع V2 كلاهما `غير موثّق`.
- الحالة: مختلط
- المصادر: [anthropics/skills](https://github.com/anthropics/skills) — Anthropic، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/anthropics/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-16، وُصول 2026-11-30.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

- لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.
- المرجع المؤثر على القرار خارج نافذة 24 ساعة لكنه موثّق: مراجعة بروتوكول `2026-07-28` التي يفحصها OpenCode V2 افتراضيًا، مع `protocol: "legacy"` للخوادم الأقدم؛ MCP Roots مهمل اعتبارًا من هذه المراجعة. المصدر: [OpenCode MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a، وُصول 2026-11-30.
- متطلبات Node الموثّقة: 20+ لـ Playwright MCP، و22.20+ لـ `skills` CLI، و24+ لخادم Filesystem عبر `npx`، ونطاقات مصحّحة لـ MCP Inspector. إصدار Node في هذه البيئة لم يُفحص، لذلك يُسجّل `غير موثّق`. المصدر: [Deep Research 2026-11-30](deep-research/2026-11-30-mcp-and-skills-discovery.md) (القسم 5).

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

- الأقل صلاحية أولًا: ابدأ بـ `--read-only` و`--read-only-dir`، وقلّل toolsets، واستخدم `{env:NAME}` بدل تخزين PAT في ملف الإعداد، وأبقِ الخادم الجديد `disabled: true` حتى اختباره بـ MCP Inspector. هذا موثّق في وثائق OpenCode وREADMEs الرسمية.
- التثبيت القابل للتكرار: ثبّت commitًا معروفًا واستخدم `skills-lock.json` مع `--frozen-lockfile`؛ راجع تعارض معرّفات المسارات قبل تفعيل مهارة جديدة لأن المصدر الأعلى أولوية يحل محل السابق صامتًا.
- قواعد هذه المساحة: فحص قراءة فقط أولًا، شرح كل أمر قبل تنفيذه، ولا حذف أو تغيير لإعداد النظام دون موافقة، وتفضيل حاويات مختبرية قابلة للاستهلاك. الـ daemon غير متصل حاليًا، لذلك لا تُجرى تجارب تعتمد على حاوية قبل إذن صريح.
- فصل السجلات: الحقائق المستندة إلى المصدر منفصلة عن التحليل والتوصية؛ لا تُخلط في جملة واحدة.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

| المستودع | الناشر | الترخيص | إشارة الصيانة | ملاحظة للحلقة |
|---|---|---|---|---|
| `modelcontextprotocol/servers` | MCP / Anthropic | Apache-2.0 للمساهمات + MIT للقائم | commit 2026-11-27، v2.6.0 | تعليمي وليس للإنتاج؛ يخدم كمسار اختبار فقط |
| `modelcontextprotocol/inspector` | MCP | انتقال MIT → Apache-2.0 | commit 2026-11-27، v2.17.0 | أداة تحقق؛ أسرار غير مشفّرة بلا keychain |
| `modelcontextprotocol/registry` | MCP community | انتقال MIT → Apache-2.0 | commit 2026-11-30 | preview؛ GA `غير موثّق` |
| `github/github-mcp-server` | GitHub | MIT | commit 2026-11-27 | دليل OpenCode بمخطط قديم |
| `microsoft/playwright-mcp` | Microsoft | Apache-2.0 | commit 2026-11-30 | مدعوم كمثال، لكن README يفضّل CLI+Skills للوكلاء |
| `anthropics/skills` | Anthropic | «many skills Apache 2.0»؛ تعميم `غير موثّق` | commit 2026-11-16 | قالب مرجعي؛ أوامر `/plugin` خاصة بـ Claude Code |
| `vercel-labs/skills` | Vercel Labs | MIT | commit 2026-11-30 | يثبّت في `.agents/skills` الذي يفهمه V2 |

كل تواريخ الصيانة مأخوذة من GitHub API لأحدث commit في الفرع الافتراضي عند الوصول في 2026-11-30، وليست تواريخ إصدار رسمية إلا حيث ذُكر ذلك.

## 8. التحليل التقني (Technical Analysis)

### 8.1 OpenCode V2 — ADOPT
- الحقائق المستندة إلى المصادر: إصدار مستقر v2.4.3 في 2026-11-29، وترخيص MIT، وآخر push 2026-11-30؛ وثائق رسمية كاملة لـ MCP وSkills؛ الإصدار المثبّت محليًا v2.4.2 ومسار Skills مسجّل global في هذه البيئة.
- التحليل مقابل الحلقة المجاورة (TRIAL): يوجد دليل توفّر واستخدام محلي فعلي، وليس مجرد إعلان؛ لذلك لا يبقى في TRIAL. في المقابل، لا يُمنح 상태 أعلى من ADOPT لأن الميزات الجديدة خلف flags ولم تُختبر محليًا بعد.
- الحالة: موثّق
- المصادر: [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30؛ [OpenCode MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a، وُصول 2026-11-30.

### 8.2 GitHub MCP Server — TRIAL
- الحقائق المستندة إلى المصادر: مستودع رسمي بترخيص MIT ونسخة بعيدة جاهزة وtoolsets ووضع قراءة فقط وآخر commit 2026-11-27؛ دليل OpenCode الرسمي يستخدم مخططًا قديمًا؛ Issue tracker الحالي يعمل بـ `gh` CLI.
- التحليل مقابل الحلقة المجاورة: مقابل ADOPT، لا يوجد اختبار محلي ولا ترجمة مؤكدة إلى `mcp.servers`، والـ PAT قد يمنح الوكيل صلاحيات واسعة. مقابل ASSESS، الأدلة تتجاوز «إشارة واعدة»: منتج رسمي، صيانة حديثة، وملاءمة مباشرة لسير العمل الموثّق في `AGENTS.md`.
- الحالة: مختلط
- المصادر: [github/github-mcp-server](https://github.com/github/github-mcp-server) — GitHub، نُشر n/a، وُصول 2026-11-30؛ [OpenCode guide](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md) — GitHub، نُشر n/a، وُصول 2026-11-30.

### 8.3 `skills` CLI + skills.sh — TRIAL
- الحقائق المستندة إلى المصادر: MIT، أمر تثبيت رسمي، تثبيت في `.agents/skills`، lockfile إصدار 2 بـ `computedHash` و`commit`، صيانة 2026-11-30، وNode.js 22.20+.
- التحليل مقابل الحلقة المجاورة: مقابل ADOPT، لا يوجد تثبيت مُثبّت محليًا، وإصدار Node غير معروف، والتيليمتريا افتراضية، وجودة المهارات الخارجية غير مضمونة. مقابل ASSESS، المسار متوافق مباشرة مع `.agents/skills` الموثّق في وثائق OpenCode V2، والتثبيت القابل للتكرار موثّق.
- الحالة: موثّق للأوامر والترخيص؛ غير موثّق لعدد الوكلاء
- المصادر: [skills](https://github.com/vercel-labs/skills) — Vercel Labs، نُشر n/a، وُصول 2026-11-30؛ [Skills for OpenCode](https://skills.sh/agent/opencode) — skills.sh / Vercel، نُشر n/a، وُصول 2026-11-30.

### 8.4 Official MCP Registry — ASSESS
- الحقائق المستندة إلى المصادر: حالة preview، API freeze v0.1 منذ 2025-10-24، commit 2026-11-30، فحص OSV.dev، وGA `غير موثّق`.
- التحليل مقابل الحلقة المجاورة: مقابل TRIAL، لا يوجد إصدار مستقر ولا ضمان ثبات بيانات، لذلك لا يمكن تحديد تجربة مُقَيّدة ذات معنى. مقابل HOLD، المشروع رسمي ونشط ويوفّر discovery مركزيًا، لذلك يستحق المتابعة لا الرفض.
- الحالة: موثّق للحالة؛ غير موثّق لتاريخ GA
- المصادر: [MCP Registry repository](https://github.com/modelcontextprotocol/registry) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30؛ [Official MCP Registry](https://registry.modelcontextprotocol.io/) — MCP contributors، نُشر n/a، وُصول 2026-11-30.

### 8.5 `anthropics/skills` — ASSESS
- الحقائق المستندة إلى المصادر: مستودع رسمي نشط حتى 2026-11-16، قالب `SKILL.md`، ترخيص Apache 2.0 «لكثير من المهارات»، لا يوجد `LICENSE` في الجذر، وأوامر التثبيت خاصة بـ Claude Code.
- التحليل مقابل الحلقة المجاورة: مقابل TRIAL، نطاق الترخيص ومسار التثبيت لـ OpenCode V2 كلاهما `غير موثّق`، فلا توجد تجربة آمنة محددة بعد. مقابل HOLD، القيمة المرجعية للقالب واضحة والمستودع مُصان، لذا المتابعة مبررة.
- الحالة: مختلط
- المصادر: [anthropics/skills](https://github.com/anthropics/skills) — Anthropic، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/anthropics/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-16، وُصول 2026-11-30.

### 8.6 Claude Code — HOLD
- الحقائق المستندة إلى المصادر: Daily Radar سجّل تعذّر فتح CHANGELOG الرسمي وHTTP 403 من websearch؛ لا يوجد دليل مؤرخ على إصدار أو حالة المنتج؛ `platform-notes.md` لا يسجّل تثبيتًا محليًا له.
- التحليل مقابل الحلقة المجاورة (ASSESS): ASSESS يتطلب إشارة واعدة ولو جزئية يمكن التحقق منها؛ هنا الدليل على مستوى المنتج غير قابل للقراءة في هذه الجولة. لا يُستنتج من ذلك أن المنتج متوقف أو غير مستقر؛ القرار مقيد بنقص الأدلة لا بحكم تقني.
- الحالة: غير موثّق
- المصادر: [Daily Radar 2026-11-30](daily/2026-11-30-daily-radar.md) — قسم «فجوة تحقق: Claude Code وCursor».

### 8.7 خلاصة منع الاعتماد على الإعلان
كل حلقة مرتبطة بدليل توفّر: OpenCode بإصدار مستقر وتثبيت محلي؛ GitHub MCP Server و`skills` CLI بترخيص وصيانة وأمر تثبيت موثّق؛ Registry بـ API freeze موثّق لكنه preview؛ `anthropics/skills` بمستودع وقالب فعلي؛ Claude Code محجوز بسبب غياب دليل مقروء. لم يُستخدم إعلان منفرد كأساس لأي حلقة.

## 9. التوصيات (Recommendations)

| التقنية | الحلقة | السبب مقابل الحلقة المجاورة | الدليل | الخطر / الأدلة المفقودة | محفز المراجعة |
|---|---|---|---|---|---|
| OpenCode V2 | ADOPT | مقابل TRIAL: إصدار مستقر + استخدام محلي فعلي + وثائق وترخيص MIT | [v2.4.3](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)، [MCP docs](https://opencode.ai/docs/mcp-servers/) | v2.4.3 غير مثبّت هنا؛ `codemode_agents`/`machines` خلف flags؛ تغيّر إعدادات الترقية | قبل الترقية إلى v2.4.3 أو 2026-12-15 أو أي advisory خاص بـ OpenCode |
| GitHub MCP Server | TRIAL | مقابل ADOPT: لا اختبار محلي ومخطط الدليل قديم؛ مقابل ASSESS: رسمي ومُصان وملائم لـ Issue tracker | [repo](https://github.com/github/github-mcp-server)، [guide](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md) | `mcp.github`/`enabled` لا يطابق V2؛ كثافة أدوات؛ PAT واسع | بعد تجربة قراءة فقط بترجمة `mcp.servers` أو 2026-12-15 |
| `skills` CLI + skills.sh | TRIAL | مقابل ADOPT: لا تثبيت مُثبّت ولا فحص Node؛ مقابل ASSESS: يتوافق مع `.agents/skills` ويوفّر lockfile | [skills](https://github.com/vercel-labs/skills)، [Skills for OpenCode](https://skills.sh/agent/opencode) | Node 22.20+ غير محقّق؛ telemetry؛ جودة المهارات الخارجية؛ ادعاء 75 وكيلًا غير موثّق | بعد تثبيت واحد بـ `--frozen-lockfile` والتحقق من جلسة جديدة أو 2026-12-15 |
| Official MCP Registry | ASSESS | مقابل TRIAL: preview بلا GA ولا ثبات بيانات؛ مقابل HOLD: مشروع رسمي ونشط | [registry](https://github.com/modelcontextprotocol/registry)، [site](https://registry.modelcontextprotocol.io/) | تغييرات كاسرة أو إعادة ضبط؛ ليس ضمانة جودة؛ GA `غير موثّق` | إعلان GA أو بيان رسمي بالاستقرار أو 2026-12-15 |
| `anthropics/skills` | ASSESS | مقابل TRIAL: نطاق الترخيص ومسار `/plugin` مع V2 غير موثّقين؛ مقابل HOLD: قالب مرجعي مفيد ومستودع مُصان | [anthropics/skills](https://github.com/anthropics/skills)، [latest commit](https://api.github.com/repos/anthropics/skills/commits?per_page=1) | لا `LICENSE` في الجذر؛ Apache 2.0 تعميمه `غير موثّق`؛ `/plugin` غير موثّق لـ V2 | تأكيد ترخيص لكل مهارة أو نسخ القالب محليًا بنجاح أو 2026-12-15 |
| Claude Code | HOLD | مقابل ASSESS: لا مصدر رسمي مقروء ولا دليل محلي في هذه الجولة | [Daily Radar 2026-11-30](daily/2026-11-30-daily-radar.md) (فجوة التحقق) | غياب الدليل ليس دليلًا على الغياب؛ لا يُستنتج إصدار أو حالة | توفّر CHANGELOG رسمي مقروء + إصدار مؤرخ + تجربة محدودة أو 2026-12-15 |

سجل الحلقة السابقة: `baseline established`؛ لا يوجد قرار سابق في `knowledge/radar/` عند إعداد هذا التقرير، لذا لا يوجد «تغيير حلقة» يُقارن به. يُحفظ هذا الأساس في [Radar decision](../../knowledge/radar/ai-assisted-development.md).

### سجلات القرار الكاملة

#### OpenCode V2
- التقييم: HIGH PRIORITY | الحلقة: ADOPT
- السبب: أداة العمل الفعلية في هذه البيئة، بإصدار مستقر ووثائق رسمية وترخيص MIT ومسار أصلي لـ MCP وSkills.
- الدليل: [v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)، [MCP servers](https://opencode.ai/docs/mcp-servers/)، [Skills](https://opencode.ai/docs/skills/).
- المخاطر / القيود: الترقية من v2.4.2 إلى v2.4.3 لم تُختبر؛ الميزات خلف flags؛ مراجعة موافقات MCP بعد الترقية.
- الخطوة التالية: ترقية في جلسة معزولة، ثم التحقق من بقاء flags متوقفة وسلوك الموافقة، دون تغيير إعداد النظام.

#### GitHub MCP Server
- التقييم: HIGH PRIORITY | الحلقة: TRIAL
- السبب: ملاءمة مباشرة لسير عمل Issue tracker، مع منتج رسمي مُصان؛ لكن التكامل لم يُتحقق محليًا.
- الدليل: [github-mcp-server](https://github.com/github/github-mcp-server)، [OpenCode guide](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md)، [latest commit](https://api.github.com/repos/github/github-mcp-server/commits?per_page=1).
- المخاطر / القيود: مخطط قديم في الدليل؛ كثافة أدوات ترفع حجم السياق؛ PAT واسع الصلاحية.
- الخطوة التالية: ترجمة المثال إلى `mcp.servers` مع `GITHUB_TOOLSETS="context,issues,pull_requests"` و`{env:...}`، ثم اختبار قراءة فقط قبل أي مقارنة مع `gh`.

#### `skills` CLI + skills.sh
- التقييم: HIGH PRIORITY | الحلقة: TRIAL
- السبب: يثبّت في `.agents/skills` الذي يفهمه OpenCode V2، ويوفّر تثبيتًا مقفلًا بـ hash وcommit.
- الدليل: [skills](https://github.com/vercel-labs/skills)، [Skills for OpenCode](https://skills.sh/agent/opencode)، [latest commit](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1).
- المخاطر / القيود: Node.js 22.20+ غير محقّق محليًا؛ telemetry افتراضية؛ معرّفات المسارات قد تتعارض صامتًا؛ جودة المهارات الخارجية غير مضمونة.
- الخطوة التالية: فحص إصدار Node، ثم `DISABLE_TELEMETRY=1 npx skills add anthropics/skills` مع `--frozen-lockfile` والتحقق من ظهور المهارة في جلسة جديدة.

#### Official MCP Registry
- التقييم: MEDIUM PRIORITY | الحلقة: ASSESS
- السبب: أفضل نقطة discovery مركزية، لكن حالة preview تمنع الالتزام.
- الدليل: [registry](https://github.com/modelcontextprotocol/registry)، [site](https://registry.modelcontextprotocol.io/)، [latest commit](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1).
- المخاطر / القيود: تغييرات كاسرة أو إعادة ضبط بيانات؛ تاريخ GA `غير موثّق`؛ الفحص ليس ضمانة جودة.
- الخطوة التالية: متابعة دورية دون استخدامه كمصدر سماح/حظر نهائي.

#### `anthropics/skills`
- التقييم: MEDIUM PRIORITY | الحلقة: ASSESS
- السبب: مرجع تصميمي لـ `SKILL.md`، لكن الترخيص ومسار التثبيت لـ V2 غير مؤكدين.
- الدليل: [anthropics/skills](https://github.com/anthropics/skills)، [latest commit](https://api.github.com/repos/anthropics/skills/commits?per_page=1).
- المخاطر / القيود: لا `LICENSE` في الجذر؛ تعميم Apache 2.0 `غير موثّق`؛ أوامر `/plugin` غير موثّقة لـ V2.
- الخطوة التالية: نسخ القالب إلى `.opencode/skills/<id>/SKILL.md` كاختبار محلي، وتأكيد ترخيص كل مهارة قبل أي إعادة توزيع.

#### Claude Code
- التقييم: LOW PRIORITY | الحلقة: HOLD
- السبب: لا دليل رسمي مقروء ولا دليل محلي في هذه الجولة؛ لا يمكن بناء قرار اعتماد عليه.
- الدليل: [Daily Radar 2026-11-30](daily/2026-11-30-daily-radar.md) — قسم فجوة التحقق.
- المخاطر / القيود: `غير موثّق`؛ لا يُستنتج من تعذّر الوصول وجود تحديث أو غيابه.
- الخطوة التالية: إعادة المحاولة من CHANGELOG أو API رسمي متاح، ثم تقييم حلقة جديدة ببيانات مؤرخة.

## 10. المصادر (Sources)

- [OpenCode v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30
- [OpenCode changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30
- [GitHub API release tag v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub API، نُشر 2026-11-29، وُصول 2026-11-30
- [OpenCode MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a، وُصول 2026-11-30
- [OpenCode Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30
- [OpenCode Config](https://opencode.ai/docs/config/) — OpenCode، نُشر n/a، وُصول 2026-11-30
- [VulnCheck: agentdock through 1.2.0](https://www.vulncheck.com/advisories/uvwt-agentdock-through-1.2.0-missing-authentication-via-context-endpoint) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30
- [VulnCheck: Umami through 3.5.0](https://www.vulncheck.com/advisories/umami-through-3.5.0-sql-injection-via-reports-api-filter-prefix) — VulnCheck، نُشر 2026-11-29، وُصول 2026-11-30
- [MCP Inspector](https://github.com/modelcontextprotocol/inspector) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30
- [latest commit: MCP Inspector](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30
- [MCP Registry repository](https://github.com/modelcontextprotocol/registry) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30
- [Official MCP Registry](https://registry.modelcontextprotocol.io/) — MCP contributors، نُشر n/a، وُصول 2026-11-30
- [latest commit: MCP Registry](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30
- [github/github-mcp-server](https://github.com/github/github-mcp-server) — GitHub، نُشر n/a، وُصول 2026-11-30
- [Install GitHub MCP Server in OpenCode](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md) — GitHub، نُشر n/a، وُصول 2026-11-30
- [latest commit: github-mcp-server](https://api.github.com/repos/github/github-mcp-server/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30
- [vercel-labs/skills](https://github.com/vercel-labs/skills) — Vercel Labs، نُشر n/a، وُصول 2026-11-30
- [Skills for OpenCode](https://skills.sh/agent/opencode) — skills.sh / Vercel، نُشر n/a، وُصول 2026-11-30
- [latest commit: vercel-labs/skills](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30
- [anthropics/skills](https://github.com/anthropics/skills) — Anthropic، نُشر n/a، وُصول 2026-11-30
- [latest commit: anthropics/skills](https://api.github.com/repos/anthropics/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-16، وُصول 2026-11-30
- [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30
- [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) — Microsoft، نُشر n/a، وُصول 2026-11-30
- [Daily Radar 2026-11-30](daily/2026-11-30-daily-radar.md) — technology-intelligence، نُشر 2026-11-30، وُصول 2026-11-30
- [Deep Research: MCP and Skills Discovery 2026-11-30](deep-research/2026-11-30-mcp-and-skills-discovery.md) — technology-intelligence، نُشر 2026-11-30، وُصول 2026-11-30
- [Radar decision: AI-assisted development](../../knowledge/radar/ai-assisted-development.md) — technology-intelligence، نُشر 2026-11-30، وُصول 2026-11-30
