(function () {
  'use strict';

  const MOVEMENTS = [
    {
      id: 'classical_cn',
      zh: '古典華夏詩詞',
      en: 'Classical Chinese Poetry',
      era: '先秦 — 清代 (c. 1000 BCE – 1911)',
      descZh: '涵蓋《詩經》四言、楚辭騷體、漢賦樂府、唐詩格律（盛唐氣象與中晚唐沉鬱）及宋詞婉約豪放，講究聲律對仗與意境留白。',
      descEn: 'Spans Book of Songs, Chu Ci, Tang regulated verse, and Song lyrics; prized for tonal parallelism, imagery, and emotional resonance.',
      keywords: ['唐', '宋', '漢', '先秦', '楚', '魏晉', '李白', '杜甫', '蘇軾', '李清照', '屈原', '陶淵明']
    },
    {
      id: 'hk_tw_modern',
      zh: '港台現代與當代詩',
      en: 'Hong Kong & Taiwan Modernism',
      era: '1950s — Present',
      descZh: '融合現代主義技巧、本土城市經驗與日常口語：台灣由紀弦、洛夫、瘂弦推動超現實與存在探索；香港由也斯、西西、飲江開拓都市書寫與幽默變奏。',
      descEn: 'Blends modernist craft, urban memory, and vernacular wit—from Taiwan’s surrealist Epoch school to Hong Kong’s everyday poetics.',
      keywords: ['香港', '台灣', '也斯', '西西', '飲江', '洛夫', '瘂弦', '余光中', '楊牧', '夏宇', '廖偉棠']
    },
    {
      id: 'misty',
      zh: '朦朧詩派',
      en: 'Misty Poets (Menglongshi)',
      era: 'Late 1970s — 1980s',
      descZh: '以隱喻、跳躍意象與主體覺醒打破單一敘事，代表詩人包括北島、顧城、舒婷、海子等，成為當代漢語新詩的重要轉折。',
      descEn: 'Pioneered oblique metaphors and personal subjectivity in post-1970s Chinese poetry (Bei Dao, Gu Cheng, Shu Ting, Haizi).',
      keywords: ['北島', '顧城', '舒婷', '海子', '多多', '芒克', '朦朧']
    },
    {
      id: 'romanticism',
      zh: '浪漫主義',
      en: 'Romanticism',
      era: 'Late 18th – Mid 19th Century',
      descZh: '崇尚自然、崇高感、個人情感與反叛精神，對抗工業化與理性教條；代表包括布萊克、華茲華斯、濟慈、雪萊、雨果、普希金。',
      descEn: 'Celebrates nature, imagination, passion, and rebellion against industrial conformity (Blake, Keats, Shelley, Hugo, Pushkin).',
      keywords: ['浪漫', '濟慈', '布萊克', '雨果', '雪萊', '拜倫', '普希金', '歌德', '荷爾德林']
    },
    {
      id: 'symbolism_modernism',
      zh: '象徵主義與現代主義',
      en: 'Symbolism & Modernism',
      era: 'Late 19th – Mid 20th Century',
      descZh: '以通感、象徵與碎片化拼貼捕捉現代都市的疏離與精神危機；從波德萊爾、蘭波、馬拉美延伸至艾略特、龐德、里爾克與佩索亞。',
      descEn: 'Uses synesthesia, myth, and fragmentation to confront modern alienation (Baudelaire, Rimbaud, Mallarmé, Eliot, Rilke, Pessoa).',
      keywords: ['象徵', '現代', '波德萊爾', '蘭波', '馬拉美', '艾略特', '里爾克', '佩索亞', '葉慈']
    },
    {
      id: 'surrealism_latin',
      zh: '超現實主義與拉美先鋒',
      en: 'Surrealism & Latin American Vanguard',
      era: '1920s — 1970s',
      descZh: '釋放潛意識與夢境邏輯，並在拉丁美洲結合歷史創傷與大地神話，形成聶魯達、巴略霍、帕斯、博爾赫斯等宏闊詩風。',
      descEn: 'Unlocks dream logic and subconscious imagery, fusing with Latin American myth and history (Neruda, Vallejo, Paz, Borges).',
      keywords: ['超現實', '拉美', '聶魯達', '巴略霍', '帕斯', '博爾赫斯', '達里奧', '馬蒂', '布勒東']
    },
    {
      id: 'haiku_eastasia',
      zh: '俳句美學與東亞詩魂',
      en: 'Haiku Aesthetics & East Asian Verse',
      era: '17th Century — Present',
      descZh: '以「季語」與「切字」在極簡篇幅中捕捉物哀、閒寂（Wabi-sabi）與瞬間頓悟，並延伸至日本現代詩與韓國抒情抵抗詩。',
      descEn: 'Distills seasonal awareness and Zen stillness into 5-7-5 syllables, extending into modern Japanese and Korean lyricism.',
      keywords: ['俳句', '芭蕉', '一茶', '蕪村', '中原中也', '與謝野', '尹東柱', '金惠順', '韓江', '黃真伊']
    },
    {
      id: 'persian_sufi',
      zh: '波斯蘇菲與中東詩學',
      en: 'Persian Sufi & Middle Eastern Poetics',
      era: '10th Century — Present',
      descZh: '以加扎勒（Ghazal）與魯拜（Rubaiyat）體式書寫愛慾、醉意與神性合一，從魯米、哈菲茲、海亞姆延續至阿多尼斯與達爾維什。',
      descEn: 'Mystical ghazals and rubaiyat exploring love, wine, and transcendence (Rumi, Hafez, Khayyam, Adonis, Darwish).',
      keywords: ['波斯', '蘇菲', '魯米', '哈菲茲', '海亞姆', '阿多尼斯', '達爾維什', '胡斯勞']
    }
  ];

  let activeTab = 'timeline';
  let quizState = {
    score: Number(localStorage.getItem('kop_edu_quiz_score') || 0),
    streak: 0,
    unlocked: JSON.parse(localStorage.getItem('kop_edu_unlocked_verses') || '[]'),
    currentQ: null,
    answered: false
  };

  function getRoster() {
    if (Array.isArray(window.POETS) && window.POETS.length) return window.POETS;
    return [];
  }

  function getDetail(id) {
    return (window.POET_DETAILS && window.POET_DETAILS[id]) || {};
  }

  function getQuotes(id) {
    return (window.POET_QUOTES && window.POET_QUOTES[id]) || null;
  }

  function getEraYear(poet, detail) {
    const raw = (detail && (detail.era || detail.years || detail.life)) || poet.era || poet.years || '';
    const bce = raw.match(/(\d{1,4})\s*(?:BCE|BC|前)/i);
    if (bce) return -parseInt(bce[1], 10);
    const ce = raw.match(/(-?\d{3,4})/);
    if (ce) return parseInt(ce[1], 10);
    return 1900;
  }

  function openHub(tab) {
    if (tab) activeTab = tab;
    const overlay = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');
    const head = document.querySelector('#modal-card .modal-head h2');
    if (!overlay || !body) return;
    if (head) head.textContent = 'POETICS HUB · 詩學殿堂（年表 · 流派 · 精讀 · 問答）';
    overlay.classList.remove('hidden');
    renderHub();
  }

  function renderHub() {
    const body = document.getElementById('modal-body');
    if (!body) return;
    body.innerHTML = `
      <div class="edu-tabs">
        <button class="edu-tab ${activeTab === 'timeline' ? 'active' : ''}" data-tab="timeline">📜 互動詩人年表 Timeline</button>
        <button class="edu-tab ${activeTab === 'glossary' ? 'active' : ''}" data-tab="glossary">🏛️ 文學流派辭典 Glossary</button>
        <button class="edu-tab ${activeTab === 'reading' ? 'active' : ''}" data-tab="reading">✒️ 詩句精讀筆記 Close Reading</button>
        <button class="edu-tab ${activeTab === 'quiz' ? 'active' : ''}" data-tab="quiz">🎯 詩學問答挑戰 Quiz (${quizState.score} pts)</button>
      </div>
      <div id="edu-content"></div>
    `;
    body.querySelectorAll('.edu-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        renderHub();
      });
    });

    const content = document.getElementById('edu-content');
    if (activeTab === 'timeline') renderTimeline(content);
    else if (activeTab === 'glossary') renderGlossary(content);
    else if (activeTab === 'reading') renderCloseReading(content);
    else renderQuiz(content);
  }

  function renderTimeline(container) {
    const roster = getRoster().map(p => {
      const d = getDetail(p.slug || p.id);
      return {
        id: p.slug || p.id,
        nameZh: p.nameZh || p.name || p.slug,
        nameEn: p.nameEn || p.en || '',
        region: p.region || p.faction || d.region || 'World',
        era: d.era || d.years || p.era || 'Modern / Contemporary',
        year: getEraYear(p, d),
        bio: d.bio || d.desc || p.desc || ''
      };
    }).sort((a, b) => a.year - b.year);

    container.innerHTML = `
      <div class="edu-toolbar">
        <input id="edu-tl-search" class="edu-input" placeholder="搜尋詩人姓名、朝代或地區 (Search poet / era)..." />
        <select id="edu-tl-era" class="edu-select">
          <option value="all">全部時代 All Eras (${roster.length})</option>
          <option value="ancient">古典時期 Before 1800</option>
          <option value="1800">十九世紀 1800–1899</option>
          <option value="1900">現當代 1900+</option>
        </select>
      </div>
      <div id="edu-tl-grid" class="edu-grid"></div>
    `;

    const draw = () => {
      const q = (document.getElementById('edu-tl-search').value || '').toLowerCase();
      const era = document.getElementById('edu-tl-era').value;
      const filtered = roster.filter(item => {
        if (era === 'ancient' && item.year >= 1800) return false;
        if (era === '1800' && (item.year < 1800 || item.year >= 1900)) return false;
        if (era === '1900' && item.year < 1900) return false;
        if (!q) return true;
        return (item.nameZh + ' ' + item.nameEn + ' ' + item.era + ' ' + item.region).toLowerCase().includes(q);
      }).slice(0, 60);

      document.getElementById('edu-tl-grid').innerHTML = filtered.map(item => `
        <div class="edu-card">
          <h4>${item.nameZh} <small style="color:#a8b3cf;font-weight:400">${item.nameEn}</small></h4>
          <div class="edu-meta">⏳ ${item.era} · 🌍 ${item.region}</div>
          <div>${item.bio ? item.bio.slice(0, 95) + (item.bio.length > 95 ? '…' : '') : '收錄於《當代詩皇爭霸戰》詩人陣容。'}</div>
        </div>
      `).join('') || '<div class="edu-card">沒有符合條件的詩人。</div>';
    };

    document.getElementById('edu-tl-search').addEventListener('input', draw);
    document.getElementById('edu-tl-era').addEventListener('change', draw);
    draw();
  }

  function renderGlossary(container) {
    const roster = getRoster();
    container.innerHTML = `<div class="edu-grid">${MOVEMENTS.map(m => {
      const matched = roster.filter(p => {
        const hay = ((p.nameZh || '') + ' ' + (p.nameEn || '') + ' ' + (p.region || '') + ' ' + (p.faction || '')).toLowerCase();
        return m.keywords.some(k => hay.includes(k.toLowerCase()));
      }).slice(0, 8);
      return `
        <div class="edu-card">
          <h4>${m.zh} <small style="color:#a8b3cf;font-weight:400">${m.en}</small></h4>
          <div class="edu-meta">🕰️ ${m.era}</div>
          <p style="margin:4px 0">${m.descZh}</p>
          <p style="margin:4px 0;color:#b8c2db;font-size:12px">${m.descEn}</p>
          <div style="margin-top:6px">
            ${matched.map(p => `<span class="edu-pill">${p.nameZh || p.name || p.slug}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('')}</div>`;
  }

  function renderCloseReading(container) {
    const roster = getRoster();
    container.innerHTML = `
      <div class="edu-toolbar">
        <input id="edu-cr-search" class="edu-input" placeholder="輸入詩人或詩句關鍵字進行精讀檢索..." />
      </div>
      <div id="edu-cr-grid" class="edu-grid"></div>
    `;

    const draw = () => {
      const q = (document.getElementById('edu-cr-search').value || '').toLowerCase();
      const list = roster.filter(p => {
        if (!q) return true;
        const qt = getQuotes(p.slug || p.id);
        const hay = ((p.nameZh || '') + ' ' + (p.nameEn || '') + ' ' + JSON.stringify(qt || '')).toLowerCase();
        return hay.includes(q);
      }).slice(0, 48);

      document.getElementById('edu-cr-grid').innerHTML = list.map(p => {
        const id = p.slug || p.id;
        const d = getDetail(id);
        const qt = getQuotes(id);
        const qObj = (qt && typeof qt === 'object') ? qt : (p.quote && typeof p.quote === 'object' ? p.quote : null);
        const lineZh = (qObj && (qObj.quoteZh || qObj.cn || qObj.super || qObj.special1 || qObj.win || qObj[0])) || (typeof p.quote === 'string' ? p.quote : '') || '「以詩為刃，以韻破空。」';
        const lineOrig = (qObj && (qObj.quoteEn || qObj.orig)) || '';
        const line = (lineOrig && lineOrig !== lineZh) ? `${lineZh}<br><small style="color:#a8b3cf;font-style:italic">${lineOrig}</small>` : lineZh;
        const srcText = (qObj && (qObj.source || qObj.src)) || d.source || p.years || d.era || '代表詩作選粹';
        const note = d.note || d.analysis || d.bio || p.bioZh || '此詩句化為角色的必殺技意象，展現其獨特的語言節奏與精神張力。';
        return `
          <div class="edu-card">
            <h4>${p.nameZh || p.name || id} <small style="color:#a8b3cf;font-weight:400">${p.nameEn || p.name || ''}</small></h4>
            <div class="edu-meta">📖 ${srcText}</div>
            <div class="edu-verse">${line}</div>
            <div style="font-size:12.5px;color:#cfd7ea">${note.slice(0, 120)}${note.length > 120 ? '…' : ''}</div>
          </div>
        `;
      }).join('');
    };

    document.getElementById('edu-cr-search').addEventListener('input', draw);
    draw();
  }

  function buildQuestion() {
    const roster = getRoster().filter(p => {
      const qt = getQuotes(p.slug || p.id);
      return qt && (qt.quoteZh || qt.cn || qt.quoteEn || qt.orig || qt.super || qt.special1 || qt.win || qt[0]);
    });
    if (roster.length < 4) return null;
    const picked = [];
    const used = new Set();
    while (picked.length < 4) {
      const idx = Math.floor(Math.random() * roster.length);
      if (!used.has(idx)) {
        used.add(idx);
        picked.push(roster[idx]);
      }
    }
    const target = picked[0];
    const qt = getQuotes(target.slug || target.id);
    const verse = qt.super || qt.special1 || qt.win || qt[0];
    const shuffled = picked.slice().sort(() => Math.random() - 0.5);
    return { target, verse, options: shuffled };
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
      <div class="edu-quiz-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <span style="color:#ffd86b;font-weight:700">🎯 依詩句猜詩人 · 累計積分：${quizState.score} · 連勝：${quizState.streak}</span>
          <span style="font-size:12px;color:#a8b3cf">已解鎖收藏詩句：${quizState.unlocked.length}</span>
        </div>
        <div class="edu-verse" style="font-size:15px;padding:12px">${q.verse}</div>
        <div class="edu-quiz-opts">
          ${q.options.map(opt => `
            <button class="edu-quiz-opt" data-id="${opt.slug || opt.id}">
              <b>${opt.nameZh || opt.name || opt.slug}</b>
              <div style="font-size:11.5px;color:#a8b3cf">${opt.nameEn || ''}</div>
            </button>
          `).join('')}
        </div>
        <div id="edu-quiz-feedback" style="margin-top:12px;font-size:13px"></div>
      </div>
    `;

    container.querySelectorAll('.edu-quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizState.answered) return;
        quizState.answered = true;
        const chosen = btn.dataset.id;
        const targetId = q.target.slug || q.target.id;
        const fb = document.getElementById('edu-quiz-feedback');
        if (chosen === targetId) {
          btn.classList.add('correct');
          quizState.score += 10;
          quizState.streak += 1;
          if (!quizState.unlocked.includes(targetId)) {
            quizState.unlocked.push(targetId);
            localStorage.setItem('kop_edu_unlocked_verses', JSON.stringify(quizState.unlocked));
          }
          localStorage.setItem('kop_edu_quiz_score', String(quizState.score));
          fb.innerHTML = `<span style="color:#3fb950">✓ 答對了！這正是 <b>${q.target.nameZh || targetId}</b> 的詩句（+10 分）。</span> <button id="edu-next-q" class="edu-tab active" style="margin-left:8px">下一題 Next →</button>`;
        } else {
          btn.classList.add('wrong');
          quizState.streak = 0;
          fb.innerHTML = `<span style="color:#f85149">✕ 答錯了，正確答案是 <b>${q.target.nameZh || targetId}</b>。</span> <button id="edu-next-q" class="edu-tab active" style="margin-left:8px">下一題 Next →</button>`;
        }
        document.getElementById('edu-next-q').addEventListener('click', () => {
          quizState.currentQ = buildQuestion();
          quizState.answered = false;
          renderHub();
        });
      });
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-edu');
    if (btn) btn.addEventListener('click', () => openHub('timeline'));
  });

  window.PoeticsHub = { open: openHub };
})();
