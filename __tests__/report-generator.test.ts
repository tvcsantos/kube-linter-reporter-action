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
