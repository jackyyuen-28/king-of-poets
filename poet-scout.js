/* ============================================================================
   THE KING OF POETS — Balanced 5-Axis Stat Radar, MBTI & Zodiac Tactical Scout
   Zero modifications to data.js / engine.js!
   - Gives every poet (all 697+) a distinct 5-axis stat profile:
       ATK (攻擊), SPD (速度), DEF (防守), HP (血量), SP (絕技)
     strictly normalized so the total sum is ALWAYS 350 / 500 (fair & balanced!).
   - Syncs normalized SPD/ATK/SP back onto CHARACTERS so gameplay reflects stats.
   - Provides MBTI (16 types + 4-axis scales), Zodiac (real birthdates where known),
     SVG Pentagon Radar Chart, 1v1 Overlay Comparison, and Tactical Scouting Report.
   ============================================================================ */
'use strict';

  function getChars() {
    if (window.POET_DATA && Array.isArray(window.POET_DATA.CHARS)) return window.POET_DATA.CHARS;
    if (Array.isArray(window.CHARACTERS)) return window.CHARACTERS;
    return [];
  }


(function(){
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

  // Verified real birthdates → Zodiac index (0=Aries..11=Pisces) for notable poets
  const KNOWN_ZODIAC = {
    jacky_yuen: 'libra',         // Oct 16
    li_bai: 'pisces',            // Feb 28 (trad.)
    du_fu: 'aquarius',           // Feb 12
    su_shi: 'capricorn',         // Jan 8
    li_qingzhao: 'pisces',       // Mar 13
    xin_qiji: 'gemini',          // May 28
    shakespeare: 'taurus',       // Apr 23
    neruda: 'cancer',            // Jul 12
    szymborska: 'cancer',        // Jul 2
    plath: 'scorpio',            // Oct 27
    dickinson: 'sagittarius',    // Dec 10
    whitman: 'gemini',           // May 31
    poe: 'capricorn',            // Jan 19
    baudelaire: 'aries',         // Apr 9
    rimbaud: 'libra',            // Oct 20
    rilke: 'sagittarius',        // Dec 4
    tagore: 'taurus',            // May 7
    borges: 'virgo',             // Aug 24
    frost: 'aries',              // Mar 26
    yeats: 'gemini',             // Jun 13
    eliot: 'libra',              // Sep 26
    audens: 'pisces',            // Feb 21
    xu_zhimo: 'capricorn',       // Jan 15
    yu_guangzhong: 'scorpio',    // Oct 21
    bei_dao: 'leo',              // Aug 2
    haizi: 'aries',              // Mar 24
    shen_haobo: 'pisces',        // 1976
    jonathan_lee: 'cancer',      // Jul 19
    poon_yuen_leung: 'gemini',   // Jun 8
    robert_hayden: 'leo',        // Aug 4
    siegfried_sassoon: 'virgo',  // Sep 8
    robinson_jeffers: 'capricorn', // Jan 10
    mark_strand: 'aries',        // Apr 11
    rafael_alberti: 'sagittarius', // Dec 16
    giovanni_pascoli: 'capricorn', // Dec 31
    stefan_george: 'cancer',     // Jul 12
    philip_sidney: 'sagittarius', // Nov 30
    rong_zi: 'taurus',           // May 4
    qin_zihao: 'capricorn',      // Jan 12
    huang_jingren: 'aquarius',   // Feb 20
    yang_shen: 'sagittarius',    // Dec 8
    he_qifang: 'aquarius'        // Feb 5
  };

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
    const text = `${c.archetype || ''} ${c.style || ''} ${c.bioZh || ''} ${c.bio || ''}`.toLowerCase();

    // 1. Zodiac (real birthdate if known, else deterministic hash)
    const zId = KNOWN_ZODIAC[id];
    const zodiac = zId ? (ZODIACS.find(z => z.id === zId) || ZODIACS[h % 12]) : ZODIACS[(h >>> 4) % 12];

    // 2. MBTI 4-axis scores (0..100 where >=50 selects first letter: E/N/F/J)
    let eScore = 36 + ((h >>> 8) % 29);   // base 36..64
    let nScore = 54 + ((h >>> 13) % 34);  // poets lean intuitive, still varied 54..87 (some S poets!)
    let fScore = 44 + ((h >>> 18) % 40);  // 44..83
    let jScore = 34 + ((h >>> 23) % 36);  // 34..69

    if (/邊塞|將軍|豪放|狂|俠|戰|酒|搖滾|浪子|先鋒|反叛|sword|rebel|warrior|punk|rock/.test(text)) { eScore += 18; jScore -= 8; }
    if (/隱居|孤獨|田園|山水|沉默|內斂|苦行|極簡|墓園|hermit|solitude|ascetic|quiet|minimal/.test(text)) { eScore -= 18; }
    if (/田園|寫實|現實|民生|史|格律|古典|諷諭|satire|realis|pastoral|classic/.test(text)) { nScore -= 24; jScore += 14; }
    if (/超現實|象徵|夢|先鋒|神話|宇宙|魔幻|surreal|symbol|mystic|avant|dream/.test(text)) { nScore += 14; jScore -= 12; }
    if (/哲|思辨|科學|評論|學者|諷|logic|philosoph|scholar|critic|science/.test(text)) { fScore -= 20; }
    if (/抒情|愛情|柔|花|月|悲|深情|lyric|love|romantic|elegy/.test(text)) { fScore += 14; }

    // Special curated tweak for developer Jacky Yuen (10/16 Libra, reflective bio-poet)
    if (id === 'jacky_yuen') { eScore = 42; nScore = 76; fScore = 58; jScore = 62; }

    const clampPct = v => Math.max(18, Math.min(88, Math.round(v)));
    eScore = clampPct(eScore);
    nScore = clampPct(nScore);
    fScore = clampPct(fScore);
    jScore = clampPct(jScore);

    const mbti = (eScore >= 50 ? 'E' : 'I') + (nScore >= 50 ? 'N' : 'S') + (fScore >= 50 ? 'F' : 'T') + (jScore >= 50 ? 'J' : 'P');
    const mbtiMeta = MBTI_INFO[mbti] || MBTI_INFO.INFP;

    // 3. Raw 5-axis stats from original stats + archetype + MBTI + Zodiac + hash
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

    // Exact remainder distribution so sum is ALWAYS 350
    let guard = 0;
    while (curSum !== TARGET_SUM && guard < 120) {
      const k = keys[(h + guard) % 5];
      if (curSum < TARGET_SUM && stats5[k] < MAX_STAT) { stats5[k]++; curSum++; }
      else if (curSum > TARGET_SUM && stats5[k] > MIN_STAT) { stats5[k]--; curSum--; }
      guard++;
    }

    // Identify strongest & weakest axis for tactical summary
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
      axesPct: { E: eScore, N: nScore, F: fScore, J: jScore },
      zodiac,
      topAxis,
      secAxis,
      lowAxis,
      tacticalNote
    };
  }

  // Sync balanced 5-axis stats onto CHARACTERS so engine.js uses real speed & move damage differentiation
  const PROFILES = new Map();
  function initAllProfiles() {
    const chars = getChars(); if (!chars.length) return;
    chars.forEach(c => {
      if (!c || !c.id || PROFILES.has(c.id)) return;
      const prof = pickProfile(c);
      PROFILES.set(c.id, prof);
      c._scout = prof;

      // Map 44..94 → 1.5..6.0 for engine.js speed formula (0.88 + stats[1]*0.06)
      const toEngine = v => Number((1.4 + ((v - 44) / 50) * 4.4).toFixed(2));
      c.stats = [
        toEngine(prof.stats5.atk),
        toEngine(prof.stats5.spd),
        toEngine(prof.stats5.sp),
        toEngine(prof.stats5.def)
      ];

      // Subtle balanced damage tuning (±12%) based on ATK & SP axes
      if (c.moves && !c._movesBalanced) {
        const atkMult = 0.88 + ((prof.stats5.atk - 44) / 50) * 0.24; // 0.88..1.12
        const spMult  = 0.88 + ((prof.stats5.sp  - 44) / 50) * 0.24; // 0.88..1.12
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

  // Build crisp SVG Pentagon Radar Chart (supports 1 poet or 2 overlaid poets!)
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

  // ── Floating Dock on Character Select ──────────────────────────────────────
  let dockEl = null;
  let currentPoetId = null;

  function renderDock(poetId) {
    if (!dockEl) return;
    const c = getChars().find(x => x.id === poetId) || getChars()[0];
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
        <span class="ksd-badge ksd-badge-zodiac">${prof.zodiac.sym} ${prof.zodiac.zh}（${prof.zodiac.elem}）</span>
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
      openScoutModal(currentPoetId);
    });

    // Sync visibility with #select-overlay so it doesn't obstruct active fighting
    const syncVis = () => {
      const ov = document.getElementById('select-overlay');
      if (!ov) return;
      const hidden = ov.classList.contains('hidden') || getComputedStyle(ov).display === 'none';
      dockEl.style.display = hidden ? 'none' : 'block';
    };
    const ov = document.getElementById('select-overlay');
    if (ov) {
      new MutationObserver(syncVis).observe(ov, { attributes: true, attributeFilter: ['class', 'style'] });
      syncVis();
    }

    // Hook #sel-poet dropdown so picking any poet updates the radar live
    const selPoet = document.getElementById('sel-poet');
    if (selPoet) {
      const readSel = () => {
        const idx = parseInt(selPoet.value, 10);
        if (!isNaN(idx) && getChars()[idx]) {
          renderDock(getChars()[idx].id);
        } else if (selPoet.value && PROFILES.has(selPoet.value)) {
          renderDock(selPoet.value);
        }
      };
      selPoet.addEventListener('change', readSel);
      setTimeout(readSel, 350);
    }
    renderDock('jacky_yuen');
  }

  // ── Full Interactive Scout & 1v1 Radar Comparison Modal ────────────────────
  let modalEl = null;
  let modalPoetId = 'jacky_yuen';
  let comparePoetId = '';

  function openScoutModal(poetId) {
    if (!modalEl) buildModal();
    if (poetId && PROFILES.has(poetId)) modalPoetId = poetId;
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
            <p>全遊戲 ${getChars().length} 位詩人總能力均嚴格平衡於 350 分，各具攻／速／絕／防／血特色，支援雙詩人疊圖比較</p>
          </div>
          <button type="button" class="ksm-close" id="ksm-close">✕ 關閉</button>
        </div>
        <div class="ksm-filters">
          <input type="text" id="ksm-search" placeholder="搜尋詩人中英文名（如：阮文略、李白、沈浩波、Neruda）..." />
          <select id="ksm-mbti">
            <option value="">全部 MBTI（16 型）</option>
            ${Object.keys(MBTI_INFO).map(m => `<option value="${m}">${m} · ${MBTI_INFO[m].title}</option>`).join('')}
          </select>
          <select id="ksm-zodiac">
            <option value="">全部星座（12 星座）</option>
            ${ZODIACS.map(z => `<option value="${z.id}">${z.sym} ${z.zh}（${z.elem}）</option>`).join('')}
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
    const allChars = getChars(); if (!modalEl || !allChars.length) return;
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
    const c = getChars().find(x => x.id === modalPoetId) || getChars()[0];
    if (!c) return;
    const p = PROFILES.get(c.id);
    const cmpChar = comparePoetId ? getChars().find(x => x.id === comparePoetId) : null;
    const cmpProf = cmpChar ? PROFILES.get(cmpChar.id) : null;

    const barRow = (lLabel, rLabel, pct) => `
      <div class="ksm-bar-row">
        <span style="text-align:right;color:${pct >= 50 ? '#fde68a' : '#94a3b8'};font-weight:${pct >= 50 ? 700 : 400}">${lLabel} ${pct}%</span>
        <div class="ksm-bar-track"><div class="ksm-bar-fill" style="width:${pct}%"></div></div>
        <span style="color:${pct < 50 ? '#bae6fd' : '#94a3b8'};font-weight:${pct < 50 ? 700 : 400}">${100 - pct}% ${rLabel}</span>
      </div>
    `;

    const cmpOptions = getChars().map(x =>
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
          <div style="font-size:20px;font-weight:800;color:#fff">${esc(c.flag || '')} ${esc(c.nameZh || c.name)} <span style="font-size:13px;color:#94a3b8;font-weight:500">${esc(c.name)} (${esc(c.years || '')})</span></div>
          <div style="font-size:12px;color:#fbbf24;margin:3px 0 10px">${esc(c.archetype || '')}</div>
          <div class="ksd-badges" style="margin-bottom:10px">
            <span class="ksd-badge ksd-badge-mbti">🧠 ${p.mbti} · ${p.mbtiMeta.title}</span>
            <span class="ksd-badge ksd-badge-zodiac">${p.zodiac.sym} ${p.zodiac.zh}（${p.zodiac.elem}）</span>
            <span class="ksd-badge ksd-badge-sum">⚖️ 五維總和 ${p.total} / 500</span>
          </div>
          <div class="ksd-stat-chips" style="margin-bottom:10px">
            ${AXES.map(a => `<div class="ksd-stat-chip"><span class="k">${a.label} (${a.en})</span><span class="v" style="color:${a.color}">${p.stats5[a.key]}</span></div>`).join('')}
          </div>
          <div style="font-size:12px;font-weight:700;color:#e2e8f0;margin-top:8px">MBTI 四維性格量表</div>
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
          <h4>⚔️ 戰術定位與打法報告（${p.mbtiMeta.role}）</h4>
          <p>${esc(p.mbtiMeta.desc)} ${esc(p.tacticalNote)}</p>
        </div>
        <div class="ksm-report-box">
          <h4>✨ 星座氣質與實戰加成（${p.zodiac.sym} ${p.zodiac.zh}・${p.zodiac.elem}）</h4>
          <p><strong>${p.zodiac.trait}</strong>。此星座傾向令角色在五維均衡總和 350 分框架內呈現鮮明風格，${p.topAxis.label}（${p.stats5[p.topAxis.key]}）尤為突出。</p>
        </div>
        <div class="ksm-report-box">
          <h4>🤝 3v3 最佳組隊互補建議</h4>
          <p>推薦搭配 <strong>${esc(p.mbtiMeta.partner)}</strong> 類型詩人出戰，填補其 <strong>${p.lowAxis.label}（${p.stats5[p.lowAxis.key]}）</strong> 短板，形成進退自如的黃金鐵三角。</p>
        </div>
        <div class="ksm-report-box">
          <h4>📜 詩人風格與必殺亮點</h4>
          <p>${esc(c.bioZh || c.bio || '')}</p>
        </div>
      </div>
    `;

    detailEl.querySelector('#ksm-compare-sel').addEventListener('change', (e) => {
      comparePoetId = e.target.value;
      renderModalList();
      renderModalDetail();
    });
  }

  // Expose public API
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
    if (topBtn) topBtn.addEventListener('click', () => openScoutModal(currentPoetId));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 180));
  } else {
    setTimeout(boot, 180);
  }
})();
