import * as vscode from 'vscode'

export function activate(context: vscode.ExtensionContext) {
  const addComponent = vscode.commands.registerCommand('nasiui.addComponent', () => {
    const registryUrl = vscode.workspace
      .getConfiguration('nasiui')
      .get<string>('registryUrl', 'https://registry.nasiui.dev')

    vscode.window.showInformationMessage(
      `NasiUI: Add a component with \`npx @nasiui/cli add <name>\`. Registry: ${registryUrl}`,
    )
  })

  const openDocs = vscode.commands.registerCommand('nasiui.openDocs', () => {
    vscode.env.openExternal(vscode.Uri.parse('https://docs.nasiui.dev'))
    vscode.window.showInformationMessage('Opening NasiUI documentation…')
  })

  context.subscriptions.push(addComponent, openDocs)
}

export function deactivate() {}
