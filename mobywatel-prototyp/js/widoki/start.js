let renderStart = () => {
  const count = activeCasesCount();
  const q = state.searchQuery.trim().toLowerCase();
  const list = q ? DOCS.filter(d => d.title.toLowerCase().includes(q)) : DOCS;
  const visibleShortcuts = state.shortcuts.filter(s => s.enabled);
  const shortcutIcon = id => {
    if (id === 'portfel') return ICONS.card(20);
    if (id === 'qr') return ICONS.qr(20);
    if (id === 'auto') return ICONS.car(20);
    return ICONS.pin(20);
  };

  return `
    <div class="view-enter">
      <!-- Nagłówek -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px;">
        <div style="display:flex;align-items:center;gap:12px;min-width:0;">
          ${renderLogoHtml()}
          <div style="min-width:0;">
            <div style="font-size:12.5px;color:var(--muted);font-weight:500;">Dzień dobry</div>
            <div style="font-size:18px;font-weight:800;letter-spacing:-0.025em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Marta Kowalska</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          <button class="icon-circle" aria-label="Okaż dokument" onclick="openQrModal('mDowód')">${ICONS.qr(18)}</button>
          <button class="icon-circle" aria-label="Sprawy" onclick="navigate('sprawy')">
            ${ICONS.bell(18)}
            ${count > 0 ? `<span class="tiny-dot"></span>` : ''}
          </button>
          <button class="icon-circle dark" aria-label="Profil" onclick="navigate('prywatnosc')">MK</button>
        </div>
      </div>

      <!-- Pasek wyszukiwania + wbudowany przycisk AI -->
      <form onsubmit="handleStartSearch(event)" style="position:relative;margin-bottom:14px;">
        <div style="position:relative;display:flex;align-items:center;background:#FFFFFF;border-radius:999px;padding:6px 6px 6px 16px;border:1px solid var(--border);box-shadow:var(--shadow-card);">
          <span style="color:var(--muted-soft);display:flex;margin-right:10px;">${ICONS.search(18)}</span>
          <input
            type="text"
            value="${state.searchQuery}"
            oninput="state.searchQuery=this.value;updateStartCarousel();"
            placeholder="Szukaj lub zapytaj asystenta"
            style="flex:1;min-width:0;border:none;background:transparent;font-size:14px;color:var(--text);outline:none;"
          />
          <button type="submit" style="border:none;border-radius:999px;background:var(--accent);color:#FFFFFF;font-size:12.5px;font-weight:700;padding:9px 15px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;flex-shrink:0;">
            ${ICONS.spark(14)}
            <span>AI</span>
          </button>
        </div>
      </form>

      <button class="dark-card" onclick="navigate('sprawy')" style="width:100%;border:none;padding:15px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;text-align:left;">
        <div style="display:flex;align-items:center;gap:13px;min-width:0;">
          <div style="position:relative;width:40px;height:40px;border-radius:12px;background:var(--dark-soft);display:flex;align-items:center;justify-content:center;color:#FFFFFF;flex-shrink:0;">
            ${ICONS.check(18)}
            ${count > 0 ? `<span style="position:absolute;top:-5px;right:-5px;min-width:19px;height:19px;padding:0 5px;border-radius:999px;background:var(--accent);color:#fff;font-size:10.5px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid var(--dark);">${count}</span>` : ''}
          </div>
          <div style="min-width:0;">
            <div style="font-size:14.5px;font-weight:700;color:#FFFFFF;">${count > 0 ? `${count} ${count === 1 ? 'sprawa czeka' : 'sprawy czekają'} na Ciebie` : 'Wszystkie sprawy załatwione'}</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.62);margin-top:2px;">${count > 0 ? 'Najbliższy termin za 12 dni' : 'Brak zaległych terminów'}</div>
          </div>
        </div>
        <span style="color:rgba(255,255,255,0.55);display:flex;">${ICONS.chevRight(18)}</span>
      </button>

      <div class="section-head">
        <h2 class="section-title">Dokumenty</h2>
        <button class="section-link" onclick="navigate('dokumenty')">Wszystkie</button>
      </div>
      <div class="carousel no-scrollbar" id="startCarousel">
        ${renderStartCarouselItems(list)}
      </div>

      <div class="section-head">
        <h2 class="section-title">Skróty</h2>
        <button class="section-link" onclick="openShortcutsModal()">Edytuj</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;">
        ${visibleShortcuts.map(s => `
          <button class="card" onclick="handleShortcut('${s.id}')" style="padding:13px 6px 11px;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;text-align:center;">
            <div style="width:38px;height:38px;border-radius:12px;background:var(--accent-soft);color:var(--accent);display:flex;align-items:center;justify-content:center;">
              ${shortcutIcon(s.id)}
            </div>
            <span style="font-size:11px;font-weight:600;color:var(--text);line-height:1.25;">${s.label}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

const renderStartCarouselItems = (list) => {
  if (!list.length) {
    return `<div style="font-size:13px;color:var(--muted);padding:12px 2px;">Nie znaleziono dokumentu</div>`;
  }
  return list.map(doc => {
    const b = getDocBadges(doc);
    return `
      <div class="card carousel-card" onclick="openDocModal('${doc.id}')">
        ${renderDocGraphic(doc)}
        <div style="padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#FFFFFF;">
          <span style="font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${doc.title}</span>
          <span class="badge ${b.cls}">${b.short}</span>
        </div>
      </div>`;
  }).join('');
}

const updateStartCarousel = () => {
  const el = document.getElementById('startCarousel');
  if (!el) return;
  const q = state.searchQuery.trim().toLowerCase();
  el.innerHTML = renderStartCarouselItems(q ? DOCS.filter(d => d.title.toLowerCase().includes(q)) : DOCS);
}

const handleStartSearch = (e) => {
  e.preventDefault();
  const q = state.searchQuery.trim();
  state.searchQuery = '';
  if (q) {
    routeKeyword(q);
  } else {
    navigate('asystent');
  }
}

const handleShortcut = (id) => {
  if (id === 'portfel') startScenario('portfel');
  else if (id === 'qr') openQrModal('mDowód');
  else if (id === 'auto') startScenario('oc');
  else if (id === 'adres') startScenario('adres');
}
