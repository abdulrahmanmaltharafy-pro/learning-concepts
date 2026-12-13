---
title: AI-assisted development
type: radar
status: mixed
sources:
  - https://github.com/anomalyco/opencode/releases/tag/v2.4.3
  - https://opencode.ai/docs/mcp-servers/
  - https://opencode.ai/docs/skills/
  - https://github.com/github/github-mcp-server
  - https://github.com/vercel-labs/skills
  - https://github.com/modelcontextprotocol/registry
  - https://github.com/anthropics/skills
  - https://registry.modelcontextprotocol.io/
updated: 2026-11-30
ring: TRIAL
---

# AI-assisted development — radar history

> الحلقة `TRIAL` في الـ frontmatter هي الموقف الإجمالي لمساحة العمل (منصّة جاهزة + تكاملات قيد التجربة)؛ الحلقات الفعلية لكل تقنية مسجّلة في الجدول. المراجعة السابقة: `baseline established` — لا يوجد قرار radar سابق في هذا المجلد عند كتابة هذا السجل.
> السياق: مساحة تعلّم Docker على Windows، مع OpenCode كأداة فعلية، وخلفيات ASP.NET Core / .NET وSpring Boot. الـ daemon لم يكن متصلًا وقت الفحص، لذلك لا توجد تجربة محلية تعتمد على حاوية.

| Date | Ring | Previous ring | Reason | Evidence | Review trigger |
|---|---|---|---|---|---|
| 2026-11-30 | ADOPT | baseline | OpenCode V2: إصدار مستقر v2.4.3، ترخيص MIT، وثائق رسمية، وتثبيت محلي v2.4.2 مع Skills مسجّلة.global؛ لا يعتمد على إعلان فقط | [v2.4.3 release](https://github.com/anomalyco/opencode/releases/tag/v2.4.3)، [MCP docs](https://opencode.ai/docs/mcp-servers/)، [Skills docs](https://opencode.ai/docs/skills/) | قبل الترقية إلى v2.4.3 أو 2026-12-15 أو أي advisory خاص بـ OpenCode |
| 2026-11-30 | TRIAL | baseline | GitHub MCP Server: رسمي ومُصان (commit 2026-11-27) وملائم لـ Issue tracker، لكن مخطط دليل OpenCode قديم ولا اختبار محلي؛ أعلى من ASSESS وأدنى من ADOPT | [repo](https://github.com/github/github-mcp-server)، [OpenCode guide](https://raw.githubusercontent.com/github/github-mcp-server/main/docs/installation-guides/install-opencode.md)، [latest commit](https://api.github.com/repos/github/github-mcp-server/commits?per_page=1) | بعد تجربة قراءة فقط بترجمة `mcp.servers` أو 2026-12-15 |
| 2026-11-30 | TRIAL | baseline | `skills` CLI + skills.sh: MIT وصيانة 2026-11-30 وتثبيت مباشر في `.agents/skills` الذي يفهمه V2 مع lockfile مُقفل؛ يبقى أدنى من ADOPT لغياب التثبيت المحلي وفحص Node | [skills](https://github.com/vercel-labs/skills)، [Skills for OpenCode](https://skills.sh/agent/opencode)، [latest commit](https://api.github.com/repos/vercel-labs/skills/commits?per_page=1) | بعد تثبيت واحد بـ `--frozen-lockfile` والتحقق من جلسة جديدة أو 2026-12-15 |
| 2026-11-30 | ASSESS | baseline | Official MCP Registry: discovery مركزي رسمي ونشط، لكنه preview بـ API freeze v0.1 وتاريخ GA `غير موثّق`؛ أعلى من HOLD لأن المشروع فعلي، وأدنى من TRIAL لغياب الثبات | [registry](https://github.com/modelcontextprotocol/registry)، [site](https://registry.modelcontextprotocol.io/)، [latest commit](https://api.github.com/repos/modelcontextprotocol/registry/commits?per_page=1) | إعلان GA أو بيان رسمي بالاستقرار أو 2026-12-15 |
| 2026-11-30 | ASSESS | baseline | `anthropics/skills`: قالب `SKILL.md` ومستودع مُصان حتى 2026-11-16، لكن نطاق Apache 2.0 وأوامر `/plugin` مع OpenCode V2 `غير موثّق`؛ أعلى من HOLD للقيمة المرجعية وأدنى من TRIAL لغياب مسار تثبيت مُتحقق | [anthropics/skills](https://github.com/anthropics/skills)، [latest commit](https://api.github.com/repos/anthropics/skills/commits?per_page=1) | تأكيد ترخيص لكل مهارة أو نسخ القالب محليًا بنجاح أو 2026-12-15 |
| 2026-11-30 | HOLD | baseline | Claude Code: لا CHANGELOG رسمي مقروء ولا دليل محلي في هذه الجولة؛ لا يُستنتج من تعذّر الوصول وجود تحديث أو غيابه | [Daily Radar 2026-11-30](../../research/daily/2026-11-30-daily-radar.md) — قسم فجوة التحقق | CHANGELOG رسمي مقروء + إصدار مؤرخ + تجربة محدودة أو 2026-12-15 |

## Risk / missing evidence

- لا يوجد اختبار محلي لأي تكامل: الـ daemon غير متصل، والإصدار المثبّت هو v2.4.2 بينما المستقر الأحدث v2.4.3، وإصدار Node في البيئة لم يُفحص.
- دليل GitHub الرسمي لـ OpenCode يستخدم `mcp.github` و`enabled: true`، بينما وثائق V2 تنص على `mcp.servers` و`disabled`؛ مقتطفات الدليل `غير موثّق` للتوافق مع V2.
- `skills` CLI يفعّل التيليمتريا افتراضيًا، وادعاء «75 وكيلًا» غير موثّق مستقلًا، ومعرّفات المسارات قد تتعارض صامتًا.
- `anthropics/skills` لا يعرض `LICENSE` في الجذر؛ تعميم Apache 2.0 وتوافق `/plugin` مع V2 غير موثّقين.
- Official MCP Registry ما زال preview؛ GA وتاريخ استقرار البيانات `غير موثّق`.
- Claude Code وCursor: تعذّر فتح صفحات رسمية وحجب websearch برمز HTTP 403؛ الحالة `غير موثّق`.
- قيود Windows الموثّقة في تقارير سابقة: سباق junction في خادم Filesystem، وتخزين أسرار MCP Inspector غير المشفّر عند غياب keychain؛ لم تُختبر في هذه البيئة.

## التحليل (Analysis)

- لا حلقة مبنية على إعلان منفرد: ADOPT مرتبط بإصدار مستقر وتثبيت فعلي؛ TRIAL مرتبط بترخيص وصيانة وأمر تثبيت موثّق؛ ASSESS مرتبط بحالة منتج موثّقة لكنها غير مستقرة؛ HOLD مرتبط بغياب دليل مقروء لا بحكم تقني.
- التقييم (`HIGH`/`MEDIUM`/`LOW`) لا يطابق الحلقة بالضرورة: GitHub MCP Server و`skills` CLI كلاهما `HIGH PRIORITY` لكنهما TRIAL لأن الأدلة المحلية ناقصة.
- الترتيب المنطقي للتكامل: OpenCode V2 أولًا (المنصّة)، ثم MCP Inspector للتحقق، ثم تجربة قراءة فقط لـ GitHub MCP Server، ثم تثبيت مهارة واحدة مُقفلة عبر `skills` CLI.

## التوصية (Recommendation)

- اعتمد OpenCode V2 كمنصّة، وانتظر الترقية إلى v2.4.3 في جلسة معزولة قبل تعميم الميزات خلف flags.
- ابدأ كل خادم MCP جديد بـ `disabled: true` ووضع قراءة فقط، وترجم أي مثال إلى `mcp.servers` قبل التنفيذ.
- ثبّت أي مهارة خارجية بـ `--frozen-lockfile` وبمعرّف مسار معروف، مع `DISABLE_TELEMETRY=1`.
- لا ترفع Claude Code من HOLD قبل توفّر مصدر رسمي مقروء ودليل محلي؛ لا تُعامل Registry كمصدر سماح/حظر نهائي قبل GA.
- المراجعة القادمة: 2026-12-15 أو حدث سابق مذكور في جدول الحلقات، أيهما أقرب.

التقرير الكامل: [Technology Radar 2026-11-30](../../research/radar/2026-11-30-technology-radar-ai-assisted-dev.md)
