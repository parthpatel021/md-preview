# Markdown Previewer Plus

Live Markdown preview for VS Code that updates as you type and scrolls with your editor.

[![Install in VS Code](https://img.shields.io/badge/VS%20Code-Install-007ACC?logo=visualstudiocode&logoColor=white)](https://vscode.dev/redirect?url=vscode:extension/ParthPatel.md-preview)
[![Marketplace version](https://img.shields.io/visual-studio-marketplace/v/ParthPatel.md-preview?label=Marketplace)](https://marketplace.visualstudio.com/items?itemName=ParthPatel.md-preview)
[![CI](https://github.com/parthpatel021/md-preview/actions/workflows/ci.yml/badge.svg)](https://github.com/parthpatel021/md-preview/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

<!-- TODO: demo GIF goes here: ![Typing in a Markdown file while the preview follows](assets/demo.gif) -->

## Install

```sh
code --install-extension ParthPatel.md-preview
```

Or search for **Markdown Previewer Plus** in the Extensions view, or open it on the
[Marketplace](https://marketplace.visualstudio.com/items?itemName=ParthPatel.md-preview).

## Features

- Preview refreshes on every edit
- Two-way scroll sync: scroll the editor and the preview follows, and the other way round
- Opens when you switch to a Markdown file and closes when you leave it
- Keeps its state when the panel is hidden

## Usage

1. Open any `.md` file. The preview opens beside it.
2. Edit as usual; the preview updates instantly.
3. If you closed the preview, run **Open Markdown Preview** (`md-preview.openPreview`) from the Command Palette.

## Requirements

VS Code 1.74 or newer.

## Settings

This extension does not add any settings yet.

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).
Questions go to [Discussions](https://github.com/parthpatel021/md-preview/discussions).

## Release notes

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE). The preview uses the [`marked`](https://github.com/markedjs/marked) parser (MIT).
