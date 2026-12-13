# تقرير الاستخبارات التقنية — Deep Research

> الموضوع: MCP servers وAgent Skill repositories | التاريخ: 2026-11-30
> النمط: C — Deep Research | الحالة العامة: مختلط
> التصنيف: طلب discovery | النافذة الزمنية: لا توجد؛ سجل المصادر مسموح
> المنصة المستهدفة: OpenCode V2 | المالك: `skills-discovery` (تنفيذ تسلسلي inline)
> تحقّق من التكرار: لا يوجد تقرير أو ملاحظة سابقة بنفس الموضوع في `technology-intelligence/research` أو `technology-intelligence/knowledge`؛ هذا التقرير جديد وليس تحديثًا.

## 1. الملخص التنفيذي (Executive Summary)

- يغطّي هذا التقرير اكتشاف خوادم Model Context Protocol (MCP) ومستودعات Agent Skills الصالحة للاستخدام مع OpenCode V2، مع تحقّق من الناشر، وأمر التثبيت، والترخيص، وإشارة الصيانة، والتوافق.
- الحكم المختصر: النظامان ناضجان بما يكفي للتجربة الفعلية؛ OpenCode V2 يوفّر مسارات discovery أصلية لكليهما، والمستودعات الرسمية تُظهر إشارات صيانة حديثة في نوفمبر 2026.
- أكبر مخاطرة: الخلط بين مخططات الإعداد القديمة والجديدة؛ دليل GitHub الرسمي لـ OpenCode ما زال يعرض مفاتيح `enabled` و`mcp.<name>` بينما وثائق OpenCode V2 تنص بوضوح على `mcp.servers` و`disabled`. المقتطفات القديمة تُعلام `غير موثّق` للتوافق مع V2.
- مخاطرة ثانية خاصة بهذه البيئة (Windows): خادم Filesystem المرجعي يوثّق ثغرة سباق junction على Windows لا يمكن إصلاحها داخل الخادم؛ يُنصح بعدم السماح بمجلدات يستطيع طرف محلي غير موثوق الكتابة فيها.
- تم حذف أرقام Stars وأرقام التثبيت من هذا التقرير عمدًا؛ لم تُستخدم مقاييس شعبية كدليل.
- تاريخ الاكتشاف (2026-11-30) ليس تاريخ إصدار؛ كل تاريخ إصدار أو نشر مذكور أدناه مأخوذ من المصدر نفسه.

## 2. أحدث أخبار التقنية (Latest Technology News)

الخلفية الزمنية المستخرجة من مصادر رسمية فقط:

| التاريخ | الحدث | المصدر |
|---|---|---|
| 2025-09-08 | إطلاق MCP Registry في مرحلة preview مع احتمال تغييرات كاسرة أو إعادة ضبط بيانات | README الرسمي للمستودع |
| 2025-10-24 | Registry يدخل «API freeze (v0.1)» لمدة شهر أو أكثر دون تغييرات كاسرة | README الرسمي للمستودع |
| 2026-11-16 | آخر commit مرصود في `anthropics/skills`: تحديث مهارات docx/pptx/xlsx | GitHub API |
| 2026-11-27 | `modelcontextprotocol/servers` يدمج إصدار v2.6.0؛ `modelcontextprotocol/inspector` يدمج v2.17.0 | GitHub API |
| 2026-11-27 | آخر commit مرصود في `github/github-mcp-server` | GitHub API |
| 2026-11-30 | آخر commit مرصود في `modelcontextprotocol/registry` و`vercel-labs/skills` و`microsoft/playwright-mcp` | GitHub API |

### Filesystem MCP Server v2.4.1 — stable on npm
- الحقائق المؤكدة: صفحة الحزمة الرسمية تعرض الإصدار 2.4.1، وتقول «Published 3 days ago» عند وصولنا في 2026-11-30، وNode.js 24 أو أحدث عند التشغيل عبر `npx`، ووضع `--read-only` و`--read-only-dir`.
- التحليل: التاريخ النسبي «3 days ago» لا يكفي لتثبيت تاريخ نشر دقيق؛ التاريخ الدقيق `غير موثّق`.
- الحالة: موثّق للإصدار والمتطلبات؛ غير موثّق لتاريخ النشر الدقيق.
- المصادر: [@modelcontextprotocol/server-filesystem](https://www.npmjs.com/package/@modelcontextprotocol/server-filesystem) — npm، نُشر n/a (صفحة حزمة ديناميكية)، وُصول 2026-11-30.

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

### MCP Inspector v2.17.0 — stable v2 line
- الحقائق المؤكدة: حزمة واحدة `@modelcontextprotocol/inspector` توفّر أربع طرق: Web وCLI وTUI و`mcpdo` (تجريبي). أوامر الرسمية: `npx @modelcontextprotocol/inspector` و`--cli` و`--tui`. يتطلّب Node `^22.23.4 || ^24.22.1 || >=26.12.1`. يدمج إصدار v2.17.0 في 2026-11-27. الترخيص في انتقال من MIT إلى Apache-2.0 مع CC-BY-4.0 للوثائق.
- التحليل: أداة مناسبة لاختبار أي خادم قبل توصيله بـ OpenCode؛ تحذير الأمان الخاص بها أهم من ميزاتها على الأجهزة بدون keychain.
- الحالة: موثّق.
- المصادر: [MCP Inspector](https://github.com/modelcontextprotocol/inspector) — Model Context Protocol / Anthropic، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30.

### Official MCP Registry — preview، API freeze v0.1
- الحقائق المؤكدة: يوفّر قائمة بخوادم MCP للعملاء، ويصف نفسه بأنه «app store for MCP servers». ما زال preview حسب README؛ تاريخ GA `غير موثّق`. فريق العمل بقيادة Radoslav Dimitrov من Stacklok. النشر يتم عبر `mcp-publisher` CLI وليس عبر PR. فحص OSV.dev للبرمجيات الخبيثة عند النشر وفي مسح يومي.
- التحليل: مفيد كدليل discovery، لكن لا يُعدّ ضمانة جودة؛ حالة preview تعني إمكانية تغيير البيانات.
- الحالة: موثّق للحالة؛ غير موثّق لتاريخ GA.
- المصادر: [MCP Registry repository](https://github.com/modelcontextprotocol/registry) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30؛ [Official MCP Registry](https://registry.modelcontextprotocol.io/) — MCP contributors، نُشر n/a، وُصول 2026-11-30؛ [LICENSE](https://raw.githubusercontent.com/modelcontextprotocol/registry/main/LICENSE) — MCP project، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### OpenCode V2 native MCP + Skills — stable، وثائق رسمية
- الحقائق المؤكدة: يضيف OpenCode خوادم MCP تحت `mcp.servers` فقط («V2 does not place server names directly under `mcp`»). يستخدم `disabled` بدل حقل `enabled`. يوفّر `opencode mcp add/list/auth/logout` و`/mcps`. الإعدادات: `type`، `command`، `environment`، `cwd`، `codemode` (افتراضي `true`)، `protocol` (`auto` / `legacy` / `2026-07-28`)، `pool`. للمهارات: `.opencode/skills` و`~/.config/opencode/skills` ومسارات توافق `.claude/skills` و`.agents/skills`، بالإضافة إلى مصفوفة `skills` في `opencode.jsonc` وكتالوجات HTTP عبر `index.json`. V2 يقبل حقول `license` و`compatibility` في frontmatter لكنه لا يفسّرها.
- التحليل: هذا هو الأساس الذي يحدد كيفية دمج كل اكتشاف آخر في هذه البيئة؛ أي دليل خارجي يستخدم مخططًا مختلفًا يجب ترجمته قبل التنفيذ.
- الحالة: موثّق.
- المصادر: [MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a، وُصول 2026-11-30؛ [Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30؛ [Config](https://opencode.ai/docs/config/) — OpenCode، نُشر n/a، وُصول 2026-11-30.

### `skills` CLI + skills.sh — MIT، صيانة يوم 2026-11-30
- الحقائق المؤكدة: مستودع `vercel-labs/skills` (Vercel Labs) يصف نفسه بأنه «The open agent skills tool - npx skills»، وترخيصه MIT. أمر التثبيت الرسمي `npx skills add vercel-labs/agent-skills` ويتطلّب Node.js 22.20 أو أحدث. صفحة OpenCode في skills.sh تعطي `npx skills add <owner>/<repo>` وتقول إن CLI يثبّت ملفات `SKILL.md` داخل المستودع. README يذكر أن الملفات تُثبّت في `.agents/skills/<name>` ويتضمّن `skills-lock.json` إصدار 2 مع `computedHash` و`commit` للتثبيت المتجمد. آخر commit مرصود 2026-11-30.
- التحليل: مسار التثبيت هذا يتقاطع مباشرة مع مسار discovery في OpenCode V2 (`.agents/skills`)، مما يجعله أنسب طريقة لإدخال مهارات خارجية هنا. الادعاء بـ«75 وكيلًا إضافيًا» وارد في README لكنه غير موثّق مستقلًا. الـ CLI يجمع telemetry؛ يمكن تعطيله بـ `DISABLE_TELEMETRY=1` أو `DO_NOT_TRACK=1`.
- الحالة: موثّق للأوامر والترخيص والصيانة؛ غير موثّق لعدد الوكلاء المدعومين بشكل مستقل.
- المصادر: [skills](https://github.com/vercel-labs/skills) — Vercel Labs، نُشر n/a، وُصول 2026-11-30؛ [Skills for OpenCode](https://skills.sh/agent/opencode) — skills.sh / Vercel، نُشر n/a، وُصول 2026-11-30؛ [skills.sh](https://skills.sh/) — skills.sh / Vercel، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.

### `anthropics/skills` — مستودع مرجعي، ترخيص جزئي
- الحقائق المؤكدة: مستودع Anthropic الرسمي لـ Agent Skills، يحتوي `skills/` و`spec/` و`template/` و`.claude-plugin/`. يقول README إن مهارات كثيرة مفتوحة المصدر بموجب Apache 2.0، بما فيها `docx` و`pdf` و`pptx` و`xlsx`، ويوفّر قالب `SKILL.md` بحقلين إلزاميين `name` و`description`. طرق التثبيت المعروضة هي أوامر Claude Code: `/plugin marketplace add anthropics/skills` و`/plugin install document-skills@anthropic-agent-skills`. آخر commit مرصود 2026-11-16. لا يظهر ملف `LICENSE` في قائمة ملفات جذر المستودع عند الوصول.
- التحليل: القيمة هنا كمرجع تصميمي وقوالب، لا كمصدر أوامر تثبيت لـ OpenCode. تعميم Apache 2.0 على كل المستودع `غير موثّق`؛ كذلك توافق أوامر `/plugin` مع OpenCode V2 `غير موثّق` لأن وثائق OpenCode لا تذكرها.
- الحالة: مختلط.
- المصادر: [anthropics/skills](https://github.com/anthropics/skills) — Anthropic، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/anthropics/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-16، وُصول 2026-11-30؛ [spec directory](https://api.github.com/repos/anthropics/skills/contents/spec) — GitHub API، نُشر n/a، وُصول 2026-11-30.

### GitHub MCP Server — MIT، دليل OpenCode موجود لكنه قديم المخطط
- الحقائق المؤكدة: خادم GitHub الرسمي، ترخيص MIT، نسخة بعيدة على `https://api.githubcopilot.com/mcp/` ونسخة محلية عبر `ghcr.io/github/github-mcp-server`. يوفّر toolsets مثل `repos` و`issues` و`pull_requests` و`context`، ووضع `--read-only`، وضبط `--toolsets` / `GITHUB_TOOLSETS`. يوجد دليل تثبيت مخصص لـ OpenCode في المستودع. آخر commit مرصود 2026-11-27.
- التحليل: الدليل الرسمي يستخدم `mcp.github` مباشرة و`enabled: true` وكتلة `tools` و`opencode mcp debug github`. وثائق OpenCode V2 تقول استخدام `mcp.servers` و`disabled` وتصف صلاحيات عبر `permissions`؛ لذلك مقتطفات الدليل `غير موثّق` للتوافق مع V2 حتى تُترجم. فكرة تقليل الأدوات صحيحة ومذكورة في الوثيقتين.
- الحالة: مختلط.
- المصادر: [github/github-mcp-server](https://github.com/github/github-mcp-server) — GitHub، نُشر n/a، وُصول 2026-11-30؛ [Install GitHub MCP Server in OpenCode](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md) — GitHub، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/github/github-mcp-server/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30.

### Playwright MCP — Apache-2.0، مدعوم صراحةً في مثال OpenCode
- الحقائق المؤكدة: خادم Microsoft الرسمي لأتمتة المتصفح عبر accessibility snapshots بدل الصور. أمر التشغيل `npx @playwright/mcp@latest`، وNode.js 20 أو أحدث. README يسرد «opencode» ضمن العملاء، ووثائق OpenCode نفسها تستخدم `"command": ["bunx", "@playwright/mcp"]` كمثال. خيارات أمان مثل `--allowed-hosts` و`--isolated` و`--redact-url-params` و`--no-sandbox`. آخر commit مرصود 2026-11-30.
- التحليل: README نفسه يقول إن coding agents قد يستفيدون أكثر من Playwright CLI + Skills بسبب كفاءة الـ tokens؛ هذا تحفّظ مهم على اختيار MCP هنا. وصف «Fast and lightweight» ادعاء maintainer وليس قياسًا مستقلًا.
- الحالة: موثّق للتنفيذ؛ غير موثّق لأي ادعاء أداء كمّي.
- المصادر: [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) — Microsoft، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/microsoft/playwright-mcp/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.

### MCP reference servers — تعليمية وليست جاهزة للإنتاج
- الحقائق المؤكدة: المستودع الرسمي يحوي Everything وFetch وFilesystem وGit وMemory وSequential Thinking وTime، ويحذّر صراحة أنها reference implementations لأغراض تعليمية وليست production-ready. يوفّر أوامر `npx -y @modelcontextprotocol/server-memory` و`uvx mcp-server-git` و`uvx mcp-server-fetch`. على Windows يوصي بـ `cmd /c` قبل `npx`. الترخيص Apache-2.0 للمساهمات الجديدة وMIT للقائم. آخر commit مرصود 2026-11-27 (v2.6.0).
- التحليل: نقطة بداية جيدة للتجربة، لكن تحذير المستودع يجب أن يبقى حاضرًا عند أي قرار اعتماد.
- الحالة: موثّق.
- المصادر: [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30؛ [latest commit](https://api.github.com/repos/modelcontextprotocol/servers/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

### MCP protocol revisions مقابل OpenCode V2 — stable with legacy fallback
- الحقائق المؤكدة: وثائق OpenCode V2 تقول إنه يفحص كل خادم للوصول إلى مراجعة `2026-07-28` افتراضيًا ويعود إلى handshake الكلاسيكي `initialize` إن لم يدعمها. الخيارات: `auto` و`legacy` (حتى `2025-11-25`) و`2026-07-28` (يفشل الاتصال مع الخوادم الأقدم). README خادم Filesystem يذكر أنه يخدم المراجعتين على stdio، وأن MCP Roots مهمل اعتبارًا من `2026-07-28`، وأن `--confine-roots` لا يعمل على هذه المراجعة.
- التحليل: مسار الترقية عملي: ابدأ بـ `auto`، واضبط `legacy` صراحةً للخوادم القديمة لتجنب تأخير الـ probe. لا يوجد إصدار إطار عمل جديد يُعلن عنه هنا؛ التغيير المرصود هو مراجعة بروتوكول موثّقة في الوثائق.
- الحالة: موثّق.
- المصادر: [MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a، وُصول 2026-11-30؛ [@modelcontextprotocol/server-filesystem](https://www.npmjs.com/package/@modelcontextprotocol/server-filesystem) — npm، نُشر n/a، وُصول 2026-11-30.

### متطلبات Node والتوافق
- الحقائق المؤكدة: Playwright MCP يتطلّب Node 20+؛ خادم Filesystem يتطلّب Node 24+ عبر `npx`؛ `skills` CLI يتطلّب Node 22.20+؛ Inspector يتطلّب إصدارات Node مصحّحة محددة. OpenCode V2 يذكر أن `skills.sh` تنشر مهارات إلى `.agents/skills`، وهو مسار تبحث فيه الوثائق الرسمية.
- التحليل: البيئة التي تعمل عليها هذه المهمة تحتاج فحص إصدار Node قبل تثبيت أي خادم؛ لا يمكن افتراض توافق كل الحزم مع إصدار واحد.
- الحالة: موثّق.
- المصادر: المصادر نفسها في القسم 4 و5 أعلاه.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

### مبدأ الأقل صلاحية في إعداد MCP و Skills
- الحقائق المؤكدة: خادم Filesystem يوفّر `--read-only` و`--read-only-dir`، ويرفض مسارات NTFS alternate data stream وأسماء الأجهزة المحجوزة على Windows. خادم GitHub يوفّر `--read-only` و`toolsets`، ويقول إن تقليل الأدوات يساعد على اختيار النموذج ويقلّص حجم السياق. OpenCode V2 يوفّر قواعد `permissions` بأسماء `<server>_<tool>`، و`{env:NAME}` بدل تخزين الأسرار في الملف، و`disabled: true` لإبقاء الخادم معرّفًا دون اتصال.
- التحليل: الممارسة العملية: ابدأ بالقراءة فقط، ثم افتح الكتابة لكل toolset أو لكل directory، ولا تضع PAT في ملف الإعداد.
- الحالة: موثّق.
- مثال:
```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "filesystem": {
        "type": "local",
        "command": ["npx", "-y", "@modelcontextprotocol/server-filesystem", "--read-only", "D:/learning_concepts/docker_learning"],
        "protocol": "auto"
      },
      "github": {
        "type": "remote",
        "url": "https://api.githubcopilot.com/mcp/",
        "oauth": false,
        "headers": { "Authorization": "Bearer {env:GITHUB_PERSONAL_ACCESS_TOKEN}" },
        "disabled": true
      }
    }
  },
  "permissions": [
    { "action": "filesystem_write_file", "resource": "*", "effect": "deny" },
    { "action": "skill", "resource": "experimental-*", "effect": "ask" }
  ]
}
```

### تثبيت مهارات قابل للتكرار
- الحقائق المؤكدة: `skills-lock.json` إصدار 2 يسجّل `computedHash` و`commit`، و`--frozen-lockfile` يمنع الانحراف عن الملفات المثبّتة. OpenCode V2 يستخدم ID المشتق من المسار وليس من حقل `name`، ويعطي أولوية أعلى للمصادر المسجّلة لاحقًا.
- التحليل: ثبّت commitًا معروفًا، وافحص تعارض الـ IDs قبل تفعيل مهارة جديدة، لأن المصدر الأعلى أولوية يحل محل السابق صامتًا.
- الحالة: موثّق.
- المصادر: [skills](https://github.com/vercel-labs/skills) — Vercel Labs، نُشر n/a، وُصول 2026-11-30؛ [Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

| المستودع / الأداة | الناشر | الترخيص (كما ورد) | أمر التثبيت الرسمي | إشارة الصيانة | توافق OpenCode V2 |
|---|---|---|---|---|---|
| `modelcontextprotocol/servers` | Model Context Protocol / Anthropic | Apache-2.0 للمساهمات الجديدة + MIT للقائم | `npx -y @modelcontextprotocol/server-memory` | commit 2026-11-27، إصدار v2.6.0 | موثّق؛ مثال مباشر في وثائق V2 |
| `modelcontextprotocol/inspector` | Model Context Protocol | انتقال MIT → Apache-2.0، وثائق CC-BY-4.0 | `npx @modelcontextprotocol/inspector` | commit 2026-11-27، إصدار v2.17.0 | أداة خارجية؛ تعمل عبر `npx` |
| `modelcontextprotocol/registry` | MCP community / WG | انتقال MIT → Apache-2.0، وثائق CC-BY-4.0 | سحب عبر API؛ نشر عبر `mcp-publisher` | commit 2026-11-30 | دليل discovery، preview |
| `github/github-mcp-server` | GitHub | MIT | Docker image أو remote URL | commit 2026-11-27 | موثّق جزئيًا؛ دليل GitHub بمخطط قديم `غير موثّق` لـ V2 |
| `microsoft/playwright-mcp` | Microsoft | Apache-2.0 | `npx @playwright/mcp@latest` | commit 2026-11-30 | موثّق؛ مثال في وثائق V2 |
| `anthropics/skills` | Anthropic | «many skills Apache 2.0»؛ تعميم الترخيص `غير موثّق` | `/plugin marketplace add anthropics/skills` (Claude Code) | commit 2026-11-16 | أوامر `/plugin` `غير موثّق` لـ V2 |
| `vercel-labs/skills` + skills.sh | Vercel Labs | MIT | `npx skills add vercel-labs/agent-skills` | commit 2026-11-30 | موثّق عبر `.agents/skills` |

ملاحظة: كل تواريخ الصيانة مأخوذة من استجابة GitHub API للـ commit الأحدث في الفرع الافتراضي عند الوصول في 2026-11-30، وليست تواريخ إصدار رسمية إلا حيث ذُكر ذلك صراحةً.

## 8. التحليل التقني (Technical Analysis)

### 8.1 المقدمة
MCP بروتوكول يسمح للعميل (هنا OpenCode V2) بتشغيل خوادم توفّر tools وprompts وresources وinstructions. Agent Skills بدورها مجلدات تحتوي `SKILL.md` لتعليم الوكيل كيفية أداء مهمة متكررة. المشكلة التي تحلها الاكتشافات هنا: كيف نضيف قدرات جديدة دون تثبيت كل شيء في كل محادثة، وكيف نتأكد أن المصدر موثوق ومُصان.

### 8.2 البنية التقنية
```text
OpenCode V2 session
├── MCP layer  → mcp.servers → { local: stdio command | remote: Streamable HTTP }
│                 ├── Code Mode (افتراضي) → grouped tools.<server>_<tool>
│                 └── permissions / resources / elicitation / OAuth
└── Skills layer → discovery sources → { .opencode/skills, .agents/skills,
                    .claude/skills, ~/.config/opencode/skills, HTTP catalog }
                    └── skill tool by exact ID → SKILL.md body + supporting files
```

### 8.3 المفاهيم الأساسية
- `stdio`: يبدأ العميل الخادم كعملية فرعية ويتحدث عبر stdin/stdout؛ لا منفذ مفتوح.
- `Streamable HTTP`: الخادم خدمة HTTP مستقلة بعنوان مثل `http://127.0.0.1:3001/mcp`.
- `Code Mode`: يجمع OpenCode أدوات الخادم في مساحة `(tools.<server>.<tool>)`؛ يمكن تعطيله بـ `codemode: false`.
- `server/discover`: آلية فحص مراجعة `2026-07-28`؛ البديل `initialize` للمراجعات الأقدم.
- `skill ID`: مشتق من المسار، وليس من حقل `name` في frontmatter.
- `index.json`: ملف كتالوج HTTP للمهارات يحدد الاسم والإصدار وقائمة الملفات.

### 8.4 آلية العمل الداخلية
1. يقرأ OpenCode ملفات `opencode.json(c)` من Global وProject ويجمع مصفوفات `skills`.
2. يبحث عن مهارات في مسارات discovery ويبني قائمة بالمعرفات والوصف فقط.
3. يختار النموذج مهارة بتقنية `skill` tool؛ تُحمّل نصوص `SKILL.md` عند الطلب.
4. يبدأ عميل MCP الخوادم المحلية أو يتصل بالخوادم البعيدة، ويفحص المراجعة، ثم يسرد الأدوات والموارد.
5. عند استدعاء أداة يرسل OpenCode معرّف الجلسة في `_meta["ai.opencode/sessionID"]`؛ الوثائق تحذّر من استخدامه كآلية مصادقة.
6. تُنفّذ قواعد `permissions` على أسماء `<server>_<tool>` المُطبّعة.

### 8.5 أمثلة عملية
إضافة خادم محلي وخادم بعيد بصيغة V2:
```sh
opencode mcp add everything -- npx -y @modelcontextprotocol/server-everything
opencode mcp add context7 --url https://mcp.context7.com/mcp
opencode mcp list
```
تعريف مهارة محلية:
```markdown
---
name: Git Release
description: Prepare release notes, version bumps, and GitHub releases
---
## Workflow
1. Read `references/release-policy.md`.
2. Summarize merged changes since the previous tag.
```
تثبيت مهارة من مستودع عام:
```sh
DISABLE_TELEMETRY=1 npx skills add anthropics/skills
```

### 8.6 المزايا والعيوب

| العنصر | الميزة الموثّقة | العيب / القيد الموثّق |
|---|---|---|
| خوادم MCP المرجعية | أوامر بسيطة، تغطية واسعة | تحذير صريح: تعليمية وليست للإنتاج |
| Filesystem | read-only وread-only-dir ومسارات مسموح بها | سباق junction على Windows؛ Node 24+ |
| GitHub MCP | toolsets وread-only ودليل OpenCode | مخطط الدليل القديم لا يطابق V2؛ كثافة أدوات عالية |
| Playwright MCP | لا يحتاج نموذج رؤية؛ مدعوم في مثال V2 | الـ README يقترح CLI+Skills للوكلاء البرمجيين |
| skills CLI | يثبّت في `.agents/skills` الذي يفهمه V2 | Node 22.20+؛ telemetry افتراضيًا |
| MCP Registry | discovery مركزي وفحص OSV.dev | ما زال preview |

### 8.7 المقارنة مع البدائل
محور المقارنة: «تكلفة السياق مقابل ثبات الحالة». Playwright MCP يحافظ على حالة متصفح مستمرة لكنه يحمل مخططات أدوات كبيرة؛ وPlaywright CLI + Skills يوفّر tokens أكبر لكن بدون حالة متصفح دائمة. كلا الحكمين مدعومان بـ README الخاص بـ Microsoft. وبالمثل، Skills تُحمّل عند الطلب بينما أدوات MCP تُسرد للنموذج؛ وثائق OpenCode تؤكد أن قائمة المهارات تحتوي المعرّف والوصف فقط.

### 8.8 اعتبارات الإنتاج
- ابدأ بـ `disabled: true` لأي خادم جديد، ثم فعّله بعد اختباره بـ MCP Inspector.
- اضبط `protocol: "legacy"` للخوادم المعروفة بأنها أقدم من `2026-07-28` لتقليل زمن الـ probe.
- استخدم `{env:NAME}` للأسرار، و`--frozen-lockfile` عند استعادة المهارات.
- راقب إشارات الصيانة؛ أقرب تحديث مرصود كان 2026-11-30 لكل من Registry وskills CLI وPlaywright MCP.
- لا يوجد دليل رسمي على سياسة ترقية طويلة الأمد لـ Registry بعد v0.1؛ تاريخ GA `غير موثّق`.

### 8.9 الآثار الأمنية
- خادم Filesystem يوثّق أن مهاجمًا محليًا يملك حق الكتابة داخل مجلد مسموح على Windows قد يستبدل مجلدًا أصل بـ junction بين التحقق والفتح؛ الخادم يقلّص النافذة لكنه لا يغلقها، ويوصي بعدم السماح بمجلدات قابلة للكتابة من كائنات غير موثوقة.
- MCP Inspector يحفظ أسرار OAuth وقيمة `env:` في OS keychain إن وُجد، وإلا في `~/.mcp-inspector/secrets.json` غير مشفّر؛ هذا مهم على SSH وcontainer وTermux.
- Playwright MCP ليس حدودًا أمنية حسب README؛ `--allowed-origins` و`--blocked-origins` لا يعملان كحد أمني ولا يؤثران على عمليات إعادة التوجيه. استخدم `--isolated` و`--redact-url-params`.
- GitHub MCP Server يوصي بتقليل الصلاحيات والـ toolsets؛ PAT الذي يمنح صلاحيات واسعة يمنح الوكيل صلاحيات واسعة.
- OpenCode V2 يحذّر من أن معرّف الجلسة يُرسل للخوادم البعيدة وقد يُسجّل؛ لا تستخدمه للتحقق.
- لا توجد تنبيهات CVE أو advisory محددة وردت في المصادر التي فُتحت؛ أي ادعاء بوجود ثغرة معينة `غير موثّق`.

### 8.10 موارد التعلّم
- وثائق OpenCode الرسمية: MCP servers وSkills وConfig (الروابط في القسم 10).
- READMEs الرسمية للمستودعات السبعة في القسم 7.
- صفحة الحزمة الرسمية `@modelcontextprotocol/server-filesystem`.
- تعذّر فتح `modelcontextprotocol.io` و`agentskills.io` مباشرة من هذه البيئة؛ أي محتوى منسوب إليهما غير مقتبس هنا، ويعتمد التقرير على المؤشرات الواردة في المستودعات الرسمية (مثل «The spec is now located at agentskills.io/specification»). التفاصيل الداخلية لتلك الصفحات `غير موثّق`.

## 9. التوصيات (Recommendations)

### الحكم
- التقييم: HIGH PRIORITY
- السبب: OpenCode V2 يدعم المسارات محليًا، والمصادر الرسمية تُظهر صيانة نشطة في نوفمبر 2026.
- الدليل: [MCP servers](https://opencode.ai/docs/mcp-servers/)، [Skills](https://opencode.ai/docs/skills/)، وروابط القسم 10.
- المخاطر / القيود: مخططات إعداد قديمة في دليل GitHub؛ قيود أمنية على Windows؛ حالة Registry preview.
- الخطوة التالية: تجربة محدودة بمجلد للقراءة فقط ثم توسيع تدريجي.

### 9.1 OpenCode V2 native configuration
- Finding: OpenCode V2 native MCP + Skills
- Rating: HIGH PRIORITY
- Reason: الشرط الأساسي لكل اكتشاف آخر، وموثّق بالكامل في وثائق المنتج.
- Evidence: [MCP servers](https://opencode.ai/docs/mcp-servers/)، [Skills](https://opencode.ai/docs/skills/)، [Config](https://opencode.ai/docs/config/).
- Risk / limitation: أي دليل خارجي يستخدم `enabled` أو `mcp.<name>` سيفشل في V2.
- Next action: اعتماد `mcp.servers` و`disabled` في أي إعداد جديد؛ تجربة خادم واحد بوضع القراءة فقط أولًا.

### 9.2 MCP reference servers
- Finding: modelcontextprotocol/servers (v2.6.0)
- Rating: MEDIUM PRIORITY
- Reason: ممتاز للتعلّم والاختبار، لكن المستودع نفسه يحذّر من استخدامه للإنتاج.
- Evidence: [servers](https://github.com/modelcontextprotocol/servers)، [latest commit](https://api.github.com/repos/modelcontextprotocol/servers/commits?per_page=1).
- Risk / limitation: تعليمية بطبيعتها؛ Filesystem يتطلّب Node 24+ ولديه قيد Windows موثّق.
- Next action: تجربة Everything وFilesystem بوضع read-only داخل Inspector أولًا.

### 9.3 MCP Inspector
- Finding: MCP Inspector v2.17.0
- Rating: HIGH PRIORITY
- Reason: يوفّر اختبارًا محليًا وقابلًا للسكربتة قبل توصيل أي خادم بالوكيل.
- Evidence: [inspector](https://github.com/modelcontextprotocol/inspector)، [latest commit](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1).
- Risk / limitation: تخزين الأسرار غير المشفر عند غياب keychain؛ `mcpdo` تجريبي.
- Next action: تشغيل `npx @modelcontextprotocol/inspector --cli uvx mcp-server-git` للتحقق من خادم واحد.

### 9.4 Official MCP Registry
- Finding: Official MCP Registry
- Rating: MEDIUM PRIORITY
- Reason: أفضل نقطة discovery مركزية، لكنه preview ولم يُعلن GA.
- Evidence: [registry](https://github.com/modelcontextprotocol/registry)، [site](https://registry.modelcontextprotocol.io/).
- Risk / limitation: تغييرات كاسرة أو إعادة ضبط بيانات ممكنة؛ تاريخ GA `غير موثّق`.
- Next action: متابعة دورية دون الاعتماد عليه كمصدر حظر/سماح نهائي.

### 9.5 GitHub MCP Server
- Finding: github/github-mcp-server
- Rating: HIGH PRIORITY
- Reason: يتطابق مباشرة مع سير عمل Issue tracker المعرّف في AGENTS.md لهذا المستودع.
- Evidence: [github-mcp-server](https://github.com/github/github-mcp-server)، [OpenCode guide](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md).
- Risk / limitation: مقتطفات دليل OpenCode غير متوافقة مع V2 `غير موثّق`؛ الأدوات تستهلك سياقًا كبيرًا؛ PAT واسع الصلاحية.
- Next action: ترجمة المثال إلى `mcp.servers` مع `GITHUB_TOOLSETS="context,issues,pull_requests"` و`{env:...}`.

### 9.6 Playwright MCP
- Finding: microsoft/playwright-mcp
- Rating: MEDIUM PRIORITY
- Reason: مدعوم صراحةً في مثال OpenCode، لكن README نفسه يفضّل CLI+Skills للوكلاء البرمجيين.
- Evidence: [playwright-mcp](https://github.com/microsoft/playwright-mcp)، [OpenCode config](https://opencode.ai/docs/config/).
- Risk / limitation: تكلفة tokens؛ `--allowed-origins` ليس حدًا أمنيًا؛ ادعاءات الأداء غير مقاسة.
- Next action: تجربة `--isolated --headless` على صفحة محلية ثم مقارنتها بـ Playwright CLI.

### 9.7 anthropics/skills
- Finding: anthropics/skills
- Rating: MEDIUM PRIORITY
- Reason: مرجع تصميمي ممتاز لـ `SKILL.md`، لكن أوامر تثبيته مخصصة لـ Claude Code.
- Evidence: [anthropics/skills](https://github.com/anthropics/skills)، [latest commit](https://api.github.com/repos/anthropics/skills/commits?per_page=1).
- Risk / limitation: تعميم Apache 2.0 `غير موثّق`؛ توافق `/plugin` مع V2 `غير موثّق`؛ المستودع للعرض التعليمي.
- Next action: نسخ قالب `template-skill` محليًا واختباره كـ `.opencode/skills/<id>/SKILL.md`.

### 9.8 `skills` CLI + skills.sh
- Finding: vercel-labs/skills
- Rating: HIGH PRIORITY
- Reason: يتقاطع مع مسار `.agents/skills` الذي يبحث فيه OpenCode V2، ويوفّر تثبيتًا مقفلًا بـ hash وcommit.
- Evidence: [skills](https://github.com/vercel-labs/skills)، [Skills for OpenCode](https://skills.sh/agent/opencode).
- Risk / limitation: يتطلّب Node 22.20+؛ telemetry افتراضيًا؛ عدد الوكلاء المدعوم `غير موثّق`؛ جودة المهارات الخارجية ليست مضمونة.
- Next action: `DISABLE_TELEMETRY=1 npx skills add anthropics/skills` ثم بدء جلسة `opencode` جديدة للتحقق من ظهور المهارة.

### 9.9 Agent Skills specification
- Finding: Agent Skills Spec pointer
- Rating: LOW PRIORITY
- Reason: مفيد كمرجع معياري فقط، ولم يمكن فتح الموقع مباشرة للتحقق من محتواه.
- Evidence: [spec directory](https://api.github.com/repos/anthropics/skills/contents/spec)، [pointer file](https://raw.githubusercontent.com/anthropics/skills/main/spec/agent-skills-spec.md).
- Risk / limitation: محتوى `agentskills.io/specification` `غير موثّق` من هذه الجلسة.
- Next action: إعادة المحاولة لاحقًا من بيئة تسمح بالوصول إلى الموقع قبل الاقتباس منه.

## 10. المصادر (Sources)

- [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — Model Context Protocol / Anthropic، نُشر n/a، وُصول 2026-11-30.
- [@modelcontextprotocol/server-filesystem](https://www.npmjs.com/package/@modelcontextprotocol/server-filesystem) — npm، نُشر n/a، وُصول 2026-11-30.
- [latest commit: modelcontextprotocol/servers](https://api.github.com/repos/modelcontextprotocol/servers/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30.
- [MCP Inspector](https://github.com/modelcontextprotocol/inspector) — Model Context Protocol / Anthropic، نُشر n/a، وُصول 2026-11-30.
- [latest commit: modelcontextprotocol/inspector](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30.
- [MCP Registry repository](https://github.com/modelcontextprotocol/registry) — Model Context Protocol، نُشر n/a، وُصول 2026-11-30.
- [Official MCP Registry](https://registry.modelcontextprotocol.io/) — MCP contributors، نُشر n/a، وُصول 2026-11-30.
- [MCP Registry LICENSE](https://raw.githubusercontent.com/modelcontextprotocol/registry/main/LICENSE) — MCP project، نُشر n/a، وُصول 2026-11-30.
- [latest commit: modelcontextprotocol/registry](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.
- [anthropics/skills](https://github.com/anthropics/skills) — Anthropic، نُشر n/a، وُصول 2026-11-30.
- [latest commit: anthropics/skills](https://api.github.com/repos/anthropics/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-16، وُصول 2026-11-30.
- [anthropics/skills spec directory](https://api.github.com/repos/anthropics/skills/contents/spec) — GitHub API، نُشر n/a، وُصول 2026-11-30.
- [Agent Skills Spec pointer](https://raw.githubusercontent.com/anthropics/skills/main/spec/agent-skills-spec.md) — Anthropic، نُشر n/a، وُصول 2026-11-30.
- [OpenCode MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a، وُصول 2026-11-30.
- [OpenCode Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30.
- [OpenCode Config](https://opencode.ai/docs/config/) — OpenCode، نُشر n/a، وُصول 2026-11-30.
- [github/github-mcp-server](https://github.com/github/github-mcp-server) — GitHub، نُشر n/a، وُصول 2026-11-30.
- [Install GitHub MCP Server in OpenCode](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md) — GitHub، نُشر n/a، وُصول 2026-11-30.
- [latest commit: github/github-mcp-server](https://api.github.com/repos/github/github-mcp-server/commits?per_page=1) — GitHub API، نُشر 2026-11-27، وُصول 2026-11-30.
- [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) — Microsoft، نُشر n/a، وُصول 2026-11-30.
- [latest commit: microsoft/playwright-mcp](https://api.github.com/repos/microsoft/playwright-mcp/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.
- [vercel-labs/skills](https://github.com/vercel-labs/skills) — Vercel Labs، نُشر n/a، وُصول 2026-11-30.
- [skills.sh](https://skills.sh/) — skills.sh / Vercel، نُشر n/a، وُصول 2026-11-30.
- [Skills for OpenCode](https://skills.sh/agent/opencode) — skills.sh / Vercel، نُشر n/a، وُصول 2026-11-30.
- [latest commit: vercel-labs/skills](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.
