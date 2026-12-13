# تقرير الاستخبارات التقنية — Trend Analysis

> الموضوع: OpenCode | الفترة: 2026-11-16 → 2026-11-30
> النمط: Trend Analysis | التاريخ: 2026-11-30 | فحص التكرار: تم — لا يوجد تقرير اتجاه أو ملاحظة `knowledge/trends/` سابقة عن OpenCode؛ استُخدم [Daily Radar 2026-11-30](../daily/2026-11-30-daily-radar.md) و[Deep Research 2026-11-30](../deep-research/2026-11-30-agent-skills.md) كملاحظات سابقة، وفُحص `knowledge/INDEX.md`.
> التوقيت: التواريخ من المصادر الرسمية بصيغة UTC؛ والتقرير السابق ذكر التوقيت المحلي UTC+03:00.
> ضبط النطاق: تُقاس الاتجاهات على محور واحد في كل مرة — تواريخ إصدارات `anomalyco/opencode` الأساسية، أو واجهة Desktop، أو طبقة Skills/MCP، أو نشاط المستودع. لا يُستخدم عددStars ولا عدد تنزيلات الأصول كدليل على الجودة أو التبني.

## 1. الملخص التنفيذي (Executive Summary)

- **الحالة العامة: STABLE** لتواتر الإصدارات الأساسية وصيانة المستودع. و**EMERGING** لعرض **Automations** في Desktop ولإضافة الموافقة لكل إصدار عند تحميل skill من MCP؛ و**baseline** لكلّ من وثائق Skills والواجهات المشروطة بـ flags.
- **أقوى دليلين بتاريخيهما:** (1) أربع ملاحظات مؤرخة لإصدارات `stable` في 2026-11-18 و2026-11-23 و2026-11-26 و2026-11-29 من [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8)، مع تأكيد صفحات changelog الرسمية لتواريخ 2026-11-23 و2026-11-26 و2026-11-29؛ (2) [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2) المؤرخ 2026-11-26 يذكر سلوك Automations بعد فشل تشغيل، ثم [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) المؤرخ 2026-11-29 يشحن عرض Automations في Desktop — ملاحظتان على نفس المحور.
- **ما لا يمكن تأكيده:** لا توجد مقاييس تبني أو حالات استخدام إنتاجي مؤكدة من مصادر رسمية، ولا تاريخ نشر لصفحة [Skills](https://opencode.ai/docs/skills/)، ولا تاريخ توفر افتراضي موثّق للقدرات الواقعة خلف `codemode_agents` و`machines` و`experimental["session-find"]`، ولا تقارير أسبعية سابقة تسبق 2026-11-16. لذلك تُسجَّل هذه البنود كـ `غير موثّق` أو `baseline established` ولا يُستنتج منها اتجاه.

## 2. أحدث أخبار التقنية (Latest Technology News)

| التاريخ | الملاحظة | القيمة الموثّقة | المصدر | التقرير السابق |
|---|---|---|---|---|
| 2026-11-16 | نُشر إصدار `process-daemon-v0.6.0` | `v0.6.0`، `draft: false`، `prerelease: false`؛ خط إصدار منفصل لا يُخلط مع محور OpenCode الأساسي | [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) | — |
| 2026-11-17 | نُشر إصدار `v1.19.6` | `v1.19.6`، `draft: false`، `prerelease: false`؛ خط أقدم، يُسجَّل للسياق الزمني فقط | [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) | — |
| 2026-11-18 | نُشر إصدارا `v2.3.1` و`v2.3.2` | إصداران `stable` في اليوم نفسه | [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) | — |
| 2026-11-23 | نُشر `v2.4.0` و`v2.4.1`؛ changelog يؤرخ `v2.4.1` بيوم 2026-11-23 | إصداران `stable`؛ واجهة Extensions تضيف إنشاء automations عبر `ctx.experimental.automation` | [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8)؛ [changelog v2.4.1](https://opencode.ai/changelog/v2.4.1) | — |
| 2026-11-26 | نُشر `v2.4.2`؛ changelog يذكر أن automations تستمر بعد فشل تشغيل، وأن إرسال رسالة إلى جلسة مؤرشفة يفك أرشفتها بما يشمل skills | `stable`؛ تاريخ النشر الرسمي 2026-11-26 | [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2)؛ [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) | [Deep Research](../deep-research/2026-11-30-agent-skills.md) سجّل تثبيتًا محليًا بالإصدار `v2.4.2` |
| 2026-11-29 | نُشر `v2.4.3`؛ عرض **Automations** في Desktop، وموافقة لكل إصدار عند تحميل skill من MCP، و`context.tool.call`، وواجهات خلف flags | `stable`، `draft: false`، `prerelease: false`، `immutable: true` | [Release v2.4.3](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3)؛ [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) | [Daily Radar](../daily/2026-11-30-daily-radar.md) |
| 2026-11-30 | بيانات المستودع عند الوصول: `pushed_at = 2026-11-30T14:40:00Z`، و`updated_at = 2026-11-30T14:36:24Z` | نشاط push في اليوم نفسه؛ التقرير السابق سجّل `pushed_at = 2026-11-30T13:49:08Z` | [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) | [Daily Radar](../daily/2026-11-30-daily-radar.md) |
| 2026-11-30 | فُتحت صفحة وثائق Skills دون تاريخ نشر أو حالة إصدار صريحة | `n/a` للتاريخ؛ الحالة موثّقة لمحتوى الصفحة عند الوصول | [Skills docs](https://opencode.ai/docs/skills/) | [Deep Research](../deep-research/2026-11-30-agent-skills.md) |

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

توضيح: تغيّر `GPT-6.2 System Prompt` المذكور في changelog v2.4.2 المؤرخ 2026-11-26 هو تعديل في نظام الرسائل الخاص بنماذج GPT-6.2 داخل OpenCode، وليس أداة ذكاء اصطناعي جديدة؛ لذلك لا يُعدّ عنصرًا في هذا القسم.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

### OpenCode core release cadence — STABLE

- **الحقائق المؤكدة:** GitHub API يعرض تواريخ نشر `v2.3.1` و`v2.3.2` في 2026-11-18، و`v2.4.0` و`v2.4.1` في 2026-11-23، و`v2.4.2` في 2026-11-26، و`v2.4.3` في 2026-11-29؛ كلها `draft: false` و`prerelease: false`. صفحات changelog الرسمية تؤرخ `v2.4.1` في 2026-11-23 و`v2.4.2` في 2026-11-26 و`v2.4.3` في 2026-11-29. صفحة إصدار `v2.4.3` توضح `immutable: true`، ونُشرت في 2026-11-29T19:38:33Z. الترخيص MIT وفق بيانات المستودع عند الوصول في 2026-11-30.
- **التحليل:** أربع ملاحظات مؤرخة على محور الإصدارات تدعم استمرار وتيرة إصدار مستقرة في نطاق 2026-11-18 → 2026-11-29. لا توجد زيادة مطّردة في عدد الإصدارات ولا إعلان إيقاف أو تباطؤ رسمي، لذلك لا تُمنح حالة ACCELERATING أو DECLINING. المقارنة محصورة في محور الإصدارات؛ لا تُقارن بعدد الإعلانات أو بالتبني.
- **الحالة:** موثّق — STABLE (أربع ملاحظات مؤرخة، اثنتان على الأقل مذكورتان صراحةً: 2026-11-23 و2026-11-29).
- **المصادر:** [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) — GitHub، نُشر n/a (بيانات حيّة؛ أحدث عنصر 2026-11-29)، وُصول 2026-11-30؛ [changelog v2.4.1](https://opencode.ai/changelog/v2.4.1) — opencode.ai، نُشر 2026-11-23، وُصول 2026-11-30؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30؛ [Release v2.4.3](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30.

### Desktop Automations view — EMERGING

- **الحقائق المؤكدة:** changelog v2.4.2 المؤرخ 2026-11-26 يذكر أن automations تستمر بعد فشل تشغيل وتُسجَّل الفاشلة ثم يعمل المجدول التالي، ويذكر شروط التوقف. changelog v2.4.3 المؤرخ 2026-11-29 يقول إن عرض **Automations** شُحن في جميع البنى على sidebar وtitlebar وHome، مع عرض الجدولة أو تشغيل الحدث والمجلد والمنشئ والجلسة المستهدفة، وإيقاف مؤقت أو استئناف أو حذف، تحت الرقمين المرجعيين #66393 و#66899. الإصدار `v2.4.3` stable وغير prerelease.
- **التحليل:** ملاحظتان مؤرختان على نفس المحور تدلان على انتقال automations من سلوك خلفي موثّق في 2026-11-26 إلى واجهة تحكم مرئية متاحة في 2026-11-29. هذا توفر فعلي داخل الفترة المتتبعة، لكنه توفر محدود زمنيًا، لذلك الحالة EMERGING وليست ACCELERATING. لا يوجد دليل مؤرخ على معدل استخدام الواجهة.
- **الحالة:** موثّق — EMERGING (2026-11-26 و2026-11-29).
- **المصادر:** [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2) — opencode.ai، نُشر 2026-11-26، وُصول 2026-11-30؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30؛ [Release v2.4.3](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30.

### Skills mechanism — baseline established 2026-11-30

- **الحقائق المؤكدة:** صفحة [Skills](https://opencode.ai/docs/skills/) تشرح عند الوصول في 2026-11-30 اكتشاف `SKILL.md`، ومصفوفة `skills` في `opencode.json(c)`، وكتالوجات HTTP، وأذونات `skill`، دون عرض تاريخ نشر. changelog v2.4.2 المؤرخ 2026-11-26 وchangelog v2.4.3 المؤرخ 2026-11-29 كلاهما يذكران تغييرات تمسّ السكيلات (سلوك الجلسة المؤرشفة؛ إصلاحات ACP الخاصة بأوامر skill).
- **التحليل:** ملاحظتان مؤرختان مذكورتان بخصوص تغييرات تمس السكيلات، لكنهما ليستا تغييرًا في تنسيق `SKILL.md` نفسه، ولا تقيسان التبني. صفحة الوثائق نفسها غير مؤرخة؛ لذلك يُسجَّل **baseline established** بتاريخ الوصول 2026-11-30، ويبقى أي ادعاء عن اتجاه زمني للوثائق أو للتنسيق `غير موثّق`. التثبيت المحلي بالإصدار `v2.4.2` وارد في تقرير سابق كتحقق محلي من ملف، لا كمصدر ويب رسمي.
- **الحالة:** موثّق لمحتوى الصفحة ولتاريخ الوصول؛ **غير موثّق** لاتجاه زمني مستقل.
- **المصادر:** [Skills docs](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30؛ [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2) — opencode.ai، نُشر 2026-11-26، وُصول 2026-11-30؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30؛ [Deep Research](../deep-research/2026-11-30-agent-skills.md).

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

### SDK / Code Mode APIs — EMERGING (baseline, behind flags)

- **الحقائق المؤكدة:** changelog v2.4.2 المؤرخ 2026-11-26 يذكر أن `@opencode/sdk/workerd` يوجّه `alarm()` إلى `opencode.alarm()` لتعليق مساحات العمل البعيدة الخاملة. changelog v2.4.3 المؤرخ 2026-11-29 يذكر أن `OpenCodeWorkerd` (`@opencode/sdk/workerd` و`/effect`) يعرض `fetch` و`password` و`cors` و`workspace` وترقية WebSocket و`imageResizer`، ويضيف `agent()` و`llm()` مع JSON Schema اختياري خلف flag باسم `codemode_agents`، ودعم Windows أصلي خلف `machines`، و`experimental["session-find"]`.
- **التحليل:** ملاحظتان مؤرختان على محور واجهة SDK تدعمان توسيعًا تدريجيًا للسطح البرمجي داخل إصدارات مستقرة. لكن القدرات الجديدة في 2026-11-29 مشروطة بـ flags، ولا يوجد تاريخ توفر افتراضي موثّق؛ لذلك تُسجَّل EMERGING مع علامة baseline ولا يُادَّعى أنها متاحة للجميع.
- **الحالة:** موثّق للتواريخ وللنص الرسمي؛ **غير موثّق** لتاريخ التوفر الافتراضي.
- **المصادر:** [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2) — opencode.ai، نُشر 2026-11-26، وُصول 2026-11-30؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

### anomalyco/opencode — STABLE maintenance activity

- **الحقائق المؤكدة:** المستودع عام، وصفه "The open source coding agent"، والترخيص MIT في بياناته. تاريخ الإنشاء 2025-04-30T20:08:00Z. عند الوصول في 2026-11-30 سجّلت بيانات المستودع `pushed_at = 2026-11-30T14:40:00Z` و`updated_at = 2026-11-30T14:36:24Z`؛ والتقرير السابق سجّل `pushed_at = 2026-11-30T13:49:08Z` و`updated_at = 2026-11-30T14:33:31Z`. أحدث إصدار مرقّم `v2.4.3` نُشر 2026-11-29T19:38:33Z.
- **الحقائق المؤكدة — سجل الأدلة:** الناشر anomalyco؛ تاريخ الإنشاء 2025-04-30؛ تاريخ الوصول 2026-11-30؛ الحالة مستودع غير مؤرشف وغير معطّل؛ التوافق: Desktop وTerminal وSDK وExtensions وفق ملاحظات الإصدار؛ الترخيص MIT؛ إشارة الصيانة: push بتاريخ 2026-11-30؛ القيود: قدرات خلف flags، ولا يوجد تنبيه أمني خاص بـ OpenCode داخل النافذة في المصادر التي فُحصت سابقًا.
- **التحليل:** لقحتا بيانات على نفس المحور (زمن آخر push) في اليوم نفسه تدعمان استمرار الصيانة، لكنها لا تكفيان لإثبات تسارع أو تباطؤ عبر أيام؛ لذلك STABLE. عُمدًا لم تُستخدم أرقامStars أو التنزيلات في هذا الحكم.
- **الحالة:** موثّق — STABLE.
- **المصادر:** [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات حيّة)، وُصول 2026-11-30؛ [Daily Radar](../daily/2026-11-30-daily-radar.md).

## 8. التحليل التقني (Technical Analysis)

### 8.1 سجل الملاحظات

```text
2026-11-16 | signal: إصدار process-daemon-v0.6.0 (خط منفصل) | value: v0.6.0، stable | source: https://api.github.com/repos/anomalyco/opencode/releases?per_page=8 | report: 2026-11-30-trend-analysis-opencode.md
2026-11-17 | signal: إصدار v1.19.6 | value: v1.19.6، stable | source: https://api.github.com/repos/anomalyco/opencode/releases?per_page=8 | report: 2026-11-30-trend-analysis-opencode.md
2026-11-18 | signal: إصدارا v2.3.1 وv2.3.2 | value: إصداران stable | source: https://api.github.com/repos/anomalyco/opencode/releases?per_page=8 | report: 2026-11-30-trend-analysis-opencode.md
2026-11-23 | signal: إصدارا v2.4.0 وv2.4.1 | value: إصداران stable؛ Extensions يضيف automations تجريبية | source: https://opencode.ai/changelog/v2.4.1 | report: 2026-11-30-trend-analysis-opencode.md
2026-11-26 | signal: إصدار v2.4.2 وسلوك automations بعد الفشل | value: stable، تاريخ 2026-11-26 | source: https://opencode.ai/changelog/v2.4.2 | report: research/deep-research/2026-11-30-agent-skills.md
2026-11-29 | signal: إصدار v2.4.3 مع Automations Desktop وموافقة MCP لكل إصدار | value: v2.4.3، stable، immutable | source: https://opencode.ai/changelog/v2.4.3 | report: research/daily/2026-11-30-daily-radar.md
2026-11-30 | signal: آخر push للمستودع | value: pushed_at 2026-11-30T14:40:00Z | source: https://api.github.com/repos/anomalyco/opencode | report: 2026-11-30-trend-analysis-opencode.md
2026-11-30 | signal: وثائق Skills دون تاريخ نشر | value: n/a | source: https://opencode.ai/docs/skills/ | report: research/deep-research/2026-11-30-agent-skills.md
```

### 8.2 اختبار Hype مقابل Progress

| المعيار | الدليل |
|---|---|
| توفر فعلي (stable release) | أربعة إصدارات أساسية مؤرخة في 2026-11-18 و2026-11-23 و2026-11-26 و2026-11-29، كلها `draft: false` و`prerelease: false`؛ `v2.4.3` `immutable: true`. توفر فعلي لعرض Automations في 2026-11-29. |
| توثيق رسمي | صفحات changelog مؤرخة 2026-11-23 و2026-11-26 و2026-11-29، وصفحة Skills عند الوصول 2026-11-30 دون تاريخ نشر (التاريخ `غير موثّق`). |
| صيانة أمنية | changelog v2.4.3 يذكر إصلاحات MCP OAuth وإصلاحات تجميع الاتصالات (connection pooling)، وموافقة لكل إصدار عند تحميل skill، و`context.tool.call` يحفظ تحقق الإدخال وhooks وفحوصات الصلاحيات. التقرير السابق لم يجد تنبيهًا أمنيًا خاصًا بـ OpenCode داخل النافذة؛ لم تُفتح نشرة أو CVE محدد، لذلك لا يُذكر تأثير أمني محدد. |
| استخدام إنتاجي موثّق | `غير موثّق`: لا توجد دراسة حالة أو مقياس استخدام رسمي فُتح في هذه الجولة؛ التقرير السابق سجّل تثبيتًا محليًا فقط، وأرقام التنزيل تُعدّ مؤشر شعبية لا إثبات استخدام إنتاجي. |
| الحكم: hype أم تقدّم تقني | **تقدّم تقني (progress)** في الإصدارات والوثائق والصيانة، وليس FADED / HYPE: الإعلانات مقترنة بتوفر stable موثّق. التحفّظ يقتصر على الميزات خلف flags وغياب مقاييس التبني، وهي `baseline` / `غير موثّق`. |

### 8.3 تفسير التغيير

- تغيّر عرض Automations من ملاحظة سلوك في 2026-11-26 إلى واجهة قابلة للإيقاف والحذف في 2026-11-29 مرتبط بنصّ changelog الرسمي والأرقام المرجعية #66393 و#66899؛ لا يُعزى إلى انطباع أو إلى عدد إعلانات.
- إضافة الموافقة لكل إصدار عند تحميل skill من MCP ظهرت في 2026-11-29 (#66731) فقط؛ ملاحظة واحدة تعني `baseline established`، ولا تدعم وحدها ادعاء تسارع في طبقة الأمان.
- استمرار الإصدارات في 2026-11-18 و2026-11-23 و2026-11-26 و2026-11-29 يدعم STABLE؛ لا يمكن حساب معدل نمو لأن سلسلة ملاحظات أطول من تقارير سابقة غير متوفرة.
- لقحتا `pushed_at` في 2026-11-30 تدعمان نشاطًا مستمرًا داخل اليوم ذاته؛ لا تُستخدمان لإثبات اتجاه متعدد الأيام.

## 9. التوصيات (Recommendations)

### Finding: OpenCode core release cadence — STABLE

- **الحالة:** STABLE
- **التقييم:** HIGH PRIORITY
- **السبب:** أربع ملاحظات إصدار مؤرخة من مصدر رسمي، والأداة مستخدمة في هذه البيئة، والتواتر مستقر دون علامات تباطؤ.
- **الدليل:** [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8)؛ [changelog v2.4.1](https://opencode.ai/changelog/v2.4.1)؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3).
- **المخاطر / الأدلة المفقودة:** لا توجد سلسلة تقارير سابقة تمتد إلى ما قبل 2026-11-16؛ لا يُعرف أثر الترقية على البيئة المحلية؛ لا توجد مقاييس تبني.
- **الخطوة التالية:** متابعة (monitor) واختبار الترقية إلى `v2.4.3` في مشروع معزول قبل التعميم.

### Finding: Desktop Automations view وMCP per-version skill approval — EMERGING

- **الحالة:** EMERGING (عرض Automations بملاحظتين؛ موافقة MCP `baseline established` بملاحظة واحدة في 2026-11-29)
- **التقييم:** MEDIUM PRIORITY
- **السبب:** توفر فعلي في `stable` مع توثيق رسمي، لكن لا يوجد دليل مؤرخ على الاستخدام، وموافقة MCP سجلّ واحد فقط.
- **الدليل:** [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2)؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3)؛ [Release v2.4.3](https://github.com/anomalyco/opencode/releases/tag/v2.4.3).
- **المخاطر / الأدلة المفقودة:** لا توجد مقاييس استخدام للواجهة؛ لا يوجد سجل سابق للموافقة لكل إصدار؛ الميزات المرتبطة بها ليست كلها افتراضية.
- **الخطوة التالية:** تجربة (try) في مشروع عزل: فتح Automations والتحقق من مطالبة الموافقة عند تغيير إصدار skill من MCP.

### Finding: Skills documentation timeline

- **الحالة:** baseline established 2026-11-30؛ الاتجاه الزمني `غير موثّق`
- **التقييم:** LOW PRIORITY
- **السبب:** المحتوى موثّق عند الوصول، لكن الصفحة بلا تاريخ نشر، ولا توجد ملاحظة سابقة مؤرخة لنفس المحور.
- **الدليل:** [Skills docs](https://opencode.ai/docs/skills/)؛ [Deep Research](../deep-research/2026-11-30-agent-skills.md).
- **المخاطر / الأدلة المفقودة:** غياب تاريخ النشر يمنع تأريخ تغيّرات الوثيقة؛ لا يمكن استنتاج تغيّر تنسيق `SKILL.md`.
- **الخطوة التالية:** متابعة (monitor) وإعادة الفحص عند ظهور صفحة changelog مؤرخة للوثائق.

### Finding: SDK / Code Mode APIs behind flags — EMERGING (baseline)

- **الحالة:** EMERGING مع علامة baseline
- **التقييم:** LOW PRIORITY
- **السبب:** دليل رسمي مؤرخ في 2026-11-26 و2026-11-29، لكن القدرات الجديدة مشروطة بـ flags ولا تاريخ توفر افتراضي مؤكّد.
- **الدليل:** [changelog v2.4.2](https://opencode.ai/changelog/v2.4.2)؛ [changelog v2.4.3](https://opencode.ai/changelog/v2.4.3).
- **المخاطر / الأدلة المفقودة:** `codemode_agents` و`machines` و`experimental["session-find"]` ليست افتراضية؛ لا يوجد دليل توفر عام.
- **الخطوة التالية:** متابعة (monitor)؛ لا تُبنى سير عمل إنتاجية عليها قبل تثبيت الأعلام واختبارها.

## 10. المصادر (Sources)

- [GitHub API releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=8) — GitHub API، نُشر n/a (بيانات حيّة؛ أحدث عنصر 2026-11-29)، وُصول 2026-11-30.
- [GitHub API repository metadata](https://api.github.com/repos/anomalyco/opencode) — GitHub API، نُشر n/a (بيانات حيّة)، وُصول 2026-11-30.
- [Release v2.4.3](https://github.com/anomalyco/opencode/releases/tag/v2.4.3) — GitHub / anomalyco، نُشر 2026-11-29، وُصول 2026-11-30.
- [changelog v2.4.3 — Automations in Desktop](https://opencode.ai/changelog/v2.4.3) — opencode.ai، نُشر 2026-11-29، وُصول 2026-11-30.
- [changelog v2.4.2 — GPT-6.2 System Prompt](https://opencode.ai/changelog/v2.4.2) — opencode.ai، نُشر 2026-11-26، وُصول 2026-11-30.
- [changelog v2.4.1 — macOS 12 Session Fix](https://opencode.ai/changelog/v2.4.1) — opencode.ai، نُشر 2026-11-23، وُصول 2026-11-30.
- [Skills](https://opencode.ai/docs/skills/) — OpenCode، نُشر n/a، وُصول 2026-11-30.
- تقارير سابقة: [Daily Radar 2026-11-30](../daily/2026-11-30-daily-radar.md)؛ [Deep Research 2026-11-30](../deep-research/2026-11-30-agent-skills.md).
- ملاحظة الاتجاه: [Trend note: OpenCode](../../knowledge/trends/opencode.md).
