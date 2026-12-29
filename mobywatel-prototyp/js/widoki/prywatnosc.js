let renderPrywatnosc = () => {
  return `
    <div class="view-enter">
      <h1 style="margin:4px 0 4px;font-size:28px;font-weight:800;letter-spacing:-0.03em;">Prywatność</h1>
      <p style="margin:0 0 16px;font-size:14px;color:var(--muted);">Pełna kontrola nad Twoimi danymi i dokumentami.</p>

      <div class="dark-card" style="padding:18px;display:flex;align-items:center;gap:14px;margin-bottom:16px;">
        <div style="width:46px;height:46px;border-radius:14px;background:${state.peselBlocked ? 'var(--accent)' : 'rgba(22,163,74,0.22)'};color:${state.peselBlocked ? '#FFFFFF' : '#4ADE80'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          ${ICONS.shield(22)}
        </div>
        <div>
          <div style="font-size:15.5px;font-weight:700;">${state.peselBlocked ? 'PESEL zastrzeżony' : 'Twoje dane są chronione'}</div>
          <div style="font-size:12.5px;color:rgba(255,255,255,0.68);margin-top:2px;">${state.peselBlocked ? 'Blokada aktywna dla wszystkich instytucji' : 'Wszystkie zabezpieczenia są włączone'}</div>
        </div>
      </div>

      <div class="card" style="overflow:hidden;margin-bottom:20px;">
        <div style="padding:15px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--separator);">
          <div>
            <div style="font-size:14.5px;font-weight:600;">Blokada numeru PESEL</div>
            <div style="font-size:12px;color:var(--muted);">Ochrona przed nieuprawnionym użyciem</div>
          </div>
          <button class="toggle ${state.peselBlocked ? 'on' : ''}" onclick="togglePesel()"></button>
        </div>
        <div style="padding:15px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--separator);">
          <div>
            <div style="font-size:14.5px;font-weight:600;">Ukryj wrażliwe dane</div>
            <div style="font-size:12px;color:var(--muted);">Maskuje numer PESEL na podglądzie</div>
          </div>
          <button class="toggle ${state.hideSensitive ? 'on' : ''}" onclick="state.hideSensitive=!state.hideSensitive;render();"></button>
        </div>
        <div style="padding:15px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <div style="font-size:14.5px;font-weight:600;">Powiadomienia o sprawdzeniach</div>
            <div style="font-size:12px;color:var(--muted);">Informacja po każdym odczycie danych</div>
          </div>
          <button class="toggle ${state.notifyChecks ? 'on' : ''}" onclick="state.notifyChecks=!state.notifyChecks;render();"></button>
        </div>
      </div>

      <div class="section-head" style="margin-top:0;">
        <h2 class="section-title">Ostatnie aktywności</h2>
      </div>
      <div class="card" style="overflow:hidden;margin-bottom:20px;">
        ${state.activities.slice(0, 4).map((a, i, arr) => `
          <div style="padding:13px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;${i < arr.length - 1 ? 'border-bottom:1px solid var(--separator);' : ''}">
            <div>
              <div style="font-size:13.5px;font-weight:600;">${a.title}</div>
              <div style="font-size:12px;color:var(--muted);margin-top:1px;">${a.sub}</div>
            </div>
            <span style="font-size:11.5px;color:var(--muted-soft);white-space:nowrap;">${a.time}</span>
          </div>
        `).join('')}
      </div>

              </div>
  `;
}

const togglePesel = () => {
  state.peselBlocked = !state.peselBlocked;
  state.walletPhase = state.peselBlocked ? 'done' : 'confirm';
  state.walletStep = state.peselBlocked ? 4 : 0;
  toast(state.peselBlocked ? 'Blokada PESEL włączona' : 'Blokada PESEL wyłączona');
  render();
}
