# NasiUI VS Code Extension

Snippets and commands for working with [NasiUI](https://nasiui.dev) components in React and Next.js projects.

## Features

- **Snippets** — Quick-insert templates for Button, Card, Dialog, Input, Form, Select, and Toast
- **Add Component** — Reminder to run `@nasiui/cli add` with your configured registry URL
- **Open Docs** — Opens https://docs.nasiui.dev in your browser

## Snippets

| Prefix       | Description                       |
| ------------ | --------------------------------- |
| `nui-button` | Button component                  |
| `nui-card`   | Card with header, content, footer |
| `nui-dialog` | Modal dialog                      |
| `nui-input`  | Input with label                  |
| `nui-form`   | React Hook Form setup             |
| `nui-select` | Select dropdown                   |
| `nui-toast`  | Toast trigger                     |

## Configuration

| Setting              | Default                       | Description                         |
| -------------------- | ----------------------------- | ----------------------------------- |
| `nasiui.registryUrl` | `https://registry.nasiui.dev` | Base URL for the component registry |

## Commands

- **NasiUI: Add Component** — Shows CLI usage hint
- **NasiUI: Open Docs** — Opens documentation

## Development

```bash
cd packages/vscode-extension
pnpm install
pnpm compile
```

Press F5 in VS Code to launch the Extension Development Host.

## License

MIT © [NasiUI](https://nasiui.dev)
