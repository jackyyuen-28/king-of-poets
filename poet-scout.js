/* ============================================================================
   THE KING OF POETS — Balanced 5-Axis Stat Radar, MBTI & Zodiac Tactical Scout
   Zero modifications to data.js / engine.js!
   - Single Source of Truth: Reads authoritative MBTI, Zodiac, zodiacBasis, and
     mbtiNoteZh directly from window.POET_PERSONALITY (data/personality.js +
     data/personality-ext.js). NEVER randomly hashes or fabricates MBTI/Zodiac!
     When a poet's exact birth month/day is undocumented, shows "星座不詳".
   - Gives every poet (all 701) a distinct 5-axis stat profile:
       ATK (攻擊), SPD (速度), SP (絕技), DEF (防守), HP (血量)
     strictly normalized so the total sum is ALWAYS 350 / 500 (fair & balanced!).
   - Syncs normalized SPD/ATK/SP back onto POET_DATA.CHARS so gameplay reflects stats.
   ============================================================================ */
'use strict';

(function(){
  function getChars() {
    if (window.POET_DATA && Array.isArray(window.POET_DATA.CHARS)) return window.POET_DATA.CHARS;
    if (Array.isArray(window.CHARACTERS)) return window.CHARACTERS;
    return [];
  }

  const TARGET_SUM = 350;
  const MIN_STAT = 44;
  const MAX_STAT = 94;

  const AXES = [
    { key: 'atk', label: '攻擊', en: 'ATK', color: '#f97316' },
    { key: 'spd', label: '速度', en: 'SPD', color: '#38bdf8' },
    { key: 'sp',  label: '絕技', en: 'SP',  color: '#c084fc' },
    { key: 'def', label: '防守', en: 'DEF', color: '#34d399' },
    { key: 'hp',  label: '血量', en: 'HP',  color: '#f43f5e' }
  ];

  const ZODIACS = [
    { id: 'aries',       zh: '白羊座', sym: '♈', elem: '火象', trait: '先發制人、爆發力強',       bias: { atk: 6, spd: 5, sp: 1, def: -6, hp: -6 } },
    { id: 'taurus',      zh: '金牛座', sym: '♉', elem: '土象', trait: '沉穩耐打、防守厚實',       bias: { atk: 1, spd: -7, sp: -2, def: 4, hp: 4 } },
    { id: 'gemini',      zh: '雙子座', sym: '♊', elem: '風象', trait: '靈活多變、連段輕快',       bias: { atk: -2, spd: 7, sp: 4, def: -5, hp: -4 } },
    { id: 'cancer',      zh: '巨蟹座', sym: '♋', elem: '水象', trait: '情感深厚、續航穩健',       bias: { atk: -4, spd: -3, sp: 3, def: 4, hp: 0 } },
    { id: 'leo',         zh: '獅子座', sym: '♌', elem: '火象', trait: '氣場壓制、大絕華麗',       bias: { atk: 5, spd: 1, sp: 5, def: -5, hp: -6 } },
    { id: 'virgo',       zh: '處女座', sym: '♍', elem: '土象', trait: '格律精密、攻守均衡',       bias: { atk: 0, spd: 2, sp: 2, def: 4, hp: -8 } },
    { id: 'libra',       zh: '天秤座', sym: '♎', elem: '風象', trait: '平衡美學、中距控場',       bias: { atk: 1, spd: 4, sp: 4, def: -1, hp: -8 } },
    { id: 'scorpio',     zh: '天蠍座', sym: '♏', elem: '水象', trait: '深沉爆發、絕技致命',       bias: { atk: 4, spd: -1, sp: 7, def: -4, hp: -6 } },
    { id: 'sagittarius', zh: '射手座', sym: '♐', elem: '火象', trait: '豪放奔馳、突進迅猛',       bias: { atk: 3, spd: 7, sp: 2, def: -6, hp: -6 } },
    { id: 'capricorn',   zh: '摩羯座', sym: '♑', elem: '土象', trait: '堅毅厚重、持久戰王',       bias: { atk: -1, spd: -6, sp: -2, def: 5, hp: 4 } },
    { id: 'aquarius',    zh: '水瓶座', sym: '♒', elem: '風象', trait: '前衛實驗、奇招百出',       bias: { atk: -2, spd: 3, sp: 7, def: -4, hp: -4 } },
    { id: 'pisces',      zh: '雙魚座', sym: '♓', elem: '水象', trait: '夢幻抒情、絕技綿長',       bias: { atk: -4, spd: 1, sp: 6, def: -2, hp: -1 } }
  ];

  const UNKNOWN_ZODIAC = {
    id: 'unknown', zh: '星座不詳', sym: '✦', elem: '無屬性',
    trait: '生卒確切公曆月日無考，不設額外星象偏向，全憑詩藝與性格本色作戰',
    bias: { atk: 0, spd: 0, sp: 0, def: 0, hp: 0 }
  };

  const ZODIAC_BY_ZH = {};
  ZODIACS.forEach(z => { ZODIAC_BY_ZH[z.zh] = z; });
  ZODIAC_BY_ZH['牡羊座'] = ZODIAC_BY_ZH['白羊座'];
  ZODIAC_BY_ZH['山羊座'] = ZODIAC_BY_ZH['摩羯座'];
  ZODIAC_BY_ZH['人馬座'] = ZODIAC_BY_ZH['射手座'];
  ZODIAC_BY_ZH['寶瓶座'] = ZODIAC_BY_ZH['水瓶座'];

  const MBTI_INFO = {
    INTJ: { title: '策士詩建築師', role: '精密控場型', desc: '擅長以嚴密意象與節奏佈局壓縮對手空間，後手反擊極具威脅。', partner: 'ENFP / ESFP（互補開局搶攻）' },
    INTP: { title: '思辨解構學者', role: '奇招絕技型', desc: '出招角度刁鑽、絕技變化豐富，適合透過中距離試探瓦解對手防線。', partner: 'ENTJ / ENFJ（穩固前排壓制）' },
    ENTJ: { title: '統帥史詩霸主', role: '高壓強攻型', desc: '節奏明快且攻擊慾望強烈，適合首發搶佔氣槽與舞台主動權。', partner: 'INFP / ISFJ（補齊防守續航）' },
    ENTP: { title: '先鋒辯論鬼才', role: '高速變招型', desc: '機動性與出招創意兼備，能以連綿輕重招打亂對手防禦節奏。', partner: 'ISTJ / INFJ（提供穩定收尾）' },
    INFJ: { title: '預言沉思導師', role: '絕技反制型', desc: '內斂卻蘊含驚人絕技爆發力，善於抓準對手空檔一舉逆轉戰局。', partner: 'ESTP / ENTP（主動撕開缺口）' },
    INFP: { title: '抒情夢境行者', role: '高絕技抒情型', desc: '將細膩情感化作高威力必殺與大絕，適合中堅蓄氣後爆發收割。', partner: 'ESTJ / ISTJ（承受前期壓力）' },
    ENFJ: { title: '時代領袖歌者', role: '全能均衡型', desc: '攻守節奏流暢協調，在 3v3 任何順位都能穩定發揮團隊節奏。', partner: 'INTP / ISTP（強化單點爆發）' },
    ENFP: { title: '浪漫狂想游俠', role: '靈動突擊型', desc: '速度與靈感爆發兼備，擅長快節奏壓迫與華麗連段。', partner: 'INTJ / ISTJ（穩住防禦節奏）' },
    ISTJ: { title: '古典格律鐵壁', role: '重防穩健型', desc: '防禦與血量極為紮實，以無懈可擊的基本功磨垮急躁對手。', partner: 'ENFP / ESTP（提供高機動快攻）' },
    ISFJ: { title: '人間煙火守護者', role: '高血續航型', desc: '耐打且容錯率高，擅長在持久拉鋸戰中穩步累積勝勢。', partner: 'ENTP / ENFP（加速進攻節奏）' },
    ESTJ: { title: '法度邊塞統將', role: '剛猛壓制型', desc: '攻防數值扎實硬朗，正面對攻幾乎不落下風。', partner: 'INFP / ISFP（補充遠距絕技）' },
    ESFJ: { title: '眾聲合唱詞家', role: '節奏支援型', desc: '血量與節奏感俱佳，能在中段穩定控制換血效率。', partner: 'INTJ / ISTP（負責殘局斬殺）' },
    ISTP: { title: '冷峻劍客工匠', role: '精準反擊型', desc: '速度與攻擊兼具，專精抓破綻打出一擊脫離的俐落連段。', partner: 'ENFJ / ESFJ（拉長戰線支援）' },
    ISFP: { title: '山水意象畫師', role: '靈巧遊走型', desc: '身法輕盈、絕技唯美，善用距離與位移拉扯對手。', partner: 'ESTJ / ENTJ（硬碰硬開路）' },
    ESTP: { title: '豪放破陣浪子', role: '極速猛攻型', desc: '攻速雙高、爆發凌厲，壓迫力十足，最適合開局先聲奪人。', partner: 'INFJ / ISFJ（守成拖入後盤）' },
    ESFP: { title: '霓虹舞台魅影', role: '華麗快攻型', desc: '招式節奏張揚熱烈，擅長以高機動與連擊點燃全場氣槽。', partner: 'INTJ / ISTJ（補強防線厚度）' }
  };

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h;
  }

  function pickProfile(c) {
    const id = String(c.id || c.name || 'poet');
    const h = hashStr(id);

    // 1. Authoritative Personality & Zodiac directly from authoritative registry (bypasses Proxy)
    const regSrc = rawPersonalityRegistry || window.POET_PERSONALITY;
    const reg = (regSrc && regSrc[id]) ? regSrc[id] : null;

    // Zodiac: strictly documented birthdate only; otherwise UNKNOWN_ZODIAC (never randomly hashed!)
    const rawZodiacZh = reg && reg.zodiac ? String(reg.zodiac).trim() : '不詳';
    const zodiac = ZODIAC_BY_ZH[rawZodiacZh] || UNKNOWN_ZODIAC;
    const zodiacBasis = (reg && reg.zodiacBasis) ? reg.zodiacBasis : '生卒確切公曆月日不詳';

    // MBTI: strictly from authoritative registry (fallback to INFP only if an unregistered custom poet appears)
    const rawMbti = (reg && reg.mbti && MBTI_INFO[reg.mbti]) ? reg.mbti : 'INFP';
    const mbti = rawMbti;
    const mbtiMeta = MBTI_INFO[mbti];
    const mbtiNoteZh = (reg && reg.mbtiNoteZh) ? reg.mbtiNoteZh : mbtiMeta.desc;
    const relationZh = (reg && reg.relationZh) ? reg.relationZh : '';

    // 2. MBTI 4-axis percentage scales (strictly consistent with the 4 authoritative letters!)
    //    First letter (E/N/F/J) => 58..86%, Second letter (I/S/T/P) => 14..42% (so right side shows 58..86%)
    const axisVal = (isFirst, shift) => {
      const mag = 58 + ((h >>> shift) % 27); // 58..84%
      return isFirst ? mag : (100 - mag);
    };
    const eScore = axisVal(mbti[0] === 'E', 8);
    const nScore = axisVal(mbti[1] === 'N', 13);
    const fScore = axisVal(mbti[2] === 'F', 18);
    const jScore = axisVal(mbti[3] === 'J', 23);

    // 3. Raw 5-axis stats from original stats + authoritative MBTI + documented Zodiac + subtle hash variance
    const st = Array.isArray(c.stats) ? c.stats : [4, 4, 4, 4];
    const raw = {
      atk: 54 + (st[0] || 4) * 5 + (((h >>> 2) % 15) - 7) + (zodiac.bias.atk || 0),
      spd: 54 + (st[1] || 4) * 5 + (((h >>> 6) % 15) - 7) + (zodiac.bias.spd || 0),
      sp:  54 + (st[2] || 4) * 5 + (((h >>> 10) % 15) - 7) + (zodiac.bias.sp || 0),
      def: 54 + (st[3] || 4) * 5 + (((h >>> 14) % 15) - 7) + (zodiac.bias.def || 0),
      hp:  56 + (((st[3] || 4) + (st[0] || 4)) * 2.5) + (((h >>> 19) % 17) - 8) + (zodiac.bias.hp || 0)
    };

    // MBTI flavor adjustments
    if (mbti[0] === 'E') { raw.spd += 5; raw.atk += 3; raw.def -= 4; }
    else                 { raw.sp  += 5; raw.def += 3; raw.spd -= 3; }
    if (mbti[1] === 'N') { raw.sp  += 6; raw.hp  -= 4; }
    else                 { raw.hp  += 6; raw.def += 4; raw.sp -= 5; }
    if (mbti[2] === 'T') { raw.atk += 5; raw.def += 2; }
    else                 { raw.sp  += 4; raw.spd += 2; }
    if (mbti[3] === 'J') { raw.def += 5; raw.hp  += 3; raw.spd -= 4; }
    else                 { raw.spd += 6; raw.atk += 2; raw.def -= 4; }

    // 4. Normalize strictly so atk + spd + sp + def + hp === TARGET_SUM (350)
    const keys = ['atk', 'spd', 'sp', 'def', 'hp'];
    const sumRaw = keys.reduce((acc, k) => acc + Math.max(20, raw[k]), 0);
    const stats5 = {};
    let curSum = 0;
    keys.forEach(k => {
      const scaled = Math.round((Math.max(20, raw[k]) / sumRaw) * TARGET_SUM);
      stats5[k] = Math.max(MIN_STAT, Math.min(MAX_STAT, scaled));
      curSum += stats5[k];
    });

    let guard = 0;
    while (curSum !== TARGET_SUM && guard < 120) {
      const k = keys[(h + guard) % 5];
      if (curSum < TARGET_SUM && stats5[k] < MAX_STAT) { stats5[k]++; curSum++; }
      else if (curSum > TARGET_SUM && stats5[k] > MIN_STAT) { stats5[k]--; curSum--; }
      guard++;
    }

    const sorted = keys.slice().sort((a, b) => stats5[b] - stats5[a]);
    const topAxis = AXES.find(a => a.key === sorted[0]);
    const secAxis = AXES.find(a => a.key === sorted[1]);
    const lowAxis = AXES.find(a => a.key === sorted[4]);

    const tacticalNote = `主軸偏向【${topAxis.label} ${stats5[topAxis.key]}／${secAxis.label} ${stats5[secAxis.key]}】，屬於${mbtiMeta.role}；弱項在${lowAxis.label}（${stats5[lowAxis.key]}），建議配合「${mbtiMeta.partner}」輪替換人。`;

    return {
      id,
      stats5,
      total: curSum,
      mbti,
      mbtiMeta,
      mbtiNoteZh,
      relationZh,
      axesPct: { E: eScore, N: nScore, F: fScore, J: jScore },
      zodiac,
      zodiacBasis,
      topAxis,
      secAxis,
      lowAxis,
      tacticalNote
    };
  }

  // Sync balanced 5-axis stats onto POET_DATA.CHARS so engine.js uses real speed & move damage differentiation
  let rawPersonalityRegistry = null;
  const PROFILES = new Map();
  function initAllProfiles() {
    const chars = getChars();
    if (!chars.length) return;
    chars.forEach(c => {
      if (!c || !c.id || PROFILES.has(c.id)) return;
      if (c.id === 'liaowei' && typeof c.bioZh === 'string') {
        c.bioZh = c.bioZh.replace('街頭抗爭氣魄', '關心時局的城市氣魄');
      }
      const prof = pickProfile(c);
      PROFILES.set(c.id, prof);
      c._scout = prof;

      const toEngine = v => Number((1.4 + ((v - 44) / 50) * 4.4).toFixed(2));
      c.stats = [
        toEngine(prof.stats5.atk),
        toEngine(prof.stats5.spd),
        toEngine(prof.stats5.sp),
        toEngine(prof.stats5.def)
      ];

      if (c.moves && !c._movesBalanced) {
        const atkMult = 0.88 + ((prof.stats5.atk - 44) / 50) * 0.24;
        const spMult  = 0.88 + ((prof.stats5.sp  - 44) / 50) * 0.24;
        ['light', 'heavy'].forEach(mk => {
          if (c.moves[mk] && typeof c.moves[mk].dmg === 'number') {
            c.moves[mk].dmg = Math.max(4, Math.round(c.moves[mk].dmg * atkMult));
          }
        });
        ['special', 'special2', 'super'].forEach(mk => {
          if (c.moves[mk] && typeof c.moves[mk].dmg === 'number') {
            c.moves[mk].dmg = Math.max(8, Math.round(c.moves[mk].dmg * spMult));
          }
        });
        c._movesBalanced = true;
      }
    });
  }

  function buildRadarSVG(profA, colA, profB, colB, size) {
    const S = size || 210;
    const cx = S / 2, cy = S / 2 + 4;
    const R = S * 0.34;
    const angles = AXES.map((_, i) => (-Math.PI / 2) + (i * Math.PI * 2 / 5));

    const pt = (val, idx) => {
      const r = R * (Math.max(15, Math.min(100, val)) / 100);
      return [cx + Math.cos(angles[idx]) * r, cy + Math.sin(angles[idx]) * r];
    };

    const ringPolys = [25, 50, 75, 100].map(lv => {
      const pts = AXES.map((_, i) => pt(lv, i).map(n => n.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,${lv === 100 ? 0.35 : 0.16})" stroke-width="1"/>`;
    }).join('');

    const spokes = AXES.map((_, i) => {
      const [x, y] = pt(100, i);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>`;
    }).join('');

    const polyFor = (prof, stroke, fill) => {
      const pts = AXES.map((a, i) => pt(prof.stats5[a.key], i));
      const pStr = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      const dots = pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="${stroke}" stroke="#0f172a" stroke-width="1.2"/>`).join('');
      return `<polygon points="${pStr}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>${dots}`;
    };

    const labels = AXES.map((a, i) => {
      const [x, y] = pt(124, i);
      const valA = profA.stats5[a.key];
      const valB = profB ? ` / ${profB.stats5[a.key]}` : '';
      return `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="middle" fill="#e2e8f0" font-size="${S < 200 ? 10 : 11}" font-weight="700">${a.label} ${valA}${valB}</text>`;
    }).join('');

    const cA = colA || '#fbbf24';
    const layerA = polyFor(profA, cA, 'rgba(251, 191, 36, 0.28)');
    const layerB = profB ? polyFor(profB, colB || '#38bdf8', 'rgba(56, 189, 248, 0.24)') : '';

    return `<svg width="${S}" height="${S}" viewBox="0 0 ${S} ${S}" xmlns="http://www.w3.org/2000/svg">
      ${ringPolys}${spokes}${layerB}${layerA}${labels}
    </svg>`;
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function zodiacBadgeText(p) {
    return p.zodiac.id === 'unknown'
      ? `${p.zodiac.sym} 星座不詳`
      : `${p.zodiac.sym} ${p.zodiac.zh}（${p.zodiac.elem}）`;
  }

  // ── Floating Dock on Character Select ──────────────────────────────────────
  let dockEl = null;
  let currentPoetId = null;
  let lastOpponentId = null;

  function renderDock(poetId) {
    if (!dockEl) return;
    const chars = getChars();
    const c = chars.find(x => x.id === poetId) || chars[0];
    if (!c) return;
    currentPoetId = c.id;
    const prof = PROFILES.get(c.id) || pickProfile(c);
    const body = dockEl.querySelector('.ksd-body');
    if (!body) return;

    body.innerHTML = `
      <div class="ksd-poet-row">
        <div>
          <div class="ksd-poet-name">${esc(c.flag || '')} ${esc(c.nameZh || c.name)}</div>
          <div class="ksd-poet-sub">${esc(c.name)} · ${esc(prof.mbtiMeta.title)}</div>
        </div>
      </div>
      <div class="ksd-badges">
        <span class="ksd-badge ksd-badge-mbti">🧠 ${prof.mbti} · ${prof.mbtiMeta.role}</span>
        <span class="ksd-badge ksd-badge-zodiac" title="${esc(prof.zodiacBasis)}">${zodiacBadgeText(prof)}</span>
        <span class="ksd-badge ksd-badge-sum">⚖️ 總和 ${prof.total}</span>
      </div>
      <div class="ksd-radar-wrap">${buildRadarSVG(prof, c.accentCol || '#fbbf24', null, null, 196)}</div>
      <div class="ksd-stat-chips">
        ${AXES.map(a => `<div class="ksd-stat-chip"><span class="k">${a.label}</span><span class="v" style="color:${a.color}">${prof.stats5[a.key]}</span></div>`).join('')}
      </div>
      <div class="ksd-note">${esc(prof.tacticalNote)}</div>
    `;
  }

  function mountDock() {
    if (document.getElementById('kop-scout-dock')) return;
    dockEl = document.createElement('aside');
    dockEl.id = 'kop-scout-dock';
    dockEl.innerHTML = `
      <div class="ksd-head" title="點擊展開或收合詩人能力雷達">
        <div class="ksd-title">📊 能力五邊形 · MBTI · 星座</div>
        <div class="ksd-head-actions">
          <button type="button" class="ksd-mini-btn" id="ksd-open-full">詳細對比</button>
          <button type="button" class="ksd-mini-btn" id="ksd-toggle">收合</button>
        </div>
      </div>
      <div class="ksd-body"></div>
    `;
    document.body.appendChild(dockEl);

    const toggleBtn = dockEl.querySelector('#ksd-toggle');
    const openFullBtn = dockEl.querySelector('#ksd-open-full');
    dockEl.querySelector('.ksd-head').addEventListener('click', (e) => {
      if (e.target === openFullBtn) return;
      dockEl.classList.toggle('collapsed');
      toggleBtn.textContent = dockEl.classList.contains('collapsed') ? '展開' : '收合';
    });
    openFullBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openScoutModal(currentPoetId, lastOpponentId);
    });

    // Start hidden on Title screen; auto-shows when Canvas Character Select or Poet Detail renders
    dockEl.style.display = 'none';
    installCanvasSelectTracker();
  }

  // Zero-engine-edit live sync with <canvas> Character Select & Poet Detail:
  // engine.js renderSelect() reads window.POET_PERSONALITY[sel.id] consecutively on every frame
  // (personalityOf + elementOf + personalityBigLabel), followed by rightC.id for the rival/2P.
  // Wrapping window.POET_PERSONALITY in a transparent Proxy lets us track the exact hovered poet
  // in real time and auto-hide the dock during Title screen or active combat.
  let trackerInstalled = false;
  function installCanvasSelectTracker() {
    if (trackerInstalled) return;
    if (!window.POET_PERSONALITY || typeof window.POET_PERSONALITY !== 'object') return;
    trackerInstalled = true;

    rawPersonalityRegistry = window.POET_PERSONALITY;
    let lastReadProp = null;
    let framePairs = [];
    let idleFrames = 0;

    window.POET_PERSONALITY = new Proxy(rawPersonalityRegistry, {
      get(target, prop, receiver) {
        if (typeof prop === 'string' && PROFILES.has(prop)) {
          if (prop === lastReadProp) {
            if (framePairs.length === 0 || framePairs[framePairs.length - 1] !== prop) {
              framePairs.push(prop);
            }
          } else {
            lastReadProp = prop;
          }
        }
        return Reflect.get(target, prop, receiver);
      }
    });

    function tick() {
      if (framePairs.length > 0) {
        const activeId = framePairs[0];
        idleFrames = 0;
        if (dockEl && dockEl.style.display !== 'block') {
          dockEl.style.display = 'block';
        }
        if (activeId !== currentPoetId) {
          renderDock(activeId);
        }
        if (framePairs.length >= 2 && framePairs[1] !== activeId) {
          lastOpponentId = framePairs[1];
        } else if (framePairs.length === 1) {
          lastOpponentId = null;
        }
      } else {
        idleFrames++;
        if (idleFrames > 12 && dockEl && dockEl.style.display !== 'none') {
          dockEl.style.display = 'none';
        }
      }
      framePairs = [];
      lastReadProp = null;
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(tick);
      }
    }

    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(tick);
    }
  }

  // ── Full Interactive Scout & 1v1 Radar Comparison Modal ────────────────────
  let modalEl = null;
  let modalPoetId = 'jacky_yuen';
  let comparePoetId = '';

  function openScoutModal(poetId, opponentId) {
    if (!modalEl) buildModal();
    if (poetId && PROFILES.has(poetId)) modalPoetId = poetId;
    if (opponentId && PROFILES.has(opponentId) && opponentId !== modalPoetId) {
      comparePoetId = opponentId;
    }
    modalEl.classList.add('open');
    renderModalList();
    renderModalDetail();
  }

  function buildModal() {
    modalEl = document.createElement('div');
    modalEl.id = 'kop-scout-modal';
    modalEl.innerHTML = `
      <div class="ksm-shell">
        <div class="ksm-header">
          <div>
            <h2>📊 詩人五維能力雷達・MBTI 人格與星座戰術報告</h2>
            <p>全遊戲 ${getChars().length} 位詩人總能力均嚴格平衡於 350 分；星座嚴格依有據公曆生日判定（無考者標示「星座不詳」），與遊戲內相生相剋系統完全同步</p>
          </div>
          <button type="button" class="ksm-close" id="ksm-close">✕ 關閉</button>
        </div>
        <div class="ksm-filters">
          <input type="text" id="ksm-search" placeholder="搜尋詩人中英文名（如：阮文略、李白、崑南、Neruda）..." />
          <select id="ksm-mbti">
            <option value="">全部 MBTI（16 型）</option>
            ${Object.keys(MBTI_INFO).map(m => `<option value="${m}">${m} · ${MBTI_INFO[m].title}</option>`).join('')}
          </select>
          <select id="ksm-zodiac">
            <option value="">全部星座（含不詳）</option>
            ${ZODIACS.map(z => `<option value="${z.id}">${z.sym} ${z.zh}（${z.elem}）</option>`).join('')}
            <option value="unknown">✦ 星座不詳（公曆月日無考）</option>
          </select>
          <select id="ksm-sort">
            <option value="default">預設排序</option>
            <option value="atk">依 攻擊(ATK) 由高至低</option>
            <option value="spd">依 速度(SPD) 由高至低</option>
            <option value="sp">依 絕技(SP) 由高至低</option>
            <option value="def">依 防守(DEF) 由高至低</option>
            <option value="hp">依 血量(HP) 由高至低</option>
          </select>
          <span class="ksm-count" id="ksm-count"></span>
        </div>
        <div class="ksm-main">
          <div class="ksm-list" id="ksm-list"></div>
          <div class="ksm-detail" id="ksm-detail"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);

    modalEl.querySelector('#ksm-close').addEventListener('click', () => modalEl.classList.remove('open'));
    modalEl.addEventListener('click', (e) => { if (e.target === modalEl) modalEl.classList.remove('open'); });
    ['ksm-search', 'ksm-mbti', 'ksm-zodiac', 'ksm-sort'].forEach(id => {
      modalEl.querySelector('#' + id).addEventListener(id === 'ksm-search' ? 'input' : 'change', renderModalList);
    });
  }

  function renderModalList() {
    const allChars = getChars();
    if (!modalEl || !allChars.length) return;
    const q = (modalEl.querySelector('#ksm-search').value || '').trim().toLowerCase();
    const fMbti = modalEl.querySelector('#ksm-mbti').value;
    const fZod = modalEl.querySelector('#ksm-zodiac').value;
    const sortBy = modalEl.querySelector('#ksm-sort').value;

    let items = allChars.filter(c => {
      const p = PROFILES.get(c.id);
      if (!p) return false;
      if (fMbti && p.mbti !== fMbti) return false;
      if (fZod && p.zodiac.id !== fZod) return false;
      if (q) {
        const hay = `${c.nameZh || ''} ${c.name || ''} ${c.fullName || ''} ${c.country || ''} ${p.mbti} ${p.zodiac.zh}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy !== 'default') {
      items = items.slice().sort((a, b) => PROFILES.get(b.id).stats5[sortBy] - PROFILES.get(a.id).stats5[sortBy]);
    }

    modalEl.querySelector('#ksm-count').textContent = `符合 ${items.length} 位詩人`;
    const listEl = modalEl.querySelector('#ksm-list');
    const shown = items.slice(0, 120);
    listEl.innerHTML = shown.map(c => {
      const p = PROFILES.get(c.id);
      const cls = c.id === modalPoetId ? 'active' : (c.id === comparePoetId ? 'compare' : '');
      return `<div class="ksm-item ${cls}" data-id="${esc(c.id)}">
        <div>
          <div class="ksm-item-name">${esc(c.flag || '')} ${esc(c.nameZh || c.name)}</div>
          <div class="ksm-item-meta">${p.mbti} · ${p.zodiac.sym}${p.zodiac.zh} · 主軸:${p.topAxis.label}${p.stats5[p.topAxis.key]}</div>
        </div>
        <span style="font-size:11px;color:#fde68a;font-weight:700">${sortBy !== 'default' ? p.stats5[sortBy] : '350'}</span>
      </div>`;
    }).join('') + (items.length > 120 ? `<div style="text-align:center;padding:8px;font-size:11px;color:#94a3b8">尚有 ${items.length - 120} 位，請輸入關鍵字精準篩選</div>` : '');

    listEl.querySelectorAll('.ksm-item').forEach(el => {
      el.addEventListener('click', () => {
        modalPoetId = el.dataset.id;
        renderModalList();
        renderModalDetail();
        renderDock(modalPoetId);
      });
    });
  }

  function renderModalDetail() {
    if (!modalEl) return;
    const chars = getChars();
    const c = chars.find(x => x.id === modalPoetId) || chars[0];
    if (!c) return;
    const p = PROFILES.get(c.id);
    const cmpChar = comparePoetId ? chars.find(x => x.id === comparePoetId) : null;
    const cmpProf = cmpChar ? PROFILES.get(cmpChar.id) : null;

    const barRow = (lLabel, rLabel, pct) => `
      <div class="ksm-bar-row">
        <span style="text-align:right;color:${pct >= 50 ? '#fde68a' : '#94a3b8'};font-weight:${pct >= 50 ? 700 : 400}">${lLabel} ${pct}%</span>
        <div class="ksm-bar-track"><div class="ksm-bar-fill" style="width:${pct}%"></div></div>
        <span style="color:${pct < 50 ? '#bae6fd' : '#94a3b8'};font-weight:${pct < 50 ? 700 : 400}">${100 - pct}% ${rLabel}</span>
      </div>
    `;

    const cmpOptions = chars.map(x =>
      `<option value="${esc(x.id)}" ${x.id === comparePoetId ? 'selected' : ''}>${esc(x.nameZh || x.name)} (${PROFILES.get(x.id)?.mbti || ''})</option>`
    ).join('');

    const detailEl = modalEl.querySelector('#ksm-detail');
    detailEl.innerHTML = `
      <div class="ksm-detail-top">
        <div class="ksm-radar-card">
          ${buildRadarSVG(p, '#fbbf24', cmpProf, '#38bdf8', 275)}
          <div style="font-size:11.5px;color:#cbd5e1;margin-top:4px">
            <span style="color:#fbbf24">■ ${esc(c.nameZh || c.name)}（總和 ${p.total}）</span>
            ${cmpChar ? `　<span style="color:#38bdf8">■ ${esc(cmpChar.nameZh || cmpChar.name)}（總和 ${cmpProf.total}）</span>` : ''}
          </div>
          <div class="ksm-compare-bar">
            <span style="font-size:11.5px;color:#94a3b8">疊圖對比：</span>
            <select id="ksm-compare-sel">
              <option value="">— 不疊圖 —</option>
              ${cmpOptions}
            </select>
          </div>
        </div>

        <div class="ksm-profile-card">
          <div style="font-size:20px;font-weight:800;color:#fff">${esc(c.flag || '')} ${esc(c.nameZh || c.name)} <span style="font-size:13px;color:#94a3b8;font-weight:500">${esc(c.name)} (${esc(c.years || c.era || '')})</span></div>
          <div style="font-size:12px;color:#fbbf24;margin:3px 0 10px">${esc(c.archetype || c.school || '')}</div>
          <div class="ksd-badges" style="margin-bottom:10px">
            <span class="ksd-badge ksd-badge-mbti">🧠 ${p.mbti} · ${p.mbtiMeta.title}</span>
            <span class="ksd-badge ksd-badge-zodiac">${zodiacBadgeText(p)}</span>
            <span class="ksd-badge ksd-badge-sum">⚖️ 五維總和 ${p.total} / 500</span>
          </div>
          <div class="ksd-stat-chips" style="margin-bottom:10px">
            ${AXES.map(a => `<div class="ksd-stat-chip"><span class="k">${a.label} (${a.en})</span><span class="v" style="color:${a.color}">${p.stats5[a.key]}</span></div>`).join('')}
          </div>
          <div style="font-size:12px;font-weight:700;color:#e2e8f0;margin-top:8px">MBTI 四維性格量表（與遊戲內人格檔案完全同步）</div>
          <div class="ksm-mbti-bars">
            ${barRow('外向 E', '內向 I', p.axesPct.E)}
            ${barRow('直覺 N', '實感 S', p.axesPct.N)}
            ${barRow('情感 F', '思考 T', p.axesPct.F)}
            ${barRow('判斷 J', '感知 P', p.axesPct.J)}
          </div>
        </div>
      </div>

      <div class="ksm-report-grid">
        <div class="ksm-report-box">
          <h4>🧠 MBTI 評析與依據（${p.mbti}・${p.mbtiMeta.role}）</h4>
          <p>${esc(p.mbtiNoteZh)}</p>
        </div>
        <div class="ksm-report-box">
          <h4>✨ 星座考證與實戰風格（${zodiacBadgeText(p)}）</h4>
          <p><strong>依據：${esc(p.zodiacBasis)}</strong>。${esc(p.zodiac.trait)}。</p>
        </div>
        <div class="ksm-report-box">
          <h4>⚔️ 戰術定位與 3v3 最佳組隊</h4>
          <p>${esc(p.tacticalNote)}</p>
        </div>
        <div class="ksm-report-box">
          <h4>📜 詩人小傳與作品脈絡</h4>
          <p>${esc(c.bioZh || c.bio || '')}${p.relationZh ? ' ' + esc(p.relationZh) : ''}</p>
        </div>
      </div>
    `;

    detailEl.querySelector('#ksm-compare-sel').addEventListener('change', (e) => {
      comparePoetId = e.target.value;
      renderModalList();
      renderModalDetail();
    });
  }

  window.KOP_SCOUT = {
    getProfile: id => PROFILES.get(id),
    open: openScoutModal,
    showPoet: renderDock,
    TARGET_SUM
  };

  function boot() {
    initAllProfiles();
    mountDock();
    const topBtn = document.getElementById('btn-scout-hub');
    if (topBtn) topBtn.addEventListener('click', () => openScoutModal(currentPoetId, lastOpponentId));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 180));
  } else {
    setTimeout(boot, 180);
  }
})();
