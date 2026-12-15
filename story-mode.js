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
            type: 'protect_ally',
            duration: 40,
            targetKills: 10,
            maxInterrupts: 3,
            allyId: 'baudelaire',
            allyName: '波德萊爾（守護目標）',
            wraithKind: 'dementor',
            enemyLabel: '憂鬱之影',
            banishPopup: '驅散憂鬱 +1',
            interruptText: '波德萊爾被打斷！',
            failReason: '波德萊爾被打斷 3 次，憂鬱吞沒了左岸！'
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
            }
          ],
          mission: {
            type: 'no_harm_crystals',
            targetCrystals: 3,
            targetBlocks: 3,
            crystalLabel: '執念結晶',
            poetPair: [
              { id: 'verlaine', name: '魏爾倫' },
              { id: 'rimbaud', name: '蘭波' }
            ],
            failReason: '體力耗盡，布魯塞爾的槍聲未散。'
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
            }
          ],
          mission: {
            type: 'combo_censors',
            targetKills: 8,
            wraithKind: 'censor',
            enemyLabel: '審查暗影',
            rejectPopup: '格式不合！',
            breakPopup: '超現實粉碎！',
            failReason: '被刻板格式淹沒了……'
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
            type: 'boss_duel',
            bossId: 'guillaume_apollinaire',
            bossLabel: '執念殘影',
            tideLabel: '🔔 午夜鐘聲潮汐！雙方氣槽 +20%',
            rainText: "Il pleut des voix de femmes comme si elles étaient mortes même dans le souvenir ",
            failReason: '你被自己的遺憾困在午夜的橋上了……'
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
            }
          ],
          mission: {
            type: 'protect_ally',
            duration: 40,
            targetKills: 10,
            maxInterrupts: 3,
            allyId: 'dufu',
            allyName: '杜甫（守護目標）',
            wraithKind: 'dementor',
            enemyLabel: '仕途幻影',
            banishPopup: '醉劍破妄 +1',
            interruptText: '杜甫詩興被打斷！',
            failReason: '仕途流言淹沒了酒肆！'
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
            }
          ],
          mission: {
            type: 'no_harm_crystals',
            targetCrystals: 3,
            targetBlocks: 3,
            crystalLabel: '功名結晶',
            poetPair: [
              { id: 'dufu', name: '杜甫' },
              { id: 'gao_shi', name: '高適' }
            ],
            failReason: '功名執念反噬，吹台風雪蔽日。'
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
            type: 'combo_censors',
            targetKills: 8,
            wraithKind: 'censor',
            enemyLabel: '僵化暗影',
            rejectPopup: '格律不符！',
            breakPopup: '狂草破格！',
            failReason: '詩氣中斷，未能衝破宮門枷鎖……'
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
            type: 'boss_duel',
            bossId: 'libai',
            bossLabel: '官袍執念李白',
            tideLabel: '🍶 清酒明月潮！雙方氣槽 +20%',
            rainText: '舉杯邀明月對影成三人天生我材必有用千金散盡還復來',
            failReason: '你仍被長安虛名留住了腳步……'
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
      poemAuthorMeta: '作者：西西（1937–2022）× 也斯（梁秉鈞，1949–2013） · 致敬香港都市文學',
      summaryZh: '八十年代香港舊區與新市鎮交界，鋼鐵幽靈般的「推土機暗影」正吞噬屋邨與渡輪記憶。西西與也斯並肩穿梭舊香港舞台，把它們重新變回飛舞的紙摺玩具！',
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
          label: '西西《可不可以說》日常詩心',
          recite: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光與微風。',
          orig: '可不可以說，每一枚紙摺小船，／都裝得下一個下午的陽光與微風。',
          zh: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光、書本與街坊問候。',
          en: 'May we say that every folded paper boat holds an entire afternoon of sunlight and breeze?',
          note: '將沉重時代感輕盈轉化為手作玩具與日常微小事物。'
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
          label: '雙城共鳴（渡輪與紙鶴）',
          recite: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
          orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
          zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回天星碼頭與海風之上。',
          en: 'Memory cannot be erased by bulldozers; it folds into paper cranes over Victoria Harbour.',
          note: '戰鬥不是毀滅，而是把冰冷鋼鐵變回有溫度的紙摺玩具。'
        }
      ],
      historyFacts: [
        {
          fact: '西西 1986 年發表《浮城誌異》、1975 年發表《我城》，晚年改練左手寫作並親手縫製布偶「縫熊」。',
          fantasy: '遊戲把她「以手作玩具抗衡冰冷現代化」的精神化作戰鬥魔法——推土機暗影被擊倒後會變回紙摺玩具！'
        },
        {
          fact: '也斯（梁秉鈞）大量書寫香港茶室、舊區街道與食物記憶，與西西同為香港本土現代文學雙璧。',
          fantasy: '西西與也斯在八十年代屋邨、沙田中心與天星碼頭並肩守護城市記憶。'
        }
      ],
      acts: [
        {
          id: 'hk_act1',
          name: '第一幕：八十年代舊邨午後',
          subTitle: '西西 × 也斯 · 把「推土機暗影」變回紙摺玩具',
          verseHint: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光',
          objectiveSummary: '守護轉化戰：保護在屋邨寫筆記的也斯 40 秒，或把 10 隻「推土機暗影」打回紙摺玩具（勿被打斷 3 次）。',
          stageImg: 'assets/stages/hk_estate_80s.jpg',
          intro: [
            {
              speaker: '西西',
              role: '獨白與互動 · 八十年代舊屋邨',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_estate_80s.jpg',
              actors: [{ id: 'xixi', x: 360, facing: 1 }, { id: 'yeshi', x: 840, facing: -1 }],
              previewWraiths: 'bulldozer',
              orig: '浮城既不沉沒，也不上升，／只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              zh: '浮城既不沉沒，也不上升，只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              en: 'The floating city neither sinks nor rises, balanced by the hands and memories of its people.',
              narration: '午後屋邨天井飄進數隻鋼鐵幽靈般的「推土機暗影」！西西對也斯笑道：「你繼續記錄街坊故事，我把它們通通變回紙摺玩具！」'
            }
          ],
          mission: {
            type: 'protect_ally',
            duration: 40,
            targetKills: 10,
            maxInterrupts: 3,
            allyId: 'yeshi',
            allyName: '也斯（守護目標）',
            wraithKind: 'bulldozer',
            enemyLabel: '推土機暗影',
            banishPopup: '變回紙摺玩具！',
            interruptText: '也斯筆記被打斷！',
            failReason: '舊邨記憶被推土機震碎了！'
          },
          outro: [
            {
              speaker: '也斯',
              role: '互動 · 街巷筆記保全',
              portrait: 'assets/portraits/yeshi.jpg',
              stage: 'assets/stages/hk_estate_80s.jpg',
              actors: [{ id: 'xixi', x: 420, facing: 1 }, { id: 'yeshi', x: 800, facing: -1 }],
              orig: '在舊樓與新牆之間，／我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
              zh: '在舊樓與新牆之間，我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
              en: 'Between old buildings and new walls, we relearn how to see Hong Kong in neon and rain.',
              narration: '也斯拾起地上的紙摺巴士，點頭微笑：「鋼鐵只要放進你的故事裡，就重獲溫度了。」'
            }
          ]
        },
        {
          id: 'hk_act2',
          name: '第二幕：圍板與記憶',
          subTitle: '零殺傷 · 擊碎「拆遷結晶」',
          verseHint: '每一枚紙摺小船，都裝得下一個下午的陽光與微風',
          objectiveSummary: '零殺傷破障戰：不可誤傷在場守護書攤的也斯！擊碎 3 顆紅色「拆遷結晶」，並防禦（S / ↓）擋下 3 次震波。',
          stageImg: 'assets/stages/hongkong_1980.jpg',
          intro: [
            {
              speaker: '西西 & 也斯',
              role: '互動 · 舊區街角圍板',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hongkong_1980.jpg',
              actors: [{ id: 'xixi', x: 300, facing: 1 }, { id: 'yeshi', x: 820, facing: -1 }],
              orig: '可不可以說，每一枚紙摺小船，／都裝得下一個下午的陽光與微風。',
              zh: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光與微風。',
              en: 'May we say each folded paper boat holds an afternoon of sunlight and breeze?',
              narration: '圍板周圍浮現 3 顆紅色「拆遷結晶」，請專心擊碎結晶並以防禦擋下推土震波！'
            }
          ],
          mission: {
            type: 'no_harm_crystals',
            targetCrystals: 3,
            targetBlocks: 3,
            crystalLabel: '拆遷結晶',
            poetPair: [
              { id: 'yeshi', name: '也斯' },
              { id: 'xixi', name: '西西分身' }
            ],
            failReason: '城市圍板淹沒了記憶街角。'
          },
          outro: [
            {
              speaker: '也斯',
              role: '互動 · 書攤重現燈火',
              portrait: 'assets/portraits/yeshi.jpg',
              stage: 'assets/stages/hongkong_1980.jpg',
              actors: [{ id: 'xixi', x: 420, facing: 1 }, { id: 'yeshi', x: 800, facing: -1 }],
              orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
              zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
              en: 'Memory cannot be erased by bulldozers; it folds into paper cranes above Victoria Harbour.',
              narration: '結晶裂成紙鶴飛散，老書攤與涼茶舖重新亮起暖黃燈光。'
            }
          ]
        },
        {
          id: 'hk_act3',
          name: '第三幕：商場幻境',
          subTitle: '摺疊「千篇一律暗影」',
          verseHint: '把鋼鐵壓迫摺成靈巧玩具！',
          objectiveSummary: '詩藝連段試煉：複製暗影無視單發普攻！用必殺技（L / F）、大絕招或 5 Hit 連段把 8 隻暗影摺成紙玩具！',
          stageImg: 'assets/stages/hk_shatin_center.jpg',
          intro: [
            {
              speaker: '西西',
              role: '獨白 · 沙田新市鎮天橋',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_shatin_center.jpg',
              actors: [{ id: 'xixi', x: 400, facing: 1 }],
              previewWraiths: 'bulldozer',
              orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
              zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
              en: 'Memory folds into paper cranes over the harbour.',
              narration: '商場裡走出面目模糊的「複製暗影」，以想像力連段把它們統統摺成紙風車與紙船！'
            }
          ],
          mission: {
            type: 'combo_censors',
            targetKills: 8,
            wraithKind: 'bulldozer',
            enemyLabel: '複製暗影',
            rejectPopup: '太單調無效！',
            breakPopup: '摺成紙玩具！',
            failReason: '被千篇一律的廣告看板淹沒了……'
          },
          outro: [
            {
              speaker: '西西',
              role: '獨白 · 玩具重回街角',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_shatin_center.jpg',
              actors: [{ id: 'xixi', x: 640, facing: 1 }],
              orig: '可不可以說，每一枚紙摺小船，／都裝得下一個下午的陽光與微風。',
              zh: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光與微風。',
              en: 'Every paper boat holds sunlight and breeze.',
              narration: '下一站，前往維港天星碼頭！'
            }
          ]
        },
        {
          id: 'hk_act4',
          name: '終章：浮城天際',
          subTitle: '對決「記憶推土機巨影」',
          verseHint: '靠居民的記憶與雙手維持平衡',
          objectiveSummary: '1v1 浮城守護戰：擊敗「記憶推土機巨影」。每 12 秒「維港渡輪鐘潮」推開雙方並補充 +20% 氣槽！',
          stageImg: 'assets/stages/hk_starferry_80s.jpg',
          intro: [
            {
              speaker: '記憶推土機巨影',
              role: '終章對峙 · 1980s 天星碼頭',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_starferry_80s.jpg',
              actors: [{ id: 'xixi', x: 340, facing: 1 }, { id: 'xixi', x: 920, facing: -1, shadow: true }],
              orig: '浮城既不沉沒，也不上升，／只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              zh: '浮城既不沉沒，也不上升，只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              en: 'The floating city holds its balance by the hands and memory of its people.',
              narration: '所有被拆遷的鋼鐵執念聚成巨影——讓它見識香港故事最溫柔也最堅韌的力量！'
            }
          ],
          mission: {
            type: 'boss_duel',
            bossId: 'xixi',
            bossWraith: 'bulldozer',
            bossLabel: '推土機巨影',
            tideLabel: '⛴ 維港渡輪鐘潮！雙方氣槽 +20%',
            rainText: '紙船紙鶴浮城我城天星碼頭渡輪海風陽光記憶手藝街坊茶室霓虹舊邨',
            failReason: '海霧掩蓋了碼頭鐘樓……'
          },
          outro: [
            {
              speaker: '西西 & 也斯',
              role: '尾聲互動 · 浮城重歸平靜',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/xixi_floating_city.jpg',
              actors: [{ id: 'xixi', x: 460, facing: 1 }, { id: 'yeshi', x: 780, facing: -1 }],
              orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
              zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
              en: 'Paper cranes glide across the evening sky of the Floating City.',
              narration: '推土機巨影緩緩摺疊成彩紙天鵝停泊於維港水面。你已解鎖「浮城摺紙師」稱號與粵語賞析卡！'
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

  // Preload bespoke Dementor, Bulldozer, Crystal & Origami sprites
  const WRAITH_DEMENTOR_SRC = 'assets/sprites/shadow_dementor.png?v=20261215c';
  const WRAITH_BULLDOZER_SRC = 'assets/sprites/shadow_bulldozer.png?v=20261215c';
  const CRYSTAL_PROP_SRC = 'assets/sprites/obsession_crystal.png?v=20261215e';
  const ORIGAMI_PROP_SRC = 'assets/sprites/origami_crane.png?v=20261215e';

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
    }
    if (!pool.length) return null;
    const isMaleName = n => /\b(paul|henri|thomas|remy|nicolas|daniel|claude|antoine|alain|guillaume|wanlung|danny|male|man)\b|男/i.test(n || '');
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
                <span>${st.heroShort} · ${st.reciteLang === 'zh-HK' ? '粵語朗誦' : '法文朗誦'} · ${st.titleSub}</span>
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
    getImg(WRAITH_DEMENTOR_SRC);
    getImg(WRAITH_BULLDOZER_SRC);

    state = {
      act,
      type: m.type,
      phase: skipIntro ? 'play' : 'dialogue', // dialogue | play | outro_dialogue
      dialogueQueue: skipIntro ? [] : act.intro.slice(),
      dialogueIdx: 0,
      t: 0,
      missionT: 0,
      done: false,
      failed: false,
      failReason: '',
      bgSrc: act.stageImg,
      player: {
        id: currentStory.heroId,
        x: 280, y: FLOOR, vx: 0, vy: 0, dir: 1, hp: 100, maxHp: 100,
        meter: 45, blocking: false, invuln: 0, atkT: 0, atkKind: '',
        atkHitIds: new Set(), combo: 0, comboT: 0, hitstun: 0, hitFlash: 0, rollT: 0
      },
      enemies: [],
      crystals: [],
      projectiles: [],
      popups: [],
      letterRain: [],
      origamiToys: [],
      ambientDrops: Array.from({ length: 42 }, () => ({
        x: Math.random() * W, y: Math.random() * H, sp: 260 + Math.random() * 240
      })),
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

    if (m.type === 'no_harm_crystals') {
      // Easy ground-attack / short-hop height so players immediately see & hit all 3 crystals
      state.crystals = [
        { id: 'c1', x: 380, y: FLOOR - 135, hp: 3, maxHp: 3, flash: 0 },
        { id: 'c2', x: 640, y: FLOOR - 145, hp: 3, maxHp: 3, flash: 0 },
        { id: 'c3', x: 900, y: FLOOR - 135, hp: 3, maxHp: 3, flash: 0 }
      ];
      const pair = m.poetPair || [];
      // Poets stand firmly on left & right flanks (no awkward skating/sliding!)
      state.poets = [
        { id: pair[0].id, name: pair[0].name, x: 165, dir: 1 },
        { id: pair[1].id, name: pair[1].name, x: 1115, dir: -1 }
      ];
      state.player.x = 520;
    } else if (m.type === 'boss_duel') {
      state.boss = {
        id: m.bossId || currentStory.heroId,
        x: 960, y: FLOOR, dir: -1, hp: 180, maxHp: 180,
        aiT: 0.7, atkT: 0, hitstun: 0, hitFlash: 0, atkDidHit: false
      };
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
    const d = state.dialogueQueue[state.dialogueIdx];
    if (!d) {
      finishDialogue();
      return;
    }
    state.bgSrc = d.stage || state.act.stageImg;
    const box = document.getElementById('story-rpg-box');
    if (box) box.classList.remove('hidden');
    document.getElementById('rpg-portrait').src = d.portrait || currentStory.heroPortrait;
    document.getElementById('rpg-name').textContent = d.speaker;
    document.getElementById('rpg-role').textContent = `${d.role} (${state.dialogueIdx + 1}/${state.dialogueQueue.length})`;
    document.getElementById('rpg-orig').textContent = `« ${(d.orig || '').replace(/\n/g, ' / ')} »`;

    const zhEl = document.getElementById('rpg-zh');
    const enEl = document.getElementById('rpg-en');
    const narrEl = document.getElementById('rpg-narr');
    const narrZh = d.narration || '';
    const narrEn = d.narrationEn || NARRATION_EN[narrZh] || d.en || '';

    if (langMode === 'zh') {
      zhEl.style.display = currentStory.reciteLang === 'fr' ? 'block' : 'none';
      zhEl.textContent = d.zh || '';
      enEl.style.display = 'none';
      narrEl.textContent = narrZh;
    } else if (langMode === 'en') {
      zhEl.style.display = 'none';
      enEl.style.display = 'block';
      enEl.textContent = d.en || '';
      narrEl.textContent = narrEn;
    } else {
      zhEl.style.display = currentStory.reciteLang === 'fr' ? 'block' : 'none';
      zhEl.textContent = d.zh || '';
      enEl.style.display = 'block';
      enEl.textContent = d.en || '';
      narrEl.textContent = narrEn && narrEn !== narrZh ? `${narrZh}  /  ${narrEn}` : narrZh;
    }

    const nextBtn = document.getElementById('rpg-next');
    if (nextBtn) {
      nextBtn.textContent = (state.dialogueIdx + 1 < state.dialogueQueue.length)
        ? (langMode === 'en' ? 'Next [SPACE] ▶' : '繼續 [SPACE] ▶')
        : (state.phase === 'dialogue'
          ? (langMode === 'en' ? 'Start Mission [SPACE] ⚔️' : '開始任務 [SPACE] ⚔️')
          : (langMode === 'en' ? 'Next Act [SPACE] ▶' : '前往下一幕 [SPACE] ▶'));
    }
    if (!silentRefresh) speakVerse(d.orig || d.zh, currentStory.reciteLang);
  }

  function hideDialogueBox() {
    const box = document.getElementById('story-rpg-box');
    if (box) box.classList.add('hidden');
  }

  function advanceDialogue() {
    if (!state || (state.phase !== 'dialogue' && state.phase !== 'outro_dialogue')) return;
    state.dialogueIdx++;
    if (state.dialogueIdx >= state.dialogueQueue.length) {
      finishDialogue();
    } else {
      showCurrentDialogue();
    }
  }

  function finishDialogue() {
    if (!state) return;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    hideDialogueBox();
    if (state.phase === 'dialogue') {
      state.bgSrc = state.act.stageImg;
      state.phase = 'play';
      clearInputs();
    } else if (state.phase === 'outro_dialogue') {
      if (activeActIdx + 1 < currentStory.acts.length) {
        launchAct(activeActIdx + 1, false);
      } else {
        stopLoop();
        viewMode = 'edu';
        render();
      }
    }
  }

  function addPopup(x, y, text, col) {
    if (state) state.popups.push({ x, y, text, col: col || '#ffd86b', t: 1.05 });
  }
  function keyDown(list) { return list.some(k => heldKeys[k]); }
  function keyTap(list) { return list.some(k => justKeys[k]); }

  function updateStage(dt) {
    const s = state;
    s.t += dt;

    // Ambient atmosphere (rain / moon dust / paper)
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

    if (s.phase !== 'play') {
      if (keyTap(['Space', 'Enter'])) advanceDialogue();
      updateHudText();
      return;
    }

    if (s.done || s.failed) {
      updateHudText();
      return;
    }

    s.missionT += dt;
    const p = s.player;
    if (p.invuln > 0) p.invuln -= dt;
    if (p.hitstun > 0) p.hitstun -= dt;
    if (p.hitFlash > 0) p.hitFlash -= dt;
    if (p.rollT > 0) p.rollT -= dt;
    if (p.comboT > 0) {
      p.comboT -= dt;
      if (p.comboT <= 0) p.combo = 0;
    }

    const moveL = keyDown(['KeyA', 'ArrowLeft']);
    const moveR = keyDown(['KeyD', 'ArrowRight']);
    const jumpTap = keyTap(['KeyW', 'ArrowUp']);
    p.blocking = keyDown(['KeyS', 'ArrowDown']) && p.y >= FLOOR - 1 && p.atkT <= 0;

    if (p.hitstun <= 0 && p.atkT <= 0) {
      const spd = p.blocking ? 95 : 410;
      p.vx = ((moveR ? 1 : 0) - (moveL ? 1 : 0)) * spd;
      if (moveL && !moveR) p.dir = -1;
      if (moveR && !moveL) p.dir = 1;
      if (jumpTap && p.y >= FLOOR - 1) {
        p.vy = -780;
        toneSfx(420, 0.08, 'sine', 0.08);
      }
      if (keyTap(['KeyI', 'KeyX'])) {
        p.invuln = 0.38; p.rollT = 0.3;
        p.vx = p.dir * 690;
        p.atkT = 0.24; p.atkKind = 'roll';
        toneSfx(520, 0.1, 'triangle', 0.09);
      } else if (keyTap(['KeyJ', 'KeyE'])) {
        p.atkT = 0.24; p.atkKind = 'light'; p.atkHitIds.clear();
        toneSfx(620, 0.06, 'square', 0.07);
      } else if (keyTap(['KeyK', 'KeyR'])) {
        p.atkT = 0.36; p.atkKind = 'heavy'; p.atkHitIds.clear();
        toneSfx(320, 0.11, 'sawtooth', 0.09);
      } else if (keyTap(['KeyL', 'KeyF'])) {
        p.atkT = 0.38; p.atkKind = 'special'; p.atkHitIds.clear();
        p.meter = Math.min(100, p.meter + 10);
        s.projectiles.push({ from: 'player', kind: 'special', x: p.x + p.dir * 65, y: p.y - 125, vx: p.dir * 720, dmg: 22, life: 1.3 });
        toneSfx(740, 0.14, 'triangle', 0.12);
      } else if (keyTap(['Space', 'KeyV']) && p.meter >= 100) {
        p.meter = 0;
        p.atkT = 0.58; p.atkKind = 'super'; p.atkHitIds.clear(); p.invuln = 0.65;
        s.projectiles.push({ from: 'player', kind: 'super', x: p.x + p.dir * 75, y: p.y - 135, vx: p.dir * 820, dmg: 54, life: 1.5 });
        addPopup(p.x, p.y - 255, 'POETIC MAX SUPER!', '#5ce1e6');
        toneSfx(880, 0.28, 'sawtooth', 0.15);
      }
    } else if (p.atkT > 0) {
      p.atkT -= dt;
      if (p.atkKind !== 'roll') p.vx *= 0.85;
    }

    p.x = Math.max(64, Math.min(W - 64, p.x + p.vx * dt));
    p.vy += 1880 * dt;
    p.y += p.vy * dt;
    if (p.y >= FLOOR) { p.y = FLOOR; p.vy = 0; }

    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      pr.x += pr.vx * dt;
      pr.life -= dt;
      if (pr.life <= 0 || pr.x < -80 || pr.x > W + 80) s.projectiles.splice(i, 1);
    }

    if (s.type === 'protect_ally') updateProtect(dt);
    else if (s.type === 'no_harm_crystals') updateCrystals(dt);
    else if (s.type === 'combo_censors') updateCensors(dt);
    else if (s.type === 'boss_duel') updateBoss(dt);

    for (let i = s.popups.length - 1; i >= 0; i--) {
      s.popups[i].y -= 44 * dt;
      s.popups[i].t -= dt;
      if (s.popups[i].t <= 0) s.popups.splice(i, 1);
    }
    for (let i = s.origamiToys.length - 1; i >= 0; i--) {
      const t = s.origamiToys[i];
      t.y -= 38 * dt;
      t.life -= dt;
      if (t.life <= 0) s.origamiToys.splice(i, 1);
    }
    updateHudText();
  }

  function playerMeleeBox() {
    const p = state.player;
    if (p.atkT <= 0 || p.atkKind === 'roll') return null;
    const range = p.atkKind === 'heavy' ? 175 : (p.atkKind === 'light' ? 140 : 165);
    return {
      x1: p.dir > 0 ? p.x : p.x - range,
      x2: p.dir > 0 ? p.x + range : p.x,
      y1: p.y - 245,
      y2: p.y + 10
    };
  }
  function boxHits(b, x, y, r) {
    return b && x + r >= b.x1 && x - r <= b.x2 && y + r >= b.y1 && y - r <= b.y2;
  }

  function updateProtect(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 5) {
      s.spawnTimer = 1.9;
      const fromLeft = Math.random() < 0.5;
      s.enemies.push({
        id: Math.random(), x: fromLeft ? 30 : W - 30, y: FLOOR,
        dir: fromLeft ? 1 : -1, hp: 2, maxHp: 2, speed: 120 + Math.random() * 55,
        label: m.enemyLabel, kind: m.wraithKind || 'dementor', flash: 0
      });
    }
    const mb = playerMeleeBox();
    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      if (e.flash > 0) e.flash -= dt;
      const dx = (W / 2) - e.x;
      e.dir = dx >= 0 ? 1 : -1;
      e.x += e.dir * e.speed * dt;
      let hit = false;
      if (mb && !p.atkHitIds.has(e.id) && boxHits(mb, e.x, e.y - 120, 62)) {
        p.atkHitIds.add(e.id);
        e.hp -= (p.atkKind === 'heavy' || p.atkKind === 'special' || p.atkKind === 'super') ? 2 : 1;
        e.x -= e.dir * 52;
        hit = true;
      }
      for (const pr of s.projectiles) {
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 68 && Math.abs(pr.y - (e.y - 120)) < 110) {
          e.hp -= 2; hit = true;
        }
      }
      if (hit) { e.flash = 0.16; p.meter = Math.min(100, p.meter + 12); toneSfx(240, 0.08, 'square', 0.08); }
      if (e.hp <= 0) {
        s.kills++;
        addPopup(e.x, e.y - 210, m.banishPopup || '驅散暗影 +1', '#5ce1e6');
        if (currentStory.id === 'floating_city') {
          s.origamiToys.push({ x: e.x, y: e.y - 120, icon: ['🦢', '⛵', '✈', '🎐'][s.kills % 4], life: 1.6 });
        }
        s.enemies.splice(i, 1);
        continue;
      }
      if (Math.abs(e.x - W / 2) < 58) {
        s.interrupts++;
        addPopup(W / 2, FLOOR - 260, `${m.interruptText} (${s.interrupts}/3)`, '#ff6b81');
        toneSfx(140, 0.22, 'sawtooth', 0.14);
        s.enemies.splice(i, 1);
      }
    }
    if (s.interrupts >= 3) failMission(m.failReason);
    else if (s.kills >= m.targetKills || s.missionT >= m.duration) winMission(false);
  }

  function updateCrystals(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0) {
      s.spawnTimer = 2.4;
      const shooter = s.poets[Math.floor(Math.random() * s.poets.length)];
      const dirToP = p.x >= shooter.x ? 1 : -1;
      s.projectiles.push({ from: 'obsession', x: shooter.x + dirToP * 40, y: FLOOR - 125, vx: dirToP * 340, life: 3.5, warned: false });
    }
    // Poets stand firmly in place facing the player (zero sliding!)
    s.poets.forEach(po => {
      po.dir = p.x >= po.x ? 1 : -1;
    });

    const mb = playerMeleeBox();
    for (const po of s.poets) {
      const pid = 'poet_' + po.name;
      if (mb && !p.atkHitIds.has(pid) && boxHits(mb, po.x, FLOOR - 120, 48)) {
        p.atkHitIds.add(pid);
        s.poetHits++;
        addPopup(po.x, FLOOR - 260, `勿攻擊 ${po.name}！請打中間紅晶`, '#ffd86b');
        toneSfx(180, 0.14, 'triangle', 0.1);
      }
    }
    for (let i = s.crystals.length - 1; i >= 0; i--) {
      const c = s.crystals[i];
      if (c.flash > 0) c.flash -= dt;
      let hit = false;
      if (mb && !p.atkHitIds.has(c.id) && boxHits(mb, c.x, c.y, 70)) {
        p.atkHitIds.add(c.id);
        c.hp -= (p.atkKind === 'heavy' || p.atkKind === 'special' || p.atkKind === 'super') ? 2 : 1;
        hit = true;
      }
      for (let j = s.projectiles.length - 1; j >= 0; j--) {
        const pr = s.projectiles[j];
        if (pr.from === 'player' && Math.hypot(pr.x - c.x, pr.y - c.y) < 82) {
          c.hp -= 2; s.projectiles.splice(j, 1); hit = true;
        }
      }
      if (hit) { c.flash = 0.2; p.meter = Math.min(100, p.meter + 18); toneSfx(780, 0.12, 'triangle', 0.12); }
      if (c.hp <= 0) {
        s.crystalsBroken++;
        addPopup(c.x, c.y - 65, `紅晶碎裂！(${s.crystalsBroken}/3)`, '#5ce1e6');
        s.crystals.splice(i, 1);
      }
    }
    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      if (pr.from !== 'obsession') continue;
      if (!pr.warned && Math.abs(pr.x - p.x) < 250 && s.blocksDone < m.targetBlocks) {
        pr.warned = true;
        addPopup(p.x, p.y - 265, '🛡 按住 S / ↓ 防禦紅球！', '#8be99a');
      }
      if (Math.abs(pr.x - p.x) < 58 && Math.abs(pr.y - (p.y - 120)) < 120) {
        if (p.invuln > 0) { addPopup(p.x, p.y - 240, '幻影閃過！', '#b8c4e0'); continue; }
        s.projectiles.splice(i, 1);
        if (p.blocking) {
          s.blocksDone++; p.meter = Math.min(100, p.meter + 20); p.hp = Math.min(p.maxHp, p.hp + 8);
          addPopup(p.x, p.y - 240, `✓ 成功防禦 (${s.blocksDone}/${m.targetBlocks}) +HP`, '#8be99a');
          toneSfx(540, 0.1, 'triangle', 0.12);
        } else {
          p.hp = Math.max(0, p.hp - 10); p.hitstun = 0.18; p.hitFlash = 0.18;
          addPopup(p.x, p.y - 240, '按住 S 可防禦！', '#ff6b81');
          toneSfx(180, 0.14, 'sawtooth', 0.11);
        }
      }
    }
    if (p.hp <= 0) failMission(m.failReason);
    else if (s.crystalsBroken >= m.targetCrystals && s.blocksDone >= m.targetBlocks) winMission(false);
  }

  function updateCensors(dt) {
    const s = state; const m = s.act.mission; const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 4) {
      s.spawnTimer = 2.0;
      const fromLeft = Math.random() < 0.5;
      s.enemies.push({
        id: Math.random(), x: fromLeft ? 40 : W - 40, y: FLOOR,
        dir: fromLeft ? 1 : -1, hp: 3, maxHp: 3, speed: 105 + Math.random() * 40,
        label: m.enemyLabel, kind: m.wraithKind || 'censor', flash: 0
      });
    }
    const mb = playerMeleeBox();
    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i];
      if (e.flash > 0) e.flash -= dt;
      const dx = p.x - e.x;
      e.dir = dx >= 0 ? 1 : -1;
      e.x += e.dir * e.speed * dt;
      if (mb && !p.atkHitIds.has(e.id) && boxHits(mb, e.x, e.y - 120, 62)) {
        p.atkHitIds.add(e.id);
        p.combo++; p.comboT = 2.2; p.meter = Math.min(100, p.meter + 14);
        e.flash = 0.16;
        if (p.atkKind === 'special' || p.atkKind === 'super' || p.combo >= 5) {
          e.hp -= 3;
          addPopup(e.x, e.y - 220, p.combo >= 5 ? `${p.combo} HIT ${m.breakPopup}` : m.breakPopup, '#5ce1e6');
          toneSfx(700, 0.12, 'triangle', 0.12);
        } else {
          addPopup(e.x, e.y - 220, `${m.rejectPopup || '格式不合！'} (連段 ${p.combo}/5)`, '#ffd86b');
          e.x -= e.dir * 42;
          toneSfx(260, 0.06, 'square', 0.07);
        }
      }
      for (const pr of s.projectiles) {
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 68 && Math.abs(pr.y - (e.y - 120)) < 110) {
          e.hp -= 3; p.combo++; p.comboT = 2.2;
          addPopup(e.x, e.y - 220, m.breakPopup || '詩藝破格！', '#5ce1e6');
        }
      }
      if (e.hp <= 0) {
        s.kills++;
        if (currentStory.id === 'floating_city') {
          s.origamiToys.push({ x: e.x, y: e.y - 120, icon: ['🦢', '⛵', '✈', '🎐'][s.kills % 4], life: 1.6 });
        }
        s.enemies.splice(i, 1);
        continue;
      }
      if (Math.abs(e.x - p.x) < 56 && p.invuln <= 0 && p.hitstun <= 0) {
        if (!p.blocking) {
          p.hp = Math.max(0, p.hp - 10); p.hitstun = 0.25; p.hitFlash = 0.2; p.combo = 0;
          addPopup(p.x, p.y - 240, '被打斷連段！', '#ff6b81');
        } else {
          addPopup(p.x, p.y - 240, '防禦！', '#8be99a');
        }
        e.x -= e.dir * 95;
      }
    }
    if (p.hp <= 0) failMission(m.failReason);
    else if (s.kills >= m.targetKills) winMission(false);
  }

  function updateBoss(dt) {
    const s = state; const m = s.act.mission; const p = s.player; const b = s.boss;
    s.bellTimer -= dt;
    if (s.bellTimer <= 0) {
      s.bellTimer = 12;
      p.meter = Math.min(100, p.meter + 20);
      s.tideWave = { t: 1.2 };
      p.x = Math.max(64, Math.min(W - 64, p.x + (p.x < W / 2 ? -170 : 170)));
      b.x = Math.max(64, Math.min(W - 64, b.x + (b.x < W / 2 ? -170 : 170)));
      addPopup(W / 2, 180, m.tideLabel || '🔔 鐘聲潮汐！雙方氣槽 +20%', '#5ce1e6');
      toneSfx(330, 0.45, 'sine', 0.16);
    }
    if (s.tideWave) { s.tideWave.t -= dt; if (s.tideWave.t <= 0) s.tideWave = null; }
    if (b.hitFlash > 0) b.hitFlash -= dt;
    if (b.hitstun > 0) b.hitstun -= dt;
    else {
      const dx = p.x - b.x;
      b.dir = dx >= 0 ? 1 : -1;
      if (b.atkT > 0) {
        b.atkT -= dt;
        if (b.atkT < 0.22 && !b.atkDidHit && Math.abs(dx) < 155 && Math.abs(p.y - b.y) < 120) {
          b.atkDidHit = true;
          if (p.invuln <= 0) {
            const dmg = p.blocking ? 4 : 13;
            p.hp = Math.max(0, p.hp - dmg);
            if (!p.blocking) { p.hitstun = 0.2; p.hitFlash = 0.2; }
            addPopup(p.x, p.y - 240, p.blocking ? '防禦 -4' : '執念斬 -13', p.blocking ? '#8be99a' : '#ff6b81');
          }
        }
      } else {
        b.aiT -= dt;
        if (Math.abs(dx) > 140) b.x += b.dir * 210 * dt;
        if (b.aiT <= 0) {
          b.aiT = 1.1 + Math.random() * 0.7;
          if (Math.abs(dx) < 170) { b.atkT = 0.44; b.atkDidHit = false; }
          else s.projectiles.push({ from: 'boss', x: b.x + b.dir * 55, y: FLOOR - 125, vx: b.dir * 500, life: 2.2 });
        }
      }
    }
    const mb = playerMeleeBox();
    if (mb && !p.atkHitIds.has('boss') && boxHits(mb, b.x, b.y - 120, 62)) {
      p.atkHitIds.add('boss');
      const dmg = p.atkKind === 'heavy' ? 18 : 11;
      b.hp = Math.max(0, b.hp - dmg); b.hitstun = 0.18; b.hitFlash = 0.16; b.x += p.dir * 34;
      p.meter = Math.min(100, p.meter + 12);
      addPopup(b.x, b.y - 250, `-${dmg}`, '#ffd86b');
      toneSfx(220, 0.09, 'square', 0.09);
    }
    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      if (pr.from === 'player' && Math.abs(pr.x - b.x) < 66 && Math.abs(pr.y - (b.y - 120)) < 115) {
        b.hp = Math.max(0, b.hp - pr.dmg); b.hitstun = 0.25; b.hitFlash = 0.18;
        addPopup(b.x, b.y - 255, `-${pr.dmg}`, '#5ce1e6');
        s.projectiles.splice(i, 1);
      } else if (pr.from === 'boss' && Math.abs(pr.x - p.x) < 48 && Math.abs(pr.y - (p.y - 120)) < 110) {
        s.projectiles.splice(i, 1);
        if (p.invuln <= 0) {
          const dmg = p.blocking ? 3 : 11;
          p.hp = Math.max(0, p.hp - dmg);
          if (!p.blocking) p.hitFlash = 0.18;
          addPopup(p.x, p.y - 240, p.blocking ? '防禦 -3' : '執念彈 -11', p.blocking ? '#8be99a' : '#ff6b81');
        }
      }
    }
    if (p.hp <= 0) failMission(m.failReason);
    else if (b.hp <= 0) {
      const letters = (m.rainText || '詩心永存').split('');
      s.letterRain = Array.from({ length: 85 }, () => ({
        ch: letters[Math.floor(Math.random() * letters.length)],
        x: Math.random() * (W + 140), y: Math.random() * H, vy: 160 + Math.random() * 170
      }));
      winMission(true);
    }
  }

  function winMission(delayOutro) {
    const s = state;
    if (!s || s.done) return;
    s.done = true;
    SAVE.completedActs[s.act.id] = true;
    if (activeActIdx === currentStory.acts.length - 1) SAVE.unlockedStories[currentStory.id] = true;
    persistSave(SAVE);
    toneSfx(660, 0.24, 'triangle', 0.14);

    setTimeout(() => {
      if (!state) return;
      const outro = state.act.outro ? state.act.outro.slice() : [];
      if (outro.length) {
        state.phase = 'outro_dialogue';
        state.dialogueQueue = outro;
        state.dialogueIdx = 0;
        showCurrentDialogue();
      } else {
        viewMode = 'hub';
        stopLoop();
        render();
      }
    }, delayOutro ? 1700 : 700);
  }

  function failMission(reason) {
    state.failed = true;
    state.failReason = reason;
    addPopup(W / 2, 260, reason, '#ff6b81');
  }

  function updateHudText() {
    const sub = document.getElementById('story-hud-sub');
    if (!sub || !state) return;
    const s = state; const m = s.act.mission; const p = s.player;
    if (s.phase === 'dialogue' || s.phase === 'outro_dialogue') {
      sub.textContent = '📖 RPG 實景劇情與詩朗誦中（按 SPACE 或點擊「繼續」推進）';
      return;
    }
    if (s.failed) { sub.textContent = `✕ 任務失敗：${s.failReason}（按「↺ 重開此幕」）`; return; }
    if (s.done) { sub.textContent = '✓ 結界淨化完成！'; return; }
    if (s.type === 'protect_ally') {
      const left = Math.max(0, Math.ceil(m.duration - s.missionT));
      sub.textContent = `剩餘：${left}s ｜ 已驅散：${s.kills}/${m.targetKills} ｜ 詩人受擾：${s.interrupts}/3 ｜ 氣槽：${Math.floor(p.meter)}%`;
    } else if (s.type === 'no_harm_crystals') {
      const cOk = s.crystalsBroken >= m.targetCrystals ? '✓' : '①';
      const bOk = s.blocksDone >= m.targetBlocks ? '✓' : '②';
      sub.textContent = `${cOk} 打碎紅晶：${s.crystalsBroken}/${m.targetCrystals}（按 J/K/L）  ｜  ${bOk} 按住 S 防禦紅球：${s.blocksDone}/${m.targetBlocks}`;
    } else if (s.type === 'combo_censors') {
      sub.textContent = `HP：${p.hp}% ｜ 已擊破：${s.kills}/${m.targetKills} ｜ 連段：${p.combo} Hit ｜ 氣槽：${Math.floor(p.meter)}%`;
    } else if (s.type === 'boss_duel') {
      sub.textContent = `HP：${p.hp}% ｜ 對手 HP：${s.boss.hp}/${s.boss.maxHp} ｜ 潮汐倒數：${Math.ceil(s.bellTimer)}s ｜ 氣槽：${Math.floor(p.meter)}%`;
    }
  }

  // Draw authentic ~245px poet via engine's POET_SPRITES.drawFighter
  function drawPoetFullScale(ctx, fighterObj, t, label, isShadow) {
    ctx.save();
    if (isShadow) {
      ctx.globalAlpha = 0.8;
      ctx.filter = 'brightness(0.45) contrast(1.4) hue-rotate(190deg)';
    }
    if (window.POET_SPRITES && window.POET_SPRITES.drawFighter) {
      window.POET_SPRITES.drawFighter(ctx, fighterObj, t, FLOOR);
    } else {
      ctx.fillStyle = '#ffd86b';
      ctx.fillRect(fighterObj.x - 40, fighterObj.y - 230, 80, 230);
    }
    ctx.restore();
    if (label) {
      ctx.save();
      ctx.font = 'bold 16px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.fillText(label, fighterObj.x + 2, fighterObj.y - 266);
      ctx.fillStyle = isShadow ? '#b49bff' : '#ffe28a';
      ctx.fillText(label, fighterObj.x, fighterObj.y - 268);
      ctx.restore();
    }
  }

  // Draw Dementor / Censor / Bulldozer Shadow Wraith (bespoke PNG + floating aura)
  function drawWraith(ctx, e, t) {
    const bob = Math.sin(t * 4.5 + e.x * 0.02) * 14;
    const isBull = e.kind === 'bulldozer';
    const img = getImg(isBull ? WRAITH_BULLDOZER_SRC : WRAITH_DEMENTOR_SRC);

    ctx.save();
    ctx.translate(e.x, e.y - 18 + bob);
    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    ctx.beginPath();
    ctx.ellipse(0, 14 - bob, 56, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dark ink aura behind Dementor
    const aura = ctx.createRadialGradient(0, -110, 16, 0, -110, 115);
    aura.addColorStop(0, e.kind === 'censor' ? 'rgba(220, 45, 75, 0.34)' : 'rgba(95, 65, 195, 0.34)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -110, 115, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(e.dir, 1);
    if (e.flash > 0) ctx.filter = 'brightness(2.4)';
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -118, -238, 236, 236);
    } else {
      // Hooded Dementor fallback cloak (never a grey box)
      ctx.fillStyle = '#13101f';
      ctx.beginPath();
      ctx.moveTo(0, -215);
      ctx.quadraticCurveTo(58, -145, 42, -10);
      ctx.lineTo(-42, -10);
      ctx.quadraticCurveTo(-58, -145, 0, -215);
      ctx.fill();
      ctx.fillStyle = '#5ce1e6';
      ctx.beginPath(); ctx.arc(12, -172, 5, 0, Math.PI * 2); ctx.arc(-4, -172, 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Crimson censor seal ring for Act 3 censors
    if (e.kind === 'censor') {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 77, 109, 0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(e.x, e.y - 135 + bob, 44, t * 2, t * 2 + Math.PI * 1.4);
      ctx.stroke();
      ctx.restore();
    }

    if (e.label) {
      ctx.save();
      ctx.font = 'bold 15px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${e.label} (${e.hp})`, e.x, e.y - 252 + bob);
      ctx.restore();
    }
  }

  function drawStage() {
    const canvas = document.getElementById('story-canvas');
    if (!canvas || !state) return;
    const ctx = canvas.getContext('2d');
    const s = state;
    const m = s.act.mission;
    const p = s.player;

    ctx.clearRect(0, 0, W, H);
    const bg = getImg(s.bgSrc || s.act.stageImg);
    if (bg && bg.complete && bg.naturalWidth > 0) {
      ctx.drawImage(bg, 0, 0, W, H);
      ctx.fillStyle = 'rgba(6, 10, 22, 0.24)';
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.fillStyle = '#0e1322';
      ctx.fillRect(0, 0, W, H);
    }

    // Subtle rain / atmospheric particles
    ctx.save();
    ctx.strokeStyle = currentStory.atmosphere === 'rain' ? 'rgba(180, 220, 255, 0.22)' : 'rgba(255, 232, 163, 0.2)';
    ctx.lineWidth = 1.5;
    for (const d of s.ambientDrops) {
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 6, d.y + 18);
      ctx.stroke();
    }
    ctx.restore();

    // Dialogue phase: draw live full-scale poets standing on the 1280x720 stage!
    if (s.phase === 'dialogue' || s.phase === 'outro_dialogue') {
      const curD = s.dialogueQueue[s.dialogueIdx];
      const actors = (curD && curD.actors) || [{ id: currentStory.heroId, x: 460, facing: 1 }];
      actors.forEach(a => {
        const fo = makeDrawFighter(a.id, a.x, FLOOR, a.facing);
        drawPoetFullScale(ctx, fo, s.t, '', !!a.shadow);
      });
      if (curD && curD.previewWraiths) {
        drawWraith(ctx, { x: 1080, y: FLOOR, dir: -1, kind: curD.previewWraiths, flash: 0 }, s.t);
        drawWraith(ctx, { x: 180, y: FLOOR, dir: 1, kind: curD.previewWraiths, flash: 0 }, s.t + 1.2);
      }
      return;
    }

    // Tide wave in Act 4
    if (s.tideWave) {
      ctx.fillStyle = `rgba(92, 225, 230, ${0.32 * s.tideWave.t})`;
      ctx.fillRect(0, FLOOR - 140, W, 140);
    }

    // Allies / Poets in Mission
    if (s.type === 'protect_ally') {
      const allyF = makeDrawFighter(m.allyId, W / 2, FLOOR, 1);
      drawPoetFullScale(ctx, allyF, s.t, m.allyName, false);
    }
    if (s.type === 'no_harm_crystals') {
      s.poets.forEach(po => {
        const pf = makeDrawFighter(po.id, po.x, FLOOR, po.dir);
        drawPoetFullScale(ctx, pf, s.t, `${po.name}（勿攻擊）`, false);
      });
      s.crystals.forEach(c => drawCrystal(ctx, c, s.t, m.crystalLabel || '執念結晶'));
    }

    // Dementor / Bulldozer Wraith Enemies
    s.enemies.forEach(e => drawWraith(ctx, e, s.t));

    // Folded origami paper cranes / boats (Story 3)
    s.origamiToys.forEach(t => drawOrigamiToy(ctx, t, s.t));

    // Boss (Act 4)
    if (s.boss) {
      if (m.bossWraith) {
        drawWraith(ctx, { x: s.boss.x, y: s.boss.y, dir: s.boss.dir, kind: m.bossWraith, hp: s.boss.hp, label: m.bossLabel, flash: s.boss.hitFlash }, s.t);
      } else {
        const bf = makeDrawFighter(s.boss.id, s.boss.x, s.boss.y, s.boss.dir, {
          hitstun: s.boss.hitstun, hitFlash: s.boss.hitFlash,
          attack: s.boss.atkT > 0 ? { kind: 'heavy', t: 0.2, startup: 0.1 } : null
        });
        drawPoetFullScale(ctx, bf, s.t, `${m.bossLabel} (${s.boss.hp})`, true);
      }
    }

    // Player (full ~245px scale!)
    const pf = makeDrawFighter(p.id, p.x, p.y, p.dir, {
      vx: p.vx, vy: p.vy, blocking: p.blocking, hitstun: p.hitstun,
      hitFlash: p.hitFlash, rollT: p.rollT,
      attack: (p.atkT > 0 && p.atkKind !== 'roll') ? { kind: p.atkKind, t: 0.12, startup: 0.06 } : null
    });
    ctx.save();
    if (p.invuln > 0) ctx.globalAlpha = 0.65;
    drawPoetFullScale(ctx, pf, s.t, p.blocking ? '🛡 防禦中' : currentStory.heroShort, false);
    ctx.restore();

    // Styled crescent ink/gold slash arc (replaces rectangular hitbox!)
    if (p.atkT > 0 && p.atkKind !== 'roll') {
      drawSlashArc(ctx, p, s.t);
    }

    // Styled luminous calligraphy projectiles
    s.projectiles.forEach(pr => drawProjectile(ctx, pr, s.t));

    // Finale letter rain (Il pleut / Tang verse / HK paper cranes)
    if (s.letterRain.length) {
      ctx.save();
      ctx.fillStyle = '#ffe28a';
      ctx.font = 'italic bold 26px Georgia, "Noto Sans TC", serif';
      s.letterRain.forEach(lr => ctx.fillText(lr.ch, lr.x, lr.y));
      ctx.restore();
    }

    // Popups
    s.popups.forEach(pp => {
      ctx.save();
      ctx.font = 'bold 20px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(0,0,0,0.8)';
      ctx.fillText(pp.text, pp.x + 2, pp.y + 2);
      ctx.fillStyle = pp.col;
      ctx.fillText(pp.text, pp.x, pp.y);
      ctx.restore();
    });

    // SNK Arcade Fighting-Style HP & MP (POW) HUD
    drawArcadeHUD(ctx, s);
  }

  function drawSlashArc(ctx, p) {
    ctx.save();
    ctx.translate(p.x + p.dir * 52, p.y - 125);
    ctx.scale(p.dir, 1);
    const isHeavy = p.atkKind === 'heavy' || p.atkKind === 'super';
    const radius = isHeavy ? 105 : 78;
    const col = isHeavy ? '#ffd86b' : '#5ce1e6';
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 18;
    ctx.lineWidth = isHeavy ? 12 : 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, radius, -1.15, 0.78);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = isHeavy ? 4 : 2.5;
    ctx.beginPath();
    ctx.arc(4, 0, radius - 5, -0.95, 0.58);
    ctx.stroke();
    ctx.restore();
  }

  function drawCrystal(ctx, c, t, label) {
    const cy = c.y + Math.sin(t * 3.8 + c.x) * 10;
    const img = getImg(CRYSTAL_PROP_SRC);
    ctx.save();
    ctx.translate(c.x, cy);

    // Pulsing crimson ground halo & aura
    const g = ctx.createRadialGradient(0, 0, 12, 0, 0, 88);
    g.addColorStop(0, 'rgba(255, 77, 109, 0.45)');
    g.addColorStop(1, 'rgba(255, 77, 109, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 88, 0, Math.PI * 2); ctx.fill();

    if (c.flash > 0) ctx.filter = 'brightness(2.4)';
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -74, -74, 148, 148);
    } else {
      ctx.fillStyle = '#e62e5c';
      ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(30, 0); ctx.lineTo(0, 46); ctx.lineTo(-30, 0); ctx.closePath(); ctx.fill();
    }
    ctx.filter = 'none';

    // Clear bouncing target arrow so players immediately know to strike it!
    const arrowBob = Math.sin(t * 7) * 5;
    ctx.font = 'bold 14px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe28a';
    ctx.fillText(`▼ 攻擊打碎！(${c.hp}/${c.maxHp})`, 0, -78 + arrowBob);
    ctx.restore();
  }

  function drawProjectile(ctx, pr, t) {
    const dir = pr.vx >= 0 ? 1 : -1;
    const isPlayer = pr.from === 'player';
    const isSuper = pr.kind === 'super';
    const col = isPlayer ? (isSuper ? '#ffd86b' : '#5ce1e6') : '#ff4d6d';
    ctx.save();
    ctx.translate(pr.x, pr.y);
    ctx.scale(dir, 1);
    ctx.globalCompositeOperation = 'lighter';
    // Tapering comet energy trail
    const grad = ctx.createLinearGradient(20, 0, isSuper ? -120 : -75, 0);
    grad.addColorStop(0, col);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(isSuper ? 34 : 20, 0);
    ctx.quadraticCurveTo(-20, isSuper ? -28 : -16, isSuper ? -120 : -75, 0);
    ctx.quadraticCurveTo(-20, isSuper ? 28 : 16, isSuper ? 34 : 20, 0);
    ctx.fill();
    // Bright core ring
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = isSuper ? 4 : 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, isSuper ? 22 : 12, t * 5, t * 5 + Math.PI * 1.5);
    ctx.stroke();
    ctx.restore();
  }

  function drawOrigamiToy(ctx, toy, t) {
    const img = getImg(ORIGAMI_PROP_SRC);
    ctx.save();
    ctx.translate(toy.x, toy.y);
    ctx.rotate(Math.sin(t * 5 + toy.x) * 0.16);
    ctx.globalAlpha = Math.min(1, toy.life);
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -48, -48, 96, 96);
    } else {
      ctx.fillStyle = '#fff4d2';
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(24, -6); ctx.lineTo(0, 10); ctx.lineTo(-24, -6); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function drawArcadeHUD(ctx, s) {
    const p = s.player;
    const m = s.act.mission;
    ctx.save();

    // Left: Player Portrait + HP + POW/MP Bar
    const por = getImg(currentStory.heroPortrait);
    ctx.fillStyle = 'rgba(8, 12, 24, 0.86)';
    ctx.fillRect(22, 14, 468, 60);
    ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 2;
    ctx.strokeRect(22, 14, 468, 60);
    if (por && por.complete && por.naturalWidth > 0) {
      ctx.drawImage(por, 26, 18, 52, 52);
    }
    ctx.fillStyle = '#ffd86b'; ctx.font = 'bold 14px "Noto Sans TC", sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(`1P · ${currentStory.heroShort}`, 88, 32);
    // HP bar
    const hpPct = Math.max(0, Math.min(1, p.hp / p.maxHp));
    ctx.fillStyle = '#241822'; ctx.fillRect(88, 38, 390, 14);
    const hpGrad = ctx.createLinearGradient(88, 0, 478, 0);
    hpGrad.addColorStop(0, '#ff4d6d'); hpGrad.addColorStop(0.5, '#ffd86b'); hpGrad.addColorStop(1, '#52e58e');
    ctx.fillStyle = hpGrad; ctx.fillRect(88, 38, 390 * hpPct, 14);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1; ctx.strokeRect(88, 38, 390, 14);
    // MP / POW bar
    const mpPct = Math.max(0, Math.min(1, p.meter / 100));
    ctx.fillStyle = '#111a2e'; ctx.fillRect(88, 56, 310, 10);
    ctx.fillStyle = mpPct >= 1 ? '#ff70a6' : '#5ce1e6';
    ctx.fillRect(88, 56, 310 * mpPct, 10);
    ctx.fillStyle = mpPct >= 1 ? '#ffe28a' : '#a8d8ff';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(mpPct >= 1 ? 'MAX READY!' : `POW ${Math.floor(p.meter)}%`, 406, 65);

    // Center: Timer / Act Badge
    ctx.fillStyle = 'rgba(8, 12, 24, 0.9)';
    ctx.fillRect(W / 2 - 44, 14, 88, 54);
    ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 2;
    ctx.strokeRect(W / 2 - 44, 14, 88, 54);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe28a'; ctx.font = 'bold 26px Impact, sans-serif';
    const timerVal = s.type === 'protect_ally'
      ? Math.max(0, Math.ceil(m.duration - s.missionT))
      : (s.type === 'boss_duel' ? Math.ceil(s.bellTimer) : `A${activeActIdx + 1}`);
    ctx.fillText(String(timerVal), W / 2, 48);
    ctx.fillStyle = '#9fb3d9'; ctx.font = 'bold 10px sans-serif';
    ctx.fillText(s.type === 'boss_duel' ? 'TIDE' : (s.type === 'protect_ally' ? 'TIME' : 'MISSION'), W / 2, 62);

    // Right: Target / Boss / Objective Progress Bar
    ctx.fillStyle = 'rgba(8, 12, 24, 0.86)';
    ctx.fillRect(W - 490, 14, 468, 60);
    ctx.strokeStyle = '#ff6b81'; ctx.lineWidth = 2;
    ctx.strokeRect(W - 490, 14, 468, 60);
    let rTitle = 'OBJECTIVE';
    let rPct = 1;
    let rSub = '';
    if (s.type === 'boss_duel' && s.boss) {
      rTitle = `BOSS · ${m.bossLabel}`;
      rPct = Math.max(0, s.boss.hp / s.boss.maxHp);
      rSub = `HP ${s.boss.hp} / ${s.boss.maxHp}`;
    } else if (s.type === 'protect_ally') {
      rTitle = `守護 · ${m.allyName.replace('（守護目標）', '')}`;
      rPct = Math.max(0, (3 - s.interrupts) / 3);
      rSub = `驅散 ${s.kills}/${m.targetKills} · 耐力 ${3 - s.interrupts}/3`;
    } else if (s.type === 'no_harm_crystals') {
      rTitle = `破障 · ${m.crystalLabel}`;
      rPct = Math.min(1, (s.crystalsBroken + s.blocksDone) / (m.targetCrystals + m.targetBlocks));
      rSub = `結晶 ${s.crystalsBroken}/${m.targetCrystals} · 防禦 ${s.blocksDone}/${m.targetBlocks}`;
    } else if (s.type === 'combo_censors') {
      rTitle = `連段試煉 · ${m.enemyLabel}`;
      rPct = Math.min(1, s.kills / m.targetKills);
      rSub = `擊破 ${s.kills}/${m.targetKills} · COMBO ${p.combo}`;
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ff9eb1'; ctx.font = 'bold 14px "Noto Sans TC", sans-serif';
    ctx.fillText(rTitle, W - 36, 32);
    ctx.fillStyle = '#241822'; ctx.fillRect(W - 476, 38, 440, 14);
    ctx.fillStyle = s.type === 'boss_duel' ? '#ff4d6d' : '#9b6bff';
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
                <button class="story-btn" data-recite="${idx}">${currentStory.reciteLang === 'zh-HK' ? '🔊 粵語朗誦' : '🔊 朗誦法文'}</button>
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
