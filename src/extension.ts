import * as vscode from 'vscode';
import { parseMarkdownToBoard } from './parsers/parseMarkdownToBoard';
import { parseBoardToMarkdown } from './parsers/parseBoardToMarkdown';
import { getHtmlForWebview } from './webview/getHtmlForWebview';
import { applyTemplate } from './template';

export class KanbanEditorProvider implements vscode.CustomTextEditorProvider {
  public static register(context: vscode.ExtensionContext): vscode.Disposable {
    const provider = new KanbanEditorProvider(context);
    // Keep the webview alive while its tab is hidden, so switching tabs does not reload it
    return vscode.window.registerCustomEditorProvider('kanbanViewer.option', provider, {
      webviewOptions: { retainContextWhenHidden: true }
    });
  }

  constructor(private readonly context: vscode.ExtensionContext) {}

  public async resolveCustomTextEditor(
    document: vscode.TextDocument,
    webviewPanel: vscode.WebviewPanel,
    _token: vscode.CancellationToken
  ): Promise<void> {
    
    webviewPanel.webview.options = {
      enableScripts: true,
      localResourceRoots: [
        vscode.Uri.joinPath(this.context.extensionUri, 'out')
      ]
    };

    // Asignar el HTML de la vista
    webviewPanel.webview.html = getHtmlForWebview(webviewPanel.webview, this.context.extensionUri);

    const updateWebview = () => {
      const text = document.getText();
      const boardData = parseMarkdownToBoard(text);
      webviewPanel.webview.postMessage({ type: 'LOAD_BOARD', data: boardData });
    };

    webviewPanel.webview.onDidReceiveMessage(async (message) => {
      switch (message.type) {
        // The webview asks for the board every time it (re)loads
        case 'READY':
          updateWebview();
          return;
        case 'SAVE_BOARD': {
          const markdownContent = parseBoardToMarkdown(message.data);
          await this.updateDocument(document, markdownContent);
          return;
        }
        // Empty board: fill the file with the Backlog / Todo / Doing / Done template
        case 'CREATE_FROM_TEMPLATE': {
          const current = parseMarkdownToBoard(document.getText());
          if (current.columns.length > 0) {
            updateWebview();
            return;
          }
          await this.updateDocument(document, parseBoardToMarkdown(applyTemplate(current)));
          return;
        }
        // Columns are managed in the Markdown: open the file in the text editor
        case 'OPEN_AS_TEXT':
          await vscode.commands.executeCommand('vscode.openWith', document.uri, 'default');
          return;
      }
    });

    // Suscribirse a cambios si el archivo se edita por fuera
    const changeDocumentSubscription = vscode.workspace.onDidChangeTextDocument((e) => {
      // Ignore events without content changes (save, dirty state)
      if (e.document.uri.toString() === document.uri.toString() && e.contentChanges.length > 0) {
        updateWebview();
      }
    });

    webviewPanel.onDidDispose(() => {
      changeDocumentSubscription.dispose();
    });

    updateWebview();
  }

  private async updateDocument(document: vscode.TextDocument, newContent: string): Promise<void> {
    if (document.getText() === newContent) {
      return;
    }
    const edit = new vscode.WorkspaceEdit();
    edit.replace(
      document.uri,
      new vscode.Range(0, 0, document.lineCount, 0),
      newContent
    );
    const applied = await vscode.workspace.applyEdit(edit);
    // Write to disk right away so board changes are never left unsaved
    if (applied) {
      await document.save();
    }
  }
}

// Punto de entrada de la extensión
export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(KanbanEditorProvider.register(context));
}

export function deactivate() {}