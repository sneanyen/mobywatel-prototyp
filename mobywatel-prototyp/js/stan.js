let createInitialState = () => {
  return {
    tab: 'start', 
    docStyle: 'card',
    docDetailMode: 'card',
    searchQuery: '',
    casesTab: 'all', 
    peselBlocked: false,
    hideSensitive: false,
    notifyChecks: true,
    shortcuts: [
      { id: 'portfel', label: 'Zgubiłem portfel', enabled: true },
      { id: 'qr', label: 'Okaż dokument', enabled: true },
      { id: 'auto', label: 'Rejestracja auta', enabled: true },
      { id: 'adres', label: 'Zmiana adresu', enabled: true }
    ],
    cases: [
      {
        id: 'oc',
        status: 'todo',
        pill: 'Za 12 dni',
        pillClass: 'badge-red',
        title: 'OC wygasa 12 czerwca',
        desc: 'Škoda Octavia · KR 7A512. Porównamy oferty za Ciebie.',
        cta: 'Odnów OC',
        icon: 'car'
      },
      {
        id: 'pismo',
        status: 'todo',
        pill: 'Nowe pismo',
        pillClass: 'badge-blue',
        title: 'Urząd Skarbowy Kraków',
        desc: 'Wezwanie do wyjaśnień, odpowiedź do 20 czerwca.',
        cta: 'Wyjaśnij mi to',
        icon: 'mail'
      },
      {
        id: 'podatek',
        status: 'todo',
        pill: 'Do 6 czerwca',
        pillClass: 'badge-neutral',
        title: 'Podatek od nieruchomości',
        desc: 'Rata II · 312,00 zł',
        cta: 'Zapłać 312 zł',
        icon: 'cash'
      }
    ],
    assistantScenario: null,
    walletPhase: 'confirm', 
    walletStep: 0,
    walletTimer: null,
    addressDraft: 'ul. Krakowska 18/6, Kraków',
    addressDate: '2026-01-15',
    activities: [
      { title: 'Bank Polski', sub: 'Weryfikacja tożsamości', time: 'Dziś, 09:12' },
      { title: 'Urząd Miasta Krakowa', sub: 'Odczyt adresu zameldowania', time: 'Wczoraj, 14:40' },
      { title: 'Ubezpieczenia OC', sub: 'Sprawdzenie polisy KR 7A512', time: '2 dni temu' }
    ]
  };
}

let state = createInitialState();

function activeCasesCount() {
  return state.cases.filter(c => c.status === 'todo' || c.status === 'progress').length;
}

function getDocBadges(doc) {
  if (state.peselBlocked && doc.id === 'mdowod') {
    return { short: 'Zastrzeżony', long: 'Zastrzeżony', cls: 'badge-red' };
  }
  if (doc.id === 'pojazdy') {
    const oc = state.cases.find(c => c.id === 'oc');
    if (oc && oc.status === 'done') {
      return { short: 'OC ważne', long: 'OC do 12.06.2026', cls: 'badge-green' };
    }
  }
  return { short: doc.shortStatus, long: doc.longStatus, cls: doc.badgeClass };
}

function toast(msg) {
  const host = document.getElementById('toastRoot');
  host.innerHTML = `<div class="toast">${msg}</div>`;
  clearTimeout(window.__t);
  window.__t = setTimeout(() => { host.innerHTML = ''; }, 2400);
}
