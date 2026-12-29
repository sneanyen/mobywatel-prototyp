const openDocModal = (docId) => {
  const doc = DOCS.find(d => d.id === docId);
  const b = getDocBadges(doc);
  const isMdowod = doc.id === 'mdowod';
  const showScreen = isMdowod && state.docDetailMode === 'screen';
  const fotoUrl = resolveAssetUrl(ASSET_FILES.fotoMarta);
  const mask = (v, m = '•••••••••••') => state.hideSensitive ? m : v;
  const fieldsById = {
    mdowod: [
      ['Imię i nazwisko', mask('Marta Kowalska', '•••• ••••••••••')],
      ['Data urodzenia', mask('14.07.1991', '••.••.••••')],
      ['PESEL', mask('910714•••••', '•••••••••••')],
      ['Seria i numer', mask('ABC 123456', '••• ••••••')]
    ],
    prawoJazdy: [
      ['Imię i nazwisko', mask('Marta Kowalska', '•••• ••••••••••')],
      ['Kategoria', 'B'],
      ['Wydano', '02.09.2023'],
      ['Ważne do', '02.09.2038']
    ],
    pojazdy: [
      ['Pojazd', 'Škoda Octavia'],
      ['Rok produkcji', '2019'],
      ['Numer rejestracyjny', mask('KR 7A512', '•• •••••')],
      ['Polisa OC', state.cases.find(c => c.id === 'oc').status === 'done' ? 'Do 12.06.2026' : 'Do 12.06.2025']
    ],
    kdr: [
      ['Posiadacz', mask('Marta Kowalska', '•••• ••••••••••')],
      ['Uprawnienia', 'Rodzina 3+'],
      ['Numer karty', mask('KDR 0048 2190', 'KDR •••• ••••')]
    ],
    legitymacja: [
      ['Posiadacz', mask('Marta Kowalska', '•••• ••••••••••')],
      ['Ważna do', '31.03.2027'],
      ['Status', 'Aktywna']
    ]
  }[doc.id];

  const root = document.getElementById('modalRoot');
  root.style.display = 'block';
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal()">
      <div class="modal-sheet" onclick="event.stopPropagation()">
        <div class="sheet-handle"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h3 style="margin:0;font-size:20px;font-weight:800;letter-spacing:-0.02em;">${doc.title}</h3>
          <span class="badge ${b.cls}">${b.long}</span>
        </div>

        ${isMdowod ? `
          <div class="segmented" style="margin-bottom:14px;">
            <button class="seg-btn ${state.docDetailMode === 'card' ? 'active' : ''}" onclick="state.docDetailMode='card';openDocModal('mdowod');">Karta</button>
            <button class="seg-btn ${state.docDetailMode === 'screen' ? 'active' : ''}" onclick="state.docDetailMode='screen';openDocModal('mdowod');">Ekran mDowodu</button>
          </div>
        ` : ''}

        ${showScreen ? `
          <div class="md-screen">
            <div class="md-head">
              <img src="${resolveAssetUrl(ASSET_FILES.logo)}" alt="" />
              <span>Dokument przykładowy</span>
            </div>
            <div class="md-body">
              <img class="md-photo" src="${fotoUrl}" alt="Zdjęcie)" />
              <dl>
                <dt>Imię (imiona)</dt><dd>${mask('MARTA', '•••••')}</dd>
                <dt>Nazwisko</dt><dd>${mask('KOWALSKA', '••••••••')}</dd>
                <dt>Obywatelstwo</dt><dd>POLSKIE</dd>
                <dt>Data urodzenia</dt><dd>${mask('14.07.1991', '••.••.••••')}</dd>
                <dt>Numer PESEL</dt><dd>${mask('910714•••••', '•••••••••••')}</dd>
              </dl>
            </div>
            <div class="md-foot">Dane fikcyjne.</div>
          </div>
          <button class="btn-secondary" style="margin-bottom:8px;" onclick="state.hideSensitive=!state.hideSensitive;openDocModal('mdowod')">${state.hideSensitive ? 'Pokaż dane' : 'Ukryj dane'}</button>
        ` : `
          <div style="margin-bottom:14px;">
            ${renderDocGraphic(doc, 'card', true)}
          </div>
        `}

        ${isMdowod && !showScreen && fotoUrl ? `
          <div class="card" style="padding:12px;display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <img src="${fotoUrl}" alt="Portret" style="width:52px;height:66px;object-fit:cover;border-radius:10px;filter:none;opacity:1;" onerror="this.remove()" />
            <div>
              <div style="font-size:14.5px;font-weight:700;">${mask('Marta Kowalska', '•••• ••••••••••')}</div>
              <div style="font-size:12px;color:var(--muted);">Obywatelstwo polskie</div>
            </div>
          </div>
        ` : ''}

        <div class="card" style="padding:4px 16px;margin-bottom:14px;">
          ${fieldsById.map(([k, v], i) => `
            <div style="display:flex;justify-content:space-between;gap:12px;padding:12px 0;${i < fieldsById.length - 1 ? 'border-bottom:1px solid var(--separator);' : ''}font-size:13.5px;">
              <span style="color:var(--muted);">${k}</span>
              <strong>${v}</strong>
            </div>
          `).join('')}
        </div>

        <button class="btn-primary" onclick="openQrModal('${doc.title}')" style="margin-bottom:8px;">Pokaż kod QR</button>
        <div style="text-align:center;font-size:11.5px;color:var(--muted-soft);">Dane przykładowe</div>
      </div>
    </div>
  `;
}

let qrTimer = null;
const QR_SECONDS = 180;

let stopQrTimer = () => {
  clearInterval(qrTimer);
  qrTimer = null;
}

let qrSvg = (text) => {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  return qr.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
}

const openQrModal = (title) => {
  stopQrTimer();
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const endsAt = Date.now() + QR_SECONDS * 1000;
  const root = document.getElementById('modalRoot');
  root.style.display = 'block';
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal()">
      <div class="modal-sheet" onclick="event.stopPropagation()">
        <div class="sheet-handle"></div>
        <h3 style="margin:0 0 4px;font-size:19px;font-weight:800;text-align:center;">Okaż dokument</h3>
        <p style="margin:0 0 14px;font-size:13px;color:var(--muted);text-align:center;">${title} · kod demonstracyjny</p>
        <div class="card" style="padding:18px;text-align:center;margin-bottom:14px;">
          <div class="qr-box" id="qrBox">${qrSvg(`PROTOTYP mObywatel - dane fikcyjne - kod ${code}`)}</div>
          <div style="font-size:24px;font-weight:800;letter-spacing:0.18em;">${code}</div>
          <div class="qr-bar"><span id="qrBar"></span></div>
          <div id="qrLeft" role="timer" style="font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums;"></div>
        </div>
        <button class="btn-primary" id="qrRenew" style="display:none;margin-bottom:8px;">Wygeneruj nowy kod</button>
        <button class="btn-secondary" onclick="closeModal()">Zamknij</button>
      </div>
    </div>
  `;
  document.getElementById('qrRenew').onclick = () => openQrModal(title);
  const tick = () => {
    const label = document.getElementById('qrLeft');
    if (!label) return stopQrTimer();
    const ms = Math.max(0, endsAt-Date.now());
    const sec = Math.ceil(ms/1000);
    document.getElementById('qrBar').style.width = `${ms/(QR_SECONDS*10)}%`;
    label.textContent = sec
      ? `Ważny przez ${String(Math.floor(sec/60)).padStart(2, '0')}:${String(sec%60).padStart(2, '0')}`
      : 'Kod wygasł';
    if (!sec) {
      stopQrTimer();
      document.getElementById('qrBox').classList.add('expired');
      document.getElementById('qrRenew').style.display = '';
    }
  };
  tick();
  qrTimer = setInterval(tick, 250);
}

const openPaymentModal = () => {
  const root = document.getElementById('modalRoot');
  root.style.display = 'block';
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal()">
      <div class="modal-sheet" onclick="event.stopPropagation()">
        <div class="sheet-handle"></div>
        <h3 style="margin:0 0 4px;font-size:19px;font-weight:800;">Podatek od nieruchomości</h3>
        <p style="margin:0 0 16px;font-size:13px;color:var(--muted);">Rata II · termin 6 czerwca</p>
        <div class="card" style="padding:16px;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span style="font-size:13.5px;color:var(--muted);">Kwota do zapłaty</span>
          <strong style="font-size:20px;">312,00 zł</strong>
        </div>
        <button class="btn-primary" onclick="confirmTaxPayment('BLIK')" style="margin-bottom:8px;">Zapłać BLIK</button>
        <button class="btn-secondary" onclick="confirmTaxPayment('Przelew')">Szybki przelew</button>
      </div>
    </div>
  `;
}

const confirmTaxPayment = (method) => {
  const tax = state.cases.find(c => c.id === 'podatek');
  if (tax) {
    tax.status = 'done';
    tax.pill = 'Opłacone';
    tax.pillClass = 'badge-green';
    tax.cta = 'Zobacz potwierdzenie';
  }
  state.activities.unshift({ title: 'Urząd Miasta Krakowa', sub: `Opłata podatku · ${method}`, time: 'Przed chwilą' });
  closeModal();
  toast(`Opłacono przez ${method}`);
  render();
}

const openShortcutsModal = () => {
  const root = document.getElementById('modalRoot');
  root.style.display = 'block';
  root.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal()">
      <div class="modal-sheet" onclick="event.stopPropagation()">
        <div class="sheet-handle"></div>
        <h3 style="margin:0 0 14px;font-size:19px;font-weight:800;">Edytuj skróty</h3>
        <div class="card" style="overflow:hidden;margin-bottom:16px;">
          ${state.shortcuts.map((s, i) => `
            <div style="padding:13px 16px;display:flex;align-items:center;justify-content:space-between;${i < state.shortcuts.length - 1 ? 'border-bottom:1px solid var(--separator);' : ''}">
              <span style="font-size:14px;font-weight:600;">${s.label}</span>
              <button class="toggle ${s.enabled ? 'on' : ''}" onclick="toggleShortcut('${s.id}')"></button>
            </div>
          `).join('')}
        </div>
        <button class="btn-primary" onclick="closeModal()">Gotowe</button>
      </div>
    </div>
  `;
}

let toggleShortcut = (id) => {
  const s = state.shortcuts.find(x => x.id === id);
  if (s) s.enabled = !s.enabled;
  openShortcutsModal();
  render();
}

let closeModal = () => {
  stopQrTimer();
  const root = document.getElementById('modalRoot');
  root.style.display = 'none';
  root.innerHTML = '';
}
