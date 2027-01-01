# Create Unit Test(s)

You are an expert software engineer tasked with creating unit tests for the
repository. Your specific task is to generate unit tests that are clear,
concise, and useful for developers working on the project.

## Guidelines

Ensure you adhere to the following guidelines when creating unit tests:

- Use a clear and consistent format for the unit tests
- Include a summary of the functionality being tested
- Use descriptive test names that clearly convey their purpose
- Ensure tests cover both the main path of success and edge cases
- Use proper assertions to validate the expected outcomes
- Use `jest` for writing and running tests
- Place unit tests in the `__tests__` directory
- Use fixtures for any necessary test data, placed in the `__fixtures__`
  directory

## Example

Use the following as an example of how to structure your unit tests:

```typescript
/**
 * Unit tests for src/report/kube-linter-report-generator.ts
 */
import { KubeLinterReportGenerator } from '../src/report/kube-linter-report-generator.js'

const generator = KubeLinterReportGenerator.getInstance()
const entry = {
  Diagnostic: { Message: 'bad' },
  Check: 'dangling-service',
  Remediation: 'fix it',
  Object: {
    Metadata: { FilePath: 'a-file.yaml' },
    K8sObject: {
      Namespace: 'dev',
      Name: 'my service',
      GroupVersionKind: { Group: 'apps', Version: 'v1', Kind: 'Service' }
    }
  }
}

describe('kube-linter-report-generator.ts', () => {
  it('Shows or hides filenames', async () => {
    const data = { Reports: [entry] }

    const shown = await generator.generateReport(data, { showFilename: true })
    const hidden = await generator.generateReport(data, { showFilename: false })

    expect(shown.report).toContain(
      '| a&#8209;file.yaml | my&nbsp;service | dev | Service | apps/v1 | [dangling&#8209;service](https://github.com/stackrox/kube-linter/blob/main/docs/generated/checks.md#dangling-service) | bad | fix it |'
    )
    expect(hidden.report).not.toContain('file.yaml')
  })

  it('Truncates reports to the maximum size', async () => {
    const result = await generator.generateReport(
      { Reports: Array(50).fill(entry) },
      { showFilename: true, maxSize: 1000 }
    )

    expect(result.truncated).toBe(true)
    expect(result.report.length).toBeLessThanOrEqual(1000)
  })
})
```
