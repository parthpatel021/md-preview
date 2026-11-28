# Contributing

Thanks for helping! Bug reports, ideas and pull requests are all welcome.

## Questions and ideas

Ask in [Discussions](https://github.com/parthpatel021/md-preview/discussions).
Use [Issues](https://github.com/parthpatel021/md-preview/issues) for bugs and concrete feature requests.

## Set up

You need Node.js 22+ and VS Code 1.74+.

```sh
git clone https://github.com/<your-user>/md-preview.git   # your fork
cd md-preview
npm ci
```

Open the folder in VS Code and press **F5**. A new Extension Development Host
window starts with the extension loaded; open any `.md` file there to try it.
`npm run watch` recompiles on save.

## Check your change

```sh
npm run lint
npm test        # compiles, lints, then runs the tests in a downloaded VS Code
```

On a Linux machine without a display, run `xvfb-run -a npm test`.
Tests live in `src/test/`. Add one when you fix a bug or add a feature.

## Open a pull request

1. Create a branch from `master`.
2. Keep the change focused, and add a line under `[Unreleased]` in `CHANGELOG.md`.
3. Push to your fork and open a pull request. Fill in the template.

CI runs compile, lint and tests on every pull request; it must be green before merge.
