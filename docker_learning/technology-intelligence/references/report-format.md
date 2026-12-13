# Report format

Shared report contract. All reports are written in Arabic prose; keep framework names, API names, identifiers, version numbers, code, and commands in English.

## Structure — all ten sections, every mode

1. Executive Summary — الملخص التنفيذي
2. Latest Technology News — أحدث أخبار التقنية
3. New AI Tools — أدوات الذكاء الاصطناعي الجديدة
4. Developer Tools and Skills — أدوات المطورين والمهارات
5. Framework and Language Updates — تحديثات الأطر واللغات
6. Engineering Best Practices — أفضل ممارسات هندسة البرمجيات
7. Open Source Discoveries — اكتشافات المصادر المفتوحة
8. Technical Analysis — التحليل التقني
9. Recommendations — التوصيات
10. Sources — المصادر

Keep the numbering exact. Write the Arabic heading with the English name in parentheses on first use, then Arabic headings in later sections.

## Finding block

Use this shape inside any section:

```markdown
### <name> — <version or status>
- الحقائق المؤكدة: <source-backed facts only, with dates>
- التحليل: <inference, clearly separated>
- الحالة: موثّق | غير موثّق
- المصادر: [Title](URL) — Publisher، نُشر YYYY-MM-DD، وُصول YYYY-MM-DD
```

Section 9 carries the full decision record from `evaluation-framework.md`: rating, reason, evidence, risk, next action.

## Separation rule

Verified facts, analysis, and personal recommendations never share one sentence. If a sentence contains both a source claim and a judgement, split it.

## Source list

Section 10 lists every URL cited in the report with publisher, publication date, and access date. No URL that was not actually opened appears there.

## Empty-section rule

If a mode has no verified item for a section, keep the heading and write:

`لا توجد تطورات مؤكدة ضمن النافذة الزمنية المحددة.`

## Mode templates

- Daily Radar: `../../templates/daily-report.md`
- Weekly Intelligence: `../../templates/weekly-report.md`
- Deep Research: `../../templates/deep-research.md`
- Comparison: `../../templates/comparison.md`
- Trend Analysis: `../../templates/trend-analysis.md`
- GitHub Intelligence: `../../templates/github-intelligence.md`
- Technology Radar: `../../templates/technology-radar.md`
- Learning Roadmap: `../../templates/learning-roadmap.md`
- Project Applicability: `../../templates/project-applicability.md`

Extended analytical reports keep these ten sections; topic-specific detail belongs in section 8 and the decision in section 9.

## Completion checklist

- [ ] Ten numbered sections present.
- [ ] Every important finding has source URL, publication date, version/status.
- [ ] Every unverified claim is marked `غير موثّق`.
- [ ] Recommendations have priority + reason + risk.
- [ ] Facts / analysis / recommendation are separated.
- [ ] Arabic prose, English technical terms, code in the target language.
- [ ] Filename and folder match the mode.
- [ ] Dedupe check against existing research was performed.
