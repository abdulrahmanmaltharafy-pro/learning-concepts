# تقرير الاستخبارات التقنية — Deep Research

> الموضوع: OpenCode V2 MCP configuration on Windows | التاريخ: 2026-11-30
> النمط: C — Deep Research (Quick depth) | الحالة العامة: مختلط

## 1. الملخص التنفيذي (Executive Summary)

- **الحقائق المؤكدة:** وثائق OpenCode الرسمية تضع خوادم MCP داخل `mcp.servers.<name>` لا مباشرة تحت `mcp`، وتفرّق بين `type: "local"` (stdio) و`type: "remote"` (Streamable HTTP). النسخة المثبّتة محلياً `v2.4.2`، وأحدث إصدار `stable` منشور هو `v2.4.3` بتاريخ `2026-11-29`.
- **التحليل:** شكل الإعداد موثّق وقابل للتطبيق على Windows عبر `%ProgramData%\opencode` للإعداد النظامي أو `~/.config/opencode/opencode.json(c)` للإعداد العام؛ لكن يوجد تعارض بين دليل MCP وملف `config.json` الذي فتحته، والنسخة المحلية متأخرة إصداراً واحداً عن الأحدث.
- **التوصيات:** `MEDIUM PRIORITY` — اعتمد شكل دليل MCP الرسمي للفهم والتجربة فقط، ولا تُحدّث أو تُنفّذ تغييراً إنتاجياً قبل حل التعارض واختبار `v2.4.3` في بيئة معزولة.

## 2. أحدث أخبار التقنية (Latest Technology News)

- **الحقائق المؤكدة:** إصدار `v2.4.0` أضاف تفاوض MCP مع أحدث protocol مع fallback إلى `legacy`، وأضاف MCP Events. إصدار `v2.4.3` أصلح مسائل OAuth وconnection pooling ومعالجة الأخطاء特 الخاصة بـ MCP. التواريخ من GitHub Releases API: `v2.4.0` نُشر `2026-11-23`، و`v2.4.3` نُشر `2026-11-29`.
- **التحليل:** وتيرة تغيير MCP مرتفعة خلال أيام قليلة؛ لذلك لا يكفي افتراض أن سلوك `v2.4.2` المحلي مطابق للأحدث.
- **غير موثّق:** الوثائق لا تضع تسمية `stable | beta | preview` صريحة لميزة MCP ذاتها. تصنيف `stable` هنا ينطبق على الإصدار (لأن `prerelease: false`) وليس على الميزة.

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

لا ينطبق هذا القسم على الموضوع؛ التقرير مقصور على أداة OpenCode وإعداد MCP، ولا يتناول قدرات النماذج أو أدلة أدوات الذكاء الاصطناعي الأخرى.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

- **الحقائق المؤكدة:** أدوات الإدارة الرسمية: `opencode mcp add <name> --url ...`، `opencode mcp add <name> -- <command> ...`، `opencode mcp list`، `opencode mcp auth <name>`، `opencode mcp logout <name>`، و`/mcps` داخل التطبيق. كذلك `opencode debug paths config` يطبع مسار الإعداد المحلي.
- **التحليل:** على Windows، هذه الأوامر هي نقطة التحقق العملية قبل تعديل أي ملف؛ لكن هذا التقرير read-only ولم ينفّذ أياً منها.
- **التوصيات:** ابدأ بـ `opencode mcp list` و`opencode debug paths config` في جلسة تجريبية لتأكيد المسار والاتصال قبلBookmark أي config.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

- **الحقائق المؤكدة:** الإعداد `JSON` أو `JSONC` مع `$schema: "https://opencode.ai/config.json"`. خادم local يعمل عبر stdio بـ `command` كمصفوفة؛ خادم remote يتطلب `url` مطلقاً عبر Streamable HTTP. قيمة `protocol` هي `auto` (افتراضي)، `legacy`، أو `2026-07-28`. وثائق التثبيت تقول: "Windows package managers are not supported"، وتOURNAL توفر CLI بصيغة `opencode-windows-x64.zip` / `opencode-windows-arm64.zip` / baseline، وDesktop بصيغة `.exe`.
- **التحليل:** في `auto` يفحص OpenCode البروتوكول الأحدث أولاً ثم يعود إلى `initialize` التقليدي؛ هذا مفيد للتوافق لكنه قد يضيف زمن انتظار قصيراً لخادم local قديم لا يستجيب للطلبات غير المعروفة.
- **غير موثّق:** لا توجد في المصادر المفتوحة تفاصيل خاصة بـ Windows McN كيفية معالجة stdio أو أذونات OAuth محلياً beyond ما ورد في دليل MCP العام.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

- **الحقائق المؤكدة:** استخدم `{env:NAME}` داخل سلاسل JSON للتعويض؛ لا تُوسّع تعابير مثل `$NAME`. ضع الأسرار في environment variables أو headers بدلاً من ملف الإعداد. استخدم `disabled: true` لإبقاء الخادم مُعرّفاً دون اتصال. اضبط `mcp.timeout.{startup,catalog,execution}` بالمللي ثانية مع تجاوز لكل خادم. استخدم `mcp.use` في `policies` لحظر خادم بالاسم، و`context7_*` أو `opencode_read_mcp_resource` في `permissions` للتحقق الدقيق.
- **التحليل:** الفصل بين `disabled` و`enabled` مهم؛ الدليل says استخدم `disabled` وليس حقل `enabled`. كما أن Code Mode هو الافتراضي (`codemode: true`)، و`codemode: false` يُظهر الأدوات مباشرة.
- **التوصيات:** ابدأ بأقل عدد من الخوادم لأن أدوات MCP تستهلك model context according to the official guide.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

- **الحقائق المؤكدة:** مستودع `anomalyco/opencode` عام، مرخّص `MIT`، ويُظهر إصدارات متكررة؛ أحدث إصدار فتحتاه `v2.4.3` بتاريخ `2026-11-29`. المنصات تشمل Windows melalui standalone CLI zips وDesktop installer.
- **التحليل:** إشارة الصيانة إيجابية من حيث تواتر الإصدارات، لكنها وحدها لا تثبت استقرار كل حقل في `config.json`.
- **القيود:** لم أفحص advisory أو CVE محدداً؛ الادعاء بعدم وجود ثغرات `غير موثّق`.

## 8. التحليل التقني (Technical Analysis)

### 8.1 المقدمة

OpenCode V2 يربط خوادم Model Context Protocol ليكشف tools وprompts وresources وinstructions للوكيل. المشكلة التي تحلها هي توحيد而且在 التكوين عبر安全阀 local وremote مع وإدارة المصادقة والصلاحيات.

### 8.2 البنية التقنية

| الطبقة | العنصر | الحالة |
|---|---|---|
| ملف الإعداد | `opencode.json(c)` في project / global / system | موثّق |
| السجل | `mcp.servers.<unique-name>` | موثّق؛ V2 لا يضع الأسماء مباشرة تحت `mcp` |
| Local | `type`, `command`, `cwd`, `environment`, `disabled`, `codemode`, `timeout`, `protocol`, `pool` | موثّق من دليل MCP |
| Remote | `type`, `url`, `headers`, `oauth`, `disabled`, `codemode`, `timeout`, `protocol`, `pool` | موثّق من دليل MCP |
| الافتراضات | `mcp.timeout.{startup,catalog,execution}` | موثّق |
| Windows | `%ProgramData%\opencode` systemside، `~/.config/opencode` global، `opencode.json(c)` أو `.opencode/opencode.json(c)` project | موثّق من Config guide |

### 8.3 المفاهيم الأساسية

- `stdio`: نقل MCP محلي يبدأه OpenCode كعملية command.
- `Streamable HTTP`: نقل MCP عن بُعد يتطلب `url` مطلقاً.
- `codemode`: يجمع أدوات الخادم تحت مسار tools بدلاً من إظهارها مباشرة؛ الافتراضي `true`.
- `pool`: يشارك اتصالاً واحداً بين directories متطابقة الإعداد؛ الافتراضي `false`، ويقتصر على بروتوكول `2026-07-28`.

### 8.4 آلية العمل الداخلية

1. يقرأ OpenCode ملفات الإعداد بالترتيب: global ← project direct ← system (والنظام أعلى أولوية).
2. ينشئ اتصالاً تلقائياً لكل خادم غير `disabled`.
3. يفحص البروتوكول الأحدث في وضع `auto` ثم يرجع إلى `legacy` عند الحاجة.
4. يكتشف الأدوات والـ prompts والـ resources، ويطبّق الصلاحيات والسياسات.
5. يضيف instructions الخادم إلى system prompt when permitted.

### 8.5 أمثلة عملية

Local server on Windows (example from official docs, not executed here):

```jsonc title="opencode.jsonc"
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "everything": {
        "type": "local",
        "command": ["npx", "-y", "@modelcontextprotocol/server-everything"],
        "environment": { "MCP_API_KEY": "{env:MCP_API_KEY}" }
      }
    }
  }
}
```

Remote server with header credential only:

```jsonc title="opencode.jsonc"
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "context7": {
        "type": "remote",
        "url": "https://mcp.context7.com/mcp",
        "oauth": false,
        "headers": { "CONTEXT7_API_KEY": "{env:CONTEXT7_API_KEY}" }
      }
    }
  }
}
```

### 8.6 المزايا والعيوب

| الجانب | الميزة | القيد |
|---|---|---|
| Local stdio | تحكم كامل في command وcwd وenvironment | يعتمد على توفر الأداة محلياً على Windows |
| Remote HTTP | OAuth/PKCE وإدارة مركزية | يتطلب شبكة وثقة في endpoint |
| Code Mode | تنظيم أفضل للأدوات | قد يخفي الأدوات عن native tool list |
| Auto protocol | توافق مع خوادم قديمة وحديثة | زمن انتظار إضافي محتمل عند startup |

### 8.7 المقارنة مع البدائل

- `local` مقابل `remote`: choice depends on是否需要 عملية محلية أو endpoint بعيد؛ كلاهما موثّق رسمياً.
- `codemode: true` مقابل `false`: الأول افتراضي ويجمع الأدوات، الثاني يُبقيها مباشرة؛ لا يدعم الدليل ادعاء تفوق مطلق لأحدهما.
- `protocol: "auto"` مقابل `"legacy"`: `auto` يتفاوض، `legacy` يتخطى الفحص؛ استخدم `legacy` فقط لخادم معروف بأنه أقدم من `2026-07-28`.

### 8.8 اعتبارات الإنتاج

- راقب ترتيب config على Windows لأن system config يتجاوز project وglobal.
- استخدم `opencode mcp list` و`/mcps` للتحقق من حالة الاتصال دون تغيير الإعداد.
- النسخة المحلية `v2.4.2` والأحدث `v2.4.3`؛ أي ترقية يجب أن تسبقها تجربة على إعداد نسخة احتياطية.

### 8.9 الآثار الأمنية

- OAuth مفعل افتراضياً للخوادم البعيدة، مع PKCE وتخزين بيانات الاعتماد خارج project config.
- `mcp.use` في `policies` يحذف الخادم المرفوض regardless of how it was configured.
- `_meta["ai.opencode/sessionID"]` يُرسل للخادم كمعامل ارتباط فقط؛ الوثائق تقول صراحة لا تستخدمه وحده للمصادقة أو التفويض.
- لا يوجد تنبيه أمني محدد في المصادر التي فتحتها؛ أي استنتاج بعدم وجود CVE `غير موثّق`.

### 8.10 موارد التعلّم

- [MCP servers](https://opencode.ai/docs/mcp-servers/) — الدليل الرسمي للشكل الحالي.
- [Config](https://opencode.ai/docs/config/) — المسارات والأولويات.
- [Config schema](https://opencode.ai/config.json) — مرجع صيغة JSON Schema، مع تعارض موثّق أدناه.
- [Policies](https://opencode.ai/docs/policies/) — `mcp.use`.
- [Releases API](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — تاريخ وت状态码 الإصدار.

### 8.11 تعارض المصادر (Conflict note)

- **الحقائق المؤكدة:** دليل `MCP servers` وصفحة `Config` يستخدمان `disabled` و`codemode` و`protocol` و`pool` و`oauth` بـ snake_case. ملف `config.json` الذي فتحته في `2026-11-30` يعرض تعريفات أقدم: `enabled`، `timeout` كرقم واحد، OAuth بصيغة `clientId/callbackPort/redirectUri`، ولا يحتوي `disabled` أو `codemode` أو `pool` أو `protocol`.
- **التحليل:** لا يمكن الجزم أي تمثيل هو الصحيح runtime للنسخة `v2.4.2` من هذه المصادر وحدها. اعتمد الدليل للقراءة، واعتبر حقول schema المتعارضة `غير موثّق` للتطبيق الحالي.
- **التوصيات:** تحقق بـ `opencode debug paths config` وواجهة `/mcps` في بيئة تجريبية قبل كتابة أي حقل.

## 9. التوصيات (Recommendations)

### الحكم

- التقييم: **MEDIUM PRIORITY**
- السبب: إعداد MCP موثّق رسمياً وذو أثر مباشر على سير العمل، لكنه مرتبط بإصدار حديث وتعارض Config/schema.
- الدليل: [MCP servers](https://opencode.ai/docs/mcp-servers/)، [Config](https://opencode.ai/docs/config/)، [Releases API v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3).
- المخاطر / القيود: النسخة المحلية `v2.4.2` ليست الأحدث؛ تواريخ نشر صفحات الوثائق `غير موثّق`؛ لا تحقق runtime؛ لا تفاصيل Windows-specific MCP `غير موثّق`.
- الخطوة التالية: تجربة قراءة فقط للتحقق من المسار والحقول في جلسة منفصلة، ثم متابعة الإصدار `v2.4.3`؛ لا تثبيت ولا adoption ولا تعديل إنتاجي.

### Evidence ledger (مختصر)

| Source | Publisher | Publication / release | Status | Compatibility / platform | Pricing / license | Maintenance signal | Limitations | Mark |
|---|---|---|---|---|---|---|---|---|
| [MCP servers](https://opencode.ai/docs/mcp-servers/) | OpenCode | نُشر `غير موثّق`، وُصول `2026-11-30` | feature status `غير موثّق` | OpenCode V2؛ Windows عبر config عام/nظامي | n/a في الصفحة | مرتبط بإصدارات `v2.4.0` و`v2.4.3` | تعارض مع config.json | موثّق للشكل العام |
| [Config](https://opencode.ai/docs/config/) | OpenCode | نُشر `غير موثّق`، وُصول `2026-11-30` | n/a | Windows system dir `%ProgramData%\opencode` | n/a | n/a | لا يشرح MCP بالتفصيل | موثّق للمسارات |
| [Config schema](https://opencode.ai/config.json) | OpenCode | نُشر `غير موثّق`، وُصول `2026-11-30` | n/a | JSON Schema | n/a | n/a | تعريفات قديمة/meta conflict | `غير موثّق` للتطبيق الحالي |
| [Releases API v2.4.3](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) | GitHub / anomalyco | نُشر `2026-11-29` | `stable` (`prerelease: false`) | Windows assets متوفرة | MIT حسب المستودع | published_at `2026-11-29` | لا يصنّف ميزة MCP | موثّق للإصدار |
| [Repository](https://github.com/anomalyco/opencode) | GitHub / anomalyco | نُشر `غير موثّق`، وُصول `2026-11-30` | public | Windows + macOS + Linux | MIT | release cadence عالية | stars ليست مقياس جودة | موثّق للترخيص |
| `technology-intelligence/references/platform-notes.md` | محلي | نُشر `غير موثّق`، وُصول `2026-11-30` | installed `v2.4.2` | Windows environment | n/a | n/a | مصدر محلي وليس官方文档 | موثّق للنسخة المحلية |

## 10. المصادر (Sources)

- [MCP servers](https://opencode.ai/docs/mcp-servers/) — OpenCode، نُشر `غير موثّق (صفحة غير مؤرخة)`، وُصول `2026-11-30`
- [Config](https://opencode.ai/docs/config/) — OpenCode، نُشر `غير موثّق (صفحة غير مؤرخة)`، وُصول `2026-11-30`
- [CLI](https://opencode.ai/docs/cli/) — OpenCode، نُشر `غير موثّق (صفحة غير مؤرخة)`، وُصول `2026-11-30`
- [Policies](https://opencode.ai/docs/policies/) — OpenCode، نُشر `غير موثّق (صفحة غير مؤرخة)`، وُصول `2026-11-30`
- [Intro / install](https://opencode.ai/docs/) — OpenCode، نُشر `غير موثّق (صفحة غير مؤرخة)`، وُصول `2026-11-30`
- [Config schema](https://opencode.ai/config.json) — OpenCode، نُشر `غير موثّق (ملف غير مؤرخ)`، وُصول `2026-11-30`
- [Release v2.4.3 API](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.3) — GitHub / anomalyco، نُشر `2026-11-29`، وُصول `2026-11-30`
- [Release v2.4.2 API](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.4.2) — GitHub / anomalyco، نُشر `2026-11-26`، وُصول `2026-11-30`
- [Releases list](https://github.com/anomalyco/opencode/releases) — GitHub / anomalyco، نُشر `غير موثّق (صفحة قائمة)`، وُصول `2026-11-30`
- [Repository](https://github.com/anomalyco/opencode) — GitHub / anomalyco، نُشر `غير موثّق (صفحة مستودع)`، وُصول `2026-11-30`
- `technology-intelligence/references/platform-notes.md` — محلي، نُشر `غير موثّق`، وُصول `2026-11-30`
