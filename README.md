# Chemistry (26-BS-CH101), step by step

Static Next.js study site for MAKAUT first-year Chemistry (26-BS-CH101): step-by-step lessons with an optional live graph,
an exercise per chapter, a daily test from finished chapters, and three printable final paper exams.

- Branding (name, paper code, title, storage key, share title) lives in `content/site.ts`. Give every site its own `storeKey`.
- Content lives in `content/chapters/*.ts`, listed in `content/index.ts` (schema in `content/types.ts`). LaTeX in `$...$`; chemistry with `\ce{...}` (mhchem).
- Answers: maths expressions, numbers with `unit` + `tol`, word answers (`text` + `accept`), and self-marked written parts (`model` + `points`) in long questions.
- Exam papers in `content/papers.ts` hold questions only; answer keys are not kept in this repo.
- Progress is stored in the browser (localStorage), with an export code and a WhatsApp share.
- `npm run check` validates content (LaTeX renders, answers parse and self-match, bank sizes, paper layout); `npm run build` makes the static export in `out/`.
- Before release: `SUBJECT_FINAL=1 npm run check` (also checks no `sample` chapter is left).
