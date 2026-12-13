/* Ancient Expansion Wave 1 (3 iconic classical poets: Cao Cao, Li He, Homer) */
'use strict';
window.POET_EXPANSION_ANCIENT3 = [
 {
  "slug": "cao_cao",
  "character": {
   "id": "cao_cao",
   "name": "CAO CAO",
   "fullName": "CAO CAO 曹操",
   "nameZh": "曹操",
   "country": "HAN / WEI CHINA",
   "flag": "🇨🇳",
   "years": "155–220",
   "region": "classics",
   "era": "ancient",
   "movement": "timeless",
   "archetype": "JIESHI SEA-SOVEREIGN · 橫槊賦詩",
   "style": "SPEAR & SURGING TIDE",
   "topCol": "#22252b",
   "accentCol": "#c89b4b",
   "pantsCol": "#17191e",
   "skin": "#dfb995",
   "hair": "#1b1d22",
   "eyeCol": "#1a1412",
   "outfit": "longcoat",
   "hairStyle": "parted",
   "glasses": false,
   "facial": "beard",
   "prop": "spear",
   "companion": "none",
   "pitch": 0.76,
   "stats": [
    5,
    3,
    4,
    5
   ],
   "words": [
    "SEA! 滄海",
    "SPEAR! 橫槊",
    "WINE! 對酒",
    "STARS! 星漢"
   ],
   "bio": "Cao Cao (155–220), statesman, general and founder of the Jian'an poetic spirit at the end of the Han dynasty, transformed old Yuefu ballad titles into stark, sweeping meditations on war, mortality and ambition. Standing atop Jieshi Cliff in 'Viewing the Sea' and singing over wine in 'Short Song', he wrote with unadorned bronze-like force.",
   "bioZh": "曹操（155–220），字孟德，漢末政治家、軍事家與建安文學領袖。他以樂府舊題寫時代動盪與壯志悲涼，開創蒼涼慷慨的「建安風骨」；代表作〈觀滄海〉〈短歌行〉〈龜雖壽〉氣魄雄渾，吞吐日月星漢。",
   "knowledge": "'Viewing the Sea' (207 CE) is widely regarded as the earliest extant Chinese poem devoted wholly to a grand landscape.",
   "knowledgeZh": "作於建安十二年（207年）北征烏桓途中的〈觀滄海〉，被公認為中國現存最早的完整山水詩篇。",
   "moves": {
    "light": {
     "name": "Short Song Thrust",
     "nameZh": "短歌橫槊",
     "src": "〈短歌行〉",
     "poem": "Facing wine one must sing—how brief is a mortal life?",
     "poemZh": "對酒當歌，人生幾何！",
     "dmg": 7,
     "range": 112,
     "startup": 0.06,
     "active": 0.08,
     "recovery": 0.12,
     "kb": 80
    },
    "heavy": {
     "name": "Old Steed Ambition",
     "nameZh": "老驥伏櫪破",
     "src": "〈龜雖壽〉",
     "poem": "An old steed rests in the stable, yet its heart still runs a thousand leagues.",
     "poemZh": "老驥伏櫪，志在千里。",
     "dmg": 16,
     "range": 134,
     "startup": 0.16,
     "active": 0.11,
     "recovery": 0.24,
     "kb": 240
    },
    "special": {
     "name": "Autumn Wind Surge",
     "nameZh": "秋風洪波湧",
     "src": "〈觀滄海〉",
     "poem": "Autumn winds sigh bleakly as colossal billows heave up to the sky.",
     "poemZh": "秋風蕭瑟，洪波湧起。",
     "spType": "tide_surge",
     "dmg": 14,
     "color": "#c89b4b",
     "glyph": "海"
    },
    "special2": {
     "name": "Jieshi Cliff Breaker",
     "nameZh": "東臨碣石裂",
     "src": "〈觀滄海〉",
     "poem": "Eastward I ascend Jieshi Cliff and shatter the rock beneath the iron shaft.",
     "poemZh": "東臨碣石，以觀滄海。",
     "spType": "ground_eruption",
     "dmg": 15,
     "color": "#c89b4b",
     "glyph": "石"
    },
    "super": {
     "name": "Sun, Moon & Milky Way",
     "nameZh": "日月星漢吞吐",
     "src": "〈觀滄海〉",
     "poem": "The sun and moon seem to rise from the sea's midst; the Milky Way gleams from its depths.",
     "poemZh": "日月之行，若出其中；星漢燦爛，若出其裡。",
     "superType": "solar_constellation",
     "dmg": 24,
     "color": "#c89b4b",
     "effectDesc": "Summons surging East Sea waves and a blazing constellation overhead that crushes the foe across the stage.",
     "effectDescZh": "喚起東海狂濤與燦爛星漢壓頂而下，橫掃全場重創對手。"
    }
   }
  },
  "stage": {
   "id": "cao_cao_stage",
   "name": "JIESHI CLIFF · VIEWING THE SEA",
   "nameZh": "碣石山・觀滄海",
   "poet": "CAO CAO 曹操",
   "sky": [
    "#151d2b",
    "#3a4d63",
    "#d4a65a"
   ],
   "accent": "#c89b4b",
   "floorCol": "#4c463d",
   "gimmickId": "tide",
   "gimmick": "EAST SEA BILLOWS · 滄海洪波 (Periodic tidal surge sweeps the cliff edge — jump to evade! 洪波定時橫掃，跳躍閃避)",
   "lore": "Storm-lashed Jieshi Cliff overlooking the surging East Sea, where Cao Cao composed 'Viewing the Sea' after his northern campaign in 207 CE.",
   "loreZh": "建安十二年北征烏桓歸途，曹操登臨碣石山俯瞰東海狂濤，寫下吞吐日月的〈觀滄海〉。",
   "imagePrompt": "Jieshi Mountain cliff overlooking stormy East Sea in Han China, bronze sunbeams breaking storm clouds, flat weathered stone terrace floor"
  }
 },
 {
  "slug": "li_he",
  "character": {
   "id": "li_he",
   "name": "LI HE",
   "fullName": "LI HE 李賀",
   "nameZh": "李賀",
   "country": "TANG CHINA",
   "flag": "🇨🇳",
   "years": "790–816",
   "region": "classics",
   "era": "ancient",
   "movement": "timeless",
   "archetype": "GHOST OF POETRY · 詩鬼錦囊",
   "style": "PHANTOM INK & WILL-O'-WISP",
   "topCol": "#272d44",
   "accentCol": "#67e8b5",
   "pantsCol": "#171a26",
   "skin": "#efe2d5",
   "hair": "#17171f",
   "eyeCol": "#1b1c24",
   "outfit": "longcoat",
   "hairStyle": "parted",
   "glasses": false,
   "facial": "none",
   "prop": "brush",
   "companion": "none",
   "pitch": 1.04,
   "stats": [
    4,
    5,
    5,
    2
   ],
   "words": [
    "GHOST! 鬼燈",
    "POUCH! 錦囊",
    "WHITE! 天白",
    "AUTUMN! 昌谷"
   ],
   "bio": "Li He (790–816), known as the 'Ghost of Poetry' of the Mid-Tang, rode a donkey daily through the hills of Changgu tossing sudden lines into an old brocade pouch. Barred from the imperial jinshi exam by a naming taboo and dead at twenty-six, he left behind dazzling, eerie verses of jade lanterns, dying skies and mythic music.",
   "bioZh": "李賀（790–816），字長吉，中唐奇才，世稱「詩鬼」。生平因避父諱不得應進士舉，年僅二十七歲病逝。他常騎弱馬背古錦囊出遊，得句即投囊中，詩風冷豔幽微、瑰麗奇詭，代表作〈雁門太守行〉〈李憑箜篌引〉〈致酒行〉。",
   "knowledge": "According to Li Shangyin's biography, Li He's mother exclaimed when emptying his brocade pouch at night: 'This boy will not stop until he vomits out his own heart!'",
   "knowledgeZh": "李商隱〈李長吉小傳〉記載，李賀每日出遊得句皆投入古錦囊，母見書多常心疼歎曰：「是兒要當嘔出心乃已爾！」",
   "moves": {
    "light": {
     "name": "Brocade Pouch Jab",
     "nameZh": "錦囊飛墨刺",
     "src": "〈李長吉小傳〉",
     "poem": "A sudden verse leaps from the brocade pouch like a needle of cold ink.",
     "poemZh": "奇句自古錦囊中飛出，寒墨點破長夜。",
     "dmg": 6,
     "range": 106,
     "startup": 0.05,
     "active": 0.08,
     "recovery": 0.11,
     "kb": 68
    },
    "heavy": {
     "name": "Black Clouds Crush the City",
     "nameZh": "黑雲壓城破",
     "src": "〈雁門太守行〉",
     "poem": "Black clouds press down to crush the city; sunlit armour opens like golden scales.",
     "poemZh": "黑雲壓城城欲摧，甲光向日金鱗開。",
     "dmg": 14,
     "range": 128,
     "startup": 0.15,
     "active": 0.11,
     "recovery": 0.22,
     "kb": 216
    },
    "special": {
     "name": "Changgu Ghost Lanterns",
     "nameZh": "秋墳鬼唱燈",
     "src": "〈秋來〉",
     "poem": "From autumn graves ghostly voices chant Bao's ballads; emerald flames drift through the mist.",
     "poemZh": "秋墳鬼唱鮑家詩，恨血千年土中碧。",
     "spType": "homing_flock",
     "dmg": 13,
     "color": "#67e8b5",
     "glyph": "鬼"
    },
    "special2": {
     "name": "Shadow of the Stone-Cracking Harp",
     "nameZh": "石破天驚閃",
     "src": "〈李憑箜篌引〉",
     "poem": "Where Nüwa smelted stones to mend the sky, rocks crack and autumn rain startles the heavens.",
     "poemZh": "女媧煉石補天處，石破天驚逗秋雨。",
     "spType": "shadow_step",
     "dmg": 13,
     "color": "#67e8b5",
     "glyph": "驚"
    },
    "super": {
     "name": "One Rooster Crow Turns the World White",
     "nameZh": "雄雞一聲天下白",
     "src": "〈致酒行〉",
     "poem": "At one crow of the rooster, the whole world turns white—phantom lanterns burst into blinding dawn.",
     "poemZh": "我有迷魂招不得，雄雞一聲天下白。",
     "superType": "paper_universe",
     "dmg": 23,
     "color": "#67e8b5",
     "effectDesc": "Fills the arena with floating jade spirit-lanterns and brocade-pouch manuscripts that detonate in a flash of white dawn.",
     "effectDescZh": "全場浮起青綠鬼燈與漫天錦囊詩箋，隨雄雞一鳴爆裂成破曉白光。"
    }
   }
  },
  "stage": {
   "id": "li_he_stage",
   "name": "CHANGGU VALLEY · PHANTOM LANTERNS",
   "nameZh": "昌谷・秋夜鬼燈",
   "poet": "LI HE 李賀",
   "sky": [
    "#0d1522",
    "#1e2e40",
    "#67e8b5"
   ],
   "accent": "#67e8b5",
   "floorCol": "#3c4246",
   "gimmickId": "duendemoon",
   "gimmick": "GHOSTLY MOONLIGHT · 昌谷寒月 (Moonlit spirit flames periodically boost Special DMG +18% 寒月青燈閃現時必殺增傷)",
   "lore": "Moonlit crags and mist-filled pines of Changgu in Henan, where young Li He wandered with his brocade pouch gathering eerie verses.",
   "loreZh": "河南福昌昌谷的秋夜荒山與古松幽霧，少年李賀曾背著錦囊於此獨行覓句。",
   "imagePrompt": "Tang dynasty Changgu mountain valley at moonlit autumn night, floating jade-green will-o-wisp lanterns, flat stone courtyard floor"
  }
 },
 {
  "slug": "homer",
  "character": {
   "id": "homer",
   "name": "HOMER",
   "fullName": "HOMER 荷馬",
   "nameZh": "荷馬",
   "country": "ANCIENT GREECE",
   "flag": "🇬🇷",
   "years": "c. 8th c. BCE",
   "region": "classics",
   "era": "ancient",
   "movement": "timeless",
   "archetype": "BLIND EPIC BARD · 史詩之父",
   "style": "KITHARA & AEGEAN THUNDER",
   "topCol": "#b55d2b",
   "accentCol": "#f4c452",
   "pantsCol": "#e7dec8",
   "skin": "#ddb48e",
   "hair": "#e8e8e6",
   "eyeCol": "#c8c4bc",
   "outfit": "longcoat",
   "hairStyle": "parted",
   "glasses": false,
   "facial": "beard",
   "prop": "lyre",
   "companion": "none",
   "pitch": 0.72,
   "stats": [
    4,
    3,
    5,
    4
   ],
   "words": [
    "MUSE! 繆斯",
    "TROY! 特洛伊",
    "SEA! 酒色海",
    "WRATH! 怒火"
   ],
   "bio": "Homer (c. 8th century BCE), the legendary blind rhapsode of Ionia, stands at the fountainhead of Western literature. Through the Iliad and the Odyssey he forged dactylic hexameter into an enduring theatre of wrath, homecoming, hospitality and the wine-dark Aegean Sea.",
   "bioZh": "荷馬（約公元前 8 世紀），古希臘愛奧尼亞傳說中的盲眼行吟詩人，西方文學源頭。相傳由其口傳定型的《伊利亞德》與《奧德賽》以六音步史詩格律寫盡英雄之怒、漂泊歸鄉與酒色愛琴海，深刻塑造了整個西方文明的敘事基因。",
   "knowledge": "Seven ancient Greek cities—including Smyrna, Chios and Colophon—competed for the honour of being Homer's birthplace.",
   "knowledgeZh": "古希臘共有包括士麥那、希俄斯島在內的七座城邦爭認荷馬為本城之子，足見其在古典世界的崇高地位。",
   "moves": {
    "light": {
     "name": "Hexameter Chord",
     "nameZh": "六音步琴震",
     "src": "Iliad",
     "poem": "Six measured beats of the golden kithara send a bronze ripple across the air.",
     "poemZh": "黃金基薩拉琴撥出六音步節拍，金光音波迎面震擊。",
     "dmg": 6,
     "range": 108,
     "startup": 0.06,
     "active": 0.08,
     "recovery": 0.12,
     "kb": 74
    },
    "heavy": {
     "name": "Wrath of Achilles",
     "nameZh": "阿基里斯之怒",
     "src": "Iliad, Book 1",
     "poem": "Sing, Goddess, the wrath of Peleus' son Achilles—a sweeping arc of golden thunder.",
     "poemZh": "女神啊，請歌唱佩琉斯之子阿基里斯的致命怒火！",
     "dmg": 15,
     "range": 130,
     "startup": 0.16,
     "active": 0.11,
     "recovery": 0.24,
     "kb": 228
    },
    "special": {
     "name": "Siren Song Echo",
     "nameZh": "塞壬詠歌連鎖",
     "src": "Odyssey, Book 12",
     "poem": "Harmonic echoes of the Aegean rebound in golden chains that catch the unwary sailor.",
     "poemZh": "愛琴海的金色琴音如塞壬歌聲連鎖回盪，牽制來敵。",
     "spType": "echo_chain",
     "dmg": 13,
     "color": "#f4c452",
     "glyph": "Ω"
    },
    "special2": {
     "name": "Wine-Dark Sea Surge",
     "nameZh": "酒色海濤湧",
     "src": "Odyssey",
     "poem": "Poseidon's wine-dark breakers rise around the marble terrace and hurl the foe back.",
     "poemZh": "酒色愛琴海巨浪翻湧而上，把敵手推回遠岸。",
     "spType": "tide_surge",
     "dmg": 14,
     "color": "#f4c452",
     "glyph": "海"
    },
    "super": {
     "name": "Invocation of the Muse",
     "nameZh": "繆斯降臨・奧林匹斯雷濤",
     "src": "Iliad & Odyssey",
     "poem": "Sing in me, Muse—thunder from Olympus and the wine-dark Aegean converge in one immortal song.",
     "poemZh": "繆斯啊，請向我歌唱！奧林匹斯金雷與酒色海濤匯聚成不朽史詩！",
     "superType": "global_echo",
     "dmg": 24,
     "color": "#f4c452",
     "effectDesc": "Raises the golden kithara to unleash Olympian lightning and crashing Aegean waves across the entire arena.",
     "effectDescZh": "高舉黃金琴引動奧林匹斯閃電與愛琴海巨浪，以史詩音律席捲全場。"
    }
   }
  },
  "stage": {
   "id": "homer_stage",
   "name": "AEGEAN SHORE · TROY AT DUSK",
   "nameZh": "愛琴海・特洛伊古岸",
   "poet": "HOMER 荷馬",
   "sky": [
    "#2e233a",
    "#c97442",
    "#f6cf78"
   ],
   "accent": "#f4c452",
   "floorCol": "#a88f68",
   "gimmickId": "sunstone",
   "gimmick": "OLYMPIAN GOLDEN HOUR · 奧林匹斯金暉 (Sunbeam flares across the sanctuary boost meter gain +20% 金暉照耀時蓄氣加速)",
   "lore": "A weathered marble sanctuary overlooking the wine-dark Aegean Sea, Greek galleys and the distant walled citadel of Troy at dusk.",
   "loreZh": "俯瞰酒色愛琴海與遠方特洛伊城邦的古希臘大理石神殿露台，暮色中戰船揚帆。",
   "imagePrompt": "Ancient Greek marble sanctuary overlooking golden-hour Aegean Sea and distant Troy citadel, Doric columns, flat sunlit limestone terrace floor"
  }
 }
];
