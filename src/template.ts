import { Column, KanbanBoard } from './types/kanban';

/** Default board color written when the file has none. */
export const DEFAULT_BOARD_COLOR = '#0f172a';

/** Columns of the standard template: Backlog, Todo, Doing, Done. */
function templateColumns(): Column[] {
  const stamp = Date.now();
  return [
    { id: `col-${stamp}-backlog`, title: '📥 Backlog', color: '#64748b', cards: [] },
    { id: `col-${stamp}-todo`, title: '📝 Todo', color: '#3b82f6', cards: [] },
    { id: `col-${stamp}-doing`, title: '🚧 Doing', color: '#f59e0b', cards: [] },
    { id: `col-${stamp}-done`, title: '✅ Done', color: '#10b981', cards: [] }
  ];
}

/**
 * Returns the board with the template columns added.
 * Tags and board color already in the file are kept.
 */
export function applyTemplate(board: KanbanBoard): KanbanBoard {
  return {
    ...board,
    boardColor: board.boardColor || DEFAULT_BOARD_COLOR,
    tags: board.tags || [],
    columns: templateColumns()
  };
}
