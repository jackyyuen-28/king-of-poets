(function () {
  'use strict';

  const SAVE_KEY = 'kop_story_v1';
  const W = 960;
  const H = 480;
  const FLOOR = 418;

  // Story Catalog (modular so future tales like 長安月下 / 浮城誌異 plug straight in)
  const STORY_CATALOG = [
    {
      id: 'pont_mirabeau',
      titleZh: '米拉波橋下的鐘聲',
      titleFr: 'Sous le Pont Mirabeau',
      heroId: 'guillaume_apollinaire',
      heroName: '紀堯姆·阿波利奈爾 · Guillaume Apollinaire',
      heroPortrait: 'assets/portraits/guillaume_apollinaire.jpg',
      heroStage: 'assets/stages/guillaume_apollinaire_stage.jpg',
      bgm: 'assets/bgm/paris_waltz.mp3',
      rewardTitle: '米拉波橋行者',
      summaryZh: '1912 年失戀的巴黎雨夜，阿波利奈爾在米拉波橋上朗誦名作時誤入墨水結界。跨越波德萊爾的憂鬱、布魯塞爾的槍聲與布勒東的未來審查，收齊《醇酒集》四段失落的疊句。',
      fullPoem: [
        {
          label: '第一節 Stanza I',
          fr: "Sous le pont Mirabeau coule la Seine\nEt nos amours\nFaut-il qu'il m'en souvienne\nLa joie venait toujours après la peine",
          zh: '米拉波橋下塞納河流淌／還有我們的愛情／難道我還須記起／歡樂總在痛苦之後來到',
          en: 'Under the Mirabeau Bridge flows the Seine / And our loves / Must I remember it / Joy always came after pain',
          note: '全詩起筆以塞納河的永恆流動對照愛情的消逝，「歡樂總在痛苦之後來到」在回憶中顯得格外酸楚。'
        },
        {
          label: '疊句 Refrain',
          fr: "Vienne la nuit sonne l'heure\nLes jours s'en vont je demeure",
          zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
          en: 'Let night come, let the hour strike / The days go by, I remain',
          note: '全詩核心母題：時間如水逝去，唯有抒情主體「我」孤獨凝固於原地。'
        },
        {
          label: '第二節 Stanza II',
          fr: "Les mains dans les mains restons face à face\nTandis que sous\nLe pont de nos bras passe\nDes éternels regards l'onde si lasse",
          zh: '手挽著手面對面站著／而在我們手臂搭成的橋下／流過永恆凝視的疲憊波浪',
          en: 'Hand in hand let us stand face to face / While beneath the bridge of our arms / Passes the weary wave of eternal gazes',
          note: '將戀人相握的雙臂比喻為另一座「橋」，情意看似堅固，視線卻已疲憊。'
        },
        {
          label: '第三節 Stanza III',
          fr: "L'amour s'en va comme cette eau courante\nL'amour s'en va\nComme la vie est lente\nEt comme l'Espérance est violente",
          zh: '愛情像這流水一樣逝去／愛情逝去／生命多麼緩慢／希望多麼激烈',
          en: 'Love goes away like this flowing water / Love goes away / How slow life is / And how violent Hope is',
          note: '全詩節奏轉折點：生命的「緩慢（lente）」與希望的「激烈（violente）」形成尖銳張力。'
        },
        {
          label: '第四節 Stanza IV',
          fr: "Passent les jours et passent les semaines\nNi temps passé\nNi les amours reviennent\nSous le pont Mirabeau coule la Seine",
          zh: '日復一日，週復一週／過去的時間／還有愛情都不再回來／米拉波橋下塞納河流淌',
          en: 'The days pass and the weeks pass / Neither time past / Nor loves return / Under the Mirabeau Bridge flows the Seine',
          note: '末句重回首句「米拉波橋下塞納河流淌」，形成首尾迴環的水流意象。'
        }
      ],
      historyFacts: [
        {
          fact: '《米拉波橋》於 1912 年 2 月發表，正值阿波利奈爾與畫家瑪麗·羅蘭珊（Marie Laurencin）五年戀情告終前後；1913 年收入詩集《醇酒集》（Alcools）。',
          fantasy: '遊戲中塞納河水因午夜鐘聲倒流、手稿散落成四段時間結界，象徵失戀瞬間凝固的心境。'
        },
        {
          fact: '《醇酒集》出版前夕，阿波利奈爾在清樣階段毅然刪除全書所有標點符號，讓詩行靠呼吸與節奏自然流動。',
          fantasy: '第三幕出現「刻板標點審查暗影」，玩家必須靠連段或必殺技打破規訓，呼應這場詩學革命。'
        },
        {
          fact: '1873 年 7 月保羅·魏爾倫於布魯塞爾開槍射傷亞瑟·蘭波，導致兩人決裂並使魏爾倫入獄兩年。',
          fantasy: '第二幕將這場悲劇具象化為「猜忌與佔有之核」，考驗玩家克制不傷害詩人、純粹化解執念。'
        },
        {
          fact: '1917 年阿波利奈爾在劇作《蒂雷西亞斯的乳房》副題首創「超現實主義（Surréalism）」一詞；1918 年 11 月 9 日（一戰停戰前兩天）因西班牙流感併發戰傷早逝。',
          fantasy: '遊戲讓布勒東在 1924 年的超現實結界向這位前輩致意，並在終章加入《下雨了》（Il pleut）斜向字母雨致敬。'
        }
      ],
      acts: [
        {
          id: 'act1',
          name: '第一幕：霧中左岸',
          subTitle: '夏爾·波德萊爾與「憂鬱之影」',
          verseHint: 'La joie venait toujours après la peine · 歡樂總在痛苦之後來到',
          objectiveSummary: '守護驅散戰：保護場中的波德萊爾 40 秒，或驅散 10 隻「憂鬱之影」（勿讓他被打斷 3 次）。',
          stageImg: 'assets/stages/baudelaire_paris_arcades.jpg',
          intro: [
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '1912 · 巴黎米拉波橋',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              fr: "Sous le pont Mirabeau coule la Seine / Et nos amours / Faut-il qu'il m'en souvienne / La joie venait toujours après la peine",
              zh: '米拉波橋下塞納河流淌／還有我們的愛情／難道我還須記起／歡樂總在痛苦之後來到',
              en: 'Under the Mirabeau Bridge flows the Seine / And our loves / Must I remember it / Joy always came after pain',
              narration: '細雨落在橋欄上。剛結束五年戀情的阿波利奈爾唸出《米拉波橋》第一節，口袋裡的《醇酒集》手稿忽然被河霧捲走！'
            },
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '序章 · 鐘聲凝固的瞬間',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              fr: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '午夜鐘聲卡在半空，塞納河水逆流裂開一道墨水結界。必須收齊四段記憶手稿，才能從失戀的那一秒脫身！'
            },
            {
              speaker: '夏爾·波德萊爾',
              role: '第一幕 · 1860s 巴黎灰霧酒館',
              portrait: 'assets/portraits/baudelaire.jpg',
              stage: 'assets/stages/baudelaire_paris_arcades.jpg',
              fr: 'La joie venait toujours après la peine',
              zh: '歡樂總在痛苦之後來到',
              en: 'Joy always came after pain',
              narration: '你踏入 1860 年代的左岸霧氣，現代詩鼻祖波德萊爾正低頭書寫，四周卻湧出喃喃念著「無聊、徒勞」的半透明暗影——幫他驅散「憂鬱之影」！'
            }
          ],
          mission: {
            type: 'protect_baudelaire',
            duration: 40,
            targetKills: 10,
            maxInterrupts: 3,
            allyId: 'baudelaire',
            allyPortrait: 'assets/portraits/baudelaire.jpg'
          },
          outro: [
            {
              speaker: '夏爾·波德萊爾',
              role: '第一幕通關 · 取回第一段手稿',
              portrait: 'assets/portraits/baudelaire.jpg',
              stage: 'assets/stages/baudelaire_paris_arcades.jpg',
              fr: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '波德萊爾抬頭冷笑一聲：「你把痛苦寫得太溫柔了，年輕人，但流水確實比嘆息誠實。」他將第一段手稿交回你手中。'
            }
          ]
        },
        {
          id: 'act2',
          name: '第二幕：布魯塞爾的槍聲',
          subTitle: '魏爾倫與蘭波的「失控執念」',
          verseHint: "Les mains dans les mains restons face à face · 手挽著手面對面站著",
          objectiveSummary: '零殺傷破障戰：不可擊倒魏爾倫或蘭波！專心擊碎 3 顆紅色「槍聲執念結晶」，並用防禦（S / ↓）擋下 3 次執念衝擊波。',
          stageImg: 'assets/stages/verlaine_stage.jpg',
          intro: [
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '第二幕 · 1873 布魯塞爾雨夜',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/verlaine_stage.jpg',
              fr: "Les mains dans les mains restons face à face / Tandis que sous le pont de nos bras passe / Des éternels regards l'onde si lasse",
              zh: '手挽著手面對面站著／而在我們手臂搭成的橋下／流過永恆凝視的疲憊波浪',
              en: 'Hand in hand let us stand face to face / While beneath the bridge of our arms passes the weary wave of eternal gazes',
              narration: '結界把你帶到 1873 年布魯塞爾的雨夜。保羅·魏爾倫與亞瑟·蘭波被一顆懸浮的紅光結晶控制，歷史上那聲槍響不斷在霧中重演。'
            },
            {
              speaker: '亞瑟·蘭波 / 保羅·魏爾倫',
              role: '請勿傷害詩人 · 擊碎執念結晶',
              portrait: 'assets/portraits/rimbaud.jpg',
              stage: 'assets/stages/rimbaud_drunken_boat.jpg',
              fr: "Des éternels regards l'onde si lasse",
              zh: '永恆凝視的疲憊波浪',
              en: 'The weary wave of eternal gazes',
              narration: '記住：不要攻擊兩位詩人本體！利用閃避與跳躍接近場上 3 顆紅色「執念結晶」並將其擊碎，同時按住防禦鍵接下 3 次紅色衝擊波。'
            }
          ],
          mission: {
            type: 'no_harm_crystals',
            targetCrystals: 3,
            targetBlocks: 3
          },
          outro: [
            {
              speaker: '保羅·魏爾倫 & 亞瑟·蘭波',
              role: '第二幕通關 · 取回第二段手稿',
              portrait: 'assets/portraits/verlaine.jpg',
              stage: 'assets/stages/verlaine_stage.jpg',
              fr: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '結晶碎裂，槍聲化作細雨。蘭波轉身走入沙漠幻影，魏爾倫鬆開了手。阿波利奈爾明白「手臂搭成的橋，留不住河水」，取回第二段手稿。'
            }
          ]
        },
        {
          id: 'act3',
          name: '第三幕：未來夢境',
          subTitle: '布勒東與「規訓審查官」',
          verseHint: "Et comme l'Espérance est violente · 希望多麼激烈",
          objectiveSummary: '詩藝連段試煉：審查暗影免疫單發普攻！請用必殺技（L / F）、大絕招，或打出 5 Hit 以上連段擊破 8 隻審查暗影。',
          stageImg: 'assets/stages/breton_paris_surreal_passage.jpg',
          intro: [
            {
              speaker: '安德烈·布勒東',
              role: '第三幕 · 1924 超現實走廊',
              portrait: 'assets/portraits/andre_breton.jpg',
              stage: 'assets/stages/breton_paris_surreal_passage.jpg',
              fr: "L'amour s'en va comme cette eau courante / Comme la vie est lente / Et comme l'Espérance est violente",
              zh: '愛情像這流水一樣逝去／生命多麼緩慢／希望多麼激烈',
              en: 'Love goes away like this flowing water / How slow life is / And how violent Hope is',
              narration: '時間罕見地流向未來 1924 年。你遇見了安德烈·布勒東——「超現實主義」一詞正是由你所創。灰色「刻板標點審查暗影」企圖刪掉所有自由詩行！'
            }
          ],
          mission: {
            type: 'combo_censors',
            targetKills: 8
          },
          outro: [
            {
              speaker: '安德烈·布勒東',
              role: '第三幕通關 · 取回第三段手稿',
              portrait: 'assets/portraits/andre_breton.jpg',
              stage: 'assets/stages/breton_paris_surreal_passage.jpg',
              fr: "Comme la vie est lente / Et comme l'Espérance est violente",
              zh: '生命多麼緩慢／希望多麼激烈',
              en: 'How slow life is / And how violent Hope is',
              narration: '布勒東向你致意。你在預視之霧中瞥見自己 1918 年早逝的剪影，卻笑著把《醇酒集》所有標點符號抹去，取回第三段手稿！'
            }
          ]
        },
        {
          id: 'act4',
          name: '終章：午夜十二響',
          subTitle: '橋上的「另一個自己」',
          verseHint: "Passent les jours et passent les semaines · 日復一日，週復一週",
          objectiveSummary: '1v1 詩藝決戰：擊敗由情書與河水凝結的「不願放手的阿波利奈爾」。每 12 秒鐘聲潮汐推開雙方並補充 +20% 氣槽！',
          stageImg: 'assets/stages/guillaume_apollinaire_stage.jpg',
          intro: [
            {
              speaker: '另一個自己（執念殘影）',
              role: '終章 · 1912 午夜米拉波橋',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              fr: "Passent les jours et passent les semaines / Ni temps passé / Ni les amours reviennent / Sous le pont Mirabeau coule la Seine",
              zh: '日復一日，週復一週／過去的時間／還有愛情都不再回來／米拉波橋下塞納河流淌',
              en: 'The days pass and the weeks pass / Neither time past / Nor loves return / Under the Mirabeau Bridge flows the Seine',
              narration: '回到米拉波橋。橋的另一端站著由未寄情書與塞納河水凝結的「不願放手的阿波利奈爾」。戰勝自己，讓河水重新向前流淌！'
            }
          ],
          mission: {
            type: 'mirabeau_duel'
          },
          outro: [
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '尾聲 · 天亮前的疊句',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              fr: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '殘影化作《下雨了》的斜向法文字母雨消散於晨曦。塞納河恢復順流，你收起《醇酒集》手稿，已獲得「米拉波橋行者」稱號與全詩賞析卡！'
            }
          ]
        }
      ]
    }
  ];

  // Save state
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) return Object.assign({ completedActs: {}, unlockedStories: {} }, JSON.parse(raw));
    } catch (_) {}
    return { completedActs: {}, unlockedStories: {} };
  }
  function persistSave(save) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {}
  }

  let SAVE = loadSave();
  let currentStory = STORY_CATALOG[0];
  let viewMode = 'hub'; // hub | cutscene | play | edu
  let activeActIdx = 0;
  let cutSceneQueue = [];
  let cutSceneIdx = 0;
  let cutSceneOnFinish = null;
  let voiceMuted = false;
  let bgmEl = null;
  let rafId = null;
  let audioCtx = null;

  // Strict French speech sanitizer & voice check
  function sanitizeFrText(raw) {
    if (!raw) return '';
    let s = String(raw);
    s = s.replace(/[／/—–|·•\n]+/g, ', ');
    s = s.replace(/[…~〜*#_「」『』《》〈〉【】（）()\[\]“”"❝❞★✦]+/g, ' ');
    s = s.replace(/\s*,\s*(?:,\s*)+/g, ', ').replace(/^[,\s]+|[,\s]+$/g, '').replace(/\s{2,}/g, ' ').trim();
    return /[A-Za-zÀ-ÿ]/.test(s) ? s : '';
  }

  function speakFrench(text) {
    if (voiceMuted || !('speechSynthesis' in window) || !text) return;
    try {
      const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
      if (!voices || voices.length === 0) return;
      const frVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('fr'));
      if (!frVoice) return;
      const clean = sanitizeFrText(text);
      if (!clean) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.voice = frVoice;
      u.lang = frVoice.lang;
      u.rate = 0.94;
      u.volume = 0.85;
      speechSynthesis.speak(u);
    } catch (_) {}
  }
  try { if ('speechSynthesis' in window) speechSynthesis.getVoices(); } catch (_) {}

  function toneSfx(freq, dur, type, vol) {
    if (voiceMuted) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t0 = audioCtx.currentTime;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(vol || 0.12, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.02);
    } catch (_) {}
  }

  function startBgm(url) {
    stopBgm();
    if (voiceMuted || !url) return;
    try {
      bgmEl = new Audio(url);
      bgmEl.loop = true;
      bgmEl.volume = 0.25;
      bgmEl.play().catch(() => {});
    } catch (_) {}
  }
  function stopBgm() {
    if (bgmEl) {
      try { bgmEl.pause(); bgmEl.currentTime = 0; } catch (_) {}
      bgmEl = null;
    }
  }

  // Ensure overlay container exists
  function ensureOverlay() {
    let el = document.getElementById('story-overlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'story-overlay';
    el.className = 'hidden';
    el.innerHTML = `
      <div class="story-head">
        <div class="story-head-title">
          <span class="story-head-badge">STORY MODE</span>
          <span id="story-head-label">《米拉波橋下的鐘聲》· Sous le Pont Mirabeau</span>
        </div>
        <div class="story-head-actions">
          <button id="story-btn-hub" class="story-btn">📖 章節總覽</button>
          <button id="story-btn-edu" class="story-btn">🎓 全詩與史實賞析</button>
          <button id="story-btn-mute" class="story-btn">🔊 法文朗誦／音樂: ON</button>
          <button id="story-btn-close" class="story-btn danger">✕ 退出故事 [ESC]</button>
        </div>
      </div>
      <div id="story-body" class="story-body"></div>
    `;
    document.body.appendChild(el);

    document.getElementById('story-btn-close').addEventListener('click', closeStory);
    document.getElementById('story-btn-hub').addEventListener('click', () => {
      stopMissionLoop();
      viewMode = 'hub';
      render();
    });
    document.getElementById('story-btn-edu').addEventListener('click', () => {
      stopMissionLoop();
      viewMode = 'edu';
      render();
    });
    document.getElementById('story-btn-mute').addEventListener('click', () => {
      voiceMuted = !voiceMuted;
      document.getElementById('story-btn-mute').textContent = voiceMuted
        ? '🔇 法文朗誦／音樂: OFF'
        : '🔊 法文朗誦／音樂: ON';
      if (voiceMuted) {
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        stopBgm();
      } else {
        startBgm(currentStory.bgm);
      }
    });
    return el;
  }

  function openStory() {
    ensureOverlay().classList.remove('hidden');
    viewMode = 'hub';
    startBgm(currentStory.bgm);
    render();
  }

  function closeStory() {
    stopMissionLoop();
    stopBgm();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const el = document.getElementById('story-overlay');
    if (el) el.classList.add('hidden');
  }

  function render() {
    const body = document.getElementById('story-body');
    if (!body) return;
    if (viewMode === 'hub') renderHub(body);
    else if (viewMode === 'cutscene') renderCutscene(body);
    else if (viewMode === 'play') renderMission(body);
    else renderEdu(body);
  }

  function renderHub(body) {
    const completed = SAVE.completedActs || {};
    const cleared = Boolean(SAVE.unlockedStories && SAVE.unlockedStories[currentStory.id]);
    const doneCount = currentStory.acts.filter(a => completed[a.id]).length;
    body.innerHTML = `
      <div class="story-hub">
        <div class="story-hero">
          <img class="story-hero-bg" src="${currentStory.heroStage}" alt="Pont Mirabeau">
          <div class="story-hero-content">
            <h2>《${currentStory.titleZh}》 <small style="font-weight:400;color:#dce3f2">${currentStory.titleFr}</small>
              ${cleared ? `<span class="story-title-pill">★ 已獲得稱號：${currentStory.rewardTitle}</span>` : ''}
            </h2>
            <div style="font-size:13px;color:#cbd5ea;margin-bottom:10px">${currentStory.summaryZh}</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
              <button id="story-start-all" class="story-btn gold">▶ 從序章開始體驗 (${doneCount}/${currentStory.acts.length} 幕已通關)</button>
              <button id="story-open-edu2" class="story-btn">📜 查看三語全詩 &amp; 史實 vs 想像</button>
            </div>
          </div>
        </div>
        <div class="story-chapters">
          ${currentStory.acts.map((act, idx) => `
            <div class="story-ch-card ${completed[act.id] ? 'done' : ''}">
              <div>
                <h3>${act.name} ${completed[act.id] ? '✓' : ''}</h3>
                <div class="story-ch-meta">${act.subTitle}</div>
                <div class="story-ch-meta" style="color:#ffd86b;margin:4px 0">${act.verseHint}</div>
                <div class="story-ch-desc">${act.objectiveSummary}</div>
              </div>
              <div style="display:flex;gap:6px">
                <button class="story-btn gold" data-play-act="${idx}">進入此幕 ▶</button>
                <button class="story-btn" data-skip-act="${idx}">直接開戰 ⚔️</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    document.getElementById('story-start-all').addEventListener('click', () => startAct(0, false));
    document.getElementById('story-open-edu2').addEventListener('click', () => { viewMode = 'edu'; render(); });
    body.querySelectorAll('[data-play-act]').forEach(b => {
      b.addEventListener('click', () => startAct(Number(b.dataset.playAct), false));
    });
    body.querySelectorAll('[data-skip-act]').forEach(b => {
      b.addEventListener('click', () => startAct(Number(b.dataset.skipAct), true));
    });
  }

  function startAct(idx, skipIntro) {
    activeActIdx = idx;
    const act = currentStory.acts[idx];
    if (!act) return;
    if (skipIntro) {
      viewMode = 'play';
      render();
      return;
    }
    cutSceneQueue = act.intro.slice();
    cutSceneIdx = 0;
    cutSceneOnFinish = () => {
      viewMode = 'play';
      render();
    };
    viewMode = 'cutscene';
    render();
  }

  function renderCutscene(body) {
    const slide = cutSceneQueue[cutSceneIdx];
    if (!slide) {
      if (cutSceneOnFinish) cutSceneOnFinish();
      return;
    }
    speakFrench(slide.fr);
    body.innerHTML = `
      <div class="story-cutscene">
        <div class="story-stage-frame">
          <img class="story-stage-bg" src="${slide.stage}" alt="">
          <div class="story-rain-layer"></div>
          <div class="story-speaker-box">
            <img class="story-portrait" src="${slide.portrait}" alt="">
            <div class="story-speaker-tag">
              <b>${slide.speaker}</b>
              <span>${slide.role} · (${cutSceneIdx + 1} / ${cutSceneQueue.length})</span>
            </div>
          </div>
        </div>
        <div class="story-sub-box">
          <div class="story-sub-fr">« ${slide.fr.replace(/\n/g, ' / ')} »</div>
          <div class="story-sub-zh">${slide.zh}</div>
          <div class="story-sub-en">${slide.en}</div>
          <div class="story-sub-narration">${slide.narration}</div>
        </div>
        <div class="story-cut-actions">
          <button id="story-replay-fr" class="story-btn">🔊 重聽法文原文 / Replay FR</button>
          <div style="display:flex;gap:8px">
            <button id="story-skip-cut" class="story-btn">略過過場 Skip ⏭</button>
            <button id="story-next-cut" class="story-btn gold">${cutSceneIdx + 1 < cutSceneQueue.length ? '下一段 Next ▶' : '開始任務 Start ⚔️'}</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('story-replay-fr').addEventListener('click', () => speakFrench(slide.fr));
    document.getElementById('story-skip-cut').addEventListener('click', () => {
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      if (cutSceneOnFinish) cutSceneOnFinish();
    });
    document.getElementById('story-next-cut').addEventListener('click', () => {
      cutSceneIdx++;
      if (cutSceneIdx >= cutSceneQueue.length) {
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        if (cutSceneOnFinish) cutSceneOnFinish();
      } else {
        renderCutscene(body);
      }
    });
  }

  // === PLAYABLE MISSION ENGINE ===
  let missionState = null;
  const heldKeys = {};
  const justKeys = {};

  function loadImg(src) {
    const img = new Image();
    img.src = src;
    return img;
  }

  function stopMissionLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    missionState = null;
  }

  function renderMission(body) {
    stopMissionLoop();
    const act = currentStory.acts[activeActIdx];
    body.innerHTML = `
      <div class="story-play-wrap">
        <div class="story-hud">
          <div>
            <div class="story-hud-obj" id="story-hud-obj">${act.name} — ${act.objectiveSummary}</div>
            <div class="story-hud-sub" id="story-hud-sub">準備中...</div>
          </div>
          <div style="display:flex;gap:8px">
            <button id="story-retry-btn" class="story-btn">↺ 重來 Retry</button>
          </div>
        </div>
        <canvas id="story-canvas" width="${W}" height="${H}"></canvas>
        <div class="story-controls-row">
          <span><b>鍵盤操作：</b>A/D 或 ←/→ 移動 · W/↑ 跳躍 · S/↓ 防禦 · <b>J/E</b> 輕擊 · <b>K/R</b> 重擊 · <b>L/F</b> 必殺墨浪 · <b>I/X</b> 幻影閃避 · <b>SPACE/V</b> 大絕</span>
          <div class="story-touch-bar">
            <button class="story-touch-btn" data-vkey="KeyA">◀</button>
            <button class="story-touch-btn" data-vkey="KeyW">▲</button>
            <button class="story-touch-btn" data-vkey="KeyS">🛡防</button>
            <button class="story-touch-btn" data-vkey="KeyD">▶</button>
            <button class="story-touch-btn" data-vkey="KeyJ">J輕</button>
            <button class="story-touch-btn" data-vkey="KeyK">K重</button>
            <button class="story-touch-btn" data-vkey="KeyL">L必殺</button>
            <button class="story-touch-btn" data-vkey="KeyI">I閃</button>
            <button class="story-touch-btn" data-vkey="Space">MAX大絕</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('story-retry-btn').addEventListener('click', () => renderMission(body));
    body.querySelectorAll('.story-touch-btn').forEach(btn => {
      const code = btn.dataset.vkey;
      const down = (e) => { e.preventDefault(); if (!heldKeys[code]) justKeys[code] = true; heldKeys[code] = true; };
      const up = (e) => { e.preventDefault(); heldKeys[code] = false; };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
    });

    initMissionState(act);
    let lastTs = performance.now();
    const tick = (now) => {
      if (!missionState) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      updateMission(dt);
      drawMission();
      for (const k in justKeys) delete justKeys[k];
      if (missionState) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function initMissionState(act) {
    const type = act.mission.type;
    missionState = {
      act,
      type,
      t: 0,
      done: false,
      failed: false,
      failReason: '',
      bgImg: loadImg(act.stageImg),
      heroImg: loadImg('assets/sprites/guillaume_apollinaire.png'),
      allyImg: type === 'protect_baudelaire' ? loadImg('assets/sprites/baudelaire.png') : null,
      verlaineImg: type === 'no_harm_crystals' ? loadImg('assets/sprites/verlaine.png') : null,
      rimbaudImg: type === 'no_harm_crystals' ? loadImg('assets/sprites/rimbaud.png') : null,
      player: {
        x: 200, y: FLOOR, vx: 0, vy: 0, dir: 1, hp: 100, maxHp: 100,
        meter: 40, blocking: false, invuln: 0, atkT: 0, atkKind: '',
        atkHitIds: new Set(), combo: 0, comboT: 0, hitstun: 0
      },
      enemies: [],
      crystals: [],
      projectiles: [],
      popups: [],
      letterRain: [],
      // Act counters
      kills: 0,
      interrupts: 0,
      spawnTimer: 0.7,
      crystalsBroken: 0,
      blocksDone: 0,
      poetHits: 0,
      bellTimer: 12,
      tideWave: null,
      boss: null,
      poets: []
    };

    if (type === 'no_harm_crystals') {
      missionState.crystals = [
        { id: 'c1', x: 260, y: 245, hp: 3, maxHp: 3, flash: 0 },
        { id: 'c2', x: 480, y: 210, hp: 3, maxHp: 3, flash: 0 },
        { id: 'c3', x: 700, y: 245, hp: 3, maxHp: 3, flash: 0 }
      ];
      missionState.poets = [
        { name: '魏爾倫', x: 350, dir: 1, t: 0, img: missionState.verlaineImg },
        { name: '蘭波', x: 610, dir: -1, t: 1.8, img: missionState.rimbaudImg }
      ];
    } else if (type === 'mirabeau_duel') {
      missionState.boss = {
        x: 740, y: FLOOR, vx: 0, vy: 0, dir: -1, hp: 180, maxHp: 180,
        aiT: 0.6, atkT: 0, atkKind: '', hitstun: 0, atkDidHit: false
      };
    }
  }

  function addPopup(x, y, text, col) {
    missionState.popups.push({ x, y, text, col: col || '#ffd86b', t: 1.0 });
  }

  function keyDown(list) { return list.some(k => heldKeys[k]); }
  function keyTap(list) { return list.some(k => justKeys[k]); }

  function updateMission(dt) {
    const s = missionState;
    if (s.done || s.failed) return;
    s.t += dt;

    const p = s.player;
    if (p.invuln > 0) p.invuln -= dt;
    if (p.hitstun > 0) p.hitstun -= dt;
    if (p.comboT > 0) {
      p.comboT -= dt;
      if (p.comboT <= 0) p.combo = 0;
    }

    // Player movement & actions
    const moveL = keyDown(['KeyA', 'ArrowLeft']);
    const moveR = keyDown(['KeyD', 'ArrowRight']);
    const jumpTap = keyTap(['KeyW', 'ArrowUp']);
    p.blocking = keyDown(['KeyS', 'ArrowDown']) && p.y >= FLOOR - 1 && p.atkT <= 0;

    if (p.hitstun <= 0 && p.atkT <= 0) {
      let spd = p.blocking ? 80 : 320;
      p.vx = ((moveR ? 1 : 0) - (moveL ? 1 : 0)) * spd;
      if (moveL && !moveR) p.dir = -1;
      if (moveR && !moveL) p.dir = 1;
      if (jumpTap && p.y >= FLOOR - 1) {
        p.vy = -610;
        toneSfx(420, 0.08, 'sine', 0.08);
      }
      if (keyTap(['KeyI', 'KeyX'])) {
        p.invuln = 0.36;
        p.vx = p.dir * 540;
        p.atkT = 0.22;
        p.atkKind = 'roll';
        toneSfx(520, 0.1, 'triangle', 0.09);
      } else if (keyTap(['KeyJ', 'KeyE'])) {
        p.atkT = 0.22; p.atkKind = 'light'; p.atkHitIds.clear();
        toneSfx(620, 0.06, 'square', 0.07);
      } else if (keyTap(['KeyK', 'KeyR'])) {
        p.atkT = 0.34; p.atkKind = 'heavy'; p.atkHitIds.clear();
        toneSfx(320, 0.11, 'sawtooth', 0.09);
      } else if (keyTap(['KeyL', 'KeyF'])) {
        p.atkT = 0.36; p.atkKind = 'special'; p.atkHitIds.clear();
        p.meter = Math.min(100, p.meter + 10);
        s.projectiles.push({ from: 'player', kind: 'special', x: p.x + p.dir * 38, y: p.y - 68, vx: p.dir * 560, dmg: 22, life: 1.2 });
        toneSfx(740, 0.14, 'triangle', 0.12);
      } else if (keyTap(['Space', 'KeyV']) && p.meter >= 100) {
        p.meter = 0;
        p.atkT = 0.55; p.atkKind = 'super'; p.atkHitIds.clear(); p.invuln = 0.6;
        s.projectiles.push({ from: 'player', kind: 'super', x: p.x + p.dir * 45, y: p.y - 75, vx: p.dir * 640, dmg: 52, life: 1.5 });
        addPopup(p.x, p.y - 135, 'CALLIGRAMME SUPER!', '#5ce1e6');
        toneSfx(880, 0.28, 'sawtooth', 0.15);
      }
    } else if (p.atkT > 0) {
      p.atkT -= dt;
      if (p.atkKind !== 'roll') p.vx *= 0.85;
    }

    p.x = Math.max(38, Math.min(W - 38, p.x + p.vx * dt));
    p.vy += 1550 * dt;
    p.y += p.vy * dt;
    if (p.y >= FLOOR) { p.y = FLOOR; p.vy = 0; }

    // Update projectiles
    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      pr.x += pr.vx * dt;
      pr.life -= dt;
      if (pr.life <= 0 || pr.x < -60 || pr.x > W + 60) {
        s.projectiles.splice(i, 1);
      }
    }

    // Mode-specific logic
    if (s.type === 'protect_baudelaire') updateAct1(dt);
    else if (s.type === 'no_harm_crystals') updateAct2(dt);
    else if (s.type === 'combo_censors') updateAct3(dt);
    else if (s.type === 'mirabeau_duel') updateAct4(dt);

    // Popups & letter rain
    for (let i = s.popups.length - 1; i >= 0; i--) {
      s.popups[i].y -= 36 * dt;
      s.popups[i].t -= dt;
      if (s.popups[i].t <= 0) s.popups.splice(i, 1);
    }
    for (const lr of s.letterRain) {
      lr.x -= 55 * dt;
      lr.y += lr.vy * dt;
      if (lr.y > H + 30) { lr.y = -20; lr.x = Math.random() * (W + 120); }
    }
    updateHudText();
  }

  function playerMeleeBox() {
    const p = missionState.player;
    if (p.atkT <= 0 || p.atkKind === 'roll') return null;
    const range = p.atkKind === 'heavy' ? 112 : (p.atkKind === 'light' ? 88 : 105);
    return {
      x1: p.dir > 0 ? p.x : p.x - range,
      x2: p.dir > 0 ? p.x + range : p.x,
      y1: p.y - 118,
      y2: p.y + 8
    };
  }

  function boxHits(b, x, y, r) {
    return b && x + r >= b.x1 && x - r <= b.x2 && y + r >= b.y1 && y - r <= b.y2;
  }

  function updateAct1(dt) {
    const s = missionState;
    const p = s.player;
    const dur = s.act.mission.duration;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 5) {
      s.spawnTimer = 1.9;
      const fromLeft = Math.random() < 0.5;
      s.enemies.push({
        id: Math.random(), x: fromLeft ? 20 : W - 20, y: FLOOR,
        dir: fromLeft ? 1 : -1, hp: 2, maxHp: 2, speed: 95 + Math.random() * 45, label: '憂鬱之影'
      });
    }

    const mb = playerMeleeBox();
    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      const dx = (W / 2) - e.x;
      e.x += Math.sign(dx) * e.speed * dt;
      let hit = false;
      if (mb && !p.atkHitIds.has(e.id) && boxHits(mb, e.x, e.y - 55, 34)) {
        p.atkHitIds.add(e.id);
        e.hp -= (p.atkKind === 'heavy' || p.atkKind === 'special' || p.atkKind === 'super') ? 2 : 1;
        e.x -= Math.sign(dx) * 32;
        hit = true;
      }
      for (const pr of s.projectiles) {
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 42 && Math.abs(pr.y - (e.y - 55)) < 60) {
          e.hp -= 2;
          hit = true;
        }
      }
      if (hit) {
        p.meter = Math.min(100, p.meter + 12);
        toneSfx(240, 0.08, 'square', 0.08);
      }
      if (e.hp <= 0) {
        s.kills++;
        addPopup(e.x, e.y - 100, '驅散憂鬱 +1', '#5ce1e6');
        s.enemies.splice(i, 1);
        continue;
      }
      if (Math.abs(e.x - W / 2) < 36) {
        s.interrupts++;
        addPopup(W / 2, FLOOR - 140, `波德萊爾被打斷！(${s.interrupts}/3)`, '#ff6b81');
        toneSfx(140, 0.22, 'sawtooth', 0.14);
        s.enemies.splice(i, 1);
      }
    }

    if (s.interrupts >= 3) {
      failMission('波德萊爾被打斷 3 次，憂鬱吞沒了左岸！');
    } else if (s.kills >= s.act.mission.targetKills || s.t >= dur) {
      winMission();
    }
  }

  function updateAct2(dt) {
    const s = missionState;
    const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0) {
      s.spawnTimer = 2.1;
      const shooter = s.poets[Math.floor(Math.random() * s.poets.length)];
      const dirToP = p.x >= shooter.x ? 1 : -1;
      s.projectiles.push({ from: 'obsession', x: shooter.x, y: FLOOR - 64, vx: dirToP * 330, life: 3.0 });
    }
    s.poets.forEach(po => {
      po.t += dt;
      po.x += po.dir * 85 * dt;
      if (po.x < 140) po.dir = 1;
      if (po.x > W - 140) po.dir = -1;
    });

    const mb = playerMeleeBox();
    // Check accidental hits on Verlaine / Rimbaud
    for (const po of s.poets) {
      const pid = 'poet_' + po.name;
      if (mb && !p.atkHitIds.has(pid) && boxHits(mb, po.x, FLOOR - 60, 30)) {
        p.atkHitIds.add(pid);
        s.poetHits++;
        addPopup(po.x, FLOOR - 135, `不可傷害 ${po.name}！`, '#ff6b81');
        toneSfx(150, 0.18, 'sawtooth', 0.12);
      }
    }

    // Crystal hits
    for (let i = s.crystals.length - 1; i >= 0; i--) {
      const c = s.crystals[i];
      if (c.flash > 0) c.flash -= dt;
      let hit = false;
      if (mb && !p.atkHitIds.has(c.id) && boxHits(mb, c.x, c.y, 34)) {
        p.atkHitIds.add(c.id);
        c.hp -= (p.atkKind === 'heavy' || p.atkKind === 'special' || p.atkKind === 'super') ? 2 : 1;
        hit = true;
      }
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.hypot(pr.x - c.x, pr.y - c.y) < 42) {
          c.hp -= 2;
          s.projectiles.splice(j, 1);
          hit = true;
        }
      }
      if (hit) {
        c.flash = 0.2;
        p.meter = Math.min(100, p.meter + 15);
        toneSfx(780, 0.12, 'triangle', 0.12);
      }
      if (c.hp <= 0) {
        s.crystalsBroken++;
        addPopup(c.x, c.y - 30, '結晶碎裂！', '#5ce1e6');
        s.crystals.splice(i, 1);
      }
    }

    // Obsession waves hit / block check
    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      if (pr.from !== 'obsession') continue;
      if (Math.abs(pr.x - p.x) < 28 && Math.abs(pr.y - (p.y - 58)) < 58) {
        if (p.invuln > 0) {
          addPopup(p.x, p.y - 120, '幻影閃過！', '#b8c4e0');
          continue;
        }
        s.projectiles.splice(i, 1);
        if (p.blocking) {
          s.blocksDone++;
          p.meter = Math.min(100, p.meter + 15);
          addPopup(p.x, p.y - 120, `成功化解 (${s.blocksDone}/3)`, '#8be99a');
          toneSfx(540, 0.1, 'triangle', 0.11);
        } else {
          p.hp = Math.max(0, p.hp - 14);
          p.hitstun = 0.22;
          addPopup(p.x, p.y - 120, '被流彈擦傷！', '#ff6b81');
          toneSfx(180, 0.15, 'sawtooth', 0.12);
        }
      }
    }

    if (p.hp <= 0) failMission('體力耗盡，布魯塞爾的槍聲未散。');
    else if (s.crystalsBroken >= 3 && s.blocksDone >= 3) winMission();
  }

  function updateAct3(dt) {
    const s = missionState;
    const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 4) {
      s.spawnTimer = 2.0;
      const fromLeft = Math.random() < 0.5;
      s.enemies.push({
        id: Math.random(), x: fromLeft ? 30 : W - 30, y: FLOOR,
        dir: fromLeft ? 1 : -1, hp: 3, maxHp: 3, speed: 78 + Math.random() * 30, label: '審查暗影'
      });
    }

    const mb = playerMeleeBox();
    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      const dx = p.x - e.x;
      e.dir = dx >= 0 ? 1 : -1;
      e.x += e.dir * e.speed * dt;

      if (mb && !p.atkHitIds.has(e.id) && boxHits(mb, e.x, e.y - 55, 36)) {
        p.atkHitIds.add(e.id);
        p.combo++;
        p.comboT = 2.2;
        p.meter = Math.min(100, p.meter + 14);
        if (p.atkKind === 'special' || p.atkKind === 'super' || p.combo >= 5) {
          e.hp -= 3;
          addPopup(e.x, e.y - 115, p.combo >= 5 ? `${p.combo} HIT 破格！` : '必殺破格！', '#5ce1e6');
          toneSfx(700, 0.12, 'triangle', 0.12);
        } else {
          addPopup(e.x, e.y - 105, `格式不合！(連段 ${p.combo}/5)`, '#ffd86b');
          e.x -= e.dir * 26;
          toneSfx(260, 0.06, 'square', 0.07);
        }
      }

      for (const pr of s.projectiles) {
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 44 && Math.abs(pr.y - (e.y - 55)) < 60) {
          e.hp -= 3;
          p.combo++;
          p.comboT = 2.2;
          addPopup(e.x, e.y - 115, '超現實粉碎！', '#5ce1e6');
        }
      }

      if (e.hp <= 0) {
        s.kills++;
        s.enemies.splice(i, 1);
        continue;
      }

      if (Math.abs(e.x - p.x) < 34 && p.invuln <= 0 && p.hitstun <= 0) {
        if (!p.blocking) {
          p.hp = Math.max(0, p.hp - 10);
          p.hitstun = 0.25;
          p.combo = 0;
          addPopup(p.x, p.y - 110, '遭審查官打斷！', '#ff6b81');
        } else {
          addPopup(p.x, p.y - 110, '防禦！', '#8be99a');
        }
        e.x -= e.dir * 65;
      }
    }

    if (p.hp <= 0) failMission('被刻板格式淹沒了……');
    else if (s.kills >= s.act.mission.targetKills) winMission();
  }

  function updateAct4(dt) {
    const s = missionState;
    const p = s.player;
    const b = s.boss;

    // 12s Bell Tide Gimmick
    s.bellTimer -= dt;
    if (s.bellTimer <= 0) {
      s.bellTimer = 12;
      p.meter = Math.min(100, p.meter + 20);
      s.tideWave = { t: 1.1 };
      const pushP = p.x < W / 2 ? -130 : 130;
      const pushB = b.x < W / 2 ? -130 : 130;
      p.x = Math.max(40, Math.min(W - 40, p.x + pushP));
      b.x = Math.max(40, Math.min(W - 40, b.x + pushB));
      addPopup(W / 2, 115, '🔔 午夜鐘聲潮汐！雙方氣槽 +20%', '#5ce1e6');
      toneSfx(330, 0.45, 'sine', 0.16);
    }
    if (s.tideWave) {
      s.tideWave.t -= dt;
      if (s.tideWave.t <= 0) s.tideWave = null;
    }

    // Boss AI
    if (b.hitstun > 0) b.hitstun -= dt;
    else {
      const dx = p.x - b.x;
      b.dir = dx >= 0 ? 1 : -1;
      if (b.atkT > 0) {
        b.atkT -= dt;
        if (b.atkT < 0.22 && !b.atkDidHit && Math.abs(dx) < 96 && Math.abs(p.y - b.y) < 80) {
          b.atkDidHit = true;
          if (p.invuln <= 0) {
            const dmg = p.blocking ? 4 : 13;
            p.hp = Math.max(0, p.hp - dmg);
            if (!p.blocking) p.hitstun = 0.2;
            addPopup(p.x, p.y - 115, p.blocking ? '防禦 -4' : '執念斬 -13', p.blocking ? '#8be99a' : '#ff6b81');
          }
        }
      } else {
        b.aiT -= dt;
        if (Math.abs(dx) > 88) b.x += b.dir * 165 * dt;
        if (b.aiT <= 0) {
          b.aiT = 1.1 + Math.random() * 0.7;
          if (Math.abs(dx) < 110) {
            b.atkT = 0.42; b.atkKind = 'slash'; b.atkDidHit = false;
          } else {
            s.projectiles.push({ from: 'boss', x: b.x + b.dir * 32, y: FLOOR - 65, vx: b.dir * 390, life: 2.2 });
          }
        }
      }
    }

    // Player hits Boss
    const mb = playerMeleeBox();
    if (mb && !p.atkHitIds.has('boss') && boxHits(mb, b.x, b.y - 60, 38)) {
      p.atkHitIds.add('boss');
      const dmg = p.atkKind === 'heavy' ? 18 : 11;
      b.hp = Math.max(0, b.hp - dmg);
      b.hitstun = 0.18;
      b.x += p.dir * 22;
      p.meter = Math.min(100, p.meter + 12);
      addPopup(b.x, b.y - 125, `-${dmg}`, '#ffd86b');
      toneSfx(220, 0.09, 'square', 0.09);
    }

    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      if (pr.from === 'player' && Math.abs(pr.x - b.x) < 42 && Math.abs(pr.y - (b.y - 60)) < 68) {
        b.hp = Math.max(0, b.hp - pr.dmg);
        b.hitstun = 0.25;
        addPopup(b.x, b.y - 130, `-${pr.dmg}`, '#5ce1e6');
        s.projectiles.splice(i, 1);
      } else if (pr.from === 'boss' && Math.abs(pr.x - p.x) < 30 && Math.abs(pr.y - (p.y - 60)) < 60) {
        s.projectiles.splice(i, 1);
        if (p.invuln <= 0) {
          const dmg = p.blocking ? 3 : 11;
          p.hp = Math.max(0, p.hp - dmg);
          addPopup(p.x, p.y - 115, p.blocking ? '防禦 -3' : '情書墨彈 -11', p.blocking ? '#8be99a' : '#ff6b81');
        }
      }
    }

    if (p.hp <= 0) failMission('你被自己的遺憾困在午夜的橋上了……');
    else if (b.hp <= 0) {
      // Trigger Il pleut diagonal French letter rain!
      const letters = "Il pleut des voix de femmes comme si elles étaient mortes même dans le souvenir ".split('');
      s.letterRain = Array.from({ length: 70 }, () => ({
        ch: letters[Math.floor(Math.random() * letters.length)],
        x: Math.random() * (W + 120),
        y: Math.random() * H,
        vy: 140 + Math.random() * 140
      }));
      winMission(true);
    }
  }

  function winMission(delayOutro) {
    const s = missionState;
    if (s.done) return;
    s.done = true;
    SAVE.completedActs[s.act.id] = true;
    if (activeActIdx === currentStory.acts.length - 1) {
      SAVE.unlockedStories[currentStory.id] = true;
    }
    persistSave(SAVE);
    toneSfx(660, 0.22, 'triangle', 0.14);

    setTimeout(() => {
      if (!missionState) return;
      const outro = s.act.outro ? s.act.outro.slice() : [];
      stopMissionLoop();
      if (outro.length) {
        cutSceneQueue = outro;
        cutSceneIdx = 0;
        cutSceneOnFinish = () => {
          if (activeActIdx + 1 < currentStory.acts.length) {
            startAct(activeActIdx + 1, false);
          } else {
            viewMode = 'edu';
            render();
          }
        };
        viewMode = 'cutscene';
        render();
      } else {
        viewMode = 'hub';
        render();
      }
    }, delayOutro ? 1700 : 750);
  }

  function failMission(reason) {
    missionState.failed = true;
    missionState.failReason = reason;
    addPopup(W / 2, 180, reason, '#ff6b81');
  }

  function updateHudText() {
    const sub = document.getElementById('story-hud-sub');
    if (!sub || !missionState) return;
    const s = missionState;
    const p = s.player;
    if (s.failed) {
      sub.textContent = `✕ 任務失敗：${s.failReason}（請按「↺ 重來 Retry」）`;
      return;
    }
    if (s.done) {
      sub.textContent = '✓ 結界淨化完成！正在進入下一幕詩章...';
      return;
    }
    if (s.type === 'protect_baudelaire') {
      const left = Math.max(0, Math.ceil(s.act.mission.duration - s.t));
      sub.textContent = `剩餘時間：${left}s ｜ 已驅散暗影：${s.kills}/10 ｜ 波德萊爾受擾：${s.interrupts}/3 ｜ 氣槽：${Math.floor(p.meter)}%`;
    } else if (s.type === 'no_harm_crystals') {
      sub.textContent = `HP：${p.hp}% ｜ 碎裂結晶：${s.crystalsBroken}/3 ｜ 防禦衝擊波：${s.blocksDone}/3 ｜ 誤傷詩人：${s.poetHits} ｜ 氣槽：${Math.floor(p.meter)}%`;
    } else if (s.type === 'combo_censors') {
      sub.textContent = `HP：${p.hp}% ｜ 已破除審查官：${s.kills}/8 ｜ 連段：${p.combo} Hit ｜ 氣槽：${Math.floor(p.meter)}%`;
    } else if (s.type === 'mirabeau_duel') {
      sub.textContent = `HP：${p.hp}% ｜ 殘影 HP：${s.boss.hp}/${s.boss.maxHp} ｜ 鐘聲倒數：${Math.ceil(s.bellTimer)}s ｜ 氣槽：${Math.floor(p.meter)}%`;
    }
  }

  function drawFighterImg(ctx, img, x, y, dir, colorFallback, label) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    if (img && img.complete && img.naturalWidth > 0) {
      const fw = Math.floor(img.naturalWidth / 2);
      const fh = Math.floor(img.naturalHeight / 2);
      ctx.drawImage(img, 0, 0, fw, fh, -62, -134, 124, 134);
    } else {
      ctx.fillStyle = colorFallback || '#4f6d9a';
      ctx.fillRect(-26, -110, 52, 110);
    }
    ctx.restore();
    if (label) {
      ctx.fillStyle = '#ffe28a';
      ctx.font = 'bold 12px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y - 140);
    }
  }

  function drawMission() {
    const canvas = document.getElementById('story-canvas');
    if (!canvas || !missionState) return;
    const ctx = canvas.getContext('2d');
    const s = missionState;
    const p = s.player;

    ctx.clearRect(0, 0, W, H);
    if (s.bgImg && s.bgImg.complete && s.bgImg.naturalWidth > 0) {
      ctx.globalAlpha = 0.55;
      ctx.drawImage(s.bgImg, 0, 0, W, H);
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = '#0e1322';
      ctx.fillRect(0, 0, W, H);
    }

    // Floor line
    ctx.fillStyle = 'rgba(8, 10, 18, 0.72)';
    ctx.fillRect(0, FLOOR, W, H - FLOOR);
    ctx.strokeStyle = 'rgba(255, 215, 100, 0.45)';
    ctx.beginPath(); ctx.moveTo(0, FLOOR); ctx.lineTo(W, FLOOR); ctx.stroke();

    // Bell tide wave in Act 4
    if (s.tideWave) {
      ctx.fillStyle = `rgba(92, 225, 230, ${0.35 * s.tideWave.t})`;
      ctx.fillRect(0, FLOOR - 90, W, 90);
    }

    // Allies / Poets
    if (s.type === 'protect_baudelaire') {
      drawFighterImg(ctx, s.allyImg, W / 2, FLOOR, 1, '#6a5b8a', '波德萊爾（守護目標）');
    }
    if (s.type === 'no_harm_crystals') {
      s.poets.forEach(po => drawFighterImg(ctx, po.img, po.x, FLOOR, po.dir, '#5c7fa3', `${po.name}（勿攻擊）`));
      s.crystals.forEach(c => {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.fillStyle = c.flash > 0 ? '#ffffff' : '#ff4d6d';
        ctx.beginPath();
        ctx.moveTo(0, -28); ctx.lineTo(20, 0); ctx.lineTo(0, 28); ctx.lineTo(-20, 0);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(`執念結晶 ${c.hp}/${c.maxHp}`, 0, -34);
        ctx.restore();
      });
    }

    // Enemies
    s.enemies.forEach(e => {
      ctx.save();
      ctx.fillStyle = s.type === 'combo_censors' ? 'rgba(130, 140, 160, 0.88)' : 'rgba(30, 24, 48, 0.85)';
      ctx.strokeStyle = s.type === 'combo_censors' ? '#dce3f2' : '#9b6bff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(e.x - 24, e.y - 102, 48, 102, 10);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`${e.label} (${e.hp})`, e.x, e.y - 110);
      ctx.restore();
    });

    // Boss (Act 4)
    if (s.boss) {
      ctx.save();
      ctx.globalAlpha = 0.82;
      drawFighterImg(ctx, s.heroImg, s.boss.x, s.boss.y, s.boss.dir, '#3b4f7a', `執念殘影 (${s.boss.hp})`);
      ctx.restore();
    }

    // Player
    ctx.save();
    if (p.invuln > 0) ctx.globalAlpha = 0.55;
    drawFighterImg(ctx, s.heroImg, p.x, p.y, p.dir, '#ffd86b', p.blocking ? '🛡 防禦中' : '阿波利奈爾');
    ctx.restore();

    // Melee slash arc
    const mb = playerMeleeBox();
    if (mb) {
      ctx.fillStyle = p.atkKind === 'heavy' ? 'rgba(255, 216, 107, 0.35)' : 'rgba(92, 225, 230, 0.32)';
      ctx.fillRect(mb.x1, mb.y1, mb.x2 - mb.x1, mb.y2 - mb.y1);
    }

    // Projectiles
    s.projectiles.forEach(pr => {
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.kind === 'super' ? 22 : 11, 0, Math.PI * 2);
      ctx.fillStyle = pr.from === 'player' ? '#5ce1e6' : '#ff4d6d';
      ctx.fill();
    });

    // Il pleut diagonal French letter rain
    if (s.letterRain.length) {
      ctx.save();
      ctx.fillStyle = '#ffe28a';
      ctx.font = 'italic bold 20px Georgia, serif';
      s.letterRain.forEach(lr => ctx.fillText(lr.ch, lr.x, lr.y));
      ctx.restore();
    }

    // Popups
    s.popups.forEach(pp => {
      ctx.fillStyle = pp.col;
      ctx.font = 'bold 15px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pp.text, pp.x, pp.y);
    });
  }

  function renderEdu(body) {
    const cleared = Boolean(SAVE.unlockedStories && SAVE.unlockedStories[currentStory.id]);
    body.innerHTML = `
      <div class="story-hub">
        <div class="story-ch-card done">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <div>
              <h3>📜 《${currentStory.titleZh}》三語全詩賞析卡 &amp; 歷史對照</h3>
              <div class="story-ch-meta">作者：紀堯姆·阿波利奈爾 (Guillaume Apollinaire, 1880–1918) · 出處：《醇酒集》(Alcools, 1913)</div>
            </div>
            <span class="story-title-pill">${cleared ? `★ 已解鎖稱號：${currentStory.rewardTitle}` : `通關第四幕即可解鎖稱號「${currentStory.rewardTitle}」`}</span>
          </div>
        </div>
        <div class="story-edu-grid">
          ${currentStory.fullPoem.map((st, idx) => `
            <div class="story-edu-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <h4 style="margin:0">${st.label}</h4>
                <button class="story-btn" data-recite="${idx}">🔊 朗誦法文</button>
              </div>
              <div class="story-sub-fr" style="font-size:14.5px;margin-bottom:6px">${st.fr.replace(/\n/g, '<br>')}</div>
              <div style="color:#fff;font-weight:700;margin-bottom:4px">${st.zh}</div>
              <div style="color:#9fb3d9;font-size:12px;margin-bottom:6px">${st.en}</div>
              <div style="color:#dcd3c0;font-size:12px;border-top:1px dashed rgba(255,215,100,0.2);padding-top:6px">💡 ${st.note}</div>
            </div>
          `).join('')}
        </div>
        <div class="story-edu-card">
          <h4>🧭 歷史真事 vs 遊戲想像（教學小辭典）</h4>
          <table class="story-fact-table">
            <thead>
              <tr><th>真實文學史事（Historical Fact）</th><th>遊戲結界與機制改編（Poetic Fantasy）</th></tr>
            </thead>
            <tbody>
              ${currentStory.historyFacts.map(row => `
                <tr><td>${row.fact}</td><td>${row.fantasy}</td></tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    body.querySelectorAll('[data-recite]').forEach(btn => {
      btn.addEventListener('click', () => {
        const st = currentStory.fullPoem[Number(btn.dataset.recite)];
        if (st) speakFrench(st.fr);
      });
    });
  }

  // Global keyboard listeners when Story Mode is open
  window.addEventListener('keydown', (e) => {
    const ov = document.getElementById('story-overlay');
    if (!ov || ov.classList.contains('hidden')) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      closeStory();
      return;
    }
    if (viewMode === 'play') {
      if (!heldKeys[e.code]) justKeys[e.code] = true;
      heldKeys[e.code] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
    }
  });
  window.addEventListener('keyup', (e) => {
    heldKeys[e.code] = false;
  });

  window.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-story');
    if (btn) btn.addEventListener('click', openStory);
  });

  window.StoryMode = { open: openStory, close: closeStory, catalog: STORY_CATALOG };
})();
