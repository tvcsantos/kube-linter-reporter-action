<!-- markdownlint-disable MD013 MD033 MD041 -->

![KubeLinter Reporter Action banner: a Kubernetes manifest with a flagged line turns into a tidy report](docs/images/banner.svg)

<p align="center">
  <a href="https://github.com/tvcsantos/kube-linter-reporter-action/actions/workflows/ci.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/tvcsantos/kube-linter-reporter-action/ci.yml?branch=main&amp;label=build"></a>
  <a href="https://github.com/tvcsantos/kube-linter-reporter-action/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/tvcsantos/kube-linter-reporter-action"></a>
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/tvcsantos/kube-linter-reporter-action"></a>
</p>
<!-- markdownlint-enable MD013 MD033 MD041 -->

# KubeLinter Reporter Action

KubeLinter Reporter Action is a GitHub Action that turns
[KubeLinter](https://github.com/stackrox/kube-linter) results into a readable
report on your pull requests.

![A pull request comment titled "Invalid Kubernetes manifests found!" with a table listing the problems in each manifest](docs/images/pr_comment_error_example.png)

## Motivation

KubeLinter checks Kubernetes YAML files and Helm charts against best practices,
but in a workflow its findings end up in the log. To read them you have to open
the run, pick the failed job and scroll through the output.

This action puts those findings where your team is already looking: in a pull
request comment, a check or the workflow summary.

## Key features

- **See what's wrong and how to fix it.** Each row names the resource, explains
  the problem, suggests a remediation and links to the KubeLinter check.
- **Choose where each report appears.** Post a comment for reviewers, add a pass
  or fail check beside your other checks, or write a summary on the workflow
  run. You can use several at once.
- **Keep the conversation tidy.** The newest comment replaces the previous one,
  so nobody acts on old results.
- **Decide when a problem should stop the work.** Start by only showing
  problems, then let the same report fail the run once you're ready.

## Quick start

Save KubeLinter's JSON results to a file, then pass that file to the action. The
job needs permission to write checks and pull request comments.

```yaml
permissions:
  contents: read
  checks: write
  pull-requests: write
```

```yaml
- name: Run KubeLinter
  run: kube-linter lint --format json manifests/ > kube-linter.json

- name: Report the results
  if: ${{ !cancelled() }}
  uses: tvcsantos/kube-linter-reporter-action@v3
  with:
    file: kube-linter.json
```

Pull requests get a comment and a check, and everything else gets a check. Where
to go next:

- [See a complete workflow](./docs/usage.md#example-workflow)
- [Choose where reports appear](./docs/usage.md#report-modes) and see an example
  of each
- [Look up every setting](#inputs)
- [Fix missing comments or checks](./docs/usage.md#troubleshooting)

## Inputs

| Input                   | Required | Default                                          | Description                                             |
| ----------------------- | -------- | ------------------------------------------------ | ------------------------------------------------------- |
| `file`                  | Yes      |                                                  | Path to the KubeLinter JSON results file                |
| `modes`                 | No       | See [report modes](./docs/usage.md#report-modes) | Where the report appears, one mode per line             |
| `show-filename`         | No       | `true`                                           | Show the name of the file each problem was found in     |
| `comment-pr-on-success` | No       | `true`                                           | Comment on the pull request even when nothing was found |
| `fail-on-error`         | No       | `false`                                          | Fail the workflow step when the report contains errors  |
| `token`                 | No       | The workflow's token, `${{ github.token }}`      | Token used to post comments and checks                  |

## Outputs

This action has no outputs.

## Development

You'll need Git and [Node.js](https://nodejs.org/) 24 or later.

### Set up the project

```sh
git clone https://github.com/tvcsantos/kube-linter-reporter-action.git
cd kube-linter-reporter-action
npm ci
```

### Test and build

```sh
npm run format:check
npm run lint
npm run ci-test
npm run bundle
```

The last command formats the project and rebuilds `dist/`, the code GitHub runs.
Commit `dist/` whenever it changes, because CI compares it with the source.

### Run locally

Preview a report from the sample results on your computer.

```sh
cp .env.example .env
touch report.md
GITHUB_STEP_SUMMARY=report.md npm run local-action
```

Open `report.md` to see the report. Each run adds to the end of the file, so
delete it when you're done and leave it out of your commits. To try other
settings, edit your `.env` file.

See the [maintainer guide](./docs/maintaining.md#publish-a-release) for
releases. Past changes are listed in the [changelog](./CHANGELOG.md).

This project is based on the
[Tool Reporter Action Template](https://github.com/tvcsantos/tool-reporter-action-template).

## Contributing

Thanks for helping improve KubeLinter Reporter Action! Before you get started,
take a look at our [contributing guide](./CONTRIBUTING.md) and
[Code of Conduct](./CODE_OF_CONDUCT.md).

## License

KubeLinter Reporter Action is available under the [MIT License](./LICENSE).
