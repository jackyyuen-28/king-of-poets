/* ============================================================================
   THE KING OF POETS — Extended Authoritative Personality & Zodiac Registry
   Completes window.POET_PERSONALITY for all 158 expansion poets (543 → 701).
   Policy:
   - Zodiac is ONLY assigned from documented Gregorian birthdates (with exact
     date in zodiacBasis). Whenever exact month/day is undocumented or
     unverified, zodiac is strictly "不詳" (never hashed or fabricated).
   - MBTI is a reasoned literary-biographical attribution with explicit note.
   ============================================================================ */
'use strict';

(function(){
  window.POET_PERSONALITY = window.POET_PERSONALITY || {};
  const EXT = {
    // ── Earlier Expansion Poets ──
    fan_zhongyan: {
      mbti: 'INFJ', zodiac: '不詳', zodiacBasis: '北宋生卒確切公曆月日不詳',
      mbtiNoteZh: '「先天下之憂而憂，後天下之樂而樂」，以深沉理想與經世濟民之志統攝詩文與政事。'
    },
    shangguan_waner: {
      mbti: 'ENTJ', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '以「巾幗宰相」執掌朝廷制誥與文壇品評，才思敏銳、氣度果決而善於統御文風。'
    },
    kenji_miyazawa: {
      mbti: 'INFP', zodiac: '處女座', zodiacBasis: '生於1896年8月27日',
      mbtiNoteZh: '將農學關懷、佛法悲願與銀河童話融為一體，溫柔孤獨卻始終懷抱普世理想。'
    },
    langston_hughes: {
      mbti: 'ENFP', zodiac: '水瓶座', zodiacBasis: '生於1902年2月1日',
      mbtiNoteZh: '哈萊姆文藝復興旗手，將爵士藍調節奏與群體尊嚴化為明快而具感染力的詩歌。'
    },
    ee_cummings: {
      mbti: 'INFP', zodiac: '天秤座', zodiacBasis: '生於1894年10月14日',
      mbtiNoteZh: '以小寫字母、跳脫排版與純粹抒情反抗教條，極度重視個體自由與詩意直覺。'
    },
    bertolt_brecht: {
      mbti: 'ENTP', zodiac: '水瓶座', zodiacBasis: '生於1898年2月10日',
      mbtiNoteZh: '創立「疏離效果」與史詩劇場，善以冷峻辯證與尖銳反諷迫使觀眾獨立思考。'
    },
    wilfred_owen: {
      mbti: 'INFP', zodiac: '雙魚座', zodiacBasis: '生於1893年3月18日',
      mbtiNoteZh: '以近乎泣血的同理心揭穿「為國捐軀何其甘美」的謊言，詩歌重心全在「戰爭之悲憫」。'
    },
    mirza_ghalib: {
      mbti: 'INTP', zodiac: '摩羯座', zodiacBasis: '生於1797年12月27日',
      mbtiNoteZh: '烏爾都語與波斯語格扎爾大師，以哲學懷疑、機智反諷與幽微形上思辨見稱。'
    },
    judith_wright: {
      mbti: 'INFJ', zodiac: '雙子座', zodiacBasis: '生於1915年5月31日',
      mbtiNoteZh: '澳洲生態與原住民權益先驅詩人，結合深邃直覺與堅定的倫理行動力。'
    },
    yuan_zhen: {
      mbti: 'ENFP', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '與白居易並稱「元白」，既倡新樂府諷諭又寫下〈離思〉等濃烈悼亡之作，情感外放多變。'
    },
    zhu_shuzhen: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '宋代生卒確切公曆月日不詳',
      mbtiNoteZh: '《斷腸集》以細膩幽怨的獨白抒寫不被世俗理解的孤懷，情感真摯而敏感。'
    },
    hagiwara_sakutaro: {
      mbti: 'INFP', zodiac: '天蠍座', zodiacBasis: '生於1886年11月1日',
      mbtiNoteZh: '日本現代口語自由詩之父，以病態纖細的感官神經與夢魘般的內心獨白震撼詩壇。'
    },
    hermann_hesse: {
      mbti: 'INFJ', zodiac: '巨蟹座', zodiacBasis: '生於1877年7月2日',
      mbtiNoteZh: '畢生追尋內在靈性統合與個體覺醒，詩文兼具東方靜觀哲思與德國浪漫抒情。'
    },
    georg_trakl: {
      mbti: 'INFP', zodiac: '水瓶座', zodiacBasis: '生於1887年2月3日',
      mbtiNoteZh: '奧地利表現主義詩人，沉浸於深藍秋暮與衰敗幻象之中，極度內傾而悲劇敏感。'
    },
    giuseppe_ungaretti: {
      mbti: 'ISFP', zodiac: '水瓶座', zodiacBasis: '生於1888年2月8日',
      mbtiNoteZh: '隱逸派先驅，在戰壕瞬間凝煉出極短卻如閃光般直擊感官的純粹詩行。'
    },
    jacques_prevert: {
      mbti: 'ENFP', zodiac: '水瓶座', zodiacBasis: '生於1900年2月4日',
      mbtiNoteZh: '以機智俏皮的巴黎街頭口語與超現實拼貼嘲弄權威、禮讚日常愛情與自由。'
    },
    sergei_yesenin: {
      mbti: 'ESFP', zodiac: '天秤座', zodiacBasis: '生於1895年10月3日',
      mbtiNoteZh: '俄國白樺林的「最後一位鄉村詩人」，性格狂放熾熱，以赤裸激情歌詠大地與漂泊。'
    },
    gwendolyn_brooks: {
      mbti: 'INFJ', zodiac: '雙子座', zodiacBasis: '生於1917年6月7日',
      mbtiNoteZh: '首位獲普立茲獎的非裔美國作家，以凝練形式承載芝加哥社區尊嚴與深沉人文關懷。'
    },
    marianne_moore: {
      mbti: 'INTJ', zodiac: '天蠍座', zodiacBasis: '生於1887年11月15日',
      mbtiNoteZh: '以近乎博物學家的精準觀察與嚴密音節結構，在「真實的蛤蟆」與「想像的花園」間精密建構。'
    },
    muhammad_iqbal: {
      mbti: 'ENTJ', zodiac: '天蠍座', zodiacBasis: '生於1877年11月9日',
      mbtiNoteZh: '哲學詩人與思想領袖，以「自我（Khudi）」哲學喚醒南亞民族精神，氣勢宏大果決。'
    },
    okot_pbitek: {
      mbti: 'ENTP', zodiac: '雙子座', zodiacBasis: '生於1931年6月7日',
      mbtiNoteZh: '烏干達詩人與人類學者，以《拉維諾之歌》辛辣幽默地反擊文化殖民與盲目西化。'
    },
    kobayashi_issa: {
      mbti: 'INFP', zodiac: '雙子座', zodiacBasis: '生於1763年6月15日',
      mbtiNoteZh: '一生歷經喪親與貧病，卻將最溫柔的慈悲投向瘦蛙、麻雀與寒蠅，真摯赤誠。'
    },
    lin_xi: {
      mbti: 'INFJ', zodiac: '射手座', zodiacBasis: '生於1961年12月7日',
      mbtiNoteZh: '香港詞壇宗師，善於從佛理、存在哲思與幽微情愫中提煉直指人心的洞察。'
    },
    paul_valery: {
      mbti: 'INTJ', zodiac: '天蠍座', zodiacBasis: '生於1871年10月30日',
      mbtiNoteZh: '將寫詩視為高度自覺的智性建構與數學般精密的意識實驗，《海濱墓園》極盡冷峻澄明。'
    },
    la_fontaine: {
      mbti: 'ENTP', zodiac: '巨蟹座', zodiacBasis: '生於1621年7月8日',
      mbtiNoteZh: '法國寓言詩大師，生性灑脫不羈，借飛禽走獸的機智故事輕鬆道破人性百態。'
    },
    ingeborg_bachmann: {
      mbti: 'INFJ', zodiac: '巨蟹座', zodiacBasis: '生於1926年6月25日',
      mbtiNoteZh: '以哲學博士的銳利洞察追問語言與歷史創傷，詩句冷冽熾烈、絕不向遺忘妥協。'
    },
    gottfried_benn: {
      mbti: 'INTJ', zodiac: '金牛座', zodiacBasis: '生於1886年5月2日',
      mbtiNoteZh: '身為皮膚科醫師與表現主義詩人，以手術刀般的冷靜剖析肉身腐朽與絕對形式。'
    },
    eichendorff: {
      mbti: 'INFP', zodiac: '雙魚座', zodiacBasis: '生於1788年3月10日',
      mbtiNoteZh: '德國晚期浪漫主義代表，以月夜森林、遠方郵號與流浪歌謠喚起無盡鄉愁。'
    },
    umberto_saba: {
      mbti: 'ISFJ', zodiac: '雙魚座', zodiacBasis: '生於1883年3月9日',
      mbtiNoteZh: '在的里雅斯特守望舊書店，以樸實誠摯的日常語言細膩書寫街市、山羊與記憶。'
    },
    pasolini: {
      mbti: 'ENTP', zodiac: '雙魚座', zodiacBasis: '生於1922年3月5日',
      mbtiNoteZh: '集詩人、導演與公共論戰者於一身，一生以激烈反叛的思辨挑戰消費社會與教條。'
    },
    juan_ramon_jimenez: {
      mbti: 'INFP', zodiac: '摩羯座', zodiacBasis: '生於1881年12月23日',
      mbtiNoteZh: '畢生追求「純詩」與赤裸美學，性格敏感孤高，以《小毛驢與我》展現溫潤內省。'
    },
    quevedo: {
      mbti: 'ENTP', zodiac: '處女座', zodiacBasis: '生於1580年9月14日',
      mbtiNoteZh: '西班牙黃金時代概念主義大師，筆鋒如劍，集辛辣諷刺、形上深思與狂傲才氣於一身。'
    },
    odysseus_elytis: {
      mbti: 'ENFP', zodiac: '天蠍座', zodiacBasis: '生於1911年11月2日',
      mbtiNoteZh: '以愛琴海的陽光、海風與超現實光明意象歌頌希臘精神，洋溢明亮的生命熱忱。'
    },
    zhou_bangyan: {
      mbti: 'ISFP', zodiac: '不詳', zodiacBasis: '北宋生卒確切公曆月日不詳',
      mbtiNoteZh: '北宋「詞家之冠」，精通音律與審美細節，以精巧回環的筆法寫盡羈旅別緒。'
    },
    yuan_haowen: {
      mbti: 'INFJ', zodiac: '獅子座', zodiacBasis: '生於1190年8月10日',
      mbtiNoteZh: '金末喪亂中以詩存史、編纂《中州集》，兼備深厚歷史使命感與蒼涼抒情。'
    },
    lo_kwok_tsim: {
      mbti: 'ISTJ', zodiac: '不詳', zodiacBasis: '確切公開生日日期不詳',
      mbtiNoteZh: '香港「詞聖」，筆力沉穩厚重，從武俠豪情到非情歌皆見堅毅風骨與現實關懷。'
    },
    kim_sowol: {
      mbti: 'INFP', zodiac: '處女座', zodiacBasis: '生於1902年9月7日',
      mbtiNoteZh: '韓國現代抒情詩魂，以〈金達萊花〉等民謠體唱出極致含蓄的離別與「恨」美學。'
    },
    attar_of_nishapur: {
      mbti: 'INFJ', zodiac: '不詳', zodiacBasis: '波斯中古生卒確切月日不詳',
      mbtiNoteZh: '蘇菲神秘主義大師，以《百鳥朝鳳》宏大寓言引導靈魂穿越七谷、體悟合一之道。'
    },
    al_maarri: {
      mbti: 'INTP', zodiac: '摩羯座', zodiacBasis: '生於973年12月26日',
      mbtiNoteZh: '盲眼哲學詩人，以徹底的理性懷疑、素食苦行與冷峻反諷審視宗教與人生虛妄。'
    },
    andrew_marvell: {
      mbti: 'INTP', zodiac: '白羊座', zodiacBasis: '生於1621年3月31日',
      mbtiNoteZh: '玄學派機智大師，在〈致羞怯的情人〉與花園沉思中展現精密邏輯與冷靜反諷。'
    },
    thomas_hardy: {
      mbti: 'ISTJ', zodiac: '雙子座', zodiacBasis: '生於1840年6月2日',
      mbtiNoteZh: '建築師出身，以嚴整古樸的格律與宿命悲觀凝視時間流逝、記憶與英國鄉土。'
    },
    william_carlos_williams: {
      mbti: 'ISTP', zodiac: '處女座', zodiacBasis: '生於1883年9月17日',
      mbtiNoteZh: '白天行醫、夜晚寫詩，主張「沒有觀念，除非在事物中」，以極度直接精準的觀察取勝。'
    },
    vicente_aleixandre: {
      mbti: 'INFP', zodiac: '金牛座', zodiacBasis: '生於1898年4月26日',
      mbtiNoteZh: '西班牙二七年一代超現實抒情詩人，長期臥病而心懷宇宙洪流與人類團結之愛。'
    },
    carlos_drummond_de_andrade: {
      mbti: 'INTP', zodiac: '天蠍座', zodiacBasis: '生於1902年10月31日',
      mbtiNoteZh: '巴西現代主義靈魂，以內向自省與冷幽默的「路中之石」拆解現代人的疏離困境。'
    },
    karin_boye: {
      mbti: 'INFJ', zodiac: '天蠍座', zodiacBasis: '生於1900年10月26日',
      mbtiNoteZh: '瑞典現代詩人，以「花苞綻裂時的疼痛」寫出精神蛻變的深沉勇氣與倫理掙扎。'
    },

    // ── Batch 01 ──
    wang_zhihuan: {
      mbti: 'ESTP', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '盛唐豪俠詩人，好擊劍飲酒、旗亭畫壁，僅存六首絕句卻以〈登鸛雀樓〉氣吞山河。'
    },
    qin_guan: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '北宋生卒確切公曆月日不詳',
      mbtiNoteZh: '蘇門四學士中最具柔情婉約氣質者，〈鵲橋仙〉以純粹深情昇華人間離合。'
    },
    yue_fei: {
      mbti: 'ESTJ', zodiac: '白羊座', zodiacBasis: '生於1103年3月24日',
      mbtiNoteZh: '治軍嚴明、精忠報國的名將，〈滿江紅〉字字鏗鏘，展現高度責任感與剛毅果敢。'
    },
    wong_jim: {
      mbti: 'ENTP', zodiac: '雙魚座', zodiacBasis: '生於1941年3月18日',
      mbtiNoteZh: '香港鬼才「霑叔」，才氣縱橫、笑傲江湖，於廣告、詞曲與主持間無拘無束地揮灑創意。'
    },
    fujiwara_no_teika: {
      mbti: 'INTJ', zodiac: '不詳', zodiacBasis: '日本平安末期公曆確切月日不詳',
      mbtiNoteZh: '《新古今和歌集》與《百人一首》編者，以嚴苛美學標準建構「妖艷」與「幽玄」詩論。'
    },
    kaneko_misuzu: {
      mbti: 'INFP', zodiac: '白羊座', zodiacBasis: '生於1903年4月11日',
      mbtiNoteZh: '「大家都不同，大家都很好」，以童真而純粹的共情凝視每一條魚、每一顆星星與微塵。'
    },
    rudyard_kipling: {
      mbti: 'ESTJ', zodiac: '摩羯座', zodiacBasis: '生於1865年12月30日',
      mbtiNoteZh: '重視紀律、擔當與堅忍品格，〈如果〉以斬釘截鐵的格言節奏塑造處世準則。'
    },
    salvatore_quasimodo: {
      mbti: 'INFJ', zodiac: '獅子座', zodiacBasis: '生於1901年8月20日',
      mbtiNoteZh: '從早年隱逸派的孤寂瞬間走向戰後人道見證，凝練而具深沉道德感。'
    },
    oscar_wilde: {
      mbti: 'ENFP', zodiac: '天秤座', zodiacBasis: '生於1854年10月16日',
      mbtiNoteZh: '唯美主義旗手，機鋒百出、華麗張揚，卻在《雷丁監獄之歌》中流露最真摯的悲憫。'
    },
    christopher_marlowe: {
      mbti: 'ENTP', zodiac: '雙魚座', zodiacBasis: '受洗於1564年2月26日',
      mbtiNoteZh: '伊麗莎白時代最狂放的「雄壯詩行」開創者，挑戰禁忌、迷戀無限野心與智性冒險。'
    },
    alexander_blok: {
      mbti: 'INFJ', zodiac: '射手座', zodiacBasis: '生於1880年11月28日',
      mbtiNoteZh: '俄國白銀時代象徵主義領袖，以神秘預言感與音樂性捕捉時代風暴前的劇變。'
    },
    leonard_cohen: {
      mbti: 'INFP', zodiac: '處女座', zodiacBasis: '生於1934年9月21日',
      mbtiNoteZh: '詩人、禪修者與低音吟遊歌手，以溫柔自省與宗教意象反覆雕琢裂縫中的微光。'
    },

    // ── Batch 02 ──
    luo_binwang: {
      mbti: 'ENTP', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '初唐四傑中最具豪俠辯才者，既七歲詠鵝又作〈討武曌檄〉鋒芒畢露、敢於直面強權。'
    },
    yan_shu: {
      mbti: 'ISFJ', zodiac: '不詳', zodiacBasis: '北宋生卒確切公曆月日不詳',
      mbtiNoteZh: '北宋太平宰相，從容溫雅、提攜後進，詞風閒雅含蓄而在繁華中微帶歲月悵惘。'
    },
    tang_yin: {
      mbti: 'ENFP', zodiac: '雙魚座', zodiacBasis: '生於1470年3月6日（明成化六年二月初四）',
      mbtiNoteZh: '江南第一風流才子，遭科場冤獄後寄情詩畫桃花庵，瀟灑狂放而不失赤子深情。'
    },
    tsangyang_gyatso: {
      mbti: 'INFP', zodiac: '雙魚座', zodiacBasis: '生於1683年3月1日',
      mbtiNoteZh: '身居布達拉宮卻心繫人間真愛，以極度真摯矛盾的抒情道出「世間安得兩全法」。'
    },
    richard_lam: {
      mbti: 'ENTP', zodiac: '不詳', zodiacBasis: '生於1949年，確切公開月日不詳',
      mbtiNoteZh: '香港「洋蔥頭」鬼才詞人，以天馬行空的奇想、幽默比喻與暗藏深情的反轉聞名樂壇。'
    },
    ki_no_tsurayuki: {
      mbti: 'ISTJ', zodiac: '不詳', zodiacBasis: '日本平安時代生卒確切月日不詳',
      mbtiNoteZh: '《古今和歌集》主編與〈假名序〉作者，奠定日本和歌正統美學與纖細秩序。'
    },
    nelly_sachs: {
      mbti: 'INFJ', zodiac: '射手座', zodiacBasis: '生於1891年12月10日',
      mbtiNoteZh: '以近乎神秘祈禱的凝練意象書寫大屠殺創傷與和解盼望，成為受難者的沉默見證。'
    },
    giosue_carducci: {
      mbti: 'ESTJ', zodiac: '獅子座', zodiacBasis: '生於1835年7月27日',
      mbtiNoteZh: '義大利統一時代「國家詩人」，氣魄剛健、崇尚古典共和精神，反對萎靡浪漫。'
    },
    boccaccio: {
      mbti: 'ENFP', zodiac: '不詳', zodiacBasis: '生於1313年6月或7月，確切日期不詳',
      mbtiNoteZh: '人文主義先驅，以《十日談》與敘事詩滿懷好奇與歡笑地描繪世俗人間百態。'
    },
    ben_jonson: {
      mbti: 'ESTJ', zodiac: '雙子座', zodiacBasis: '生於1572年6月11日',
      mbtiNoteZh: '文藝復興古典主義大儒，重視法度、諷刺鞭撻世風，亦為劇壇直率強悍的領袖。'
    },
    ralph_waldo_emerson: {
      mbti: 'INFJ', zodiac: '雙子座', zodiacBasis: '生於1803年5月25日',
      mbtiNoteZh: '美國超驗主義精神導師，倡導〈論自立〉與自然靈性直覺，深邃而具啟蒙力量。'
    },
    nicolas_guillen: {
      mbti: 'ENFJ', zodiac: '巨蟹座', zodiacBasis: '生於1902年7月10日',
      mbtiNoteZh: '古巴桂冠詩人，將非洲—加勒比頌樂（Son）節奏化為反殖民與族群團結的洪亮歌聲。'
    },

    // ── Batch 03 ──
    jia_dao: {
      mbti: 'INTP', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '「兩句三年得，一吟雙淚流」，為「推敲」二字忘我入神，乃苦吟派極致代表。'
    },
    meng_jiao: {
      mbti: 'ISFJ', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '性情耿介清苦，〈遊子吟〉以最樸素真切的母愛針線寫出千古共鳴。'
    },
    yan_jidao: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '北宋生卒確切公曆月日不詳',
      mbtiNoteZh: '不慕權貴、痴守舊夢，「當時明月在，曾照彩雲歸」盡見孤高而纏綿的詩人赤誠。'
    },
    qiu_jin: {
      mbti: 'ENTJ', zodiac: '天蠍座', zodiacBasis: '生於1875年11月8日',
      mbtiNoteZh: '「鑑湖女俠」，衝破封建束縛、投身革命，詩句如劍氣霜雪般剛烈果決。'
    },
    wyman_wong: {
      mbti: 'ENFP', zodiac: '雙子座', zodiacBasis: '生於1969年5月21日',
      mbtiNoteZh: '香港時尚與詞壇鬼才，題材前衛多變，擅長以犀利都會觸覺與戲劇感翻新廣東歌美學。'
    },
    ariwara_no_narihira: {
      mbti: 'ESFP', zodiac: '不詳', zodiacBasis: '日本平安時代生卒確切月日不詳',
      mbtiNoteZh: '《伊勢物語》原型「美男歌人」，情感熱烈率性，以「月やあらぬ」等戀歌傳頌千古。'
    },
    saint_john_perse: {
      mbti: 'INTJ', zodiac: '雙子座', zodiacBasis: '生於1887年5月31日',
      mbtiNoteZh: '身兼法國外交官與史詩詩人，以莊嚴宏偉的長句建築起跨越海洋與帝國的秩序頌歌。'
    },
    harry_martinson: {
      mbti: 'INFP', zodiac: '金牛座', zodiacBasis: '生於1904年5月6日',
      mbtiNoteZh: '自幼孤苦流浪海員出身，卻以細膩自然觀察與太空史詩《阿尼亞拉號》憂思人類命運。'
    },
    andre_breton: {
      mbti: 'ENTJ', zodiac: '雙魚座', zodiacBasis: '生於1896年2月19日',
      mbtiNoteZh: '超現實主義「教皇」，起草宣言、統籌運動，兼具先鋒直覺與強烈領袖意志。'
    },
    gerard_manley_hopkins: {
      mbti: 'INFJ', zodiac: '獅子座', zodiacBasis: '生於1844年7月28日',
      mbtiNoteZh: '耶穌會神父與詩律革新者，獨創「跳躍韻律」與「內在形式（Inscape）」，靈性深邃熾熱。'
    },
    hilda_doolittle: {
      mbti: 'INFP', zodiac: '處女座', zodiacBasis: '生於1886年9月10日',
      mbtiNoteZh: '意象派代表與希臘神話重寫者，以晶瑩銳利的意象探掘女性意識與神秘神話。'
    },
    manuel_bandeira: {
      mbti: 'ISFP', zodiac: '白羊座', zodiacBasis: '生於1886年4月19日',
      mbtiNoteZh: '長期與肺結核共處，反而鍛造出最溫柔澄明、珍視日常微光的巴西現代抒情詩。'
    },

    // ── Batch 04 ──
    zhang_ji_tang: {
      mbti: 'ISFP', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '〈楓橋夜泊〉以月落烏啼、漁火鐘聲六重感官凝住千古羈旅秋夜。'
    },
    zhang_jiuling: {
      mbti: 'INFJ', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '開元名相與嶺南詩宗，風骨高潔，「海上生明月，天涯共此時」格局澄明遠大。'
    },
    wu_wenying: {
      mbti: 'ISFP', zodiac: '不詳', zodiacBasis: '南宋生卒確切公曆月日不詳',
      mbtiNoteZh: '號夢窗，以「七寶樓台」般的密麗意象與感官織錦編織如夢似幻的記憶迷宮。'
    },
    zheng_banqiao: {
      mbti: 'ENTP', zodiac: '天蠍座', zodiacBasis: '生於1693年11月22日',
      mbtiNoteZh: '揚州八怪之首，主張「難得糊塗」卻最清醒剛直，詩書畫三絕盡見「咬定青山不放鬆」風骨。'
    },
    bing_xin: {
      mbti: 'ISFJ', zodiac: '天秤座', zodiacBasis: '生於1900年10月5日',
      mbtiNoteZh: '以「母愛、童真、自然」三大主題寫成《繁星》《春水》，溫潤柔和而始終關愛眾生。'
    },
    han_yong_un: {
      mbti: 'INFJ', zodiac: '處女座', zodiacBasis: '生於1879年8月29日',
      mbtiNoteZh: '既是獨立運動領袖又是禪僧詩人，在《沉默的愛人》中將民族信念化作深沉玄思。'
    },
    jaroslav_seifert: {
      mbti: 'ENFP', zodiac: '天秤座', zodiacBasis: '生於1901年9月23日',
      mbtiNoteZh: '捷克諾貝爾桂冠詩人，以明朗感性與溫柔反諷歌頌布拉格、愛情與不屈的自由。'
    },
    elizabeth_barrett_browning: {
      mbti: 'INFP', zodiac: '雙魚座', zodiacBasis: '生於1806年3月6日',
      mbtiNoteZh: '《葡萄牙人十四行詩》以熾熱真摯的愛情與社會良知突破維多利亞時代禁錮。'
    },
    gerard_de_nerval: {
      mbti: 'INFP', zodiac: '雙子座', zodiacBasis: '生於1808年5月22日',
      mbtiNoteZh: '漫遊於夢境、神話與「憂鬱的黑太陽」之間，乃法國象徵與超現實主義的先知。'
    },
    miguel_hernandez: {
      mbti: 'ESFP', zodiac: '天蠍座', zodiacBasis: '生於1910年10月30日',
      mbtiNoteZh: '牧羊人出身的西班牙熱情詩人，以泥土、雷電與洋蔥搖籃曲唱出生命不屈之火。'
    },
    hart_crane: {
      mbti: 'ENFP', zodiac: '巨蟹座', zodiacBasis: '生於1899年7月21日',
      mbtiNoteZh: '以眩目狂飆的隱喻築起現代史詩《橋》，燃燒般追尋美國精神的神秘統合。'
    },
    cecilia_meireles: {
      mbti: 'INFJ', zodiac: '天蠍座', zodiacBasis: '生於1901年11月7日',
      mbtiNoteZh: '巴西最具空靈音樂性的現代詩人，在無常與孤寂中以清澄哲思照見萬物瞬息之美。'
    },

    // ── Batch 05 ──
    bao_zhao: {
      mbti: 'ENTP', zodiac: '不詳', zodiacBasis: '南朝劉宋生卒確切月日不詳',
      mbtiNoteZh: '寒門俊才、七言樂府先驅，〈擬行路難〉豪邁悲憤、打破六朝靡麗詩風。'
    },
    wei_yingwu: {
      mbti: 'ISFJ', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '由少年任俠轉為清廉簡淡的山水田園大家，「野渡無人舟自橫」閑靜自適。'
    },
    wang_shifu: {
      mbti: 'ENFP', zodiac: '不詳', zodiacBasis: '元代生卒確切公曆月日不詳',
      mbtiNoteZh: '《西廂記》作者，以「願天下有情的都成了眷屬」綻放元雜劇最浪漫華麗的抒情。'
    },
    wang_guowei: {
      mbti: 'INTJ', zodiac: '射手座', zodiacBasis: '生於1877年12月3日',
      mbtiNoteZh: '國學大師與《人間詞話》作者，提出「境界說」與治學三境，思辨深邃而性情孤介。'
    },
    cheng_kwok_kong: {
      mbti: 'ISFJ', zodiac: '雙魚座', zodiacBasis: '生於1941年3月18日',
      mbtiNoteZh: '香港「兒歌之父」與勵志詞宗，以〈漫步人生路〉〈漣漪〉溫暖陪伴幾代香港人成長。'
    },
    takamura_kotaro: {
      mbti: 'ISFP', zodiac: '雙魚座', zodiacBasis: '生於1883年3月13日',
      mbtiNoteZh: '雕塑家兼詩人，以《智惠子抄》刻畫剛直赤誠的藝術靈魂與刻骨銘心的愛情。'
    },
    imru_al_qais: {
      mbti: 'ESTP', zodiac: '不詳', zodiacBasis: '前伊斯蘭阿拉伯時代生卒月日不詳',
      mbtiNoteZh: '阿拉伯《懸詩》之首，流亡王子出身，以豪邁奔放的沙漠馳騁與感官意象奠定阿拉伯詩歌典範。'
    },
    george_herbert: {
      mbti: 'ISFJ', zodiac: '白羊座', zodiacBasis: '生於1593年4月3日',
      mbtiNoteZh: '英國聖公會牧師與玄學派詩人，以精巧圖形詩與謙卑溫柔的靈修對話見稱。'
    },
    louis_aragon: {
      mbti: 'ENFJ', zodiac: '天秤座', zodiacBasis: '生於1897年10月3日',
      mbtiNoteZh: '由達達與超現實先鋒轉為法國抵抗運動歌者，兼具政治號召力與熾熱愛情抒情。'
    },
    yannis_ritsos: {
      mbti: 'INFJ', zodiac: '金牛座', zodiacBasis: '生於1909年5月1日',
      mbtiNoteZh: '屢遭流放監禁仍創作不輟的希臘詩人，以日常物件與神話獨白承載深厚歷史苦難。'
    },
    edna_st_vincent_millay: {
      mbti: 'ENFP', zodiac: '雙魚座', zodiacBasis: '生於1892年2月22日',
      mbtiNoteZh: '「兩頭燃燒的蠟燭」，以叛逆自由的波希米亞精神賦予傳統十四行詩熾熱現代生命。'
    },
    a_d_hope: {
      mbti: 'INTJ', zodiac: '巨蟹座', zodiacBasis: '生於1907年7月21日',
      mbtiNoteZh: '澳洲古典格律與諷刺詩大師，以嚴密音律與冷峻智性審視現代文明與神話原型。'
    },

    // ── Batch 06 ──
    xue_tao: {
      mbti: 'ENFJ', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '蜀中才女「女校書」，自製薛濤箋、周旋名士間，兼具社交風雅與〈春望詞〉的深情傲骨。'
    },
    liu_changqing: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '人稱「五言長城」，仕途屢貶而寫出〈逢雪宿芙蓉山主人〉等清寒孤絕的山水行旅詩。'
    },
    lin_bu: {
      mbti: 'INTP', zodiac: '不詳', zodiacBasis: '北宋生卒確切公曆月日不詳',
      mbtiNoteZh: '隱居西湖孤山二十年「梅妻鶴子」，超然物外，「疏影橫斜水清淺」成詠梅千古絕唱。'
    },
    yuan_mei: {
      mbti: 'ENFP', zodiac: '白羊座', zodiacBasis: '生於1716年3月25日',
      mbtiNoteZh: '清代「性靈說」盟主，築隨園、品美食、收女弟子，反對僵化格律而力主真性情。'
    },
    lo_ta_yu: {
      mbti: 'INTJ', zodiac: '巨蟹座', zodiacBasis: '生於1954年7月20日',
      mbtiNoteZh: '華語流行樂教父，以黑衣墨鏡與深沉關心時局的筆觸寫出〈鹿港小鎮〉〈東方之珠〉〈光陰的故事〉等時代經典。'
    },
    otomo_no_yakamochi: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '日本奈良時代生卒確切月日不詳',
      mbtiNoteZh: '《萬葉集》核心編纂者與最後一位大歌人，在春野雲雀與落日微風中注入纖細憂愁。'
    },
    ko_un: {
      mbti: 'ENFJ', zodiac: '獅子座', zodiacBasis: '生於1933年8月1日',
      mbtiNoteZh: '歷經僧侶生涯與民主抗爭，以宏大群像詩集《萬人譜》擁抱每一個平凡生命的尊嚴。'
    },
    john_dryden: {
      mbti: 'ESTJ', zodiac: '獅子座', zodiacBasis: '生於1631年8月9日',
      mbtiNoteZh: '英國首位正式桂冠詩人，以雄辯對偶句與嚴密文論主導復辟時期文壇秩序。'
    },
    matthew_arnold: {
      mbti: 'INFJ', zodiac: '摩羯座', zodiacBasis: '生於1822年12月24日',
      mbtiNoteZh: '維多利亞時代文化批評家與詩人，〈多佛海灘〉深沉凝視信仰退潮後的精神焦慮。'
    },
    gabriele_dannunzio: {
      mbti: 'ESFP', zodiac: '雙魚座', zodiacBasis: '生於1863年3月12日',
      mbtiNoteZh: '義大利頹廢唯美派代表，極度崇尚感官華麗、戲劇姿態與張揚的英雄主義。'
    },
    john_berryman: {
      mbti: 'INFP', zodiac: '天蠍座', zodiacBasis: '生於1914年10月25日',
      mbtiNoteZh: '美國自白派大師，藉《夢歌》中分裂而脆弱的「亨利」面具直視痛苦與自嘲。'
    },
    w_s_merwin: {
      mbti: 'INFJ', zodiac: '天秤座', zodiacBasis: '生於1927年9月30日',
      mbtiNoteZh: '棄用標點、在夏威夷親手復育整座棕櫚雨林，以靜謐深遠的語調為消逝自然立碑。'
    },

    // ── Batch 07 ──
    zuo_si: {
      mbti: 'INTJ', zodiac: '不詳', zodiacBasis: '西晉生卒確切公曆月日不詳',
      mbtiNoteZh: '十年磨成《三都賦》令「洛陽紙貴」，〈詠史〉直斥門閥制度，寒門傲骨凜然。'
    },
    lu_zhaolin: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '初唐四傑之一，〈長安古意〉華麗悲涼，晚年久病仍以高潔孤懷寫就絕命奇篇。'
    },
    he_zhu: {
      mbti: 'ESTP', zodiac: '不詳', zodiacBasis: '北宋生卒確切公曆月日不詳',
      mbtiNoteZh: '人稱「賀梅子」，身材魁梧、性情俠烈，既能寫豪放壯詞又能道出「一川煙草，滿城風絮」。'
    },
    yu_qian: {
      mbti: 'ISTJ', zodiac: '金牛座', zodiacBasis: '生於1398年5月13日',
      mbtiNoteZh: '北京保衛戰擎天柱石，〈石灰吟〉「粉骨碎身渾不怕，要留清白在人間」盡顯剛正操守。'
    },
    zhu_ziqing: {
      mbti: 'ISFJ', zodiac: '天蠍座', zodiacBasis: '生於1898年11月22日',
      mbtiNoteZh: '新文學散文與新詩名家，〈背影〉〈荷塘月色〉溫厚含蓄，晚年更以清高氣節著稱。'
    },
    jonathan_lee: {
      mbti: 'ISFP', zodiac: '巨蟹座', zodiacBasis: '生於1958年7月19日',
      mbtiNoteZh: '「凡人歌」與「山丘」寫盡紅塵俗世的滄桑體悟，善以極度真實的日常口語剖白人心。'
    },
    shen_haobo: {
      mbti: 'ENTP', zodiac: '不詳', zodiacBasis: '生於1976年3月',
      mbtiNoteZh: '「下半身」詩歌代表人物，以生猛直白、顛覆溫雅修辭的現代語言直刺現實痛點。'
    },
    yamanoue_no_okura: {
      mbti: 'ISFJ', zodiac: '不詳', zodiacBasis: '日本奈良時代生卒確切月日不詳',
      mbtiNoteZh: '《萬葉集》中最具民生關懷的歌人，〈貧窮問答歌〉與思子歌展現深厚人間溫情。'
    },
    thomas_gray: {
      mbti: 'INTP', zodiac: '摩羯座', zodiacBasis: '生於1716年12月26日',
      mbtiNoteZh: '劍橋隱士學者，一生產量極少卻精雕細琢，〈墓園挽歌〉沉鬱典雅、影響後世深遠。'
    },
    a_e_housman: {
      mbti: 'INTJ', zodiac: '白羊座', zodiacBasis: '生於1859年3月26日',
      mbtiNoteZh: '古典學權威與克制抒情詩人，《什羅普郡少年》以極簡格律壓抑深沉悲涼與無常感。'
    },
    francis_ponge: {
      mbti: 'INTP', zodiac: '白羊座', zodiacBasis: '生於1899年3月27日',
      mbtiNoteZh: '主張「站在事物一邊」，以冷靜精密的現象學凝視拆解麵包、牡蠣與肥皂的物質詩學。'
    },
    theodore_roethke: {
      mbti: 'ENFP', zodiac: '雙子座', zodiacBasis: '生於1908年5月25日',
      mbtiNoteZh: '在家族溫室泥土中汲取原始生命脈動，詩風奔放熱烈、充滿自然律動與心理爆發力。'
    },
    charles_simic: {
      mbti: 'INTP', zodiac: '金牛座', zodiacBasis: '生於1938年5月9日',
      mbtiNoteZh: '塞爾維亞裔美國桂冠詩人，以冷面黑色幽默與極簡超現實寓言照見歷史荒誕。'
    },

    // ── Batch 08 ──
    ban_jieyu: {
      mbti: 'ISFJ', zodiac: '不詳', zodiacBasis: '西漢生卒確切公曆月日不詳',
      mbtiNoteZh: '漢代才女，以〈怨歌行〉團扇秋風自喻，在失寵與宮廷風波中始終保持溫婉端莊與自持。'
    },
    yang_jiong: {
      mbti: 'ESTJ', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '初唐四傑之一，「寧為百夫長，勝作一書生」，詩風剛健峻拔、雄心壯志溢於言表。'
    },
    fan_chengda: {
      mbti: 'ISFJ', zodiac: '巨蟹座', zodiacBasis: '生於1126年6月26日',
      mbtiNoteZh: '南宋中興四大詩人之一，〈四時田園雜興〉六十首細緻溫暖地記錄四季農事與鄉土人情。'
    },
    yang_shen: {
      mbti: 'INTJ', zodiac: '射手座', zodiacBasis: '生於1488年12月8日',
      mbtiNoteZh: '明代第一才子，謫戍雲南三十餘年而著述等身，〈臨江仙〉「滾滾長江東逝水」蒼茫豁達。'
    },
    he_qifang: {
      mbti: 'INFP', zodiac: '水瓶座', zodiacBasis: '生於1912年2月5日',
      mbtiNoteZh: '早期以《預言》《畫夢錄》展現極致唯美憂鬱的夢幻抒情，後來轉向時代洪流。'
    },
    poon_yuen_leung: {
      mbti: 'INFJ', zodiac: '雙子座', zodiacBasis: '生於1958年6月8日',
      mbtiNoteZh: '香港「浪子詞人」，筆觸深沉細膩而富電影畫面感，善於在愛情與城市變遷中寫出滄桑。'
    },
    seo_jeong_ju: {
      mbti: 'ENFP', zodiac: '金牛座', zodiacBasis: '生於1915年5月18日',
      mbtiNoteZh: '韓國現代詩代表之一，由早期熾熱生命衝動轉向〈菊花旁〉的圓融古典抒情。'
    },
    philip_sidney: {
      mbti: 'ENFJ', zodiac: '射手座', zodiacBasis: '生於1554年11月30日',
      mbtiNoteZh: '文藝復興理想騎士與詩論家，《為詩辯護》與十四行詩集皆展現高貴風範與人文熱情。'
    },
    siegfried_sassoon: {
      mbti: 'ISFJ', zodiac: '處女座', zodiacBasis: '生於1886年9月8日',
      mbtiNoteZh: '一戰授勳軍官卻毅然發表反戰聲明，以直白痛切的諷刺與忠誠袍澤情誼震撼英國。'
    },
    stefan_george: {
      mbti: 'INTJ', zodiac: '巨蟹座', zodiacBasis: '生於1868年7月12日',
      mbtiNoteZh: '德國象徵主義精神領袖，築起「格奧爾格圈」嚴格奉行「為藝術而藝術」的孤高美學。'
    },
    robinson_jeffers: {
      mbti: 'INTJ', zodiac: '摩羯座', zodiacBasis: '生於1887年1月10日',
      mbtiNoteZh: '在加州大蘇爾懸崖獨築石塔，提出「非人本主義（Inhumanism）」，冷峻歌頌鷹隼與滄海。'
    },
    robert_hayden: {
      mbti: 'INFJ', zodiac: '獅子座', zodiacBasis: '生於1913年8月4日',
      mbtiNoteZh: '首位非裔美國桂冠詩人，在〈那些冬天的星期日〉與歷史史詩中結合精雕形式與深沉悲憫。'
    },

    // ── Batch 09 ──
    jiang_yan: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '南朝生卒確切公曆月日不詳',
      mbtiNoteZh: '〈別賦〉〈恨賦〉寫盡人間離愁與百感交集，「黯然銷魂者，唯別而已矣」極盡抒情之美。'
    },
    pi_rixiu: {
      mbti: 'ENTJ', zodiac: '不詳', zodiacBasis: '唐代生卒確切公曆月日不詳',
      mbtiNoteZh: '晚唐現實諷諭名家，與陸龜蒙並稱「皮陸」，〈橡媼嘆〉直斥苛政、敢於投身時代劇變。'
    },
    bai_pu: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '元代生卒確切公曆月日不詳',
      mbtiNoteZh: '元曲四大家之一，幼經國變而終身不仕，以《梧桐雨》與〈天淨沙・秋〉寄託清麗孤懷。'
    },
    huang_jingren: {
      mbti: 'INFP', zodiac: '雙魚座', zodiacBasis: '生於1749年2月20日',
      mbtiNoteZh: '清代「百無一用是書生」的孤傲奇才，短命坎坷而詩句奇崛深情、悲慨動人。'
    },
    qin_zihao: {
      mbti: 'ENFJ', zodiac: '摩羯座', zodiacBasis: '生於1912年1月12日',
      mbtiNoteZh: '台灣藍星詩社核心推手，倡導抒情現代性與海洋意象，熱心提攜後進並推動詩壇論戰。'
    },
    ma_lang: {
      mbti: 'ENFP', zodiac: '不詳', zodiacBasis: '生於1933年，確切公開月日不詳',
      mbtiNoteZh: '五十年代香港《文藝新潮》主編，引介世界現代主義浪潮，詩風華麗冷峻而富都會意識。'
    },
    abu_al_atahiya: {
      mbti: 'INFJ', zodiac: '不詳', zodiacBasis: '阿拔斯王朝生卒確切月日不詳',
      mbtiNoteZh: '巴格達禁慾哲理詩宗師，由宮廷情詩轉向直白警世的無常冥想，勸世深沉。'
    },
    joachim_du_bellay: {
      mbti: 'INFP', zodiac: '不詳', zodiacBasis: '生於約1522年，確切月日不詳',
      mbtiNoteZh: '法國七星詩社旗手，起草法語辯護宣言，旅居羅馬期間以《悔恨集》低吟最動人的思鄉曲。'
    },
    giovanni_pascoli: {
      mbti: 'ISFJ', zodiac: '摩羯座', zodiacBasis: '生於1855年12月31日',
      mbtiNoteZh: '提出「內在孩童（Il fanciullino）」詩學，因家族悲劇而一生守護家園「鳥巢」與細微自然聲響。'
    },
    rafael_alberti: {
      mbti: 'ENFP', zodiac: '射手座', zodiacBasis: '生於1902年12月16日',
      mbtiNoteZh: '西班牙二七年一代「陸上的水手」，兼通繪畫與詩歌，洋溢地中海蔚藍想像與流亡熱血。'
    },
    mark_strand: {
      mbti: 'INTP', zodiac: '白羊座', zodiacBasis: '生於1934年4月11日',
      mbtiNoteZh: '美國桂冠詩人，以極簡澄澈的語調探索「缺席、黑暗與自我邊界」，冷靜而帶超現實幽默。'
    },
    rong_zi: {
      mbti: 'INFP', zodiac: '金牛座', zodiacBasis: '生於1922年5月4日',
      mbtiNoteZh: '台灣「永遠的青鳥」，首位出版現代詩集的女性詩人，以溫潤清麗意象書寫女性心靈宇宙。'
    },

    // ── Batch 10 FINALE ──
    shen_yue: {
      mbti: 'INTJ', zodiac: '不詳', zodiacBasis: '南朝生卒確切公曆月日不詳',
      mbtiNoteZh: '系統歸納「四聲八病」聲律法則、開創永明體，以精密音韻架構重塑漢語詩歌秩序。'
    },
    luo_yin: {
      mbti: 'INTP', zodiac: '不詳', zodiacBasis: '晚唐生卒確切公曆月日不詳',
      mbtiNoteZh: '十舉不第而冷眼看穿世態炎涼，以〈蜂〉與《讒書》的犀利反諷成為晚唐最具批判鋒芒的詩人。'
    },
    zhang_yanghao: {
      mbti: 'ISFJ', zodiac: '不詳', zodiacBasis: '元代生卒確切公曆月日不詳',
      mbtiNoteZh: '散盡家財赴關中賑災以身殉職，〈山坡羊・潼關懷古〉「興，百姓苦；亡，百姓苦」盡見仁厚擔當。'
    },
    kun_nan: {
      mbti: 'ENTP', zodiac: '不詳', zodiacBasis: '生於1935年，確切公開月日不詳',
      mbtiNoteZh: '香港現代主義前衛先鋒，創辦《詩朵》《新思潮》《好望角》，不斷以實驗句法破界創新。'
    }
  };

  Object.keys(EXT).forEach(id => {
    if (!window.POET_PERSONALITY[id]) {
      window.POET_PERSONALITY[id] = Object.assign({ relationZh: '' }, EXT[id]);
    }
  });
})();
