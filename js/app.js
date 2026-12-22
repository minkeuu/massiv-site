// МАССИВ — логика сайта: каталог, фильтры, избранное, модальные окна, заказ.
// Избранное и выбранные варианты хранятся в localStorage.
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7 C12 20.7 4.3 13.9 4.3 9 C4.3 6.3 6.4 4.4 8.8 4.4 C10.2 4.4 11.4 5.1 12 6.1 C12.6 5.1 13.8 4.4 15.2 4.4 C17.6 4.4 19.7 6.3 19.7 9 C19.7 13.9 12 20.7 12 20.7 Z"/></svg>';

  function loadJSON(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v === null || v === undefined ? fallback : v; }
    catch (e) { return fallback; }
  }

  const state = {
    cat: 'all',
    wood: 'all',
    sort: 'pop',
    favs: new Set((Array.isArray(loadJSON('massiv-favs', [])) ? loadJSON('massiv-favs', []) : [])),
    variants: loadJSON('massiv-variants', {}),
    orderItems: null,
  };

  const saveFavs = () => localStorage.setItem('massiv-favs', JSON.stringify([...state.favs]));
  const saveVariants = () => localStorage.setItem('massiv-variants', JSON.stringify(state.variants));
  const fmt = (n) => n.toLocaleString('ru-RU') + ' ₽';

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  const productById = (id) => PRODUCTS.find((p) => p.id === id);
  const variantOf = (p, idx) => p.variants[Math.min(idx || 0, p.variants.length - 1)];

  /* ---------- Оверлеи: показать/скрыть, блокировка прокрутки, фокус ---------- */

  let lastFocus = null;
  const openLayers = [];

  function showLayer(el) {
    clearTimeout(el._hideTimer);
    el.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    openLayers.push(el);
    document.body.classList.add('locked');
  }
  function hideLayer(el) {
    el.classList.remove('show');
    const i = openLayers.indexOf(el);
    if (i > -1) openLayers.splice(i, 1);
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => { el.hidden = true; }, 240);
    if (!openLayers.length) document.body.classList.remove('locked');
    if (lastFocus && document.contains(lastFocus)) { lastFocus.focus(); lastFocus = null; }
  }
  function topLayer() { return openLayers[openLayers.length - 1] || null; }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openLayers.length) {
      const t = topLayer();
      if (t === drawer) closeDrawer(); else hideLayer(t);
      return;
    }
    if (e.key === 'Tab' && openLayers.length) trapFocus(e);
  });

  function trapFocus(e) {
    const layer = topLayer();
    const focusables = $$('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])', layer)
      .filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- Появление при скролле ---------- */

  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }) : null;

  function observeReveals(root) {
    $$('.reveal', root || document).forEach((el) => {
      if (io) io.observe(el); else el.classList.add('in');
    });
  }

  /* ---------- Герой ---------- */

  function renderHero() {
    const art = $('#hero-art');
    if (art) art.innerHTML = MASSIV.illustration('armchair', WOODS.walnut);
  }

  /* ---------- Каталог ---------- */

  function filtered() {
    let list = PRODUCTS.filter((p) =>
      (state.cat === 'all' || p.cat === state.cat) &&
      (state.wood === 'all' || p.wood === state.wood));
    if (state.sort === 'price-asc') list = list.slice().sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list = list.slice().sort((a, b) => b.price - a.price);
    else list = list.slice().sort((a, b) => a.pop - b.pop);
    return list;
  }

  function cardHTML(p, i) {
    const w = WOODS[p.wood];
    const fav = state.favs.has(p.id);
    return (
      '<article class="card reveal" data-id="' + p.id + '" style="--tint:' + w.tint + ';transition-delay:' + (i % 3) * 70 + 'ms">' +
        '<div class="card-media">' +
          '<button class="media-open" data-act="open" aria-label="Открыть карточку: ' + p.name + ', ' + p.sub + '">' +
            MASSIV.illustration(p.ill, w) +
          '</button>' +
          '<span class="wood-chip"><i style="--chip:' + w.chip + '"></i>' + w.name + '</span>' +
          (p.badge ? '<span class="badge">' + p.badge + '</span>' : '') +
          '<button class="fav-btn" data-act="fav" data-fav-id="' + p.id + '" aria-pressed="' + fav + '" aria-label="' +
            (fav ? 'Убрать из избранного: ' : 'Добавить в избранное: ') + p.name + '">' + HEART + '</button>' +
        '</div>' +
        '<div class="card-body">' +
          '<button class="card-title" data-act="open" data-id="' + p.id + '">' + p.name + '</button>' +
          '<span class="card-sub">' + p.sub + '</span>' +
          '<span class="card-dims">' + p.dims + '</span>' +
          '<div class="card-foot">' +
            '<span class="price">' + fmt(p.price) + '</span>' +
            '<button class="btn btn-ghost btn-small" data-act="order" data-id="' + p.id + '">Заказать</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderCatalog() {
    const list = filtered();
    grid.innerHTML = list.map(cardHTML).join('');
    const empty = $('#catalog-empty');
    empty.hidden = list.length > 0;
    $('#catalog-count').textContent = list.length + ' ' + plural(list.length, 'предмет', 'предмета', 'предметов');
    observeReveals(grid);
  }

  function renderChips() {
    const catRow = $('#cat-chips');
    catRow.innerHTML = CATEGORIES.map((c) =>
      '<button class="chip" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + c.label + '</button>'
    ).join('');
    const woodRow = $('#wood-chips');
    const woods = ['all'].concat(Object.keys(WOODS));
    woodRow.innerHTML = woods.map((k) => {
      const label = k === 'all' ? 'Любая порода' : WOODS[k].name;
      const dot = k === 'all' ? '' : '<i class="dot" style="background:' + WOODS[k].chip + '"></i>';
      return '<button class="chip" data-wood="' + k + '" aria-pressed="' + (state.wood === k) + '">' + dot + label + '</button>';
    }).join('');
  }

  const grid = $('#catalog-grid');

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const card = btn.closest('.card');
    const id = card ? card.dataset.id : null;
    const act = btn.dataset.act;
    if (act === 'open') openProduct(id, btn);
    else if (act === 'fav') toggleFav(id, btn);
    else if (act === 'order') openOrder([{ id: id, vIndex: variantIndex(id) }], btn);
  });

  $('#cat-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-cat]');
    if (!chip) return;
    state.cat = chip.dataset.cat;
    renderChips(); renderCatalog();
  });
  $('#wood-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-wood]');
    if (!chip) return;
    state.wood = chip.dataset.wood;
    renderChips(); renderCatalog();
  });
  $('#sort-select').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });
  $('#reset-filters').addEventListener('click', () => {
    state.cat = 'all'; state.wood = 'all';
    renderChips(); renderCatalog();
  });

  /* ---------- Избранное ---------- */

  function toggleFav(id, btn) {
    const p = productById(id);
    if (!p) return;
    if (state.favs.has(id)) state.favs.delete(id); else state.favs.add(id);
    saveFavs();
    $$('[data-fav-id="' + id + '"]').forEach((b) => {
      b.setAttribute('aria-pressed', String(state.favs.has(id)));
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
    });
    updateFavBadge();
    renderDrawer();
    const inModal = $('#product-backdrop .modal-fav');
    if (inModal && inModal.dataset.favId === id) syncModalFavLabel(inModal, p);
  }

  function updateFavBadge() {
    const badge = $('#fav-badge');
    const n = state.favs.size;
    badge.hidden = n === 0;
    badge.textContent = String(n);
    $('#fav-toggle').setAttribute('aria-label', n ? 'Избранное: ' + n + ' ' + plural(n, 'предмет', 'предмета', 'предметов') : 'Избранное пусто');
  }

  /* ---------- Панель избранного ---------- */

  const drawer = $('#drawer');
  const drawerBackdrop = $('#drawer-backdrop');

  function openDrawer(btn) {
    lastFocus = btn || $('#fav-toggle');
    renderDrawer();
    showLayer(drawerBackdrop);
    clearTimeout(drawer._hideTimer);
    drawer.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => drawer.classList.add('show')));
    openLayers.push(drawer);
    $('#drawer .icon-btn').focus();
  }
  function closeDrawer() {
    drawer.classList.remove('show');
    clearTimeout(drawer._hideTimer);
    drawer._hideTimer = setTimeout(() => { drawer.hidden = true; }, 240);
    const i = openLayers.indexOf(drawer);
    if (i > -1) openLayers.splice(i, 1);
    hideLayer(drawerBackdrop);
    if (lastFocus && document.contains(lastFocus)) { lastFocus.focus(); lastFocus = null; }
  }

  function drawerItems() {
    return PRODUCTS.filter((p) => state.favs.has(p.id))
      .map((p) => ({ p: p, vIndex: variantIndex(p.id) }));
  }

  function renderDrawer() {
    const items = drawerItems();
    const list = $('#drawer-list');
    const empty = $('#drawer-empty');
    const foot = $('#drawer-foot');
    empty.hidden = items.length > 0;
    foot.hidden = items.length === 0;
    list.innerHTML = items.map(({ p, vIndex }) => {
      const w = WOODS[p.wood];
      const v = variantOf(p, vIndex);
      return (
        '<li class="drawer-item" style="--tint:' + w.tint + '">' +
          '<span class="thumb">' + MASSIV.illustration(p.ill, w) + '</span>' +
          '<span><span class="t">' + p.name + '</span><br><span class="s">' + w.name + ' · ' + v.label + '</span></span>' +
          '<span style="text-align:right"><span class="p">' + fmt(v.price) + '</span><br>' +
          '<button class="remove" data-remove="' + p.id + '">Убрать</button></span>' +
        '</li>'
      );
    }).join('');
    const total = items.reduce((s, { p, vIndex }) => s + variantOf(p, vIndex).price, 0);
    $('#drawer-total').textContent = fmt(total);
  }

  drawer.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove]');
    if (rm) { toggleFav(rm.dataset.remove, null); return; }
    if (e.target.closest('#drawer-close')) { closeDrawer(); return; }
    if (e.target.closest('#drawer-order')) {
      const items = drawerItems().map(({ p, vIndex }) => ({ id: p.id, vIndex: vIndex }));
      closeDrawer();
      openOrder(items, null);
      return;
    }
    if (e.target.closest('#drawer-catalog')) {
      closeDrawer();
      $('#catalog').scrollIntoView({ behavior: 'smooth' });
    }
  });
  drawerBackdrop.addEventListener('click', closeDrawer);
  $('#fav-toggle').addEventListener('click', (e) => openDrawer(e.currentTarget));

  /* ---------- Модальная карточка товара ---------- */

  const productBackdrop = $('#product-backdrop');
  let modalProductId = null;

  function variantIndex(id) {
    const p = productById(id);
    const saved = state.variants[id];
    return Math.min(saved || 0, p.variants.length - 1);
  }

  function syncModalFavLabel(btn, p) {
    const fav = state.favs.has(p.id);
    btn.textContent = fav ? 'Убрать из избранного' : 'В избранное';
    btn.setAttribute('aria-pressed', String(fav));
    btn.classList.toggle('btn-ghost', true);
  }

  function openProduct(id, trigger) {
    const p = productById(id);
    if (!p) return;
    modalProductId = id;
    lastFocus = trigger || null;
    const w = WOODS[p.wood];
    const vIndex = variantIndex(id);
    const v = variantOf(p, vIndex);
    const fav = state.favs.has(id);

    $('#product-content').innerHTML =
      '<div class="product-grid" style="--tint:' + w.tint + '">' +
        '<div class="product-media">' + MASSIV.illustration(p.ill, w) + '</div>' +
        '<div class="product-info">' +
          '<span class="wood-chip"><i style="--chip:' + w.chip + '"></i>' + w.name + '</span>' +
          '<h2>' + p.name + '</h2>' +
          '<p class="product-sub">' + p.sub + ' · ' + p.dims + '</p>' +
          '<p class="product-desc">' + p.desc + '</p>' +
          '<ul class="product-specs">' +
            '<li>Покрытие: масло с воском, можно обновить самим</li>' +
            '<li>Изготовление под заказ, сборка в мастерской</li>' +
            '<li>Доставка по России, подъём и сборка включены</li>' +
          '</ul>' +
          (p.variants.length > 1
            ? '<span class="variant-label">Размер или исполнение</span>' +
              '<div class="variant-row" role="group" aria-label="Выбор варианта">' +
              p.variants.map((vv, i) =>
                '<button class="chip" data-vindex="' + i + '" aria-pressed="' + (i === vIndex) + '">' + vv.label + '</button>'
              ).join('') + '</div>'
            : '') +
          '<p class="product-price" id="product-price">' + fmt(v.price) + '</p>' +
          '<div class="product-actions">' +
            '<button class="btn btn-primary" id="product-order">Оформить заказ</button>' +
            '<button class="btn btn-ghost modal-fav" data-fav-id="' + id + '" aria-pressed="' + fav + '"></button>' +
          '</div>' +
        '</div>' +
      '</div>';

    syncModalFavLabel($('#product-content .modal-fav'), p);

    showLayer(productBackdrop);
    $('#product-close').focus();
  }

  // Единственный обработчик кликов внутри карточки товара (вешается один раз).
  $('#product-content').addEventListener('click', (e) => {
    const p = productById(modalProductId);
    if (!p) return;
    const chip = e.target.closest('[data-vindex]');
    if (chip) {
      const idx = Number(chip.dataset.vindex);
      state.variants[p.id] = idx;
      saveVariants();
      $$('[data-vindex]', $('#product-content')).forEach((c) =>
        c.setAttribute('aria-pressed', String(Number(c.dataset.vindex) === idx)));
      $('#product-price').textContent = fmt(variantOf(p, idx).price);
      return;
    }
    if (e.target.closest('#product-order')) {
      const items = [{ id: p.id, vIndex: variantIndex(p.id) }];
      hideLayer(productBackdrop);
      modalProductId = null;
      openOrder(items, null);
      return;
    }
    const favBtn = e.target.closest('.modal-fav');
    if (favBtn) toggleFav(p.id, favBtn);
  });

  $('#product-close').addEventListener('click', () => { hideLayer(productBackdrop); modalProductId = null; });
  productBackdrop.addEventListener('click', (e) => { if (e.target === productBackdrop) { hideLayer(productBackdrop); modalProductId = null; } });

  /* ---------- Заказ ---------- */

  const orderBackdrop = $('#order-backdrop');

  function openOrder(items, trigger) {
    lastFocus = trigger || document.activeElement;
    state.orderItems = items && items.length ? items : null;
    renderOrderItems();
    $('#order-success').hidden = true;
    $('#order-form-wrap').hidden = false;
    showLayer(orderBackdrop);
    $('#order-name').focus();
  }

  function renderOrderItems() {
    const list = $('#order-items');
    const totalRow = $('#order-total-row');
    if (!state.orderItems) {
      list.innerHTML = '<li><span class="thumb" style="--tint:#E9E1CF">' + MASSIV.illustration('armchair', WOODS.walnut) + '</span>' +
        '<span><span class="t">Индивидуальный проект</span><br><span class="m">Любой предмет из каталога или по вашему эскизу</span></span><span class="p">—</span></li>';
      totalRow.hidden = true;
      return;
    }
    let total = 0;
    list.innerHTML = state.orderItems.map(({ id, vIndex }) => {
      const p = productById(id);
      const w = WOODS[p.wood];
      const v = variantOf(p, vIndex);
      total += v.price;
      return (
        '<li style="--tint:' + w.tint + '">' +
          '<span class="thumb">' + MASSIV.illustration(p.ill, w) + '</span>' +
          '<span><span class="t">' + p.name + '</span><br><span class="m">' + w.name + ' · ' + v.label + '</span></span>' +
          '<span class="p">' + fmt(v.price) + '</span>' +
        '</li>'
      );
    }).join('');
    totalRow.hidden = false;
    $('#order-total').textContent = fmt(total);
  }

  function setErr(fieldId, msg) {
    const field = $('#' + fieldId).closest('.field, .consent');
    field.classList.toggle('invalid', Boolean(msg));
    const err = $('.err', field);
    if (err && msg) err.textContent = msg;
  }

  $('#order-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#order-name').value.trim();
    const phone = $('#order-phone').value.trim();
    const consent = $('#order-consent').checked;
    const digits = phone.replace(/\D/g, '');
    let ok = true;
    if (name.length < 2) { setErr('order-name', 'Укажите имя — как к вам обращаться'); ok = false; } else setErr('order-name', '');
    if (digits.length < 10 || digits.length > 12) { setErr('order-phone', 'Укажите телефон в формате +7 900 000-00-00'); ok = false; } else setErr('order-phone', '');
    if (!consent) { setErr('order-consent', 'Нужно согласие на обработку данных'); ok = false; } else setErr('order-consent', '');
    if (!ok) return;

    const num = 'МСВ-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    $('#order-num').textContent = num;
    $('#order-form-wrap').hidden = true;
    $('#order-success').hidden = false;
    $('#order-form').reset();
    $('#order-success .btn').focus();
  });

  ['order-name', 'order-phone'].forEach((id) => {
    $('#' + id).addEventListener('input', () => setErr(id, ''));
  });
  $('#order-consent').addEventListener('change', () => setErr('order-consent', ''));

  $('#order-close').addEventListener('click', () => hideLayer(orderBackdrop));
  $('#order-done').addEventListener('click', () => hideLayer(orderBackdrop));
  orderBackdrop.addEventListener('click', (e) => { if (e.target === orderBackdrop) hideLayer(orderBackdrop); });

  /* ---------- Шапка и меню ---------- */

  $$('[data-order-empty]').forEach((b) => b.addEventListener('click', () => openOrder([], b)));

  const burger = $('#burger');
  const mobileMenu = $('#mobile-menu');
  burger.addEventListener('click', () => {
    const open = mobileMenu.hidden;
    mobileMenu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
  });
  mobileMenu.addEventListener('click', (e) => {
    if (e.target.closest('a')) { mobileMenu.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- Породы ---------- */

  function renderWoodRows() {
    const desc = {
      oak: 'Прочный и стабильный. Со временем темнеет до тёплой патины.',
      ash: 'Светлый и упругий. Хорошо держит изгиб и ударную нагрузку.',
      walnut: 'Тёмный и декоративный. Ценится за рисунок годичных колец.',
      pine: 'Мягкая, тёплого тона. Требует бережного отношения к влаге.',
    };
    $('#wood-rows').innerHTML = Object.keys(WOODS).map((k) => {
      const w = WOODS[k];
      const swatch =
        '<svg viewBox="0 0 96 60" aria-hidden="true"><rect width="96" height="60" rx="10" fill="' + w.chip + '"/>' +
        '<path d="M-6 18 Q30 10 60 20 T102 16" fill="none" stroke="' + w.dark + '" stroke-width="2.5" opacity=".65"/>' +
        '<path d="M-6 38 Q26 30 58 40 T102 34" fill="none" stroke="' + w.dark + '" stroke-width="2.5" opacity=".5"/>' +
        '<path d="M-6 52 Q34 46 66 54 T102 50" fill="none" stroke="' + w.dark + '" stroke-width="2" opacity=".35"/></svg>';
      return '<div class="wood-row reveal"><span class="swatch">' + swatch + '</span><h3>' + w.name + '</h3><p>' + desc[k] + '</p></div>';
    }).join('');
  }

  /* ---------- Старт ---------- */

  renderHero();
  renderChips();
  renderCatalog();
  renderWoodRows();
  updateFavBadge();
  observeReveals(document);
})();