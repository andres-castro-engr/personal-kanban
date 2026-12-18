// Columns rendering utilities
(function () {
  window.Kanban = window.Kanban || {};

  window.Kanban.createColumnElement = function (col, colIdx, tags) {
    const colEl = document.createElement('div');
    colEl.className = 'column js-column';
    colEl.draggable = true;
    colEl.dataset.col = colIdx;

    if (col.color) colEl.style.backgroundColor = col.color;

    // Header
    const header = document.createElement('div');
    header.className = 'column-header';

    const titleSpan = document.createElement('span');
    titleSpan.className = 'js-col-title';
    titleSpan.dataset.col = colIdx;
    titleSpan.style.cursor = 'pointer';
    titleSpan.title = 'Double click to edit name';
    titleSpan.textContent = col.title;

    const headerActions = document.createElement('div');
    headerActions.className = 'column-header-actions';

    // Column actions live in the ☰ menu (see menu.js)
    const menuBtn = document.createElement('button');
    menuBtn.className = 'icon-btn menu-btn js-menu-toggle';
    menuBtn.dataset.menu = 'column';
    menuBtn.dataset.col = colIdx;
    menuBtn.title = 'Actions';
    menuBtn.textContent = '☰';

    headerActions.appendChild(menuBtn);

    header.appendChild(titleSpan);
    header.appendChild(headerActions);

    colEl.appendChild(header);

    // Cards container
    const cardsContainer = document.createElement('div');
    cardsContainer.className = 'cards-container js-cards-container';
    cardsContainer.dataset.col = colIdx;

    (col.cards || []).forEach((card, cardIdx) => {
      if (window.Kanban && typeof window.Kanban.createCardElement === 'function') {
        cardsContainer.appendChild(window.Kanban.createCardElement(card, colIdx, cardIdx, tags));
      }
    });

    colEl.appendChild(cardsContainer);

    const addCardBtn = document.createElement('button');
    addCardBtn.className = 'add-card-btn js-add-card';
    addCardBtn.dataset.col = colIdx;
    addCardBtn.textContent = '+ Add a card';

    colEl.appendChild(addCardBtn);

    return colEl;
  };
})();
