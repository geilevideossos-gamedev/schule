// Stoffnamen- & Formel-Trainer: Namens-Zerlegung, Paare-Match & Blitz-Drill
(function () {
  const STOFFE = [
    // --- KLIMA (k) ---
    { id: 'co2', c: 'k', name: 'Kohlenstoffdioxid', formula: 'CO₂',
      parts: [['Kohlenstoff', 'C'], ['di-', '2×'], ['oxid', 'O']],
      role: 'Wichtigstes anthropogenes Treibhausgas (fossile Brennstoffe, Zement, Abholzung)',
      tip: 'Di = 2 → 1 C + 2 O. 2026 bei 432 ppm.' },
    { id: 'ch4', c: 'k', name: 'Methan', formula: 'CH₄',
      parts: [['Meth-', '1 C-Atom'], ['-an', 'Alkan (gesättigt)']],
      role: 'Starkes Treibhausgas (Rinderhaltung, Reisanbau, Mülldeponien)',
      tip: '1 C braucht 4 H → CH₄. „Kuh-Gas“.' },
    { id: 'n2o', c: 'k', name: 'Distickstoffmonoxid (Lachgas)', formula: 'N₂O',
      parts: [['Di-stickstoff', '2× N'], ['mon-oxid', '1× O']],
      role: 'Treibhausgas aus Stickstoffdünger & zunehmend auch Ozonkiller',
      tip: 'Di (2) N + Mono (1) O = N₂O.' },
    { id: 'h2o', c: 'k', name: 'Wasserdampf', formula: 'H₂O',
      parts: [['H₂', '2× Wasserstoff'], ['O', '1× Sauerstoff']],
      role: 'Wichtigstes natürliches Treibhausgas (Verdunstung)',
      tip: 'Ohne H₂O + CO₂ + CH₄ hätten wir −18 °C.' },
    { id: 'sf6', c: 'k', name: 'Schwefelhexafluorid', formula: 'SF₆',
      parts: [['Schwefel', 'S'], ['hexa-', '6×'], ['fluorid', 'F']],
      role: 'Extrem starkes Treibhausgas: Isoliergas in Hochspannungsanlagen',
      tip: 'Hexa = 6 (wie Hexagon) → S + 6 F.' },
    { id: 'ccl2f2', c: 'k', name: 'Dichlordifluormethan (Freon-12)', formula: 'CCl₂F₂',
      parts: [['Di-chlor', '2× Cl'], ['di-fluor', '2× F'], ['methan', '1 C']],
      role: 'Klassisches FCKW: früher Kühlschrank & Spraydose → Ozonkiller & Treibhausgas',
      tip: 'Methan (CH₄), alle 4 H ersetzt durch 2 Cl + 2 F.' },
    { id: 'ccl4', c: 'k', name: 'Tetrachlormethan', formula: 'CCl₄',
      parts: [['Tetra-', '4×'], ['chlor', 'Cl'], ['methan', '1 C']],
      role: 'Ozonschädigendes Gas / Lösungsmittel',
      tip: 'Tetra = 4 (wie Tetris mit 4 Blöcken) → 4 Cl am C.' },
    { id: 'ch3br', c: 'k', name: 'Methylbromid', formula: 'CH₃Br',
      parts: [['Methyl', 'CH₃–'], ['bromid', '–Br']],
      role: 'Bromhaltiges ozonschädigendes Gas (ähnlich wie Halone)',
      tip: 'Brom zerstört Ozon noch aggressiver als Chlor.' },
    { id: 'o3', c: 'k', name: 'Ozon', formula: 'O₃',
      parts: [['O₃', '3× Sauerstoff']],
      role: 'Bildet Ozonschicht in Stratosphäre (15–35 km), filtert UV-Strahlung',
      tip: 'Cl + O₃ → ClO + O₂ (Chlor wirkt als Katalysator).' },

    // --- TENSIDE & WASCHMITTEL (t) ---
    { id: 'las', c: 't', name: 'Lineare Alkylbenzensulfonate', formula: 'LAS (R–SO₃⁻)',
      parts: [['Linear', 'glatte Kette (abbaubar!)'], ['Alkyl-benzen', 'C-Kette + Ring'], ['sulfonat', '–SO₃⁻']],
      role: 'Wirtschaftlich wichtigste anionische Tenside im Vollwaschmittel; lösten das TPS-Schaumproblem',
      tip: 'L wie Linear = Lieb zur Umwelt (Bakterien können es abbauen).' },
    { id: 'tps', c: 't', name: 'Tetrapropylenbenzensulfonat', formula: 'TPS',
      parts: [['Tetra-propylen', 'stark verzweigt!'], ['benzen-sulfonat', 'Ring + SO₃⁻']],
      role: 'Frühes synthetisches Tensid (bis 1960er) → schlecht abbaubar → Schaumberge in Flüssen',
      tip: 'TPS = „Total Problematische Schaumberge“ (weil verzweigt).' },
    { id: 'fas', c: 't', name: 'Fettalkoholsulfate (z. B. Natriumlaurylsulfat)', formula: 'FAS (R–O–SO₃⁻)',
      parts: [['Fettalkohol', 'R–O–'], ['sulfat', '–SO₃⁻']],
      role: 'Anionisches Tensid in Vollwaschmitteln & Shampoos (auch Natriumdodecylsulfat)',
      tip: 'Lauryl = Dodecyl = 12 C-Atome; Sulfat hat ein zusätzliches O (R–O–SO₃⁻).' },
    { id: 'quat', c: 't', name: 'Quartäre Ammoniumverbindungen', formula: 'R₄N⁺',
      parts: [['Quartär', '4 Reste am N'], ['Ammonium', 'N⁺ (positiv)']],
      role: 'Kationische Tenside (+): Weichspüler & Trocknungshilfe in Autowaschanlagen',
      tip: 'Kationisch = positiv (+) = macht Wäsche weich & Autos trocken.' },
    { id: 'betain', c: 't', name: 'Betaine & Phosphatidylcholin', formula: 'zwitterionisch (+/−)',
      parts: [['Carboxy', '–COO⁻'], ['+ quart. Ammonium', 'N⁺']],
      role: 'Amphotere Tenside (+ und − zugleich) → bessere Hautverträglichkeit',
      tip: 'Amphibie lebt an Land & Wasser → Amphoter hat + und −.' },
    { id: 'nichtion', c: 't', name: 'Polyalkylenglycolether / Fettalkohole', formula: 'ungeladen (0)',
      parts: [['Poly-oxy-ethylen', 'polare O-Brücken'], ['ungeladen', 'keine Ionen']],
      role: 'Nichtionische Tenside: gute Hautverträglichkeit, Körperpflege & Vollwaschmittel',
      tip: 'Keine Ladung (0), trotzdem polar durch viele O-Atome.' },
    { id: 'kern', c: 't', name: 'Kernseife (Natriumsalz der Fettsäure)', formula: 'R–COO⁻ Na⁺',
      parts: [['R–COO⁻', 'Fettsäure-Rest'], ['Na⁺', 'aus NaOH (Natronlauge)']],
      role: 'Feste Seife, hergestellt durch Verseifung von Fett + NaOH',
      tip: 'NaOH → harte Kernseife („Natrium = Nuss-hart“).' },
    { id: 'schmier', c: 't', name: 'Schmierseife (Kaliumsalz der Fettsäure)', formula: 'R–COO⁻ K⁺',
      parts: [['R–COO⁻', 'Fettsäure-Rest'], ['K⁺', 'aus KOH (Kalilauge)']],
      role: 'Weiche/flüssige Seife, hergestellt durch Verseifung von Fett + KOH',
      tip: 'KOH → weiche Schmierseife („Kalium = Klebrig/cremig“).' },
    { id: 'zeolith', c: 't', name: 'Zeolith A (Handelsname: Sasil)', formula: 'Na-Al-Silicat',
      parts: [['Zeolith-Gitter', 'Ionentauscher'], ['2 Na⁺ ↔ Ca²⁺', 'tauscht Härtebildner']],
      role: 'Wasserenthärter im Vollwaschmittel: bindet Ca²⁺/Mg²⁺ gegen Na⁺ → verhindert Kalkseife',
      tip: 'Sasil = Natrium-Aluminium-Silicat. Tauscht 2 Na⁺ gegen 1 Ca²⁺.' },
    { id: 'soda', c: 't', name: 'Soda (Natriumcarbonat)', formula: 'Na₂CO₃',
      parts: [['Na₂', '2× Natrium'], ['CO₃', 'Carbonat']],
      role: 'Waschalkali: erhöht pH-Wert → Textilfaser quillt auf → Schmutz löst sich leichter',
      tip: 'Soda = basisch (pH ↑) → Faser öffnet sich.' },
    { id: 'perborat', c: 't', name: 'Natriumperborat', formula: '→ H₂O₂ (ab 60 °C)',
      parts: [['Per-', 'Peroxid (–O–O–)'], ['borat', 'Bor-Salz']],
      role: 'Bleichmittel: spaltet ab ca. 60 °C Wasserstoffperoxid (H₂O₂) ab → zerstört Farbstoffe oxidativ',
      tip: 'Bleicht Obst, Rotwein, Tinte – aber allein erst ab 60 °C!' },
    { id: 'taed', c: 't', name: 'TAED (Tetraacetylethylendiamin)', formula: 'TAED + 2 H₂O₂',
      parts: [['Tetra-acetyl', '4× Acetyl'], ['ethylen', 'C₂'], ['diamin', '2× N']],
      role: 'Bleichaktivator: bildet mit H₂O₂ schon bei niedrigen Temperaturen bleichende Peroxyessigsäure',
      tip: 'T-A-E-D = „Turbobleiche Auch Erst bei Dreißig Grad“ → ergibt Peroxyessigsäure (CH₃–CO–O–OH).' },
    { id: 'enzyme', c: 't', name: 'Proteasen · Amylasen · Lipasen · Cellulasen', formula: '4 Wasch-Enzyme',
      parts: [['Prote-', 'Eiweiß'], ['Amyl-', 'Kohlenhydrate'], ['Lip-', 'Fette'], ['Cellul-', 'Faser-Farbauffrischung']],
      role: 'Spalten Schmutz schon bei niedrigen Temperaturen; Cellulasen frischen Farben auf',
      tip: 'P-A-L-C: Protein, Amylose (Stärke), Lipid (Fett), Cellulose.' },

    // --- HALOGENKOHLENWASSERSTOFFE (h) ---
    { id: 'chcl3', c: 'h', name: 'Trichlormethan (Chloroform)', formula: 'CHCl₃',
      parts: [['Tri-chlor', '3× Cl'], ['methan', '1 C (+ 1 H)']],
      role: '19. Jh. Narkosemittel (süßlicher Geruch, schnelle Wirkung) → heute verboten (leberschädigend)',
      tip: '3 Cl + 1 H am C = CHCl₃ (1 Cl weniger als CCl₄).' },
    { id: 'flurane', c: 'h', name: 'Isofluran · Sevofluran · Desfluran', formula: 'F/Cl-Ether (–O–)',
      parts: [['-fluran', 'Fluor-haltig'], ['Ether', 'C–O–C Brücke']],
      role: 'Moderne Inhalationsnarkosemittel: leicht verdampfbar, unbrennbar, wenig Nebenwirkungen',
      tip: 'Alle enden auf „-fluran“ → sind halogenierte Ether.' },
    { id: 'per', c: 'h', name: 'Tetrachlorethen („Per“)', formula: 'C₂Cl₄ (Cl₂C=CCl₂)',
      parts: [['Tetra-chlor', '4× Cl'], ['ethen', 'C=C Doppelbindung']],
      role: 'Fettlösemittel für Metallindustrie & chemische Reinigung (Pflegesymbol „P“)',
      tip: 'Per = „Per-fekt voll“ → alle 4 Plätze am Ethen sind mit Cl besetzt.' },
    { id: 'tri', c: 'h', name: 'Trichlorethen („Tri“)', formula: 'C₂HCl₃ (Cl₂C=CHCl)',
      parts: [['Tri-chlor', '3× Cl (+ 1 H)'], ['ethen', 'C=C Doppelbindung']],
      role: 'Früher Fleckenputzmittel → wegen Giftigkeit verboten (Ersatz: n-Alkane + Alkohole)',
      tip: 'Tri = 3 Cl am Ethen. Ersatzstoffe sind ungiftiger, aber leicht entzündlich!' },
    { id: 'ddt', c: 'h', name: 'DDT (Dichlordiphenyltrichlorethan)', formula: 'DDT',
      parts: [['Di-chlor', '2× Cl'], ['di-phenyl', '2 Benzolringe'], ['tri-chlor-ethan', '–CH–CCl₃']],
      role: 'Insektizid gegen Malaria/Gelbfieber → 1970er verboten: Fettanreicherung, dünne Eierschalen, Krebsverdacht',
      tip: 'D-D-T = Dichlor · Diphenyl · Trichlorethan.' },
    { id: 'ao', c: 'h', name: 'Agent Orange (2,4-D & 2,4,5-T)', formula: 'Chlor-Phenoxyessigsäure',
      parts: [['2,4-D / 2,4,5-T', 'Cl-Positionen'], ['Phenoxyessigsäure', 'Herbizid-Grundgerüst']],
      role: 'Entlaubungsmittel im Vietnamkrieg (Herbizid), heute nicht mehr zugelassen',
      tip: 'Agent Orange = Herbizid (Pflanzen/Blätter); TCDD-Dioxin war das giftige Nebenprodukt.' },
    { id: 'tcdd', c: 'h', name: 'TCDD-Dioxin („Sevesogift“)', formula: '2,3,7,8-TCDD',
      parts: [['Tetra-chlor', '4× Cl'], ['dibenzo', '2 Benzolringe'], ['dioxin', '2× O in Mitte']],
      role: 'Hochgiftiges Nebenprodukt bei Herstellung chlorierter Phenoxyessigsäure-Herbizide (& bei falscher PVC-Verbrennung)',
      tip: '2,3,7,8-Tetrachlordibenzodioxin = Sevesogift.' },
    { id: 'lindan', c: 'h', name: 'Lindan (γ-Hexachlorcyclohexan)', formula: 'C₆H₆Cl₆',
      parts: [['Hexa-chlor', '6× Cl'], ['cyclo-hexan', '6er-Ring (einfach)']],
      role: 'Hochgiftiges Insektizid (früher Pflanzenschutz & v. a. Holzschutzmittel), heute verboten',
      tip: '6er-Ring mit 6× Cl (an jedem C hängt 1 Cl und 1 H).' },
    { id: 'freon', c: 'h', name: 'Freon-11 · Freon-12 · Freon-113', formula: 'CCl₃F · CCl₂F₂ · C₂Cl₃F₃',
      parts: [['F-11', 'CCl₃F'], ['F-12', 'CCl₂F₂'], ['F-113', 'C₂Cl₃F₃']],
      role: 'FCKW / CFK (alle H durch F & Cl ersetzt): früher Treibgas & Kältemittel → ersetzt durch Propan/Butan/NH₃/CO₂',
      tip: 'Bei CFK sind SÄMTLICHE H-Atome durch Halogene ersetzt.' },
    { id: 'pvc', c: 'h', name: 'Polyvinylchlorid (PVC) aus Vinylchlorid', formula: '–[CH₂–CHCl]ₙ–',
      parts: [['Poly-', 'viele (n×)'], ['Vinyl', 'CH₂=CH– (Ethen-Rest)'], ['chlorid', '–Cl']],
      role: 'Kunststoff; bei zu kühler Verbrennung entstehen ätzendes HCl & Dioxine → Spezial-Hochtemperaturverbrennung',
      tip: 'Monomer = Vinylchlorid (Chlorethen). Nicht kalt verbrennen!' },
    { id: 'weich', c: 'h', name: 'Phthalate & PCB (Weichmacher)', formula: 'äußere Weichmacher',
      parts: [['Nicht kovalent', 'nur polar gebunden'], ['→ Ausdampfen', '„Neuwagengeruch“']],
      role: 'Machen PVC weich, aber dampfen aus → hormonstörend, weniger Spermien (in Spielzeug/Verpackung verboten)',
      tip: 'Phthalate = „Flüchten“ aus dem Weich-PVC.' },
    { id: 'ptfe', c: 'h', name: 'Polytetrafluorethen (PTFE / Teflon)', formula: '–[CF₂–CF₂]ₙ–',
      parts: [['Poly-', 'viele (n×)'], ['tetra-fluor', '4× F'], ['ethen', 'C=C']],
      role: 'Chemikalienbeständig, minimale Reibung, minimale Oberflächenspannung; expandiert = Gore-Tex-Membran',
      tip: 'Wie Ethen, aber alle 4 H sind Fluor (F) → super glatt (Pfanne) & Gore-Tex.' }
  ];

  const LS_KEY = 'chemie-stoffe-ok';
  let known = new Set();
  try { known = new Set(JSON.parse(localStorage.getItem(LS_KEY) || '[]')); } catch (e) {}
  function saveKnown() {
    try { localStorage.setItem(LS_KEY, JSON.stringify([...known])); } catch (e) {}
  }

  let subMode = 'cards'; // cards | match | drill
  let searchQ = '';
  let matchKind = 'formula'; // formula | role
  let matchState = null;
  let drillState = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function filtered(ch) {
    return STOFFE.filter(s => ch === 'all' || s.c === ch);
  }

  function renderStoffe(container, chFilter, CH) {
    const pool = filtered(chFilter);
    const knownInPool = pool.filter(s => known.has(s.id)).length;

    container.innerHTML = `
      <div class="st-top">
        <div>
          <h2>Stoffnamen- & Formel-Trainer</h2>
          <p class="hint" style="margin:2px 0 0"><b>${knownInPool} von ${pool.length}</b> Stoffen sitzen in diesem Bereich. Zerlege lange Namen in Bausteine oder trainiere sie im Match & Drill.</p>
        </div>
        <div class="st-modes">
          <button class="pill ${subMode === 'cards' ? 'on' : ''}" data-sm="cards">🧩 Zerlegen & Merken</button>
          <button class="pill ${subMode === 'match' ? 'on' : ''}" data-sm="match">⚡ Paare zuordnen</button>
          <button class="pill ${subMode === 'drill' ? 'on' : ''}" data-sm="drill">🎯 Blitz-Quiz</button>
        </div>
      </div>
      <div id="st-body"></div>`;

    container.querySelectorAll('[data-sm]').forEach(b => b.onclick = () => {
      subMode = b.dataset.sm;
      matchState = null;
      drillState = null;
      renderStoffe(container, chFilter, CH);
    });

    const body = container.querySelector('#st-body');
    if (subMode === 'cards') renderCards(body, pool, CH, () => renderStoffe(container, chFilter, CH));
    else if (subMode === 'match') renderMatch(body, pool, CH);
    else renderDrill(body, pool, CH, () => renderStoffe(container, chFilter, CH));
  }

  // --- MODE 1: ZERLEGEN & MERKEN ---
  function renderCards(body, pool, CH, refresh) {
    const shown = pool.filter(s => {
      if (!searchQ) return true;
      const q = searchQ.toLowerCase();
      return (s.name + ' ' + s.formula + ' ' + s.role + ' ' + s.tip).toLowerCase().includes(q);
    });
    body.innerHTML = `
      <div class="st-search">
        <input type="text" id="st-q" placeholder="Stoff, Formel oder Kürzel suchen (z. B. TAED, DDT, Cl, Per) …" value="${searchQ.replace(/"/g, '&quot;')}">
      </div>
      <div class="st-grid">
        ${shown.map(s => {
          const ch = CH[s.c] || { c: 'var(--t)', n: '' };
          const ok = known.has(s.id);
          return `<article class="st-card ${ok ? 'is-ok' : ''}" style="--c:${ch.c}">
            <div class="st-ch">
              <span class="st-tag">${ch.n}</span>
              <code class="st-form">${s.formula}</code>
            </div>
            <h3>${s.name}</h3>
            <div class="st-parts">
              ${s.parts.map(([p, m]) => `<span class="st-part"><b>${p}</b><small>${m}</small></span>`).join('')}
            </div>
            <p class="st-role">${s.role}</p>
            <div class="st-tip">💡 ${s.tip}</div>
            <button class="st-okbtn ${ok ? 'on' : ''}" data-ok="${s.id}">${ok ? '✓ Sitzt!' : 'Als gemerkt abhaken'}</button>
          </article>`;
        }).join('')}
      </div>`;
    const inp = body.querySelector('#st-q');
    inp.oninput = () => {
      searchQ = inp.value;
      const pos = inp.selectionStart;
      renderCards(body, pool, CH, refresh);
      const n = body.querySelector('#st-q');
      n.focus(); n.setSelectionRange(pos, pos);
    };
    body.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => {
      const id = b.dataset.ok;
      if (known.has(id)) known.delete(id); else known.add(id);
      saveKnown();
      refresh();
    });
  }

  // --- MODE 2: PAARE ZUORDNEN ---
  function renderMatch(body, pool, CH) {
    if (!matchState || matchState.poolLen !== pool.length || matchState.kind !== matchKind) {
      const picked = shuffle(pool).slice(0, Math.min(6, pool.length));
      matchState = {
        poolLen: pool.length,
        kind: matchKind,
        left: shuffle(picked.map(s => ({ id: s.id, txt: s.name, c: s.c }))),
        right: shuffle(picked.map(s => ({ id: s.id, txt: matchKind === 'formula' ? s.formula : s.role, c: s.c }))),
        selL: null,
        selR: null,
        solved: new Set(),
        wrong: null,
        tries: 0,
        hits: 0
      };
    }
    const st = matchState;
    const allDone = st.solved.size === st.left.length;

    body.innerHTML = `
      <div class="anim-ctrl" style="margin-bottom:14px">
        <button class="pill ${matchKind === 'formula' ? 'on' : ''}" data-mk="formula">Name ↔ Formel / Kürzel</button>
        <button class="pill ${matchKind === 'role' ? 'on' : ''}" data-mk="role">Name ↔ Aufgabe / Wirkung</button>
        <button class="pill" id="m-new">🔄 Neue Runde</button>
        <span class="badge">Treffer: <b>${st.hits}</b> / ${st.left.length} · Versuche: ${st.tries}</span>
      </div>
      ${allDone ? `<div class="fb" style="margin-bottom:14px"><b>🎉 Runde geschafft!</b> Alle ${st.left.length} Paare in ${st.tries} Versuchen zugeordnet. <button class="p" id="m-next" style="margin-left:10px">Nächste 6 Stoffe</button></div>` : ''}
      <div class="match-grid">
        <div class="match-col">
          <h4>Stoffname</h4>
          ${st.left.map(x => {
            const done = st.solved.has(x.id);
            const sel = st.selL === x.id;
            const bad = st.wrong && st.wrong[0] === x.id;
            return `<button class="m-tile ${done ? 'done' : ''} ${sel ? 'sel' : ''} ${bad ? 'bad' : ''}" data-side="L" data-id="${x.id}" ${done ? 'disabled' : ''}>${x.txt}</button>`;
          }).join('')}
        </div>
        <div class="match-col">
          <h4>${matchKind === 'formula' ? 'Formel / Kürzel' : 'Aufgabe / Wirkung'}</h4>
          ${st.right.map(x => {
            const done = st.solved.has(x.id);
            const sel = st.selR === x.id;
            const bad = st.wrong && st.wrong[1] === x.id;
            return `<button class="m-tile ${done ? 'done' : ''} ${sel ? 'sel' : ''} ${bad ? 'bad' : ''}" data-side="R" data-id="${x.id}" ${done ? 'disabled' : ''}>${x.txt}</button>`;
          }).join('')}
        </div>
      </div>`;

    body.querySelectorAll('[data-mk]').forEach(b => b.onclick = () => {
      matchKind = b.dataset.mk; matchState = null; renderMatch(body, pool, CH);
    });
    const restart = () => { matchState = null; renderMatch(body, pool, CH); };
    body.querySelector('#m-new').onclick = restart;
    const mn = body.querySelector('#m-next');
    if (mn) mn.onclick = restart;

    body.querySelectorAll('.m-tile').forEach(b => b.onclick = () => {
      st.wrong = null;
      if (b.dataset.side === 'L') st.selL = b.dataset.id;
      else st.selR = b.dataset.id;
      if (st.selL && st.selR) {
        st.tries++;
        if (st.selL === st.selR) {
          st.solved.add(st.selL);
          st.hits++;
          st.selL = null; st.selR = null;
        } else {
          st.wrong = [st.selL, st.selR];
          st.selL = null; st.selR = null;
        }
      }
      renderMatch(body, pool, CH);
    });
  }

  // --- MODE 3: BLITZ-QUIZ (DRILL) ---
  function nextDrill(pool) {
    // Prefer unknown substances
    const unk = pool.filter(s => !known.has(s.id));
    const src = unk.length ? unk : pool;
    const item = src[Math.floor(Math.random() * src.length)];
    const qType = Math.floor(Math.random() * 3); // 0: formula -> name, 1: name -> formula, 2: role -> name
    const distractors = shuffle(STOFFE.filter(x => x.id !== item.id && x.formula !== item.formula)).slice(0, 3);
    const opts = shuffle([item, ...distractors]);
    return { item, qType, opts, picked: null };
  }

  function renderDrill(body, pool, CH, refresh) {
    if (!drillState) drillState = { ...nextDrill(pool), streak: 0 };
    const d = drillState;
    const prompt = d.qType === 0
      ? { lbl: 'Welcher Stoff hat diese Formel / Abkürzung?', big: d.item.formula, optText: x => x.name }
      : d.qType === 1
      ? { lbl: 'Welche Formel / Abkürzung gehört zu:', big: d.item.name, optText: x => x.formula }
      : { lbl: 'Welcher Stoff ist hier beschrieben?', big: d.item.role, optText: x => x.name + ' (' + x.formula + ')' };

    const ch = CH[d.item.c] || { c: 'var(--t)', f: '' };
    body.innerHTML = `
      <div class="card" style="max-width:760px">
        <div class="qh" style="--c:${ch.c}">
          <small>${ch.f} · Serie: <b>${d.streak}</b> 🔥</small>
          <p style="margin:0 0 6px;opacity:.9;font-size:15px">${prompt.lbl}</p>
          <h2>${prompt.big}</h2>
        </div>
        <div class="qb">
          <div class="drill-opts">
            ${d.opts.map(o => {
              let cls = 'd-opt';
              if (d.picked) {
                if (o.id === d.item.id) cls += ' ok';
                else if (o.id === d.picked) cls += ' bad';
              }
              return `<button class="${cls}" data-oid="${o.id}" ${d.picked ? 'disabled' : ''}>${prompt.optText(o)}</button>`;
            }).join('')}
          </div>
          ${d.picked ? `
            <div class="memo" style="margin-top:14px">
              <b>${d.picked === d.item.id ? '✓ Richtig!' : '✗ Nicht ganz — gemerkt fürs nächste Mal:'}</b>
              <div class="st-parts" style="margin:8px 0">${d.item.parts.map(([p, m]) => `<span class="st-part"><b>${p}</b><small>${m}</small></span>`).join('')}</div>
              <div>💡 ${d.item.tip}</div>
            </div>
            <div class="row">
              <button class="p" id="dr-next">Nächste Frage →</button>
              <button class="s" id="dr-mark">${known.has(d.item.id) ? '✓ Als gemerkt gespeichert' : 'Als gemerkt abhaken'}</button>
            </div>` : ''}
        </div>
      </div>`;

    body.querySelectorAll('[data-oid]').forEach(b => b.onclick = () => {
      d.picked = b.dataset.oid;
      if (d.picked === d.item.id) d.streak++;
      else d.streak = 0;
      renderDrill(body, pool, CH, refresh);
    });
    const dn = body.querySelector('#dr-next');
    if (dn) dn.onclick = () => {
      const s = d.streak;
      drillState = { ...nextDrill(pool), streak: s };
      renderDrill(body, pool, CH, refresh);
    };
    const dm = body.querySelector('#dr-mark');
    if (dm) dm.onclick = () => {
      if (known.has(d.item.id)) known.delete(d.item.id); else known.add(d.item.id);
      saveKnown();
      refresh();
    };
  }

  window.ChemieStoffe = { renderStoffe };
})();
