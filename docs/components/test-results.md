# Test results

A test run, from the Figma kit (Test results page, [`2711:5239`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-5239)). Built from [Trace](trace.md) and [Code block](code-block.md).

```bash
npx shadcn add kaungu/Wright/test-results
```

```tsx
<TestResults total={5} failed={1}>
  <TestResultsSuite name="payment.test.ts" total={2} failed={1}>
    <TestResultsTest name="charges the saved card" />
    <TestResultsTest name="retries a declined card" status="failed">
      Expected 2 charge attempts, received 1
    </TestResultsTest>
  </TestResultsSuite>
</TestResults>
```

| Figma | Code |
|---|---|
| Status passed, failed | Read from `failed` |
| Status running | `status="running"` with `command`; a plain line until the tests end |
| Ran 5 tests, 1 failed | Written for you from `total`, `failed` and `skipped`; `title` replaces it |
| Suites | `TestResultsSuite`, open when a test in it failed |
| Tests | `TestResultsTest` with `status` passed, failed or skipped; children are the error |

Screen readers hear passed or failed after each test's name, because the icons are hidden from them.
