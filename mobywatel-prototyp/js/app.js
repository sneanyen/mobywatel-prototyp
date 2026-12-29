const navigate = (tab) => {
  state.tab = tab;
  closeModal();
  render();
  document.getElementById('appView').scrollTop = 0;
}

const resetState = () => {
  if (state.walletTimer) clearInterval(state.walletTimer);
  state = createInitialState();
  closeModal();
  render();
  toast('Przywrócono stan początkowy');
}

const syncSidebar = () => {
  const host = document.getElementById('sideLogoHost');
  if (host) host.innerHTML = renderLogoHtml();

  const navHost = document.getElementById('sideNavPills');
  if (navHost) {
    const tabs = [
      ['start', 'Start'],
      ['dokumenty', 'Dokumenty'],
      ['asystent', 'Asystent'],
      ['sprawy', 'Sprawy'],
      ['prywatnosc', 'Prywatność']
    ];
    navHost.innerHTML = tabs.map(([id, label]) => `
      <button class="pill-btn ${state.tab === id ? 'active' : ''}" onclick="navigate('${id}')">${label}</button>
    `).join('');
  }

  ['card', 'strip', 'clean'].forEach(st => {
    const btn = document.getElementById(`side-style-${st}`);
    if (btn) btn.classList.toggle('active', state.docStyle === st);
  });
}

const syncBottomNav = () => {
  ['start', 'dokumenty', 'sprawy', 'prywatnosc'].forEach(t => {
    const btn = document.getElementById(`nav-${t}`);
    if (btn) btn.classList.toggle('active', state.tab === t);
  });
  const asLabel = document.getElementById('nav-asystent-label');
  if (asLabel) asLabel.classList.toggle('active', state.tab === 'asystent');

  const badge = document.getElementById('casesBadge');
  const count = activeCasesCount();
  if (badge) {
    badge.style.display = count > 0 ? 'flex' : 'none';
    badge.textContent = count;
  }
}

const render = () => {
  const view = document.getElementById('appView');
  if (state.tab === 'start') view.innerHTML = renderStart();
  else if (state.tab === 'dokumenty') view.innerHTML = renderDokumenty();
  else if (state.tab === 'asystent') view.innerHTML = renderAsystent();
  else if (state.tab === 'sprawy') view.innerHTML = renderSprawy();
  else if (state.tab === 'prywatnosc') view.innerHTML = renderPrywatnosc();
  syncBottomNav();
  syncSidebar();
}

window.addEventListener('DOMContentLoaded', render);
