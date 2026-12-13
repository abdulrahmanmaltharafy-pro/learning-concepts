# تقرير الاستخبارات التقنية — Deep Research

> الموضوع: اكتشاف Agent Skills وMCP servers لمنصة OpenCode V2 | التاريخ: 2026-11-30
> النمط: C — Deep Research | العمق: Quick | الحالة العامة: مختلط
> السؤال المثبّت: Discover Agent Skills and MCP servers for OpenCode V2 | المنصة المستهدفة: OpenCode V2
> تحقّق من التكرار: يوجد تقرير سابق [2026-11-30-mcp-and-skills-discovery.md](./2026-11-30-mcp-and-skills-discovery.md) بنفس اليوم وبنطاق أوسع (Deep). هذا التقرير Quick ومخصّص لجدول أدلة مختصر يشمل maintainer وinstall command والترخيص وتاريخ الصيانة والتوافق وبصمة الصلاحيات؛ يعيد استخدام الأدلة التي أُعيد فتح مصادرها الأصلية هنا ولا يكرّر تحليل التقرير السابق.
> قيود التنفيذ: تنفيذ Direct Mode بمفرده؛ لم يُثبّت أي شيء، ولم يُعدّل أي ملف موجود أو `knowledge/INDEX.md` أو automations، وفق تعليمات المهمة الصريحة.

## 1. الملخص التنفيذي (Executive Summary)

- **الحقائق المؤكدة:** OpenCode V2 يوفّر discovery أصليًا للمهارات عبر `.opencode/skills` و`.agents/skills` و`~/.config/opencode/skills` وكتالوجات HTTP، ويوفّر خوادم MCP عبر `mcp.servers` مع أوامر `opencode mcp add/list/auth/logout`. المصادر الرسمية للمهارات والخوادم تُظهر نشاط صيانة بين 2026-11-16 و2026-11-30.
- **التحليل:** أقرب مسار دمج عملي هنا هو `skills` CLI لأنه يثبّت في `.agents/skills/` الذي تبحث عنه V2، يليه MCP Inspector لاختبار أي خادم قبل توصيله. `anthropics/skills` أنسب كمرجع قالب منه كمصدر أوامر تثبيت لـ OpenCode.
- **التوصيات:** HIGH للمسار الأصلي و`skills` CLI وInspector؛ MEDIUM لخوادم MCP المرجعية وOfficial MCP Registry و`anthropics/skills`. لا يوجد ما يبرّر NOT RECOMMENDED في هذا العمق.
- **أكبر مخاطرة:** بصمة الصلاحيات ليست موحّدة؛ OpenCode يمنح تحكّمًا عبر `permissions` و`skill` action، لكن الخوادم والمهارات نفسها تحمل صلاحياتها الخاصة (مثل كتابة Filesystem أو سكربتات داخل حزمة skill). أي ادعاء يتجاوز ما تقوله الوثائق المفتوحة يُوسم `غير موثّق`.
- أرقام Stars وأرقام التنزيل وحجم التبني **حُذفت عمدًا**؛ لم تُستخدم مقاييس شعبية كدليل في هذا التقرير.

## 2. أحدث أخبار التقنية (Latest Technology News)

| التاريخ | الحدث الموثّق | المصدر الأصلي |
|---|---|---|
| 2025-09-08 | Official MCP Registry يبدأ مرحلة preview؛ تحذير README من breaking changes أو data resets | README الرسمي للمستودع |
| 2025-10-24 | Registry يدخل «API freeze (v0.1)» لمدة شهر أو أكثر دون تغييرات كاسرة | README الرسمي للمستودع |
| 2026-11-16 | أحدث commit مرصود في `anthropics/skills`: تحديث مهارات docx/pptx/xlsx | GitHub API |
| 2026-11-27 | `modelcontextprotocol/servers` يدمج إصدار v2.6.0؛ `modelcontextprotocol/inspector` يدمج v2.17.0 | GitHub API |
| 2026-11-30 | أحدث commit مرصود في `vercel-labs/skills` و`modelcontextprotocol/registry` | GitHub API |

- **الحقائق المؤكدة:** التواريخ أعلاه هي تواريخ نصوص أو commit في المصادر نفسها، وليست تواريخ اكتشاف هذه الجلسة.
- **التحليل:** نمط الصيانة يدعم إعادة النظر في这些 المصادر عند كل مراجعة دورية؛ لكن تاريخ GA لـ Registry ما زال `غير موثّق` لأن README يذكر «will follow later» دون تاريخ.
- الروابط الكاملة وتواريخ الوصول في القسم 10.

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

### MCP Inspector — v2 line، أداة اختبار لا أداة إنتاج

- **الحقائق المؤكدة:** حزمة واحدة `@modelcontextprotocol/inspector` توفّر Web وCLI وTUI و`mcpdo` (experimental). الأوامر الرسمية: `npx @modelcontextprotocol/inspector` و`--cli` و`--tui`. متطلب Node هو `^22.23.4 || ^24.22.1 || >=26.12.1`. دمج إصدار v2.17.0 في commit بتاريخ 2026-11-27. الترخيص في انتقال MIT → Apache-2.0، والوثائق CC-BY-4.0.
- **بصمة الصلاحيات:** الأداة تدير OAuth tokens وclient secrets وقيم `env:` وتحفظها في OS keychain إن وُجد، وإلا في `~/.mcp-inspector/secrets.json` غير مشفّر إلا بمفتاح؛ تحذير README صريح بخصوص SSH وcontainers وTermux.
- **الحالة:** stable للخط v2؛ `mcpdo` experimental.
- **التحليل:** اختبار الخادم محليًا قبل تعريض الوكيل له يقلّل المخاطر، لكن حفظ الأسرار يجب أن يُفحص على هذه البيئة (Windows) قبل أي استخدام فعلي.
- **التوصية:** HIGH PRIORITY كخطوة تحقّق، لا كخدمة دائمة.

### Official MCP Registry — catalog discovery

- **الحقائق المؤكدة:** يقدّم قائمة بخوادم MCP للعملاء؛ يديره Registry Working Group بقيادة Radoslav (Rado) Dimitrov من Stacklok. النشر يتم عبر `mcp-publisher` CLI لا عبر PR. README يذكر فحص OSV.dev للبرمجيات الخبيثة عند النشر وفي مسح يومي، ويتطلّب إثبات ملكية namespace عبر GitHub OAuth/OIDC أو DNS أو HTTP.
- **غير موثّق:** تاريخ GA؛ وقيام OpenCode V2 باستهلاك هذا السجل تلقائيًا (وثائق OpenCode المفتوحة لا تذكره).
- **الحالة:** preview (API freeze v0.1).
- **التوصية:** MEDIUM PRIORITY كدليل discovery فقط.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### 4.1 OpenCode V2 native Skills + MCP — الأساس

- **الحقائق المؤكدة:**在主菜 `SKILL.md` تحت `.opencode/skills/<skill-id>` أو ملف `.md` في جذر مصدر المهارات. مساراتDiscovery: `~/.config/opencode/skills`، و`.claude/skills` و`.agents/skills` للتوافق، و`.opencode/skills` للمشروع، ومصفوفة `skills` في `opencode.json(c)`، وكتالوج HTTP بـ `index.json`. المعرّف ID مشتق من المسار وليس من حقل `name`. التحميل يتم بأداة `skill` بمعرّف دقيق أو بـ `@skill-id`.
- **الحقائق المؤكدة (MCP):** الإعداد تحت `mcp.servers` فقط؛ `disabled: true` بدل `enabled`؛ أوامر `opencode mcp add context7 --url https://mcp.context7.com/mcp` و`opencode mcp list`؛ الأسرار عبر `{env:NAME}`.
- **الترخيص:** n/a (وثائق منتج، لا مستودع مفتوح فُتح في هذه الجولة).
- **الصيانة/التوافق:** الإصدار المحلي المُثبّت v2.4.2 موثّق في `technology-intelligence/references/platform-notes.md` (مصدر داخلي). لا يُعدّ هذا تاريخ إصدار خارجيًا.
- **بصمة الصلاحيات:** قواعد `permissions` لل مهارات تستخدم `action: "skill"` مع `resource` هو الـ ID وتأثيرات `allow`/`ask`/`deny`؛ أدوات MCP تُطابق بالاسم المُطبّع `<server>_<tool>`؛ موارد MCP تُراقَب عبر `opencode_list_mcp_resources` و`opencode_read_mcp_resource`.
- **الحالة:** stable (منتج مُثبّت محليًا).
- **التحليل:** أي دليل خارجي يستخدم `mcp.<name>` أو `enabled` يجب ترجمته قبل التنفيذ في V2؛ وإلا ينتج إعداد غير صالح.
- **التوصية:** HIGH PRIORITY.

### 4.2 `anthropics/skills` — مرجع قوالب

- **المسؤول:** Anthropic. **أمر التثبيت الرسمي المعروض:** `/plugin marketplace add anthropics/skills` ثم `/plugin install document-skills@anthropic-agent-skills` (Claude Code).
- **الترخيص:** README يقول «Many skills ... Apache 2.0» ويذكر مهارات docx/pdf/pptx/xlsx كذلك؛ لكن GitHub API يُظهر `license: null` ولا يوجد `LICENSE` في جذر المستودع عند الوصول. تعميم Apache-2.0 على كل المستودع **غير موثّق**.
- **الصيانة:** أحدث commit في 2026-11-16.
- **التوافق:** قالب `SKILL.md` بحقلين `name` و`description` متوافق مفاهيميًا مع OpenCode؛ أوامر `/plugin` نفسها **غير موثّق** لـ OpenCode V2 لأن وثائق OpenCode لا تذكرها.
- **بصمة الصلاحيات:** لا يوجد إعلان صلاحيات في frontmatter المذكور في README؛ README يحذّر أن المهارات للعرض التعليمي وتجب تجربتها محليًا. أي استنتاج بأن سكربتات المهارة تعمل ضمن sandbox **غير موثّق**.
- **الحالة:** stable كمستودع مرجعي تعليمي، وليس منتجًا جاهزًا للإنتاج.
- **التوصية:** MEDIUM PRIORITY — استخدم القالب محليًا، لا أوامر `/plugin` في V2.

### 4.3 `vercel-labs/skills` + skills.sh — أقرب مسار تثبيت إلى V2

- **المسؤول:** Vercel Labs. **أمر التثبيت الرسمي:** `npx skills add vercel-labs/agent-skills`؛ يتطلّب Node.js 22.20 أو أحدث. أوامر مساندة: `npx skills find` و`npx skills list` و`npx skills use` و`npx skills update`.
- **الترخيص:** MIT (GitHub API وصفحة README).
- **الصيانة:** أحدث commit في 2026-11-30.
- **التوافق:** `docs/agents.md` يسرد OpenCode بمسار مشروع `.agents/skills/` ومسار عام `~/.config/opencode/skills/`؛ صفحة skills.sh تعطي `npx skills add <owner>/<repo>` وتقول إن CLI يثبّت ملفات `SKILL.md` في المستودع. جدول التوافق في `docs/agents.md` يقول لـ OpenCode: Basic skills = Yes، `allowed-tools` = Yes، `context: fork` = No، Hooks = No.
- **بصمة الصلاحيات:** يكتب CLI في مجلدات المهارات؛ يجمع telemetry مجهولًا يمكن تعطيله بـ `DISABLE_TELEMETRY=1` أو `DO_NOT_TRACK=1`؛ متغيرات `GITHUB_TOKEN`/`GH_TOKEN` اختيارية للوصول المصادَق. `skills-lock.json` إصدار 2 يسجّل `computedHash` و`commit`، و`--frozen-lockfile` يمنع الانحراف.
- **غير موثّق:** ادعاء README بـ «75 more» وكيلًا بشكل مستقل؛ لم يُعتمد كرقم.
- **الحالة:** stable؛ الأوامر ذات البادئة `experimental_` preview.
- **التوصية:** HIGH PRIORITY مع تعطيل telemetry وتثبيت commit معروف.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

- **مراجعة بروتوكول MCP:** OpenCode V2 يفحص `2026-07-28` افتراضيًا ويعود إلى `initialize` الكلاسيكي؛ الخيارات `auto` و`legacy` (حتى `2025-11-25`) و`2026-07-28` (يفشل مع الخوادم الأقدم). خادم Filesystem يخدم المراجعتين على stdio، لكن Roots مهمل في `2026-07-28` و`--confine-roots` لا يعمل على هذه المراجعة.
- **Node:** `skills` CLI يتطلّب 22.20+؛ Filesystem عبر `npx` يتطلّب 24+؛ Inspector يتطلّب `^22.23.4 || ^24.22.1 || >=26.12.1`. لا توجد نسخة Node واحدة تضمن كل الحزم دون فحص.
- **مسار الترقية:** ابدأ بـ `protocol: "auto"`، واضبط `legacy` صراحةً للخوادم الأقدم. لا يوجد إصدار إطار عمل جديد أُعلن عنه في هذه الجولة؛ المرصود مراجعة بروتوكول موثّقة.
- **الحالة:** موثّق. **التحليل:** فحص إصدار Node ومراجعة البروتوكول شرطان عمليان قبل أي تجربة.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

- **الأقل صلاحية:** ابدأ بـ `--read-only` أو `--read-only-dir` مع Filesystem، و`disabled: true` لأي خادم جديد، ثم فعّله بعد اختباره. استخدم `{env:NAME}` بدل تخزين الأسرار في ملف الإعداد.
- **Skills:** قواعد `permissions` تُنفّذ بالترتيب والأخيرة المطابقة هي التي تسود؛ `deny` يخفي المهارة ويرفض تحميلها، و`ask` يطلب موافقة قبل التحميل.
- **MCP:** قواعد مثل `{ "action": "context7_*", "resource": "*", "effect": "deny" }` تخفي الأدوات دون فصل الخادم.
- **التكرار:** ثبّت `commit` في `skills-lock.json` واستخدم `--frozen-lockfile` عند الاستعادة؛ وتجنّب تكرار معرّفات Skills عبر مصادر متعددة لأن المصدر المسجّل لاحقًا يتقدّم.
- **مثال مركّب من حقول موثّقة في وثائق OpenCode (ليس مقتبسًا حرفيًا):**

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "skills": ["./team-skills"],
  "mcp": {
    "servers": {
      "filesystem": {
        "type": "local",
        "command": ["npx", "-y", "@modelcontextprotocol/server-filesystem", "--read-only", "D:/learning_concepts/docker_learning"],
        "disabled": true,
        "protocol": "auto"
      }
    }
  },
  "permissions": [
    { "action": "skill", "resource": "*", "effect": "ask" },
    { "action": "filesystem_*", "resource": "*", "effect": "deny" }
  ]
}
```

- **الحالة:** موثّق للأحكام؛ المثال نفسه تحليل تركيبي. **التوصية:** اعتماد Pattern هذا عند أي تجربة لاحقة.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

| المرشّح | المسؤول / maintainer | أمر التثبيت أو الاكتشاف الرسمي | الترخيص | تاريخ الصيانة | توافق OpenCode V2 | بصمة الصلاحيات | الحالة |
|---|---|---|---|---|---|---|---|
| OpenCode V2 native | OpenCode | `opencode mcp add ...` / `.opencode/skills/<id>/SKILL.md` | n/a | v2.4.2 محليًا (داخلي) |原生 موثّق | `skill` و`<server>_<tool>` و`{env:NAME}` | stable |
| `vercel-labs/skills` + skills.sh | Vercel Labs | `npx skills add vercel-labs/agent-skills` | MIT | 2026-11-30 | `.agents/skills/` موثّق | telemetry + كتابة مجلدات + lock hash | stable |
| `anthropics/skills` | Anthropic | `/plugin marketplace add anthropics/skills` (Claude Code) | جزئي: «many skills Apache 2.0»؛ جذر المستودع بلا LICENSE | 2026-11-16 | القالب متوافق؛ `/plugin` **غير موثّق** | بلا إعلان صلاحيات في frontmatter | stable (تعليمي) |
| `modelcontextprotocol/servers` | MCP steering group / Anthropic | `npx -y @modelcontextprotocol/server-memory`، `uvx mcp-server-git` | Apache-2.0 للمساهمات الجديدة + MIT للقائم؛ Filesystem MIT | 2026-11-27 (v2.6.0) | `mcp.servers` + stdio/HTTP | allowed dirs، `--read-only`، قيد Windows | stable (مرجعي، ليس للإنتاج) |
| MCP Inspector | MCP project | `npx @modelcontextprotocol/inspector --cli` | انتقال MIT → Apache-2.0، وثائق CC-BY-4.0 | 2026-11-27 (v2.17.0) | أداة خارجية عبر `npx` | تخزين الأسرار في keychain أو `secrets.json` | stable؛ `mcpdo` experimental |
| Official MCP Registry | Registry WG / Radoslav Dimitrov (Stacklok) | `registry.modelcontextprotocol.io`؛ نشر عبر `mcp-publisher` | Apache-2.0/MIT/CC-BY-4.0 انتقالي | 2026-11-30 | discovery فقط؛ الاستهلاك التلقائي **غير موثّق** | OSV.dev + إثبات ملكية namespace | preview |

- **الحقائق المؤكدة:** كل تاريخ صيانة مأخوذ من أحدث commit في الفرع الافتراضي عبر GitHub API عند الوصول في 2026-11-30، ما لم يُذكر خلاف ذلك.
- **التحليل:** التنوّع في التراخيص وآليات الصلاحيات يعني أن القرار لا يجب أن يُبنى على «مستودع رسمي» وحده؛ يجب فحص الترخيص لكل حزمة على حدة.
- **التوصية:** احتفظ بهذا الجدول كمدخل تقييم أولي، وليس كقائمة سماح نهائية.

## 8. التحليل التقني (Technical Analysis)

### 8.1 المقدمة
المشكلة: إضافة قدرات قابلة لإعادة الاستخدام إلى وكيل برمجي دون حشو كل prompt. المهارات (`SKILL.md`) تُحمّل عند الطلب، وخوادم MCP تقدّم tools/prompts/resources/instructions consume سياق النموذج.

### 8.2 البنية التقنية
```text
OpenCode V2
├── Skills → discovery sources → ID by path → skill tool (exact ID) → SKILL.md + supporting files
└── MCP    → mcp.servers → local stdio | remote Streamable HTTP
              └── Code Mode (default) → tools.<server>_<tool> → permissions
```

### 8.3 المفاهيم الأساسية
- `SKILL.md`: ملف تعليمات مع frontmatter؛ `description` تجعل المهارة Advertising للنموذج.
- `skill ID`: مشتق من المسار، case-sensitive، وليس من `name`.
- `Code Mode`: تجميع أدوات الخادم في `tools.<server>...`؛ يُعطّل بـ `codemode: false`.
- `protocol: auto|legacy|2026-07-28`: مراجعة MCP التي يتفاوض عليها OpenCode.
- `computedHash`/`commit`: آلية تثبيت مقفل في `skills-lock.json`.

### 8.4 آلية العمل الداخلية
1. يجمع OpenCode مصفوفات `skills` من كل `opencode.json(c)` ويبحث في المسارات المعتمدة.
2. يعرض للنموذج ID وname وdescription فقط، دون متن `SKILL.md`.
3. يستدعي النموذج أداة `skill` بمعرّف دقيق؛ تُنفّذ قاعدة `skill` permission قبل التحميل.
4. يبدأ عميل MCP الخوادم المحلية أو يتصل بالبعيدة، يفحص المراجعة، ثم يسرد الأدوات؛ تُطبّق قواعد الأسماء المُطبّعة.
5. قواعد `permissions` تعمل بالترتيب والأخيرة المطابقة تسود.

### 8.5 أمثلة عملية
```sh
# Skills Discovery داخل OpenCode
# .opencode/skills/<id>/SKILL.md ثم تحميلها بـ @<id>

# تثبيت مهارة من مستودع عام ( لم يُنفّذ في هذه الجولة )
DISABLE_TELEMETRY=1 npx skills add vercel-labs/agent-skills

# تسجيل خادم محلي ( لم يُنفّذ في هذه الجولة )
opencode mcp add everything -- npx -y @modelcontextprotocol/server-everything
```

### 8.6 المزايا والعيوب

| العنصر | الميزة الموثّقة | القيد الموثّق |
|---|---|---|
| Skills الأصلية | تحميل عند الطلب، تحكّم `allow/ask/deny` | تكرار ID يعني overrides صامتًا |
| `skills` CLI | يثبّت في `.agents/skills/` الذي يفهمه V2 | Node 22.20+، telemetry افتراضيًا |
| `anthropics/skills` | قالب مرجعي واضح | أوامر `/plugin` خاصة بـ Claude Code؛ ترخيص جزئي |
| Reference servers | أوامر بسيطة وتغطية واسعة | تحذير صريح: تعليمية، ليست للإنتاج |
| Filesystem | `--read-only` و`--read-only-dir` | سباق junction على Windows؛ Node 24+ |
| Registry | discovery مركزي وفحص OSV.dev | preview؛ GA **غير موثّق** |

### 8.7 المقارنة مع البدائل
محور المقارنة: «تكلفة السياق مقابل ثبات الحالة وسهولة التثبيت». Skills تُحمّل عند الطلب وتظهر للنموذج كـ ID ووصف فقط؛ أدوات MCP تُسرد وتستهلك سياقًا أكبر حسب وثائق OpenCode. `skills` CLI يوفّر تثبيتًا مقفلًا مقابل telemetry وكتابة مجلدات؛ نسخ قالب `SKILL.md` محليًا يوفّر أقصى تحكّم مقابل فقدان تحديثات المصدر. كل حكم مدعوم بمصدر في القسم 10.

### 8.8 اعتبارات الإنتاج
- ابدأ بـ `disabled: true` و`--read-only`، ثم اختبر بـ MCP Inspector قبل التفعيل.
- استخدم `{env:NAME}` للأسرار و`--frozen-lockfile` عند استعادة المهارات.
- افحص تضارب معرّفات Skills قبل تفعيل مصدر جديد لأن الأولوية للمصدر المسجّل لاحقًا.
- راقب إشارات الصيانة: أقرب تحديثات مرصودة في 2026-11-30 لـ `vercel-labs/skills` وRegistry.
- لا توجد سياسة ترقية طويلة الأمد موثّقة لـ Registry بعد v0.1؛ GA **غير موثّق**.

### 8.9 الآثار الأمنية
- OpenCode V2: `skill` permission بـ `deny` يخفي المهارات ويرفض تحميلها؛ `ask` يطلب موافقة؛ أدوات MCP تُقيّد بأسماء `<server>_<tool>`.
- Filesystem: يرفض NTFS alternate data stream وأسماء الأجهزة المحجوزة على Windows، ويوثّق أن عملية محلية ثانية تملك حق الكتابة داخل مجلد مسموح قد تستبدل مجلدًا أصل بـ junction بين التحقق والفتح؛ الخادم يقلّص النافذة دون إغلاقها. التوصية الرسمية: لا تسمح بمجلدات يستطيع طرف محلي غير موثوق الكتابة فيها. تحذير إضافي: hard link داخل مجلد مسموح قد ي改写 ملف له اسم خارج المجلد.
- Inspector: الأسرار في `~/.mcp-inspector/secrets.json` غير مشفّرة عند غياب keychain.
- `skills` CLI: telemetry افتراضيًا، ويُعطّل بـ `DISABLE_TELEMETRY=1` أو `DO_NOT_TRACK=1`؛ `GITHUB_TOKEN` اختياري.
- Registry: فحص OSV.dev وإثبات ملكية namespace موثّقان؛ أي ادعاء بوجود CVE محدد أو حادثة أمنية معيّنة **غير موثّق** لأنه لم يرد في المصادر المفتوحة هنا.
- لم يُثبّت أو يُشغّل أي خادم أو مهارة في هذه الجولة.

### 8.10 موارد التعلّم
- وثائق OpenCode الرسمية: Skills وMCP servers (القسم 10).
- READMEs الرسمية للمستودعات الستة في القسم 7 ووثيقتا `docs/agents.md` و`docs/troubleshooting.md`.
- `technology-intelligence/references/platform-notes.md` و`manual-execution.md` و`research-standard.md` كمراجع تنفيذ داخلية.
- لم يُفتح `agentskills.io/specification` مباشرة في هذه الجولة؛ أي تفصيل داخلي关于 المواصفة **غير موثّق**.

## 9. التوصيات (Recommendations)

### الحكم
- **التقييم:** HIGH PRIORITY (للمسار الأصلي + `skills` CLI + Inspector)
- **السبب:** OpenCode V2 يدعم المسارات محليًا، والمصادر الرسمية تُظهر صيانة حديثة، وبصمة الصلاحيات قابلة للضبط.
- **الدليل:** روابط القسم 10.
- **المخاطر / القيود:** مخططات تثبيت خاصة بـ Claude Code؛ ترخيص جزئي؛ قيود Windows في Filesystem؛ حالة Registry preview.
- **الخطوة التالية:** تجربة غير مُثبّتة لاحقًا: قالب `SKILL.md` محلي + خادم للقراءة فقط عبر Inspector. لم يُنفّذ شيء في هذه الجولة.

### 9.1 OpenCode V2 native configuration
- **Finding:** Skills + `mcp.servers` | **Rating:** HIGH PRIORITY
- **Reason:** الشرط الأساسي لكل اكتشاف آخر وموثّق في وثائق المنتج.
- **Evidence:** [Skills](https://opencode.ai/docs/skills/)، [MCP servers](https://opencode.ai/docs/mcp-servers/).
- **Risk:** المقتطفات القديمة بـ `enabled` أو `mcp.<name>` **غير موثّق** للتوافق مع V2.
- **Next action:** اعتماد `mcp.servers` و`disabled` و`skill` permissions في أي إعداد مستقبلي.

### 9.2 `vercel-labs/skills`
- **Finding:** `npx skills add vercel-labs/agent-skills` | **Rating:** HIGH PRIORITY
- **Reason:** يتقاطع مع `.agents/skills/` الذي يفهمه V2 ويوفّر تثبيتًا مقفلًا بـ hash وcommit.
- **Evidence:** [skills](https://github.com/vercel-labs/skills)، [agents.md](https://raw.githubusercontent.com/vercel-labs/skills/main/docs/agents.md).
- **Risk:** Node 22.20+؛ telemetry افتراضيًا؛ عدد الوكلاء الإضافي **غير موثّق**.
- **Next action:** تعطيل telemetry وتثبيت commit معروف عند الحاجة فقط.

### 9.3 MCP Inspector
- **Finding:** `@modelcontextprotocol/inspector` v2.17.0 | **Rating:** HIGH PRIORITY
- **Reason:** يسمح بالتحقق من الخادم قبل توصيله بالوكيل.
- **Evidence:** [inspector](https://github.com/modelcontextprotocol/inspector)، [commit](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1).
- **Risk:** تخزين الأسرار غير المشفر بلا keychain؛ `mcpdo` experimental.
- **Next action:** فحص مسار تخزين الأسرار على Windows أولًا.

### 9.4 MCP reference servers / Filesystem
- **Finding:** `modelcontextprotocol/servers` v2.6.0 | **Rating:** MEDIUM PRIORITY
- **Reason:** نقطة بداية تعليمية ممتازة، لكن المستودع يحذّر من استخدامه للإنتاج.
- **Evidence:** [servers](https://github.com/modelcontextprotocol/servers)، [filesystem README](https://raw.githubusercontent.com/modelcontextprotocol/servers/main/src/filesystem/README.md).
- **Risk:** قيد junction على Windows؛ Node 24+؛ ترخيص مختلط.
- **Next action:** قراءة فقط داخل مجلد معروف إذا أُجريت تجربة لاحقة.

### 9.5 Official MCP Registry
- **Finding:** Registry preview | **Rating:** MEDIUM PRIORITY
- **Reason:** أفضل دليل مركزي، لكن الحالة preview وتاريخ GA **غير موثّق**.
- **Evidence:** [registry README](https://raw.githubusercontent.com/modelcontextprotocol/registry/main/README.md)، [site](https://registry.modelcontextprotocol.io/).
- **Risk:** breaking changes أو data resets محتملة؛ الاستهلاك التلقائي في V2 **غير موثّق**.
- **Next action:** متابعة دورية دون الاعتماد عليه كقائمة سماح.

### 9.6 `anthropics/skills`
- **Finding:** مرجع قوالب | **Rating:** MEDIUM PRIORITY
- **Reason:** قالب `SKILL.md` واضح، لكن أوامره مبنية على Claude Code.
- **Evidence:** [anthropics/skills](https://github.com/anthropics/skills)، [repo API](https://api.github.com/repos/anthropics/skills).
- **Risk:** ترخيص جذر المستودع **غير موثّق** (API: `license: null`)؛ `/plugin` مع V2 **غير موثّق**.
- **Next action:** نسخ قالب محلي وفحص ترخيص كل مهارة على حدة.

## 10. المصادر (Sources)

- [Skills — OpenCode docs](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a (وثيقة حيّة)، وُصول 2026-11-30.
- [MCP servers — OpenCode docs](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر n/a (وثيقة حيّة)، وُصول 2026-11-30.
- [anthropics/skills](https://github.com/anthropics/skills) — Anthropic، نُشر n/a، وُصول 2026-11-30.
- [anthropics/skills repository API](https://api.github.com/repos/anthropics/skills) — GitHub API / Anthropic، نُشر n/a (بيانات repo، `pushed_at` 2026-11-16)، وُصول 2026-11-30.
- [latest commit: anthropics/skills](https://api.github.com/repos/anthropics/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-16، وُصول 2026-11-30.
- [anthropics/skills root contents API](https://api.github.com/repos/anthropics/skills/contents/) — GitHub API، نُشر n/a، وُصول 2026-11-30 (لا يوجد `LICENSE` في الجذر).
- [vercel-labs/skills](https://github.com/vercel-labs/skills) — Vercel Labs، نُشر n/a، وُصول 2026-11-30.
- [Supported agents — skills docs](https://raw.githubusercontent.com/vercel-labs/skills/main/docs/agents.md) — Vercel Labs، نُشر n/a، وُصول 2026-11-30.
- [Troubleshooting and configuration](https://raw.githubusercontent.com/vercel-labs/skills/main/docs/troubleshooting.md) — Vercel Labs، نُشر n/a، وُصول 2026-11-30.
- [Skills for OpenCode — skills.sh](https://skills.sh/agent/opencode) — skills.sh / Vercel، نُشر n/a، وُصول 2026-11-30.
- [vercel-labs/skills repository API](https://api.github.com/repos/vercel-labs/skills) — GitHub API / Vercel Labs، نُشر n/a (`pushed_at` 2026-11-30، `license` MIT)، وُصول 2026-11-30.
- [latest commit: vercel-labs/skills](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.
- [Model Context Protocol servers](https://raw.githubusercontent.com/modelcontextprotocol/servers/main/README.md) — MCP steering group / Anthropic، نُشر n/a، وُصول 2026-11-30.
- [Filesystem MCP Server README](https://raw.githubusercontent.com/modelcontextprotocol/servers/main/src/filesystem/README.md) — MCP project، نُشر n/a، وُصول 2026-11-30.
- [latest commit: modelcontextprotocol/servers](https://api.github.com/repos/modelcontextprotocol/servers/commits?per_page=1) — GitHub API، نُشر 2026-11-27 (v2.6.0)، وُصول 2026-11-30.
- [MCP Inspector README](https://raw.githubusercontent.com/modelcontextprotocol/inspector/main/README.md) — MCP project، نُشر n/a، وُصول 2026-11-30.
- [latest commit: modelcontextprotocol/inspector](https://api.github.com/repos/modelcontextprotocol/inspector/commits?per_page=1) — GitHub API، نُشر 2026-11-27 (v2.17.0)، وُصول 2026-11-30.
- [MCP Registry README](https://raw.githubusercontent.com/modelcontextprotocol/registry/main/README.md) — MCP Registry WG، نُشر n/a (تحديثات 2025-09-08 و2025-10-24)، وُصول 2026-11-30.
- [MCP Registry LICENSE](https://raw.githubusercontent.com/modelcontextprotocol/registry/main/LICENSE) — MCP project، نُشر n/a، وُصول 2026-11-30.
- [Official MCP Registry](https://registry.modelcontextprotocol.io/) — MCP contributors، نُشر n/a، وُصول 2026-11-30.
- [latest commit: modelcontextprotocol/registry](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1) — GitHub API، نُشر 2026-11-30، وُصول 2026-11-30.
- [تقرير Deep السابق](./2026-11-30-mcp-and-skills-discovery.md) — technology-intelligence (داخلي)، نُشر 2026-11-30، وُصول 2026-11-30 (للتحقق من التكرار فقط).
- [platform-notes.md](../../references/platform-notes.md) — technology-intelligence (داخلي)، نُشر n/a، وُصول 2026-11-30 (إصدار OpenCode المحلي v2.4.2).
