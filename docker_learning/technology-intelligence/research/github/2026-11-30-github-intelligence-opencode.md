# تقرير الاستخبارات التقنية — GitHub Intelligence

> الموضوع: anomalyco/opencode | التاريخ: 2026-11-30
> النمط: GitHub Intelligence | تاريخ الوصول للـ API: 2026-11-30

## 1. الملخص التنفيذي (Executive Summary)

- حكم الصيانة: **نشط (active)**؛ المستودع **راسخ بتطوير جديد** وليس حديث الإنشاء: `created_at` = 2025-04-30، و`pushed_at` = 2026-11-30T14:40:00Z، وأحدث إصدار `v2.4.3` نُشر في 2026-11-29T19:38:33Z.
- يستند الحكم إلى ثلاث إشارات على الأقل من غير النجوم: الصيانة (التزام في يوم الوصول وإصدارات متكررة)، والتوثيق والترخيص (فُتحت `README.md` و`CONTRIBUTING.md` و`CHANGELOG.md` و`LICENSE`؛ الترخيص MIT)، والمجتمع (عيّنة مساهمين وعيّنة Issues/PRs تُظهر دمجًا سريعًا من عضو MEMBER).
- النجوم 230,161 بتاريخ 2026-11-30 مؤشر شعبية مؤرّخ فقط، ولم تُستخدم كحكم جودة.
- أكبر قيود الأدلة: لم تُفتح إعدادات CI ولا مجلدات الاختبارات؛ والعدد الكلي للمساهمين، وفصل Issues عن PRs، وترويسات حد المعدل (rate-limit) كلها `غير موثّق`.

## 2. أحدث أخبار التقنية (Latest Technology News)

### v2.4.3 — stable

- الحقائق المؤكدة: أحدث إصدار في عيّنة آخر 10 إصدارات؛ `tag_name` = `v2.4.3`، `published_at` = 2026-11-29T19:38:33Z، `prerelease` = false، `draft` = false، `target_commitish` = `dev`. ما فُتح فعليًا في `CHANGELOG.md` وفي جسم الإصدار عبر API يذكر: Automations in Desktop، و11 ثيمًا جديدًا مع معايرة تباين WCAG 2.2، وخط OpenMono الافتراضي، وتحسينات MCP skills و`agent()`/`llm()` خلف أعلام تجريبية، وإصلاحات في Code Mode وMCP OAuth وACP.
- التحليل: الإصدار مستقر وحديث، وتزامن `pushed_at` مع التزام في 2026-11-30 يدل على نشاط مستمر بعد النشر.
- الحالة: موثّق
- المصادر: [Releases endpoint](https://api.github.com/repos/anomalyco/opencode/releases?per_page=10) — GitHub، وُصول 2026-11-30؛ [CHANGELOG.md](https://raw.githubusercontent.com/anomalyco/opencode/dev/CHANGELOG.md) — GitHub، وُصول 2026-11-30.

## 3. أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

### v2.4.3 — stable

- الحقائق المؤكدة: الإصدار الحالي في العيّنة هو `v2.4.3`، نُشر 2026-11-29T19:38:33Z، وهو stable (`prerelease` = false، `draft` = false). بقية العيّنة: `v2.4.2` (2026-11-26)، `v2.4.1` و`v2.4.0` (2026-11-23)، `v2.3.2` و`v2.3.1` (2026-11-18)، `v2.3.0` (2026-11-13)؛ كلها غير prerelease وغير draft. العيّنة تشمل أيضًا `v1.19.6` ووسمي `process-daemon`.
- التحليل: سبعة إصدارات `v2.x` خلال 17 يومًا داخل العيّنة تشير إلى إيقاع إصدار سريع؛ العيّنة محدودة بعشرة عناصر ولا تمثل العدد الكلي للإصدارات.
- الحالة: موثّق
- المصادر: [Releases endpoint](https://api.github.com/repos/anomalyco/opencode/releases?per_page=10) — GitHub، وُصول 2026-11-30.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

### Documentation and contribution files — verified files opened

- الحقائق المؤكدة: `README.md` يشرح التثبيت عبر npm/bun/pnpm/yarn وHomebrew وNix، ويعرّف الوكلاء build وplan وgeneral، ويحيل إلى docs وCONTRIBUTING. `CONTRIBUTING.md` يحدّد إصدار Bun من `packageManager`، وأوامر `bun install` و`bun dev` و`bun run dev:web`، وبنية الحزم، وأوامر التحقق (`bun run test` و`bun typecheck`) من داخل الحزمة المتأثرة، وقواعد PR، من ضمنها conventional titles وربط Issues، وتنبيهًا بأن العناصر المُعلَّمة تُغلق تلقائيًا بعد ساعتين. `CHANGELOG.md` مفتوح ومرتّب من الأحدث إلى الأقدم. ملف `LICENSE` يحتوي على MIT License مع `Copyright (c) 2025 opencode`.
- التحليل: التوثيق المفتوح يوفّر مسارًا عمليًا للمساهمة والتحقق، ويطابق حقل الترخيص في API. لا يمكن استنتاج حالة CI أو تغطية الاختبارات من هذه الملفات وحدها.
- الحالة: موثّق للملفات المفتوحة؛ إعدادات CI ومجلدات الاختبارات `غير موثّق` لأنها لم تُفتح، ومحتوى موقع `https://opencode.ai/docs` لم يُفتح كذلك.
- المصادر: [README.md](https://raw.githubusercontent.com/anomalyco/opencode/dev/README.md) — GitHub، وُصول 2026-11-30؛ [CONTRIBUTING.md](https://raw.githubusercontent.com/anomalyco/opencode/dev/CONTRIBUTING.md) — GitHub، وُصول 2026-11-30؛ [CHANGELOG.md](https://raw.githubusercontent.com/anomalyco/opencode/dev/CHANGELOG.md) — GitHub، وُصول 2026-11-30؛ [LICENSE](https://raw.githubusercontent.com/anomalyco/opencode/dev/LICENSE) — GitHub، وُصول 2026-11-30.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

| المستودع | created_at | pushed_at | أحدث إصدار | الترخيص | نقاط API | حالة |
|---|---|---|---|---|---|---|
| anomalyco/opencode | 2025-04-30 | 2026-11-30 | `v2.4.3`، 2026-11-29 | MIT | [repo](https://api.github.com/repos/anomalyco/opencode)، [releases](https://api.github.com/repos/anomalyco/opencode/releases?per_page=10)، [commits](https://api.github.com/repos/anomalyco/opencode/commits?per_page=10)، [contributors](https://api.github.com/repos/anomalyco/opencode/contributors?per_page=10)، [issues](https://api.github.com/repos/anomalyco/opencode/issues?state=all&sort=updated&per_page=10) | راسخ بتطور جديد |

التصنيف: `created_at` أقدم من نافذة اللقطة، مع إصدار موثّق في 2026-11-29 ودفع/التزام موثّق في 2026-11-30؛ لذلك ليس "حديث الإنشاء".

## 8. التحليل التقني (Technical Analysis)

### 8.1 جدول المقاييس

| المقياس | القيمة | Endpoint | تاريخ الوصول | القيد |
|---|---|---|---|---|
| `created_at` | 2025-04-30T20:08:00Z | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | تاريخ إنشاء قديم؛ لا يُعد حديثًا |
| `updated_at` | 2026-11-30T14:36:24Z | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | طابع تحديث بيانات المستودع |
| `pushed_at` | 2026-11-30T14:40:00Z | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | إشارة صيانة موثّقة |
| `archived` / `disabled` | false / false | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | لا أرشفة |
| `default_branch` / `language` | `dev` / TypeScript | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | بيانات وصفية |
| أحدث إصدار | `v2.4.3`، 2026-11-29T19:38:33Z، stable | `https://api.github.com/repos/anomalyco/opencode/releases?per_page=10` | 2026-11-30 | عيّنة من 10 إصدارات فقط |
| أحدث التزام | `bfb0740fff358fcf165912a705015b5a6971f2d7`، 2026-11-30T14:39:58Z، `verified: true` | `https://api.github.com/repos/anomalyco/opencode/commits?per_page=10` | 2026-11-30 | عيّنة من 10 التزامات؛ لا تُقاس وتيرة الالتزامات الكلية |
| عيّنة المساهمين | `thdxr` 3099، `rekram1-node` 2970، `opencode-agent[bot]` 2798 (Bot)، ثم 7 مساهمين آخرين حتى 516 | `https://api.github.com/repos/anomalyco/opencode/contributors?per_page=10` | 2026-11-30 | عيّنة مرتّبة تنازليًا؛ العدد الكلي `غير موثّق` |
| عيّنة Issues/PRs | 10 عناصر مرتّبة حسب `updated`؛ #67349 خطأ مفتوح بتعليقين، #67351 خطأ مفتوح بتعليق واحد، #67291 أُغلق بحالة `not_planned`، PR #67350 دُمج 2026-11-30T14:39:59Z بواسطة MEMBER | `https://api.github.com/repos/anomalyco/opencode/issues?state=all&sort=updated&per_page=10` | 2026-11-30 | عيّنة فقط؛ زمن الاستجابة الإجمالي `غير موثّق` |
| `open_issues_count` | 4191 | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | الحقل مشترك بين Issues وPRs؛ الفصل بينهما `غير موثّق` |
| Stars (popularity proxy فقط) | 230,161 | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | لا يُستخدم كحكم جودة |
| Forks / Subscribers (popularity proxy) | 31,393 / 876 | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | مؤشرات شعبية مؤرّخة فقط |
| الترخيص | MIT (API + ملف LICENSE مفتوح) | `https://api.github.com/repos/anomalyco/opencode` | 2026-11-30 | متطابق مع `https://raw.githubusercontent.com/anomalyco/opencode/dev/LICENSE` |
| ترويسات حد المعدل | `غير موثّق` | n/a | 2026-11-30 | أداة الجلب لا تعرض الترويسات؛ استجابات نقاط API الخمس أعطت بيانات فعلية دون خطأ حد معدل |

### 8.2 الصحة والجودة

- **الصيانة (موثّق):** `pushed_at` في 2026-11-30، وأحدث التزام في 2026-11-30T14:39:58Z، وأحدث إصدار مستقر في 2026-11-29، وسبعة إصدارات `v2.x` داخل عيّنة الإصدارات، و`archived` = false.
- **التوثيق والترخيص (موثّق):** فُتحت أربعة ملفات: README وCONTRIBUTING وCHANGELOG وLICENSE؛ الترخيص MIT مؤكّد من الحقلين. محتوى موقع Docs لم يُفتح.
- **المجتمع (موثّق جزئيًا):** عيّنة المساهمين تُظهر عشرة مساهمين بمساهمات تتراوح بين 516 و3099، مع حسابات bot؛ عيّنة Issues/PRs تُظهر PRًا دُمج خلال دقائق بواسطة MEMBER وإغلاقًا آليًا لـ #67291. متوسط زمن الاستجابة وعدد المساهمين الكلي `غير موثّق`.
- **جودة الكود (`غير موثّق`):** لم تُفتح إعدادات CI ولا مجلدات الاختبارات في هذه الجولة؛ أقوال الاختبار الواردة في أجسام PRs هي أقوال أصحابها وليست تحققًا مستقلًا.
- **التصنيف والخلاصة:** راسخ بتطور جديد؛ الحكم **active**. النجوم 230,161 في 2026-11-30 تُذكر كدليل شعبية فقط ولا تدخل في الحكم.

### 8.3 القيود والأدلة المفقودة

- ترويسات `X-RateLimit-*` لم تُعرض بواسطة أداة الجلب؛ لا يمكن تأكيد الأرقام المتبقية، وكل نقطة API استُخدمت أعطت بيانات.
- عدد المساهمين الكلي يتطلب صفحات إضافية؛ العيّنة وحدها لا تكفي.
- `open_issues_count` لا يفصل Issues عن PRs؛ لا يوجد عدد موثّق لكل منهما.
- CI ومجلدات الاختبارات ومحتوى `https://opencode.ai/docs` لم تُفتح؛ لا حكم على جودة الكود أو تغطية الاختبارات.
- عيّنة الإصدارات (10) وعيّنة Issues/PRs (10 حسب `updated`) لا تدعمان تحليلًا طوليًا أو إحصاءً شاملًا؛ هذه لقطة واحدة.
- فحص التكرار: لا يوجد تقرير GitHub سابق ولا ملاحظة مستودع لهذا المشروع في `research/` أو `knowledge/github/`؛ **baseline established**. لم تُعدّل `knowledge/INDEX.md` في هذه الجولة.

## 9. التوصيات (Recommendations)

- التقييم: MEDIUM PRIORITY
- السبب: أدلة الصيانة والتوثيق والترخيص قوية وتدعم المتابعة، لكن غياب تحقق مستقل من CI/الاختبارات ووجود أخطاء مفتوحة في العيّنة (تسريب pipe fds على Linux في #67349، وفشل كشف التحديث مع pnpm على Windows في #67351) يجعلان التبني المشروط لا التبني غير المشروط.
- الدليل: نقاط API الخمس بتاريخ 2026-11-30، وملفات README وCONTRIBUTING وCHANGELOG وLICENSE المفتوحة، وعيّنتا Issues والالتزامات.
- المخاطر / القيود: إيقاع إصدارات سريع في العيّنة، عدد مساهمين كلي غير موثّق، فصل Issues/PRs غير موثّق، وترويسات حد المعدل غير موثّقة.
- الخطوة التالية: **monitor** مع تجربة (`trial`) لإصدار مثبّت `v2.4.3` بعد فتح إعدادات CI ومجلدات الاختبارات مباشرة؛ إعادة التقييم عند توفر هذه الأدلة.

```text
Finding: anomalyco/opencode
Rating: MEDIUM PRIORITY
Reason: صيانة نشطة وتوثيق وترخيص واضحان، مع أدلة مجتمع جزئية؛ لا تشمل اللقطة تحققًا من CI أو الاختبارات.
Evidence: https://api.github.com/repos/anomalyco/opencode، /releases، /commits، /contributors، /issues، وملفات README/CONTRIBUTING/CHANGELOG/LICENSE
Risk / limitation: CI/اختبارات غير موثّقة؛ عدد المساهمين الكلي وفصل Issues/PRs وترويسات rate-limit غير موثّقة؛ إصدارات سريعة.
Next action: monitor / trial pinned v2.4.3 بعد فتح CI والاختبارات.
```

## 10. المصادر (Sources)

- [Repo metadata endpoint](https://api.github.com/repos/anomalyco/opencode) — GitHub، وُصول 2026-11-30
- [Releases endpoint](https://api.github.com/repos/anomalyco/opencode/releases?per_page=10) — GitHub، وُصول 2026-11-30
- [Commits endpoint](https://api.github.com/repos/anomalyco/opencode/commits?per_page=10) — GitHub، وُصول 2026-11-30
- [Contributors endpoint](https://api.github.com/repos/anomalyco/opencode/contributors?per_page=10) — GitHub، وُصول 2026-11-30
- [Issues/PRs sample endpoint](https://api.github.com/repos/anomalyco/opencode/issues?state=all&sort=updated&per_page=10) — GitHub، وُصول 2026-11-30
- [README.md](https://raw.githubusercontent.com/anomalyco/opencode/dev/README.md) — GitHub، وُصول 2026-11-30
- [CONTRIBUTING.md](https://raw.githubusercontent.com/anomalyco/opencode/dev/CONTRIBUTING.md) — GitHub، وُصول 2026-11-30
- [CHANGELOG.md](https://raw.githubusercontent.com/anomalyco/opencode/dev/CHANGELOG.md) — GitHub، وُصول 2026-11-30
- [LICENSE](https://raw.githubusercontent.com/anomalyco/opencode/dev/LICENSE) — GitHub، وُصول 2026-11-30
