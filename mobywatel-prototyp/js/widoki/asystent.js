let renderAsystent = () => {
  const header = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px;">
      <div style="display:flex;align-items:center;gap:11px;">
        <div style="width:42px;height:42px;border-radius:14px;background:var(--accent);color:#FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(158,11,43,0.22);">
          ${ICONS.spark(20)}
        </div>
        <div>
          <div style="font-size:16px;font-weight:800;letter-spacing:-0.02em;">Asystent</div>
          <div style="font-size:12px;color:var(--muted);display:flex;align-items:center;gap:5px;">
            <span style="width:7px;height:7px;border-radius:50%;background:#16A34A;display:inline-block;"></span>
            Gotowy do pomocy
          </div>
        </div>
      </div>
      ${state.assistantScenario ? `<button class="pill-btn" onclick="resetAssistant()">Nowa rozmowa</button>` : ''}
    </div>
  `;

  let content = '';
  if (!state.assistantScenario) {
    content = `
      <div style="margin:6px 0 22px;">
        <div style="font-size:29px;font-weight:800;letter-spacing:-0.03em;line-height:1.15;">Cześć, Marta.</div>
        <div style="font-size:26px;font-weight:700;letter-spacing:-0.025em;color:#8E8984;line-height:1.2;">W czym mogę pomóc?</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:11px;margin-bottom:18px;">
        ${[
          { key: 'portfel', title: 'Zgubiłem portfel', sub: 'Zastrzeż dokumenty w minutę', icon: ICONS.card(19) },
          { key: 'oc', title: 'Kiedy kończy mi się OC?', sub: 'Sprawdź i odnów polisę', icon: ICONS.car(19) },
          { key: 'pismo', title: 'Wyjaśnij pismo z urzędu', sub: 'Tłumaczę na prostszy język', icon: ICONS.mail(19) },
          { key: 'adres', title: 'Chcę zameldować się pod nowym adresem', sub: 'Wniosek bez wizyty w urzędzie', icon: ICONS.pin(19) }
        ].map(item => `
          <button class="card" onclick="startScenario('${item.key}')" style="width:100%;padding:14px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;cursor:pointer;">
            <div style="display:flex;align-items:center;gap:13px;min-width:0;">
              <div style="width:42px;height:42px;border-radius:14px;background:var(--accent-soft);color:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                ${item.icon}
              </div>
              <div style="min-width:0;">
                <div style="font-size:14.5px;font-weight:700;color:var(--text);line-height:1.25;">${item.title}</div>
                <div style="font-size:12.5px;color:var(--muted);margin-top:2px;">${item.sub}</div>
              </div>
            </div>
            <span style="color:var(--muted-soft);display:flex;">${ICONS.chevRight(18)}</span>
          </button>
        `).join('')}
      </div>
    `;
  } else if (state.assistantScenario === 'portfel') {
    const steps = [
      'Weryfikacja tożsamości',
      'Zastrzeganie w rejestrach',
      'Blokada numeru PESEL',
      'Powiadamianie instytucji'
    ];
    if (state.walletPhase === 'confirm') {
      content = `
        <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;">
          <div class="chat-user">Zgubiłem portfel. Pomóż mi zastrzec dokumenty</div>
          <div class="chat-bot-text">Mogę od razu zastrzec Twój numer PESEL i oznaczyć mDowód jako utracony. Sprawdź szczegóły przed potwierdzeniem.</div>
          <div class="card" style="padding:16px;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--muted);margin-bottom:10px;">CZEGO NIE ZMIENIA</div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;color:var(--text);margin-bottom:12px;">
              <div style="display:flex;gap:8px;"><span style="color:var(--muted);">›</span><span>Fizyczne dokumenty pozostają ważne, dopóki ich nie wymienisz</span></div>
              <div style="display:flex;gap:8px;"><span style="color:var(--muted);">›</span><span>Zastrzeżenie możesz cofnąć w aplikacji</span></div>
            </div>
            <div style="background:var(--bg-app);border-radius:12px;padding:10px 12px;font-size:12.5px;color:var(--text);margin-bottom:14px;">
              Koszt: <strong>0 zł</strong> · Czas: <strong>ok. 10 sekund</strong>
            </div>
            <button class="btn-primary" onclick="confirmWalletBlock()">Potwierdzam</button>
          </div>
        </div>`;
    } else {
      const isDone = state.walletStep >= 4;
      content = `
        <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;">
          <div class="chat-user">Potwierdzam</div>
          <div class="chat-bot-text">${isDone ? 'Gotowe. Twój numer PESEL jest bezpiecznie zastrzeżony.' : 'Weryfikuję tożsamość i zastrzegam dokumenty…'}</div>
          <div class="card" style="padding:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <strong style="font-size:15px;">Realizuję zastrzeżenie</strong>
              <span class="badge ${isDone ? 'badge-green' : 'badge-amber'}">${isDone ? 'Zakończono' : 'W toku'}</span>
            </div>
            <div style="height:5px;border-radius:999px;background:var(--surface-muted);overflow:hidden;margin-bottom:14px;">
              <div style="height:100%;width:${(state.walletStep/4)*100}%;background:${isDone ? '#16A34A' : 'var(--accent)'};border-radius:999px;transition:width 0.4s ease;"></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;font-size:13.5px;">
              ${steps.map((s, i) => `
                <div style="display:flex;align-items:center;gap:10px;color:${i < state.walletStep ? 'var(--text)' : 'var(--muted)'};font-weight:${i < state.walletStep ? '600' : '400'};">
                  <span style="width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:${i < state.walletStep ? '#16A34A' : 'var(--accent-soft)'};color:${i < state.walletStep ? '#FFFFFF' : 'var(--accent)'};font-size:11px;font-weight:700;">
                    ${i < state.walletStep ? '✓' : '•'}
                  </span>
                  <span>${s}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="chip-row no-scrollbar">
            <button class="chip" onclick="navigate('prywatnosc')">Zobacz w Prywatności</button>
            <button class="chip" onclick="navigate('dokumenty')">Otwórz dokumenty</button>
          </div>
        </div>`;
    }
  } else if (state.assistantScenario === 'oc') {
    const ocCase = state.cases.find(c => c.id === 'oc');
    const isDone = ocCase && ocCase.status === 'done';
    content = `
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;">
        <div class="chat-user">Kiedy kończy mi się OC?</div>
        <div class="chat-bot-text">${isDone ? 'Twoja polisa OC dla Škody Octavii została odnowiona w ofercie Warta.' : 'Twoje OC dla Škody Octavii kończy się 12 czerwca, czyli za 12 dni. Porównałem dla Ciebie dostępne oferty.'}</div>
        <div class="card" style="padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <strong style="font-size:15.5px;">Polisa OC</strong>
            <span class="badge ${isDone ? 'badge-green' : 'badge-amber'}">${isDone ? 'Odnowiona' : '12 dni'}</span>
          </div>
          <div style="height:6px;border-radius:999px;background:var(--surface-muted);overflow:hidden;margin-bottom:8px;">
            <div style="height:100%;width:${isDone ? '100' : '92'}%;background:${isDone ? '#16A34A' : 'var(--accent)'};border-radius:999px;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--muted);margin-bottom:14px;">
            <span>${isDone ? '13.06.2025' : '13.06.2024'}</span>
            <span>${isDone ? '12.06.2026' : '12.06.2025'}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:9px;font-size:13.5px;margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Ubezpieczyciel</span><strong>PZU · 1 124 zł</strong></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Najlepsza oferta</span><strong>Warta · 892 zł</strong></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Oszczędzasz</span><strong style="color:var(--green-text);">232 zł rocznie</strong></div>
          </div>
          ${isDone
            ? `<button class="btn-secondary" onclick="navigate('sprawy')">Zobacz w Sprawach</button>`
            : `<button class="btn-primary" onclick="chooseWartaOffer()">Wybierz ofertę Warta</button>`}
        </div>
        <div class="chip-row no-scrollbar">
          <button class="chip" onclick="toast('Porównano 6 aktualnych ofert')">Pokaż oferty OC</button>
          <button class="chip" onclick="toast('Przypomnienie ustawione na za tydzień')">Przypomnij mi za tydzień</button>
        </div>
      </div>`;
  } else if (state.assistantScenario === 'pismo') {
    const pCase = state.cases.find(c => c.id === 'pismo');
    const inProgress = pCase && (pCase.status === 'progress' || pCase.status === 'done');
    content = `
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;">
        <div class="chat-user">Mam pismo z urzędu skarbowego. Wyjaśnij mi, o co chodzi</div>
        <div class="chat-bot-text">Przeczytałem pismo z Urzędu Skarbowego w Krakowie. Wyjaśniam je prostym językiem.</div>
        <div class="card" style="padding:16px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <div style="width:40px;height:40px;border-radius:12px;background:var(--blue-bg);color:var(--blue-text);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              ${ICONS.mail(18)}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;">Wezwanie do wyjaśnień</div>
              <div style="font-size:12px;color:var(--muted);">Urząd Skarbowy Kraków · 22.05.2025</div>
            </div>
          </div>
          <div style="background:var(--bg-app);border-radius:14px;padding:12px 13px;font-size:13px;line-height:1.48;margin-bottom:14px;">
            <strong>W skrócie:</strong> urząd zauważył różnicę w Twoim zeznaniu PIT za 2024 i prosi o wyjaśnienie. To nie jest kara ani postępowanie karne.
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;margin-bottom:15px;">
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Termin odpowiedzi</span><strong>20 czerwca 2025</strong></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Czego dotyczy</span><strong>Ulga na dzieci</strong></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Co zrobić</span><strong>Dołączyć akty urodzenia</strong></div>
          </div>
          <button class="btn-primary" onclick="prepareTaxReply()">${inProgress ? 'Szkic gotowy — zobacz sprawy' : 'Przygotuj odpowiedź'}</button>
        </div>
        <div class="chip-row no-scrollbar">
          <button class="chip" onclick="prepareTaxReply()">Przygotuj odpowiedź</button>
          <button class="chip" onclick="toast('Zaproponowano termin: czwartek 10:30')">Umów wizytę w urzędzie</button>
        </div>
      </div>`;
  } else if (state.assistantScenario === 'adres') {
    content = `
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;">
        <div class="chat-user">Chcę zameldować się pod nowym adresem</div>
        <div class="chat-bot-text">Wypełnij dwa pola poniżej, a przygotuję gotowy wniosek o zameldowanie.</div>
        <div class="card" style="padding:16px;">
          <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:15px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:5px;">Nowy adres</label>
              <input id="meldAdres" type="text" value="${state.addressDraft}" style="width:100%;padding:11px 13px;border-radius:12px;border:1px solid var(--border);background:var(--bg-app);font-size:13.5px;" />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:5px;">Data zamieszkania</label>
              <input id="meldData" type="date" value="${state.addressDate}" style="width:100%;padding:11px 13px;border-radius:12px;border:1px solid var(--border);background:var(--bg-app);font-size:13.5px;" />
            </div>
          </div>
          <button class="btn-primary" onclick="submitAddressFlow()">Wyślij wniosek</button>
        </div>
      </div>`;
  }

  return `
    <div class="view-enter" style="display:flex;flex-direction:column;min-height:100%;">
      ${header}
      <div style="flex:1;">${content}</div>
      <form onsubmit="handleAssistantSubmit(event)" style="position:sticky;bottom:0;padding-top:10px;background:linear-gradient(to top, var(--bg-app) 75%, transparent);">
        <div style="display:flex;align-items:center;gap:8px;background:#FFFFFF;border-radius:999px;padding:6px 6px 6px 16px;border:1px solid var(--border);box-shadow:var(--shadow-card);">
          <input id="assistantInput" type="text" placeholder="Napisz, co chcesz załatwić..." style="flex:1;min-width:0;border:none;background:transparent;font-size:13.5px;color:var(--text);outline:none;" />
          <button type="submit" aria-label="Wyślij" style="width:38px;height:38px;border-radius:50%;border:none;background:var(--surface-muted);color:var(--muted);display:flex;align-items:center;justify-content:center;cursor:pointer;">
            ${ICONS.send(16)}
          </button>
        </div>
      </form>
    </div>
  `;
}

const startScenario = (key) => {
  state.tab = 'asystent';
  state.assistantScenario = key;
  if (key === 'portfel') {
    state.walletPhase = state.peselBlocked ? 'done' : 'confirm';
    state.walletStep = state.peselBlocked ? 4 : 0;
  }
  render();
  document.getElementById('appView').scrollTop = 0;
}

const resetAssistant = () => {
  if (state.walletTimer) clearInterval(state.walletTimer);
  state.assistantScenario = null;
  render();
}

const confirmWalletBlock = () => {
  state.walletPhase = 'running';
  state.walletStep = 0;
  render();
  state.walletTimer = setInterval(() => {
    state.walletStep++;
    if (state.walletStep >= 4) {
      clearInterval(state.walletTimer);
      state.walletPhase = 'done';
      state.peselBlocked = true;
      state.activities.unshift({ title: 'Rejestr Zastrzeżeń PESEL', sub: 'Blokada numeru PESEL', time: 'Przed chwilą' });
      toast('Numer PESEL zastrzeżony');
    }
    render();
  }, 480);
}

let chooseWartaOffer = () => {
  const oc = state.cases.find(c => c.id === 'oc');
  if (oc) {
    oc.status = 'done';
    oc.pill = 'Opłacone';
    oc.pillClass = 'badge-green';
    oc.cta = 'Zobacz szczegóły';
  }
  state.activities.unshift({ title: 'Warta Ubezpieczenia', sub: 'Odnowienie polisy OC', time: 'Przed chwilą' });
  toast('Wybrano ofertę Warta');
  render();
}

let prepareTaxReply = () => {
  const p = state.cases.find(c => c.id === 'pismo');
  if (p && p.status === 'todo') {
    p.status = 'progress';
    p.pill = 'W toku';
    p.pillClass = 'badge-amber';
    p.cta = 'Zobacz szczegóły';
    toast('Szkic odpowiedzi przeniesiono do W toku');
  } else {
    navigate('sprawy');
    state.casesTab = 'progress';
  }
  render();
}

let submitAddressFlow = () => {
  const addr = document.getElementById('meldAdres')?.value.trim() || state.addressDraft;
  state.addressDraft = addr;
  if (!state.cases.some(c => c.id === 'meldunek')) {
    state.cases.unshift({
      id: 'meldunek',
      status: 'progress',
      pill: 'W toku',
      pillClass: 'badge-amber',
      title: 'Zameldowanie pod nowym adresem',
      desc: addr,
      cta: 'Zobacz szczegóły',
      icon: 'pin'
    });
  }
  state.tab = 'sprawy';
  state.casesTab = 'progress';
  toast('Wniosek o zameldowanie wysłany');
  render();
}

let routeKeyword = (raw) => {
  const q = raw.toLowerCase();
  if (q.match(/oc|auto|polisa|samoch/)) startScenario('oc');
  else if (q.match(/portfel|zastrze|dowód|dowod|pesel/)) startScenario('portfel');
  else if (q.match(/pismo|urząd|urzad|skarb|pit/)) startScenario('pismo');
  else if (q.match(/meld|adres/)) startScenario('adres');
  else if (q.match(/podatek|rata/)) navigate('sprawy');
  else navigate('asystent');
}

let handleAssistantSubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById('assistantInput');
  const v = inp.value.trim();
  if (!v) return;
  inp.value = '';
  routeKeyword(v);
}
