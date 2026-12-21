# Test Results

The following results were recorded from the project terminal using `npm.cmd test`.

## Summary

- Tests run: 19
- Passed: 19
- Failed: 0
- Skipped: 0
- StudyBuddy tests: 9

## Recorded output

```text
> test
> node --test tests/*.test.mjs

✔ structured output accepts schema and rejects malformed output (2.5103ms)
✔ tool invocation and invalid arguments (1.2211ms)
✔ unauthorized and unapproved actions never execute (0.6377ms)
✔ prompt injection cannot grant tool permissions (0.8312ms)
✔ execution stops at limit (1.5628ms)
✔ repeated failures stop at retry budget (0.7643ms)
✔ goal completion stops immediately (1.6239ms)
✔ grading reproduces supplied example and boundary coefficients (0.9805ms)
✔ grading rejects invalid scores, weeks, and unexplained override (0.4527ms)
✔ proposal/report validation rejects headings-only and TODO templates (8.5664ms)
✔ accepts and trims study material (1.0005ms)
✔ rejects empty study material (0.4774ms)
✔ includes the study material in the AI prompt (1.8462ms)
✔ accepts a complete study guide (1.5491ms)
✔ rejects an empty AI response (0.2102ms)
✔ rejects a response with fewer than three questions (0.2052ms)
✔ rejects a response without a summary (0.1686ms)
✔ rejects a response without an answer key (0.1512ms)
✔ rejects a guide with too few summary points for the notes (0.8252ms)
ℹ tests 19
ℹ suites 0
ℹ pass 19
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1419.1862
```
