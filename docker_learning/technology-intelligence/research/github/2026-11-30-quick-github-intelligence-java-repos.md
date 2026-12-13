# تقرير الاستخبارات التقنية — GitHub Intelligence

> الموضوع: discovery query `language:Java created:>=2026-01-01` (Quick) | التاريخ: 2026-11-30
> النمط: GitHub Intelligence | تاريخ الوصول للـ API: 2026-11-30 (15:13–15:16 UTC)
> التنفيذ: Direct manual execution عبر `@github-intelligence`؛ العمق Quick؛ لا يتضمن فهرس مهارات ولا تحليلات اتجاه طويلة الأمد.

## 1. الملخص التنفيذي (Executive Summary)

- **الحقائق المؤكدة:** فحص Discovered set من استعلام `language:Java created:>=2026-01-01` (مرتّب حسب Stars) أظهر ثلاثة مستودعات Java عامة أُخذت عيّنة أدلة لها: `floci-io/floci`، و`grimmory-tools/grimmory`، و`Snailclimb/interview-guide`. جميعها `created_at` داخل 2026، أي **حديثة الإنشاء**olicy وليست "جديدة" لمجرد أنها اكتُشفت اليوم. السجلّات: [search/repositories](https://api.github.com/search/repositories?q=language%3AJava+created%3A%3E%3D2026-01-01&sort=stars&order=desc&per_page=10) — GitHub، وُصول 2026-11-30.
- **التحليل:** `floci` و`grimmory` كلاهما **active** استنادًا إلى تواريخ release/commit في 2026-11-30 plus توثيق وترخيص وCI؛ `interview-guide` **slow** لأن آخر push وآخر commit موثّقان في 2026-10-08 ولا توجد إصدارات مُعادة عبر endpoint الخاص بالإصدارات. لم يُبنَ أي حكم على Stars.
- **أكبر قيد في الأدلة:** عيّنات contributors/issues محدودة بـ `per_page=5`، ومحتوى ملفات CI لم يُفتح (أُخذت أسماء الملفات فقط)، و`CHANGELOG.md` غير موجود في `grimmory`، و`CONTRIBUTING.md` و`CHANGELOG.md` غير موجودين في `interview-guide`.

## 2. أحدث أخبار التقنية (Latest Technology News)

- **الحقائق المؤكدة — إصدارات GitHub الرسمية (كلها `prerelease=false`, `draft=false` في العيّنة):**
  - [floci 2.6.0](https://github.com/floci-io/floci/releases/tag/2.6.0) — GitHub، نُشر 2026-11-30T06:51:37Z، وُصول 2026-11-30؛ سبقها [2.5.0](https://github.com/floci-io/floci/releases/tag/2.5.0) في 2026-11-15 و[2.4.0](https://github.com/floci-io/floci/releases/tag/2.4.0) في 2026-10-31.
  - [grimmory v3.5.1](https://github.com/grimmory-tools/grimmory/releases/tag/v3.5.1) — GitHub، نُشر 2026-11-20T16:57:45Z، وُصول 2026-11-30؛ سبقها [v3.5.0](https://github.com/grimmory-tools/grimmory/releases/tag/v3.5.0) في 2026-09-21.
  - `Snailclimb/interview-guide`: استعلام [releases](https://api.github.com/repos/Snailclimb/interview-guide/releases?per_page=5) أعاد مصفوفة فارغة عند الوصول 2026-11-30؛ إذن "أحدث إصدار" = **غير موثّق** عبر هذا Endpoint، ولا يُستنتج وجود إصدارات من مكان آخر.
- **التحليل:** وتيرة floci الشهرية/نصف الشهرية تدعم signal الصيانة؛ grimmory له إصدار حديث لكن فجوة بين 2026-09-21 و2026-11-20؛ interview-guide بلا إصدار مُوثّق في العيّنة.

## 3. البحث عن أدوات الذكاء الاصطناعي الجديدة (New AI Tools)

- لا توجد تطورات مؤكدة ضمن النافذة المحددة لهذا النمط؛ فحص كتالوجات Skills/AI Tools خارج نطاق `github-intelligence` ولم يُنفّذ.
- ظهور مستودعات موصوفة بأنها agent/skill registry في نتائج البحث لا يُعدّ تقييمًا لها، ولم تُضف إلى مجموعة التقييم.

## 4. أدوات المطورين والمهارات (Developer Tools and Skills)

- **الحقائق المؤكدة:** `floci` يعرّف نفسه في [README.md](https://raw.githubusercontent.com/floci-io/floci/main/README.md) (وُصول 2026-11-30) كبديل محلي لـ AWS emulator يعمل بـ `docker compose up`؛ و[CONTRIBUTING.md](https://raw.githubusercontent.com/floci-io/floci/main/CONTRIBUTING.md) (وُصول 2026-11-30) يذكر متطلبات Java 25+ وMaven 3.9+ ومجلد `compatibility-tests/`.
- **التحليل:** هذه أداة مطورين ضمن نطاق اكتشاف المستودعات؛ لم يُثبَت أي سلوك تشغيلى بالتجربة، لذا يبقى وصف القدرات وصفًا من المستودع نفسه لا تحقّقًا مستقلًا.

## 5. تحديثات الأطر واللغات (Framework and Language Updates)

- **الحقائق المؤكدة:** حقل `language` في Endpoint المستودع = `Java` للمستودعات الثلاثة (وُصول 2026-11-30). موضوعات `interview-guide` وREADME الخاص به تشير إلى `Spring Boot 4.1` و`Java 25` و`Spring AI 2.0`، لكن ذلك **وصف ذاتي من المستودع** وليس بيانات إصدار رسمية من Spring/OpenJDK.
- **التحليل/القيد:** حالة تلك الإصدارات من حيث `stable` مقابل `preview` وتاريخ توفرها الرسمي = **غير موثّق** في هذه الجولة؛ لم تُفتح مصادر إصدارات الأطر، ولا يُصنّف أي إصدار هنا.

## 6. أفضل ممارسات هندسة البرمجيات (Engineering Best Practices)

- **ملفات فُتحت فعليًا (وُصول 2026-11-30):**
  - `floci`: [README.md](https://raw.githubusercontent.com/floci-io/floci/main/README.md)، [CONTRIBUTING.md](https://raw.githubusercontent.com/floci-io/floci/main/CONTRIBUTING.md)، [CHANGELOG.md](https://raw.githubusercontent.com/floci-io/floci/main/CHANGELOG.md) (يذكر توليده الآلي من Conventional Commits)، [LICENSE](https://raw.githubusercontent.com/floci-io/floci/main/LICENSE) (MIT)؛ قائمة [contents](https://api.github.com/repos/floci-io/floci/contents?ref=main) تُظهر `docs/` و`compatibility-tests/` و`SECURITY.md` و`MAINTAINERS.md`.
  - `grimmory`: [README.md](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/README.md)، [CONTRIBUTING.md](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/CONTRIBUTING.md)، [LICENSE](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/LICENSE) (AGPL-3.0)؛ [CHANGELOG.md](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/CHANGELOG.md) أعاد HTTP 404. قائمة [contents](https://api.github.com/repos/grimmory-tools/grimmory/contents?ref=develop) تُظهر `docs/` و`DEVELOPMENT.md` و`GOVERNANCE.md` و`SECURITY.md`.
  - `interview-guide`: [README.md](https://raw.githubusercontent.com/Snailclimb/interview-guide/master/README.md) و[LICENSE](https://raw.githubusercontent.com/Snailclimb/interview-guide/master/LICENSE) (AGPL-3.0)؛ [CONTRIBUTING.md](https://raw.githubusercontent.com/Snailclimb/interview-guide/master/CONTRIBUTING.md) و[CHANGELOG.md](https://raw.githubusercontent.com/Snailclimb/interview-guide/master/CHANGELOG.md) أعادا HTTP 404.
- **CI كاسماء ملفات فقط (ليست محتوى مُفحصًا):** [floci workflows](https://api.github.com/repos/floci-io/floci/contents/.github/workflows?ref=main) = 22 ملفًا بينها `ci.yml` و`checkstyle.yml` و`compatibility.yml`؛ [grimmory workflows](https://api.github.com/repos/grimmory-tools/grimmory/contents/.github/workflows?ref=develop) = 16 ملفًا بينها `test-suite.yml` و`codeql.yml`؛ [interview-guide workflows](https://api.github.com/repos/Snailclimb/interview-guide/contents/.github/workflows?ref=master) = `ci.yml` فقط. كلها وُصول 2026-11-30.
- **التحليل:** توثيق المساهمة والترخيص متاحان في المستودعات الثلاثة؛ لكن لا يمكن إصدار حكم关于 test coverage لأن محتوى ملفات CI ومجلدات الاختبار لم يُفتح.

## 7. اكتشافات المصادر المفتوحة (Open Source Discoveries)

| المستودع | created_at | pushed_at | أحدث إصدار | الترخيص | نقاط API | حالة |
|---|---|---|---|---|---|---|
| `floci-io/floci` | 2026-02-18 | 2026-11-30 | 2.6.0، 2026-11-30 | MIT | [repo](https://api.github.com/repos/floci-io/floci), [releases](https://api.github.com/repos/floci-io/floci/releases?per_page=5) | حديث الإنشاء + active |
| `grimmory-tools/grimmory` | 2026-03-12 | 2026-11-30 | v3.5.1، 2026-11-20 | AGPL-3.0 | [repo](https://api.github.com/repos/grimmory-tools/grimmory), [releases](https://api.github.com/repos/grimmory-tools/grimmory/releases?per_page=5) | حديث الإنشاء + active |
| `Snailclimb/interview-guide` | 2026-01-03 | 2026-10-08 | غير موثّق (0 عناصر من endpoint) | AGPL-3.0 | [repo](https://api.github.com/repos/Snailclimb/interview-guide), [releases](https://api.github.com/repos/Snailclimb/interview-guide/releases?per_page=5) | حديث الإنشاء + slow |

> Stars كـ popularity proxy مؤرّخ فقط: 32,223 و4,807 و3,555 على التوالي عند وصول 2026-11-30؛ لا تستخدم كحكم صحة.

## 8. التحليل التقني (Technical Analysis)

### 8.1 جدول المقاييس

**`floci-io/floci` — الحقائق المؤكدة (كل الوصول 2026-11-30):**

| المقياس | القيمة | Endpoint | تاريخ الوصول | القيد |
|---|---|---|---|---|
| created_at / updated_at / pushed_at | 2026-02-18T02:28:29Z / 2026-11-30T15:09:42Z / 2026-11-30T15:01:01Z | [repo](https://api.github.com/repos/floci-io/floci) | 2026-11-30 | طوابع API، لا تاريخ إصدار |
| archived / disabled / default_branch / open_issues_count | false / false / `main` / 123 | [repo](https://api.github.com/repos/floci-io/floci) | 2026-11-30 | `open_issues_count` يشمل PRs في GitHub API |
| license / fork / homepage | MIT / 3,598 / https://floci.io/floci/ | [repo](https://api.github.com/repos/floci-io/floci) | 2026-11-30 | — |
| Stars (popularity proxy فقط) | 32,223 | [repo](https://api.github.com/repos/floci-io/floci) | 2026-11-30 | لا يُستخدم كحكم جودة |
| أحدث إصدار | 2.6.0، published 2026-11-30T06:51:37Z، stable، غير draft | [releases](https://api.github.com/repos/floci-io/floci/releases?per_page=5) | 2026-11-30 | عيّنة أول 5 إصدارات |
| أحدث commit في العيّنة | 2026-11-30T14:48:23Z، `821456a` | [commits](https://api.github.com/repos/floci-io/floci/commits?per_page=5) | 2026-11-30 | عيّنة أول 5 commits |
| عيّنة contributors | 5 سجلات؛ الأعلى `pgermosen` بـ 871 مساهمة | [contributors](https://api.github.com/repos/floci-io/floci/contributors?per_page=5) | 2026-11-30 | عيّنة، ليست العدد الكلي |
| عيّنة نشاط issues/PRs | 5 سجلات، كلها PRs مفتوحة، أحدث تحديث 2026-11-30T15:13:51Z | [issues](https://api.github.com/repos/floci-io/floci/issues?state=all&sort=updated&per_page=5) | 2026-11-30 | عيّنة؛ لا تقيس زمن الاستجابة |
| توثيق/ترخيص/CI | README + CONTRIBUTING + CHANGELOG + LICENSE فُتحت؛ 22 اسم workflow | [contents](https://api.github.com/repos/floci-io/floci/contents?ref=main)، [workflows](https://api.github.com/repos/floci-io/floci/contents/.github/workflows?ref=main) | 2026-11-30 | محتوى workflows لم يُفتح |

**`grimmory-tools/grimmory` — الحقائق المؤكدة (كل الوصول 2026-11-30):**

| المقياس | القيمة | Endpoint | تاريخ الوصول | القيد |
|---|---|---|---|---|
| created_at / updated_at / pushed_at | 2026-03-12T21:32:38Z / 2026-11-30T12:52:02Z / 2026-11-30T08:49:24Z | [repo](https://api.github.com/repos/grimmory-tools/grimmory) | 2026-11-30 | طوابع API |
| archived / disabled / default_branch / open_issues_count | false / false / `develop` / 211 | [repo](https://api.github.com/repos/grimmory-tools/grimmory) | 2026-11-30 | يشمل PRs |
| license / fork / homepage | AGPL-3.0 / 385 / https://grimmory.org | [repo](https://api.github.com/repos/grimmory-tools/grimmory) | 2026-11-30 | — |
| Stars (popularity proxy فقط) | 4,807 | [repo](https://api.github.com/repos/grimmory-tools/grimmory) | 2026-11-30 | لا يُستخدم كحكم جودة |
| أحدث إصدار | v3.5.1، published 2026-11-20T16:57:45Z، stable، غير draft | [releases](https://api.github.com/repos/grimmory-tools/grimmory/releases?per_page=5) | 2026-11-30 | عيّنة أول 5 إصدارات |
| أحدث commit في العيّنة | 2026-11-30T08:49:13Z، `068ba31` | [commits](https://api.github.com/repos/grimmory-tools/grimmory/commits?per_page=5) | 2026-11-30 | عيّنة |
| عيّنة contributors | 5 سجلات؛ الأعلى `acx10` بـ 999، ويظهر `dependabot[bot]` | [contributors](https://api.github.com/repos/grimmory-tools/grimmory/contributors?per_page=5) | 2026-11-30 | عيّنة؛ Bots مدرجة |
| عيّنة نشاط issues/PRs | 5 سجلات؛ issue `#2589` أُغلق 2026-11-30T09:02:30Z | [issues](https://api.github.com/repos/grimmory-tools/grimmory/issues?state=all&sort=updated&per_page=5) | 2026-11-30 | عيّنة؛ لا تقيس زمن الاستجابة |
| توثيق/ترخيص/CI | README + CONTRIBUTING + LICENSE فُتحت؛ CHANGELOG 404؛ 16 اسم workflow | [contents](https://api.github.com/repos/grimmory-tools/grimmory/contents?ref=develop)، [workflows](https://api.github.com/repos/grimmory-tools/grimmory/contents/.github/workflows?ref=develop) | 2026-11-30 | محتوى workflows لم يُفتح |

**`Snailclimb/interview-guide` — الحقائق المؤكدة (كل الوصول 2026-11-30):**

| المقياس | القيمة | Endpoint | تاريخ الوصول | القيد |
|---|---|---|---|---|
| created_at / updated_at / pushed_at | 2026-01-03T11:25:48Z / 2026-11-30T09:45:38Z / 2026-10-08T23:01:56Z | [repo](https://api.github.com/repos/Snailclimb/interview-guide) | 2026-11-30 | `updated_at` ليس نشاط كود |
| archived / disabled / default_branch / open_issues_count | false / false / `master` / 10 | [repo](https://api.github.com/repos/Snailclimb/interview-guide) | 2026-11-30 | يشمل PRs |
| license / fork / homepage | AGPL-3.0 / 807 / https://javaguide.cn/zhuanlan/interview-guide.html | [repo](https://api.github.com/repos/Snailclimb/interview-guide) | 2026-11-30 | — |
| Stars (popularity proxy فقط) | 3,555 | [repo](https://api.github.com/repos/Snailclimb/interview-guide) | 2026-11-30 | لا يُستخدم كحكم جودة |
| أحدث إصدار | **غير موثّق**؛ الاستعلام أعاد 0 عناصر | [releases](https://api.github.com/repos/Snailclimb/interview-guide/releases?per_page=5) | 2026-11-30 | لا يُستنتج وجود/غياب إصدارات خارج الاستعلام |
| أحدث commit في العيّنة | 2026-10-08T23:01:56Z، `ebe2697` | [commits](https://api.github.com/repos/Snailclimb/interview-guide/commits?per_page=5) | 2026-11-30 | عيّنة |
| عيّنة contributors | 5 سجلات؛ `Snailclimb` 232 ثم 10/6/3/3 | [contributors](https://api.github.com/repos/Snailclimb/interview-guide/contributors?per_page=5) | 2026-11-30 | عيّنة؛ تركيز واضح على مالك واحد |
| عيّنة نشاط issues/PRs | 5 سجلات؛ PR `#70` و`#69` مفتوحان بتاريخ 2026-11-13 و2026-11-11 دون تحديث لاحق في العيّنة | [issues](https://api.github.com/repos/Snailclimb/interview-guide/issues?state=all&sort=updated&per_page=5) | 2026-11-30 | عيّنة؛ لا دليل على رفض أو إهمال |
| توثيق/ترخيص/CI | README + LICENSE فُتحت؛ CONTRIBUTING وCHANGELOG 404؛ workflow واحد `ci.yml` | [contents](https://api.github.com/repos/Snailclimb/interview-guide/contents?ref=master)، [workflows](https://api.github.com/repos/Snailclimb/interview-guide/contents/.github/workflows?ref=master) | 2026-11-30 | محتوى workflow لم يُفتح |

### 8.2 الصحة والجودة

- **التحليل — `floci-io/floci` = active:** (1) صيانة: release 2.6.0 في 2026-11-30 وcommit في اليوم نفسه وPRs محدّثة حتى 15:13 UTC و`archived=false`؛ (2) توثيق: README وCONTRIBUTING وCHANGELOG وLICENSE فُتحت فعليًا؛ (3) مجتمع: عيّنة 5 contributors وعدة مؤلفين ضمن آخر 5 commits؛ (4) CI: 22 ملف workflow كأسماء فقط.لا يعتمد الحكم على الـ 32,223 star.
- **التحليل — `grimmory-tools/grimmory` = active:** (1) صيانة: v3.5.1 في 2026-11-20 وcommits في 2026-11-30 وإغلاق issue `#2589` في 2026-11-30 و`archived=false`؛ (2) توثيق: README وCONTRIBUTING وLICENSE موجودة، CHANGELOG مفقود؛ (3) مجتمع: عيّنة متعددة المساهمين مع bot؛ (4) CI: 16 اسم workflow. لا يعتمد الحكم على الـ 4,807 star.
- **التحليل — `Snailclimb/interview-guide` = slow:** (1) صيانة: pushed_at وآخر commit في 2026-10-08، وreleases endpoint فارغ، وPRs مفتوحة بلا تحديث لاحق في العيّنة؛ (2) توثيق: README وLICENSE موجودة، CONTRIBUTING وCHANGELOG مفقودان؛ (3) مجتمع: عيّنة contributors تركزت على مالك واحد؛ (4) CI: workflow واحد بالاسم فقط. المستودع ليس `archived`؛ لا يعتمد الحكم على الـ 3,555 star.

### 8.3 القيود والأدلة المفقودة

- لم تظهر أخطاء rate limit في أي endpoint استُخدم (جميع الاستجابات HTTP 200 عدا ملفات 404 المذكورة)؛ لذلك لا توجد قيم موسومة `غير موثّق` بسبب التقييد، بل بسبب غياب البيانات أو خروجها عن النطاق.
- `total_count` في Search تغيّر بين قراءتين (2,816,029 ثم 2,816,033) في اليوم نفسه؛ يُسجَّل كمرونة في نتائج البحث لا كقيمة ثابتة.
- عيّنات `contributors` و`issues` و`commits` و`releases` اقتصرت على `per_page=5`؛ لا تُعمَّم كإحصاء كامل.
- محتوى ملفات CI ومجلدات الاختبار لم يُفتح؛ أسماء الملفات فقط متاحة، لذا لا حكم على جودة الاختبارات أو coverage.
- `CONTRIBUTING.md`/`CHANGELOG.md` مفقودان في `interview-guide`؛ `CHANGELOG.md` مفقود في `grimmory` عند المسار الجذري؛ قد يوجد مسار بديل لم يُتحقَّق منه.
- حالة الإصدارات الرسمية لـ `Spring Boot` و`Java` و`Spring AI` المذكورة في README=t self-reported وغير موثّقة كمعلومات إصدار من جهتها.

## 9. التوصيات (Recommendations)

- **`floci-io/floci` — HIGH PRIORITY (تجربة محدودة):** السبب أقوى إشارات صيانة وتوثيق في العيّنة؛ الدليل release 2.6.0/commit 2026-11-30 و[CONTRIBUTING.md](https://raw.githubusercontent.com/floci-io/floci/main/CONTRIBUTING.md) و[LICENSE](https://raw.githubusercontent.com/floci-io/floci/main/LICENSE)؛ المخاطر: سلوك المحاكي لم يُختبر، وارتفاع 123 open issue/PR في العيّنة؛ الخطوة التالية: تجربة `docker compose up` في بيئة معزولة ثم مراجعة CHANGELOG قبل أي اعتماد.
- **`grimmory-tools/grimmory` — MEDIUM PRIORITY (متابعة):** السبب نشاط حديث وتوثيق جيد رغم فجوة إصدارات شهرين؛ الدليل v3.5.1 في 2026-11-20 وcommits 2026-11-30 و[CONTRIBUTING.md](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/CONTRIBUTING.md)؛ المخاطر: ترخيص AGPL-3.0 و211 open issue/PR وغياب CHANGELOG؛ الخطوة التالية: مراجعة NOTICE/GOVERNANCE قبل أي استخدام إنتاجي.
- **`Snailclimb/interview-guide` — LOW PRIORITY (متابعة فقط):** السبب تباطؤ واضح في الإشارات الموثّقة؛ الدليل pushed_at 2026-10-08 وreleases فارغ وعيّنة PRs بدون تحديث لاحق؛ المخاطر: تركيز المساهمات على مالك واحد وغياب CONTRIBUTING/CHANGELOG؛ الخطوة التالية: إعادة فحص بعد 30 يومًا أو عند أول إصدار/commit جديد، ولا يُعتمد عليه الآن.
- **قاعدة عامة:** لا تُ blind-adopt أي مستودع بناءً على Stars؛ لا تُنفَّذ أي خطوة تثبيت أو تعديل مشروع إنتاجي في هذه الجولة.

## 10. المصادر (Sources)

- [search/repositories — Java created>=2026-01-01](https://api.github.com/search/repositories?q=language%3AJava+created%3A%3E%3D2026-01-01&sort=stars&order=desc&per_page=10) — GitHub، وُصول 2026-11-30.
- [floci — repo](https://api.github.com/repos/floci-io/floci)، [releases](https://api.github.com/repos/floci-io/floci/releases?per_page=5)، [commits](https://api.github.com/repos/floci-io/floci/commits?per_page=5)، [contributors](https://api.github.com/repos/floci-io/floci/contributors?per_page=5)، [issues sample](https://api.github.com/repos/floci-io/floci/issues?state=all&sort=updated&per_page=5)، [contents](https://api.github.com/repos/floci-io/floci/contents?ref=main)، [workflows](https://api.github.com/repos/floci-io/floci/contents/.github/workflows?ref=main) — GitHub، وُصول 2026-11-30.
- [floci — README](https://raw.githubusercontent.com/floci-io/floci/main/README.md)، [CONTRIBUTING](https://raw.githubusercontent.com/floci-io/floci/main/CONTRIBUTING.md)، [CHANGELOG](https://raw.githubusercontent.com/floci-io/floci/main/CHANGELOG.md)، [LICENSE](https://raw.githubusercontent.com/floci-io/floci/main/LICENSE) — GitHub raw، وُصول 2026-11-30.
- [grimmory — repo](https://api.github.com/repos/grimmory-tools/grimmory)، [releases](https://api.github.com/repos/grimmory-tools/grimmory/releases?per_page=5)، [commits](https://api.github.com/repos/grimmory-tools/grimmory/commits?per_page=5)، [contributors](https://api.github.com/repos/grimmory-tools/grimmory/contributors?per_page=5)، [issues sample](https://api.github.com/repos/grimmory-tools/grimmory/issues?state=all&sort=updated&per_page=5)، [contents](https://api.github.com/repos/grimmory-tools/grimmory/contents?ref=develop)، [workflows](https://api.github.com/repos/grimmory-tools/grimmory/contents/.github/workflows?ref=develop) — GitHub، وُصول 2026-11-30.
- [grimmory — README](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/README.md)، [CONTRIBUTING](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/CONTRIBUTING.md)، [LICENSE](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/LICENSE)، [CHANGELOG 404](https://raw.githubusercontent.com/grimmory-tools/grimmory/develop/CHANGELOG.md) — GitHub raw، وُصول 2026-11-30.
- [interview-guide — repo](https://api.github.com/repos/Snailclimb/interview-guide)، [releases](https://api.github.com/repos/Snailclimb/interview-guide/releases?per_page=5)، [commits](https://api.github.com/repos/Snailclimb/interview-guide/commits?per_page=5)، [contributors](https://api.github.com/repos/Snailclimb/interview-guide/contributors?per_page=5)، [issues sample](https://api.github.com/repos/Snailclimb/interview-guide/issues?state=all&sort=updated&per_page=5)، [contents](https://api.github.com/repos/Snailclimb/interview-guide/contents?ref=master)، [workflows](https://api.github.com/repos/Snailclimb/interview-guide/contents/.github/workflows?ref=master) — GitHub، وُصول 2026-11-30.
- [interview-guide — README](https://raw.githubusercontent.com/Snailclimb/interview-guide/master/README.md)، [LICENSE](https://raw.githubusercontent.com/Snailclimb/interview-guide/master/LICENSE)، [CONTRIBUTING 404](https://raw.githubusercontent.com/Snailclimb/interview-guide/master/CONTRIBUTING.md)، [CHANGELOG 404](https://raw.githubusercontent.com/Snailclimb/interview-guide/master/CHANGELOG.md) — GitHub raw، وُصول 2026-11-30.
- ملاحظة دائمة واحدة لهذا الموضوع: [java-open-source-discovery-quick.md](../../knowledge/github/java-open-source-discovery-quick.md) (baseline جديد).
