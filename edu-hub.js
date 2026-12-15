(function () {
  'use strict';

  const REGION_LABELS = {
    all: '全部地區',
    eastasia: '東亞',
    southasia: '南亞',
    middleeast: '中東',
    europe: '歐洲',
    americas: '美洲',
    africa: '非洲',
    oceania: '大洋洲',
    classics: '古典'
  };

  const MOVEMENTS = [
    {
      id: 'classical_cn',
      zh: '古典華夏詩詞',
      en: 'Classical Chinese Poetry',
      era: '先秦 — 清代 (c. 1000 BCE – 1911)',
      descZh: '涵蓋《詩經》四言、楚辭騷體、漢魏樂府、唐詩格律與宋詞元曲，講究聲律對仗、興象託寓與意境留白。',
      descEn: 'Spans the Book of Songs, Chu Ci, Han–Wei yuefu, Tang regulated verse, and Song–Yuan lyrics.',
      keywords: ['唐', '宋', '漢', '先秦', '楚辭', '魏晉', '古典詩詞', '李白', '杜甫', '蘇軾', '李清照', '屈原', '陶淵明', '王維']
    },
    {
      id: 'hk_tw_modern',
      zh: '港台現代與當代詩',
      en: 'Hong Kong & Taiwan Modernism',
      era: '1950s — Present',
      descZh: '融合現代主義技巧、本土城市經驗與日常口語：台灣由紀弦、洛夫、瘂弦、楊牧推動現代詩運動；香港由也斯、西西、飲江、鍾國強、周漢輝及新生代詩人開拓都市書寫。',
      descEn: 'Blends modernist craft, urban memory, and vernacular lyricism across Hong Kong and Taiwan.',
      keywords: ['香港本土', '香港', '台灣', '也斯', '西西', '飲江', '洛夫', '瘂弦', '余光中', '夏宇', '廖偉棠', '周漢輝', '曾詠聰', '陳子謙', '鄭政恆']
    },
    {
      id: 'misty',
      zh: '朦朧詩與當代漢詩',
      en: 'Misty Poets & Contemporary Sinophone Verse',
      era: 'Late 1970s — Present',
      descZh: '以隱喻、跳躍意象與主體覺醒打破單一敘事，從北島、顧城、舒婷、海子、西川延伸至第三代與當代跨地域華語詩歌。',
      descEn: 'Pioneered oblique metaphor and individual subjectivity in post-1970s Chinese poetry.',
      keywords: ['朦朧詩', '現代漢詩', '北島', '顧城', '舒婷', '海子', '多多', '西川', '韓東', '翟永明', '歐陽江河']
    },
    {
      id: 'romanticism',
      zh: '浪漫主義',
      en: 'Romanticism',
      era: 'Late 18th – Mid 19th Century',
      descZh: '崇尚自然、想像力、個人情感與自由精神，對抗工業化與教條束縛；代表詩人包括布萊克、華茲華斯、濟慈、雪萊、雨果、普希金、歌德與荷爾德林。',
      descEn: 'Celebrates nature, imagination, emotion, and artistic freedom (Blake, Keats, Shelley, Hugo, Pushkin, Goethe).',
      keywords: ['浪漫主義', '濟慈', '布萊克', '雨果', '雪萊', '拜倫', '普希金', '歌德', '荷爾德林', '華茲華斯']
    },
    {
      id: 'symbolism_modernism',
      zh: '象徵主義與現代主義',
      en: 'Symbolism & Modernism',
      era: 'Late 19th – Mid 20th Century',
      descZh: '以通感、象徵、多聲部與碎片化拼貼回應現代都市的疏離與精神危機；從波德萊爾、蘭波、馬拉美延伸至艾略特、龐德、里爾克與佩索亞。',
      descEn: 'Confronts modern alienation through synesthesia, myth, and fragmentation (Baudelaire, Rimbaud, Eliot, Rilke, Pessoa).',
      keywords: ['象徵主義', '現代主義', '波德萊爾', '蘭波', '馬拉美', '艾略特', '里爾克', '佩索亞', '葉慈', '奧登']
    },
    {
      id: 'surrealism_latin',
      zh: '超現實主義與拉美先鋒',
      en: 'Surrealism & Latin American Vanguard',
      era: '1920s — Present',
      descZh: '釋放潛意識與夢境邏輯，並在拉丁美洲結合歷史記憶與大地神話，形成聶魯達、巴略霍、帕斯、博爾赫斯、洛爾卡等宏闊詩風。',
      descEn: 'Fuses dream imagery with Latin American history and myth (Neruda, Vallejo, Paz, Borges, Lorca).',
      keywords: ['超現實', '拉美', '聶魯達', '巴略霍', '帕斯', '博爾赫斯', '達里奧', '馬蒂', '洛爾卡', '蘇里塔']
    },
    {
      id: 'haiku_eastasia',
      zh: '俳句美學與日韓詩歌',
      en: 'Haiku Aesthetics, Japanese & Korean Verse',
      era: '17th Century — Present',
      descZh: '從松尾芭蕉、與謝蕪村的俳諧閒寂，到中原中也、谷川俊太郎、最果タヒ、岡本真帆的現代詩與短歌，以及尹東柱、金惠順、韓江等韓國詩歌傳統。',
      descEn: 'From classical haiku stillness to modern Japanese free verse, contemporary tanka, and Korean lyric resistance.',
      keywords: ['俳句', '短歌', '日本', '韓國', '芭蕉', '蕪村', '中原中也', '谷川俊太郎', '尹東柱', '金惠順', '韓江', '最果', '岡本真帆']
    },
    {
      id: 'persian_sufi',
      zh: '波斯蘇菲與阿拉伯詩學',
      en: 'Persian Sufi & Arabic Poetics',
      era: '10th Century — Present',
      descZh: '以加扎勒（Ghazal）與魯拜（Rubaiyat）體式書寫愛、智慧與神性冥思，從魯米、哈菲茲、海亞姆、薩迪延續至阿多尼斯與達爾維什。',
      descEn: 'Mystical ghazals, rubaiyat, and modern Arabic poetics (Rumi, Hafez, Khayyam, Saadi, Adonis, Darwish).',
      keywords: ['波斯', '蘇菲', '阿拉伯', '魯米', '哈菲茲', '海亞姆', '薩迪', '阿多尼斯', '達爾維什', '紀伯倫']
    },
    {
      id: 'greco_roman_ren',
      zh: '古希臘羅馬與文藝復興',
      en: 'Classical Antiquity & Renaissance',
      era: 'c. 800 BCE – 17th Century',
      descZh: '奠定西方史詩、抒情詩與十四行詩傳統，從荷馬、莎孚、品達、維吉爾、奧維德，延續至但丁、佩脫拉克、莎士比亞與彌爾頓。',
      descEn: 'Foundations of Western epic, lyric, and sonnet traditions (Homer, Sappho, Virgil, Dante, Petrarch, Shakespeare).',
      keywords: ['古希臘羅馬', '文藝復興', '荷馬', '莎孚', '維吉爾', '奧維德', '但丁', '佩脫拉克', '莎士比亞', '彌爾頓']
    },
    {
      id: 'postcolonial_world',
      zh: '後殖民、女性與當代世界詩歌',
      en: 'Postcolonial, Feminist & Global Contemporary',
      era: 'Mid-20th Century — Present',
      descZh: '跨越語言、離散、種族與性別邊界，以詩歌見證歷史與日常尊嚴；代表詩人包括沃爾科特、安傑盧、普拉斯、辛波斯卡、希尼、蘭金與王鷗行。',
      descEn: 'Crosses linguistic, diasporic, and gender borders to bear witness (Walcott, Angelou, Plath, Szymborska, Heaney, Rankine).',
      keywords: ['後殖民', '女性主義', '沃爾科特', '安傑盧', '普拉斯', '辛波斯卡', '希尼', '蘭金', '王鷗行', '卡森', '哈喬']
    }
  ];

  let activeTab = 'timeline';
  let detailPoetId = null;
  let tlPage = 0;
  let crPage = 0;
  let stgPage = 0;
  let quizScope = 'all';
  let quizMode = 'mixed';
  let quizSession = { total: 0, right: 0 };
  let quizUsedHistoryIds = [];
  let glossaryState = {
    mode: 'cards',      // 'cards' | 'graph' | 'map' | 'timeline'
    region: 'all',
    era: 'all',
    relFilter: 'all',   // 'all' | 'fusion' | 'rebel' | 'inherit'
    sort: 'chrono_asc', // 'chrono_asc' | 'chrono_desc' | 'region' | 'influence'
    query: '',
    page: 0,
    focusId: 'high_tang_pastoral',
    tourId: '',
    mapZoom: 'world',   // 'world' | 'eastasia'
    mapShowArcs: true,
    mapSelectedId: 'high_tang_pastoral'
  };

  let quizState = {
    score: Number(localStorage.getItem('kop_edu_quiz_score') || 0),
    streak: 0,
    unlocked: JSON.parse(localStorage.getItem('kop_edu_unlocked_verses') || '[]'),
    currentQ: null,
    answered: false
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getRoster() {
    if (window.POET_DATA && Array.isArray(window.POET_DATA.CHARS) && window.POET_DATA.CHARS.length) {
      return window.POET_DATA.CHARS;
    }
    return [];
  }

  function getStages() {
    if (window.POET_DATA && Array.isArray(window.POET_DATA.STAGES) && window.POET_DATA.STAGES.length) {
      return window.POET_DATA.STAGES;
    }
    return [];
  }

  function getDetail(id) {
    return (window.POET_DETAILS && window.POET_DETAILS[id]) || {};
  }

  function getPersonality(id) {
    return (window.POET_PERSONALITY && window.POET_PERSONALITY[id]) || {};
  }

  function getQuote(poet) {
    const id = poet.id || poet.slug;
    const q = poet.quote || (window.POET_QUOTES && window.POET_QUOTES[id]) || null;
    if (!q || typeof q !== 'object') return null;
    const zh = q.quoteZh || q.cn || '';
    const en = q.quoteEn || q.orig || '';
    const src = q.source || q.src || '';
    if (!zh && !en) return null;
    return { zh, en, src, langNote: q.langNote || '' };
  }

  function parseBirthYear(poet, detail) {
    if (detail && detail.geo && typeof detail.geo.birth === 'number') return detail.geo.birth;
    const raw = String(poet.years || (detail && (detail.years || detail.era)) || '');
    const bce = raw.match(/(\d{1,4})\s*(?:BCE|BC|前)/i) || raw.match(/前\s*(\d{1,4})/);
    if (bce) return -parseInt(bce[1], 10);
    const ce = raw.match(/(-?\d{3,4})/);
    if (ce) return parseInt(ce[1], 10);
    return 1985;
  }

  function factionText(poet) {
    const f = poet.faction || (window.POET_FACTIONS && window.POET_FACTIONS[poet.id]);
    if (!f) return '';
    if (typeof f === 'string') return f;
    return [f.primary, f.secondary].filter(Boolean).join(' · ');
  }

  function resolveRegion(c) {
    if (!c) return 'europe';
    if (c.region) return c.region;
    if (c.movement === 'timeless') return 'classics';
    const text = (`${c.country || ''} ${c.nameZh || ''}`).toUpperCase();
    if (/CHINA|TAIWAN|HONG KONG|JAPAN|KOREA|BEIJING|SHANGHAI|TIBET|VIETNAM/.test(text)) return 'eastasia';
    if (/INDIA|PAKISTAN|BANGLADESH|NEPAL|SRI LANKA|BHUTAN/.test(text)) return 'southasia';
    if (/TURKEY|IRAN|SYRIA|LEBANON|IRAQ|ISRAEL|PALESTINE|ARAB|PERSIA|EGYPT/.test(text)) return 'middleeast';
    if (/SENEGAL|NIGERIA|GHANA|KENYA|SOUTH AFRICA|AFRICA|MALI|ETHIOPIA/.test(text)) return 'africa';
    if (/AUSTRALIA|NEW ZEALAND|OCEANIA|SYDNEY|MELBOURNE|AUCKLAND/.test(text)) return 'oceania';
    if (/UNITED STATES|USA|CANADA|MEXICO|CHILE|ARGENTINA|BRAZIL|PERU|COLOMBIA|CUBA|JAMAICA|CARIBBEAN|MARTINIQUE|VENEZUELA/.test(text)) return 'americas';
    return 'europe';
  }

  function isHkStage(s) {
    return !!(s && (s.id.startsWith('hk_') || s.id === 'hongkong_1950' || s.id === 'hongkong_1980'));
  }

  function openHub(tab) {
    if (tab) activeTab = tab;
    detailPoetId = null;
    const overlay = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');
    const head = document.querySelector('#modal-card .modal-head h2');
    if (!overlay || !body) return;
    if (head) head.textContent = 'POETICS HUB · 詩學殿堂（年表 · 流派 · 精讀 · 問答 · 地誌）';
    overlay.classList.remove('hidden');
    renderHub();
  }

  function openPoetDetail(id) {
    detailPoetId = id;
    renderHub();
  }

  function renderHub() {
    const body = document.getElementById('modal-body');
    if (!body) return;
    const rosterCount = getRoster().length;
    const stageCount = getStages().length;

    body.innerHTML = `
      <div class="edu-tabs">
        <button class="edu-tab ${!detailPoetId && activeTab === 'timeline' ? 'active' : ''}" data-tab="timeline">📜 詩人年表 (${rosterCount})</button>
        <button class="edu-tab ${!detailPoetId && activeTab === 'glossary' ? 'active' : ''}" data-tab="glossary">🏛️ 文學流派辭典</button>
        <button class="edu-tab ${!detailPoetId && activeTab === 'reading' ? 'active' : ''}" data-tab="reading">✒️ 詩句精讀</button>
        <button class="edu-tab ${!detailPoetId && activeTab === 'quiz' ? 'active' : ''}" data-tab="quiz">🎯 詩學問答 (${quizState.score}分)</button>
        <button class="edu-tab ${!detailPoetId && activeTab === 'stages' ? 'active' : ''}" data-tab="stages">🗺️ 舞台地誌 (${stageCount})</button>
      </div>
      <div id="edu-content"></div>
    `;

    body.querySelectorAll('.edu-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        detailPoetId = null;
        activeTab = btn.dataset.tab;
        renderHub();
      });
    });

    const content = document.getElementById('edu-content');
    if (detailPoetId) {
      renderPoetDetail(content, detailPoetId);
    } else if (activeTab === 'timeline') {
      renderTimeline(content);
    } else if (activeTab === 'glossary') {
      renderGlossary(content);
    } else if (activeTab === 'reading') {
      renderCloseReading(content);
    } else if (activeTab === 'quiz') {
      renderQuiz(content);
    } else {
      renderStages(content);
    }
  }

  function renderPoetDetail(container, id) {
    const poet = getRoster().find(p => p.id === id);
    if (!poet) {
      detailPoetId = null;
      renderHub();
      return;
    }
    const d = getDetail(id);
    const pers = getPersonality(id);
    const q = getQuote(poet);
    const fac = factionText(poet);
    const place = (d.geo && d.geo.placeZh) || poet.country || '';

    container.innerHTML = `
      <div class="edu-detail">
        <div style="margin-bottom:10px">
          <button id="edu-back-btn" class="edu-tab">← 返回列表 Back</button>
        </div>
        <div class="edu-detail-top">
          <img class="edu-detail-portrait" src="assets/portraits/${esc(poet.id)}.jpg" alt="${esc(poet.nameZh || poet.name)}" onerror="this.style.display='none'" />
          <div>
            <h3 style="margin:0 0 4px;color:#ffd86b;font-size:18px">${esc(poet.nameZh || poet.name)} <small style="color:#a8b3cf;font-weight:400;font-size:13px">${esc(poet.fullName || poet.name || '')}</small></h3>
            <div class="edu-meta">⏳ ${esc(poet.years || '年代未詳')}${place ? ` · 📍 ${esc(place)}` : ''}${poet.region ? ` · 🌍 ${esc(REGION_LABELS[poet.region] || poet.region)}` : ''}</div>
            ${fac ? `<div><span class="edu-pill">${esc(fac)}</span></div>` : ''}
          </div>
        </div>
        ${q ? `
          <div class="edu-detail-section">
            <div class="edu-detail-label">代表詩句 VERIFIED QUOTATION ${q.langNote ? `（${esc(q.langNote)}）` : ''}</div>
            <div class="edu-verse">
              ${esc(q.zh || q.en)}
              ${q.en && q.en !== q.zh ? `<span class="edu-verse-en">${esc(q.en)}</span>` : ''}
            </div>
            ${q.src ? `<div class="edu-meta" style="margin-bottom:0">出處：${esc(q.src)}</div>` : ''}
          </div>
        ` : ''}
        <div class="edu-detail-section">
          <div class="edu-detail-label">詩人生平與創作脈絡 BIOGRAPHY</div>
          <p style="margin:0 0 8px;color:#f4ebd9">${esc(poet.bioZh || '暫無中文簡介。')}</p>
          ${poet.bio && poet.bio !== poet.bioZh ? `<p style="margin:0;color:#b8c4df;font-size:12.5px">${esc(poet.bio)}</p>` : ''}
        </div>
        ${poet.knowledgeZh ? `
          <div class="edu-detail-section">
            <div class="edu-detail-label">文學筆記 LITERARY NOTE</div>
            <p style="margin:0;color:#ffe8a3">${esc(poet.knowledgeZh)}</p>
          </div>
        ` : ''}
        ${pers && pers.relationZh && pers.relationZh.trim() ? `
          <div class="edu-detail-section">
            <div class="edu-detail-label">文壇淵源與對話 LITERARY LINEAGE</div>
            <p style="margin:0;color:#d8c8ff">${esc(pers.relationZh)}</p>
          </div>
        ` : ''}
      </div>
    `;
    document.getElementById('edu-back-btn').addEventListener('click', () => {
      detailPoetId = null;
      renderHub();
    });
  }

  function renderTimeline(container) {
    const roster = getRoster().map(p => {
      const d = getDetail(p.id);
      return {
        poet: p,
        id: p.id,
        nameZh: p.nameZh || p.name,
        nameEn: p.fullName || p.name || '',
        region: resolveRegion(p),
        years: p.years || '年代未詳',
        year: parseBirthYear(p, d),
        faction: factionText(p),
        bioZh: p.bioZh || ''
      };
    }).sort((a, b) => a.year - b.year);

    container.innerHTML = `
      <div class="edu-toolbar">
        <input id="edu-tl-search" class="edu-input" placeholder="搜尋詩人姓名、作品、朝代或流派..." />
        <select id="edu-tl-region" class="edu-select">
          ${Object.entries(REGION_LABELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
        </select>
        <select id="edu-tl-era" class="edu-select">
          <option value="all">全部時代</option>
          <option value="ancient">先秦至中世紀 (≤1500)</option>
          <option value="earlymod">近世 (1501–1799)</option>
          <option value="1800">十九世紀 (1800–1899)</option>
          <option value="1900">二十世紀前半 (1900–1949)</option>
          <option value="1950">戰後當代 (1950–1979)</option>
          <option value="1980">八十後與新世代 (1980+)</option>
        </select>
        <span id="edu-tl-count" class="edu-count"></span>
      </div>
      <div id="edu-tl-grid" class="edu-grid"></div>
      <div id="edu-tl-pager" class="edu-pager"></div>
    `;

    const PER_PAGE = 24;
    const draw = () => {
      const q = (document.getElementById('edu-tl-search').value || '').trim().toLowerCase();
      const reg = document.getElementById('edu-tl-region').value;
      const era = document.getElementById('edu-tl-era').value;
      const filtered = roster.filter(item => {
        if (reg !== 'all' && item.region !== reg) return false;
        if (era === 'ancient' && item.year > 1500) return false;
        if (era === 'earlymod' && (item.year <= 1500 || item.year > 1799)) return false;
        if (era === '1800' && (item.year < 1800 || item.year > 1899)) return false;
        if (era === '1900' && (item.year < 1900 || item.year > 1949)) return false;
        if (era === '1950' && (item.year < 1950 || item.year > 1979)) return false;
        if (era === '1980' && item.year < 1980) return false;
        if (!q) return true;
        return (item.nameZh + ' ' + item.nameEn + ' ' + item.years + ' ' + item.faction + ' ' + item.bioZh).toLowerCase().includes(q);
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
      if (tlPage >= totalPages) tlPage = 0;
      const pageItems = filtered.slice(tlPage * PER_PAGE, (tlPage + 1) * PER_PAGE);
      document.getElementById('edu-tl-count').textContent = `共 ${filtered.length} 位詩人`;

      const grid = document.getElementById('edu-tl-grid');
      grid.innerHTML = pageItems.map(item => `
        <div class="edu-card clickable" data-poet-id="${esc(item.id)}">
          <div class="edu-card-head">
            <img class="edu-avatar" src="assets/portraits/${esc(item.id)}.jpg" alt="${esc(item.nameZh)}" loading="lazy" onerror="this.style.display='none'" />
            <div>
              <h4>${esc(item.nameZh)}</h4>
              <div class="edu-meta" style="margin-bottom:0">${esc(item.years)} · ${esc(REGION_LABELS[item.region] || item.region)}</div>
            </div>
          </div>
          ${item.faction ? `<div style="margin-bottom:4px"><span class="edu-pill">${esc(item.faction)}</span></div>` : ''}
          <div style="color:#d6def0">${esc(item.bioZh.slice(0, 72))}${item.bioZh.length > 72 ? '…' : ''}</div>
        </div>
      `).join('') || '<div class="edu-card">沒有符合條件的詩人。</div>';

      grid.querySelectorAll('[data-poet-id]').forEach(el => {
        el.addEventListener('click', () => openPoetDetail(el.dataset.poetId));
      });

      const pager = document.getElementById('edu-tl-pager');
      pager.innerHTML = totalPages > 1 ? `
        <button id="edu-tl-prev" ${tlPage === 0 ? 'disabled' : ''}>◀ 上一頁</button>
        <span>第 ${tlPage + 1} / ${totalPages} 頁</span>
        <button id="edu-tl-next" ${tlPage >= totalPages - 1 ? 'disabled' : ''}>下一頁 ▶</button>
      ` : '';
      if (totalPages > 1) {
        document.getElementById('edu-tl-prev').addEventListener('click', () => { tlPage--; draw(); });
        document.getElementById('edu-tl-next').addEventListener('click', () => { tlPage++; draw(); });
      }
    };

    document.getElementById('edu-tl-search').addEventListener('input', () => { tlPage = 0; draw(); });
    document.getElementById('edu-tl-region').addEventListener('change', () => { tlPage = 0; draw(); });
    document.getElementById('edu-tl-era').addEventListener('change', () => { tlPage = 0; draw(); });
    draw();
  }

  function getSchoolsBank() {
    if (window.KOP_SCHOOLS_BANK && Array.isArray(window.KOP_SCHOOLS_BANK.schools)) {
      return window.KOP_SCHOOLS_BANK;
    }
    return {
      regions: [{ id: 'all', label: '🌐 全部地區' }],
      eras: [{ id: 'all', label: '⏳ 全部時代' }],
      relationMeta: {
        inherit: { label: '繼承傳承', badge: '→ 繼承', color: '#38bdf8' },
        rebel: { label: '反叛對立', badge: '⚡ 反叛', color: '#fb7185' },
        fusion: { label: '跨界融合', badge: '✦ 跨文化融合', color: '#f59e0b' }
      },
      schools: MOVEMENTS.map(m => ({
        id: m.id, zh: m.zh, en: m.en, region: 'all', era: 'all',
        yearStart: 0, yearEnd: 2025, eraLabel: m.era, lat: 35, lon: 105,
        placeZh: '', coreThesisZh: m.descZh, techniquesZh: '',
        historyContextZh: m.descEn, sampleLineZh: '', keywords: m.keywords || [], relations: []
      })),
      byId: {}
    };
  }

  const CURATED_TOURS = [
    {
      id: 'zen_imagism',
      title: '🌸 東方空靈→現代意象',
      subtitle: '盛唐山水禪意如何跨越千年，經日本俳句啟發英美意象派與當代生態詩學',
      ids: ['tianyuan_tao', 'high_tang_pastoral', 'japan_basho_haikai', 'imagism', 'ecopoetry_contemporary']
    },
    {
      id: 'paris_to_hk',
      title: '🌃 巴黎象徵→華語都市',
      subtitle: '從波德萊爾的巴黎街頭到艾略特荒原，再傳入上海、台灣與香港都市書寫',
      ids: ['french_symbolism', 'high_modernism', 'china_modernist_30s', 'taiwan_modern_schools', 'hong_kong_urban_poetry']
    },
    {
      id: 'fenggu_cantopop',
      title: '⚔️ 風骨豪氣→粵語江湖',
      subtitle: '由詩經、建安風骨與盛唐邊塞奔流至蘇辛豪放詞，最終匯入香港黃金時代粵語詞壇',
      ids: ['shijing_realism', 'jianan_fenggu', 'high_tang_frontier', 'song_haofang', 'hk_cantopop_golden']
    },
    {
      id: 'western_canon',
      title: '🏛️ 古典神話→十四行詩→現代荒原',
      subtitle: '西方詩歌三千年主軸：希臘史詩、吟遊騎士、文藝復興、玄學派直至高現代主義',
      ids: ['ancient_greek_epic_lyric', 'provencal_troubadours', 'dolce_stil_novo', 'renaissance_sonnet', 'metaphysical_poets', 'high_modernism']
    },
    {
      id: 'surreal_global',
      title: '🌀 潛意識革命→全球先鋒',
      subtitle: '法國超現實主義如何像星火一樣點燃西班牙、拉美魔幻大陸、台灣創世紀與非洲黑人精神',
      ids: ['french_symbolism', 'surrealism', 'spanish_gen27', 'latin_american_avantgarde', 'negritude_africa']
    },
    {
      id: 'rebel_pendulum',
      title: '🔥 反叛復古的永恆擺盪',
      subtitle: '中國詩史「復古 vs 性靈」的張力：明七子、公安派、袁枚性靈派一路解放至五四白話新詩',
      ids: ['ming_qizi', 'ming_gongan', 'qing_xingling', 'late_qing_revolution', 'may_fourth_new_poetry']
    }
  ];

  const ERA_COLORS = {
    ancient: '#fbbf24',
    medieval: '#34d399',
    early_modern: '#60a5fa',
    romantic_19c: '#f472b6',
    modern_early20c: '#a78bfa',
    postwar_contemporary: '#2dd4bf'
  };

  function formatYearShort(y) {
    if (typeof y !== 'number' || Number.isNaN(y)) return '';
    if (y < 0) return `前${Math.abs(y)}年`;
    if (y >= 2024) return '當代';
    return `${y}年`;
  }

  function renderGlossary(container) {
    const bank = getSchoolsBank();
    const schools = bank.schools || [];
    const byId = {};
    schools.forEach(s => { byId[s.id] = s; });

    // Precompute incoming edges and degree for every school
    const incomingMap = {};
    schools.forEach(s => { incomingMap[s.id] = []; });
    schools.forEach(s => {
      (s.relations || []).forEach(r => {
        if (byId[r.target]) {
          incomingMap[r.target].push({ source: s.id, type: r.type, noteZh: r.noteZh });
        }
      });
    });

    // Precompute roster matching cache for fast rendering
    const roster = getRoster();
    const poetHay = roster.map(p => ({
      poet: p,
      hay: ((p.nameZh || '') + ' ' + (p.name || '') + ' ' + factionText(p) + ' ' + (p.bioZh || '') + ' ' + (p.knowledgeZh || '')).toLowerCase()
    }));
    const matchCache = {};
    const getMatchedPoets = (school, limit = 10) => {
      if (!matchCache[school.id]) {
        const kws = (school.keywords || []).map(k => String(k).toLowerCase()).filter(Boolean);
        matchCache[school.id] = poetHay
          .filter(x => kws.some(k => x.hay.includes(k)))
          .map(x => x.poet);
      }
      return limit > 0 ? matchCache[school.id].slice(0, limit) : matchCache[school.id];
    };

    const regionLabelMap = {};
    (bank.regions || []).forEach(r => { regionLabelMap[r.id] = r.label; });
    const eraLabelMap = {};
    (bank.eras || []).forEach(e => { eraLabelMap[e.id] = e.label; });
    const relMeta = bank.relationMeta || {
      inherit: { label: '繼承傳承', badge: '→ 繼承', color: '#38bdf8' },
      rebel: { label: '反叛對立', badge: '⚡ 反叛', color: '#fb7185' },
      fusion: { label: '跨界融合', badge: '✦ 跨文化融合', color: '#f59e0b' }
    };

    const totalRelations = schools.reduce((acc, s) => acc + (s.relations ? s.relations.length : 0), 0);

    container.innerHTML = `
      <div class="edu-sch-header">
        <div class="edu-sch-modes" role="tablist">
          <button class="edu-sch-mode-btn ${glossaryState.mode === 'cards' ? 'active' : ''}" data-mode="cards">📚 流派詞典</button>
          <button class="edu-sch-mode-btn ${glossaryState.mode === 'graph' ? 'active' : ''}" data-mode="graph">🕸️ 互動影響力星圖</button>
          <button class="edu-sch-mode-btn ${glossaryState.mode === 'map' ? 'active' : ''}" data-mode="map">🗺️ 世界與東亞地圖</button>
          <button class="edu-sch-mode-btn ${glossaryState.mode === 'timeline' ? 'active' : ''}" data-mode="timeline">⏳ 跨文明時代對照</button>
        </div>
        <div class="edu-sch-stats">收錄 <b>${schools.length}</b> 大詩學流派 · <b>${totalRelations}</b> 條跨時代影響脈絡</div>
      </div>

      <div class="edu-toolbar edu-sch-toolbar">
        <input id="edu-sch-search" class="edu-input" placeholder="搜尋流派、詩人、關鍵詞或地點（如：象徵、俳句、香港、李商隱）..." value="${esc(glossaryState.query)}" />
        <select id="edu-sch-region" class="edu-select" title="按地區篩選">
          ${(bank.regions || []).map(r => `<option value="${esc(r.id)}" ${glossaryState.region === r.id ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}
        </select>
        <select id="edu-sch-era" class="edu-select" title="按時代篩選">
          ${(bank.eras || []).map(e => `<option value="${esc(e.id)}" ${glossaryState.era === e.id ? 'selected' : ''}>${esc(e.label)}</option>`).join('')}
        </select>
        <select id="edu-sch-rel" class="edu-select" title="按影響關係篩選">
          <option value="all" ${glossaryState.relFilter === 'all' ? 'selected' : ''}>🔗 全部影響關係</option>
          <option value="fusion" ${glossaryState.relFilter === 'fusion' ? 'selected' : ''}>✦ 含跨文化融合</option>
          <option value="rebel" ${glossaryState.relFilter === 'rebel' ? 'selected' : ''}>⚡ 含反叛革新</option>
          <option value="inherit" ${glossaryState.relFilter === 'inherit' ? 'selected' : ''}>→ 含師承延續</option>
        </select>
        <select id="edu-sch-sort" class="edu-select" title="排序方式">
          <option value="chrono_asc" ${glossaryState.sort === 'chrono_asc' ? 'selected' : ''}>⏱️ 年代：由古至今</option>
          <option value="chrono_desc" ${glossaryState.sort === 'chrono_desc' ? 'selected' : ''}>⏱️ 年代：由今溯古</option>
          <option value="influence" ${glossaryState.sort === 'influence' ? 'selected' : ''}>🌟 影響力脈絡數</option>
          <option value="region" ${glossaryState.sort === 'region' ? 'selected' : ''}>🌍 按地區歸類</option>
        </select>
        <span id="edu-sch-count" class="edu-count"></span>
      </div>

      <div id="edu-sch-stage"></div>
    `;

    const getFiltered = () => {
      const q = (glossaryState.query || '').trim().toLowerCase();
      let list = schools.filter(s => {
        if (glossaryState.region !== 'all' && s.region !== glossaryState.region) return false;
        if (glossaryState.era !== 'all' && s.era !== glossaryState.era) return false;
        if (glossaryState.relFilter !== 'all') {
          const outMatch = (s.relations || []).some(r => r.type === glossaryState.relFilter);
          const inMatch = (incomingMap[s.id] || []).some(r => r.type === glossaryState.relFilter);
          if (!outMatch && !inMatch) return false;
        }
        if (!q) return true;
        const hay = [
          s.zh, s.en, s.placeZh, s.eraLabel, s.coreThesisZh,
          s.techniquesZh, s.historyContextZh, s.sampleLineZh,
          (s.keywords || []).join(' ')
        ].join(' ').toLowerCase();
        return hay.includes(q);
      });

      const regionOrder = {};
      (bank.regions || []).forEach((r, i) => { regionOrder[r.id] = i; });
      if (glossaryState.sort === 'chrono_asc') {
        list.sort((a, b) => (a.yearStart || 0) - (b.yearStart || 0));
      } else if (glossaryState.sort === 'chrono_desc') {
        list.sort((a, b) => (b.yearStart || 0) - (a.yearStart || 0));
      } else if (glossaryState.sort === 'influence') {
        list.sort((a, b) => {
          const degA = (a.relations ? a.relations.length : 0) + (incomingMap[a.id] ? incomingMap[a.id].length : 0);
          const degB = (b.relations ? b.relations.length : 0) + (incomingMap[b.id] ? incomingMap[b.id].length : 0);
          return degB - degA;
        });
      } else if (glossaryState.sort === 'region') {
        list.sort((a, b) => (regionOrder[a.region] || 99) - (regionOrder[b.region] || 99) || (a.yearStart || 0) - (b.yearStart || 0));
      }
      return list;
    };

    const jumpToGraph = (schoolId, tourId = '') => {
      glossaryState.mode = 'graph';
      glossaryState.focusId = schoolId;
      glossaryState.tourId = tourId;
      renderGlossary(container);
    };

    const bindPoetAndSchoolLinks = (rootEl) => {
      rootEl.querySelectorAll('[data-poet-id]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          openPoetDetail(el.dataset.poetId);
        });
      });
      rootEl.querySelectorAll('[data-jump-school]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          jumpToGraph(el.dataset.jumpSchool, '');
        });
      });
    };

    const renderRelationChip = (targetId, type, noteZh, directionLabel) => {
      const target = byId[targetId];
      if (!target) return '';
      const meta = relMeta[type] || relMeta.inherit;
      return `
        <button class="edu-rel-chip" data-jump-school="${esc(targetId)}" title="${esc(noteZh || '')}" style="border-color:${meta.color}66;background:${meta.color}18">
          <span class="edu-rel-badge" style="color:${meta.color}">${esc(directionLabel)} ${esc(meta.badge)}</span>
          <span class="edu-rel-name">${esc(target.zh)}</span>
        </button>
      `;
    };

    // ── Mode 1: Cards Encyclopedia ──
    const renderCardsMode = (stage, list) => {
      const PER_PAGE = 15;
      const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
      if (glossaryState.page >= totalPages) glossaryState.page = 0;
      const slice = list.slice(glossaryState.page * PER_PAGE, (glossaryState.page + 1) * PER_PAGE);

      stage.innerHTML = `
        <div class="edu-sch-grid">
          ${slice.map(s => {
            const matched = getMatchedPoets(s, 9);
            const totalMatched = getMatchedPoets(s, 0).length;
            const inc = incomingMap[s.id] || [];
            const out = s.relations || [];
            const eraCol = ERA_COLORS[s.era] || '#ffd86b';
            return `
              <div class="edu-card edu-sch-card">
                <div class="edu-sch-card-head">
                  <div>
                    <h4>${esc(s.zh)}</h4>
                    <div class="edu-sch-en">${esc(s.en)}</div>
                  </div>
                  <button class="edu-sch-graph-btn" data-jump-school="${esc(s.id)}" title="在互動星圖檢視此流派的上下游影響">🕸️ 星圖</button>
                </div>
                <div class="edu-meta">
                  <span class="edu-era-dot" style="background:${eraCol}"></span>
                  ${esc(s.eraLabel || '')} · 📍 ${esc(s.placeZh || '')}
                </div>
                <p class="edu-sch-thesis">${esc(s.coreThesisZh || '')}</p>
                ${s.techniquesZh ? `<div class="edu-sch-row"><b>技法特徵：</b>${esc(s.techniquesZh)}</div>` : ''}
                ${s.historyContextZh ? `<div class="edu-sch-row"><b>時代背景：</b>${esc(s.historyContextZh)}</div>` : ''}
                ${s.sampleLineZh ? `<div class="edu-verse edu-sch-verse">${esc(s.sampleLineZh)}</div>` : ''}
                ${(inc.length || out.length) ? `
                  <div class="edu-sch-rels">
                    ${inc.slice(0, 3).map(r => renderRelationChip(r.source, r.type, r.noteZh, '承自')).join('')}
                    ${out.slice(0, 4).map(r => renderRelationChip(r.target, r.type, r.noteZh, '啟發')).join('')}
                  </div>
                ` : ''}
                <div class="edu-sch-poets">
                  ${matched.length
                    ? matched.map(p => `<span class="edu-pill" data-poet-id="${esc(p.id)}">${esc(p.nameZh || p.name)}</span>`).join('') +
                      (totalMatched > matched.length ? `<span class="edu-sch-more">+${totalMatched - matched.length}位</span>` : '')
                    : '<span class="edu-sch-more">代表詞條收錄中</span>'}
                </div>
              </div>
            `;
          }).join('') || '<div class="edu-card">沒有符合篩選條件的文學流派，請嘗試放寬地區或時代條件。</div>'}
        </div>
        ${totalPages > 1 ? `
          <div class="edu-pager">
            <button id="edu-sch-prev" ${glossaryState.page === 0 ? 'disabled' : ''}>◀ 上一頁</button>
            <span>第 ${glossaryState.page + 1} / ${totalPages} 頁</span>
            <button id="edu-sch-next" ${glossaryState.page >= totalPages - 1 ? 'disabled' : ''}>下一頁 ▶</button>
          </div>
        ` : ''}
      `;

      bindPoetAndSchoolLinks(stage);
      if (totalPages > 1) {
        document.getElementById('edu-sch-prev').addEventListener('click', () => { glossaryState.page--; draw(); });
        document.getElementById('edu-sch-next').addEventListener('click', () => { glossaryState.page++; draw(); });
      }
    };

    // ── Mode 2: Interactive Influence Constellation Graph ──
    const renderGraphMode = (stage, list) => {
      if (!byId[glossaryState.focusId]) {
        glossaryState.focusId = (list[0] && list[0].id) || (schools[0] && schools[0].id);
      }
      const activeTour = CURATED_TOURS.find(t => t.id === glossaryState.tourId) || null;
      const focus = byId[glossaryState.focusId];
      const inc = incomingMap[focus.id] || [];
      const out = focus.relations || [];

      const W = 900, H = 370;
      let svgNodes = [];
      let svgEdges = [];

      if (activeTour) {
        const ids = activeTour.ids.filter(id => byId[id]);
        const stepX = ids.length > 1 ? (W - 180) / (ids.length - 1) : 0;
        ids.forEach((id, idx) => {
          const s = byId[id];
          const x = 90 + idx * stepX;
          const y = H / 2 + (idx % 2 === 0 ? -34 : 34);
          svgNodes.push({ s, x, y, role: id === focus.id ? 'center' : 'tour', idx });
        });
        for (let i = 0; i < ids.length - 1; i++) {
          const a = ids[i], b = ids[i + 1];
          const direct = (byId[a].relations || []).find(r => r.target === b);
          const rev = (byId[b].relations || []).find(r => r.target === a);
          const type = (direct && direct.type) || (rev && rev.type) || 'fusion';
          const noteZh = (direct && direct.noteZh) || (rev && rev.noteZh) || '跨時代的詩學回響與精神對話。';
          svgEdges.push({ from: svgNodes[i], to: svgNodes[i + 1], type, noteZh });
        }
      } else {
        const centerNode = { s: focus, x: W / 2, y: H / 2, role: 'center' };
        svgNodes.push(centerNode);
        inc.forEach((r, idx) => {
          const s = byId[r.source];
          if (!s) return;
          const y = inc.length === 1 ? H / 2 : 58 + (idx * (H - 116)) / Math.max(1, inc.length - 1);
          const node = { s, x: 150, y, role: 'in' };
          svgNodes.push(node);
          svgEdges.push({ from: node, to: centerNode, type: r.type, noteZh: r.noteZh });
        });
        out.forEach((r, idx) => {
          const s = byId[r.target];
          if (!s) return;
          const y = out.length === 1 ? H / 2 : 58 + (idx * (H - 116)) / Math.max(1, out.length - 1);
          const node = { s, x: W - 150, y, role: 'out' };
          svgNodes.push(node);
          svgEdges.push({ from: centerNode, to: node, type: r.type, noteZh: r.noteZh });
        });
      }

      const shortName = (zh) => (zh || '').replace(/（.*?）/g, '').slice(0, 11);

      const svgHtml = `
        <svg class="edu-graph-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arr-inherit" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
            </marker>
            <marker id="arr-rebel" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185" />
            </marker>
            <marker id="arr-fusion" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>
          <rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="rgba(7,12,24,0.85)" stroke="rgba(255,215,100,0.2)" />
          ${!activeTour ? `
            <text x="150" y="24" text-anchor="middle" fill="#8fa3c8" font-size="11.5" font-weight="700">上游啟發來源（受誰影響）</text>
            <text x="${W / 2}" y="24" text-anchor="middle" fill="#ffd86b" font-size="12" font-weight="800">★ 當前聚焦流派</text>
            <text x="${W - 150}" y="24" text-anchor="middle" fill="#8fa3c8" font-size="11.5" font-weight="700">下游影響後世（啟發或反叛）</text>
          ` : `
            <text x="${W / 2}" y="26" text-anchor="middle" fill="#ffd86b" font-size="13" font-weight="800">${esc(activeTour.title)} — 點擊任意節點切換聚焦解碼</text>
          `}
          ${svgEdges.map(e => {
            const meta = relMeta[e.type] || relMeta.inherit;
            const dx = (e.to.x - e.from.x) * 0.45;
            const x1 = e.from.x + (e.from.role === 'center' ? 78 : 66);
            const x2 = e.to.x - (e.to.role === 'center' ? 84 : 72);
            const y1 = e.from.y, y2 = e.to.y;
            const dash = e.type === 'fusion' ? '6,4' : (e.type === 'rebel' ? '3,3' : '');
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 8;
            return `
              <path d="M ${x1} ${y1} C ${x1 + dx * 0.55} ${y1}, ${x2 - dx * 0.55} ${y2}, ${x2} ${y2}"
                fill="none" stroke="${meta.color}" stroke-width="2.4" ${dash ? `stroke-dasharray="${dash}"` : ''}
                marker-end="url(#arr-${e.type in relMeta ? e.type : 'inherit'})" opacity="0.9" />
              <text x="${mx}" y="${my}" text-anchor="middle" fill="${meta.color}" font-size="10.5" font-weight="700">${esc(meta.badge)}</text>
            `;
          }).join('')}
          ${svgNodes.map(n => {
            const isCenter = n.role === 'center';
            const rw = isCenter ? 156 : 132;
            const rh = isCenter ? 54 : 44;
            const eraCol = ERA_COLORS[n.s.era] || '#ffd86b';
            return `
              <g class="edu-graph-node ${isCenter ? 'is-center' : ''}" data-node-id="${esc(n.s.id)}" style="cursor:pointer">
                <rect x="${n.x - rw / 2}" y="${n.y - rh / 2}" width="${rw}" height="${rh}" rx="10"
                  fill="${isCenter ? 'rgba(255,215,100,0.22)' : 'rgba(22,33,56,0.94)'}"
                  stroke="${isCenter ? '#ffd86b' : eraCol}" stroke-width="${isCenter ? 2.4 : 1.5}" />
                <text x="${n.x}" y="${n.y - 3}" text-anchor="middle" fill="${isCenter ? '#fff4cc' : '#eef3ff'}" font-size="${isCenter ? 12.5 : 11.5}" font-weight="700">${esc(shortName(n.s.zh))}</text>
                <text x="${n.x}" y="${n.y + 14}" text-anchor="middle" fill="#a8b8d8" font-size="10">${esc(formatYearShort(n.s.yearStart))} · ${esc((n.s.placeZh || '').split('／')[0].slice(0, 8))}</text>
              </g>
            `;
          }).join('')}
        </svg>
      `;

      const matched = getMatchedPoets(focus, 12);

      stage.innerHTML = `
        <div class="edu-tour-bar">
          <span class="edu-tour-label">✨ 經典跨時空脈絡導覽：</span>
          <button class="edu-tour-btn ${!activeTour ? 'active' : ''}" data-tour-id="">🎯 單流派自由探索</button>
          ${CURATED_TOURS.map(t => `
            <button class="edu-tour-btn ${glossaryState.tourId === t.id ? 'active' : ''}" data-tour-id="${esc(t.id)}">${esc(t.title)}</button>
          `).join('')}
        </div>

        <div class="edu-graph-controls">
          <label for="edu-graph-picker" style="font-size:12.5px;color:#cfd7ea">聚焦流派：</label>
          <select id="edu-graph-picker" class="edu-select" style="min-width:260px">
            ${(list.length ? list : schools).map(s => `<option value="${esc(s.id)}" ${s.id === focus.id ? 'selected' : ''}>${esc(s.zh)}（${esc(formatYearShort(s.yearStart))}）</option>`).join('')}
          </select>
          <div class="edu-graph-legend">
            <span><i style="background:#38bdf8"></i>→ 繼承傳承</span>
            <span><i style="background:#fb7185"></i>⚡ 反叛革新</span>
            <span><i style="background:#f59e0b"></i>✦ 跨文化融合</span>
          </div>
        </div>

        ${activeTour ? `<div class="edu-tour-banner">${esc(activeTour.subtitle)}</div>` : ''}

        <div class="edu-graph-wrap">${svgHtml}</div>

        <div class="edu-decoder-card">
          <div class="edu-decoder-head">
            <div>
              <h4>${esc(focus.zh)} <small style="color:#a8b3cf;font-weight:400">${esc(focus.en)}</small></h4>
              <div class="edu-meta">⏳ ${esc(focus.eraLabel || '')} · 📍 ${esc(focus.placeZh || '')} · ${esc(regionLabelMap[focus.region] || '')}</div>
            </div>
          </div>
          <p style="margin:6px 0 8px;color:#f4ebd9">${esc(focus.coreThesisZh || '')}</p>
          ${focus.sampleLineZh ? `<div class="edu-verse">${esc(focus.sampleLineZh)}</div>` : ''}

          <div class="edu-decoder-cols">
            <div class="edu-decoder-col">
              <div class="edu-detail-label">⬅️ 思想源流：受哪些流派啟發或反叛 (${inc.length})</div>
              ${inc.length ? inc.map(r => {
                const srcS = byId[r.source];
                const meta = relMeta[r.type] || relMeta.inherit;
                return `
                  <div class="edu-decoder-item" data-jump-school="${esc(r.source)}">
                    <div class="edu-decoder-item-top">
                      <strong style="color:#ffd86b">${esc(srcS ? srcS.zh : r.source)}</strong>
                      <span class="edu-rel-tag" style="color:${meta.color};border-color:${meta.color}55">${esc(meta.badge)}</span>
                    </div>
                    <p>${esc(r.noteZh)}</p>
                  </div>
                `;
              }).join('') : '<div class="edu-sch-more">此流派為早期源頭傳統之一，主要開啟後世脈絡。</div>'}
            </div>

            <div class="edu-decoder-col">
              <div class="edu-detail-label">➡️ 後世迴響：深刻影響了哪些流派 (${out.length})</div>
              ${out.length ? out.map(r => {
                const dstS = byId[r.target];
                const meta = relMeta[r.type] || relMeta.inherit;
                return `
                  <div class="edu-decoder-item" data-jump-school="${esc(r.target)}">
                    <div class="edu-decoder-item-top">
                      <strong style="color:#ffd86b">${esc(dstS ? dstS.zh : r.target)}</strong>
                      <span class="edu-rel-tag" style="color:${meta.color};border-color:${meta.color}55">${esc(meta.badge)}</span>
                    </div>
                    <p>${esc(r.noteZh)}</p>
                  </div>
                `;
              }).join('') : '<div class="edu-sch-more">此流派屬當代仍在演進中的活躍詩潮。</div>'}
            </div>
          </div>

          <div style="margin-top:10px">
            <div class="edu-detail-label">代表詩人（點擊進入生平與詩句詳情）</div>
            <div>${matched.map(p => `<span class="edu-pill" data-poet-id="${esc(p.id)}">${esc(p.nameZh || p.name)}</span>`).join('') || '<span class="edu-sch-more">詞條收錄中</span>'}</div>
          </div>
        </div>
      `;

      stage.querySelectorAll('.edu-tour-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const tid = btn.dataset.tourId;
          glossaryState.tourId = tid;
          if (tid) {
            const t = CURATED_TOURS.find(x => x.id === tid);
            if (t && t.ids.length) glossaryState.focusId = t.ids[Math.floor(t.ids.length / 2)];
          }
          renderGraphMode(stage, list);
        });
      });

      const picker = document.getElementById('edu-graph-picker');
      if (picker) {
        picker.addEventListener('change', () => {
          glossaryState.focusId = picker.value;
          glossaryState.tourId = '';
          renderGraphMode(stage, list);
        });
      }

      stage.querySelectorAll('.edu-graph-node').forEach(g => {
        g.addEventListener('click', () => {
          glossaryState.focusId = g.dataset.nodeId;
          renderGraphMode(stage, list);
        });
      });

      bindPoetAndSchoolLinks(stage);
    };

    // ── Mode 3: Interactive World & East Asia Map ──
    const renderMapMode = (stage, list) => {
      const W = 900, H = 430;
      const isEA = glossaryState.mapZoom === 'eastasia';
      // Equirectangular projection (Global vs East Asia focus box)
      const proj = (lat, lon) => {
        if (isEA) {
          // lon: 95..148, lat: 16..46
          const x = ((lon - 95) / (148 - 95)) * (W - 60) + 30;
          const y = ((46 - lat) / (46 - 16)) * (H - 60) + 30;
          return [x, y];
        }
        const x = ((lon + 170) / 350) * (W - 40) + 20;
        const y = ((75 - lat) / 130) * (H - 40) + 20;
        return [x, y];
      };

      const visibleSchools = list.filter(s => {
        if (typeof s.lat !== 'number' || typeof s.lon !== 'number') return false;
        if (isEA) return s.lon >= 95 && s.lon <= 148 && s.lat >= 16 && s.lat <= 46;
        return true;
      });

      if (!byId[glossaryState.mapSelectedId] || !visibleSchools.some(s => s.id === glossaryState.mapSelectedId)) {
        glossaryState.mapSelectedId = (visibleSchools[0] && visibleSchools[0].id) || (list[0] && list[0].id) || schools[0].id;
      }
      const sel = byId[glossaryState.mapSelectedId];

      // Simplified continent polygons (lon, lat) for crisp dark-gold cartography
      const continents = [
        // Eurasia
        [[-10,36],[-9,44],[2,51],[10,55],[20,60],[30,70],[70,72],[135,66],[142,50],[130,42],[122,31],[114,22],[105,10],[98,16],[88,22],[77,8],[68,24],[56,26],[44,13],[35,31],[26,38],[14,40],[4,43],[-5,36]],
        // UK & Ireland
        [[-6,50],[2,51],[0,58],[-6,57]],
        // Japan
        [[130,31],[136,34],[141,38],[145,44],[141,45],[138,37],[131,34]],
        // Taiwan
        [[120.2,22],[121.9,25.2],[121.4,22.1]],
        // Africa
        [[-17,15],[-6,35],[10,37],[32,31],[43,12],[51,11],[40,-10],[33,-26],[18,-34],[12,-15],[9,4],[-8,5],[-17,15]],
        // North America
        [[-165,65],[-140,70],[-95,68],[-60,46],[-75,35],[-81,25],[-97,26],[-105,19],[-117,32],[-125,49],[-150,60]],
        // South America
        [[-78,9],[-60,8],[-35,-6],[-40,-22],[-58,-38],[-70,-54],[-75,-40],[-81,-5],[-78,9]],
        // Australia & NZ
        [[114,-22],[130,-12],[142,-11],[153,-28],[147,-38],[135,-34],[115,-34]],
        [[167,-46],[178,-37],[174,-35],[166,-45]]
      ];

      const polyPath = (pts) => pts.map((pt, i) => {
        const [x, y] = proj(pt[1], pt[0]);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ') + ' Z';

      // Cross-cultural fusion arcs
      const visibleIds = new Set(visibleSchools.map(s => s.id));
      const arcs = [];
      if (glossaryState.mapShowArcs) {
        visibleSchools.forEach(s => {
          (s.relations || []).forEach(r => {
            if (r.type === 'fusion' && visibleIds.has(r.target)) {
              const t = byId[r.target];
              const [x1, y1] = proj(s.lat, s.lon);
              const [x2, y2] = proj(t.lat, t.lon);
              const mx = (x1 + x2) / 2;
              const my = Math.min(y1, y2) - Math.min(85, Math.hypot(x2 - x1, y2 - y1) * 0.22);
              arcs.push({ x1, y1, x2, y2, mx, my, active: s.id === sel.id || t.id === sel.id });
            }
          });
        });
      }

      // Jitter overlapping pins gently using deterministic spiral offset
      const placed = [];
      const pins = visibleSchools.map(s => {
        let [x, y] = proj(s.lat, s.lon);
        let tries = 0;
        while (tries < 14 && placed.some(p => Math.hypot(p.x - x, p.y - y) < 12)) {
          tries++;
          const ang = tries * 1.15;
          const rad = 6 + tries * 1.6;
          x += Math.cos(ang) * rad * 0.55;
          y += Math.sin(ang) * rad * 0.55;
        }
        placed.push({ x, y });
        return { s, x, y };
      });

      const matched = sel ? getMatchedPoets(sel, 10) : [];
      const selInc = sel ? (incomingMap[sel.id] || []) : [];
      const selOut = sel ? (sel.relations || []) : [];

      stage.innerHTML = `
        <div class="edu-map-controls">
          <div class="edu-map-toggle-group">
            <button class="edu-tour-btn ${!isEA ? 'active' : ''}" data-map-zoom="world">🌍 全球視野 (${list.length})</button>
            <button class="edu-tour-btn ${isEA ? 'active' : ''}" data-map-zoom="eastasia">⛩️ 東亞與華語聚焦</button>
          </div>
          <label class="edu-map-check">
            <input type="checkbox" id="edu-map-arcs" ${glossaryState.mapShowArcs ? 'checked' : ''} />
            ✦ 顯示跨文化融合弧線
          </label>
          <div class="edu-map-legend">
            ${Object.entries(ERA_COLORS).map(([k, col]) => {
              const shortEra = { ancient: '上古', medieval: '中古唐宋', early_modern: '明清文藝復興', romantic_19c: '19世紀', modern_early20c: '現代主義', postwar_contemporary: '戰後當代' }[k];
              return `<span><i style="background:${col}"></i>${shortEra}</span>`;
            }).join('')}
          </div>
        </div>

        <div class="edu-map-wrap">
          <svg class="edu-map-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
            <rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="#071020" stroke="rgba(255,215,100,0.22)" />
            ${[0.2, 0.4, 0.6, 0.8].map(f => `<line x1="0" y1="${H * f}" x2="${W}" y2="${H * f}" stroke="rgba(148,163,184,0.09)" stroke-dasharray="4,4" />`).join('')}
            ${[0.2, 0.4, 0.6, 0.8].map(f => `<line x1="${W * f}" y1="0" x2="${W * f}" y2="${H}" stroke="rgba(148,163,184,0.09)" stroke-dasharray="4,4" />`).join('')}
            ${continents.map(c => `<path d="${polyPath(c)}" fill="rgba(30,45,74,0.72)" stroke="rgba(255,215,100,0.24)" stroke-width="1" />`).join('')}
            ${arcs.map(a => `
              <path d="M ${a.x1.toFixed(1)} ${a.y1.toFixed(1)} Q ${a.mx.toFixed(1)} ${a.my.toFixed(1)} ${a.x2.toFixed(1)} ${a.y2.toFixed(1)}"
                fill="none" stroke="#f59e0b" stroke-width="${a.active ? 2.2 : 1.1}" stroke-dasharray="5,4" opacity="${a.active ? 0.95 : 0.35}" />
            `).join('')}
            ${pins.map(({ s, x, y }) => {
              const isSel = sel && s.id === sel.id;
              const col = ERA_COLORS[s.era] || '#ffd86b';
              return `
                <g class="edu-map-pin" data-map-id="${esc(s.id)}" style="cursor:pointer">
                  ${isSel ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="${col}" opacity="0.28" />` : ''}
                  <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isSel ? 7 : 5}" fill="${col}" stroke="#08101f" stroke-width="1.5" />
                  <title>${esc(s.zh)}（${esc(s.placeZh)} · ${esc(s.eraLabel)}）</title>
                  ${(isSel || isEA) ? `<text x="${(x + 8).toFixed(1)}" y="${(y + 3).toFixed(1)}" fill="${isSel ? '#fff4cc' : '#cbd5e1'}" font-size="${isSel ? 11.5 : 9.5}" font-weight="${isSel ? 700 : 500}">${esc(s.zh.replace(/（.*?）/g, '').slice(0, 8))}</text>` : ''}
                </g>
              `;
            }).join('')}
          </svg>
        </div>

        ${sel ? `
          <div class="edu-decoder-card" style="margin-top:10px">
            <div class="edu-sch-card-head">
              <div>
                <h4>📍 ${esc(sel.zh)} <small style="color:#a8b3cf;font-weight:400">${esc(sel.en)}</small></h4>
                <div class="edu-meta">⏳ ${esc(sel.eraLabel)} · 地點：${esc(sel.placeZh)}（${sel.lat.toFixed(1)}°, ${sel.lon.toFixed(1)}°）</div>
              </div>
              <button class="edu-sch-graph-btn" data-jump-school="${esc(sel.id)}">🕸️ 查看影響力星圖</button>
            </div>
            <p style="margin:6px 0;color:#f4ebd9">${esc(sel.coreThesisZh)}</p>
            ${sel.historyContextZh ? `<div class="edu-sch-row"><b>歷史座標：</b>${esc(sel.historyContextZh)}</div>` : ''}
            ${sel.sampleLineZh ? `<div class="edu-verse">${esc(sel.sampleLineZh)}</div>` : ''}
            ${(selInc.length || selOut.length) ? `
              <div class="edu-sch-rels">
                ${selInc.map(r => renderRelationChip(r.source, r.type, r.noteZh, '承自')).join('')}
                ${selOut.map(r => renderRelationChip(r.target, r.type, r.noteZh, '啟發')).join('')}
              </div>
            ` : ''}
            <div class="edu-sch-poets" style="margin-top:8px">
              ${matched.map(p => `<span class="edu-pill" data-poet-id="${esc(p.id)}">${esc(p.nameZh || p.name)}</span>`).join('')}
            </div>
          </div>
        ` : ''}
      `;

      stage.querySelectorAll('[data-map-zoom]').forEach(btn => {
        btn.addEventListener('click', () => {
          glossaryState.mapZoom = btn.dataset.mapZoom;
          renderMapMode(stage, list);
        });
      });
      const arcCb = document.getElementById('edu-map-arcs');
      if (arcCb) {
        arcCb.addEventListener('change', () => {
          glossaryState.mapShowArcs = arcCb.checked;
          renderMapMode(stage, list);
        });
      }
      stage.querySelectorAll('.edu-map-pin').forEach(pin => {
        pin.addEventListener('click', () => {
          glossaryState.mapSelectedId = pin.dataset.mapId;
          renderMapMode(stage, list);
        });
      });
      bindPoetAndSchoolLinks(stage);
    };

    // ── Mode 4: Cross-Civilization Parallel Era Timeline ──
    const renderEraTimelineMode = (stage, list) => {
      const eastRegions = new Set(['china_classic', 'sinophone_modern', 'east_asia', 'mideast_south_asia']);
      const eras = (bank.eras || []).filter(e => e.id !== 'all');

      stage.innerHTML = `
        <div class="edu-era-tl-wrap">
          ${eras.map(eraObj => {
            const inEra = list.filter(s => s.era === eraObj.id).sort((a, b) => (a.yearStart || 0) - (b.yearStart || 0));
            if (!inEra.length) return '';
            const east = inEra.filter(s => eastRegions.has(s.region));
            const west = inEra.filter(s => !eastRegions.has(s.region));
            const col = ERA_COLORS[eraObj.id] || '#ffd86b';
            const cardHtml = (s) => `
              <div class="edu-era-item" data-jump-school="${esc(s.id)}">
                <div class="edu-era-item-top">
                  <strong>${esc(s.zh)}</strong>
                  <span>${esc(formatYearShort(s.yearStart))}</span>
                </div>
                <div class="edu-era-item-sub">📍 ${esc(s.placeZh || '')}</div>
                <div class="edu-era-item-desc">${esc((s.coreThesisZh || '').slice(0, 62))}${(s.coreThesisZh || '').length > 62 ? '…' : ''}</div>
              </div>
            `;
            return `
              <div class="edu-era-band" style="border-left-color:${col}">
                <div class="edu-era-band-title" style="color:${col}">${esc(eraObj.label)} <small style="color:#94a3b8;font-weight:400">(${inEra.length} 個流派)</small></div>
                <div class="edu-era-cols">
                  <div>
                    <div class="edu-era-col-hd">🏯 華夏、東亞、波斯與南亞 (${east.length})</div>
                    ${east.map(cardHtml).join('') || '<div class="edu-sch-more">本時代篩選下無東方條目</div>'}
                  </div>
                  <div>
                    <div class="edu-era-col-hd">🏛️ 歐洲、美洲、非洲與大洋洲 (${west.length})</div>
                    ${west.map(cardHtml).join('') || '<div class="edu-sch-more">本時代篩選下無歐美非條目</div>'}
                  </div>
                </div>
              </div>
            `;
          }).join('') || '<div class="edu-card">沒有符合條件的時代流派。</div>'}
        </div>
      `;
      bindPoetAndSchoolLinks(stage);
    };

    const draw = () => {
      const list = getFiltered();
      const countEl = document.getElementById('edu-sch-count');
      if (countEl) countEl.textContent = `顯示 ${list.length} / ${schools.length} 個流派`;
      const stage = document.getElementById('edu-sch-stage');
      if (!stage) return;
      if (glossaryState.mode === 'cards') renderCardsMode(stage, list);
      else if (glossaryState.mode === 'graph') renderGraphMode(stage, list);
      else if (glossaryState.mode === 'map') renderMapMode(stage, list);
      else renderEraTimelineMode(stage, list);
    };

    container.querySelectorAll('.edu-sch-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        glossaryState.mode = btn.dataset.mode;
        container.querySelectorAll('.edu-sch-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
        draw();
      });
    });

    document.getElementById('edu-sch-search').addEventListener('input', (e) => {
      glossaryState.query = e.target.value;
      glossaryState.page = 0;
      draw();
    });
    document.getElementById('edu-sch-region').addEventListener('change', (e) => {
      glossaryState.region = e.target.value;
      glossaryState.page = 0;
      draw();
    });
    document.getElementById('edu-sch-era').addEventListener('change', (e) => {
      glossaryState.era = e.target.value;
      glossaryState.page = 0;
      draw();
    });
    document.getElementById('edu-sch-rel').addEventListener('change', (e) => {
      glossaryState.relFilter = e.target.value;
      glossaryState.page = 0;
      draw();
    });
    document.getElementById('edu-sch-sort').addEventListener('change', (e) => {
      glossaryState.sort = e.target.value;
      glossaryState.page = 0;
      draw();
    });

    draw();
  }

  function renderCloseReading(container) {
    const roster = getRoster().map(p => ({ poet: p, quote: getQuote(p) })).filter(x => x.quote);

    container.innerHTML = `
      <div class="edu-toolbar">
        <input id="edu-cr-search" class="edu-input" placeholder="搜尋詩人、詩句或篇名..." />
        <select id="edu-cr-region" class="edu-select">
          ${Object.entries(REGION_LABELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
        </select>
        <span id="edu-cr-count" class="edu-count"></span>
      </div>
      <div id="edu-cr-grid" class="edu-grid"></div>
      <div id="edu-cr-pager" class="edu-pager"></div>
    `;

    const PER_PAGE = 24;
    const draw = () => {
      const q = (document.getElementById('edu-cr-search').value || '').trim().toLowerCase();
      const reg = document.getElementById('edu-cr-region').value;
      const filtered = roster.filter(({ poet, quote }) => {
        if (reg !== 'all' && poet.region !== reg) return false;
        if (!q) return true;
        const hay = ((poet.nameZh || '') + ' ' + (poet.name || '') + ' ' + quote.zh + ' ' + quote.en + ' ' + quote.src).toLowerCase();
        return hay.includes(q);
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
      if (crPage >= totalPages) crPage = 0;
      const pageItems = filtered.slice(crPage * PER_PAGE, (crPage + 1) * PER_PAGE);
      document.getElementById('edu-cr-count').textContent = `收錄 ${filtered.length} 首代表詩句`;

      const grid = document.getElementById('edu-cr-grid');
      grid.innerHTML = pageItems.map(({ poet, quote }) => {
        const note = poet.knowledgeZh || poet.bioZh || '';
        return `
          <div class="edu-card clickable" data-poet-id="${esc(poet.id)}">
            <h4>${esc(poet.nameZh || poet.name)} <small style="color:#a8b3cf;font-weight:400">${esc(poet.years || '')}</small></h4>
            <div class="edu-meta">📖 ${esc(quote.src || '代表詩作')}</div>
            <div class="edu-verse">
              ${esc(quote.zh || quote.en)}
              ${quote.en && quote.en !== quote.zh ? `<span class="edu-verse-en">${esc(quote.en)}</span>` : ''}
            </div>
            <div style="font-size:12.5px;color:#cfd7ea">${esc(note.slice(0, 95))}${note.length > 95 ? '…' : ''}</div>
          </div>
        `;
      }).join('') || '<div class="edu-card">沒有符合條件的詩句。</div>';

      grid.querySelectorAll('[data-poet-id]').forEach(el => {
        el.addEventListener('click', () => openPoetDetail(el.dataset.poetId));
      });

      const pager = document.getElementById('edu-cr-pager');
      pager.innerHTML = totalPages > 1 ? `
        <button id="edu-cr-prev" ${crPage === 0 ? 'disabled' : ''}>◀ 上一頁</button>
        <span>第 ${crPage + 1} / ${totalPages} 頁</span>
        <button id="edu-cr-next" ${crPage >= totalPages - 1 ? 'disabled' : ''}>下一頁 ▶</button>
      ` : '';
      if (totalPages > 1) {
        document.getElementById('edu-cr-prev').addEventListener('click', () => { crPage--; draw(); });
        document.getElementById('edu-cr-next').addEventListener('click', () => { crPage++; draw(); });
      }
    };

    document.getElementById('edu-cr-search').addEventListener('input', () => { crPage = 0; draw(); });
    document.getElementById('edu-cr-region').addEventListener('change', () => { crPage = 0; draw(); });
    draw();
  }

  function redactBioForQuiz(text, poet) {
    if (!text) return '';
    let t = String(text);
    // Mask courtesy / art names like 字XX、號XX、本名XX、原名XX、筆名XX
    t = t.replace(/(字|號|自號|本名|原名|筆名|人稱|自稱)[「「『"']?[\u4e00-\u9fffA-Za-z·.\-]{1,10}[」」』"']?/g, '$1「***」');
    const names = [];
    if (poet.nameZh) {
      names.push(poet.nameZh);
      // Also mask main part before parentheses or middle dot
      const cleanZh = poet.nameZh.replace(/（.*?）|\(.*?\)/g, '').trim();
      if (cleanZh.length >= 2) names.push(cleanZh);
      cleanZh.split(/[·・]/).forEach(part => { if (part.trim().length >= 2) names.push(part.trim()); });
    }
    if (poet.name) {
      names.push(poet.name);
      poet.name.split(/\s+/).forEach(w => { if (w.length >= 4) names.push(w); });
    }
    if (poet.fullName) {
      poet.fullName.split(/\s+/).forEach(w => { if (w.length >= 3) names.push(w); });
    }
    const uniq = Array.from(new Set(names)).sort((a, b) => b.length - a.length);
    uniq.forEach(nm => {
      if (!nm || nm.length < 2) return;
      try {
        const re = new RegExp(nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        t = t.replace(re, '這位詩人');
      } catch (e) {}
    });
    return t;
  }

  function formatYearZh(y) {
    if (y === null || y === undefined || isNaN(y)) return '年代不詳';
    return y < 0 ? `公元前 ${Math.abs(y)} 年` : `${y} 年`;
  }

  function pickDistractors(pool, targetId, count, preferRegion) {
    const others = pool.filter(p => p.id !== targetId);
    const sameReg = preferRegion ? others.filter(p => resolveRegion(p) === preferRegion) : [];
    const primary = sameReg.length >= count ? sameReg : others;
    const picked = [];
    const used = new Set([targetId]);
    let guard = 0;
    while (picked.length < count && guard < 200) {
      guard++;
      const arr = picked.length < count && primary.length > picked.length ? primary : others;
      const cand = arr[Math.floor(Math.random() * arr.length)];
      if (cand && !used.has(cand.id)) {
        used.add(cand.id);
        picked.push(cand);
      }
    }
    return picked;
  }

  function scopedRoster() {
    let list = getRoster();
    if (quizScope === 'eastasia') {
      list = list.filter(p => resolveRegion(p) === 'eastasia');
    } else if (quizScope === 'world') {
      list = list.filter(p => resolveRegion(p) !== 'eastasia');
    }
    return list;
  }

  function buildBioQuestion(roster) {
    const pool = roster.filter(p => (p.bioZh && p.bioZh.length >= 24) || (p.knowledgeZh && p.knowledgeZh.length >= 20));
    if (pool.length < 4) return null;
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = pickDistractors(roster, target.id, 3, resolveRegion(target));
    const opts = [target, ...distractors].sort(() => Math.random() - 0.5);
    const rawClue = (target.bioZh && target.bioZh.length >= 24) ? target.bioZh : target.knowledgeZh;
    const masked = redactBioForQuiz(rawClue, target);
    const shortClue = masked.length > 135 ? masked.slice(0, 135) + '…' : masked;
    const fac = factionText(target);
    const qObj = getQuote(target);
    const hintParts = [];
    if (target.country) hintParts.push(`地區：${target.country}`);
    if (target.years) hintParts.push(`年代：${target.years}`);
    if (fac) hintParts.push(`流派／群體：${fac}`);
    if (qObj && qObj.src) hintParts.push(`代表作：${qObj.src}`);

    return {
      mode: 'bio',
      badge: '🕵️ 生平線索猜詩人（A–D）',
      eraTag: target.country ? `${target.flag || ''} ${target.country}${target.years ? ' · ' + target.years : ''}` : (target.years || '人物推理'),
      promptZh: shortClue,
      promptEn: 'Read the redacted biography clue and identify the poet from A–D.',
      hintZh: hintParts.join(' ｜ ') || '留意提示中的時代背景與代表作線索。',
      answerId: target.id,
      poetId: target.id,
      options: opts.map(o => ({
        id: o.id,
        labelZh: o.nameZh || o.name,
        sub: `${o.country || ''} ${o.years ? '(' + o.years + ')' : ''}`.trim()
      })),
      explainZh: target.bioZh || target.knowledgeZh || '',
      extraSource: qObj && qObj.src ? `代表作：${qObj.src}` : (fac ? `流派：${fac}` : '')
    };
  }

  function buildHistoryQuestion() {
    const bank = Array.isArray(window.KOP_HISTORY_QUIZ_BANK) ? window.KOP_HISTORY_QUIZ_BANK : [];
    let pool = bank.slice();
    if (quizScope === 'eastasia') pool = pool.filter(q => q.region === 'eastasia');
    else if (quizScope === 'world') pool = pool.filter(q => q.region !== 'eastasia');
    if (!pool.length) return null;

    let fresh = pool.filter(q => !quizUsedHistoryIds.includes(q.id));
    if (!fresh.length) {
      quizUsedHistoryIds = [];
      fresh = pool;
    }
    const item = fresh[Math.floor(Math.random() * fresh.length)];
    quizUsedHistoryIds.push(item.id);
    const shuffledOpts = item.options.slice().sort(() => Math.random() - 0.5);

    return {
      mode: 'history',
      badge: '🌍 中外歷史與時代扣連',
      eraTag: item.eraTag || '歷史專題',
      promptZh: item.promptZh,
      promptEn: item.promptEn || '',
      hintZh: item.hintZh || '結合該歷史事件的年代與文化流派思考。',
      answerId: item.answerId,
      poetId: item.poetId || item.answerId,
      options: shuffledOpts,
      explainZh: item.explainZh || '',
      extraSource: `歷史座標：${item.eraTag || ''}`
    };
  }

  function buildTimelineQuestion(roster) {
    const dated = roster
      .map(p => ({ poet: p, birth: parseBirthYear(p, getDetail(p.id)) }))
      .filter(x => x.birth !== null && !isNaN(x.birth) && x.birth > -1200 && x.birth < 2015);
    if (dated.length < 6) return null;

    const subType = Math.random() < 0.5 ? 'contemporary' : 'extreme';

    if (subType === 'contemporary') {
      // Pick an anchor poet and find 1 close contemporary (within 45 yrs) + 3 distant (>140 yrs apart)
      for (let attempt = 0; attempt < 25; attempt++) {
        const anchor = dated[Math.floor(Math.random() * dated.length)];
        const close = dated.filter(x => x.poet.id !== anchor.poet.id && Math.abs(x.birth - anchor.birth) <= 45);
        const far = dated.filter(x => x.poet.id !== anchor.poet.id && Math.abs(x.birth - anchor.birth) >= 150);
        if (close.length >= 1 && far.length >= 3) {
          const match = close[Math.floor(Math.random() * close.length)];
          const dist = [];
          const used = new Set([anchor.poet.id, match.poet.id]);
          let guard = 0;
          while (dist.length < 3 && guard < 100) {
            guard++;
            const c = far[Math.floor(Math.random() * far.length)];
            if (!used.has(c.poet.id)) {
              used.add(c.poet.id);
              dist.push(c);
            }
          }
          if (dist.length === 3) {
            const opts = [match, ...dist].sort(() => Math.random() - 0.5);
            return {
              mode: 'timeline',
              badge: '⏳ 跨時空同代人對決',
              eraTag: `座標年代：${formatYearZh(anchor.birth)}`,
              promptZh: `以下 A–D 四位詩人中，哪一位與「${anchor.poet.nameZh || anchor.poet.name}」（${anchor.poet.country || ''}，生於 ${formatYearZh(anchor.birth)}）生活年代最為接近（同時代人物）？`,
              promptEn: `Which poet lived in roughly the same historical era as ${anchor.poet.name}?`,
              hintZh: `${anchor.poet.nameZh || anchor.poet.name} 出生於 ${formatYearZh(anchor.birth)}，請選出出生年份與之最相近的一位。`,
              answerId: match.poet.id,
              poetId: match.poet.id,
              options: opts.map(x => ({
                id: x.poet.id,
                labelZh: x.poet.nameZh || x.poet.name,
                sub: `${x.poet.flag || ''} ${x.poet.country || ''}`.trim()
              })),
              timelineCompare: [anchor, ...opts].sort((a, b) => a.birth - b.birth).map(x => ({
                nameZh: x.poet.nameZh || x.poet.name,
                years: x.poet.years || formatYearZh(x.birth),
                isTarget: x.poet.id === match.poet.id || x.poet.id === anchor.poet.id
              })),
              explainZh: `${match.poet.nameZh || match.poet.name} 生於 ${formatYearZh(match.birth)}，與生於 ${formatYearZh(anchor.birth)} 的 ${anchor.poet.nameZh || anchor.poet.name} 僅相差 ${Math.abs(match.birth - anchor.birth)} 年，屬於跨地域的同時代詩人！`
            };
          }
        }
      }
    }

    // Fallback or 'extreme': Who was born earliest / latest?
    const askEarliest = Math.random() < 0.5;
    const picked = [];
    const used = new Set();
    let guard = 0;
    while (picked.length < 4 && guard < 150) {
      guard++;
      const cand = dated[Math.floor(Math.random() * dated.length)];
      if (!used.has(cand.poet.id) && picked.every(x => Math.abs(x.birth - cand.birth) >= 35)) {
        used.add(cand.poet.id);
        picked.push(cand);
      }
    }
    if (picked.length < 4) return null;
    const sorted = picked.slice().sort((a, b) => a.birth - b.birth);
    const target = askEarliest ? sorted[0] : sorted[sorted.length - 1];
    const opts = picked.slice().sort(() => Math.random() - 0.5);

    return {
      mode: 'timeline',
      badge: '⏳ 世界文學史年代排序',
      eraTag: askEarliest ? '溯源挑戰：誰最早？' : '現代挑戰：誰最晚？',
      promptZh: `以下 A–D 四位中外詩人中，哪一位的出生年代「${askEarliest ? '最早' : '最晚'}」？`,
      promptEn: `Which of these four poets was born ${askEarliest ? 'earliest' : 'most recently'}?`,
      hintZh: `正確答案來自「${target.poet.country || '未知地區'}」，流派為「${factionText(target.poet) || target.poet.style || '古典／現代'}」。`,
      answerId: target.poet.id,
      poetId: target.poet.id,
      options: opts.map(x => ({
        id: x.poet.id,
        labelZh: x.poet.nameZh || x.poet.name,
        sub: `${x.poet.flag || ''} ${x.poet.country || ''}`.trim()
      })),
      timelineCompare: sorted.map(x => ({
        nameZh: x.poet.nameZh || x.poet.name,
        years: x.poet.years || formatYearZh(x.birth),
        isTarget: x.poet.id === target.poet.id
      })),
      explainZh: `${target.poet.nameZh || target.poet.name} 出生於 ${formatYearZh(target.birth)}，是四位詩人中年代${askEarliest ? '最早' : '最晚'}的一位。`
    };
  }

  function buildQuoteQuestion(roster) {
    const pool = roster.map(p => ({ poet: p, quote: getQuote(p) })).filter(x => x.quote && (x.quote.zh || x.quote.en));
    if (pool.length < 4) return null;
    const targetObj = pool[Math.floor(Math.random() * pool.length)];
    const target = targetObj.poet;
    const distractors = pickDistractors(roster, target.id, 3, resolveRegion(target));
    const opts = [target, ...distractors].sort(() => Math.random() - 0.5);

    return {
      mode: 'quote',
      badge: '✒️ 經典名句猜詩人',
      eraTag: targetObj.quote.src ? `出處線索：${targetObj.quote.src}` : '代表名句',
      promptZh: targetObj.quote.zh || targetObj.quote.en,
      promptEn: targetObj.quote.en && targetObj.quote.en !== targetObj.quote.zh ? targetObj.quote.en : '',
      hintZh: `作者地區：${target.country || '世界詩壇'} ｜ 年代：${target.years || '未知'} ｜ 流派：${factionText(target) || target.style || ''}`,
      answerId: target.id,
      poetId: target.id,
      options: opts.map(o => ({
        id: o.id,
        labelZh: o.nameZh || o.name,
        sub: `${o.fullName || o.name || ''} ${o.years ? '(' + o.years + ')' : ''}`.trim()
      })),
      explainZh: (target.bioZh || '').slice(0, 160) + ((target.bioZh || '').length > 160 ? '…' : ''),
      extraSource: `出處：${targetObj.quote.src || '代表詩作'}`
    };
  }

  function buildLoreQuestion(roster) {
    // Submode A: Trivia / KnowledgeZh; Submode B: Signature Stage Geography
    const knowledgePool = roster.filter(p => p.knowledgeZh && p.knowledgeZh.length >= 22);
    const stagePool = roster.filter(p => p.stage && (p.stage.nameZh || p.stage.loreZh));
    const useStage = stagePool.length >= 4 && (Math.random() < 0.45 || knowledgePool.length < 4);

    if (useStage) {
      const target = stagePool[Math.floor(Math.random() * stagePool.length)];
      const distractors = pickDistractors(roster, target.id, 3, resolveRegion(target));
      const opts = [target, ...distractors].sort(() => Math.random() - 0.5);
      const stName = redactBioForQuiz(target.stage.nameZh || target.stage.name || '', target);
      const stLore = redactBioForQuiz(target.stage.loreZh || target.stage.lore || '', target);
      return {
        mode: 'lore',
        badge: '🗺️ 詩人地誌與專屬舞台',
        eraTag: target.geo && target.geo.placeZh ? `地理座標：${target.geo.placeZh}` : '靈感舞台',
        promptZh: `專屬舞台「${stName}」——${stLore}。請問這座充滿文學地誌色彩的舞台屬於哪位詩人？`,
        promptEn: 'Identify the poet associated with this signature literary stage.',
        hintZh: `詩人年代：${target.years || '未知'} ｜ 地區：${target.country || ''} ｜ 流派：${factionText(target) || ''}`,
        answerId: target.id,
        poetId: target.id,
        options: opts.map(o => ({
          id: o.id,
          labelZh: o.nameZh || o.name,
          sub: `${o.flag || ''} ${o.country || ''} ${o.years ? '(' + o.years + ')' : ''}`.trim()
        })),
        explainZh: target.bioZh || '',
        extraSource: `專屬舞台：${target.stage.nameZh || target.stage.name || ''}`
      };
    }

    if (knowledgePool.length < 4) return null;
    const target = knowledgePool[Math.floor(Math.random() * knowledgePool.length)];
    const distractors = pickDistractors(roster, target.id, 3, resolveRegion(target));
    const opts = [target, ...distractors].sort(() => Math.random() - 0.5);
    const maskedLore = redactBioForQuiz(target.knowledgeZh, target);

    return {
      mode: 'lore',
      badge: '🏛️ 文壇典故與冷知識推理',
      eraTag: factionText(target) || target.country || '文壇典故',
      promptZh: maskedLore,
      promptEn: 'Which poet is described in this literary anecdote?',
      hintZh: `地區：${target.country || ''} ｜ 年代：${target.years || ''} ｜ 稱號：${target.archetype || ''}`,
      answerId: target.id,
      poetId: target.id,
      options: opts.map(o => ({
        id: o.id,
        labelZh: o.nameZh || o.name,
        sub: `${o.flag || ''} ${o.country || ''} ${o.years ? '(' + o.years + ')' : ''}`.trim()
      })),
      explainZh: target.bioZh || target.knowledgeZh || '',
      extraSource: factionText(target) ? `所屬流派：${factionText(target)}` : ''
    };
  }

  function buildQuestion() {
    const roster = scopedRoster();
    if (roster.length < 4) return null;

    let modeToUse = quizMode;
    if (modeToUse === 'mixed') {
      const weights = ['bio', 'history', 'timeline', 'quote', 'lore', 'bio', 'history'];
      modeToUse = weights[Math.floor(Math.random() * weights.length)];
    }

    let q = null;
    if (modeToUse === 'bio') q = buildBioQuestion(roster);
    else if (modeToUse === 'history') q = buildHistoryQuestion();
    else if (modeToUse === 'timeline') q = buildTimelineQuestion(roster);
    else if (modeToUse === 'quote') q = buildQuoteQuestion(roster);
    else if (modeToUse === 'lore') q = buildLoreQuestion(roster);

    // Graceful fallback if a specific mode lacks enough items in current filter
    if (!q) q = buildBioQuestion(roster) || buildQuoteQuestion(roster);
    if (q) {
      q.hintUsed = false;
    }
    return q;
  }

  function renderQuiz(container) {
    if (!quizState.currentQ) {
      quizState.currentQ = buildQuestion();
      quizState.answered = false;
    }
    const q = quizState.currentQ;
    if (!q) {
      container.innerHTML = '<div class="edu-quiz-box">詩人資料庫載入中，請稍後再試。</div>';
      return;
    }

    const letters = ['A', 'B', 'C', 'D'];
    const accText = quizSession.total > 0 ? `${Math.round((quizSession.right / quizSession.total) * 100)}% (${quizSession.right}/${quizSession.total})` : '—';

    container.innerHTML = `
      <div class="edu-toolbar">
        <select id="edu-quiz-mode" class="edu-select">
          <option value="mixed" ${quizMode === 'mixed' ? 'selected' : ''}>🎲 綜合隨機挑戰（全 5 類題型）</option>
          <option value="bio" ${quizMode === 'bio' ? 'selected' : ''}>🕵️ 生平線索猜詩人（A–D 推理）</option>
          <option value="history" ${quizMode === 'history' ? 'selected' : ''}>🌍 中外歷史與時代扣連（40 專題）</option>
          <option value="timeline" ${quizMode === 'timeline' ? 'selected' : ''}>⏳ 跨時空同代人＆年代排序</option>
          <option value="quote" ${quizMode === 'quote' ? 'selected' : ''}>✒️ 經典名句猜詩人</option>
          <option value="lore" ${quizMode === 'lore' ? 'selected' : ''}>🏛️ 文壇典故與舞台地誌</option>
        </select>
        <select id="edu-quiz-scope" class="edu-select">
          <option value="all" ${quizScope === 'all' ? 'selected' : ''}>全部詩人題庫 (${getRoster().length})</option>
          <option value="eastasia" ${quizScope === 'eastasia' ? 'selected' : ''}>東亞與華語詩人</option>
          <option value="world" ${quizScope === 'world' ? 'selected' : ''}>歐美與世界詩人</option>
        </select>
        <span style="color:#ffd86b;font-weight:700;font-size:13px">積分：${quizState.score} · 連勝：${quizState.streak} · 本局命中率：${accText}</span>
        <span class="edu-count">已解鎖詩人：${quizState.unlocked.length} / ${getRoster().length}</span>
      </div>
      <div class="edu-quiz-box">
        <div class="edu-quiz-meta">
          <span class="edu-quiz-badge">${esc(q.badge)}</span>
          ${q.eraTag ? `<span class="edu-quiz-era">${esc(q.eraTag)}</span>` : ''}
          <button id="edu-quiz-hint-btn" class="edu-tab" style="margin-left:auto;padding:3px 10px;font-size:11.5px">💡 錦囊提示 (H)</button>
        </div>
        <div class="edu-verse" style="font-size:15px;padding:13px;line-height:1.65">
          ${esc(q.promptZh)}
          ${q.promptEn ? `<span class="edu-verse-en">${esc(q.promptEn)}</span>` : ''}
        </div>
        <div id="edu-quiz-hint-area"></div>
        <div class="edu-quiz-opts">
          ${q.options.map((opt, idx) => `
            <button class="edu-quiz-opt" data-id="${esc(opt.id)}" data-idx="${idx}">
              <span class="edu-quiz-abcd">${letters[idx] || idx + 1}</span>
              <div>
                <b>${esc(opt.labelZh)}</b>
                <div style="font-size:11.5px;color:#a8b3cf">${esc(opt.sub || '')}</div>
              </div>
            </button>
          `).join('')}
        </div>
        <div id="edu-quiz-feedback" style="margin-top:12px;font-size:13px;line-height:1.6"></div>
        <div class="edu-quiz-kbd">⌨️ 快捷鍵：按 A / B / C / D（或 1–4）作答 · H 查看提示 · Enter 進入下一題</div>
      </div>
    `;

    document.getElementById('edu-quiz-mode').addEventListener('change', (e) => {
      quizMode = e.target.value;
      quizState.currentQ = buildQuestion();
      quizState.answered = false;
      renderHub();
    });

    document.getElementById('edu-quiz-scope').addEventListener('change', (e) => {
      quizScope = e.target.value;
      quizState.currentQ = buildQuestion();
      quizState.answered = false;
      renderHub();
    });

    const hintBtn = document.getElementById('edu-quiz-hint-btn');
    const hintArea = document.getElementById('edu-quiz-hint-area');
    function showHint() {
      if (!q.hintUsed) q.hintUsed = true;
      hintArea.innerHTML = `<div class="edu-quiz-hint-box">💡 <b>線索提示：</b>${esc(q.hintZh || '仔細比對時代與地區！')}（使用提示答對可得 +5 分）</div>`;
      hintBtn.disabled = true;
      hintBtn.style.opacity = '0.5';
    }
    hintBtn.addEventListener('click', showHint);

    function handleAnswer(btn) {
      if (quizState.answered) return;
      quizState.answered = true;
      quizSession.total += 1;
      const chosen = btn.dataset.id;
      const targetId = q.answerId;
      const correctOpt = q.options.find(o => o.id === targetId);
      const correctName = correctOpt ? correctOpt.labelZh : targetId;
      const fb = document.getElementById('edu-quiz-feedback');

      container.querySelectorAll('.edu-quiz-opt').forEach(b => {
        if (b.dataset.id === targetId) b.classList.add('correct');
      });

      let statusHtml = '';
      if (chosen === targetId) {
        const pts = q.hintUsed ? 5 : 10;
        quizSession.right += 1;
        quizState.score += pts;
        quizState.streak += 1;
        const unlockId = q.poetId || targetId;
        if (unlockId && !quizState.unlocked.includes(unlockId)) {
          quizState.unlocked.push(unlockId);
          localStorage.setItem('kop_edu_unlocked_verses', JSON.stringify(quizState.unlocked));
        }
        localStorage.setItem('kop_edu_quiz_score', String(quizState.score));
        statusHtml = `<div style="color:#3fb950;font-weight:700;margin-bottom:6px">✓ 答對了！正確答案正是 ${esc(correctName)}（+${pts} 分${quizState.streak >= 3 ? ` · 🔥 ${quizState.streak} 連勝！` : ''}）。</div>`;
      } else {
        btn.classList.add('wrong');
        quizState.streak = 0;
        statusHtml = `<div style="color:#f85149;font-weight:700;margin-bottom:6px">✕ 答錯了，正確答案是 ${esc(correctName)}。</div>`;
      }

      const tlHtml = Array.isArray(q.timelineCompare) ? `
        <div class="edu-quiz-timeline-list">
          ${q.timelineCompare.map(item => `
            <div class="edu-quiz-tl-item ${item.isTarget ? 'is-target' : ''}">
              <b>${esc(item.nameZh)}</b>：${esc(item.years)}
            </div>
          `).join('')}
        </div>
      ` : '';

      const linkedPoet = getRoster().find(p => p.id === (q.poetId || targetId));

      fb.innerHTML = `
        ${statusHtml}
        ${q.extraSource ? `<div style="color:#ffe8a3;margin-bottom:4px">📖 ${esc(q.extraSource)}</div>` : ''}
        ${tlHtml}
        <div style="color:#d6def0;margin-bottom:10px">${esc(q.explainZh || '')}</div>
        ${linkedPoet ? `<button id="edu-quiz-detail" class="edu-tab" style="margin-right:8px">閱讀 ${esc(linkedPoet.nameZh || linkedPoet.name)} 完整簡介</button>` : ''}
        <button id="edu-next-q" class="edu-tab active">下一題 Next (Enter) →</button>
      `;

      const detailBtn = document.getElementById('edu-quiz-detail');
      if (detailBtn && linkedPoet) {
        detailBtn.addEventListener('click', () => openPoetDetail(linkedPoet.id));
      }
      document.getElementById('edu-next-q').addEventListener('click', () => {
        quizState.currentQ = buildQuestion();
        quizState.answered = false;
        renderHub();
      });
    }

    container.querySelectorAll('.edu-quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(btn));
    });

    // Bind lightweight keyboard shortcuts while quiz tab is active
    if (window._kopQuizKeyHandler) {
      window.removeEventListener('keydown', window._kopQuizKeyHandler);
    }
    window._kopQuizKeyHandler = function (ev) {
      const overlay = document.getElementById('edu-hub-overlay');
      if (!overlay || overlay.style.display === 'none' || activeTab !== 'quiz' || detailPoetId) return;
      if (ev.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(ev.target.tagName)) return;
      const k = ev.key.toLowerCase();
      if (!quizState.answered) {
        const idxMap = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
        if (k in idxMap) {
          const btn = container.querySelector(`.edu-quiz-opt[data-idx="${idxMap[k]}"]`);
          if (btn) { ev.preventDefault(); handleAnswer(btn); }
        } else if (k === 'h') {
          ev.preventDefault();
          showHint();
        }
      } else if (k === 'enter') {
        const nextBtn = document.getElementById('edu-next-q');
        if (nextBtn) { ev.preventDefault(); nextBtn.click(); }
      }
    };
    window.addEventListener('keydown', window._kopQuizKeyHandler);
  }

  function renderStages(container) {
    const stages = getStages();
    const hkCount = stages.filter(isHkStage).length;

    container.innerHTML = `
      <div class="edu-toolbar">
        <input id="edu-stg-search" class="edu-input" placeholder="搜尋舞台名稱、地點或詩人..." />
        <select id="edu-stg-region" class="edu-select">
          <option value="hk_nostalgia">香港懷舊舞台 (${hkCount})</option>
          <option value="all">全部舞台 (${stages.length})</option>
          <option value="eastasia">東亞</option>
          <option value="europe">歐洲</option>
          <option value="americas">美洲</option>
          <option value="middleeast">中東</option>
          <option value="southasia">南亞</option>
          <option value="africa">非洲</option>
          <option value="oceania">大洋洲</option>
        </select>
        <span id="edu-stg-count" class="edu-count"></span>
      </div>
      <div id="edu-stg-grid" class="edu-grid"></div>
      <div id="edu-stg-pager" class="edu-pager"></div>
    `;

    const PER_PAGE = 18;
    const draw = () => {
      const q = (document.getElementById('edu-stg-search').value || '').trim().toLowerCase();
      const reg = document.getElementById('edu-stg-region').value;
      const filtered = stages.filter(s => {
        if (reg === 'hk_nostalgia') {
          if (!isHkStage(s)) return false;
        } else if (reg !== 'all') {
          const sReg = s.region || (s.poetId ? resolveRegion(window.POET_DATA.charById(s.poetId)) : '');
          if (sReg !== reg) return false;
        }
        if (!q) return true;
        return ((s.nameZh || '') + ' ' + (s.name || '') + ' ' + (s.poet || '') + ' ' + (s.loreZh || '')).toLowerCase().includes(q);
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
      if (stgPage >= totalPages) stgPage = 0;
      const pageItems = filtered.slice(stgPage * PER_PAGE, (stgPage + 1) * PER_PAGE);
      document.getElementById('edu-stg-count').textContent = `共 ${filtered.length} 個舞台`;

      const grid = document.getElementById('edu-stg-grid');
      grid.innerHTML = pageItems.map(s => `
        <div class="edu-card">
          <img class="edu-stage-thumb" src="assets/stages/${esc(s.id)}.jpg" alt="${esc(s.nameZh || s.name)}" loading="lazy" onerror="this.style.display='none'" />
          <h4>${esc(s.nameZh || s.name)}</h4>
          <div class="edu-meta">${esc(s.poet || s.name || '')}</div>
          <div style="color:#d6def0;font-size:12.5px">${esc(s.loreZh || s.lore || '')}</div>
        </div>
      `).join('') || '<div class="edu-card">沒有符合條件的舞台。</div>';

      const pager = document.getElementById('edu-stg-pager');
      pager.innerHTML = totalPages > 1 ? `
        <button id="edu-stg-prev" ${stgPage === 0 ? 'disabled' : ''}>◀ 上一頁</button>
        <span>第 ${stgPage + 1} / ${totalPages} 頁</span>
        <button id="edu-stg-next" ${stgPage >= totalPages - 1 ? 'disabled' : ''}>下一頁 ▶</button>
      ` : '';
      if (totalPages > 1) {
        document.getElementById('edu-stg-prev').addEventListener('click', () => { stgPage--; draw(); });
        document.getElementById('edu-stg-next').addEventListener('click', () => { stgPage++; draw(); });
      }
    };

    document.getElementById('edu-stg-search').addEventListener('input', () => { stgPage = 0; draw(); });
    document.getElementById('edu-stg-region').addEventListener('change', () => { stgPage = 0; draw(); });
    draw();
  }

  function bindEduButton() {
    const btn = document.getElementById('btn-edu');
    if (btn && !btn.dataset.eduBound) {
      btn.dataset.eduBound = '1';
      btn.addEventListener('click', () => openHub('timeline'));
    }
  }
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bindEduButton);
  } else {
    bindEduButton();
  }

  window.PoeticsHub = { open: openHub, openPoet: openPoetDetail };
})();
