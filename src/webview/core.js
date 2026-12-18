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

    (board.columns || []).forEach((col, colIdx) => {
      if (window.Kanban && typeof window.Kanban.createColumnElement === 'function') {
        boardEl.appendChild(window.Kanban.createColumnElement(col, colIdx, board.tags));
      }
    });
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
