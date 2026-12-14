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

  function renderGlossary(container) {
    const roster = getRoster();
    container.innerHTML = `<div class="edu-grid">${MOVEMENTS.map(m => {
      const matched = roster.filter(p => {
        const hay = ((p.nameZh || '') + ' ' + (p.name || '') + ' ' + factionText(p) + ' ' + (p.bioZh || '')).toLowerCase();
        return m.keywords.some(k => hay.includes(k.toLowerCase()));
      }).slice(0, 12);
      return `
        <div class="edu-card">
          <h4>${esc(m.zh)} <small style="color:#a8b3cf;font-weight:400">${esc(m.en)}</small></h4>
          <div class="edu-meta">🕰️ ${esc(m.era)}</div>
          <p style="margin:4px 0;color:#eef3ff">${esc(m.descZh)}</p>
          <p style="margin:4px 0;color:#b8c2db;font-size:12px">${esc(m.descEn)}</p>
          <div style="margin-top:6px">
            ${matched.map(p => `<span class="edu-pill" data-poet-id="${esc(p.id)}">${esc(p.nameZh || p.name)}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('')}</div>`;

    container.querySelectorAll('[data-poet-id]').forEach(el => {
      el.addEventListener('click', () => openPoetDetail(el.dataset.poetId));
    });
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

  function buildQuestion() {
    let pool = getRoster().map(p => ({ poet: p, quote: getQuote(p) })).filter(x => x.quote && (x.quote.zh || x.quote.en));
    if (quizScope === 'eastasia') {
      pool = pool.filter(x => resolveRegion(x.poet) === 'eastasia');
    } else if (quizScope === 'world') {
      pool = pool.filter(x => resolveRegion(x.poet) !== 'eastasia');
    }
    if (pool.length < 4) return null;
    const picked = [];
    const used = new Set();
    while (picked.length < 4) {
      const idx = Math.floor(Math.random() * pool.length);
      if (!used.has(idx)) {
        used.add(idx);
        picked.push(pool[idx]);
      }
    }
    const target = picked[0];
    const shuffled = picked.slice().sort(() => Math.random() - 0.5);
    return { target: target.poet, quote: target.quote, options: shuffled.map(x => x.poet) };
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

    container.innerHTML = `
      <div class="edu-toolbar">
        <select id="edu-quiz-scope" class="edu-select">
          <option value="all" ${quizScope === 'all' ? 'selected' : ''}>全部詩人題庫</option>
          <option value="eastasia" ${quizScope === 'eastasia' ? 'selected' : ''}>東亞與華語詩人</option>
          <option value="world" ${quizScope === 'world' ? 'selected' : ''}>歐美與世界詩人</option>
        </select>
        <span style="color:#ffd86b;font-weight:700;font-size:13px">累計積分：${quizState.score} · 連勝：${quizState.streak}</span>
        <span class="edu-count">已答對詩人：${quizState.unlocked.length} / ${getRoster().length}</span>
      </div>
      <div class="edu-quiz-box">
        <div style="font-size:12px;color:#5ce1e6;margin-bottom:6px;font-weight:700">🎯 依代表詩句猜詩人</div>
        <div class="edu-verse" style="font-size:15px;padding:12px">
          ${esc(q.quote.zh || q.quote.en)}
          ${q.quote.en && q.quote.en !== q.quote.zh ? `<span class="edu-verse-en">${esc(q.quote.en)}</span>` : ''}
        </div>
        <div class="edu-quiz-opts">
          ${q.options.map(opt => `
            <button class="edu-quiz-opt" data-id="${esc(opt.id)}">
              <b>${esc(opt.nameZh || opt.name)}</b>
              <div style="font-size:11.5px;color:#a8b3cf">${esc(opt.fullName || opt.name || '')} ${opt.years ? `(${esc(opt.years)})` : ''}</div>
            </button>
          `).join('')}
        </div>
        <div id="edu-quiz-feedback" style="margin-top:12px;font-size:13px;line-height:1.55"></div>
      </div>
    `;

    document.getElementById('edu-quiz-scope').addEventListener('change', (e) => {
      quizScope = e.target.value;
      quizState.currentQ = buildQuestion();
      quizState.answered = false;
      renderHub();
    });

    container.querySelectorAll('.edu-quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizState.answered) return;
        quizState.answered = true;
        const chosen = btn.dataset.id;
        const targetId = q.target.id;
        const fb = document.getElementById('edu-quiz-feedback');

        container.querySelectorAll('.edu-quiz-opt').forEach(b => {
          if (b.dataset.id === targetId) b.classList.add('correct');
        });

        let statusHtml = '';
        if (chosen === targetId) {
          quizState.score += 10;
          quizState.streak += 1;
          if (!quizState.unlocked.includes(targetId)) {
            quizState.unlocked.push(targetId);
            localStorage.setItem('kop_edu_unlocked_verses', JSON.stringify(quizState.unlocked));
          }
          localStorage.setItem('kop_edu_quiz_score', String(quizState.score));
          statusHtml = `<div style="color:#3fb950;font-weight:700;margin-bottom:6px">✓ 答對了！這正是 ${esc(q.target.nameZh || targetId)} 的代表詩句（+10 分）。</div>`;
        } else {
          btn.classList.add('wrong');
          quizState.streak = 0;
          statusHtml = `<div style="color:#f85149;font-weight:700;margin-bottom:6px">✕ 答錯了，正確答案是 ${esc(q.target.nameZh || targetId)}。</div>`;
        }

        fb.innerHTML = `
          ${statusHtml}
          <div style="color:#ffe8a3;margin-bottom:4px">📖 出處：${esc(q.quote.src || '代表詩作')}</div>
          <div style="color:#d6def0;margin-bottom:10px">${esc((q.target.bioZh || '').slice(0, 140))}${(q.target.bioZh || '').length > 140 ? '…' : ''}</div>
          <button id="edu-quiz-detail" class="edu-tab" style="margin-right:8px">閱讀詩人完整簡介</button>
          <button id="edu-next-q" class="edu-tab active">下一題 Next →</button>
        `;

        document.getElementById('edu-quiz-detail').addEventListener('click', () => openPoetDetail(targetId));
        document.getElementById('edu-next-q').addEventListener('click', () => {
          quizState.currentQ = buildQuestion();
          quizState.answered = false;
          renderHub();
        });
      });
    });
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
