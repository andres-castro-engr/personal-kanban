// Floating ☰ menu holding the card and column actions.
// Menu items reuse the existing classes/ids (js-edit-card-title, js-card-color, ...)
// so the handlers in events.js keep working unchanged.
(function () {
  let menuEl = null;
  let ownerBtn = null;

  function closeMenu() {
    if (menuEl) menuEl.remove();
    if (ownerBtn) ownerBtn.classList.remove('open');
    menuEl = null;
    ownerBtn = null;
  }

  function setData(el, data) {
    Object.keys(data || {}).forEach((k) => { el.dataset[k] = data[k]; });
  }

  function actionItem(label, opts) {
    const btn = document.createElement('button');
    btn.className = 'menu-item' + (opts.cls ? ' ' + opts.cls : '') + (opts.danger ? ' danger' : '');
    if (opts.id) btn.id = opts.id;
    setData(btn, opts.data);
    btn.textContent = label;
    return btn;
  }

  function colorItem(label, opts) {
    const wrap = document.createElement('label');
    wrap.className = 'menu-item color-picker-wrapper';
    wrap.textContent = label;
    const input = document.createElement('input');
    input.type = 'color';
    if (opts.cls) input.className = opts.cls;
    if (opts.id) input.id = opts.id;
    setData(input, opts.data);
    input.value = opts.value;
    wrap.appendChild(input);
    return wrap;
  }

  function separator() {
    const hr = document.createElement('div');
    hr.className = 'menu-sep';
    return hr;
  }

  function buildItems(btn) {
    const board = window.Core && window.Core.getBoard ? window.Core.getBoard() : null;
    if (!board) return [];
    const colIdx = parseInt(btn.dataset.col, 10);
    const col = board.columns[colIdx];
    if (!col) return [];

    if (btn.dataset.menu === 'card') {
      const cardIdx = parseInt(btn.dataset.card, 10);
      const card = col.cards[cardIdx];
      if (!card) return [];
      const data = { col: colIdx, card: cardIdx };
      return [
        actionItem('✏️  Edit text', { cls: 'js-edit-card-title', data }),
        actionItem('🏷️  Tags', { cls: 'js-edit-tags', data }),
        colorItem('🎨  Color', { cls: 'js-card-color', data, value: card.color || '#ffffff' }),
        separator(),
        actionItem('🗑️  Delete card', { cls: 'js-delete-card', data, danger: true })
      ];
    }

    const data = { col: colIdx };
    return [
      actionItem('➕  Add a card', { cls: 'js-add-card', data }),
      actionItem('✏️  Rename', { cls: 'js-edit-col-title', data }),
      colorItem('🎨  Column color', { cls: 'js-column-color', data, value: col.color || '#f1f5f9' }),
      separator(),
      actionItem('🏷️  Manage board tags', { id: 'btnOpenTagModal' }),
      colorItem('🖌️  Board color', { id: 'boardColorPicker', value: board.boardColor || '#0f172a' }),
      separator(),
      actionItem('🗑️  Delete column', { cls: 'js-delete-col', data, danger: true })
    ];
  }

  function openMenu(btn) {
    closeMenu();
    const items = buildItems(btn);
    if (items.length === 0) return;

    menuEl = document.createElement('div');
    menuEl.className = 'action-menu';
    items.forEach((it) => menuEl.appendChild(it));
    document.body.appendChild(menuEl);
    ownerBtn = btn;
    btn.classList.add('open');

    // Place it below the button, right-aligned, kept inside the viewport
    const r = btn.getBoundingClientRect();
    const mw = menuEl.offsetWidth;
    const mh = menuEl.offsetHeight;
    let left = r.right - mw;
    let top = r.bottom + 4;
    if (left < 4) left = 4;
    if (left + mw > window.innerWidth - 4) left = window.innerWidth - mw - 4;
    if (top + mh > window.innerHeight - 4) top = Math.max(4, r.top - mh - 4);
    menuEl.style.left = left + 'px';
    menuEl.style.top = top + 'px';
  }

  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('.js-menu-toggle');
    if (toggle) {
      if (ownerBtn === toggle) closeMenu();
      else openMenu(toggle);
      return;
    }

    if (menuEl && menuEl.contains(e.target)) {
      // Color items: keep the menu open until a color is picked (change event)
      if (e.target.closest('label')) return;
      // Let events.js handle the action, then close
      setTimeout(closeMenu, 0);
      return;
    }

    closeMenu();
  });

  document.addEventListener('change', (e) => {
    if (menuEl && menuEl.contains(e.target)) setTimeout(closeMenu, 0);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', closeMenu);
  document.addEventListener('scroll', (e) => {
    if (menuEl && !menuEl.contains(e.target)) closeMenu();
  }, true);

  window.Kanban = window.Kanban || {};
  window.Kanban.closeMenu = closeMenu;
})();
