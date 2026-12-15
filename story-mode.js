(function () {
  'use strict';

  const SAVE_KEY = 'kop_story_v1';
  const W = 960;
  const H = 480;
  const FLOOR = 418;

  // Story Catalog: 3 Complete Playable Stories
  const STORY_CATALOG = [
    {
      id: 'pont_mirabeau',
      titleZh: '米拉波橋下的鐘聲',
      titleSub: 'Sous le Pont Mirabeau',
      reciteLang: 'fr',
      reciteBtnLabel: '🔊 重聽法文原文 / Replay FR',
      heroId: 'guillaume_apollinaire',
      heroShort: '阿波利奈爾',
      heroName: '紀堯姆·阿波利奈爾 · Guillaume Apollinaire',
      heroPortrait: 'assets/portraits/guillaume_apollinaire.jpg',
      heroSprite: 'assets/sprites/guillaume_apollinaire.png',
      heroStage: 'assets/stages/guillaume_apollinaire_stage.jpg',
      bgm: 'assets/bgm/paris_waltz.mp3',
      rewardTitle: '米拉波橋行者',
      poemAuthorMeta: '作者：紀堯姆·阿波利奈爾 (1880–1918) · 出處：《醇酒集》(Alcools, 1913)',
      summaryZh: '1912 年失戀的巴黎雨夜，阿波利奈爾在米拉波橋上朗誦名作時誤入墨水結界。跨越波德萊爾的憂鬱、布魯塞爾的槍聲與布勒東的未來審查，收齊《醇酒集》四段失落的疊句。',
      fullPoem: [
        {
          label: '第一節 Stanza I',
          recite: "Sous le pont Mirabeau coule la Seine\nEt nos amours\nFaut-il qu'il m'en souvienne\nLa joie venait toujours après la peine",
          orig: "Sous le pont Mirabeau coule la Seine\nEt nos amours\nFaut-il qu'il m'en souvienne\nLa joie venait toujours après la peine",
          zh: '米拉波橋下塞納河流淌／還有我們的愛情／難道我還須記起／歡樂總在痛苦之後來到',
          en: 'Under the Mirabeau Bridge flows the Seine / And our loves / Must I remember it / Joy always came after pain',
          note: '起筆以塞納河的永恆流動對照愛情的消逝，「歡樂總在痛苦之後來到」在回憶中顯得格外酸楚。'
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
          note: '全詩節奏轉折點：生命的「緩慢（lente）」與希望的「激烈（violente）」形成尖銳張力。'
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
          fact: '《米拉波橋》於 1912 年 2 月發表，正值阿波利奈爾與畫家瑪麗·羅蘭珊（Marie Laurencin）五年戀情告終前後；1913 年收入《醇酒集》（Alcools）。',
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
          fact: '1917 年阿波利奈爾首創「超現實主義（Surréalism）」一詞；1918 年 11 月 9 日（一戰停戰前兩天）因西班牙流感併發戰傷早逝。',
          fantasy: '遊戲讓布勒東在 1924 年超現實結界向這位前輩致意，終章並以《下雨了》（Il pleut）斜向字母雨作結。'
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
              role: '序章 · 1912 巴黎米拉波橋',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              orig: "Sous le pont Mirabeau coule la Seine / Et nos amours / Faut-il qu'il m'en souvienne / La joie venait toujours après la peine",
              zh: '米拉波橋下塞納河流淌／還有我們的愛情／難道我還須記起／歡樂總在痛苦之後來到',
              en: 'Under the Mirabeau Bridge flows the Seine / And our loves / Must I remember it / Joy always came after pain',
              narration: '細雨落在橋欄上。剛結束五年戀情的阿波利奈爾唸出《米拉波橋》第一節，口袋裡的《醇酒集》手稿忽然被河霧捲走！'
            },
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '序章 · 鐘聲凝固的瞬間',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              orig: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '午夜鐘聲卡在半空，塞納河水逆流裂開一道墨水結界。必須收齊四段記憶手稿，才能從失戀的那一秒脫身！'
            },
            {
              speaker: '夏爾·波德萊爾',
              role: '第一幕 · 1860s 巴黎灰霧酒館',
              portrait: 'assets/portraits/baudelaire.jpg',
              stage: 'assets/stages/baudelaire_paris_arcades.jpg',
              orig: 'La joie venait toujours après la peine',
              zh: '歡樂總在痛苦之後來到',
              en: 'Joy always came after pain',
              narration: '你踏入 1860 年代的左岸霧氣，現代詩鼻祖波德萊爾正低頭書寫，四周卻湧出喃喃念著「無聊、徒勞」的半透明暗影——幫他驅散「憂鬱之影」！'
            }
          ],
          mission: {
            type: 'protect_ally',
            duration: 40,
            targetKills: 10,
            maxInterrupts: 3,
            allySprite: 'assets/sprites/baudelaire.png',
            allyName: '波德萊爾（守護目標）',
            enemyLabel: '憂鬱之影',
            banishPopup: '驅散憂鬱 +1',
            interruptText: '波德萊爾被打斷！',
            failReason: '波德萊爾被打斷 3 次，憂鬱吞沒了左岸！'
          },
          outro: [
            {
              speaker: '夏爾·波德萊爾',
              role: '第一幕通關 · 取回第一段手稿',
              portrait: 'assets/portraits/baudelaire.jpg',
              stage: 'assets/stages/baudelaire_paris_arcades.jpg',
              orig: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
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
          objectiveSummary: '零殺傷破障戰：不可擊倒魏爾倫或蘭波！擊碎 3 顆紅色「執念結晶」，並用防禦（S / ↓）擋下 3 次衝擊波。',
          stageImg: 'assets/stages/verlaine_stage.jpg',
          intro: [
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '第二幕 · 1873 布魯塞爾雨夜',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/verlaine_stage.jpg',
              orig: "Les mains dans les mains restons face à face / Tandis que sous le pont de nos bras passe / Des éternels regards l'onde si lasse",
              zh: '手挽著手面對面站著／而在我們手臂搭成的橋下／流過永恆凝視的疲憊波浪',
              en: 'Hand in hand let us stand face to face / While beneath the bridge of our arms passes the weary wave of eternal gazes',
              narration: '結界把你帶到 1873 年布魯塞爾的雨夜。保羅·魏爾倫與亞瑟·蘭波被一顆紅光結晶控制，歷史上那聲槍響不斷在霧中重演。'
            },
            {
              speaker: '亞瑟·蘭波 / 保羅·魏爾倫',
              role: '請勿傷害詩人 · 擊碎執念結晶',
              portrait: 'assets/portraits/rimbaud.jpg',
              stage: 'assets/stages/rimbaud_drunken_boat.jpg',
              orig: "Des éternels regards l'onde si lasse",
              zh: '永恆凝視的疲憊波浪',
              en: 'The weary wave of eternal gazes',
              narration: '切勿攻擊兩位詩人本體！利用閃避與跳躍擊碎場上 3 顆紅色「執念結晶」，並按住防禦鍵接下 3 次紅色衝擊波。'
            }
          ],
          mission: {
            type: 'no_harm_crystals',
            targetCrystals: 3,
            targetBlocks: 3,
            crystalLabel: '執念結晶',
            poetPair: [
              { name: '魏爾倫', sprite: 'assets/sprites/verlaine.png' },
              { name: '蘭波', sprite: 'assets/sprites/rimbaud.png' }
            ],
            failReason: '體力耗盡，布魯塞爾的槍聲未散。'
          },
          outro: [
            {
              speaker: '保羅·魏爾倫 & 亞瑟·蘭波',
              role: '第二幕通關 · 取回第二段手稿',
              portrait: 'assets/portraits/verlaine.jpg',
              stage: 'assets/stages/verlaine_stage.jpg',
              orig: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '結晶碎裂，槍聲化作細雨。蘭波轉身走入沙漠幻影，魏爾倫鬆開了手。你取回第二段手稿。'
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
              orig: "L'amour s'en va comme cette eau courante / Comme la vie est lente / Et comme l'Espérance est violente",
              zh: '愛情像這流水一樣逝去／生命多麼緩慢／希望多麼激烈',
              en: 'Love goes away like this flowing water / How slow life is / And how violent Hope is',
              narration: '時間流向未來 1924 年。你遇見安德烈·布勒東——「超現實主義」正是由你命名。灰色「刻板標點審查暗影」企圖刪掉所有自由詩行！'
            }
          ],
          mission: {
            type: 'combo_censors',
            targetKills: 8,
            enemyLabel: '審查暗影',
            rejectPopup: '格式不合！',
            breakPopup: '超現實粉碎！',
            failReason: '被刻板格式淹沒了……'
          },
          outro: [
            {
              speaker: '安德烈·布勒東',
              role: '第三幕通關 · 取回第三段手稿',
              portrait: 'assets/portraits/andre_breton.jpg',
              stage: 'assets/stages/breton_paris_surreal_passage.jpg',
              orig: "Comme la vie est lente / Et comme l'Espérance est violente",
              zh: '生命多麼緩慢／希望多麼激烈',
              en: 'How slow life is / And how violent Hope is',
              narration: '布勒東向你致意。你笑著把《醇酒集》所有標點符號抹去，取回第三段手稿！'
            }
          ]
        },
        {
          id: 'act4',
          name: '終章：午夜十二響',
          subTitle: '橋上的「另一個自己」',
          verseHint: "Passent les jours et passent les semaines · 日復一日，週復一週",
          objectiveSummary: '1v1 詩藝決戰：擊敗「不願放手的阿波利奈爾」。每 12 秒鐘聲潮汐推開雙方並補充 +20% 氣槽！',
          stageImg: 'assets/stages/guillaume_apollinaire_stage.jpg',
          intro: [
            {
              speaker: '另一個自己（執念殘影）',
              role: '終章 · 1912 午夜米拉波橋',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              orig: "Passent les jours et passent les semaines / Ni temps passé / Ni les amours reviennent / Sous le pont Mirabeau coule la Seine",
              zh: '日復一日，週復一週／過去的時間／還有愛情都不再回來／米拉波橋下塞納河流淌',
              en: 'The days pass and the weeks pass / Neither time past / Nor loves return / Under the Mirabeau Bridge flows the Seine',
              narration: '回到米拉波橋。橋的另一端站著由未寄情書凝結而成的執念殘影。戰勝自己，讓河水重新向前流淌！'
            }
          ],
          mission: {
            type: 'boss_duel',
            bossSprite: 'assets/sprites/guillaume_apollinaire.png',
            bossLabel: '執念殘影',
            tideLabel: '🔔 午夜鐘聲潮汐！雙方氣槽 +20%',
            rainText: "Il pleut des voix de femmes comme si elles étaient mortes même dans le souvenir ",
            failReason: '你被自己的遺憾困在午夜的橋上了……'
          },
          outro: [
            {
              speaker: '紀堯姆·阿波利奈爾',
              role: '尾聲 · 天亮前的疊句',
              portrait: 'assets/portraits/guillaume_apollinaire.jpg',
              stage: 'assets/stages/guillaume_apollinaire_stage.jpg',
              orig: "Vienne la nuit sonne l'heure / Les jours s'en vont je demeure",
              zh: '夜幕降臨，鐘聲響起／日子流逝，我獨留此地',
              en: 'Let night come, let the hour strike / The days go by, I remain',
              narration: '殘影化作《下雨了》的斜向法文字母雨消散於晨曦。塞納河恢復順流，你已獲得「米拉波橋行者」稱號與全詩賞析卡！'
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
      reciteBtnLabel: '🔊 重聽粵語朗誦 / Replay Cantonese',
      heroId: 'libai',
      heroShort: '李白',
      heroName: '李白 · Li Bai（太白青蓮）',
      heroPortrait: 'assets/portraits/libai.jpg',
      heroSprite: 'assets/sprites/libai.png',
      heroStage: 'assets/stages/changan.jpg',
      bgm: 'assets/bgm/tang_epic.mp3',
      rewardTitle: '青蓮劍仙',
      poemAuthorMeta: '作者：李白 (701–762) · 《月下獨酌》《將進酒》 · 天寶三載（744年）長安—梁宋紀遊',
      summaryZh: '天寶三載春，李白「賜金放還」離開長安酒肆，在梁宋之間與杜甫、高適把酒聯詩。面對朝堂流言與權貴化成的「仕途幻影」，三人以詩酒劍氣破除官場執念。',
      fullPoem: [
        {
          label: '《月下獨酌》其一（上）',
          recite: '花間一壺酒，獨酌無相親。舉杯邀明月，對影成三人。',
          orig: '花間一壺酒，獨酌無相親。／舉杯邀明月，對影成三人。',
          zh: '花叢中擺一壺美酒，獨自斟飲沒有親友相伴；舉起酒杯邀請天上明月，加上自己的影子，便成三人對飲。',
          en: 'A pot of wine among the flowers, drinking alone with no kin near / I raise my cup to invite the bright moon; with my shadow we make three.',
          note: '以寂寞之境寫出奇想：孤獨到極處，反而化作天地與自我三者同歡的浪漫場面。'
        },
        {
          label: '《月下獨酌》其一（下）',
          recite: '月既不解飲，影徒隨我身。暫伴月將影，行樂須及春。',
          orig: '月既不解飲，影徒隨我身。／暫伴月將影，行樂須及春。',
          zh: '明月既然不懂飲酒之樂，影子也只是徒然跟隨我身；權且以明月與清影為伴，趁著春光正盛及時行樂。',
          en: 'The moon knows nothing of drinking, my shadow only trails my frame / Yet for a while I take moon and shadow as friends—rejoice while spring remains.',
          note: '由幻返真，明知月影無知仍選擇豪放瀟灑，是李白被貶放還後最深沉的自我寬解。'
        },
        {
          label: '《將進酒》核心章句',
          recite: '天生我材必有用，千金散盡還復來。烹羊宰牛且為樂，會須一飲三百杯。',
          orig: '天生我材必有用，千金散盡還復來。／烹羊宰牛且為樂，會須一飲三百杯。',
          zh: '上天造就我的才華必有用處，千兩黃金散盡還會再來；姑且痛快設宴作樂，這一回定要連飲三百杯！',
          en: 'Heaven made my talents for a purpose; a thousand gold pieces spent will return again / Let us feast and make merry—this night we must drink three hundred cups!',
          note: '全詩豪情頂點：以極度自信對抗政治失意，成為千古傳誦的盛唐最強音。'
        },
        {
          label: '杜甫贈李白《飲中八仙歌》',
          recite: '李白斗酒詩百篇，長安市上酒家眠。天子呼來不上船，自稱臣是酒中仙。',
          orig: '李白斗酒詩百篇，長安市上酒家眠。／天子呼來不上船，自稱臣是酒中仙。',
          zh: '李白飲盡一斗酒能寫百篇佳作，醉眠在長安市集酒肆；縱然天子召見也不急著登船，自稱「臣本是酒中仙人」。',
          en: 'Li Bai writes a hundred poems to a gallon of wine, sleeping in Chang’an taverns / Even when the Emperor summons him he boards not the royal barge, calling himself an Immortal of Wine.',
          note: '杜甫親眼見證並凝鍊出李白狂傲不羈的傳奇形象，也記錄了兩人深厚知交。'
        }
      ],
      historyFacts: [
        {
          fact: '天寶三載（744年）三月，李白因受高力士等權貴排擠，「賜金放還」離開長安翰林院，同年在洛陽與比自己小十一歲的杜甫相遇，隨後兩人與高適同遊梁宋（今開封、商丘一帶）登吹台、賦詩飲酒。',
          fantasy: '故事把李白離開長安前的失落與傲骨化作「仕途幻影」與「官袍執念」，讓三位詩人在酒肆與月夜並肩淨化心魔。'
        },
        {
          fact: '高適此時尚未發跡，直至四十多歲後才入幕邊塞封侯；杜甫當時亦未經安史之亂，三人同遊成為唐代文學史上最璀璨的「群星相會」。',
          fantasy: '第二幕重現「梁宋同遊」卻遇「功名結晶」阻路，玩家不能傷及兩位摯友，而是擊碎對高官厚祿的虛妄執迷。'
        },
        {
          fact: '《月下獨酌》與《將進酒》多寫於李白鬱鬱不得志之時，越是失意越見豪邁奔放。',
          fantasy: '終章每 12 秒觸發「清酒明月潮」，呼應他舉杯邀月、化孤寂為天地氣魄的劍意。'
        }
      ],
      acts: [
        {
          id: 'changan_act1',
          name: '第一幕：長安酒肆',
          subTitle: '守護杜甫 · 驅散「仕途幻影」',
          verseHint: '李白斗酒詩百篇，長安市上酒家眠',
          objectiveSummary: '守護驅散戰：保護酒肆桌邊題詩的杜甫 40 秒，或驅散 10 隻「仕途幻影」（勿讓他被打斷 3 次）。',
          stageImg: 'assets/stages/changan.jpg',
          intro: [
            {
              speaker: '李白',
              role: '序章 · 天寶三載 長安酒肆',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/changan.jpg',
              orig: '花間一壺酒，獨酌無相親。／舉杯邀明月，對影成三人。',
              zh: '花間一壺酒，獨酌無相親。舉杯邀明月，對影成三人。',
              en: 'A pot of wine among the flowers; raising my cup to the bright moon, with my shadow we make three.',
              narration: '長安春夜微涼。李白剛辭別翰林院，提壺步入朱雀大街酒肆，忽然窗外滲出陣陣墨黑流言——權貴與攀附者化作「仕途幻影」撲向正在低頭寫詩的杜甫！'
            }
          ],
          mission: {
            type: 'protect_ally',
            duration: 40,
            targetKills: 10,
            maxInterrupts: 3,
            allySprite: 'assets/sprites/dufu.png',
            allyName: '杜甫（守護目標）',
            enemyLabel: '仕途幻影',
            banishPopup: '醉劍破妄 +1',
            interruptText: '杜甫詩興被打斷！',
            failReason: '仕途流言淹沒了酒肆！'
          },
          outro: [
            {
              speaker: '杜甫',
              role: '第一幕通關 · 醉眠酒家',
              portrait: 'assets/portraits/dufu.jpg',
              stage: 'assets/stages/dufu_cottage.jpg',
              orig: '李白斗酒詩百篇，長安市上酒家眠。',
              zh: '李白斗酒詩百篇，長安市上酒家眠。',
              en: 'Li Bai writes a hundred poems to a gallon of wine, sleeping in the taverns of Chang’an.',
              narration: '杜甫收筆微笑：「太白兄劍氣如酒，流言焉能沾身？」兩人決定東赴梁宋，與高適會合。'
            }
          ]
        },
        {
          id: 'changan_act2',
          name: '第二幕：梁宋登高',
          subTitle: '杜甫與高適 · 碎裂「功名結晶」',
          verseHint: '天生我材必有用，千金散盡還復來',
          objectiveSummary: '零殺傷破障戰：不可傷及杜甫或高適！擊碎 3 顆紅色「功名執念結晶」，並防禦（S / ↓）接下 3 次俗世波。',
          stageImg: 'assets/stages/gao_yumen.jpg',
          intro: [
            {
              speaker: '高適 & 杜甫',
              role: '第二幕 · 天寶三載秋 梁宋吹台',
              portrait: 'assets/portraits/gao_shi.jpg',
              stage: 'assets/stages/gao_yumen.jpg',
              orig: '天生我材必有用，千金散盡還復來。',
              zh: '天生我材必有用，千金散盡還復來。',
              en: 'Heaven has made my talents for a purpose; scatter a thousand gold pieces and they will return.',
              narration: '梁宋風起。高適望著遠方邊塞，杜甫懷抱致君堯舜之心，兩人身周浮現「功名執念結晶」並震出俗世氣浪——萬萬不可傷到摯友，專心擊碎結晶！'
            }
          ],
          mission: {
            type: 'no_harm_crystals',
            targetCrystals: 3,
            targetBlocks: 3,
            crystalLabel: '功名結晶',
            poetPair: [
              { name: '杜甫', sprite: 'assets/sprites/dufu.png' },
              { name: '高適', sprite: 'assets/sprites/gao_shi.png' }
            ],
            failReason: '功名執念反噬，吹台風雪蔽日。'
          },
          outro: [
            {
              speaker: '高適',
              role: '第二幕通關 · 壯志凌雲',
              portrait: 'assets/portraits/gao_shi.jpg',
              stage: 'assets/stages/gao_yumen.jpg',
              orig: '莫愁前路無知己，天下誰人不識君。',
              zh: '莫愁前路無知己，天下誰人不識君。',
              en: 'Worry not that you lack kindred spirits ahead; who under heaven does not know your name?',
              narration: '三顆結晶轟然消散，高適舉杯長笑，三位詩人在夕陽下互贈詩篇。'
            }
          ]
        },
        {
          id: 'changan_act3',
          name: '第三幕：曲江詩宴',
          subTitle: '破除「八股僵化暗影」',
          verseHint: '會須一飲三百杯！',
          objectiveSummary: '詩藝連段試煉：僵化暗影無視單發普攻！請用必殺技（L / F）、大絕招，或 5 Hit 連段擊破 8 隻「僵化暗影」。',
          stageImg: 'assets/stages/lu_zhaolin_changan_vermilion.jpg',
          intro: [
            {
              speaker: '李白',
              role: '第三幕 · 朱雀門外 詩心不羈',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/lu_zhaolin_changan_vermilion.jpg',
              orig: '烹羊宰牛且為樂，會須一飲三百杯。',
              zh: '烹羊宰牛且為樂，會須一飲三百杯。',
              en: 'Let us feast and make merry; we must drink three hundred cups tonight!',
              narration: '宮廷舊規化為「僵化暗影」，試圖用死板格律束縛你的詩句。使出奔放連段與必殺墨浪，徹底粉碎陳規！'
            }
          ],
          mission: {
            type: 'combo_censors',
            targetKills: 8,
            enemyLabel: '僵化暗影',
            rejectPopup: '格律不符！',
            breakPopup: '狂草破格！',
            failReason: '詩氣中斷，未能衝破宮門枷鎖……'
          },
          outro: [
            {
              speaker: '李白',
              role: '第三幕通關 · 筆落驚風雨',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/lu_zhaolin_changan_vermilion.jpg',
              orig: '安能摧眉折腰事權貴，使我不得開心顏！',
              zh: '安能摧眉折腰事權貴，使我不得開心顏！',
              en: 'How could I bow and scrape before the mighty, robbing myself of a joyful face!',
              narration: '僵化暗影盡數化為飛墨。最後一道關卡，是長安月下那個曾猶豫是否回首朝堂的自己。'
            }
          ]
        },
        {
          id: 'changan_act4',
          name: '終章：月下獨酌',
          subTitle: '對決「官袍執念李白」',
          verseHint: '舉杯邀明月，對影成三人',
          objectiveSummary: '1v1 劍詩決戰：擊敗「官袍執念殘影」。每 12 秒「清酒明月潮」推開雙方並補充 +20% 氣槽！',
          stageImg: 'assets/stages/changan.jpg',
          intro: [
            {
              speaker: '官袍執念李白',
              role: '終章 · 深夜長安 月影對峙',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/changan.jpg',
              orig: '暫伴月將影，行樂須及春。',
              zh: '暫伴月將影，行樂須及春。',
              en: 'Take moon and shadow as companions for now; rejoice while spring remains.',
              narration: '月光把你的影子拉長，化為身穿翰林官袍的執念殘影。以清風明月為證，一劍斬斷世俗牽掛！'
            }
          ],
          mission: {
            type: 'boss_duel',
            bossSprite: 'assets/sprites/libai.png',
            bossLabel: '官袍執念李白',
            tideLabel: '🍶 清酒明月潮！雙方氣槽 +20%',
            rainText: '舉杯邀明月對影成三人天生我材必有用千金散盡還復來',
            failReason: '你仍被長安虛名留住了腳步……'
          },
          outro: [
            {
              speaker: '李白',
              role: '尾聲 · 乘風破浪',
              portrait: 'assets/portraits/libai.jpg',
              stage: 'assets/stages/changan.jpg',
              orig: '花間一壺酒，獨酌無相親。／舉杯邀明月，對影成三人。',
              zh: '花間一壺酒，獨酌無相親。舉杯邀明月，對影成三人。',
              en: 'With wine among the flowers and moonlit shadows, the Poet Immortal rides into legend.',
              narration: '官袍幻影化作漫天盛唐詩字消散。你長嘯出關，解鎖「青蓮劍仙」稱號與粵語賞析詩卡！'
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
      reciteBtnLabel: '🔊 重聽粵語朗誦 / Replay Cantonese',
      heroId: 'xixi',
      heroShort: '西西',
      heroName: '西西 · Xi Xi（肥土鎮說書人）',
      heroPortrait: 'assets/portraits/xixi.jpg',
      heroSprite: 'assets/sprites/xixi.png',
      heroStage: 'assets/stages/xixi_floating_city.jpg',
      bgm: 'assets/bgm/hk_nocturne.mp3',
      rewardTitle: '浮城摺紙師',
      poemAuthorMeta: '作者：西西（1937–2022）× 也斯（梁秉鈞，1949–2013） · 致敬香港都市文學',
      summaryZh: '八十年代香港舊區與新市鎮交界，推土機與拆遷速度正吞噬屋邨、渡輪與士多記憶。西西與也斯並肩穿梭「浮城」，要把冰冷的「推土機暗影」重新打回會飛的紙摺玩具！',
      fullPoem: [
        {
          label: '西西《浮城誌異》意象選讀',
          recite: '浮城既不沉沒，也不上升，只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
          orig: '浮城既不沉沒，也不上升，／只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
          zh: '浮城既不沉沒，也不上升，只是懸在雲層之間；真正托起整座城市的，是屋邨與小巷裡普通人的雙手與記憶。',
          en: 'The floating city neither sinks nor rises, suspended between the clouds—held in balance by ordinary hands and shared memory.',
          note: '西西以童話寓言筆法寫八十年代香港的懸浮焦慮，既有奇想，也蘊含溫厚的民間韌力。'
        },
        {
          label: '西西《可不可以說》日常詩心',
          recite: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光與微風。',
          orig: '可不可以說，每一枚紙摺小船，／都裝得下一個下午的陽光與微風。',
          zh: '可不可以說，每一枚紙摺小船、每一間紙房子，都裝得下一個下午的陽光、書本與街坊問候。',
          en: 'May we say that every folded paper boat holds an entire afternoon of sunlight and gentle breeze?',
          note: '西西擅長用「減法」與兒童視角寫詩：把沉重的時代感，輕盈轉化為手作玩具與日常微小事物。'
        },
        {
          label: '也斯《街巷書寫》都市感性',
          recite: '在舊樓與新牆之間，我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
          orig: '在舊樓與新牆之間，／我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
          zh: '在急促改建的舊樓與新牆之間，也斯提醒我們放慢腳步，從茶餐廳、電車與舊街招牌讀出香港的多元聲腔。',
          en: 'Between old tenements and new concrete walls, Ye Si teaches us to read Hong Kong through neon, cafés, and rain.',
          note: '也斯與西西同為香港本土現代文學雙璧，拒絕宏大口號，只從具體生活細節守住城市靈魂。'
        },
        {
          label: '雙城共鳴（渡輪與紙鶴）',
          recite: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
          orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
          zh: '記憶不會被推土機抹去，它只是換個形狀，摺成紙鶴飛回天星碼頭與海風之上。',
          en: 'Memory cannot be erased by bulldozers; it simply folds into paper cranes and flies back over Victoria Harbour.',
          note: '呼應本篇核心玩法：戰鬥不是毀滅，而是把冰冷鋼鐵變回有溫度的紙摺玩具。'
        }
      ],
      historyFacts: [
        {
          fact: '西西於 1986 年發表短篇《浮城誌異》，以魔幻寫實描寫突然懸浮半空的城市；1975 年《我城》更以輕快都市口語成為香港文學里程碑。她晚年因癌症導致右手失靈，改練左手寫作並製作布偶「縫熊」。',
          fantasy: '遊戲把她「以手作玩具抗衡冰冷現代化」的精神化作戰鬥魔法——被擊倒的「推土機暗影」不是死亡，而是「變回紙摺玩具」！'
        },
        {
          fact: '也斯（梁秉鈞）在七、八十年代編《大拇指》《素葉文學》，大量書寫香港茶室、舊區街道與食物記憶，與西西同為「香港故事」的重要開拓者。',
          fantasy: '第一、二幕由西西守護正在舊邨街巷寫詩紀錄的也斯，阻擋急促拆遷吞噬記憶。'
        },
        {
          fact: '八十年代香港隨地鐵通車與沙田等新市鎮興建，舊式屋邨、天星碼頭與傳統士多面臨快速轉型。',
          fantasy: '關卡依次穿越八十年代公屋、沙田中心與天星碼頭真實復刻舞台，讓玩家在對戰中重溫舊香港地景。'
        }
      ],
      acts: [
        {
          id: 'hk_act1',
          name: '第一幕：舊邨午後',
          subTitle: '守護也斯 · 把「推土機暗影」變回紙摺玩具',
          verseHint: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光',
          objectiveSummary: '守護轉化戰：保護在屋邨紀錄街景的也斯 40 秒，或把 10 隻「推土機暗影」打回紙摺玩具（勿讓他被打斷 3 次）。',
          stageImg: 'assets/stages/hk_estate_80s.jpg',
          intro: [
            {
              speaker: '西西',
              role: '序章 · 八十年代香港舊屋邨',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/xixi_floating_city.jpg',
              orig: '浮城既不沉沒，也不上升，／只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              zh: '浮城既不沉沒，也不上升，只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              en: 'The floating city neither sinks nor rises, balanced by the hands and memories of its people.',
              narration: '午後陽光斜照舊邨天井。灰色鋼鐵「推土機暗影」忽然從街角轟隆駛出，想抹去也斯筆記本上的街坊對話！快把它們通通變回紙摺玩具！'
            }
          ],
          mission: {
            type: 'protect_ally',
            duration: 40,
            targetKills: 10,
            maxInterrupts: 3,
            allySprite: 'assets/sprites/yeshi.png',
            allyName: '也斯（守護目標）',
            enemyLabel: '推土機暗影',
            banishPopup: '變回紙摺玩具！',
            interruptText: '也斯筆記被打斷！',
            failReason: '舊邨記憶被推土機震碎了！'
          },
          outro: [
            {
              speaker: '也斯',
              role: '第一幕通關 · 街巷筆記保全',
              portrait: 'assets/portraits/yeshi.jpg',
              stage: 'assets/stages/hk_estate_80s.jpg',
              orig: '在舊樓與新牆之間，／我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
              zh: '在舊樓與新牆之間，我們重新學習觀看霓虹、茶餐廳與雨水裡的香港。',
              en: 'Between old buildings and new walls, we relearn how to see Hong Kong in neon and rain.',
              narration: '也斯拾起地上剛變回原形的紙摺巴士，笑道：「看，鋼鐵只要放進你的故事裡，就重獲溫度了。」'
            }
          ]
        },
        {
          id: 'hk_act2',
          name: '第二幕：圍板與記憶',
          subTitle: '零殺傷 · 擊碎「急促拆遷結晶」',
          verseHint: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光與微風',
          objectiveSummary: '零殺傷破障戰：不可攻擊守護街坊的也斯！擊碎 3 顆紅色「拆遷執念結晶」，並防禦（S / ↓）擋下 3 次震波。',
          stageImg: 'assets/stages/hongkong_1980.jpg',
          intro: [
            {
              speaker: '西西 & 也斯',
              role: '第二幕 · 舊區街角圍板',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hongkong_1980.jpg',
              orig: '可不可以說，每一枚紙摺小船，／都裝得下一個下午的陽光與微風。',
              zh: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光與微風。',
              en: 'May we say each folded paper boat holds an afternoon of sunlight and breeze?',
              narration: '工程圍板周圍浮現 3 顆象徵抹殺歷史的紅色「拆遷結晶」。千萬不要誤傷在場保護書攤的也斯，集中攻擊結晶並以防禦化解推土震波！'
            }
          ],
          mission: {
            type: 'no_harm_crystals',
            targetCrystals: 3,
            targetBlocks: 3,
            crystalLabel: '拆遷結晶',
            poetPair: [
              { name: '也斯', sprite: 'assets/sprites/yeshi.png' },
              { name: '西西分身', sprite: 'assets/sprites/xixi.png' }
            ],
            failReason: '城市圍板淹沒了記憶街角。'
          },
          outro: [
            {
              speaker: '也斯',
              role: '第二幕通關 · 書攤重現燈火',
              portrait: 'assets/portraits/yeshi.jpg',
              stage: 'assets/stages/hongkong_1980.jpg',
              orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
              zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
              en: 'Memory cannot be erased by bulldozers; it folds into paper cranes above Victoria Harbour.',
              narration: '結晶裂成一片片輕飄的紙鶴，老書攤與涼茶舖的燈光重新亮起。'
            }
          ]
        },
        {
          id: 'hk_act3',
          name: '第三幕：商場幻境',
          subTitle: '摺疊「千篇一律暗影」',
          verseHint: '把鋼鐵壓迫摺成靈巧玩具！',
          objectiveSummary: '詩藝連段試煉：複製商場暗影無視單發普攻！用必殺技（L / F）、大絕招或 5 Hit 連段把 8 隻「複製暗影」變回紙摺玩具！',
          stageImg: 'assets/stages/hk_shatin_center.jpg',
          intro: [
            {
              speaker: '西西',
              role: '第三幕 · 沙田新市鎮天橋',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_shatin_center.jpg',
              orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
              zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
              en: 'Memory folds into paper cranes over the harbour.',
              narration: '冷氣商場裡走出面目模糊的「複製暗影」，企圖用單調消費取代所有地方記憶。以想像力連段把它們統統摺成玩具！'
            }
          ],
          mission: {
            type: 'combo_censors',
            targetKills: 8,
            enemyLabel: '複製暗影',
            rejectPopup: '太單調無效！',
            breakPopup: '摺成紙玩具！',
            failReason: '被千篇一律的廣告看板淹沒了……'
          },
          outro: [
            {
              speaker: '西西',
              role: '第三幕通關 · 玩具重回街角',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_shatin_center.jpg',
              orig: '可不可以說，每一枚紙摺小船，／都裝得下一個下午的陽光與微風。',
              zh: '可不可以說，每一枚紙摺小船，都裝得下一個下午的陽光與微風。',
              en: 'Every paper boat holds sunlight and breeze.',
              narration: '商場廣場散落一地彩紙風車與紙船。下一站，前往維港天星碼頭！'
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
              role: '終章 · 1980s 天星碼頭海風夜',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/hk_starferry_80s.jpg',
              orig: '浮城既不沉沒，也不上升，／只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              zh: '浮城既不沉沒，也不上升，只是懸在雲層之間，靠居民的記憶與雙手維持平衡。',
              en: 'The floating city holds its balance by the hands and memory of its people.',
              narration: '所有被拆遷的鋼鐵執念在維港夜色中聚成巨影。讓它見識香港故事最溫柔也最堅韌的力量！'
            }
          ],
          mission: {
            type: 'boss_duel',
            bossSprite: 'assets/sprites/xixi.png',
            bossLabel: '推土機巨影',
            tideLabel: '⛴ 維港渡輪鐘潮！雙方氣槽 +20%',
            rainText: '紙船紙鶴浮城我城天星碼頭渡輪海風陽光記憶手藝街坊茶室霓虹舊邨',
            failReason: '海霧掩蓋了碼頭鐘樓……'
          },
          outro: [
            {
              speaker: '西西 & 也斯',
              role: '尾聲 · 浮城重歸平靜',
              portrait: 'assets/portraits/xixi.jpg',
              stage: 'assets/stages/xixi_floating_city.jpg',
              orig: '記憶不會被推土機抹去，／它只是摺成紙鶴，飛回維港上空。',
              zh: '記憶不會被推土機抹去，它只是摺成紙鶴，飛回維港上空。',
              en: 'Paper cranes glide across the evening sky of the Floating City.',
              narration: '推土機巨影緩緩摺疊成一隻巨型彩紙天鵝停泊於維港水面。你已解鎖「浮城摺紙師」稱號與粵語賞析卡！'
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

  // Strict sanitizer + strict language voice matcher (FR or Cantonese zh-HK; silent if unavailable)
  function sanitizeVerseText(raw) {
    if (!raw) return '';
    let s = String(raw);
    s = s.replace(/[／/—–|·•\n]+/g, '，');
    s = s.replace(/[…~〜*#_「」『』《》〈〉【】（）()\[\]“”"❝❞★✦]+/g, ' ');
    s = s.replace(/[，,]\s*(?:[，,]\s*)+/g, '，').replace(/^[，,\s]+|[，,\s]+$/g, '').replace(/\s{2,}/g, ' ').trim();
    return /[A-Za-zÀ-ÿ\u4e00-\u9fff]/.test(s) ? s : '';
  }

  function findStrictVoice(lang) {
    if (!('speechSynthesis' in window) || !speechSynthesis.getVoices) return null;
    const voices = speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    if (lang === 'fr') {
      return voices.find(v => v.lang && v.lang.toLowerCase().startsWith('fr')) || null;
    }
    if (lang === 'zh-HK') {
      return voices.find(v => {
        const l = (v.lang || '').toLowerCase();
        const n = v.name || '';
        return l.includes('hk') || l.startsWith('yue') || /cantonese|粵|香港/i.test(n);
      }) || null;
    }
    return null;
  }

  function speakVerse(text, lang) {
    if (voiceMuted || !('speechSynthesis' in window) || !text) return;
    try {
      const voice = findStrictVoice(lang || currentStory.reciteLang);
      if (!voice) return; // Strict rule: if Cantonese/French voice not installed, stay silent instead of wrong accent
      const clean = sanitizeVerseText(text);
      if (!clean) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = lang === 'zh-HK' ? 0.92 : 0.94;
      u.volume = 0.88;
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
          <span id="story-head-label">《${currentStory.titleZh}》· ${currentStory.titleSub}</span>
        </div>
        <div class="story-head-actions">
          <button id="story-btn-hub" class="story-btn">📖 故事總覽</button>
          <button id="story-btn-edu" class="story-btn">🎓 全詩與史實賞析</button>
          <button id="story-btn-mute" class="story-btn">🔊 原文朗誦／音樂: ON</button>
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
    stopMissionLoop();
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
    ensureOverlay().classList.remove('hidden');
    const lbl = document.getElementById('story-head-label');
    if (lbl) lbl.textContent = `《${currentStory.titleZh}》· ${currentStory.titleSub}`;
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
              <button id="story-start-all" class="story-btn gold">▶ 從第一幕開始體驗 (${doneCount}/${currentStory.acts.length} 幕已通關)</button>
              <button id="story-open-edu2" class="story-btn">📜 查看全詩朗誦 &amp; 史實 vs 想像</button>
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
    body.querySelectorAll('[data-pick-story]').forEach(b => {
      b.addEventListener('click', () => {
        selectStory(b.dataset.pickStory);
        renderHub(body);
      });
    });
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
    const reciteText = slide.orig || slide.fr || slide.zh;
    speakVerse(reciteText, currentStory.reciteLang);
    const showOrig = currentStory.reciteLang === 'fr' ? (slide.orig || slide.fr) : slide.orig;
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
          <div class="story-sub-fr">« ${(showOrig || '').replace(/\n/g, ' / ')} »</div>
          ${currentStory.reciteLang === 'fr' ? `<div class="story-sub-zh">${slide.zh}</div>` : ''}
          <div class="story-sub-en">${slide.en}</div>
          <div class="story-sub-narration">${slide.narration}</div>
        </div>
        <div class="story-cut-actions">
          <button id="story-replay-fr" class="story-btn">${currentStory.reciteBtnLabel}</button>
          <div style="display:flex;gap:8px">
            <button id="story-skip-cut" class="story-btn">略過過場 Skip ⏭</button>
            <button id="story-next-cut" class="story-btn gold">${cutSceneIdx + 1 < cutSceneQueue.length ? '下一段 Next ▶' : '開始任務 Start ⚔️'}</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('story-replay-fr').addEventListener('click', () => speakVerse(reciteText, currentStory.reciteLang));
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
    if (!src) return null;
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
    const m = act.mission;
    const type = m.type;
    missionState = {
      act,
      type,
      t: 0,
      done: false,
      failed: false,
      failReason: '',
      bgImg: loadImg(act.stageImg),
      heroImg: loadImg(currentStory.heroSprite),
      allyImg: type === 'protect_ally' ? loadImg(m.allySprite) : null,
      bossImg: type === 'boss_duel' ? loadImg(m.bossSprite || currentStory.heroSprite) : null,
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
      origamiToys: [],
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
      const pair = m.poetPair || [];
      missionState.poets = [
        { name: (pair[0] && pair[0].name) || '詩友甲', x: 350, dir: 1, t: 0, img: loadImg(pair[0] && pair[0].sprite) },
        { name: (pair[1] && pair[1].name) || '詩友乙', x: 610, dir: -1, t: 1.8, img: loadImg(pair[1] && pair[1].sprite) }
      ];
    } else if (type === 'boss_duel') {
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
        addPopup(p.x, p.y - 135, 'POETIC MAX SUPER!', '#5ce1e6');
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

    for (let i = s.projectiles.length - 1; i >= 0; i--) {
      const pr = s.projectiles[i];
      pr.x += pr.vx * dt;
      pr.life -= dt;
      if (pr.life <= 0 || pr.x < -60 || pr.x > W + 60) {
        s.projectiles.splice(i, 1);
      }
    }

    if (s.type === 'protect_ally') updateAct1(dt);
    else if (s.type === 'no_harm_crystals') updateAct2(dt);
    else if (s.type === 'combo_censors') updateAct3(dt);
    else if (s.type === 'boss_duel') updateAct4(dt);

    for (let i = s.popups.length - 1; i >= 0; i--) {
      s.popups[i].y -= 36 * dt;
      s.popups[i].t -= dt;
      if (s.popups[i].t <= 0) s.popups.splice(i, 1);
    }
    for (let i = s.origamiToys.length - 1; i >= 0; i--) {
      const t = s.origamiToys[i];
      t.y -= 28 * dt;
      t.life -= dt;
      if (t.life <= 0) s.origamiToys.splice(i, 1);
    }
    for (const lr of s.letterRain) {
      lr.x -= 48 * dt;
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
    const m = s.act.mission;
    const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 5) {
      s.spawnTimer = 1.9;
      const fromLeft = Math.random() < 0.5;
      s.enemies.push({
        id: Math.random(), x: fromLeft ? 20 : W - 20, y: FLOOR,
        dir: fromLeft ? 1 : -1, hp: 2, maxHp: 2, speed: 95 + Math.random() * 45, label: m.enemyLabel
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
        addPopup(e.x, e.y - 100, m.banishPopup || '驅散暗影 +1', '#5ce1e6');
        if (currentStory.id === 'floating_city') {
          s.origamiToys.push({ x: e.x, y: e.y - 55, icon: ['🦢', '⛵', '✈', '🎐'][s.kills % 4], life: 1.5 });
        }
        s.enemies.splice(i, 1);
        continue;
      }
      if (Math.abs(e.x - W / 2) < 36) {
        s.interrupts++;
        addPopup(W / 2, FLOOR - 140, `${m.interruptText} (${s.interrupts}/3)`, '#ff6b81');
        toneSfx(140, 0.22, 'sawtooth', 0.14);
        s.enemies.splice(i, 1);
      }
    }

    if (s.interrupts >= 3) {
      failMission(m.failReason);
    } else if (s.kills >= m.targetKills || s.t >= m.duration) {
      winMission();
    }
  }

  function updateAct2(dt) {
    const s = missionState;
    const m = s.act.mission;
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
    for (const po of s.poets) {
      const pid = 'poet_' + po.name;
      if (mb && !p.atkHitIds.has(pid) && boxHits(mb, po.x, FLOOR - 60, 30)) {
        p.atkHitIds.add(pid);
        s.poetHits++;
        addPopup(po.x, FLOOR - 135, `不可傷害 ${po.name}！`, '#ff6b81');
        toneSfx(150, 0.18, 'sawtooth', 0.12);
      }
    }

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
          addPopup(p.x, p.y - 120, '受到執念衝擊！', '#ff6b81');
          toneSfx(180, 0.15, 'sawtooth', 0.12);
        }
      }
    }

    if (p.hp <= 0) failMission(m.failReason);
    else if (s.crystalsBroken >= m.targetCrystals && s.blocksDone >= m.targetBlocks) winMission();
  }

  function updateAct3(dt) {
    const s = missionState;
    const m = s.act.mission;
    const p = s.player;
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0 && s.enemies.length < 4) {
      s.spawnTimer = 2.0;
      const fromLeft = Math.random() < 0.5;
      s.enemies.push({
        id: Math.random(), x: fromLeft ? 30 : W - 30, y: FLOOR,
        dir: fromLeft ? 1 : -1, hp: 3, maxHp: 3, speed: 78 + Math.random() * 30, label: m.enemyLabel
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
          addPopup(e.x, e.y - 115, p.combo >= 5 ? `${p.combo} HIT ${m.breakPopup}` : m.breakPopup, '#5ce1e6');
          toneSfx(700, 0.12, 'triangle', 0.12);
        } else {
          addPopup(e.x, e.y - 105, `${m.rejectPopup || '格式不合！'} (連段 ${p.combo}/5)`, '#ffd86b');
          e.x -= e.dir * 26;
          toneSfx(260, 0.06, 'square', 0.07);
        }
      }

      for (const pr of s.projectiles) {
        if (pr.from === 'player' && Math.abs(pr.x - e.x) < 44 && Math.abs(pr.y - (e.y - 55)) < 60) {
          e.hp -= 3;
          p.combo++;
          p.comboT = 2.2;
          addPopup(e.x, e.y - 115, m.breakPopup || '詩藝破格！', '#5ce1e6');
        }
      }

      if (e.hp <= 0) {
        s.kills++;
        if (currentStory.id === 'floating_city') {
          s.origamiToys.push({ x: e.x, y: e.y - 55, icon: ['🦢', '⛵', '✈', '🎐'][s.kills % 4], life: 1.5 });
        }
        s.enemies.splice(i, 1);
        continue;
      }

      if (Math.abs(e.x - p.x) < 34 && p.invuln <= 0 && p.hitstun <= 0) {
        if (!p.blocking) {
          p.hp = Math.max(0, p.hp - 10);
          p.hitstun = 0.25;
          p.combo = 0;
          addPopup(p.x, p.y - 110, '被打斷連段！', '#ff6b81');
        } else {
          addPopup(p.x, p.y - 110, '防禦！', '#8be99a');
        }
        e.x -= e.dir * 65;
      }
    }

    if (p.hp <= 0) failMission(m.failReason);
    else if (s.kills >= m.targetKills) winMission();
  }

  function updateAct4(dt) {
    const s = missionState;
    const m = s.act.mission;
    const p = s.player;
    const b = s.boss;

    s.bellTimer -= dt;
    if (s.bellTimer <= 0) {
      s.bellTimer = 12;
      p.meter = Math.min(100, p.meter + 20);
      s.tideWave = { t: 1.1 };
      const pushP = p.x < W / 2 ? -130 : 130;
      const pushB = b.x < W / 2 ? -130 : 130;
      p.x = Math.max(40, Math.min(W - 40, p.x + pushP));
      b.x = Math.max(40, Math.min(W - 40, b.x + pushB));
      addPopup(W / 2, 115, m.tideLabel || '🔔 鐘聲潮汐！雙方氣槽 +20%', '#5ce1e6');
      toneSfx(330, 0.45, 'sine', 0.16);
    }
    if (s.tideWave) {
      s.tideWave.t -= dt;
      if (s.tideWave.t <= 0) s.tideWave = null;
    }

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
          addPopup(p.x, p.y - 115, p.blocking ? '防禦 -3' : '執念彈 -11', p.blocking ? '#8be99a' : '#ff6b81');
        }
      }
    }

    if (p.hp <= 0) failMission(m.failReason);
    else if (b.hp <= 0) {
      const letters = (m.rainText || '詩心永存').split('');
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
    const m = s.act.mission;
    const p = s.player;
    if (s.failed) {
      sub.textContent = `✕ 任務失敗：${s.failReason}（請按「↺ 重來 Retry」）`;
      return;
    }
    if (s.done) {
      sub.textContent = '✓ 結界淨化完成！正在進入下一幕詩章...';
      return;
    }
    if (s.type === 'protect_ally') {
      const left = Math.max(0, Math.ceil(m.duration - s.t));
      sub.textContent = `剩餘時間：${left}s ｜ 已擊破：${s.kills}/${m.targetKills} ｜ 詩人受擾：${s.interrupts}/3 ｜ 氣槽：${Math.floor(p.meter)}%`;
    } else if (s.type === 'no_harm_crystals') {
      sub.textContent = `HP：${p.hp}% ｜ 碎裂結晶：${s.crystalsBroken}/${m.targetCrystals} ｜ 防禦衝擊波：${s.blocksDone}/${m.targetBlocks} ｜ 誤傷詩人：${s.poetHits} ｜ 氣槽：${Math.floor(p.meter)}%`;
    } else if (s.type === 'combo_censors') {
      sub.textContent = `HP：${p.hp}% ｜ 已破除暗影：${s.kills}/${m.targetKills} ｜ 連段：${p.combo} Hit ｜ 氣槽：${Math.floor(p.meter)}%`;
    } else if (s.type === 'boss_duel') {
      sub.textContent = `HP：${p.hp}% ｜ 對手 HP：${s.boss.hp}/${s.boss.maxHp} ｜ 潮汐倒數：${Math.ceil(s.bellTimer)}s ｜ 氣槽：${Math.floor(p.meter)}%`;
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
    const m = s.act.mission;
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

    ctx.fillStyle = 'rgba(8, 10, 18, 0.72)';
    ctx.fillRect(0, FLOOR, W, H - FLOOR);
    ctx.strokeStyle = 'rgba(255, 215, 100, 0.45)';
    ctx.beginPath(); ctx.moveTo(0, FLOOR); ctx.lineTo(W, FLOOR); ctx.stroke();

    if (s.tideWave) {
      ctx.fillStyle = `rgba(92, 225, 230, ${0.35 * s.tideWave.t})`;
      ctx.fillRect(0, FLOOR - 90, W, 90);
    }

    if (s.type === 'protect_ally') {
      drawFighterImg(ctx, s.allyImg, W / 2, FLOOR, 1, '#6a5b8a', m.allyName);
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
        ctx.fillText(`${m.crystalLabel || '執念結晶'} ${c.hp}/${c.maxHp}`, 0, -34);
        ctx.restore();
      });
    }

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

    s.origamiToys.forEach(t => {
      ctx.save();
      ctx.globalAlpha = Math.min(1, t.life);
      ctx.font = '32px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(t.icon, t.x, t.y);
      ctx.restore();
    });

    if (s.boss) {
      ctx.save();
      ctx.globalAlpha = 0.82;
      drawFighterImg(ctx, s.bossImg, s.boss.x, s.boss.y, s.boss.dir, '#3b4f7a', `${m.bossLabel || '執念殘影'} (${s.boss.hp})`);
      ctx.restore();
    }

    ctx.save();
    if (p.invuln > 0) ctx.globalAlpha = 0.55;
    drawFighterImg(ctx, s.heroImg, p.x, p.y, p.dir, '#ffd86b', p.blocking ? '🛡 防禦中' : currentStory.heroShort);
    ctx.restore();

    const mb = playerMeleeBox();
    if (mb) {
      ctx.fillStyle = p.atkKind === 'heavy' ? 'rgba(255, 216, 107, 0.35)' : 'rgba(92, 225, 230, 0.32)';
      ctx.fillRect(mb.x1, mb.y1, mb.x2 - mb.x1, mb.y2 - mb.y1);
    }

    s.projectiles.forEach(pr => {
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.kind === 'super' ? 22 : 11, 0, Math.PI * 2);
      ctx.fillStyle = pr.from === 'player' ? '#5ce1e6' : '#ff4d6d';
      ctx.fill();
    });

    if (s.letterRain.length) {
      ctx.save();
      ctx.fillStyle = '#ffe28a';
      ctx.font = 'italic bold 20px Georgia, "Noto Sans TC", serif';
      s.letterRain.forEach(lr => ctx.fillText(lr.ch, lr.x, lr.y));
      ctx.restore();
    }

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
    if (btn) btn.addEventListener('click', () => openStory());
  });

  window.StoryMode = { open: openStory, close: closeStory, selectStory, catalog: STORY_CATALOG };
})();
