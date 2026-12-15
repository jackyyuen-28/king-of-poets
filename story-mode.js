(function () {
  'use strict';

  const SAVE_KEY = 'kop_story_v1';
  const W = 1280;
  const H = 720;
  const FLOOR = 636;

  // Story Catalog: 3 Complete RPG-on-Stage Stories
  const STORY_CATALOG = [
    {
      id: 'pont_mirabeau',
      titleZh: '米拉波橋下的鐘聲',
      titleSub: 'Sous le Pont Mirabeau',
      reciteLang: 'fr',
      voiceGender: 'male',
      reciteBtnLabel: '🔊 重聽法文原文 / Replay FR',
      heroId: 'guillaume_apollinaire',
      heroShort: '阿波利奈爾',
      heroPortrait: 'assets/portraits/guillaume_apollinaire.jpg',
      heroStage: 'assets/stages/guillaume_apollinaire_stage.jpg',
      bgm: 'assets/bgm/vienna_elegy.mp3',
      rewardTitle: '米拉波橋行者',
      atmosphere: 'rain',
      poemAuthorMeta: '作者：紀堯姆·阿波利奈爾 (1880–1918) · 出處：《醇酒集》(Alcools, 1913)',
      summaryZh: '1912 年巴黎雨夜，阿波利奈爾站在米拉波橋上獨白朗誦名作時誤入墨水結界。與波德萊爾、魏爾倫、蘭波、布勒東在實景舞台互動，驅散如催狂魔般的執念暗影，收齊《醇酒集》四段失落的疊句。',
      fullPoem: [
        {
          label: '第一節 Stanza I',
          recite: "Sous le pont Mirabeau coule la Seine\nEt nos amours\nFaut-il qu'il m'en souvienne\nLa joie venait toujours après la peine",
          orig: "Sous le pont Mirabeau coule la Seine\nEt nos amours\nFaut-il qu'il m'en souvienne\nLa joie venait toujours après la peine",
          zh: '米拉波橋下塞納河流淌／還有我們的愛情／難道我還須記起／歡樂總在痛苦之後來到',
          en: 'Under the Mirabeau Bridge flows the Seine / And our loves / Must I remember it / Joy always came after pain',
          note: '以塞納河的永恆流動對照愛情消逝，「歡樂總在痛苦之後來到」在回憶中顯得格外酸楚。'
        },
        {
          label: '疊句 Refrain',
          recite: "Vienne la nuit sonne l'heure\nLes jours s'en vont je demeure",
          orig: "Vienne la nuit sonne l'heure\nLes jours s'en vont je demeure",
          zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
          en: 'Let night come, let the hour strike / The days go by, I remain',
          note: '全詩核心母題：時間如水逝去，唯有抒情主體「我」孤獨凝固於原地。'
        },
        {
          label: '第二節 Stanza II',
          recite: "Les mains dans les mains restons face à face\nTandis que sous\nLe pont de nos bras passe\nDes éternels regards l'onde si lasse",
          orig: "Les mains dans les mains restons face à face\nTandis que sous\nLe pont de nos bras passe\nDes éternels regards l'onde si lasse",
          zh: '手挽著手面對面站著／而在我們手臂搭成的橋下／流過永恆凝視的疲憊波浪',
          en: 'Hand in hand let us stand face to face / While beneath the bridge of our arms / Passes the weary wave of eternal gazes',
          note: '將戀人相握的雙臂比喻為另一座「橋」，情意看似堅固，視線卻已疲憊。'
        },
        {
          label: '第三節 Stanza III',
          recite: "L'amour s'en va comme cette eau courante\nL'amour s'en va\nComme la vie est lente\nEt comme l'Espérance est violente",
          orig: "L'amour s'en va comme cette eau courante\nL'amour s'en va\nComme la vie est lente\nEt comme l'Espérance est violente",
          zh: '愛情像這流水一樣逝去／愛情逝去／生命多麼緩慢／希望多麼激烈',
          en: 'Love goes away like this flowing water / Love goes away / How slow life is / And how violent Hope is',
          note: '生命的「緩慢（lente）」與希望的「激烈（violente）」形成尖銳張力。'
        },
        {
          label: '第四節 Stanza IV',
          recite: "Passent les jours et passent les semaines\nNi temps passé\nNi les amours reviennent\nSous le pont Mirabeau coule la Seine",
          orig: "Passent les jours et passent les semaines\nNi temps passé\nNi les amours reviennent\nSous le pont Mirabeau coule la Seine",
          zh: '日復一日，週復一週／過去的時間／還有愛情都不再回來／米拉波橋下塞納河流淌',
          en: 'The days pass and the weeks pass / Neither time past / Nor loves return / Under the Mirabeau Bridge flows the Seine',
          note: '末句重回首句「米拉波橋下塞納河流淌」，形成首尾迴環的水流意象。'
        }
      ],
      historyFacts: [
        {
          fact: '《米拉波橋》於 1912 年 2 月發表，正值阿波利奈爾與畫家瑪麗·羅蘭珊五年戀情告終前後；1913 年收入《醇酒集》（Alcools）。',
          fantasy: '遊戲中塞納河水因午夜鐘聲倒流、手稿散落成四段時間結界，象徵失戀瞬間凝固的心境。'
        },
        {
          fact: '《醇酒集》出版前夕，阿波利奈爾在清樣階段毅然刪除全書所有標點符號，讓詩行靠呼吸與節奏自然流動。',
          fantasy: '第三幕出現「審查暗影」，玩家必須靠連段或必殺技打破規訓，呼應這場詩學革命。'
        },
        {
          fact: '1873 年 7 月保羅·魏爾倫於布魯塞爾開槍射傷亞瑟·蘭波，導致兩人決裂並使魏爾倫入獄兩年。',
          fantasy: '第二幕將這場悲劇具象化為「執念結晶」，考驗玩家克制不傷害詩人、純粹化解執念。'
        },
        {
          fact: '1917 年阿波利奈爾首創「超現實主義」一詞；1918 年 11 月 9 日（一戰停戰前兩天）因流感併發戰傷早逝。',
          fantasy: '遊戲讓布勒東在 1924 年超現實結界向這位前輩致意，終章並以《下雨了》（Il pleut）斜向字母雨作結。'
        }
      ],
      acts: [
        {
          id: 'act1',
          name: '第一幕：米拉波橋獨白與左岸憂鬱之影',
          subTitle: '阿波利奈爾 × 波德萊爾',
          verseHint: 'La joie venait toujours après la peine · 歡樂總在痛苦之後來到',
          objectiveSummary: '守護驅散戰：保護場中央的波德萊爾 40 秒，或驅散 10 隻催狂魔般的「憂鬱之影」（勿被打斷 3 次）。',
          stageImg: 'assets/stages/baudelaire_paris_arcades.jpg',
          castIds: ['baudelaire'],
          intro: [
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '獨白 · 1912 巴黎米拉波橋',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 420, facing: 1 }],
              orig: "Sous le pont Mirabeau coule la Seine / Et nos amours / Faut-il qu'il m'en souvienne / La joie venait toujours après la peine",
              zh: '米拉波橋下塞納河流淌／還有我們的愛情／難道我還須記起／歡樂總在痛苦之後來到',
              en: 'Under the Mirabeau Bridge flows the Seine / And our loves / Must I remember it / Joy always came after pain',
              narration: '細雨落在橋欄上。你獨自站在米拉波橋中央低聲唸詩——忽然午夜鐘聲凝固，塞納河水倒流，把《醇酒集》手稿捲入墨色結界！'
            },
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '獨白 · 瑪麗·羅蘭珊的背影',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 460, facing: 1 }],
              orig: 'Faut-il qu’il m’en souvienne / La joie venait toujours après la peine',
              zh: '難道我還須記起／歡樂總在痛苦之後來到',
              en: 'Must I still remember it / Joy always came after pain',
              narration: '五年戀情散盡，風衣口袋裡還留著半張未寄出的戲票。如果連《醇酒集》的手稿也沉進塞納河底，還有誰替這座橋記住愛過的人？'
            },
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '獨白 · 踏入 1860s 左岸灰霧',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/baudelaire_paris_arcades.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 340, facing: 1 }, { id: 'baudelaire', x: 860, facing: -1 }],
              orig: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '霧氣散開，前方站著正俯身書寫的夏爾·波德萊爾。四周卻緩緩浮現披著破爛黑斗篷的「憂鬱之影」……'
            },
            {
              speaker: '夏爾·波德萊爾',
              role: '詩人互動 · 驅散憂鬱之影',
              portrait: 'assets/portraits/baudelaire.jpg',
              stage: 'assets/stages/baudelaire_paris_arcades.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 340, facing: 1 }, { id: 'baudelaire', x: 640, facing: -1 }],
              previewWraiths: 'dementor',
              orig: 'La joie venait toujours après la peine',
              zh: '歡樂總在痛苦之後來到',
              en: 'Joy always came after pain',
              narration: '波德萊爾頭也不抬：「年輕人，如果不想被這群低語『徒勞』的黑影吞沒，就在我寫完這首詩前替我把它們趕走吧。」'
            }
          ],
          mission: {
            type: 'seine_catch',
            gimmickTag: '📜 塞納河撈詩・手稿追捕',
            objectiveZh: '接住 8 頁飄落的金色法文手稿（同時揮擊驅散搶稿的憂鬱暗影，避開暗紅雜訊）',
            objectiveEn: 'Catch 8 falling Golden Manuscript Pages while batting away Spleen Wraiths',
            allyId: 'baudelaire',
            allyName: '波德萊爾',
            enemyLabel: '憂鬱暗影',
            targetPages: 8,
            pageWords: ['Sous le pont', 'La Seine', 'Nos amours', 'La joie', 'La peine', 'Vienne la nuit', "Sonne l'heure", 'Je demeure']
          },
          outro: [
            {
              speaker: '夏爾·波德萊爾',
              role: '互動 · 取回第一段手稿',
              portrait: 'assets/portraits/baudelaire.jpg',
              stage: 'assets/stages/baudelaire_paris_arcades.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 420, facing: 1 }, { id: 'baudelaire', x: 760, facing: -1 }],
              orig: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '波德萊爾冷笑一聲，把第一頁沾著酒氣的手稿遞給你：「你把痛苦寫得太溫柔了，但流水確實比嘆息誠實。」'
            }
          ]
        },
        {
          id: 'act2',
          name: '第二幕：布魯塞爾的槍聲',
          subTitle: '魏爾倫 × 蘭波 · 零殺傷破障',
          verseHint: "Les mains dans les mains restons face à face · 手挽著手面對面站著",
          objectiveSummary: '零殺傷破障戰：不可擊倒魏爾倫或蘭波！擊碎 3 顆紅色「執念結晶」，並防禦（S / ↓）擋下 3 次衝擊波。',
          stageImg: 'assets/stages/verlaine_stage.jpg',
          castIds: ['verlaine', 'rimbaud'],
          intro: [
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '獨白 · 1873 布魯塞爾雨夜',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/verlaine_stage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 260, facing: 1 }, { id: 'verlaine', x: 720, facing: -1 }, { id: 'rimbaud', x: 960, facing: -1 }],
              orig: "Les mains dans les mains restons face à face / Tandis que sous le pont de nos bras passe / Des éternels regards l'onde si lasse",
              zh: '手挽著手面對面站著／而在我們手臂搭成的橋下／流過永恆凝視的疲憊波浪',
              en: 'Hand in hand let us stand face to face / While beneath the bridge of our arms passes the weary wave of eternal gazes',
              narration: '雨夜中魏爾倫與蘭波正被半空的赤紅「執念結晶」束縛，歷史上那聲槍響不斷重演——切勿傷害他們，擊碎結晶並防禦震波！'
            },
            {
              speaker: '保羅·魏爾倫 & 亞瑟·蘭波',
              role: '互動 · 音樂先於一切',
              portrait: 'assets/portraits/verlaine.jpg',
              stage: 'assets/stages/verlaine_stage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 260, facing: 1 }, { id: 'verlaine', x: 720, facing: -1 }, { id: 'rimbaud', x: 960, facing: -1 }],
              orig: 'De la musique avant toute chose',
              zh: '音樂先於一切——卻偏偏被佔有慾撕裂',
              en: 'Music above all else—yet torn apart by jealousy',
              narration: '蘭波冷冷望著地上的煙硝：「詩人不該用鎖鏈去拴住風。」按下 S/↓ 防禦將子彈彈回三顆赤紅執念結晶，替兩人解開死結！'
            }
          ],
          mission: {
            type: 'parry_duel',
            gimmickTag: '🛡️ 布魯塞爾彈反・以彈破核',
            objectiveZh: '按 S/↓ 防禦或揮擊彈反執念子彈，將子彈反彈擊碎 3 顆槍聲結晶（亦可跳斬結晶，勿傷兩位詩人）',
            objectiveEn: 'Parry/reflect bullets with Block (S/↓) or Slash into the 3 Obsession Crystals',
            crystalLabel: '槍聲執念結晶',
            targetCrystals: 3,
            poetPair: [
              { id: 'verlaine', name: '魏爾倫' },
              { id: 'rimbaud', name: '蘭波' }
            ]
          },
          outro: [
            {
              speaker: '保羅·魏爾倫 & 亞瑟·蘭波',
              role: '互動 · 取回第二段手稿',
              portrait: 'assets/portraits/verlaine.jpg',
              stage: 'assets/stages/verlaine_stage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 340, facing: 1 }, { id: 'verlaine', x: 700, facing: -1 }, { id: 'rimbaud', x: 940, facing: -1 }],
              orig: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '結晶碎成細雨。蘭波向遠方轉身，魏爾倫緩緩垂下手。你明白了「手臂搭成的橋留不住河水」，取回第二段手稿。'
            }
          ]
        },
        {
          id: 'act3',
          name: '第三幕：未來夢境與審查暗影',
          subTitle: '阿波利奈爾 × 安德烈·布勒東',
          verseHint: "Et comme l'Espérance est violente · 希望多麼激烈",
          objectiveSummary: '詩藝連段試煉：審查暗影免疫單發普攻！請用必殺技（L / F）、大絕招，或 5 Hit 連段擊破 8 隻「審查暗影」。',
          stageImg: 'assets/stages/breton_paris_surreal_passage.jpg',
          castIds: ['andre_breton'],
          intro: [
            {
              speaker: '安德烈·布勒東',
              role: '詩人互動 · 1924 超現實走廊',
              portrait: 'assets/portraits/andre_breton.jpg',
              stage: 'assets/stages/breton_paris_surreal_passage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 360, facing: 1 }, { id: 'andre_breton', x: 860, facing: -1 }],
              previewWraiths: 'censor',
              orig: "L'amour s'en va comme cette eau courante / Comme la vie est lente / Et comme l'Espérance est violente",
              zh: '愛情像這流水一樣逝去／生命多麼緩慢／希望多麼激烈',
              en: 'Love goes away like this flowing water / How slow life is / And how violent Hope is',
              narration: '布勒東向你致意：「前輩，你發明的『超現實主義』正在未來燃燒——用破格的連段與必殺技，撕碎這些想刪光無標點詩的審查暗影！」'
            },
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '獨白 · 抹去所有標點符號',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/breton_paris_surreal_passage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 360, facing: 1 }, { id: 'andre_breton', x: 860, facing: -1 }],
              previewWraiths: 'censor',
              orig: 'Et comme l’Espérance est violente',
              zh: '在無重力的夢境裡，逗號與句號都留不住希望',
              en: 'In weightless dreams, neither commas nor periods can cage hope',
              narration: '這條走廊重力只有尋常的一半！躍上浮空詩石階、打出連段或把審查官挑飛至空中，讓它們化作漫天字母雨！'
            }
          ],
          mission: {
            type: 'calligramme_rain',
            gimmickTag: '🌀 超現實反重力・浮空字母雨',
            objectiveZh: '低重力跳台＋雙段跳！將 8 名刻板審查官打浮空，或以必殺／4連段震碎成法文字母雨',
            objectiveEn: 'Low-gravity surreal arena! Launch & shatter 8 Censors via Air Hits, Specials, or 4+ Combos',
            enemyLabel: '規訓審查官',
            targetKills: 8
          },
          outro: [
            {
              speaker: '安德烈·布勒東',
              role: '互動 · 取回第三段手稿',
              portrait: 'assets/portraits/andre_breton.jpg',
              stage: 'assets/stages/breton_paris_surreal_passage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 400, facing: 1 }, { id: 'andre_breton', x: 820, facing: -1 }],
              orig: "Comme la vie est lente / Et comme l'Espérance est violente",
              zh: '生命多麼緩慢／希望多麼激烈',
              en: 'How slow life is / And how violent Hope is',
              narration: '審查暗影散為紙屑。你笑著抹去《醇酒集》所有標點，帶著第三段手稿重返 1912 年的橋上！'
            }
          ]
        },
        {
          id: 'act4',
          name: '終章：午夜十二響',
          subTitle: '米拉波橋上的「另一個自己」',
          verseHint: "Passent les jours et passent les semaines · 日復一日，週復一週",
          objectiveSummary: '1v1 詩藝決戰：擊敗「不願放手的阿波利奈爾」。每 12 秒鐘聲潮汐推開雙方並補充 +20% 氣槽！',
          stageImg: 'assets/stages/guillaume_apollinaire_stage.jpg',
          castIds: ['guillaume_apollinaire'],
          intro: [
            {
              speaker: '執念殘影（另一個自己）',
              role: '終章對峙 · 午夜米拉波橋',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 340, facing: 1 }, { id: 'guillaume_apollinaire', x: 920, facing: -1, shadow: true }],
              orig: "Passent les jours et passent les semaines / Ni temps passé / Ni les amours reviennent / Sous le pont Mirabeau coule la Seine",
              zh: '日復一日，週復一週／過去的時間／還有愛情都不再回來／米拉波橋下塞納河流淌',
              en: 'The days pass and the weeks pass / Neither time past / Nor loves return / Under the Mirabeau Bridge flows the Seine',
              narration: '橋的另一端站著由未寄情書凝結的自己。戰勝執念，讓塞納河水重新向前流淌！'
            }
          ],
          mission: {
            type: 'boss_mirabeau',
            gimmickTag: '🕰️ 午夜十二響・時間靜止環',
            objectiveZh: '與「不願放手的殘影」1v1 決戰！每 10 秒鐘響出現金色靜止環，站入光環免受倒流並 +35% 氣槽',
            objectiveEn: '1v1 Duel! Step into the Golden Time-Anchor Ring before the Seine tide strikes for +35% POW',
            bossId: 'guillaume_apollinaire',
            bossLabel: '不願放手的殘影'
          },
          outro: [
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '尾聲獨白 · 天亮前的疊句',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              actors: [{ id: 'guillaume_apollinaire', x: 640, facing: 1 }],
              orig: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '殘影化作《下雨了》的斜向法文字母雨消散於晨曦。塞納河恢復順流，你已解鎖「米拉波橋行者」稱號與全詩賞析卡！'
            }
          ]
        }
      ]
    },

    // STORY 2: 《長安月下》
    {
      id: 'changan_moon',
      titleZh: '長安月下',
      titleSub: 'Under the Chang’an Moon · 粵語詩韻篇',
      reciteLang: 'zh-HK',
      voiceGender: 'male',
      reciteBtnLabel: '🔊 重聽粵語朗誦 / Replay Cantonese',
      heroId: 'libai',
      heroShort: '李白',
      heroPortrait: 'assets/portraits/libai.jpg',
      heroStage: 'assets/stages/changan.jpg',
      bgm: 'assets/bgm/jiangnan_guzheng.mp3',
      rewardTitle: '青蓮劍仙',
      atmosphere: 'moon',
      poemAuthorMeta: '作者：李白 (701–762) · 《月下獨酌》《將進酒》 · 天寶三載（744年）長安—梁宋紀遊',
      summaryZh: '天寶三載春，李白在長安酒肆月下獨白，與杜甫、高適把酒互動，以醉劍詩氣驅散黑霧般的「仕途幻影」與官場執念。',
      fullPoem: [
        {
          label: '《月下獨酌》其一（上）',
          recite: '花間一壺酒，獨酌無相親。舉杯邀明月，對影成三人。',
          orig: '花間一壺酒，獨酌無相親。／舉杯邀明月，對影成三人。',
          zh: '花叢中擺一壺美酒，獨自斟飲沒有親友相伴；舉杯邀請明月，加上自己的影子，便成三人對飲。',
          en: 'A pot of wine among the flowers, drinking alone / I raise my cup to invite the bright moon; with my shadow we make three.',
          note: '以寂寞之境寫出奇想：孤獨到極處，反而化作天地與自我同歡的浪漫場面。'
        },
        {
          label: '《月下獨酌》其一（下）',
          recite: '月既不解飲，影徒隨我身。暫伴月將影，行樂須及春。',
          orig: '月既不解飲，影徒隨我身。／暫伴月將影，行樂須及春。',
          zh: '明月既然不懂飲酒，影子也只是徒然相隨；權且以月影為伴，趁春光正盛及時行樂。',
          en: 'The moon knows nothing of drinking, my shadow only trails my frame / Yet I take them as friends—rejoice while spring remains.',
          note: '明知月影無知仍選擇豪放瀟灑，是李白最深沉的自我寬解。'
        },
        {
          label: '《將進酒》核心章句',
          recite: '天生我材必有用，千金散盡還復來。烹羊宰牛且為樂，會須一飲三百杯。',
          orig: '天生我材必有用，千金散盡還復來。／烹羊宰牛且為樂，會須一飲三百杯。',
          zh: '上天造就我的才華必有用處，千金散盡還會再來；姑且痛快設宴作樂，這一回定要連飲三百杯！',
          en: 'Heaven made my talents for a purpose; a thousand gold pieces spent will return again!',
          note: '以極度自信對抗政治失意，成為千古傳誦的盛唐最強音。'
        },
        {
          label: '杜甫贈李白《飲中八仙歌》',
          recite: '李白斗酒詩百篇，長安市上酒家眠。天子呼來不上船，自稱臣是酒中仙。',
          orig: '李白斗酒詩百篇，長安市上酒家眠。／天子呼來不上船，自稱臣是酒中仙。',
          zh: '李白飲盡一斗酒能寫百篇佳作，醉眠長安酒肆；縱然天子召見也不急著登船，自稱「臣是酒中仙」。',
          en: 'Li Bai writes a hundred poems to a gallon of wine, sleeping in Chang’an taverns.',
          note: '杜甫凝鍊出李白狂傲不羈的傳奇形象，見證兩人深厚知交。'
        }
      ],
      historyFacts: [
        {
          fact: '天寶三載（744年）李白「賜金放還」離開長安，同年與杜甫相遇，隨後兩人與高適同遊梁宋登吹台、賦詩飲酒。',
          fantasy: '故事把朝堂流言化作催狂魔般的「仕途幻影」，讓三位盛唐詩人在酒肆與月夜並肩破除心魔。'
        },
        {
          fact: '高適此時尚未發跡，杜甫亦未經安史之亂，三人梁宋同遊被譽為唐代文學史上最璀璨的群星相會。',
          fantasy: '第二幕考驗玩家在梁宋風雪中不傷摯友、純粹擊碎對權位的虛妄結晶。'
        }
      ],
      acts: [
        {
          id: 'changan_act1',
          name: '第一幕：長安酒肆與仕途幻影',
          subTitle: '李白 × 杜甫',
          verseHint: '李白斗酒詩百篇，長安市上酒家眠',
          objectiveSummary: '守護驅散戰：保護酒肆中的杜甫 40 秒，或驅散 10 隻「仕途幻影」（勿讓他被打斷 3 次）。',
          stageImg: 'assets/stages/changan.jpg',
          intro: [
            {
              speaker: '李白',
              role: '獨白 · 天寶三載 長安酒肆',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/changan.jpg',
              actors: [{ id: 'libai', x: 380, facing: 1 }, { id: 'dufu', x: 840, facing: -1 }],
              previewWraiths: 'dementor',
              orig: '花間一壺酒，獨酌無相親。／舉杯邀明月，對影成三人。',
              zh: '花間一壺酒，獨酌無相親。舉杯邀明月，對影成三人。',
              en: 'A pot of wine among the flowers; raising my cup to the moon, with my shadow we make three.',
              narration: '李白醉步踏入長安酒肆，卻見窗外湧進一群如黑霧幽魂的「仕途幻影」朝正在題詩的杜甫撲去！'
            },
            {
              speaker: '杜甫',
              role: '互動 · 飲中八仙之首',
              portrait: 'assets/portraits/dufu.jpg',
              stage: 'assets/stages/changan.jpg',
              actors: [{ id: 'libai', x: 380, facing: 1 }, { id: 'dufu', x: 840, facing: -1 }],
              orig: '天子呼來不上船，自稱臣是酒中仙。',
              zh: '天子呼來不上船，自稱臣是酒中仙。',
              en: 'Summoned by the Emperor he boards not the royal boat, calling himself an Immortal of Wine.',
              narration: '杜甫指著半空飄落的碧玉酒壺笑道：「太白兄，接住玉壺保持五分醉意，你的青蓮劍氣才會化實為龍——但小心別誤接紅印『俗世官印』！」'
            }
          ],
          mission: {
            type: 'wine_rhythm',
            gimmickTag: '🍶 斗酒詩百篇・醉意劍氣槽',
            objectiveZh: '接取玉壺維持「醉意 50–100%」釋放超大青蓮劍氣！滿醉無敵 6 秒，斬破 12 隻俗吏暗影',
            objectiveEn: 'Drink Jade Wine Gourds to keep Drunk Meter 50–100% for massive Sword Waves & clear 12 Wraiths',
            allyId: 'dufu',
            allyName: '杜甫',
            enemyLabel: '俗吏暗影',
            targetKills: 12
          },
          outro: [
            {
              speaker: '杜甫',
              role: '互動 · 相約梁宋',
              portrait: 'assets/portraits/dufu.jpg',
              stage: 'assets/stages/dufu_cottage.jpg',
              actors: [{ id: 'libai', x: 420, facing: 1 }, { id: 'dufu', x: 780, facing: -1 }],
              orig: '李白斗酒詩百篇，長安市上酒家眠。',
              zh: '李白斗酒詩百篇，長安市上酒家眠。',
              en: 'Li Bai writes a hundred poems to a gallon of wine, sleeping in the taverns of Chang’an.',
              narration: '杜甫拱手一笑：「太白兄劍氣如酒，流言焉能沾身？不如同赴梁宋，與高適兄把酒登高！」'
            }
          ]
        },
        {
          id: 'changan_act2',
          name: '第二幕：梁宋登高',
          subTitle: '李白 × 杜甫 × 高適',
          verseHint: '天生我材必有用，千金散盡還復來',
          objectiveSummary: '零殺傷破障戰：不可傷及杜甫或高適！擊碎 3 顆紅色「功名結晶」，並防禦（S / ↓）接下 3 次俗世波。',
          stageImg: 'assets/stages/gao_yumen.jpg',
          intro: [
            {
              speaker: '高適 & 杜甫',
              role: '互動 · 梁宋吹台',
              portrait: 'assets/portraits/gao_shi.jpg',
              stage: 'assets/stages/gao_yumen.jpg',
              actors: [{ id: 'libai', x: 260, facing: 1 }, { id: 'dufu', x: 720, facing: -1 }, { id: 'gao_shi', x: 960, facing: -1 }],
              orig: '天生我材必有用，千金散盡還復來。',
              zh: '天生我材必有用，千金散盡還復來。',
              en: 'Heaven has made my talents for a purpose; a thousand gold pieces spent will return.',
              narration: '梁宋風雪間浮現「功名執念結晶」，切勿傷到兩位知交，揮劍擊碎結晶並以防禦化解衝擊波！'
            },
            {
              speaker: '高適',
              role: '互動 · 飛花對詩破心障',
              portrait: 'assets/portraits/gao_shi.jpg',
              stage: 'assets/stages/gao_yumen.jpg',
              actors: [{ id: 'libai', x: 260, facing: 1 }, { id: 'dufu', x: 720, facing: -1 }, { id: 'gao_shi', x: 960, facing: -1 }],
              orig: '莫愁前路無知己，天下誰人不識君。',
              zh: '以詩相和，方知天地之大',
              en: 'Answer verse with verse, and know the vastness of heaven and earth',
              narration: '吹台狂風捲起古詩牌匾！看準上方空缺，跳上石階揮劍或發劍氣擊中正確詩牌，五道詩雷便能劈開長安迷障！'
            }
          ],
          mission: {
            type: 'feihua_duel',
            gimmickTag: '⚡ 曲江飛花令・動作對詩破邪',
            objectiveZh: '看上方唐詩空缺，跳斬或以劍氣(L/F)射中正確的發光詩牌！答對 5 題引動全屏雷電破除心障',
            objectiveEn: 'Read the Tang verse blank above & slash/shoot the correct floating Poetry Plaque 5 times!',
            targetAnswers: 5,
            poetPair: [
              { id: 'gao_shi', name: '高適' },
              { id: 'dufu', name: '杜甫' }
            ],
            questions: [
              { verse: '舉頭望＿＿，低頭思故鄉', ans: '明月', decoys: ['浮雲', '長河'] },
              { verse: '黃河之水＿＿來，奔流到海不復回', ans: '天上', decoys: ['雪山', '雲間'] },
              { verse: '天生我材＿＿用，千金散盡還復來', ans: '必有', decoys: ['何所', '豈無'] },
              { verse: '桃花潭水深＿＿，不及汪倫送我情', ans: '千尺', decoys: ['萬丈', '百尋'] },
              { verse: '兩岸猿聲啼不住，輕舟已過＿＿山', ans: '萬重', decoys: ['千疊', '九重'] },
              { verse: '孤帆遠影碧空盡，唯見＿＿天際流', ans: '長江', decoys: ['黃河', '湘水'] },
              { verse: '抽刀斷水水更流，舉杯銷愁＿＿更愁', ans: '愁', decoys: ['酒', '夜'] }
            ]
          },
          outro: [
            {
              speaker: '高適',
              role: '互動 · 莫愁前路',
              portrait: 'assets/portraits/gao_shi.jpg',
              stage: 'assets/stages/gao_yumen.jpg',
              actors: [{ id: 'libai', x: 380, facing: 1 }, { id: 'gao_shi', x: 820, facing: -1 }],
              orig: '莫愁前路無知己，天下誰人不識君。',
              zh: '莫愁前路無知己，天下誰人不識君。',
              en: 'Worry not that you lack kindred spirits ahead; who under heaven does not know your name?',
              narration: '結晶碎裂，三人對天長嘯，約定以詩名傳千古。'
            }
          ]
        },
        {
          id: 'changan_act3',
          name: '第三幕：曲江詩宴',
          subTitle: '破除「僵化暗影」',
          verseHint: '會須一飲三百杯！',
          objectiveSummary: '詩藝連段試煉：僵化暗影無視單發普攻！用必殺技（L / F）、大絕招，或 5 Hit 連段擊破 8 隻「僵化暗影」。',
          stageImg: 'assets/stages/lu_zhaolin_changan_vermilion.jpg',
          intro: [
            {
              speaker: '李白',
              role: '獨白 · 朱雀門外',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/lu_zhaolin_changan_vermilion.jpg',
              actors: [{ id: 'libai', x: 420, facing: 1 }],
              previewWraiths: 'censor',
              orig: '烹羊宰牛且為樂，會須一飲三百杯。',
              zh: '烹羊宰牛且為樂，會須一飲三百杯。',
              en: 'Let us feast and make merry; we must drink three hundred cups tonight!',
              narration: '陳腐宮廷舊規化作幽影撲來——施展奔放連段與必殺墨浪，粉碎一切枷鎖！'
            }
          ],
          mission: {
            type: 'sword_lanterns',
            gimmickTag: '🏮 元宵千燈陣・飛簷點燈連線',
            objectiveZh: '踩上唐風屋檐雙段跳，揮劍同時點亮 6 盞長安詩燈連成金色星陣（小心風影吹熄燈火！）',
            objectiveEn: 'Leap across Tang rooftops and light all 6 Chang’an Lanterns simultaneously to form a star array',
            enemyLabel: '長安風影',
            targetLanterns: 6
          },
          outro: [
            {
              speaker: '李白',
              role: '獨白 · 開心顏',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/lu_zhaolin_changan_vermilion.jpg',
              actors: [{ id: 'libai', x: 600, facing: 1 }],
              orig: '安能摧眉折腰事權貴，使我不得開心顏！',
              zh: '安能摧眉折腰事權貴，使我不得開心顏！',
              en: 'How could I bow and scrape before the mighty, robbing myself of a joyful face!',
              narration: '最後一道關卡，是長安月下那個身穿官袍的執念殘影。'
            }
          ]
        },
        {
          id: 'changan_act4',
          name: '終章：月下獨酌',
          subTitle: '對決「官袍執念李白」',
          verseHint: '舉杯邀明月，對影成三人',
          objectiveSummary: '1v1 劍詩決戰：擊敗「官袍執念李白」。每 12 秒「清酒明月潮」推開雙方並補充 +20% 氣槽！',
          stageImg: 'assets/stages/changan.jpg',
          intro: [
            {
              speaker: '官袍執念李白',
              role: '終章對峙 · 深夜長安',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/changan.jpg',
              actors: [{ id: 'libai', x: 340, facing: 1 }, { id: 'libai', x: 920, facing: -1, shadow: true }],
              orig: '暫伴月將影，行樂須及春。',
              zh: '暫伴月將影，行樂須及春。',
              en: 'Take moon and shadow as companions for now; rejoice while spring remains.',
              narration: '月光把你的影子拉長，化為身穿官袍的自己。一劍斬斷虛名，歸於清風明月！'
            }
          ],
          mission: {
            type: 'boss_changan',
            gimmickTag: '🌙 水中撈月・對影成三人分身戰',
            objectiveZh: '心魔李白會施展「對影成三人」分身！認準腳下帶金色月影的真身重擊破幻，假身一碰即爆',
            objectiveEn: 'Spot the true Shadow Li Bai by the golden moon reflection beneath his feet during triple-clone phase!',
            bossId: 'libai',
            bossLabel: '功名心魔·李白'
          },
          outro: [
            {
              speaker: '李白',
              role: '尾聲獨白 · 乘風破浪',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/changan.jpg',
              actors: [{ id: 'libai', x: 640, facing: 1 }],
              orig: '花間一壺酒，獨酌無相親。／舉杯邀明月，對影成三人。',
              zh: '花間一壺酒，獨酌無相親。舉杯邀明月，對影成三人。',
              en: 'With wine among the flowers and moonlit shadows, the Poet Immortal rides into legend.',
              narration: '官袍幻影化作漫天盛唐詩字消散。你已解鎖「青蓮劍仙」稱號與粵語賞析卡！'
            }
          ]
        }
      ]
    },

    // STORY 3: 《浮城誌異》
    {
      id: 'floating_city',
      titleZh: '浮城誌異',
      titleSub: 'Chronicles of the Floating City · 粵語香港篇',
      reciteLang: 'zh-HK',
      voiceGender: 'female',
      reciteBtnLabel: '🔊 重聽粵語朗誦 / Replay Cantonese',
      heroId: 'xixi',
      heroShort: '西西',
      heroPortrait: 'assets/portraits/xixi.jpg',
      heroStage: 'assets/stages/xixi_floating_city.jpg',
      bgm: 'assets/bgm/nocturne.mp3',
      rewardTitle: '浮城摺紙師',
      atmosphere: 'paper',
      poemAuthorMeta: '作者：西西 × 也斯 × 飲江 × 崑南 × 蔡炎培 × 廖偉棠 · 致敬多元豐富的香港現代詩壇',
      summaryZh: '八十年代香港舊區與新市鎮交界，西西聯同也斯、飲江、崑南、蔡炎培、廖偉棠守護維港兩岸的記憶與想像力，把灰色推土機與空洞廣告重新變回紙飛機、記憶泡與霓虹詩行！',
      fullPoem: [
        {
          label: '西西《浮城誌異》意象選讀',
          recite: '浮城既不沉沒，也不上升，只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
          orig: '浮城既不沉沒，也不上升，／只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
          zh: '浮城既不沉沒，也不上升，只是懸在雲層之間；真正托起城市的，是普通人的雙手與記憶。',
          en: 'The floating city neither sinks nor rises—held in balance by ordinary hands and shared memory.',
          note: '西西以寓言筆法寫八十年代香港的懸浮感，蘊含溫厚的民間韌力。'
        },
        {
          label: '也斯《街巷書寫》都市感性',
          recite: '在舊樓與新牆之間，我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
          orig: '在舊樓與新牆之間，／我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
          zh: '在急促改建之間，也斯提醒我們從茶餐廳、電車與舊街招牌讀出香港的多元聲腔。',
          en: 'Between old tenements and new concrete walls, Ye Si teaches us to read Hong Kong through neon and rain.',
          note: '拒絕宏大口號，從具體生活細節守住城市靈魂。'
        },
        {
          label: '飲江《於是你沿街看》日常幽默',
          recite: '於是你沿街看，看見一隻狗在斑馬線上思考，是不是所有的路都可以過。',
          orig: '於是你沿街看，／看見生活裡微小又奇異的停頓與轉折。',
          zh: '飲江擅以日常香港粵語口語、反覆詠嘆與荒誕機智，把街市、電車與草根悲喜變成輕快又深邃的詩行。',
          en: 'Yin Jiang turns Hong Kong street speech, repetition, and gentle absurdity into luminous urban lyricism.',
          note: '《於是你沿街看風景》與《搬家》等名篇展現香港詩歌獨一無二的口語節奏感。'
        },
        {
          label: '崑南《地的門》香港現代先鋒',
          recite: '我們在鋼鐵與爵士的裂縫之間，推開屬於這座海港的第一扇現代之門。',
          orig: '我們在鋼鐵與霓虹的裂縫之間，／推開屬於這座海港的現代詩之門。',
          zh: '早於 1950–60 年代，崑南創辦《詩朵》《好望角》並寫就《地的門》，把存在主義與爵士節奏帶入香港。',
          en: 'Since the 1950s, Kun Nan brought existentialism, jazz cadence, and avant-garde daring to Hong Kong poetry.',
          note: '崑南代表香港早於半世紀前的現代主義實驗精神。'
        },
        {
          label: '蔡炎培《維港夜色與七弦琴》',
          recite: '海風吹過渡輪甲板，每一盞遠岸燈火都是一句尚未寫完的古典與新詩。',
          orig: '海風吹過渡輪甲板，／每一盞遠岸燈火都是一句未竟的詩。',
          zh: '「詩壇頑童」蔡炎培把古典格律、新聞感性與市井情義共冶一爐，瀟灑書寫香港時代變遷。',
          en: 'Choi Yan-pui fuses classical lyricism, journalistic wit, and Cantonese warmth across decades of Hong Kong verse.',
          note: '與廖偉棠、飲江、崑南、也斯、西西同台輝映，勾勒香港詩歌跨世代的熱鬧圖景。'
        }
      ],
      historyFacts: [
        {
          fact: '西西（1937–2022）與也斯（1949–2013）開拓香港城市敘事；飲江以口語幽默著稱；崑南早於 1950 年代創立現代派刊物《詩朵》；蔡炎培被譽為「香港詩壇頑童」；廖偉棠則把攝影與跨文化歷史寫入當代港詩。',
          fantasy: '遊戲集結六位香港詩人同場接力，讓推土機變回紙飛機與紙鶴，並以每位詩人的名作點亮香港文學霓虹招牌！'
        },
        {
          fact: '八十年代香港隨地鐵通車與沙田等新市鎮興建，舊式屋邨、天星碼頭與傳統士多面臨快速轉型。',
          fantasy: '關卡穿梭公屋、高空積木陣、沙田霓虹廣場與天星碼頭，用詩歌與手藝抵抗遺忘。'
        }
      ],
      acts: [
        {
          id: 'hk_act1',
          name: '第一幕：八十年代舊邨午後',
          subTitle: '西西 × 也斯 × 飲江 · 推土機變紙摺玩具',
          verseHint: '於是你沿街看，每枚紙鶴都裝得下一個下午的陽光',
          objectiveSummary: '守護轉化戰：把 10 隻「推土機暗影」打回紙鶴／紙飛機，並接住 6 顆記憶泡送回也斯身旁！',
          stageImg: 'assets/stages/hk_estate_80s.jpg',
          intro: [
            {
              speaker: '西西',
              role: '獨白 · 八十年代舊屋邨',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_estate_80s.jpg',
              actors: [{ id: 'xixi', x: 320, facing: 1 }, { id: 'yeshi', x: 660, facing: -1 }, { id: 'yin_jiang', x: 960, facing: -1 }],
              previewWraiths: 'bulldozer',
              orig: '浮城既不沉沒，也不上升，／只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              zh: '浮城既不沉沒，也不上升，只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              en: 'The floating city neither sinks nor rises, balanced by the hands and memories of its people.',
              narration: '午後屋邨天井飄進數隻灰色鋼鐵「推土機暗影」！西西微笑迎戰，對站在街角記錄日常的也斯與飲江說：且看我把它們變回紙玩具！'
            },
            {
              speaker: '飲江',
              role: '詩人互動 · 沿街看風景',
              portrait: 'assets/portraits/yin_jiang.jpg',
              stage: 'assets/stages/hk_estate_80s.jpg',
              actors: [{ id: 'xixi', x: 320, facing: 1 }, { id: 'yeshi', x: 660, facing: -1 }, { id: 'yin_jiang', x: 960, facing: -1 }],
              orig: '於是你沿街看／看著推土機也可以變成一隻不吃泥土只吃風的紙鶴',
              zh: '於是你沿街看／推土機也可以變成只吃風的紙鶴',
              en: 'So you walk down the street and watch even bulldozers fold into wind-fed paper cranes.',
              narration: '飲江笑著揮揮手裡的街市紙袋：「用重擊（K/R）或必殺（L/F）把推土機敲成紙鶴，再記得碰一下散落的『記憶泡』送回也斯身邊呀！」'
            }
          ],
          mission: {
            type: 'origami_morph',
            gimmickTag: '🦢 摺紙魔法・推土機變玩具',
            objectiveZh: '用重擊(K/R)或必殺(L/F)把 10 部灰色推土機變成摺紙玩具，並碰觸 6 顆記憶泡泡送回也斯！',
            objectiveEn: 'Morph 10 Bulldozers into Origami Toys (Heavy/Special) and bump 6 Memory Bubbles back to Ye Si!',
            allyId: 'yeshi',
            allyName: '也斯',
            enemyLabel: '推土機暗影',
            targetMorphs: 10,
            targetBubbles: 6
          },
          outro: [
            {
              speaker: '也斯 & 飲江',
              role: '互動 · 街巷筆記保全',
              portrait: 'assets/portraits/yeshi.jpg',
              stage: 'assets/stages/hk_estate_80s.jpg',
              actors: [{ id: 'xixi', x: 360, facing: 1 }, { id: 'yeshi', x: 680, facing: -1 }, { id: 'yin_jiang', x: 940, facing: -1 }],
              orig: '在舊樓與新牆之間，／我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
              zh: '在舊樓與新牆之間，我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
              en: 'Between old buildings and new walls, we relearn how to see Hong Kong in neon and rain.',
              narration: '也斯拾起地上的紙摺巴士，飲江也拍拍手：「鋼鐵只要放進香港人的詩裡，就連水泥地都會長出翅膀！」'
            }
          ]
        },
        {
          id: 'hk_act2',
          name: '第二幕：浮城積木與地的門',
          subTitle: '西西 × 崑南 · 半空石階尋物記',
          verseHint: '推開現代詩的浮空之門',
          objectiveSummary: '頂住遺忘強風，踏上浮空石階收集 7 件香港日常記憶信物！',
          stageImg: 'assets/stages/hongkong_1980.jpg',
          intro: [
            {
              speaker: '崑南',
              role: '互動 · 1950–80s 香港現代先鋒',
              portrait: 'assets/portraits/kun_nan.jpg',
              stage: 'assets/stages/hongkong_1980.jpg',
              actors: [{ id: 'xixi', x: 340, facing: 1 }, { id: 'kun_nan', x: 880, facing: -1 }],
              orig: '我們在鋼鐵與霓虹的裂縫之間，／推開屬於這座海港的現代詩之門。',
              zh: '我們在鋼鐵與霓虹的裂縫之間，推開屬於這座海港的現代詩之門。',
              en: 'Between cracks of steel and neon, we push open the modern gate of this harbour.',
              narration: '戰後香港現代派先驅崑南靠在街燈旁望著半空石階：「遺忘的強風馬上就要吹過來啦！記得吹風時按住 S/↓ 穩住下盤，跳上石階搶回七件香港信物！」'
            }
          ],
          mission: {
            type: 'sky_blocks',
            gimmickTag: '🧱 浮城石階・頂風尋回香港信物',
            objectiveZh: '踩上漂浮石階雙段跳，頂住強風（按 S/↓ 穩住身形），收集 7 枚藏著香港記憶的寶物泡泡！',
            objectiveEn: 'Leap across floating stone platforms, brace against gusts (S/↓), and collect 7 HK Memory Treasures!',
            allyId: 'kun_nan',
            allyName: '崑南',
            targetItems: 7,
            treasures: ['🚃 叮叮車票', '⛵ 舊紙船', '🔑 詩朵鑰匙', '🧸 手縫熊', '📮 舊郵票', '📷 老照片', '🎷 爵士唱片']
          },
          outro: [
            {
              speaker: '崑南 & 西西',
              role: '互動 · 老街記憶不滅',
              portrait: 'assets/portraits/kun_nan.jpg',
              stage: 'assets/stages/hongkong_1980.jpg',
              actors: [{ id: 'xixi', x: 380, facing: 1 }, { id: 'kun_nan', x: 840, facing: -1 }],
              orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
              zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
              en: 'Memory cannot be erased by bulldozers; it folds into paper cranes above Victoria Harbour.',
              narration: '七件信物齊集，老書攤、爵士樂與涼茶舖的燈光在街角重新亮起。'
            }
          ]
        },
        {
          id: 'hk_act3',
          name: '第三幕：霓虹詩招牌夜',
          subTitle: '西西 × 蔡炎培 × 廖偉棠 · 點亮六大港詩霓虹',
          verseHint: '海風吹過，每塊霓虹招牌都是一首詩！',
          objectiveSummary: '踩上浮空霓虹台或發射必殺(L/F)，點亮全場 6 塊香港詩人霓虹招牌並擊退空洞廣告影！',
          stageImg: 'assets/stages/hk_shatin_center.jpg',
          intro: [
            {
              speaker: '蔡炎培',
              role: '互動 · 詩壇頑童登場',
              portrait: 'assets/portraits/choi_yan_pui.jpg',
              stage: 'assets/stages/hk_shatin_center.jpg',
              actors: [{ id: 'xixi', x: 300, facing: 1 }, { id: 'choi_yan_pui', x: 680, facing: -1 }, { id: 'liaowei', x: 980, facing: -1 }],
              orig: '海風吹過渡輪甲板，／每一盞遠岸燈火都是一句未竟的詩。',
              zh: '海風吹過渡輪甲板，每一盞遠岸燈火都是一句未竟的詩。',
              en: 'Harbour winds sweep the ferry deck; every distant lamp is a poem still unfolding.',
              narration: '蔡炎培指著頭頂熄滅的巨型招牌大笑，身旁背著單鏡反光相機的廖偉棠也舉起鏡頭：「灰色廣告把招牌全遮黑了！我們一起把香港詩壇的六塊大招牌逐一照亮！」'
            }
          ],
          mission: {
            type: 'neon_poetry_rush',
            gimmickTag: '🌃 霓虹街坊夜・六大港詩招牌',
            objectiveZh: '跳躍揮擊或用必殺(L/F)點亮 6 塊港詩霓虹招牌（西西·也斯·飲江·崑南·蔡炎培·廖偉棠），擊碎空洞廣告影！',
            objectiveEn: 'Illuminate all 6 HK Poets Neon Signs via slashes or Specials while smashing hollow ad wraiths!',
            enemyLabel: '空洞廣告影',
            signs: ['西西·浮城', '也斯·街巷', '飲江·沿街', '崑南·地門', '蔡炎培·港夜', '廖偉棠·天台'],
            signQuotes: [
              '西西：「我城裡每扇窗都有故事」',
              '也斯：「茶室與雨夜裡的香港」',
              '飲江：「於是你沿街看風景」',
              '崑南：「推開海港現代詩之門」',
              '蔡炎培：「遠岸燈火皆為未竟詩」',
              '廖偉棠：「於天台暗房顯影港城」'
            ]
          },
          outro: [
            {
              speaker: '蔡炎培 & 廖偉棠',
              role: '互動 · 維港燈火重燃',
              portrait: 'assets/portraits/liaowei.jpg',
              stage: 'assets/stages/hk_shatin_center.jpg',
              actors: [{ id: 'xixi', x: 320, facing: 1 }, { id: 'choi_yan_pui', x: 660, facing: -1 }, { id: 'liaowei', x: 960, facing: -1 }],
              orig: '可不可以說，每一枚紙摺小船，／都裝得下一個下午的陽光與微風。',
              zh: '廖偉棠按下快門：「把這整夜不滅的港詩霓虹拍下來——我們去天星碼頭壓軸了！」',
              en: 'Liao Weitang snaps the shutter: "Let us capture this blazing Hong Kong poetry night—next stop, Star Ferry Pier!"',
              narration: '六塊港詩霓虹同時照徹沙田與九龍夜空，所有廣告黑影悄然退散。'
            }
          ]
        },
        {
          id: 'hk_act4',
          name: '終章：浮城天際·群詩合鳴',
          subTitle: '香港眾詩人 × 記憶推土機巨影',
          verseHint: '記憶不會被抹去，它摺成紙飛機飛越維港',
          objectiveSummary: '每 11 秒進入「失重漂浮」飛翔決戰！接住半空紙飛機／紙鶴，召喚也斯·飲江·崑南·蔡炎培詩氣援護重創巨影！',
          stageImg: 'assets/stages/hk_starferry_80s.jpg',
          intro: [
            {
              speaker: '西西 & 香港眾詩人',
              role: '終章集結 · 1980s 天星碼頭',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_starferry_80s.jpg',
              actors: [{ id: 'xixi', x: 240, facing: 1 }, { id: 'yeshi', x: 460, facing: 1 }, { id: 'yin_jiang', x: 660, facing: 1 }, { id: 'kun_nan', x: 840, facing: -1 }, { id: 'choi_yan_pui', x: 1030, facing: -1 }],
              orig: '浮城既不沉沒，也不上升，／只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              zh: '西西與也斯、飲江、崑南、蔡炎培並肩而立——所有被拆遷的鋼鐵執念在維港海面凝結成最終巨影！',
              en: 'Xi Xi stands beside Ye Si, Yin Jiang, Kun Nan, and Choi Yan-pui as the Harbour Phantom rises!',
              narration: '眾詩友齊聲喝道：「接住半空飛舞的紙鶴與紙飛機，我們的詩句會化作追擊光束重創推土巨影！」'
            }
          ],
          mission: {
            type: 'boss_floating',
            gimmickTag: '✈️ 顛倒浮城・香港詩壇群像援護戰',
            objectiveZh: '每 11 秒進入「失重飛翔」360° 對決！接住紙鶴召喚香港詩友彈幕援護(-16HP)，將灰色巨影摺成巨型紙飛機！',
            objectiveEn: 'Zero-G flight every 11s! Catch Origami Cranes for HK Poet Assist strikes (-16 HP) against the Concrete Phantom!',
            bossId: 'xixi',
            bossWraith: 'bulldozer',
            bossLabel: '灰色推土巨影'
          },
          outro: [
            {
              speaker: '西西 & 香港眾詩人',
              role: '尾聲大合唱 · 浮城重歸平靜',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/xixi_floating_city.jpg',
              actors: [{ id: 'xixi', x: 280, facing: 1 }, { id: 'yeshi', x: 490, facing: 1 }, { id: 'yin_jiang', x: 700, facing: 1 }, { id: 'kun_nan', x: 900, facing: -1 }, { id: 'choi_yan_pui', x: 1080, facing: -1 }],
              orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
              zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
              en: 'Paper cranes glide across the evening sky of the Floating City.',
              narration: '推土機巨影緩緩摺疊成彩紙天鵝停泊於維港水面，香港眾詩人的笑聲隨海風傳遍大街小巷。你已解鎖「浮城摺紙師」稱號與全詩賞析卡！'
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
  let viewMode = 'hub'; // hub | stage | edu
  let activeActIdx = 0;
  let voiceMuted = false;
  let bgmEl = null;
  let rafId = null;
  let audioCtx = null;
  let state = null;
  const heldKeys = {};
  const justKeys = {};
  const imgCache = {};

  function getImg(src) {
    if (!src) return null;
    if (!imgCache[src]) {
      const im = new Image();
      im.src = src;
      imgCache[src] = im;
    }
    return imgCache[src];
  }

  // Preload bespoke Dementor, Bulldozer, Crystal, Origami & all Story Props + Cast
  const WRAITH_DEMENTOR_SRC = 'assets/sprites/shadow_dementor.png?v=20261215c';
  const WRAITH_BULLDOZER_SRC = 'assets/sprites/shadow_bulldozer.png?v=20261215c';
  const CRYSTAL_PROP_SRC = 'assets/sprites/obsession_crystal.png?v=20261215e';
  const ORIGAMI_PROP_SRC = 'assets/sprites/origami_crane.png?v=20261215e';
  const MANUSCRIPT_PROP_SRC = 'assets/sprites/story_manuscript.png?v=20261215_v8';
  const PLATFORM_PROP_SRC = 'assets/sprites/story_platform.png?v=20261215_v8';
  const WINE_PROP_SRC = 'assets/sprites/story_wine_gourd.png?v=20261215_v8';
  const LANTERN_PROP_SRC = 'assets/sprites/story_lantern.png?v=20261215_v8';
  const PAPER_PLANE_PROP_SRC = 'assets/sprites/story_paper_plane.png?v=20261215_v8';
  const BUBBLE_PROP_SRC = 'assets/sprites/story_memory_bubble.png?v=20261215_v8';
  const STORY_CAST_IDS = [
    'guillaume_apollinaire', 'baudelaire', 'verlaine', 'rimbaud', 'andre_breton',
    'libai', 'dufu', 'gao_shi',
    'xixi', 'yeshi', 'yin_jiang', 'kun_nan', 'choi_yan_pui', 'liaowei'
  ];

  function preloadAllStoryProps() {
    [WRAITH_DEMENTOR_SRC, WRAITH_BULLDOZER_SRC, CRYSTAL_PROP_SRC, ORIGAMI_PROP_SRC,
     MANUSCRIPT_PROP_SRC, PLATFORM_PROP_SRC, WINE_PROP_SRC, LANTERN_PROP_SRC,
     PAPER_PLANE_PROP_SRC, BUBBLE_PROP_SRC].forEach(getImg);
    STORY_CAST_IDS.forEach(id => {
      getImg(`assets/sprites/${id}.png?v=20261219`);
      getImg(`assets/portraits/${id}.jpg?v=20261219`);
    });
  }

  function sanitizeVerseText(raw) {
    if (!raw) return '';
    let s = String(raw);
    s = s.replace(/[／/—–|·•\n]+/g, '，');
    s = s.replace(/[…~〜*#_「」『』《》〈〉【】（）()\[\]“”"❝❞★✦]+/g, ' ');
    s = s.replace(/[，,]\s*(?:[，,]\s*)+/g, '，').replace(/^[，,\s]+|[，,\s]+$/g, '').replace(/\s{2,}/g, ' ').trim();
    return /[A-Za-zÀ-ÿ\u4e00-\u9fff]/.test(s) ? s : '';
  }

  function findStrictVoice(lang, gender) {
    if (!('speechSynthesis' in window) || !speechSynthesis.getVoices) return null;
    const voices = speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    let pool = [];
    if (lang === 'fr') {
      pool = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('fr'));
    } else if (lang === 'zh-HK') {
      pool = voices.filter(v => {
        const l = (v.lang || '').toLowerCase();
        const n = v.name || '';
        return l.includes('hk') || l.startsWith('yue') || /cantonese|粵|香港/i.test(n);
      });
    } else if (lang === 'zh-CN' || lang === 'zh-TW') {
      pool = voices.filter(v => {
        const l = (v.lang || '').toLowerCase();
        const n = v.name || '';
        return l.startsWith('zh') && !l.includes('hk') && !l.startsWith('yue') && !/cantonese|粵|香港/i.test(n);
      });
    } else if (lang === 'en') {
      pool = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
    }
    if (!pool.length) return null;
    const isMaleName = n => /\b(paul|henri|thomas|remy|nicolas|daniel|claude|antoine|alain|guillaume|wanlung|danny|yunxi|yunjian|yunyang|kangkang|male|man)\b|男/i.test(n || '');
    const isFemaleName = n => /\b(denise|hortense|julie|amelie|audrey|celine|marie|hiugaai|hiumaan|tracy|sin-ji|female|woman)\b|女/i.test(n || '');
    if (gender === 'male') {
      const explicitMale = pool.find(v => isMaleName(v.name));
      if (explicitMale) return explicitMale;
      const nonFemale = pool.find(v => !isFemaleName(v.name));
      if (nonFemale) return nonFemale;
    } else if (gender === 'female') {
      const explicitFemale = pool.find(v => isFemaleName(v.name));
      if (explicitFemale) return explicitFemale;
    }
    return pool[0];
  }

  function speakVerse(text, lang) {
    if (voiceMuted || !('speechSynthesis' in window) || !text) return;
    try {
      const useLang = lang || currentStory.reciteLang;
      const gender = currentStory.voiceGender || 'male';
      const voice = findStrictVoice(useLang, gender);
      if (!voice) return;
      const clean = sanitizeVerseText(text);
      if (!clean) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = useLang === 'zh-HK' ? 0.90 : 0.92;
      u.pitch = gender === 'male' ? 0.84 : 1.04;
      u.volume = 0.9;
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
      bgmEl.volume = 0.11;
      bgmEl.play().catch(() => {});
    } catch (_) {}
  }
  function stopBgm() {
    if (bgmEl) {
      try { bgmEl.pause(); bgmEl.currentTime = 0; } catch (_) {}
      bgmEl = null;
    }
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    state = null;
  }

  function clearInputs() {
    for (const k in heldKeys) delete heldKeys[k];
    for (const k in justKeys) delete justKeys[k];
  }

  let langMode = 'both'; // 'both' | 'zh' | 'en'
  const NARRATION_EN = {
    '細雨落在橋欄上。你獨自站在米拉波橋中央低聲唸詩——忽然午夜鐘聲凝固，塞納河水倒流，把《醇酒集》手稿捲入墨色結界！':
      'Fine rain falls on the iron rail. Standing alone on Pont Mirabeau reciting verse, midnight freezes—the Seine flows backward and pulls your Alcools manuscript into an ink barrier!',
    '霧氣散開，前方站著正俯身書寫的夏爾·波德萊爾。四周卻緩緩浮現披著破爛黑斗篷的「憂鬱之影」……':
      'The mist parts to reveal Charles Baudelaire writing ahead—while tattered, hooded Spleen Wraiths drift out of the gloom around him...',
    '波德萊爾頭也不抬：「年輕人，如果不想被這群低語『徒勞』的黑影吞沒，就在我寫完這首詩前替我把它們趕走吧。」':
      'Baudelaire does not look up: "Young man, if you refuse to be swallowed by these shadows whispering futility, drive them off before I finish this poem."',
    '波德萊爾冷笑一聲，把第一頁沾著酒氣的手稿遞給你：「你把痛苦寫得太溫柔了，但流水確實比嘆息誠實。」':
      'Baudelaire smirks and hands back the first wine-stained page: "You write pain too gently—yet flowing water is indeed more honest than sighs."',
    '雨夜中魏爾倫與蘭波正被半空的赤紅「執念結晶」束縛，歷史上那聲槍響不斷重演——切勿傷害他們，擊碎結晶並防禦震波！':
      'In the Brussels rain, Verlaine and Rimbaud are bound by floating crimson Obsession Crystals repeating that fateful gunshot. Do not harm the poets—shatter the crystals and block the shockwaves!',
    '結晶碎成細雨。蘭波向遠方轉身，魏爾倫緩緩垂下手。你明白了「手臂搭成的橋留不住河水」，取回第二段手稿。':
      'The crystals dissolve into rain. Rimbaud turns toward distant sands and Verlaine lowers his hand. Understanding that a bridge of arms cannot hold back the river, you reclaim the second page.',
    '布勒東向你致意：「前輩，你發明的『超現實主義』正在未來燃燒——用破格的連段與必殺技，撕碎這些想刪光無標點詩的審查暗影！」':
      'Breton salutes you: "Master, the Surrealism you coined burns bright in the future—shatter these Censor Wraiths with Specials or 5+ Hit combos!"',
    '審查暗影散為紙屑。你笑著抹去《醇酒集》所有標點，帶著第三段手稿重返 1912 年的橋上！':
      'The censors scatter into scraps. Smiling, you erase every punctuation mark from Alcools and return to the 1912 bridge with the third manuscript.',
    '橋的另一端站著由未寄情書凝結的自己。戰勝執念，讓塞納河水重新向前流淌！':
      'At the far end of the bridge stands your own shadow forged from unsent love letters. Overcome your regret and let the Seine flow forward again!',
    '殘影化作《下雨了》的斜向法文字母雨消散於晨曦。塞納河恢復順流，你已解鎖「米拉波橋行者」稱號與全詩賞析卡！':
      'The shadow dissolves into diagonal French letter-rain (Il pleut) at dawn. The Seine flows forward again—you unlocked the "Pont Mirabeau Walker" title!',
    '李白醉步踏入長安酒肆，卻見窗外湧進一群如黑霧幽魂的「仕途幻影」朝正在題詩的杜甫撲去！':
      'Li Bai steps into a Chang’an tavern, only to see hooded Ambition Wraiths surging through the windows toward Du Fu as he composes verse!',
    '杜甫拱手一笑：「太白兄劍氣如酒，流言焉能沾身？不如同赴梁宋，與高適兄把酒登高！」':
      'Du Fu salutes with a smile: "Brother Taibai, your sword-spirit shines like wine. Let us ride east to Liang-Song and drink with Gao Shi!"',
    '梁宋風雪間浮現「功名執念結晶」，切勿傷到兩位知交，揮劍擊碎結晶並以防禦化解衝擊波！':
      'Crimson Fame Crystals materialize in the Liang-Song wind. Do not strike your friends—shatter the crystals and guard against the shockwaves!',
    '結晶碎裂，三人對天長嘯，約定以詩名傳千古。':
      'The crystals shatter; the three poets laugh to the sky, vowing their verses will echo across the ages.',
    '陳腐宮廷舊規化作幽影撲來——施展奔放連段與必殺墨浪，粉碎一切枷鎖！':
      'Rigid court dogma takes spectral form—unleash bold combos and Special ink waves to shatter every chain!',
    '最後一道關卡，是長安月下那個身穿官袍的執念殘影。':
      'One final trial remains under the Chang’an moon: your own shadow still clad in court robes.',
    '月光把你的影子拉長，化為身穿官袍的自己。一劍斬斷虛名，歸於清風明月！':
      'Moonlight stretches your shadow into an official-robed phantom. Sever worldly vanity with one stroke and return to wind and moon!',
    '官袍幻影化作漫天盛唐詩字消散。你已解鎖「青蓮劍仙」稱號與粵語賞析卡！':
      'The phantom dissolves into floating Tang calligraphy. You unlocked the "Green Lotus Sword Immortal" title!',
    '午後屋邨天井飄進數隻鋼鐵幽靈般的「推土機暗影」！西西對也斯笑道：「你繼續記錄街坊故事，我把它們通通變回紙摺玩具！」':
      'Spectral iron Bulldozer Wraiths drift into the 1980s estate courtyard! Xi Xi smiles at Ye Si: "Keep writing the neighborhood stories—I will fold them back into paper toys!"',
    '也斯拾起地上的紙摺巴士，點頭微笑：「鋼鐵只要放進你的故事裡，就重獲溫度了。」':
      'Ye Si picks up a folded paper bus and smiles: "Once steel enters your story, it regains its warmth."',
    '圍板周圍浮現 3 顆紅色「拆遷結晶」，請專心擊碎結晶並以防禦擋下推土震波！':
      'Three crimson Demolition Crystals hover above the construction hoarding. Shatter them and block the shockwaves without harming Ye Si!',
    '結晶裂成紙鶴飛散，老書攤與涼茶舖重新亮起暖黃燈光。':
      'The crystals burst into soaring paper cranes as old bookstalls and herbal tea shops glow warm once more.',
    '商場裡走出面目模糊的「複製暗影」，以想像力連段把它們統統摺成紙風車與紙船！':
      'Faceless Replica Wraiths march through the mall—use Specials or 5+ Hit combos to fold them into pinwheels and paper boats!',
    '下一站，前往維港天星碼頭！':
      'Next stop: the Star Ferry Pier along Victoria Harbour!',
    '所有被拆遷的鋼鐵執念聚成巨影——讓它見識香港故事最溫柔也最堅韌的力量！':
      'Every demolished memory condenses into a towering Bulldozer Phantom—show it the gentle resilience of Hong Kong’s stories!',
    '推土機巨影緩緩摺疊成彩紙天鵝停泊於維港水面。你已解鎖「浮城摺紙師」稱號與粵語賞析卡！':
      'The colossal phantom folds into a glowing paper swan resting on Victoria Harbour. You unlocked the "Floating City Origami Master" title!'
  };

  function ensureOverlay() {
    let el = document.getElementById('story-overlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'story-overlay';
    el.className = 'hidden';
    el.innerHTML = `
      <div class="story-head">
        <div class="story-head-title">
          <span class="story-head-badge">RPG STORY MODE</span>
          <span id="story-head-label">《${currentStory.titleZh}》· ${currentStory.titleSub}</span>
        </div>
        <div class="story-head-actions">
          <button id="story-btn-lang" class="story-btn">🌐 語言：中+EN</button>
          <button id="story-btn-hub" class="story-btn">📖 故事總覽</button>
          <button id="story-btn-edu" class="story-btn">🎓 全詩賞析</button>
          <button id="story-btn-mute" class="story-btn">🔊 語音／音樂: ON</button>
          <button id="story-btn-close" class="story-btn danger">✕ 退出 [ESC]</button>
        </div>
      </div>
      <div id="story-body" class="story-body"></div>
    `;
    document.body.appendChild(el);

    document.getElementById('story-btn-lang').addEventListener('click', () => {
      langMode = langMode === 'both' ? 'zh' : (langMode === 'zh' ? 'en' : 'both');
      const labels = { both: '🌐 語言：中+EN', zh: '🌐 語言：中文', en: '🌐 Lang: EN' };
      document.getElementById('story-btn-lang').textContent = labels[langMode];
      if (state && (state.phase === 'dialogue' || state.phase === 'outro_dialogue')) {
        showCurrentDialogue(true);
      }
    });

    document.getElementById('story-btn-close').addEventListener('click', closeStory);
    document.getElementById('story-btn-hub').addEventListener('click', () => {
      stopLoop();
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      viewMode = 'hub';
      render();
    });
    document.getElementById('story-btn-edu').addEventListener('click', () => {
      stopLoop();
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      viewMode = 'edu';
      render();
    });
    document.getElementById('story-btn-mute').addEventListener('click', () => {
      voiceMuted = !voiceMuted;
      document.getElementById('story-btn-mute').textContent = voiceMuted
        ? '🔇 原文朗誦／音樂: OFF'
        : '🔊 原文朗誦／音樂: ON';
      if (voiceMuted) {
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        stopBgm();
      } else {
        startBgm(currentStory.bgm);
      }
    });
    return el;
  }

  function selectStory(storyId) {
    const found = STORY_CATALOG.find(s => s.id === storyId);
    if (!found) return;
    stopLoop();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    currentStory = found;
    const lbl = document.getElementById('story-head-label');
    if (lbl) lbl.textContent = `《${currentStory.titleZh}》· ${currentStory.titleSub}`;
    startBgm(currentStory.bgm);
  }

  function openStory(storyId) {
    if (storyId) {
      const found = STORY_CATALOG.find(s => s.id === storyId);
      if (found) currentStory = found;
    }
    // Suspend main fighting engine & pause main BGM BEFORE opening Story Mode
    if (window.KOP_BRIDGE && window.KOP_BRIDGE.suspendForStory) {
      window.KOP_BRIDGE.suspendForStory(true);
    }
    clearInputs();
    ensureOverlay().classList.remove('hidden');
    const lbl = document.getElementById('story-head-label');
    if (lbl) lbl.textContent = `《${currentStory.titleZh}》· ${currentStory.titleSub}`;
    viewMode = 'hub';
    startBgm(currentStory.bgm);
    render();
  }

  function closeStory() {
    stopLoop();
    stopBgm();
    clearInputs();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const el = document.getElementById('story-overlay');
    if (el) el.classList.add('hidden');
    if (document.activeElement && document.activeElement.blur) {
      try { document.activeElement.blur(); } catch (_) {}
    }
    // Resume main fighting engine & BGM cleanly on next tick
    if (window.KOP_BRIDGE && window.KOP_BRIDGE.suspendForStory) {
      window.KOP_BRIDGE.suspendForStory(false);
    }
  }

  function render() {
    const body = document.getElementById('story-body');
    if (!body) return;
    if (viewMode === 'hub') renderHub(body);
    else if (viewMode === 'stage') renderStageView(body);
    else renderEdu(body);
  }

  function renderHub(body) {
    const completed = SAVE.completedActs || {};
    const cleared = Boolean(SAVE.unlockedStories && SAVE.unlockedStories[currentStory.id]);
    const doneCount = currentStory.acts.filter(a => completed[a.id]).length;
    body.innerHTML = `
      <div class="story-hub">
        <div class="story-selector-row">
          ${STORY_CATALOG.map(st => {
            const stClear = Boolean(SAVE.unlockedStories && SAVE.unlockedStories[st.id]);
            return `
              <button class="story-sel-tab ${st.id === currentStory.id ? 'active' : ''}" data-pick-story="${st.id}">
                <b>📖 《${st.titleZh}》 ${stClear ? '★' : ''}</b>
                <span>${st.heroShort} · ${st.reciteLang === 'fr' ? '法文朗誦' : '中文（粵語）朗誦'} · ${st.titleSub}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="story-hero">
          <img class="story-hero-bg" src="${currentStory.heroStage}" alt="">
          <div class="story-hero-content">
            <h2>《${currentStory.titleZh}》 <small style="font-weight:400;color:#dce3f2">${currentStory.titleSub}</small>
              ${cleared ? `<span class="story-title-pill">★ 已獲得稱號：${currentStory.rewardTitle}</span>` : ''}
            </h2>
            <div style="font-size:13px;color:#cbd5ea;margin-bottom:10px">${currentStory.summaryZh}</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
              <button id="story-start-all" class="story-btn gold">▶ 進入故事實景 (${doneCount}/${currentStory.acts.length} 幕已通關)</button>
              <button id="story-open-edu2" class="story-btn">📜 全詩朗誦 &amp; 史實 vs 想像</button>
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
                <button class="story-btn gold" data-play-act="${idx}">RPG 劇情開演 ▶</button>
                <button class="story-btn" data-skip-act="${idx}">直接開戰 ⚔️</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    body.querySelectorAll('[data-pick-story]').forEach(b => {
      b.addEventListener('click', () => {
        selectStory(b.dataset.pickStory);
        renderHub(body);
      });
    });
    document.getElementById('story-start-all').addEventListener('click', () => launchAct(0, false));
    document.getElementById('story-open-edu2').addEventListener('click', () => { viewMode = 'edu'; render(); });
    body.querySelectorAll('[data-play-act]').forEach(b => {
      b.addEventListener('click', () => launchAct(Number(b.dataset.playAct), false));
    });
    body.querySelectorAll('[data-skip-act]').forEach(b => {
      b.addEventListener('click', () => launchAct(Number(b.dataset.skipAct), true));
    });
  }

  function launchAct(idx, skipIntro) {
    activeActIdx = idx;
    viewMode = 'stage';
    render();
    initStageState(currentStory.acts[idx], skipIntro);
  }

  function renderStageView(body) {
    stopLoop();
    const act = currentStory.acts[activeActIdx];
    body.innerHTML = `
      <div class="story-stage-shell">
        <div class="story-stage-viewport">
          <div class="story-stage-hud">
            <div class="story-hud-pill">
              <div class="story-hud-obj" id="story-hud-obj">${act.name}</div>
              <div class="story-hud-sub" id="story-hud-sub">實景劇情演出中...</div>
            </div>
            <div class="story-hud-pill" style="display:flex;gap:6px">
              <button id="story-retry-btn" class="story-btn">↺ 重開此幕</button>
            </div>
          </div>

          <canvas id="story-canvas" width="${W}" height="${H}"></canvas>

          <div id="story-rpg-box" class="story-rpg-box hidden">
            <div class="story-rpg-top">
              <img id="rpg-portrait" class="story-rpg-portrait" src="" alt="">
              <div class="story-rpg-speaker">
                <b id="rpg-name"></b>
                <span id="rpg-role"></span>
              </div>
            </div>
            <div class="story-rpg-text">
              <div id="rpg-orig" class="story-sub-fr"></div>
              <div id="rpg-zh" class="story-sub-zh"></div>
              <div id="rpg-en" class="story-sub-en"></div>
              <div id="rpg-narr" class="story-sub-narration"></div>
              <div class="story-rpg-actions">
                <button id="rpg-replay" class="story-btn">${currentStory.reciteBtnLabel}</button>
                <div style="display:flex;gap:8px">
                  <button id="rpg-skip" class="story-btn">略過 ⏭</button>
                  <button id="rpg-next" class="story-btn gold">繼續 [SPACE] ▶</button>
                </div>
              </div>
            </div>
          </div>
        </div>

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

    document.getElementById('story-retry-btn').addEventListener('click', () => launchAct(activeActIdx, true));
    document.getElementById('rpg-replay').addEventListener('click', () => {
      if (state && state.dialogueQueue[state.dialogueIdx]) {
        const d = state.dialogueQueue[state.dialogueIdx];
        speakVerse(d.orig || d.zh, currentStory.reciteLang);
      }
    });
    document.getElementById('rpg-next').addEventListener('click', advanceDialogue);
    document.getElementById('rpg-skip').addEventListener('click', finishDialogue);

    body.querySelectorAll('.story-touch-btn').forEach(btn => {
      const code = btn.dataset.vkey;
      const down = (e) => { e.preventDefault(); if (!heldKeys[code]) justKeys[code] = true; heldKeys[code] = true; };
      const up = (e) => { e.preventDefault(); heldKeys[code] = false; };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
    });
  }

  // Helper: build full-scale fighter object compatible with POET_SPRITES.drawFighter
  function makeCharRecord(id) {
    if (window.POET_DATA && window.POET_DATA.charById) {
      const c = window.POET_DATA.charById(id);
      if (c) return c;
    }
    return { id, name: id, accentCol: '#ffd86b' };
  }

  function makeDrawFighter(id, x, y, facing, opts) {
    const o = opts || {};
    return {
      char: makeCharRecord(id),
      x, y, vx: o.vx || 0, vy: o.vy || 0,
      facing: facing || 1,
      onGround: y >= FLOOR - 2,
      blocking: !!o.blocking,
      crouching: false,
      hitstun: o.hitstun || 0,
      hitFlash: o.hitFlash || 0,
      rollT: o.rollT || 0,
      attack: o.attack || null,
      trail: [],
      hp: o.hp != null ? o.hp : 100,
      maxHp: o.maxHp != null ? o.maxHp : 100
    };
  }

  function initStageState(act, skipIntro) {
    const m = act.mission;
    preloadAllStoryProps();

    state = {
      act,
      type: m.type,
      phase: skipIntro ? 'play' : 'dialogue',
      dialogueQueue: skipIntro ? [] : act.intro.slice(),
      dialogueIdx: 0,
      t: 0,
      missionT: 0,
      done: false,
      failed: false,
      failReason: '',
      bgSrc: act.stageImg,
      hitstop: 0,
      shakeT: 0,
      shakeMag: 0,
      sparks: [],
      platforms: [],
      player: {
        id: currentStory.heroId,
        x: 280, y: FLOOR, vx: 0, vy: 0, dir: 1, hp: 100, maxHp: 100,
        meter: 50, blocking: false, invuln: 0, atkT: 0, atkKind: '',
        atkHitIds: new Set(), combo: 0, comboT: 0, hitstun: 0, hitFlash: 0,
        rollT: 0, jumpsLeft: 2, parryFlash: 0
      },
      enemies: [],
      crystals: [],
      projectiles: [],
      popups: [],
      letterRain: [],
      origamiToys: [],
      ambientDrops: Array.from({ length: 44 }, () => ({
        x: Math.random() * W, y: Math.random() * H, sp: 240 + Math.random() * 240
      })),
      kills: 0,
      spawnTimer: 0.7,
      crystalsBroken: 0,
      parriesDone: 0,
      bellTimer: 10,
      timeRing: null,
      tideWave: null,
      boss: null,
      clones: [],
      poets: [],
      // Story 1 Act 1: Seine Catch
      pages: [],
      pagesCaught: 0,
      pageStreak: 0,
      // Story 2 Act 1: Wine Rhythm
      drunk: 45,
      drunkFrenzyT: 0,
      wineDrops: [],
      // Story 2 Act 2: Feihua-ling Action Quiz
      quizIdx: 0,
      quizAnswered: 0,
      quizPlaques: [],
      quizFlashT: 0,
      quizLightningT: 0,
      // Story 2 Act 3: Sword Lanterns
      lanterns: [],
      // Story 3 Act 1: Origami Morph + Bubbles
      morphs: 0,
      bubbles: [],
      bubblesHome: 0,
      // Story 3 Act 2: Sky Blocks Platformer
      treasures: [],
      treasuresGot: 0,
      gustTimer: 5.5,
      gustActiveT: 0,
      gustDir: -1,
      // Story 3 Act 3: Neon Poetry Rush
      neonSigns: [],
      // Story 3 Act 4: Zero-G Floating City Boss
      zeroGT: 0,
      craneTimer: 4.5,
      craneStars: []
    };

    // Per-mechanic stage setup
    if (m.type === 'seine_catch') {
      state.player.x = W / 2;
      state.spawnTimer = 0.5;
    } else if (m.type === 'parry_duel') {
      state.crystals = [
        { id: 'c1', x: 390, y: FLOOR - 145, hp: 4, maxHp: 4, flash: 0 },
        { id: 'c2', x: 640, y: FLOOR - 195, hp: 4, maxHp: 4, flash: 0 },
        { id: 'c3', x: 890, y: FLOOR - 145, hp: 4, maxHp: 4, flash: 0 }
      ];
      const pair = m.poetPair || [];
      state.poets = [
        { id: pair[0].id, name: pair[0].name, x: 145, dir: 1 },
        { id: pair[1].id, name: pair[1].name, x: 1135, dir: -1 }
      ];
      state.player.x = 640;
      state.spawnTimer = 1.0;
    } else if (m.type === 'calligramme_rain') {
      state.platforms = [
        { x: 240, y: FLOOR - 165, w: 220, baseY: FLOOR - 165, amp: 14, spd: 1.8, ph: 0, style: 'surreal' },
        { x: 820, y: FLOOR - 165, w: 220, baseY: FLOOR - 165, amp: 14, spd: 1.8, ph: 2.1, style: 'surreal' },
        { x: 520, y: FLOOR - 290, w: 240, baseY: FLOOR - 290, amp: 18, spd: 1.4, ph: 4.2, style: 'surreal' }
      ];
    } else if (m.type === 'boss_mirabeau') {
      state.boss = {
        id: m.bossId || currentStory.heroId,
        x: 960, y: FLOOR, dir: -1, hp: 230, maxHp: 230,
        aiT: 0.6, atkT: 0, hitstun: 0, hitFlash: 0, atkDidHit: false
      };
      state.bellTimer = 10;
    } else if (m.type === 'wine_rhythm') {
      state.drunk = 55;
      state.player.x = 460;
      state.spawnTimer = 0.6;
    } else if (m.type === 'feihua_duel') {
      const pair = m.poetPair || [];
      state.poets = [
        { id: pair[0].id, name: pair[0].name, x: 145, dir: 1 },
        { id: pair[1].id, name: pair[1].name, x: 1135, dir: -1 }
      ];
      state.platforms = [
        { x: 270, y: FLOOR - 145, w: 190, baseY: FLOOR - 145, amp: 0, spd: 0, ph: 0, style: 'tang' },
        { x: 545, y: FLOOR - 145, w: 190, baseY: FLOOR - 145, amp: 0, spd: 0, ph: 0, style: 'tang' },
        { x: 820, y: FLOOR - 145, w: 190, baseY: FLOOR - 145, amp: 0, spd: 0, ph: 0, style: 'tang' }
      ];
      state.player.x = 640;
      spawnFeihuaRound();
    } else if (m.type === 'sword_lanterns') {
      state.platforms = [
        { x: 180, y: FLOOR - 150, w: 230, baseY: FLOOR - 150, amp: 0, spd: 0, ph: 0, style: 'tang' },
        { x: 525, y: FLOOR - 235, w: 230, baseY: FLOOR - 235, amp: 0, spd: 0, ph: 0, style: 'tang' },
        { x: 870, y: FLOOR - 150, w: 230, baseY: FLOOR - 150, amp: 0, spd: 0, ph: 0, style: 'tang' }
      ];
      const lCoords = [
        [210, FLOOR - 240], [420, FLOOR - 115], [640, FLOOR - 335],
        [860, FLOOR - 115], [1070, FLOOR - 240], [640, FLOOR - 125]
      ];
      state.lanterns = lCoords.map((pt, i) => ({
        id: 'L' + i, x: pt[0], y: pt[1], lit: false, litAt: 0, flash: 0
      }));
      state.spawnTimer = 1.6;
    } else if (m.type === 'boss_changan') {
      state.boss = {
        id: m.bossId || currentStory.heroId,
        x: 960, y: FLOOR, dir: -1, hp: 240, maxHp: 240,
        aiT: 0.65, atkT: 0, hitstun: 0, hitFlash: 0, atkDidHit: false
      };
      state.bellTimer = 7.5;
    } else if (m.type === 'origami_morph') {
      state.player.x = 360;
      state.spawnTimer = 1.6;
    } else if (m.type === 'sky_blocks') {
      state.platforms = [
        { x: 140, y: FLOOR - 135, w: 210, baseY: FLOOR - 135, amp: 20, spd: 1.5, ph: 0.0, style: 'block', col: '#ff70a6' },
        { x: 430, y: FLOOR - 245, w: 210, baseY: FLOOR - 245, amp: 24, spd: 1.8, ph: 1.6, style: 'block', col: '#5ce1e6' },
        { x: 740, y: FLOOR - 180, w: 210, baseY: FLOOR - 180, amp: 22, spd: 1.6, ph: 3.1, style: 'block', col: '#ffd86b' },
        { x: 960, y: FLOOR - 310, w: 210, baseY: FLOOR - 310, amp: 26, spd: 2.0, ph: 4.5, style: 'block', col: '#80ed99' }
      ];
      state.player.x = 240;
      spawnNextTreasure();
    } else if (m.type === 'neon_poetry_rush') {
      state.platforms = [
        { x: 180, y: FLOOR - 155, w: 240, baseY: FLOOR - 155, amp: 0, spd: 0, ph: 0, style: 'neon' },
        { x: 520, y: FLOOR - 255, w: 240, baseY: FLOOR - 255, amp: 0, spd: 0, ph: 0, style: 'neon' },
        { x: 860, y: FLOOR - 155, w: 240, baseY: FLOOR - 155, amp: 0, spd: 0, ph: 0, style: 'neon' }
      ];
      const names = m.signs || ['浮城書店', '肥土鎮冰室', '我城戲院', '白髮阿娥', '飛氈郵局', '象是笨蛋'];
      const colors = ['#ff5ca8', '#5ce1e6', '#ffd86b', '#80ed99', '#c084fc', '#ff9f43'];
      const coords = [
        [240, FLOOR - 250], [420, FLOOR - 115], [640, FLOOR - 355],
        [860, FLOOR - 115], [1040, FLOOR - 250], [640, FLOOR - 120]
      ];
      state.neonSigns = names.map((label, i) => ({
        id: 'N' + i, label, col: colors[i % colors.length],
        x: coords[i][0], y: coords[i][1], lit: false, flash: 0
      }));
      state.spawnTimer = 1.4;
    } else if (m.type === 'boss_floating') {
      state.boss = {
        id: m.bossId || currentStory.heroId,
        x: 960, y: FLOOR, dir: -1, hp: 250, maxHp: 250,
        aiT: 0.6, atkT: 0, hitstun: 0, hitFlash: 0, atkDidHit: false
      };
      state.bellTimer = 9;
    }

    if (state.phase === 'dialogue') showCurrentDialogue();
    else hideDialogueBox();

    let lastTs = performance.now();
    const tick = (now) => {
      if (!state) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      updateStage(dt);
      drawStage();
      for (const k in justKeys) delete justKeys[k];
      if (state) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function showCurrentDialogue(silentRefresh) {
    if (!state) return;
    const item = state.dialogueQueue[state.dialogueIdx];
    const box = document.getElementById('story-rpg-box') || document.getElementById('story-dialogue-box');
    if (!item || !box) return;
    box.classList.remove('hidden');

    if (item.stage) state.bgSrc = item.stage;

    const por = document.getElementById('rpg-portrait') || document.getElementById('sd-portrait');
    if (por) por.src = item.portrait || currentStory.heroPortrait;
    const spEl = document.getElementById('rpg-name') || document.getElementById('sd-speaker');
    if (spEl) spEl.textContent = item.speaker || '';
    const roleEl = document.getElementById('rpg-role');
    if (roleEl) roleEl.textContent = `${item.role || ''} (${state.dialogueIdx + 1}/${state.dialogueQueue.length})`;
    const origEl = document.getElementById('rpg-orig') || document.getElementById('sd-orig');
    if (origEl) origEl.textContent = item.orig ? `« ${item.orig.replace(/\n/g, ' / ')} »` : '';

    const zhEl = document.getElementById('rpg-zh') || document.getElementById('sd-zh');
    const enEl = document.getElementById('rpg-en') || document.getElementById('sd-en');
    const narrEl = document.getElementById('rpg-narr');
    const narrZh = item.narration || '';
    const narrEn = item.narrationEn || NARRATION_EN[narrZh] || item.en || '';

    if (zhEl) {
      zhEl.textContent = item.zh || '';
      zhEl.style.display = (currentStory.reciteLang === 'fr' && langMode !== 'en') ? 'block' : 'none';
    }
    if (enEl) {
      enEl.textContent = item.en || '';
      enEl.style.display = (langMode !== 'zh' && item.en) ? 'block' : 'none';
    }
    if (narrEl) {
      narrEl.textContent = langMode === 'en' ? narrEn : (langMode === 'zh' ? narrZh : (narrEn && narrEn !== narrZh ? `${narrZh} / ${narrEn}` : narrZh));
    }

    const rBtn = document.getElementById('rpg-replay') || document.getElementById('sd-recite');
    const reciteText = item.recite || item.orig || item.zh;
    if (rBtn) rBtn.style.display = reciteText ? 'inline-block' : 'none';

    const nextBtn = document.getElementById('rpg-next') || document.getElementById('sd-next');
    const isLast = state.dialogueIdx >= state.dialogueQueue.length - 1;
    if (nextBtn) {
      nextBtn.textContent = !isLast
        ? (langMode === 'en' ? 'Next [SPACE] ▶' : '繼續 [SPACE] ▶')
        : (state.phase === 'dialogue'
          ? (langMode === 'en' ? 'Start Mission [SPACE] ⚔️' : '開始任務 [SPACE] ⚔️')
          : (langMode === 'en' ? 'Next Act [SPACE] ▶' : '前往下一幕 [SPACE] ▶'));
    }

    if (!silentRefresh && reciteText) speakVerse(reciteText, currentStory.reciteLang);
  }

  function hideDialogueBox() {
    const box = document.getElementById('story-rpg-box') || document.getElementById('story-dialogue-box');
    if (box) box.classList.add('hidden');
  }

  function advanceDialogue() {
    if (!state || (state.phase !== 'dialogue' && state.phase !== 'outro_dialogue')) return;
    if (state.dialogueIdx < state.dialogueQueue.length - 1) {
      state.dialogueIdx++;
      showCurrentDialogue();
    } else {
      finishDialogue();
    }
  }

  function finishDialogue() {
    if (!state) return;
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (_) {}
    hideDialogueBox();
    if (state.phase === 'dialogue') {
      state.phase = 'play';
      state.bgSrc = state.act.stageImg;
      toneSfx(520, 0.14, 'triangle', 0.12);
    } else if (state.phase === 'outro_dialogue') {
      if (activeActIdx < currentStory.acts.length - 1) {
        launchAct(activeActIdx + 1, false);
      } else {
        viewMode = 'hub';
        stopLoop();
        render();
      }
    }
  }

  function addPopup(x, y, text, col) {
    if (!state) return;
    state.popups.push({ x, y, text, col: col || '#ffe28a', t: 1.05 });
  }

  function addSparks(x, y, col, count) {
    if (!state) return;
    const n = count || 10;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 90 + Math.random() * 260;
      state.sparks.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
        col: col || '#ffd86b', r: 2.5 + Math.random() * 3.5, life: 0.35 + Math.random() * 0.25
      });
    }
  }

  function triggerShake(mag, dur) {
    if (!state) return;
    state.shakeMag = Math.max(state.shakeMag, mag || 7);
    state.shakeT = Math.max(state.shakeT, dur || 0.16);
  }

  function keyDown(list) { return list.some(k => heldKeys[k]); }
  function keyTap(list) { return list.some(k => justKeys[k]); }

  function spawnFeihuaRound() {
    const s = state; const m = s.act.mission;
    const q = m.questions[s.quizIdx % m.questions.length];
    const opts = [
      { text: q.ans, correct: true },
      { text: q.decoys[0], correct: false },
      { text: q.decoys[1], correct: false }
    ].sort(() => Math.random() - 0.5);
    const xs = [360, 640, 920];
    s.quizPlaques = opts.map((o, i) => ({
      id: 'q' + s.quizIdx + '_' + i,
      text: o.text,
      correct: o.correct,
      x: xs[i],
      y: 120 + i * 24,
      vy: 36 + Math.random() * 14,
      flash: 0
    }));
  }

  function spawnNextTreasure() {
    const s = state; const m = s.act.mission;
    const list = m.treasures || ['🚃 叮叮車票', '⛵ 舊紙船', '🔑 書店鑰匙', '🧸 手縫熊', '📮 舊郵票', '📷 老照片'];
    if (s.treasuresGot >= list.length) return;
    const plat = s.platforms[(s.treasuresGot + 1) % s.platforms.length];
    s.treasures = [{
      label: list[s.treasuresGot],
      platIdx: (s.treasuresGot + 1) % s.platforms.length,
      x: plat.x + plat.w / 2,
      y: plat.y - 54
    }];
  }

  function updateStage(dt) {
    const s = state;
    s.t += dt;

    // Ambient atmosphere
    for (const d of s.ambientDrops) {
      d.y += d.sp * dt;
      d.x -= 55 * dt;
      if (d.y > H) { d.y = -10; d.x = Math.random() * (W + 120); }
    }
    for (const lr of s.letterRain) {
      lr.x -= 52 * dt;
      lr.y += lr.vy * dt;
      if (lr.y > H + 30) { lr.y = -20; lr.x = Math.random() * (W + 140); }
    }
    for (let i = s.sparks.length - 1; i >= 0; i--) {
      const sp = s.sparks[i];
      sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.vy += 420 * dt; sp.life -= dt;
      if (sp.life <= 0) s.sparks.splice(i, 1);
    }
    if (s.shakeT > 0) s.shakeT -= dt;

    if (s.phase !== 'play') {
      if (keyTap(['Space', 'Enter'])) advanceDialogue();
      updateHudText();
      return;
    }

    if (s.done || s.failed) {
      updateHudText();
      return;
    }

    if (s.hitstop > 0) {
      s.hitstop -= dt;
      return;
    }

    s.missionT += dt;
    const p = s.player;
    if (p.invuln > 0) p.invuln -= dt;
    if (p.hitstun > 0) p.hitstun -= dt;
    if (p.hitFlash > 0) p.hitFlash -= dt;
    if (p.rollT > 0) p.rollT -= dt;
    if (p.parryFlash > 0) p.parryFlash -= dt;
    if (p.comboT > 0) {
      p.comboT -= dt;
      if (p.comboT <= 0) p.combo = 0;
    }

    // Bobbing platforms
    for (const pl of s.platforms) {
      if (pl.amp) pl.y = pl.baseY + Math.sin(s.t * pl.spd + pl.ph) * pl.amp;
    }

    const isLowG = s.type === 'calligramme_rain';
    const isZeroG = s.type === 'boss_floating' && s.zeroGT > 0;
    const moveL = keyDown(['KeyA', 'ArrowLeft']);
    const moveR = keyDown(['KeyD', 'ArrowRight']);
    const moveU = keyDown(['KeyW', 'ArrowUp']);
    const moveD = keyDown(['KeyS', 'ArrowDown']);
    const jumpTap = keyTap(['KeyW', 'ArrowUp']);
    p.blocking = moveD && !isZeroG && p.atkT <= 0;

    if (p.hitstun <= 0 && p.atkT <= 0) {
      const spd = p.blocking ? 105 : (s.drunkFrenzyT > 0 ? 520 : 445);
      p.vx = ((moveR ? 1 : 0) - (moveL ? 1 : 0)) * spd;
      if (moveL && !moveR) p.dir = -1;
      if (moveR && !moveL) p.dir = 1;

      if (isZeroG) {
        p.vy = ((moveD ? 1 : 0) - (moveU ? 1 : 0)) * 360;
      } else if (jumpTap && p.jumpsLeft > 0) {
        p.vy = isLowG ? -680 : -800;
        p.jumpsLeft--;
        addSparks(p.x, p.y - 10, '#a8e6ff', 5);
        toneSfx(p.jumpsLeft === 1 ? 420 : 580, 0.08, 'sine', 0.08);
      }

      if (keyTap(['KeyI', 'KeyX'])) {
        p.invuln = 0.4; p.rollT = 0.3;
        p.vx = p.dir * 720;
        p.atkT = 0.24; p.atkKind = 'roll';
        addSparks(p.x, p.y - 60, '#5ce1e6', 6);
        toneSfx(520, 0.1, 'triangle', 0.09);
      } else if (keyTap(['KeyJ', 'KeyE'])) {
        p.atkT = 0.22; p.atkKind = 'light'; p.atkHitIds.clear();
        if (s.type === 'wine_rhythm' && (s.drunk >= 50 || s.drunkFrenzyT > 0)) {
          s.projectiles.push({ from: 'player', kind: 'wine_wave', x: p.x + p.dir * 65, y: p.y - 120, vx: p.dir * 780, vy: 0, dmg: 26, life: 0.9 });
        }
        toneSfx(640, 0.06, 'square', 0.07);
      } else if (keyTap(['KeyK', 'KeyR'])) {
        p.atkT = 0.34; p.atkKind = 'heavy'; p.atkHitIds.clear();
        if (s.type === 'wine_rhythm' && (s.drunk >= 50 || s.drunkFrenzyT > 0)) {
          s.projectiles.push({ from: 'player', kind: 'wine_wave', x: p.x + p.dir * 70, y: p.y - 125, vx: p.dir * 820, vy: 0, dmg: 38, life: 1.05 });
        }
        toneSfx(320, 0.11, 'sawtooth', 0.09);
      } else if (keyTap(['KeyL', 'KeyF'])) {
        p.atkT = 0.35; p.atkKind = 'special'; p.atkHitIds.clear();
        p.meter = Math.min(100, p.meter + 12);
        const aimUp = moveU ? -360 : 0;
        s.projectiles.push({ from: 'player', kind: 'special', x: p.x + p.dir * 65, y: p.y - 125, vx: p.dir * 740, vy: aimUp, dmg: 24, life: 1.3 });
        toneSfx(740, 0.14, 'triangle', 0.12);
      } else if (keyTap(['Space', 'KeyV']) && p.meter >= 100) {
        p.meter = 0;
        p.atkT = 0.54; p.atkKind = 'super'; p.atkHitIds.clear(); p.invuln = 0.7;
        s.projectiles.push({ from: 'player', kind: 'super', x: p.x + p.dir * 75, y: p.y - 135, vx: p.dir * 840, vy: 0, dmg: 58, life: 1.5 });
        addPopup(p.x, p.y - 255, 'POETIC MAX SUPER!', '#5ce1e6');
        addSparks(p.x, p.y - 120, '#5ce1e6', 20);
        triggerShake(10, 0.25);
        toneSfx(880, 0.28, 'sawtooth', 0.15);
      }
    } else if (p.atkT > 0) {
      p.atkT -= dt;
      if (p.atkKind !== 'roll') p.vx *= 0.86;
    }

    const prevY = p.y;
    p.x = Math.max(58, Math.min(W - 58, p.x + p.vx * dt));
    if (isZeroG) {
      p.y = Math.max(190, Math.min(FLOOR, p.y + p.vy * dt));
      p.jumpsLeft = 2;
    } else {
      const grav = isLowG ? 980 : 1860;
      p.vy += grav * dt;
      p.y += p.vy * dt;
      // Landing on floating platforms (drop-through if holding Down)
      if (p.vy >= 0 && !moveD) {
        for (const pl of s.platforms) {
          if (p.x >= pl.x - 16 && p.x <= pl.x + pl.w + 16 && prevY <= pl.y + 12 && p.y >= pl.y) {
            p.y = pl.y;
            p.vy = 0;
            p.jumpsLeft = 2;
          }
        }
      }
      if (p.y >= FLOOR) {
        p.y = FLOOR; p.vy = 0; p.jumpsLeft = 2;
      }
    }

    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      pr.x += pr.vx * dt;
      pr.y += (pr.vy || 0) * dt;
      pr.life -= dt;
      if (pr.life <= 0 || pr.x < -90 || pr.x > W + 90 || pr.y < -90 || pr.y > H + 90) s.projectiles.splice(i, 1);
    }

    // Dispatch to the 12 distinct poetic mechanics!
    if (s.type === 'seine_catch') updateSeineCatch(dt);
    else if (s.type === 'parry_duel') updateParryDuel(dt);
    else if (s.type === 'calligramme_rain') updateCalligrammeRain(dt);
    else if (s.type === 'boss_mirabeau') updateBossMirabeau(dt);
    else if (s.type === 'wine_rhythm') updateWineRhythm(dt);
    else if (s.type === 'feihua_duel') updateFeihuaDuel(dt);
    else if (s.type === 'sword_lanterns') updateSwordLanterns(dt);
    else if (s.type === 'boss_changan') updateBossChangan(dt);
    else if (s.type === 'origami_morph') updateOrigamiMorph(dt);
    else if (s.type === 'sky_blocks') updateSkyBlocks(dt);
    else if (s.type === 'neon_poetry_rush') updateNeonRush(dt);
    else if (s.type === 'boss_floating') updateBossFloating(dt);

    for (let i = s.popups.length - 1; i >= 0; i--) {
      s.popups[i].y -= 46 * dt;
      s.popups[i].t -= dt;
      if (s.popups[i].t <= 0) s.popups.splice(i, 1);
    }
    for (let i = s.origamiToys.length - 1; i >= 0; i--) {
      const t = s.origamiToys[i];
      t.x += (t.vx || 0) * dt;
      t.y -= 42 * dt;
      t.life -= dt;
      if (t.life <= 0) s.origamiToys.splice(i, 1);
    }
    updateHudText();
  }

  function playerMeleeBox() {
    const p = state.player;
    if (p.atkT <= 0 || p.atkKind === 'roll') return null;
    const range = p.atkKind === 'heavy' ? 185 : (p.atkKind === 'light' ? 150 : 175);
    const x1 = p.dir > 0 ? p.x - 16 : p.x - range;
    const x2 = p.dir > 0 ? p.x + range : p.x + 16;
    return { x1, x2, y1: p.y - 245, y2: p.y + 12 };
  }

  function boxHits(b, x, y, r) {
    if (!b) return false;
    return x + r >= b.x1 && x - r <= b.x2 && y + r >= b.y1 && y - r <= b.y2;
  }

  // ── STORY 1 ACT 1: Seine Manuscript Catch & Wraith Bat ──────────────────────
  function updateSeineCatch(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0) {
      s.spawnTimer = 1.35;
      const isBad = Math.random() < 0.28;
      const words = m.pageWords || ['La Seine', 'Je demeure'];
      s.pages.push({
        id: Math.random(),
        x: 130 + Math.random() * (W - 260),
        y: 80,
        vy: isBad ? 155 : (105 + Math.random() * 45),
        sway: Math.random() * 6,
        bad: isBad,
        word: isBad ? '憂鬱雜訊' : words[s.pagesCaught % words.length]
      });
      if (s.enemies.length < 3 && Math.random() < 0.65) {
        const fromL = Math.random() < 0.5;
        s.enemies.push({ id: Math.random(), x: fromL ? 35 : W - 35, y: FLOOR, dir: fromL ? 1 : -1, hp: 2, spd: 120, flash: 0, kind: 'spleen' });
      }
    }

    const box = playerMeleeBox();
    for (let i = s.pages.length - 1; i >= 0; i--) {
      const pg = s.pages[i];
      pg.y += pg.vy * dt;
      pg.x += Math.sin(s.t * 3 + pg.sway) * 55 * dt;
      const hitByPlayer = Math.hypot(pg.x - p.x, pg.y - (p.y - 115)) < 68;
      const hitBySlash = !pg.bad && boxHits(box, pg.x, pg.y, 44);
      if (hitByPlayer || hitBySlash) {
        if (pg.bad) {
          if (p.invuln <= 0 && !p.blocking) {
            p.hp -= 10; p.hitFlash = 0.25; p.invuln = 0.6; s.pageStreak = 0;
            addPopup(p.x, p.y - 200, '憂鬱干擾 -10', '#ff6b81');
            triggerShake(6, 0.15); toneSfx(180, 0.14, 'sawtooth', 0.1);
          } else {
            addPopup(pg.x, pg.y - 20, '彈開雜訊!', '#5ce1e6');
            toneSfx(520, 0.08, 'triangle', 0.08);
          }
        } else {
          s.pagesCaught++; s.pageStreak++;
          p.meter = Math.min(100, p.meter + 18);
          addPopup(pg.x, pg.y - 20, `📜 接住「${pg.word}」${s.pageStreak >= 3 ? ' ×' + s.pageStreak : ''}`, '#ffd86b');
          addSparks(pg.x, pg.y, '#ffd86b', 12);
          toneSfx(540 + s.pageStreak * 45, 0.12, 'triangle', 0.12);
        }
        s.pages.splice(i, 1);
        continue;
      }
      if (pg.y > FLOOR + 10) s.pages.splice(i, 1);
    }

    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      if (e.flash > 0) e.flash -= dt;
      // Chase nearest good page or player
      const target = s.pages.find(pg => !pg.bad) || p;
      const dx = target.x - e.x;
      e.dir = dx >= 0 ? 1 : -1;
      e.x += e.dir * e.spd * dt;

      if (boxHits(box, e.x, e.y - 110, 62) && !p.atkHitIds.has(e.id)) {
        p.atkHitIds.add(e.id); e.hp -= 2; e.flash = 0.2; e.x -= e.dir * 40;
        p.combo++; p.comboT = 2.5; s.hitstop = 0.03; addSparks(e.x, e.y - 110, '#c084fc', 8);
        toneSfx(480, 0.08, 'triangle', 0.1);
      }
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 68 && Math.abs(pr.y - (e.y - 115)) < 110) {
          e.hp -= 3; e.flash = 0.2; if (pr.kind !== 'super') s.projectiles.splice(j, 1);
        }
      }
      if (e.hp <= 0) {
        s.kills++; addPopup(e.x, e.y - 170, '驅散暗影!', '#c084fc');
        s.enemies.splice(i, 1); continue;
      }
      if (Math.abs(e.x - p.x) < 42 && p.y > FLOOR - 65 && p.invuln <= 0 && !p.blocking) {
        p.hp -= 8; p.hitFlash = 0.22; p.invuln = 0.6;
        addPopup(p.x, p.y - 190, '-8', '#ff6b81');
      }
    }

    if (p.hp <= 0) failMission('體力耗盡，手稿被塞納河水沖散了。');
    else if (s.pagesCaught >= m.targetPages) winMission(false);
  }

  // ── STORY 1 ACT 2: Brussels Bullet-Parry Crystal Breaker ────────────────────
  function updateParryDuel(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0) {
      s.spawnTimer = 1.65;
      const fromL = Math.random() < 0.5;
      const yOff = Math.random() < 0.5 ? (FLOOR - 125) : (FLOOR - 155);
      s.projectiles.push({
        from: 'enemy', kind: 'bullet',
        x: fromL ? 200 : W - 200, y: yOff,
        vx: (fromL ? 1 : -1) * 390, vy: 0, dmg: 10, life: 3.4
      });
      toneSfx(260, 0.08, 'sawtooth', 0.08);
    }

    const box = playerMeleeBox();
    // Direct slash/projectile on crystals
    for (let i = s.crystals.length - 1; i >= 0; i--) {
      const c = s.crystals[i];
      if (c.flash > 0) c.flash -= dt;
      if (boxHits(box, c.x, c.y, 64) && !p.atkHitIds.has(c.id)) {
        p.atkHitIds.add(c.id);
        c.hp -= (p.atkKind === 'heavy' || p.atkKind === 'special') ? 2 : 1;
        c.flash = 0.22; p.meter = Math.min(100, p.meter + 12);
        addSparks(c.x, c.y, '#5ce1e6', 10); toneSfx(620, 0.09, 'triangle', 0.11);
      }
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if ((pr.from === 'player' || pr.from === 'parry') && Math.hypot(pr.x - c.x, pr.y - c.y) < 75) {
          c.hp -= pr.from === 'parry' ? 3 : 2;
          c.flash = 0.28;
          addPopup(c.x, c.y - 45, pr.from === 'parry' ? '⚡ 彈反爆裂!' : '結晶龜裂', '#ffd86b');
          addSparks(c.x, c.y, '#ffd86b', 16);
          if (pr.kind !== 'super') s.projectiles.splice(j, 1);
        }
      }
      if (c.hp <= 0) {
        s.crystalsBroken++;
        addPopup(c.x, c.y - 50, '✨ 執念結晶粉碎!', '#5ce1e6');
        addSparks(c.x, c.y, '#5ce1e6', 22); triggerShake(9, 0.2);
        toneSfx(860, 0.2, 'sine', 0.14);
        s.crystals.splice(i, 1);
      }
    }

    // Check enemy bullets vs Player Parry (Block / Slash / Roll)
    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      if (pr.from !== 'enemy') continue;
      const dist = Math.hypot(pr.x - p.x, pr.y - (p.y - 125));
      if (dist < 76) {
        if (p.blocking || p.atkT > 0 || p.rollT > 0) {
          // PARRY REFLECT straight toward nearest crystal!
          pr.from = 'parry';
          pr.kind = 'parry_bolt';
          const tgt = s.crystals[0];
          if (tgt) {
            const ang = Math.atan2(tgt.y - pr.y, tgt.x - pr.x);
            pr.vx = Math.cos(ang) * 760;
            pr.vy = Math.sin(ang) * 760;
          } else {
            pr.vx = -pr.vx * 1.6;
          }
          pr.life = 1.6;
          s.parriesDone++;
          p.meter = Math.min(100, p.meter + 24);
          p.parryFlash = 0.28;
          s.hitstop = 0.055;
          triggerShake(7, 0.14);
          addSparks(pr.x, pr.y, '#ffd86b', 16);
          addPopup(p.x, p.y - 220, '⚡ PERFECT PARRY! 彈反!', '#ffd86b');
          toneSfx(940, 0.14, 'sine', 0.15);
        } else if (p.invuln <= 0) {
          p.hp -= 10; p.hitFlash = 0.25; p.invuln = 0.65;
          addPopup(p.x, p.y - 200, '按 S/↓ 可彈反子彈!', '#ff6b81');
          triggerShake(6, 0.15); toneSfx(190, 0.14, 'sawtooth', 0.11);
          s.projectiles.splice(i, 1);
        }
      }
    }

    if (p.hp <= 0) failMission('被失控執念彈幕擊倒了，試試按 S/↓ 彈反！');
    else if (s.crystals.length === 0) winMission(false);
  }

  // ── STORY 1 ACT 3: Low-Gravity Surreal Air-Combo Censors ────────────────────
  function updateCalligrammeRain(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 4) {
      s.spawnTimer = 1.75;
      const fromL = Math.random() < 0.5;
      const onPlat = Math.random() < 0.45 && s.platforms.length;
      const pl = onPlat ? s.platforms[Math.floor(Math.random() * s.platforms.length)] : null;
      s.enemies.push({
        id: Math.random(),
        x: pl ? (pl.x + pl.w / 2) : (fromL ? 45 : W - 45),
        y: pl ? pl.y : FLOOR,
        vy: 0, dir: fromL ? 1 : -1, hp: 3, spd: 95, flash: 0, kind: 'censor', launched: false
      });
    }

    const box = playerMeleeBox();
    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      if (e.flash > 0) e.flash -= dt;
      if (e.y < FLOOR || e.vy < 0) {
        e.vy += 860 * dt;
        e.y += e.vy * dt;
        if (e.y >= FLOOR) { e.y = FLOOR; e.vy = 0; e.launched = false; }
      } else {
        const dx = p.x - e.x;
        e.dir = dx >= 0 ? 1 : -1;
        if (Math.abs(dx) > 55) e.x += e.dir * e.spd * dt;
      }

      if (boxHits(box, e.x, e.y - 115, 66) && !p.atkHitIds.has(e.id)) {
        p.atkHitIds.add(e.id);
        p.combo++; p.comboT = 3.2;
        p.meter = Math.min(100, p.meter + 15);
        e.flash = 0.22;
        const isAirOrBreak = p.y < FLOOR - 25 || e.launched || p.atkKind === 'special' || p.atkKind === 'super' || p.combo >= 4;
        if (isAirOrBreak) {
          e.hp -= 3;
          s.hitstop = 0.04; triggerShake(6, 0.12);
          addSparks(e.x, e.y - 110, '#c084fc', 14);
        } else {
          // First hit launches censor into low-G juggle!
          e.vy = -520; e.launched = true; e.hp -= 1;
          addPopup(e.x, e.y - 190, '浮空! 空中追擊震碎!', '#5ce1e6');
          toneSfx(520, 0.1, 'sine', 0.1);
        }
      }

      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 72 && Math.abs(pr.y - (e.y - 115)) < 120) {
          e.hp -= 3; e.flash = 0.25; p.combo++; p.comboT = 3.2;
          if (pr.kind !== 'super') s.projectiles.splice(j, 1);
        }
      }

      if (e.hp <= 0) {
        s.kills++;
        addPopup(e.x, e.y - 190, `✨ 圖象詩破格! (${s.kills}/${m.targetKills})`, '#ffd86b');
        const chars = 'ILPLEUTSOUSLEPONTMIRABEAU';
        for (let k = 0; k < 6; k++) {
          s.letterRain.push({ x: e.x + (Math.random() - 0.5) * 90, y: e.y - 120, vy: 110 + Math.random() * 110, ch: chars[Math.floor(Math.random() * chars.length)] });
        }
        toneSfx(780, 0.13, 'triangle', 0.12);
        s.enemies.splice(i, 1);
        continue;
      }

      if (Math.abs(e.x - p.x) < 42 && Math.abs(e.y - p.y) < 55 && p.invuln <= 0 && !p.blocking) {
        p.hp -= 8; p.hitFlash = 0.22; p.invuln = 0.65;
        addPopup(p.x, p.y - 195, '-8', '#ff6b81');
      }
    }

    if (p.hp <= 0) failMission('被審查暗影壓制了，善用低重力跳躍與必殺技！');
    else if (s.kills >= m.targetKills) winMission(false);
  }

  // ── STORY 1 ACT 4: Mirabeau Midnight Bell Time-Anchor Boss ──────────────────
  function updateBossMirabeau(dt) {
    const s = state; const p = s.player; const b = s.boss;
    if (!b) return;
    s.bellTimer -= dt;
    if (s.bellTimer <= 3.0 && !s.timeRing) {
      s.timeRing = { x: 260 + Math.random() * (W - 520), r: 95 };
      addPopup(s.timeRing.x, FLOOR - 180, '🕰️ 鐘響將至！快站進金色靜止環！', '#ffd86b');
      toneSfx(660, 0.16, 'sine', 0.12);
    }
    if (s.bellTimer <= 0) {
      s.bellTimer = 10;
      const inRing = s.timeRing && Math.abs(p.x - s.timeRing.x) < s.timeRing.r;
      s.tideWave = { t: 1.0 };
      if (inRing) {
        p.meter = Math.min(100, p.meter + 35);
        p.hp = Math.min(p.maxHp, p.hp + 8);
        b.hitstun = 1.1;
        addPopup(p.x, p.y - 230, '🕰️ 時間靜止！+35% POW & 殘影僵直！', '#ffd86b');
        addSparks(p.x, p.y - 100, '#ffd86b', 20);
        toneSfx(880, 0.25, 'sine', 0.15);
      } else {
        p.x = Math.max(80, p.x - 170);
        addPopup(W / 2, 160, '🌊 塞納河倒流推開了你！', '#5ce1e6');
        triggerShake(9, 0.25);
        toneSfx(210, 0.3, 'sine', 0.14);
      }
      s.timeRing = null;
    }
    if (s.tideWave) { s.tideWave.t -= dt; if (s.tideWave.t <= 0) s.tideWave = null; }
    runStandardBossCombat(dt, () => {
      const chars = 'ILPLEUTDESVOIXDEFEMMESCOMME';
      s.letterRain = Array.from({ length: 48 }, () => ({
        x: Math.random() * W, y: Math.random() * H * 0.4,
        vy: 140 + Math.random() * 140, ch: chars[Math.floor(Math.random() * chars.length)]
      }));
      winMission(true);
    });
  }

  // ── STORY 2 ACT 1: Li Bai Drunk Meter Sword Waves ───────────────────────────
  function updateWineRhythm(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    if (s.drunkFrenzyT > 0) {
      s.drunkFrenzyT -= dt;
      p.invuln = Math.max(p.invuln, 0.15);
      if (s.drunkFrenzyT <= 0) s.drunk = 65;
    } else {
      s.drunk = Math.max(0, s.drunk - 3.6 * dt);
    }

    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0) {
      s.spawnTimer = 1.4;
      const isSeal = Math.random() < 0.26;
      s.wineDrops.push({
        id: Math.random(), x: 130 + Math.random() * (W - 260), y: 80,
        vy: 125 + Math.random() * 45, bad: isSeal
      });
      if (s.enemies.length < 4) {
        const fromL = Math.random() < 0.5;
        s.enemies.push({ id: Math.random(), x: fromL ? 35 : W - 35, y: FLOOR, dir: fromL ? 1 : -1, hp: 3, spd: 112, flash: 0, kind: 'spleen' });
      }
    }

    const box = playerMeleeBox();
    for (let i = s.wineDrops.length - 1; i >= 0; i--) {
      const w = s.wineDrops[i];
      w.y += w.vy * dt;
      if (Math.hypot(w.x - p.x, w.y - (p.y - 115)) < 68 || (!w.bad && boxHits(box, w.x, w.y, 40))) {
        if (w.bad) {
          s.drunk = Math.max(0, s.drunk - 16);
          addPopup(w.x, w.y - 20, '俗印解酒 -16%', '#ff6b81');
          toneSfx(200, 0.1, 'sawtooth', 0.08);
        } else {
          s.drunk = Math.min(100, s.drunk + 26);
          p.hp = Math.min(p.maxHp, p.hp + 8);
          p.meter = Math.min(100, p.meter + 15);
          addSparks(w.x, w.y, '#80ed99', 12);
          if (s.drunk >= 100 && s.drunkFrenzyT <= 0) {
            s.drunkFrenzyT = 6.0;
            addPopup(p.x, p.y - 240, '🍶 斗酒詩百篇！6秒醉仙無敵狂劍！', '#ffd86b');
            triggerShake(9, 0.22); toneSfx(820, 0.22, 'triangle', 0.15);
          } else {
            addPopup(w.x, w.y - 20, '🍶 玉壺佳釀！醉意 +26%', '#80ed99');
            toneSfx(620, 0.1, 'sine', 0.11);
          }
        }
        s.wineDrops.splice(i, 1); continue;
      }
      if (w.y > FLOOR + 10) s.wineDrops.splice(i, 1);
    }

    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      if (e.flash > 0) e.flash -= dt;
      const dx = p.x - e.x; e.dir = dx >= 0 ? 1 : -1;
      e.x += e.dir * e.spd * dt;

      if (boxHits(box, e.x, e.y - 110, 68) && !p.atkHitIds.has(e.id)) {
        p.atkHitIds.add(e.id);
        e.hp -= (s.drunk >= 50 || s.drunkFrenzyT > 0) ? 3 : 1;
        e.flash = 0.2; e.x -= e.dir * 55; p.combo++; p.comboT = 2.6;
        addSparks(e.x, e.y - 110, '#5ce1e6', 10); toneSfx(520, 0.08, 'triangle', 0.1);
      }
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 76 && Math.abs(pr.y - (e.y - 115)) < 120) {
          e.hp -= 3; e.flash = 0.2; addSparks(e.x, e.y - 110, '#5ce1e6', 10);
          if (pr.kind !== 'super' && pr.kind !== 'wine_wave') s.projectiles.splice(j, 1);
        }
      }
      if (e.hp <= 0) {
        s.kills++; addPopup(e.x, e.y - 180, `青蓮劍斬 (${s.kills}/${m.targetKills})`, '#5ce1e6');
        s.enemies.splice(i, 1); continue;
      }
      if (Math.abs(e.x - p.x) < 42 && p.y > FLOOR - 65 && p.invuln <= 0 && !p.blocking) {
        p.hp -= 8; p.hitFlash = 0.22; p.invuln = 0.65;
        addPopup(p.x, p.y - 195, '-8', '#ff6b81');
      }
    }

    if (p.hp <= 0) failMission('體力不支，記得多接長安玉壺回血兼發劍氣！');
    else if (s.kills >= m.targetKills) winMission(false);
  }

  // ── STORY 2 ACT 2: Feihua-ling Action Tang-Poetry Slashing ──────────────────
  function updateFeihuaDuel(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    if (s.quizFlashT > 0) s.quizFlashT -= dt;
    if (s.quizLightningT > 0) s.quizLightningT -= dt;

    const box = playerMeleeBox();
    let roundDone = false;
    for (let i = s.quizPlaques.length - 1; i >= 0; i--) {
      const q = s.quizPlaques[i];
      q.y += q.vy * dt;
      if (q.y > FLOOR - 80) { q.y = 120; } // loop gently so never soft-locks!

      let hit = boxHits(box, q.x, q.y, 68);
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.hypot(pr.x - q.x, pr.y - q.y) < 76) {
          hit = true; s.projectiles.splice(j, 1); break;
        }
      }

      if (hit) {
        if (q.correct) {
          s.quizAnswered++; s.quizIdx++;
          s.quizLightningT = 0.45;
          p.meter = Math.min(100, p.meter + 25);
          p.hp = Math.min(p.maxHp, p.hp + 6);
          addPopup(q.x, q.y - 30, `⚡ 飛花令命中！「${q.text}」 (${s.quizAnswered}/${m.targetAnswers})`, '#ffd86b');
          addSparks(q.x, q.y, '#ffd86b', 24);
          triggerShake(9, 0.22);
          toneSfx(880, 0.2, 'triangle', 0.15);
          roundDone = true;
          break;
        } else {
          p.hp -= 12; p.hitFlash = 0.25; s.quizFlashT = 0.3;
          addPopup(q.x, q.y - 30, `✕ 誤斬「${q.text}」 -12`, '#ff6b81');
          triggerShake(7, 0.16);
          toneSfx(180, 0.18, 'sawtooth', 0.13);
          s.quizPlaques.splice(i, 1);
        }
      }
    }

    if (p.hp <= 0) { failMission('飛花令失手過多，看清上方詩句空缺再出劍！'); return; }
    if (s.quizAnswered >= m.targetAnswers) { winMission(false); return; }
    if (roundDone) spawnFeihuaRound();
  }

  // ── STORY 2 ACT 3: Chang'an Rooftop Sky-Lantern Constellation ───────────────
  function updateSwordLanterns(dt) {
    const s = state; const p = s.player;
    const box = playerMeleeBox();

    for (const l of s.lanterns) {
      if (l.flash > 0) l.flash -= dt;
      let hit = boxHits(box, l.x, l.y, 58) && !p.atkHitIds.has(l.id);
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.hypot(pr.x - l.x, pr.y - l.y) < 62) {
          hit = true; if (pr.kind !== 'super') s.projectiles.splice(j, 1); break;
        }
      }
      if (hit && !l.lit) {
        p.atkHitIds.add(l.id);
        l.lit = true; l.litAt = s.t; l.flash = 0.35;
        p.meter = Math.min(100, p.meter + 18);
        addSparks(l.x, l.y, '#ffd86b', 16);
        addPopup(l.x, l.y - 40, '🏮 點亮長安燈！', '#ffd86b');
        toneSfx(640 + s.lanterns.filter(x => x.lit).length * 70, 0.14, 'sine', 0.13);
      }
    }

    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 3) {
      s.spawnTimer = 2.6;
      const fromL = Math.random() < 0.5;
      s.enemies.push({ id: Math.random(), x: fromL ? 30 : W - 30, y: FLOOR - 140 - Math.random() * 160, dir: fromL ? 1 : -1, hp: 2, spd: 88, flash: 0, kind: 'spleen' });
    }

    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      if (e.flash > 0) e.flash -= dt;
      const litL = s.lanterns.find(x => x.lit);
      const tgt = litL || { x: p.x, y: p.y - 100 };
      const ang = Math.atan2(tgt.y - e.y, tgt.x - e.x);
      e.x += Math.cos(ang) * e.spd * dt;
      e.y += Math.sin(ang) * e.spd * dt;
      e.dir = Math.cos(ang) >= 0 ? 1 : -1;

      if (boxHits(box, e.x, e.y, 64) && !p.atkHitIds.has(e.id)) {
        p.atkHitIds.add(e.id); e.hp -= 2; e.flash = 0.2; addSparks(e.x, e.y, '#5ce1e6', 10);
      }
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.hypot(pr.x - e.x, pr.y - e.y) < 68) {
          e.hp -= 3; if (pr.kind !== 'super') s.projectiles.splice(j, 1);
        }
      }
      if (e.hp <= 0) { s.enemies.splice(i, 1); toneSfx(520, 0.08, 'triangle', 0.09); continue; }
      if (litL && Math.hypot(e.x - litL.x, e.y - litL.y) < 42) {
        litL.lit = false;
        addPopup(litL.x, litL.y - 35, '💨 風影吹熄了詩燈！', '#ff6b81');
        toneSfx(210, 0.14, 'sawtooth', 0.1);
        s.enemies.splice(i, 1);
      }
    }

    if (s.lanterns.every(x => x.lit)) {
      addPopup(W / 2, 180, '✨ 千燈星陣貫通長安！', '#ffd86b');
      triggerShake(8, 0.25);
      winMission(false);
    }
  }

  // ── STORY 2 ACT 4: Moon Reflection Triple-Clone Li Bai Boss ─────────────────
  function updateBossChangan(dt) {
    const s = state; const p = s.player; const b = s.boss;
    if (!b) return;
    s.bellTimer -= dt;
    if (s.bellTimer <= 0) {
      s.bellTimer = 9.0;
      const slots = [260, 640, 1020].sort(() => Math.random() - 0.5);
      b.x = slots[0];
      s.clones = [
        { id: Math.random(), x: slots[1], y: FLOOR, dir: p.x < slots[1] ? -1 : 1, life: 6.5 },
        { id: Math.random(), x: slots[2], y: FLOOR, dir: p.x < slots[2] ? -1 : 1, life: 6.5 }
      ];
      addPopup(W / 2, 165, '🌙 對影成三人！認準腳下帶「金色月影」的真身！', '#ffd86b');
      toneSfx(720, 0.2, 'sine', 0.14);
    }

    const box = playerMeleeBox();
    for (let i = s.clones.length - 1; i >= 0; i--) {
      const cl = s.clones[i];
      cl.life -= dt;
      let hit = boxHits(box, cl.x, cl.y - 120, 62);
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.abs(pr.x - cl.x) < 62) { hit = true; break; }
      }
      if (hit) {
        p.meter = Math.min(100, p.meter + 12);
        addPopup(cl.x, cl.y - 200, '🫧 墨影假身！+12% POW', '#a8d8ff');
        addSparks(cl.x, cl.y - 110, '#a8d8ff', 14);
        toneSfx(460, 0.1, 'sine', 0.1);
        s.clones.splice(i, 1);
      } else if (cl.life <= 0) {
        s.clones.splice(i, 1);
      }
    }

    runStandardBossCombat(dt, () => winMission(false), s.clones.length > 0 ? 1.65 : 1.0);
  }

  // ── STORY 3 ACT 1: Xi Xi Origami Morph & Memory Bubbles ─────────────────────
  function updateOrigamiMorph(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 4) {
      s.spawnTimer = 1.65;
      const fromL = Math.random() < 0.5;
      s.enemies.push({ id: Math.random(), x: fromL ? 35 : W - 35, y: FLOOR, dir: fromL ? 1 : -1, hp: 2, spd: 88, flash: 0, kind: 'bulldozer' });
    }

    const box = playerMeleeBox();
    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      if (e.flash > 0) e.flash -= dt;
      const dx = (W / 2) - e.x;
      e.dir = dx >= 0 ? 1 : -1;
      e.x += e.dir * e.spd * dt;

      const isMorphHit = (p.atkKind === 'heavy' || p.atkKind === 'special' || p.atkKind === 'super');
      if (boxHits(box, e.x, e.y - 110, 72) && !p.atkHitIds.has(e.id)) {
        p.atkHitIds.add(e.id);
        e.hp -= isMorphHit ? 2 : 1;
        e.flash = 0.22; e.x -= e.dir * 45;
        p.meter = Math.min(100, p.meter + 14);
        toneSfx(520, 0.08, 'triangle', 0.1);
      }
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 74 && Math.abs(pr.y - (e.y - 110)) < 115) {
          e.hp -= 2; e.flash = 0.22; if (pr.kind !== 'super') s.projectiles.splice(j, 1);
        }
      }
      if (e.hp <= 0) {
        s.morphs++;
        s.origamiToys.push({ x: e.x, y: e.y - 95, vx: (Math.random() - 0.5) * 90, kind: s.morphs % 2 === 0 ? 'crane' : 'boat', life: 2.2 });
        s.bubbles.push({ id: Math.random(), x: e.x, y: FLOOR - 140, vy: -40, returning: false });
        addPopup(e.x, e.y - 185, '🦢 推土機變成紙鶴！快碰記憶泡！', '#ffd86b');
        addSparks(e.x, e.y - 100, '#ff70a6', 14);
        toneSfx(740, 0.14, 'sine', 0.13);
        s.enemies.splice(i, 1); continue;
      }
      if (Math.abs(e.x - W / 2) < 55) {
        p.hp -= 12;
        addPopup(W / 2, FLOOR - 190, '推土機撞到肥土鎮模型屋！ -12', '#ff6b81');
        triggerShake(8, 0.18); toneSfx(180, 0.18, 'sawtooth', 0.12);
        s.enemies.splice(i, 1);
      }
    }

    for (let i = s.bubbles.length - 1; i >= 0; i--) {
      const b = s.bubbles[i];
      if (b.returning) {
        const ang = Math.atan2((FLOOR - 90) - b.y, (W / 2) - b.x);
        b.x += Math.cos(ang) * 420 * dt; b.y += Math.sin(ang) * 420 * dt;
        if (Math.hypot(b.x - W / 2, b.y - (FLOOR - 90)) < 48) {
          s.bubblesHome++;
          p.hp = Math.min(p.maxHp, p.hp + 5);
          addPopup(W / 2, FLOOR - 160, `🏠 記憶泡回到模型屋 (${s.bubblesHome}/${m.targetBubbles})`, '#80ed99');
          toneSfx(840, 0.12, 'sine', 0.12);
          s.bubbles.splice(i, 1);
        }
      } else {
        b.y = FLOOR - 135 + Math.sin(s.t * 4 + b.id * 9) * 22;
        if (Math.hypot(b.x - p.x, b.y - (p.y - 110)) < 75) {
          b.returning = true;
          addSparks(b.x, b.y, '#80ed99', 10);
          toneSfx(620, 0.08, 'sine', 0.1);
        }
      }
    }

    if (p.hp <= 0) failMission('模型屋受損過重，多用重擊/必殺把推土機變成紙玩具！');
    else if (s.morphs >= m.targetMorphs && s.bubblesHome >= m.targetBubbles) winMission(false);
  }

  // ── STORY 3 ACT 2: Floating City Sky-Block Platformer ───────────────────────
  function updateSkyBlocks(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    s.gustTimer -= dt;
    if (s.gustTimer <= 0) {
      s.gustTimer = 6.2;
      s.gustActiveT = 2.2;
      s.gustDir = Math.random() < 0.5 ? -1 : 1;
      addPopup(W / 2, 145, s.gustDir < 0 ? '💨 遺忘強風向左吹！按 S/↓ 穩住！' : '💨 遺忘強風向右吹！按 S/↓ 穩住！', '#a8e6ff');
      toneSfx(320, 0.25, 'sine', 0.1);
    }
    if (s.gustActiveT > 0) {
      s.gustActiveT -= dt;
      if (!p.blocking) p.x = Math.max(58, Math.min(W - 58, p.x + s.gustDir * 175 * dt));
    }

    for (let i = s.treasures.length - 1; i >= 0; i--) {
      const tr = s.treasures[i];
      const pl = s.platforms[tr.platIdx];
      if (pl) { tr.x = pl.x + pl.w / 2; tr.y = pl.y - 52 + Math.sin(s.t * 4) * 8; }
      if (Math.hypot(tr.x - p.x, tr.y - (p.y - 105)) < 72) {
        s.treasuresGot++;
        p.meter = Math.min(100, p.meter + 20);
        addPopup(tr.x, tr.y - 30, `✨ 尋回「${tr.label}」 (${s.treasuresGot}/${m.targetItems})`, '#ffd86b');
        addSparks(tr.x, tr.y, '#ffd86b', 18);
        toneSfx(640 + s.treasuresGot * 65, 0.15, 'triangle', 0.14);
        s.treasures.splice(i, 1);
        if (s.treasuresGot >= m.targetItems) { winMission(false); return; }
        spawnNextTreasure();
      }
    }
  }

  // ── STORY 3 ACT 3: HK Neon Literary Signs Rush ──────────────────────────────
  function updateNeonRush(dt) {
    const s = state; const p = s.player;
    const box = playerMeleeBox();

    for (const ns of s.neonSigns) {
      if (ns.flash > 0) ns.flash -= dt;
      let hit = boxHits(box, ns.x, ns.y, 70) && !p.atkHitIds.has(ns.id);
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.hypot(pr.x - ns.x, pr.y - ns.y) < 76) {
          hit = true; if (pr.kind !== 'super') s.projectiles.splice(j, 1); break;
        }
      }
      if (hit && !ns.lit) {
        p.atkHitIds.add(ns.id);
        ns.lit = true; ns.flash = 0.4;
        p.meter = Math.min(100, p.meter + 18);
        const idx = s.neonSigns.indexOf(ns);
        const mQuotes = s.act.mission.signQuotes || [];
        addPopup(ns.x, ns.y - 44, mQuotes[idx] || `🌃 點亮「${ns.label}」！`, ns.col);
        addSparks(ns.x, ns.y, ns.col, 18);
        toneSfx(580 + s.neonSigns.filter(x => x.lit).length * 75, 0.16, 'triangle', 0.14);
      }
    }

    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 4) {
      s.spawnTimer = 1.9;
      const fromL = Math.random() < 0.5;
      s.enemies.push({ id: Math.random(), x: fromL ? 30 : W - 30, y: FLOOR, dir: fromL ? 1 : -1, hp: 2, spd: 138, flash: 0, kind: 'censor' });
    }
    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      if (e.flash > 0) e.flash -= dt;
      e.dir = p.x >= e.x ? 1 : -1; e.x += e.dir * e.spd * dt;
      if (boxHits(box, e.x, e.y - 110, 68) && !p.atkHitIds.has(e.id)) {
        p.atkHitIds.add(e.id); e.hp -= 2; addSparks(e.x, e.y - 110, '#ff5ca8', 10);
      }
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 72 && Math.abs(pr.y - (e.y - 110)) < 115) {
          e.hp -= 2; if (pr.kind !== 'super') s.projectiles.splice(j, 1);
        }
      }
      if (e.hp <= 0) {
        addPopup(e.x, e.y - 180, '擊碎空洞廣告!', '#5ce1e6'); s.enemies.splice(i, 1); continue;
      }
      if (Math.abs(e.x - p.x) < 42 && p.y > FLOOR - 65 && p.invuln <= 0 && !p.blocking) {
        p.hp -= 8; p.hitFlash = 0.22; p.invuln = 0.6;
        addPopup(p.x, p.y - 190, '-8', '#ff6b81');
      }
    }

    if (p.hp <= 0) failMission('被灰色廣告暗影撞倒了，善用跳台與必殺技點亮招牌！');
    else if (s.neonSigns.every(x => x.lit)) winMission(false);
  }

  // ── STORY 3 ACT 4: Zero-G Floating City Paper-Plane Boss ────────────────────
  function updateBossFloating(dt) {
    const s = state; const p = s.player; const b = s.boss;
    if (!b) return;
    s.bellTimer -= dt;
    if (s.bellTimer <= 0) {
      s.bellTimer = 11;
      s.zeroGT = 5.2;
      addPopup(W / 2, 160, '✈️ 浮城失重翻轉！方向鍵 360° 空中飛翔對決！', '#5ce1e6');
      triggerShake(8, 0.22);
      toneSfx(540, 0.25, 'sine', 0.14);
    }
    if (s.zeroGT > 0) {
      s.zeroGT -= dt;
      b.y = FLOOR - 160 + Math.sin(s.t * 2.5) * 90;
    } else {
      b.y += (FLOOR - b.y) * Math.min(1, dt * 7);
    }

    s.craneTimer -= dt;
    if (s.craneTimer <= 0) {
      s.craneTimer = 5.0;
      s.craneStars.push({ x: 180 + Math.random() * (W - 360), y: 120, vy: 85 });
    }
    for (let i = s.craneStars.length - 1; i >= 0; i--) {
      const st = s.craneStars[i];
      st.y += st.vy * dt;
      if (Math.hypot(st.x - p.x, st.y - (p.y - 105)) < 72) {
        p.hp = Math.min(p.maxHp, p.hp + 12);
        p.meter = Math.min(100, p.meter + 22);
        const hkAssists = ['也斯援護：街巷詩光！', '飲江援護：紙鶴長鳴！', '崑南援護：現代之門！', '蔡炎培援護：維港星濤！'];
        const msg = hkAssists[Math.floor(Math.random() * hkAssists.length)];
        b.hp = Math.max(0, b.hp - 16);
        b.hitFlash = 0.28;
        s.projectiles.push({ from: 'player', kind: 'super', x: st.x, y: st.y, vx: (b.x >= st.x ? 1 : -1) * 780, vy: 0, dmg: 16, life: 0.9 });
        addPopup(st.x, st.y - 24, `🦢 ${msg} (-16 BOSS HP)`, '#ffd86b');
        addSparks(st.x, st.y, '#ffd86b', 16);
        toneSfx(780, 0.12, 'sine', 0.12);
        s.craneStars.splice(i, 1); continue;
      }
      if (st.y > FLOOR + 10) s.craneStars.splice(i, 1);
    }

    runStandardBossCombat(dt, () => {
      for (let k = 0; k < 14; k++) {
        s.origamiToys.push({ x: b.x + (Math.random() - 0.5) * 140, y: b.y - 120, vx: (Math.random() - 0.5) * 180, kind: 'crane', life: 2.8 });
      }
      winMission(true);
    });
  }

  // Shared responsive 1v1 boss AI + hit detection used by the 3 unique boss gimmicks
  function runStandardBossCombat(dt, onWin, dmgMult) {
    const s = state; const p = s.player; const b = s.boss;
    const mult = dmgMult || 1.0;
    if (b.hitstun > 0) b.hitstun -= dt;
    if (b.hitFlash > 0) b.hitFlash -= dt;
    if (b.atkT > 0) b.atkT -= dt;

    const dx = p.x - b.x;
    b.dir = dx >= 0 ? 1 : -1;
    if (b.hitstun <= 0 && b.atkT <= 0) {
      if (Math.abs(dx) > 155) b.x += b.dir * 205 * dt;
      b.aiT -= dt;
      if (b.aiT <= 0) {
        b.aiT = 1.15 + Math.random() * 0.7;
        if (Math.abs(dx) < 175) {
          b.atkT = 0.36; b.atkDidHit = false;
          toneSfx(260, 0.1, 'sawtooth', 0.1);
        } else {
          const ang = Math.atan2((p.y - 125) - (b.y - 125), dx);
          s.projectiles.push({ from: 'boss', kind: 'dark', x: b.x + b.dir * 60, y: b.y - 125, vx: Math.cos(ang) * 510, vy: Math.sin(ang) * 510, dmg: 12, life: 2.0 });
          toneSfx(290, 0.12, 'triangle', 0.1);
        }
      }
    }

    if (b.atkT > 0.12 && !b.atkDidHit && Math.abs(dx) < 160 && Math.abs(b.y - p.y) < 110) {
      b.atkDidHit = true;
      if (p.invuln <= 0) {
        const dmg = p.blocking ? 3 : 12;
        p.hp -= dmg; p.hitFlash = 0.22; p.invuln = 0.55;
        addPopup(p.x, p.y - 210, p.blocking ? '🛡 格擋 -3' : '-12', p.blocking ? '#5ce1e6' : '#ff6b81');
        triggerShake(6, 0.14); toneSfx(p.blocking ? 520 : 180, 0.12, 'square', 0.1);
      }
    }

    const box = playerMeleeBox();
    if (boxHits(box, b.x, b.y - 125, 68) && !p.atkHitIds.has('boss')) {
      p.atkHitIds.add('boss');
      const base = p.atkKind === 'heavy' ? 20 : 12;
      const dmg = Math.round(base * mult);
      b.hp -= dmg; b.hitFlash = 0.2; b.hitstun = 0.22;
      p.meter = Math.min(100, p.meter + 15);
      p.combo++; p.comboT = 2.6;
      s.hitstop = 0.035; triggerShake(6, 0.12);
      addSparks(b.x, b.y - 120, '#ffd86b', 12);
      addPopup(b.x, b.y - 215, mult > 1.2 ? `💥 識破真身 -${dmg}!` : `-${dmg}`, '#ffd86b');
      toneSfx(520, 0.09, 'triangle', 0.11);
    }

    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      if (pr.from === 'player' && Math.hypot(pr.x - b.x, pr.y - (b.y - 125)) < 85) {
        const dmg = Math.round(pr.dmg * mult);
        b.hp -= dmg; b.hitFlash = 0.25; b.hitstun = 0.28;
        addSparks(b.x, b.y - 120, '#5ce1e6', 16);
        addPopup(b.x, b.y - 225, pr.kind === 'super' ? `MAX SUPER -${dmg}!` : `-${dmg}`, '#5ce1e6');
        triggerShake(8, 0.16); toneSfx(620, 0.14, 'sawtooth', 0.12);
        s.projectiles.splice(i, 1);
      } else if (pr.from === 'boss' && Math.hypot(pr.x - p.x, pr.y - (p.y - 120)) < 64) {
        if (p.invuln <= 0) {
          const dmg = p.blocking ? 3 : 11;
          p.hp -= dmg; p.hitFlash = 0.2; p.invuln = 0.5;
          addPopup(p.x, p.y - 205, p.blocking ? '🛡 格擋 -3' : '-11', p.blocking ? '#5ce1e6' : '#ff6b81');
        }
        s.projectiles.splice(i, 1);
      }
    }

    if (p.hp <= 0) failMission('惜敗於執念頭目，按「重試此幕」再戰一次！');
    else if (b.hp <= 0) { b.hp = 0; onWin(); }
  }

  function winMission(delayOutro) {
    if (!state || state.done) return;
    state.done = true;
    if (!SAVE.clearedActs) SAVE.clearedActs = {};
    if (!SAVE.completedActs) SAVE.completedActs = {};
    if (!SAVE.unlockedStories) SAVE.unlockedStories = {};
    const key = `${currentStory.id}:${state.act.id}`;
    SAVE.clearedActs[key] = true;
    SAVE.completedActs[state.act.id] = true;
    if (activeActIdx === currentStory.acts.length - 1) SAVE.unlockedStories[currentStory.id] = true;
    persistSave(SAVE);
    toneSfx(780, 0.16, 'triangle', 0.14);
    setTimeout(() => toneSfx(1040, 0.26, 'sine', 0.15), 140);
    addPopup(W / 2, H / 2 - 40, '✨ ACT CLEAR · 任務達成！', '#ffd86b');

    const startOutro = () => {
      if (!state) return;
      state.phase = 'outro_dialogue';
      state.dialogueQueue = state.act.outro.slice();
      state.dialogueIdx = 0;
      showCurrentDialogue();
    };
    setTimeout(startOutro, delayOutro ? 1500 : 850);
  }

  function failMission(reason) {
    if (!state || state.failed) return;
    state.failed = true;
    state.failReason = reason;
    toneSfx(160, 0.35, 'sawtooth', 0.14);
  }

  function updateHudText() {
    const objEl = document.getElementById('story-hud-obj') || document.getElementById('stage-obj-text');
    const progEl = document.getElementById('story-hud-sub') || document.getElementById('stage-prog-text');
    if (!objEl || !progEl || !state) return;
    const s = state; const m = s.act.mission; const p = s.player;
    if (s.phase === 'dialogue' || s.phase === 'outro_dialogue') {
      objEl.textContent = s.phase === 'dialogue' ? '📖 劇情朗誦與對話（按空白鍵繼續）' : '✨ 任務達成！尾聲朗誦';
      progEl.textContent = `${m.gimmickTag || ''} · 第 ${activeActIdx + 1} 幕`;
      return;
    }
    if (s.failed) {
      objEl.textContent = '✕ 任務失敗 · 請按右上角「↺ 重開此幕」再戰';
      progEl.textContent = s.failReason || '';
      return;
    }
    objEl.textContent = langMode === 'en' ? m.objectiveEn : m.objectiveZh;
    if (s.type === 'seine_catch') progEl.textContent = `📜 手稿 ${s.pagesCaught}/${m.targetPages} · 連接 ×${s.pageStreak}`;
    else if (s.type === 'parry_duel') progEl.textContent = `💎 結晶 ${s.crystalsBroken}/${m.targetCrystals} · ⚡ 彈反 ${s.parriesDone} 次`;
    else if (s.type === 'calligramme_rain') progEl.textContent = `🌀 震碎 ${s.kills}/${m.targetKills} · COMBO ${p.combo}`;
    else if (s.type === 'boss_mirabeau') progEl.textContent = `🕰️ 殘影 HP ${s.boss ? s.boss.hp : 0} · 鐘響 ${Math.ceil(s.bellTimer)}s`;
    else if (s.type === 'wine_rhythm') progEl.textContent = `🍶 醉意 ${Math.round(s.drunk)}%${s.drunkFrenzyT > 0 ? ' (無敵狂劍!)' : ''} · 斬破 ${s.kills}/${m.targetKills}`;
    else if (s.type === 'feihua_duel') progEl.textContent = `⚡ 飛花令 ${s.quizAnswered}/${m.targetAnswers}`;
    else if (s.type === 'sword_lanterns') progEl.textContent = `🏮 已點亮 ${s.lanterns.filter(x => x.lit).length}/${s.lanterns.length}`;
    else if (s.type === 'boss_changan') progEl.textContent = `🌙 心魔 HP ${s.boss ? s.boss.hp : 0}${s.clones.length ? ' · 分身現身!' : ''}`;
    else if (s.type === 'origami_morph') progEl.textContent = `🦢 變形 ${s.morphs}/${m.targetMorphs} · 🫧 記憶泡 ${s.bubblesHome}/${m.targetBubbles}`;
    else if (s.type === 'sky_blocks') progEl.textContent = `🧱 信物 ${s.treasuresGot}/${m.targetItems}`;
    else if (s.type === 'neon_poetry_rush') progEl.textContent = `🌃 霓虹招牌 ${s.neonSigns.filter(x => x.lit).length}/${s.neonSigns.length}`;
    else if (s.type === 'boss_floating') progEl.textContent = `✈️ 巨影 HP ${s.boss ? s.boss.hp : 0}${s.zeroGT > 0 ? ' · 失重飛翔!' : ''}`;
  }

  function drawPoetFullScale(ctx, fighterObj, t, label, isShadow) {
    const id = fighterObj.char && fighterObj.char.id;
    const x = fighterObj.x;
    const y = fighterObj.y;
    const facing = fighterObj.facing || 1;
    const bob = Math.sin(t * 4.2 + x * 0.01) * 3;
    const img = id ? getImg(`assets/sprites/${id}.png?v=20261219`) : null;

    // Ground contact shadow
    ctx.save();
    const airRatio = Math.max(0.35, 1 - (FLOOR - y) / 420);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.beginPath();
    ctx.ellipse(x, FLOOR + 6, 54 * airRatio, 14 * airRatio, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(facing, 1);
    if (isShadow) {
      ctx.globalAlpha = 0.84;
      ctx.filter = 'brightness(0.42) saturate(0.28) hue-rotate(210deg) drop-shadow(0 0 18px #6c4dff)';
    } else if (fighterObj.hitFlash > 0) {
      ctx.filter = 'brightness(2.2)';
    }

    if (img && img.complete && img.naturalWidth > 0) {
      let frameIdx = 0;
      if (fighterObj.attack) frameIdx = (fighterObj.attack.kind === 'special' || fighterObj.attack.kind === 'super') ? 3 : 1;
      else if (fighterObj.hitstun > 0 || fighterObj.blocking) frameIdx = 2;

      const nw = img.naturalWidth;
      const nh = img.naturalHeight;
      if (nw > nh * 1.8) {
        // 4-column horizontal strip (e.g. 1360x340: xixi, yeshi, libai, dufu, apollinaire, baudelaire, verlaine, rimbaud)
        const cw = Math.floor(nw / 4);
        ctx.drawImage(img, frameIdx * cw, 0, cw, nh, -148, -288, 296, 296);
      } else if (nw >= 800 && Math.abs(nw - nh) < 40) {
        // 2x2 grid (e.g. 1024x1024: gao_shi, andre_breton)
        const cw = Math.floor(nw / 2);
        const ch = Math.floor(nh / 2);
        ctx.drawImage(img, (frameIdx % 2) * cw, Math.floor(frameIdx / 2) * ch, cw, ch, -148, -288, 296, 296);
      } else {
        ctx.drawImage(img, -140, -280, 280, 280);
      }
    } else if (window.POET_SPRITES && typeof window.POET_SPRITES.drawFighter === 'function') {
      ctx.restore();
      ctx.save();
      if (isShadow) ctx.filter = 'brightness(0.42) saturate(0.28) hue-rotate(210deg)';
      window.POET_SPRITES.drawFighter(ctx, fighterObj, t, FLOOR);
    }

    if (fighterObj.blocking) {
      ctx.filter = 'none';
      ctx.strokeStyle = '#5ce1e6';
      ctx.fillStyle = 'rgba(92, 225, 230, 0.22)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(46, -145, 62, -1.15, 1.15);
      ctx.stroke();
      ctx.fill();
    }
    ctx.restore();
    if (label) {
      ctx.save();
      ctx.font = 'bold 13px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      const w = Math.max(68, ctx.measureText(label).width + 18);
      const ly = Math.min(H - 30, FLOOR + 14);
      ctx.fillStyle = 'rgba(8, 12, 24, 0.82)';
      ctx.fillRect(fighterObj.x - w / 2, ly, w, 22);
      ctx.strokeStyle = isShadow ? '#a48aff' : '#ffd86b';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(fighterObj.x - w / 2, ly, w, 22);
      ctx.fillStyle = isShadow ? '#e0d4ff' : '#ffe28a';
      ctx.fillText(label, fighterObj.x, ly + 15);
      ctx.restore();
    }
  }

  function drawWraith(ctx, e, t) {
    const isBull = e.kind === 'bulldozer';
    const img = getImg(isBull ? WRAITH_BULLDOZER_SRC : WRAITH_DEMENTOR_SRC);
    const bob = isBull ? Math.sin(t * 9 + e.x * 0.02) * 3 : Math.sin(t * 4.5 + e.x * 0.02) * 11;
    const drawW = isBull ? 210 : 185;
    const drawH = isBull ? 175 : 225;
    const cx = e.x;
    const cy = e.y - drawH * 0.5 + bob;
    ctx.save();
    const aura = ctx.createRadialGradient(cx, cy, 12, cx, cy, drawW * 0.62);
    aura.addColorStop(0, e.kind === 'censor' ? 'rgba(220, 45, 75, 0.34)' : 'rgba(95, 65, 195, 0.34)');
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(cx, cy, drawW * 0.62, 0, Math.PI * 2); ctx.fill();
    if (e.flash > 0) ctx.filter = 'brightness(2.4)';
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.translate(cx, cy);
      if (e.dir < 0) ctx.scale(-1, 1);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      ctx.fillStyle = e.kind === 'censor' ? '#7a1f36' : '#2a1d44';
      ctx.beginPath(); ctx.ellipse(cx, cy, 38, 66, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawPlatforms(ctx, s) {
    const platImg = getImg(PLATFORM_PROP_SRC);
    for (const pl of s.platforms) {
      ctx.save();
      const glowCol = pl.col || (pl.style === 'tang' ? '#ffd86b' : (pl.style === 'neon' ? '#5ce1e6' : '#c084fc'));
      ctx.shadowColor = glowCol;
      ctx.shadowBlur = 14;
      if (platImg && platImg.complete && platImg.naturalWidth > 0) {
        ctx.drawImage(platImg, pl.x - 10, pl.y - 12, pl.w + 20, 44);
        ctx.fillStyle = glowCol;
        ctx.globalAlpha = 0.25;
        ctx.fillRect(pl.x + 8, pl.y, pl.w - 16, 4);
      } else {
        ctx.fillStyle = pl.col || '#3b1c1c';
        ctx.fillRect(pl.x, pl.y, pl.w, 18);
        ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 2;
        ctx.strokeRect(pl.x, pl.y, pl.w, 18);
      }
      ctx.restore();
    }
  }

  function drawStage() {
    const canvas = document.getElementById('story-canvas');
    if (!canvas || !state) return;
    const ctx = canvas.getContext('2d');
    const s = state; const m = s.act.mission; const p = s.player;

    ctx.save();
    if (s.shakeT > 0) {
      ctx.translate((Math.random() - 0.5) * s.shakeMag * 2, (Math.random() - 0.5) * s.shakeMag * 2);
    }

    ctx.clearRect(-20, -20, W + 40, H + 40);
    const bg = getImg(s.bgSrc || s.act.stageImg);
    if (bg && bg.complete && bg.naturalWidth > 0) {
      ctx.drawImage(bg, 0, 0, W, H);
      ctx.fillStyle = s.zeroGT > 0 ? 'rgba(20, 12, 48, 0.42)' : 'rgba(6, 10, 22, 0.26)';
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.fillStyle = '#0e1322'; ctx.fillRect(0, 0, W, H);
    }

    // Rain / atmospheric drops
    ctx.save();
    ctx.strokeStyle = currentStory.atmosphere === 'rain' ? 'rgba(180, 220, 255, 0.22)' : 'rgba(255, 232, 163, 0.2)';
    ctx.lineWidth = 1.5;
    for (const d of s.ambientDrops) {
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 6, d.y + 18); ctx.stroke();
    }
    ctx.restore();

    if (s.phase === 'dialogue' || s.phase === 'outro_dialogue') {
      const curD = s.dialogueQueue[s.dialogueIdx];
      const actors = (curD && curD.actors) || [{ id: currentStory.heroId, x: 460, facing: 1 }];
      actors.forEach(a => drawPoetFullScale(ctx, makeDrawFighter(a.id, a.x, FLOOR, a.facing), s.t, '', !!a.shadow));
      if (curD && curD.previewWraiths) {
        drawWraith(ctx, { x: 1080, y: FLOOR, dir: -1, kind: curD.previewWraiths, flash: 0 }, s.t);
        drawWraith(ctx, { x: 180, y: FLOOR, dir: 1, kind: curD.previewWraiths, flash: 0 }, s.t + 1.2);
      }
      ctx.restore();
      return;
    }

    // Platforms
    drawPlatforms(ctx, s);

    // Mechanic-specific world visuals!
    if (s.type === 'seine_catch') {
      const msImg = getImg(MANUSCRIPT_PROP_SRC);
      for (const pg of s.pages) {
        ctx.save();
        ctx.translate(pg.x, pg.y);
        ctx.rotate(Math.sin(s.t * 4 + pg.sway) * 0.2);
        ctx.shadowColor = pg.bad ? '#ff4d6d' : '#ffd86b';
        ctx.shadowBlur = 14;
        if (pg.bad) ctx.filter = 'hue-rotate(155deg) saturate(1.8) brightness(0.75)';
        if (msImg && msImg.complete && msImg.naturalWidth > 0) {
          ctx.drawImage(msImg, -38, -38, 76, 76);
        } else {
          ctx.fillStyle = pg.bad ? 'rgba(180, 25, 55, 0.9)' : 'rgba(255, 234, 160, 0.95)';
          ctx.fillRect(-44, -18, 88, 36);
        }
        ctx.filter = 'none';
        ctx.fillStyle = pg.bad ? 'rgba(140, 14, 38, 0.88)' : 'rgba(14, 18, 32, 0.82)';
        ctx.fillRect(-52, 22, 104, 20);
        ctx.fillStyle = pg.bad ? '#ffb3c1' : '#ffe28a';
        ctx.font = 'bold 12px Georgia, "Noto Sans TC", serif';
        ctx.textAlign = 'center';
        ctx.fillText(pg.word, 0, 36);
        ctx.restore();
      }
    }

    if (s.type === 'parry_duel') {
      s.poets.forEach(po => drawPoetFullScale(ctx, makeDrawFighter(po.id, po.x, FLOOR, po.dir), s.t, po.name, false));
      s.crystals.forEach(c => drawCrystal(ctx, c, s.t, m.crystalLabel || '執念結晶'));
    }

    if (s.type === 'boss_mirabeau') {
      if (s.timeRing) {
        ctx.save();
        ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 4;
        ctx.shadowColor = '#ffd86b'; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.ellipse(s.timeRing.x, FLOOR - 6, s.timeRing.r, 24, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(255, 216, 107, 0.16)'; ctx.fill();
        ctx.fillStyle = '#ffe28a'; ctx.font = 'bold 14px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('🕰️ 站入時間靜止環', s.timeRing.x, FLOOR - 42);
        ctx.restore();
      }
      if (s.tideWave) {
        ctx.fillStyle = `rgba(92, 225, 230, ${0.35 * s.tideWave.t})`;
        ctx.fillRect(0, FLOOR - 150, W, 150);
      }
    }

    if (s.type === 'wine_rhythm') {
      const wineImg = getImg(WINE_PROP_SRC);
      for (const w of s.wineDrops) {
        ctx.save();
        ctx.translate(w.x, w.y);
        ctx.shadowColor = w.bad ? '#ff4d6d' : '#80ed99';
        ctx.shadowBlur = 14;
        if (w.bad) ctx.filter = 'hue-rotate(150deg) saturate(1.9) brightness(0.7)';
        if (wineImg && wineImg.complete && wineImg.naturalWidth > 0) {
          ctx.drawImage(wineImg, -34, -34, 68, 68);
        }
        ctx.filter = 'none';
        ctx.font = 'bold 12px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = w.bad ? '#ff8fa3' : '#80ed99';
        ctx.fillText(w.bad ? '俗世官印' : '長安玉壺', 0, 42);
        ctx.restore();
      }
    }

    if (s.type === 'feihua_duel') {
      s.poets.forEach(po => drawPoetFullScale(ctx, makeDrawFighter(po.id, po.x, FLOOR, po.dir), s.t, po.name, false));
      if (s.quizLightningT > 0) {
        ctx.fillStyle = `rgba(255, 240, 170, ${s.quizLightningT * 0.7})`;
        ctx.fillRect(0, 0, W, H);
      }
      const curQ = m.questions[s.quizIdx % m.questions.length];
      // Golden Tang Verse Scroll Banner
      ctx.save();
      ctx.fillStyle = 'rgba(18, 12, 28, 0.92)';
      ctx.fillRect(W / 2 - 290, 86, 580, 52);
      ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 2.5;
      ctx.strokeRect(W / 2 - 290, 86, 580, 52);
      ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 24px "Noto Serif TC", "Noto Sans TC", serif'; ctx.textAlign = 'center';
      ctx.fillText(`飛花令：${curQ.verse}`, W / 2, 121);
      ctx.restore();

      for (const q of s.quizPlaques) {
        ctx.save();
        ctx.fillStyle = 'rgba(28, 18, 42, 0.92)';
        ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 2.5;
        ctx.shadowColor = '#ffd86b'; ctx.shadowBlur = 14;
        ctx.fillRect(q.x - 52, q.y - 28, 104, 56);
        ctx.strokeRect(q.x - 52, q.y - 28, 104, 56);
        ctx.fillStyle = '#fff5d6'; ctx.font = 'bold 26px "Noto Serif TC", serif'; ctx.textAlign = 'center';
        ctx.fillText(q.text, q.x, q.y + 9);
        ctx.restore();
      }
    }

    if (s.type === 'sword_lanterns') {
      const lit = s.lanterns.filter(x => x.lit);
      if (lit.length >= 2) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 216, 107, 0.85)'; ctx.lineWidth = 3.5;
        ctx.shadowColor = '#ffd86b'; ctx.shadowBlur = 16;
        ctx.beginPath();
        lit.forEach((l, i) => i === 0 ? ctx.moveTo(l.x, l.y) : ctx.lineTo(l.x, l.y));
        ctx.stroke();
        ctx.restore();
      }
      const lanImg = getImg(LANTERN_PROP_SRC);
      for (const l of s.lanterns) {
        ctx.save();
        if (l.lit) { ctx.shadowColor = '#ffae00'; ctx.shadowBlur = 24; }
        else { ctx.globalAlpha = 0.55; ctx.filter = 'grayscale(0.85) brightness(0.65)'; }
        if (lanImg && lanImg.complete && lanImg.naturalWidth > 0) {
          ctx.drawImage(lanImg, l.x - 38, l.y - 38, 76, 76);
        } else {
          ctx.fillStyle = l.lit ? '#ffd86b' : 'rgba(60, 68, 92, 0.85)';
          ctx.beginPath(); ctx.ellipse(l.x, l.y, 24, 30, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.filter = 'none'; ctx.globalAlpha = 1;
        ctx.fillStyle = l.lit ? '#ffe28a' : '#cbd5e1'; ctx.font = 'bold 13px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(l.lit ? '已亮' : '待點亮', l.x, l.y + 46);
        ctx.restore();
      }
    }

    if (s.type === 'origami_morph') {
      drawPoetFullScale(ctx, makeDrawFighter(m.allyId || 'yeshi', W / 2, FLOOR, 1), s.t, '也斯（守護目標）', false);
      const bubImg = getImg(BUBBLE_PROP_SRC);
      for (const b of s.bubbles) {
        ctx.save();
        if (bubImg && bubImg.complete && bubImg.naturalWidth > 0) {
          ctx.drawImage(bubImg, b.x - 36, b.y - 36, 72, 72);
        } else {
          ctx.strokeStyle = '#80ed99'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(b.x, b.y, 26, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = '#fff'; ctx.font = 'bold 12px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('記憶泡', b.x, b.y + 44);
        ctx.restore();
      }
    }

    if (s.type === 'sky_blocks') {
      drawPoetFullScale(ctx, makeDrawFighter(m.allyId || 'kun_nan', 1120, FLOOR, -1), s.t, '崑南（援護詩友）', false);
      if (s.gustActiveT > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(168, 230, 255, 0.55)'; ctx.lineWidth = 2;
        for (let k = 0; k < 12; k++) {
          const wy = 120 + k * 42;
          const wx = ((s.t * 580 * s.gustDir + k * 130) % W + W) % W;
          ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + s.gustDir * 95, wy); ctx.stroke();
        }
        ctx.restore();
      }
      const trImg = getImg(BUBBLE_PROP_SRC);
      for (const tr of s.treasures) {
        ctx.save();
        ctx.shadowColor = '#ffd86b'; ctx.shadowBlur = 18;
        if (trImg && trImg.complete && trImg.naturalWidth > 0) {
          ctx.drawImage(trImg, tr.x - 40, tr.y - 40, 80, 80);
        }
        ctx.fillStyle = 'rgba(12, 16, 30, 0.88)';
        ctx.fillRect(tr.x - 56, tr.y + 34, 112, 22);
        ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 13px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(tr.label, tr.x, tr.y + 49);
        ctx.restore();
      }
    }

    if (s.type === 'neon_poetry_rush') {
      for (const ns of s.neonSigns) {
        ctx.save();
        if (ns.lit) { ctx.shadowColor = ns.col; ctx.shadowBlur = 24; }
        ctx.fillStyle = ns.lit ? 'rgba(14, 10, 28, 0.92)' : 'rgba(30, 34, 46, 0.78)';
        ctx.fillRect(ns.x - 68, ns.y - 24, 136, 48);
        ctx.strokeStyle = ns.lit ? ns.col : '#5b6478'; ctx.lineWidth = ns.lit ? 3 : 1.5;
        ctx.strokeRect(ns.x - 68, ns.y - 24, 136, 48);
        ctx.fillStyle = ns.lit ? ns.col : '#7c869c';
        ctx.font = 'bold 18px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(ns.label, ns.x, ns.y + 7);
        ctx.restore();
      }
    }

    if (s.type === 'boss_floating') {
      const craneImg = getImg(ORIGAMI_PROP_SRC);
      for (const st of s.craneStars) {
        ctx.save();
        if (craneImg && craneImg.complete && craneImg.naturalWidth > 0) {
          ctx.drawImage(craneImg, st.x - 36, st.y - 36, 72, 72);
        } else {
          ctx.font = '28px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('🦢', st.x, st.y);
        }
        ctx.restore();
      }
    }

    // Enemies & Origami Toys
    s.enemies.forEach(e => drawWraith(ctx, e, s.t));
    s.origamiToys.forEach(t => drawOrigamiToy(ctx, t, s.t));

    // Boss & Clones
    if (s.clones.length > 0) {
      s.clones.forEach(cl => {
        drawPoetFullScale(ctx, makeDrawFighter(s.boss.id, cl.x, cl.y, cl.dir), s.t, '水月幻影', true);
      });
    }
    if (s.boss) {
      if (s.type === 'boss_changan' && s.clones.length > 0) {
        // Golden Moon Reflection tells players which one is the real Boss!
        ctx.save();
        ctx.fillStyle = 'rgba(255, 224, 110, 0.42)';
        ctx.shadowColor = '#ffd86b'; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.ellipse(s.boss.x, FLOOR + 2, 58, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      if (m.bossWraith) {
        drawWraith(ctx, { x: s.boss.x, y: s.boss.y, dir: s.boss.dir, kind: m.bossWraith, hp: s.boss.hp, flash: s.boss.hitFlash }, s.t);
      } else {
        const bf = makeDrawFighter(s.boss.id, s.boss.x, s.boss.y, s.boss.dir, {
          hitstun: s.boss.hitstun, hitFlash: s.boss.hitFlash,
          attack: s.boss.atkT > 0 ? { kind: 'heavy', t: 0.2, startup: 0.1 } : null
        });
        drawPoetFullScale(ctx, bf, s.t, `${m.bossLabel} (${s.boss.hp})`, true);
      }
    }

    // Player
    const pf = makeDrawFighter(p.id, p.x, p.y, p.dir, {
      vx: p.vx, vy: p.vy, blocking: p.blocking, hitstun: p.hitstun,
      hitFlash: p.hitFlash, rollT: p.rollT,
      attack: (p.atkT > 0 && p.atkKind !== 'roll') ? { kind: p.atkKind, t: 0.12, startup: 0.06 } : null
    });
    ctx.save();
    if (p.invuln > 0) ctx.globalAlpha = 0.7;
    if (s.drunkFrenzyT > 0) ctx.filter = 'drop-shadow(0 0 18px #ffd86b)';
    drawPoetFullScale(ctx, pf, s.t, p.blocking ? '🛡 防禦／彈反' : currentStory.heroShort, false);
    ctx.restore();

    if (p.parryFlash > 0) {
      ctx.save();
      ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(p.x, p.y - 120, 90 * (1.2 - p.parryFlash), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    if (p.atkT > 0 && p.atkKind !== 'roll') drawSlashArc(ctx, p, s.t);
    s.projectiles.forEach(pr => drawProjectile(ctx, pr, s.t));

    // Sparks
    for (const sp of s.sparks) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, sp.life * 2);
      ctx.fillStyle = sp.col;
      ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Calligrammes Letter Rain
    if (s.letterRain.length) {
      ctx.save();
      ctx.font = 'italic bold 22px Georgia, serif';
      ctx.fillStyle = 'rgba(255, 224, 130, 0.9)';
      for (const lr of s.letterRain) ctx.fillText(lr.ch, lr.x, lr.y);
      ctx.restore();
    }

    // Floating Popups
    ctx.save();
    ctx.font = 'bold 20px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
    for (const pop of s.popups) {
      ctx.globalAlpha = Math.min(1, pop.t * 1.4);
      ctx.fillStyle = '#000'; ctx.fillText(pop.text, pop.x + 2, pop.y + 2);
      ctx.fillStyle = pop.col; ctx.fillText(pop.text, pop.x, pop.y);
    }
    ctx.restore();

    drawArcadeHUD(ctx, s);

    if (s.failed) {
      ctx.fillStyle = 'rgba(6, 8, 16, 0.78)'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#ff6b81'; ctx.font = 'bold 42px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('任務失敗', W / 2, H / 2 - 22);
      ctx.fillStyle = '#f4ebd9'; ctx.font = '20px "Noto Sans TC", sans-serif';
      ctx.fillText(s.failReason, W / 2, H / 2 + 24);
      ctx.fillStyle = '#ffd86b'; ctx.font = '16px "Noto Sans TC", sans-serif';
      ctx.fillText('請點擊上方「↻ 重試此幕」再戰一次', W / 2, H / 2 + 64);
    }

    ctx.restore();
  }

  function drawSlashArc(ctx, p) {
    ctx.save();
    ctx.translate(p.x + p.dir * 38, p.y - 125);
    if (p.dir < 0) ctx.scale(-1, 1);
    const isHeavy = p.atkKind === 'heavy' || p.atkKind === 'super';
    ctx.strokeStyle = isHeavy ? '#ffd86b' : '#5ce1e6';
    ctx.lineWidth = isHeavy ? 14 : 9;
    ctx.lineCap = 'round';
    ctx.shadowColor = isHeavy ? '#ffae00' : '#5ce1e6';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(0, 0, isHeavy ? 128 : 98, -Math.PI * 0.42, Math.PI * 0.38);
    ctx.stroke();
    ctx.restore();
  }

  function drawCrystal(ctx, c, t, label) {
    const pulse = Math.sin(t * 5 + c.x) * 7;
    const img = getImg(CRYSTAL_PROP_SRC);
    ctx.save();
    ctx.translate(c.x, c.y + pulse);
    ctx.shadowColor = '#ff4d6d'; ctx.shadowBlur = 20;
    if (c.flash > 0) ctx.filter = 'brightness(2.2)';
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -66, -66, 132, 132);
    } else {
      ctx.fillStyle = c.flash > 0 ? '#ffffff' : 'rgba(220, 48, 96, 0.88)';
      ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(28, 0); ctx.lineTo(0, 44); ctx.lineTo(-28, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.filter = 'none';
    ctx.fillStyle = '#ffe28a'; ctx.font = 'bold 13px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`▼ ${label} (${c.hp})`, 0, -68);
    ctx.restore();
  }

  function drawProjectile(ctx, pr, t) {
    ctx.save();
    const isPlayer = pr.from === 'player' || pr.from === 'parry';
    const isSuper = pr.kind === 'super';
    const isWine = pr.kind === 'wine_wave';
    const col = pr.from === 'parry' ? '#ffd86b' : (isWine ? '#80ed99' : (isPlayer ? (isSuper ? '#ffe28a' : '#5ce1e6') : '#ff4d6d'));
    const planeImg = (currentStory.id === 'floating_city' && isPlayer) ? getImg(PAPER_PLANE_PROP_SRC) : null;
    ctx.translate(pr.x, pr.y);
    if (planeImg && planeImg.complete && planeImg.naturalWidth > 0) {
      ctx.scale(pr.vx >= 0 ? 1 : -1, 1);
      ctx.shadowColor = col; ctx.shadowBlur = 16;
      ctx.drawImage(planeImg, -36, -36, 72, 72);
    } else {
      const r = isSuper ? 38 : (isWine ? 28 : 16);
      ctx.shadowColor = col; ctx.shadowBlur = 20;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${isSuper ? 26 : 16}px "Noto Serif TC", serif`;
      ctx.textAlign = 'center';
      ctx.fillText(pr.from === 'parry' ? '反' : (isWine ? '醉' : (isPlayer ? '詩' : '彈')), 0, 6);
    }
    ctx.restore();
  }

  function drawOrigamiToy(ctx, toy, t) {
    const img = getImg(toy.kind === 'crane' ? ORIGAMI_PROP_SRC : PAPER_PLANE_PROP_SRC);
    ctx.save();
    ctx.translate(toy.x, toy.y);
    ctx.rotate(Math.sin(t * 6 + toy.x) * 0.22);
    ctx.globalAlpha = Math.min(1, toy.life);
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -40, -40, 80, 80);
    } else {
      ctx.fillStyle = toy.kind === 'crane' ? '#ffd86b' : '#5ce1e6';
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(24, 6); ctx.lineTo(0, 14); ctx.lineTo(-24, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function drawArcadeHUD(ctx, s) {
    const p = s.player; const m = s.act.mission;
    ctx.save();

    // Left: Player Portrait + HP + POW Bar
    const por = getImg(currentStory.heroPortrait);
    ctx.fillStyle = 'rgba(8, 12, 24, 0.88)';
    ctx.fillRect(22, 14, 468, 60);
    ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 2;
    ctx.strokeRect(22, 14, 468, 60);
    if (por && por.complete && por.naturalWidth > 0) ctx.drawImage(por, 26, 18, 52, 52);
    ctx.fillStyle = '#ffd86b'; ctx.font = 'bold 14px "Noto Sans TC", sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(`1P · ${currentStory.heroShort}`, 88, 32);

    const hpPct = Math.max(0, Math.min(1, p.hp / p.maxHp));
    ctx.fillStyle = '#241822'; ctx.fillRect(88, 38, 390, 14);
    const hpGrad = ctx.createLinearGradient(88, 0, 478, 0);
    hpGrad.addColorStop(0, '#ff4d6d'); hpGrad.addColorStop(0.5, '#ffd86b'); hpGrad.addColorStop(1, '#52e58e');
    ctx.fillStyle = hpGrad; ctx.fillRect(88, 38, 390 * hpPct, 14);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1; ctx.strokeRect(88, 38, 390, 14);

    // Second bar: Drunk Meter for Li Bai Act 1, otherwise POW bar
    const isWine = s.type === 'wine_rhythm';
    const mpPct = isWine ? Math.max(0, Math.min(1, s.drunk / 100)) : Math.max(0, Math.min(1, p.meter / 100));
    ctx.fillStyle = '#111a2e'; ctx.fillRect(88, 56, 310, 10);
    ctx.fillStyle = isWine ? (s.drunk >= 50 ? '#80ed99' : '#64748b') : (mpPct >= 1 ? '#ff70a6' : '#5ce1e6');
    ctx.fillRect(88, 56, 310 * mpPct, 10);
    ctx.fillStyle = mpPct >= 1 ? '#ffe28a' : '#a8d8ff';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(isWine ? `DRK ${Math.round(s.drunk)}%` : (mpPct >= 1 ? 'MAX READY!' : `POW ${Math.floor(p.meter)}%`), 406, 65);

    // Center Badge
    ctx.fillStyle = 'rgba(8, 12, 24, 0.9)';
    ctx.fillRect(W / 2 - 48, 14, 96, 54);
    ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 2;
    ctx.strokeRect(W / 2 - 48, 14, 96, 54);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe28a'; ctx.font = 'bold 24px Impact, sans-serif';
    const isBoss = !!s.boss;
    ctx.fillText(isBoss ? `${Math.ceil(s.bellTimer)}s` : `ACT ${activeActIdx + 1}`, W / 2, 46);
    ctx.fillStyle = '#9fb3d9'; ctx.font = 'bold 10px sans-serif';
    ctx.fillText(isBoss ? 'GIMMICK' : (p.combo >= 2 ? `${p.combo} HIT!` : 'STORY V2'), W / 2, 62);

    // Right: Dynamic Mission Progress Bar
    ctx.fillStyle = 'rgba(8, 12, 24, 0.88)';
    ctx.fillRect(W - 490, 14, 468, 60);
    ctx.strokeStyle = isBoss ? '#ff6b81' : '#5ce1e6'; ctx.lineWidth = 2;
    ctx.strokeRect(W - 490, 14, 468, 60);

    let rTitle = m.gimmickTag || 'MISSION';
    let rPct = 0;
    let rSub = '';
    if (isBoss && s.boss) {
      rTitle = `BOSS · ${m.bossLabel}`;
      rPct = Math.max(0, s.boss.hp / s.boss.maxHp);
      rSub = `HP ${s.boss.hp} / ${s.boss.maxHp}`;
    } else if (s.type === 'seine_catch') {
      rPct = Math.min(1, s.pagesCaught / m.targetPages);
      rSub = `手稿 ${s.pagesCaught} / ${m.targetPages}`;
    } else if (s.type === 'parry_duel') {
      rPct = Math.min(1, s.crystalsBroken / m.targetCrystals);
      rSub = `破核 ${s.crystalsBroken}/${m.targetCrystals} · 彈反 ${s.parriesDone} 次`;
    } else if (s.type === 'calligramme_rain') {
      rPct = Math.min(1, s.kills / m.targetKills);
      rSub = `浮空震碎 ${s.kills} / ${m.targetKills}`;
    } else if (s.type === 'wine_rhythm') {
      rPct = Math.min(1, s.kills / m.targetKills);
      rSub = `醉劍斬影 ${s.kills} / ${m.targetKills}`;
    } else if (s.type === 'feihua_duel') {
      rPct = Math.min(1, s.quizAnswered / m.targetAnswers);
      rSub = `飛花令命中 ${s.quizAnswered} / ${m.targetAnswers}`;
    } else if (s.type === 'sword_lanterns') {
      const litN = s.lanterns.filter(x => x.lit).length;
      rPct = litN / Math.max(1, s.lanterns.length);
      rSub = `已點亮長安燈 ${litN} / ${s.lanterns.length}`;
    } else if (s.type === 'origami_morph') {
      rPct = Math.min(1, (s.morphs + s.bubblesHome) / (m.targetMorphs + m.targetBubbles));
      rSub = `摺紙 ${s.morphs}/${m.targetMorphs} · 記憶泡 ${s.bubblesHome}/${m.targetBubbles}`;
    } else if (s.type === 'sky_blocks') {
      rPct = Math.min(1, s.treasuresGot / m.targetItems);
      rSub = `尋回香港信物 ${s.treasuresGot} / ${m.targetItems}`;
    } else if (s.type === 'neon_poetry_rush') {
      const litN = s.neonSigns.filter(x => x.lit).length;
      rPct = litN / Math.max(1, s.neonSigns.length);
      rSub = `點亮霓虹招牌 ${litN} / ${s.neonSigns.length}`;
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = isBoss ? '#ff9eb1' : '#7ee8fa';
    ctx.font = 'bold 13.5px "Noto Sans TC", sans-serif';
    ctx.fillText(rTitle, W - 36, 32);
    ctx.fillStyle = '#241822'; ctx.fillRect(W - 476, 38, 440, 14);
    ctx.fillStyle = isBoss ? '#ff4d6d' : '#5ce1e6';
    ctx.fillRect(W - 476 + 440 * (1 - rPct), 38, 440 * rPct, 14);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1; ctx.strokeRect(W - 476, 38, 440, 14);
    ctx.fillStyle = '#dce3f2'; ctx.font = 'bold 11.5px "Noto Sans TC", sans-serif';
    ctx.fillText(rSub, W - 36, 66);

    ctx.restore();
  }

  function renderEdu(body) {
    const cleared = Boolean(SAVE.unlockedStories && SAVE.unlockedStories[currentStory.id]);
    body.innerHTML = `
      <div class="story-hub">
        <div class="story-ch-card done">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <div>
              <h3>📜 《${currentStory.titleZh}》全詩賞析卡 &amp; 歷史對照</h3>
              <div class="story-ch-meta">${currentStory.poemAuthorMeta}</div>
            </div>
            <span class="story-title-pill">${cleared ? `★ 已解鎖稱號：${currentStory.rewardTitle}` : `通關第四幕即可解鎖稱號「${currentStory.rewardTitle}」`}</span>
          </div>
        </div>
        <div class="story-edu-grid">
          ${currentStory.fullPoem.map((st, idx) => `
            <div class="story-edu-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <h4 style="margin:0">${st.label}</h4>
                <button class="story-btn" data-recite="${idx}">${currentStory.reciteLang === 'fr' ? '🔊 朗誦法文' : '🔊 中文（粵語）朗誦'}</button>
              </div>
              <div class="story-sub-fr" style="font-size:14.5px;margin-bottom:6px">${st.orig.replace(/\n/g, '<br>')}</div>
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
        if (st) speakVerse(st.recite || st.orig, currentStory.reciteLang);
      });
    });
  }

  window.addEventListener('keydown', (e) => {
    const ov = document.getElementById('story-overlay');
    if (!ov || ov.classList.contains('hidden')) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeStory();
      return;
    }
    if (viewMode === 'stage') {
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
    if (btn) btn.addEventListener('click', () => openStory());
  });

  window.StoryMode = { open: openStory, close: closeStory, selectStory, catalog: STORY_CATALOG };
})();
