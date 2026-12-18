// Cards rendering utilities
(function () {
  window.Kanban = window.Kanban || {};

  window.Kanban.createCardElement = function (card, colIdx, cardIdx, tags) {
    const cardEl = document.createElement('div');
    cardEl.className = 'card js-card';
    cardEl.draggable = true;
    cardEl.dataset.col = colIdx;
    cardEl.dataset.card = cardIdx;
    if (card.color) cardEl.style.backgroundColor = card.color;

    const tagsDiv = document.createElement('div');
    tagsDiv.className = 'card-tags';
    (card.tags || []).forEach((tagId) => {
      const tag = (tags || []).find((t) => t.id === tagId);
      if (!tag) return;
      const span = document.createElement('span');
      span.className = 'tag-badge';
      span.style.background = tag.color;
      span.textContent = tag.name;
      tagsDiv.appendChild(span);
    });

    const header = document.createElement('div');
    header.className = 'card-header';

    const titleDiv = document.createElement('div');
    titleDiv.className = 'card-title js-card-title';
    titleDiv.dataset.col = colIdx;
    titleDiv.dataset.card = cardIdx;
    titleDiv.title = 'Double click to edit text';
    titleDiv.textContent = card.title;

    // Card actions live in the ☰ menu (see menu.js)
    const menuBtn = document.createElement('button');
    menuBtn.className = 'icon-btn menu-btn js-menu-toggle';
    menuBtn.dataset.menu = 'card';
    menuBtn.dataset.col = colIdx;
    menuBtn.dataset.card = cardIdx;
    menuBtn.title = 'Actions';
    menuBtn.textContent = '☰';

    header.appendChild(titleDiv);
    header.appendChild(menuBtn);

    if (tagsDiv.childElementCount > 0) cardEl.appendChild(tagsDiv);
    cardEl.appendChild(header);

    return cardEl;
  };
})();
