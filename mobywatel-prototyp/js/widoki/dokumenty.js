let renderDokumenty = () => {
  return `
    <div class="view-enter">
      <h1 style="margin:4px 0 4px;font-size:28px;font-weight:800;letter-spacing:-0.03em;">Dokumenty</h1>
      <p style="margin:0 0 16px;font-size:14px;color:var(--muted);">Dotknij karty, aby zobaczyć szczegóły i kod QR.</p>

      <div class="segmented" style="margin-bottom:16px;">
        <button class="seg-btn ${state.docStyle === 'card' ? 'active' : ''}" onclick="setDocStyle('card')">Karty</button>
        <button class="seg-btn ${state.docStyle === 'strip' ? 'active' : ''}" onclick="setDocStyle('strip')">Paski</button>
        <button class="seg-btn ${state.docStyle === 'clean' ? 'active' : ''}" onclick="setDocStyle('clean')">Czyste</button>
      </div>

      <div style="display:flex;flex-direction:column;gap:14px;">
        ${DOCS.map(doc => {
          const b = getDocBadges(doc);
          return `
            <div class="card" onclick="openDocModal('${doc.id}')" style="overflow:hidden;cursor:pointer;transition:transform 0.15s ease;">
              ${renderDocGraphic(doc)}
              <div style="padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#FFFFFF;">
                <span style="font-size:15px;font-weight:700;">${doc.title}</span>
                <span class="badge ${b.cls}">${b.long}</span>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

const setDocStyle = (style) => {
  state.docStyle = style;
  render();
}
