// Core state and render/save logic
(function () {
  const vscode = acquireVsCodeApi();

  let board = { tags: [], columns: [], boardColor: '#0f172a' };

  // Keep the board in the webview state so it survives the tab being hidden
  function remember() {
    try { vscode.setState({ board }); } catch (e) { /* non-serializable state: ignore */ }
  }

  function setBoard(data) {
    board = data || { tags: [], columns: [] };
    window.Core.currentBoard = board;
    remember();
  }

  function getBoard() {
    return board;
  }

  function save() {
    remember();
    vscode.postMessage({ type: 'SAVE_BOARD', data: board });
  }

  function render() {
    const boardEl = document.getElementById('board');
    if (!boardEl) return;

    if (board.boardColor) {
      document.body.style.background = board.boardColor;
      const boardPicker = document.getElementById('boardColorPicker');
      if (boardPicker) boardPicker.value = board.boardColor;
    }

    boardEl.innerHTML = '';

    if (!board.columns || board.columns.length === 0) {
      boardEl.appendChild(createEmptyState());
      return;
    }

    (board.columns || []).forEach((col, colIdx) => {
      if (window.Kanban && typeof window.Kanban.createColumnElement === 'function') {
        boardEl.appendChild(window.Kanban.createColumnElement(col, colIdx, board.tags));
      }
    });
  }

  // Shown when the file has no column: offer the standard template and explain
  // that columns are managed in the Markdown file
  function createEmptyState() {
    const t = window.I18n ? window.I18n.t : (k) => k;

    const panel = document.createElement('div');
    panel.className = 'empty-state';

    const title = document.createElement('h2');
    title.textContent = t('emptyTitle');

    const text = document.createElement('p');
    text.textContent = t('emptyText');

    const createBtn = document.createElement('button');
    createBtn.id = 'btnCreateFromTemplate';
    createBtn.textContent = t('emptyCreate');
    createBtn.addEventListener('click', () => {
      createBtn.disabled = true;
      vscode.postMessage({ type: 'CREATE_FROM_TEMPLATE' });
    });

    const note = document.createElement('p');
    note.className = 'empty-state-note';
    if (window.I18n) window.I18n.appendRichText(note, t('emptyColumnsNote'));
    else note.textContent = t('emptyColumnsNote');

    const openTextBtn = document.createElement('button');
    openTextBtn.id = 'btnOpenAsText';
    openTextBtn.className = 'secondary';
    openTextBtn.textContent = t('emptyOpenText');
    openTextBtn.addEventListener('click', () => {
      vscode.postMessage({ type: 'OPEN_AS_TEXT' });
    });

    panel.appendChild(title);
    panel.appendChild(text);
    panel.appendChild(createBtn);
    panel.appendChild(note);
    panel.appendChild(openTextBtn);
    return panel;
  }

  // Called once all scripts are loaded: show the remembered board right away,
  // then ask the extension for the current file content
  function ready() {
    const saved = vscode.getState();
    if (saved && saved.board) {
      board = saved.board;
      window.Core.currentBoard = board;
      render();
    }
    vscode.postMessage({ type: 'READY' });
  }

  window.Core = window.Core || {};
  window.Core.ready = ready;
  window.Core.setBoard = setBoard;
  window.Core.getBoard = getBoard;
  window.Core.save = save;
  window.Core.render = render;
  window.Core.currentBoard = board;

})();
