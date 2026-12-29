let renderSprawy = () => {
  const list = state.cases.filter(c => {
    if (state.casesTab === 'all') return true;
    return c.status === state.casesTab;
  });

  const iconWrap = c => {
    const bg = c.icon === 'mail' ? 'var(--blue-bg)' : c.icon === 'cash' ? 'var(--surface-muted)' : c.icon === 'pin' ? 'var(--amber-bg)' : 'var(--accent-soft)';
    const col = c.icon === 'mail' ? 'var(--blue-text)' : c.icon === 'cash' ? 'var(--text)' : c.icon === 'pin' ? 'var(--amber-text)' : 'var(--accent)';
    const svg = c.icon === 'mail' ? ICONS.mail(19) : c.icon === 'cash' ? ICONS.cash(19) : c.icon === 'pin' ? ICONS.pin(19) : ICONS.car(19);
    return `
      <div style="position:relative;width:44px;height:44px;border-radius:14px;background:${bg};color:${col};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${svg}
        ${c.status === 'todo' ? `<span style="position:absolute;top:-3px;right:-3px;width:9px;height:9px;border-radius:50%;background:var(--accent);border:2px solid #FFFFFF;"></span>` : ''}
      </div>`;
  };

  return `
    <div class="view-enter">
      <h1 style="margin:4px 0 4px;font-size:28px;font-weight:800;letter-spacing:-0.03em;">Sprawy</h1>
      <p style="margin:0 0 16px;font-size:14px;color:var(--muted);">Pomagamy je załatwić, a nie tylko o nich przypominamy.</p>

      <div class="segmented" style="margin-bottom:16px;">
        <button class="seg-btn ${state.casesTab === 'all' ? 'active' : ''}" onclick="state.casesTab='all';render();">Wszystkie</button>
        <button class="seg-btn ${state.casesTab === 'todo' ? 'active' : ''}" onclick="state.casesTab='todo';render();">Do zrobienia</button>
        <button class="seg-btn ${state.casesTab === 'progress' ? 'active' : ''}" onclick="state.casesTab='progress';render();">W toku</button>
      </div>

      <div style="display:flex;flex-direction:column;gap:13px;">
        ${list.length ? list.map(c => `
          <div class="card" style="padding:16px;">
            <div style="display:flex;align-items:flex-start;gap:13px;margin-bottom:14px;">
              ${iconWrap(c)}
              <div style="min-width:0;flex:1;">
                <span class="badge ${c.pillClass}" style="margin-bottom:6px;">${c.pill}</span>
                <div style="font-size:15.5px;font-weight:700;color:var(--text);">${c.title}</div>
                <div style="font-size:13px;color:var(--muted);margin-top:3px;line-height:1.4;">${c.desc}</div>
              </div>
            </div>
            <button class="${c.status === 'done' ? 'btn-secondary' : 'btn-primary'}" onclick="handleCaseCta('${c.id}')">${c.cta}</button>
          </div>
        `).join('') : `<div class="card" style="padding:26px;text-align:center;font-size:13.5px;color:var(--muted);">Brak spraw w tej zakładce</div>`}
      </div>
    </div>
  `;
}

const handleCaseCta = (id) => {
  if (id === 'oc') startScenario('oc');
  else if (id === 'pismo') startScenario('pismo');
  else if (id === 'podatek') openPaymentModal();
  else toast('Wniosek oczekuje na rozpatrzenie');
}
