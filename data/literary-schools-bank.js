/* ============================================================================
   THE KING OF POETS — LITERARY SCHOOLS ENCYCLOPEDIA & INFLUENCE ATLAS
   收錄 84 個古今中外核心文學與詩歌流派（涵蓋地區、座標、時代、歷史背景、代表技法、
   跨流派「繼承／反叛／融合」互動關係網，免改 data.js 與 engine.js）
   ============================================================================ */
(function () {
  'use strict';

  const SCHOOLS = [
    // ════════════════════════════════════════════════════════════════════════
    // 一、中國古典詩詞曲流派（28 個）
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'shijing_realism',
      zh: '詩經・風雅頌現實傳統',
      en: 'Book of Songs (Shijing) Realism',
      region: 'china_classic',
      era: 'ancient',
      yearStart: -1100, yearEnd: -600,
      eraLabel: '西周至春秋（約前 11–前 6 世紀）',
      lat: 34.26, lon: 108.95, placeZh: '黃河流域（鎬京・洛邑）',
      coreThesisZh: '中國詩歌現實主義總源頭，分〈風〉〈雅〉〈頌〉三體，以四言為主、重章疊句，強調「詩言志」與「興觀群怨」的社會教化與真摯抒情。',
      techniquesZh: '賦、比、興三法並用；四言雙拍、重章疊詠。',
      historyContextZh: '周代禮樂制度與采詩官制度下，民間歌謠與朝廷祭祀樂歌共同沉澱而成。',
      sampleLineZh: '「關關雎鳩，在河之洲。」／「昔我往矣，楊柳依依。」',
      keywords: ['詩經', '先秦', '尹吉甫', '風雅'],
      relations: [
        { target: 'han_yuefu', type: 'inherit', noteZh: '漢代樂府民歌直接承繼《詩經》「采風」傳統，將四言推展為更靈活的五言敘事歌謠。' },
        { target: 'dufu_shishi', type: 'inherit', noteZh: '杜甫「詩史」精神與「飢者歌其食，勞者歌其事」遙接《詩經》小雅的社會關懷。' },
        { target: 'yuanbai_xinyuefu', type: 'inherit', noteZh: '白居易提倡「文章合為時而著」，明確以《詩經》美刺傳統作為中唐新樂府的理論根基。' }
      ]
    },
    {
      id: 'chuci_romanticism',
      zh: '楚辭・香草美人浪漫傳統',
      en: 'Songs of Chu (Chuci) Romanticism',
      region: 'china_classic',
      era: 'ancient',
      yearStart: -340, yearEnd: -220,
      eraLabel: '戰國晚期（前 4–前 3 世紀）',
      lat: 30.35, lon: 112.19, placeZh: '長江中游楚地（郢都・湘江）',
      coreThesisZh: '中國詩歌浪漫主義源頭，以屈原〈離騷〉〈九歌〉為高峰，融合南方巫風神話、香草美人政治寄託與瑰麗奇崛的個人抒情。',
      techniquesZh: '長短參差句式、語氣詞「兮」字韻律、香草美人象徵體系。',
      historyContextZh: '戰國兼併劇烈、楚國由盛轉衰，屈原放逐湘沅而發憤抒情。',
      sampleLineZh: '「路漫漫其修遠兮，吾將上下而求索。」',
      keywords: ['屈原', '宋玉', '楚辭', '離騷'],
      relations: [
        { target: 'han_yuefu', type: 'fusion', noteZh: '楚辭奇麗舖陳的語言演化為漢代大賦，同時滋養漢代楚聲歌謠。' },
        { target: 'libai_romantic', type: 'inherit', noteZh: '李白自比「屈平詞賦懸日月」，將楚辭神遊天地、瑰麗奔放的浪漫氣魄推向盛唐巔峰。' },
        { target: 'late_tang_aesthetic', type: 'inherit', noteZh: '李商隱與李賀的幽微象徵與神話意象，深深植根於〈九歌〉與〈離騷〉。' }
      ]
    },
    {
      id: 'han_yuefu',
      zh: '漢樂府與古詩十九首',
      en: 'Han Yuefu Ballads & Nineteen Old Poems',
      region: 'china_classic',
      era: 'ancient',
      yearStart: -120, yearEnd: 200,
      eraLabel: '兩漢（前 2–2 世紀）',
      lat: 34.34, lon: 108.94, placeZh: '長安・洛陽',
      coreThesisZh: '漢武帝設立樂府采集民間歌謠，〈陌上桑〉〈孔雀東南飛〉開創中國敘事長詩典範；《古詩十九首》則將五言抒情詩推向渾然天成的「五言之冠冕」。',
      techniquesZh: '五言詩定型、白描敘事、感嘆生命短暫與離別思鄉。',
      historyContextZh: '漢帝國大一統後的市井繁榮與東漢末年遊宦動盪催生深沉人生慨嘆。',
      sampleLineZh: '「行行重行行，與君生別離。」／「少壯不努力，老大徒傷悲。」',
      keywords: ['漢樂府', '古詩十九首', '班婕妤', '蔡文姬', '卓文君', '張衡'],
      relations: [
        { target: 'jianan_fenggu', type: 'inherit', noteZh: '建安詩人（曹操、曹植、王粲）直接借用漢樂府舊題寫時事，開創「建安風骨」。' },
        { target: 'yuanbai_xinyuefu', type: 'inherit', noteZh: '中唐白居易、元稹發起「新樂府運動」，即是以漢樂府「感於哀樂，緣事而發」為旗幟。' }
      ]
    },
    {
      id: 'jianan_fenggu',
      zh: '建安風骨',
      en: 'Jian’an Bone & Spirit (Fenggu)',
      region: 'china_classic',
      era: 'ancient',
      yearStart: 196, yearEnd: 220,
      eraLabel: '東漢末建安時期（196–220）',
      lat: 36.25, lon: 114.48, placeZh: '鄴城（河北臨漳）',
      coreThesisZh: '以「三曹」（曹操、曹丕、曹植）與「建安七子」為核心，在戰亂頻仍的時代裡以慷慨悲涼、剛健爽朗的筆力書寫功業理想與民生疾苦，標誌文人五言詩的全面自覺。',
      techniquesZh: '借樂府舊題寫時代新事、慷慨任氣、語辭雄渾蒼涼。',
      historyContextZh: '漢末群雄割據、官渡與赤壁之戰前後，鄴下文人集團匯聚。',
      sampleLineZh: '「對酒當歌，人生幾何！」／「白骨露於野，千里無雞鳴。」',
      keywords: ['曹操', '曹植', '曹丕', '建安', '王粲', '蔡文姬'],
      relations: [
        { target: 'zhengshi_xuanyan', type: 'rebel', noteZh: '司馬氏專權後，高壓政治令建安的慷慨功業轉為正始（阮籍、嵇康）的隱晦憂憤與玄學逃避。' },
        { target: 'shanshui_xie', type: 'inherit', noteZh: '南朝鮑照承襲建安悲慨豪氣，突破齊梁柔靡風氣。' },
        { target: 'high_tang_frontier', type: 'inherit', noteZh: '陳子昂與盛唐邊塞詩人高舉「漢魏風骨」大旗，一舉掃蕩六朝浮豔詩風。' }
      ]
    },
    {
      id: 'zhengshi_xuanyan',
      zh: '正始詩風與玄言詩',
      en: 'Zhengshi & Metaphysical Xuanyan Verse',
      region: 'china_classic',
      era: 'ancient',
      yearStart: 240, yearEnd: 400,
      eraLabel: '魏晉之際（3–4 世紀）',
      lat: 34.62, lon: 112.45, placeZh: '洛陽・竹林',
      coreThesisZh: '以竹林七賢（阮籍、嵇康）為代表，在名教危機與政治殺戮下轉向老莊玄學，以曲折比興、幽深隱喻抒發對禮法虛偽的反抗與生命焦慮。',
      techniquesZh: '〈詠懷〉組詩、隱晦象徵、玄理入詩。',
      historyContextZh: '曹魏與司馬氏權力更迭、魏晉玄學清談盛行。',
      sampleLineZh: '「夜中不能寐，起坐彈鳴琴。」（阮籍）',
      keywords: ['阮籍', '嵇康', '竹林七賢', '左思', '正始'],
      relations: [
        { target: 'tianyuan_tao', type: 'fusion', noteZh: '陶淵明化去玄言詩的枯燥說理，將老莊自然哲學融入田園日常，化為沖淡真淳的田園詩。' },
        { target: 'shanshui_xie', type: 'rebel', noteZh: '謝靈運以鮮活的山水景物描摹取代抽象玄談，終結「淡乎寡味」的玄言詩時代。' }
      ]
    },
    {
      id: 'tianyuan_tao',
      zh: '田園詩派（陶淵明）',
      en: 'Fields & Gardens Pastoral Poetry',
      region: 'china_classic',
      era: 'ancient',
      yearStart: 380, yearEnd: 427,
      eraLabel: '東晉末至劉宋（4–5 世紀）',
      lat: 29.71, lon: 115.99, placeZh: '潯陽柴桑（江西九江）',
      coreThesisZh: '陶淵明以「不為五斗米折腰」掛印歸田，開創中國田園詩派，於平淡自然、質樸真淳的農耕日常中寄託高潔人格與「桃花源」烏托邦理想。',
      techniquesZh: '白描平淡、物我兩忘、寓哲理於日常景物。',
      historyContextZh: '東晉門閥政治腐敗與戰亂交替，士人尋求精神獨立與田園棲居。',
      sampleLineZh: '「採菊東籬下，悠然見南山。」',
      keywords: ['陶淵明', '田園', '桃花源'],
      relations: [
        { target: 'high_tang_pastoral', type: 'inherit', noteZh: '盛中唐王維、孟浩然、韋應物尊陶為宗，將田園詩與山水禪意完美融合。' },
        { target: 'song_haofang', type: 'inherit', noteZh: '蘇軾貶謫惠州、儋州時「和陶詩」逾百首，從陶淵明身上獲得超然達觀的人生力量。' }
      ]
    },
    {
      id: 'shanshui_xie',
      zh: '山水詩派與元嘉三大家',
      en: 'Six Dynasties Landscape & Yuanjia Masters',
      region: 'china_classic',
      era: 'ancient',
      yearStart: 420, yearEnd: 470,
      eraLabel: '南朝劉宋元嘉時期（5 世紀）',
      lat: 28.00, lon: 120.70, placeZh: '永嘉（溫州）・會稽・廣陵',
      coreThesisZh: '謝靈運首創以自然山水為獨立審美對象的「山水詩」，開闢細緻寫景與對仗雕琢之路；同時代鮑照則以寒門孤憤革新七言樂府，合稱「元嘉三大家」。',
      techniquesZh: '精工對偶、細膩摹寫山水聲色、七言樂府自由換韻。',
      historyContextZh: '衣冠南渡後江南秀麗山水啟發士人審美轉向；門閥士族與寒門矛盾尖銳。',
      sampleLineZh: '「池塘生春草，園柳變鳴禽。」／「瀉水置平地，各自東西南北流。」',
      keywords: ['謝靈運', '鮑照', '謝朓', '元嘉', '山水詩'],
      relations: [
        { target: 'yongming_gongti', type: 'inherit', noteZh: '謝朓與沈約承繼山水寫景之巧，進一步探索聲律平仄，催生永明體。' },
        { target: 'libai_romantic', type: 'inherit', noteZh: '李白一生最服膺謝朓（「一生低首謝宣城」）與鮑照，吸收其清俊與豪放。' }
      ]
    },
    {
      id: 'yongming_gongti',
      zh: '永明體與齊梁宮體詩',
      en: 'Yongming Prosody & Palace-Style Verse',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 483, yearEnd: 618,
      eraLabel: '南朝齊梁陳（5–6 世紀）',
      lat: 32.06, lon: 118.79, placeZh: '建康（南京）',
      coreThesisZh: '沈約等人受佛經轉讀啟發提出「四聲八病」聲律說，為唐代近體格律詩奠定音韻基石；然齊梁宮廷題材偏向綺豔雕飾，引發初唐革新反彈。',
      techniquesZh: '四聲八病、嚴格平仄對偶、精緻詠物與宮廷寫情。',
      historyContextZh: '南朝佛學音韻傳入與宮廷貴族沙龍文化繁榮。',
      sampleLineZh: '「餘霞散成綺，澄江靜如練。」（謝朓）',
      keywords: ['沈約', '謝朓', '庾信', '永明', '宮體'],
      relations: [
        { target: 'early_tang_four', type: 'rebel', noteZh: '初唐四傑與陳子昂既吸收永明體的格律成果，又猛烈批判宮體詩的浮豔纖弱。' },
        { target: 'huajian_ci', type: 'inherit', noteZh: '晚唐五代花間詞的香豔婉麗詞風，遙接六朝宮體的精緻審美。' }
      ]
    },
    {
      id: 'early_tang_four',
      zh: '初唐四傑與陳子昂革風',
      en: 'Four Paragons of Early Tang',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 650, yearEnd: 712,
      eraLabel: '初唐（7 世紀中後期）',
      lat: 34.26, lon: 108.94, placeZh: '長安・洛陽',
      coreThesisZh: '王勃、楊炯、盧照鄰、駱賓王把詩歌從宮廷臺閣帶向江山塞漠與市井人生；陳子昂更以〈登幽州臺歌〉高倡「漢魏風骨」，正式開啟盛唐氣象。',
      techniquesZh: '五言律詩與七言歌行定型、豪壯闊大的時空意境。',
      historyContextZh: '貞觀至武周時期科舉寒士崛起，渴望突破貴族宮廷文學格局。',
      sampleLineZh: '「海內存知己，天涯若比鄰。」／「念天地之悠悠，獨愴然而涕下。」',
      keywords: ['王勃', '駱賓王', '陳子昂', '張若虛', '初唐'],
      relations: [
        { target: 'high_tang_frontier', type: 'inherit', noteZh: '初唐四傑開拓的從軍邊塞題材與壯闊格局，直接孕育盛唐邊塞詩派。' },
        { target: 'libai_romantic', type: 'inherit', noteZh: '陳子昂與張若虛〈春江花月夜〉的清朗宇宙意識，為李白與盛唐群星鋪平道路。' }
      ]
    },
    {
      id: 'high_tang_pastoral',
      zh: '盛中唐山水田園派（王孟韋柳）',
      en: 'High & Mid-Tang Landscape-Pastoral School',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 713, yearEnd: 819,
      eraLabel: '盛唐至中唐（8–9 世紀初）',
      lat: 34.15, lon: 109.32, placeZh: '輞川・襄陽・滁州・永州',
      coreThesisZh: '以王維、孟浩然、韋應物、柳宗元為核心，融合禪宗空寂意境與文人畫美學，追求「詩中有畫，畫中有詩」的澄明靜謐與清冷孤高。',
      techniquesZh: '以聲襯靜、禪意留白、五言絕句與律詩寫景如畫。',
      historyContextZh: '開元盛世隱逸風尚、南宗禪法興盛，以及中唐貶謫士人的精神自守。',
      sampleLineZh: '「空山新雨後，天氣晚來秋。」／「春潮帶雨晚來急，野渡無人舟自橫。」',
      keywords: ['王維', '孟浩然', '韋應物', '柳宗元', '山水田園'],
      relations: [
        { target: 'japan_basho_haikai', type: 'fusion', noteZh: '王維與寒山、柳宗元的禪意空寂美學跨越東海，深刻滋養日本松尾芭蕉的「寂（Sabi）」俳諧美學。' },
        { target: 'qing_shenyun', type: 'inherit', noteZh: '清初王士禎「神韻說」即奉王維、孟浩然、韋應物「不著一字，盡得風流」為最高準則。' },
        { target: 'imagism', type: 'fusion', noteZh: '二十世紀龐德與威爾遜等英美意象派詩人透過翻譯王維、孟浩然，將中國意象並置引入現代英語詩。' }
      ]
    },
    {
      id: 'high_tang_frontier',
      zh: '盛唐邊塞詩派',
      en: 'High Tang Frontier Poetry School',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 713, yearEnd: 765,
      eraLabel: '盛唐開元天寶（8 世紀中葉）',
      lat: 40.14, lon: 94.66, placeZh: '河西走廊・涼州・輪臺',
      coreThesisZh: '高適、岑參、王昌齡、王之渙、王翰親歷絲路軍旅，以大漠孤煙、黃沙雪山、琵琶胡笳寫出建功立業的豪情與征人思鄉的蒼涼。',
      techniquesZh: '雄渾七言絕句與歌行、西域奇景誇張比喻、蒼涼悲壯聲調。',
      historyContextZh: '唐帝國絲綢之路鼎盛與西域、河西頻繁戰事。',
      sampleLineZh: '「忽如一夜春風來，千樹萬樹梨花開。」／「黃沙百戰穿金甲，不破樓蘭終不還。」',
      keywords: ['高適', '岑參', '王昌齡', '王之渙', '王翰', '邊塞'],
      relations: [
        { target: 'song_haofang', type: 'inherit', noteZh: '南宋辛棄疾、陸游抗金愛國詞與豪放氣象，直接承接盛唐邊塞詩的鐵馬冰河精神。' }
      ]
    },
    {
      id: 'libai_romantic',
      zh: '盛唐浪漫仙風（李白）',
      en: 'High Tang Romanticism (Li Bai)',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 720, yearEnd: 762,
      eraLabel: '盛唐（8 世紀）',
      lat: 34.26, lon: 108.94, placeZh: '蜀地・長安・宣城',
      coreThesisZh: '李白以「詩仙」之姿融匯儒俠豪情、道家神仙與酒神狂放，打破格律拘束，以天馬行空的誇張想像與奔流不息的歌行韻律鑄就中國浪漫詩最高峰。',
      techniquesZh: '極致誇張想像、樂府歌行長短自由、清新飄逸七絕。',
      historyContextZh: '開元天寶盛世多元開放的文化氣度與安史之亂前的狂飆理想。',
      sampleLineZh: '「天生我材必有用，千金散盡還復來。」',
      keywords: ['李白', '詩仙', '賀知章'],
      relations: [
        { target: 'song_haofang', type: 'inherit', noteZh: '蘇軾「以詩為詞」的曠達仙氣與浪漫想像，深得李白神髓。' },
        { target: 'imagism', type: 'fusion', noteZh: '艾茲拉·龐德《華夏集》（Cathay）改譯李白〈長干行〉〈玉階怨〉，直接引爆歐美現代主義詩歌革命！' },
        { target: 'beat_generation', type: 'fusion', noteZh: '美國垮掉的一代（蓋瑞·施耐德、凱魯亞克）崇拜李白與寒山，將浪跡山水的東方酒仙精神融入反文化詩歌。' }
      ]
    },
    {
      id: 'dufu_shishi',
      zh: '盛唐沉鬱頓挫與「詩史」（杜甫）',
      en: 'High Tang Poetic History & Realism (Du Fu)',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 745, yearEnd: 770,
      eraLabel: '盛唐轉中唐（8 世紀中後期）',
      lat: 30.66, lon: 104.03, placeZh: '長安・成都浣花溪・夔州',
      coreThesisZh: '杜甫在安史之亂的國破家亡中，以「沉鬱頓挫」的嚴謹格律與悲天憫人的儒家胸懷，將個人流離與帝國興亡熔為一爐，開創「詩史」典範。',
      techniquesZh: '七言律詩藝術巔峰、煉字精深、以微末細節映照時代巨變。',
      historyContextZh: '755 年安史之亂引爆唐帝國由盛轉衰的歷史劇變。',
      sampleLineZh: '「朱門酒肉臭，路有凍死骨。」／「無邊落木蕭蕭下，不盡長江滾滾來。」',
      keywords: ['杜甫', '詩聖', '詩史'],
      relations: [
        { target: 'yuanbai_xinyuefu', type: 'inherit', noteZh: '白居易、元稹繼承杜甫〈三吏〉〈三別〉寫實諷諭精神，發起新樂府運動。' },
        { target: 'jiangxi_school', type: 'inherit', noteZh: '宋代黃庭堅與江西詩派尊杜甫為「一祖」，全面效法其拗律、煉字與「無一字無來處」的法度。' },
        { target: 'japan_basho_haikai', type: 'fusion', noteZh: '松尾芭蕉《奧之細道》多次引用杜甫「國破山河在」，將其蒼涼史感化為日本名句「夏草や兵どもが夢の跡」。' }
      ]
    },
    {
      id: 'dali_ten_talents',
      zh: '大曆十才子與中唐清冷詩風',
      en: 'Dali Era Poets & Mid-Tang Solitude',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 766, yearEnd: 790,
      eraLabel: '中唐大曆年間（766–779）',
      lat: 34.26, lon: 108.94, placeZh: '長安・江南',
      coreThesisZh: '安史亂後唐室中衰，劉長卿（「五言長城」）、錢起、盧綸、張繼等詩人以精工秀雅的五言律絕描寫客途霜月、古寺寒鐘與失意清愁。',
      techniquesZh: '五言律詩與絕句精鍊、冷清意象（寒霜、孤燈、殘鐘）。',
      historyContextZh: '安史之亂後的經濟凋敝與藩鎮割據，文人轉向內省清寂。',
      sampleLineZh: '「柴門聞犬吠，風雪夜歸人。」／「姑蘇城外寒山寺，夜半鐘聲到客船。」',
      keywords: ['劉長卿', '張繼', '大曆', '盧綸', '韋應物'],
      relations: [
        { target: 'hanmeng_qixian', type: 'rebel', noteZh: '韓愈、孟郊不滿大曆詩風過於平淡柔弱，遂以奇崛險怪的「以文為詩」發動強烈反叛。' },
        { target: 'late_tang_aesthetic', type: 'inherit', noteZh: '晚唐溫庭筠、賈島的苦吟精雕與幽微秋色，延續了大曆詩壇的清冷審美。' }
      ]
    },
    {
      id: 'hanmeng_qixian',
      zh: '韓孟奇險詩派與苦吟詩人',
      en: 'Han-Meng Bizarre & Hard-Crafting School',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 790, yearEnd: 840,
      eraLabel: '中唐（8 世紀末–9 世紀前半）',
      lat: 34.62, lon: 112.45, placeZh: '洛陽・長安',
      coreThesisZh: '以韓愈、孟郊、賈島、李賀為核心，反對平庸熟套，追求「險韻奇字」「以醜為美」「苦吟推敲」，開拓出雄怪幽詭的全新美學維度。',
      techniquesZh: '以文為詩、險韻怪句、苦吟推敲、鬼才奇異想像。',
      historyContextZh: '中唐古文運動勃興與科場落第寒士的憤鬱心境。',
      sampleLineZh: '「鳥宿池邊樹，僧敲月下門。」／「黑雲壓城城欲摧，甲光向日金鱗開。」',
      keywords: ['韓愈', '孟郊', '賈島', '李賀', '韓孟', '苦吟'],
      relations: [
        { target: 'yuanbai_xinyuefu', type: 'rebel', noteZh: '與同時期白居易追求「老嫗能解」的淺白通俗形成鮮明美學對立（韓孟尚奇險 vs 元白尚平易）。' },
        { target: 'jiangxi_school', type: 'inherit', noteZh: '宋代詩風的「以文字為詩、以議論為詩」與尚瘦硬生新，直接繼承韓愈與孟郊。' },
        { target: 'song_siling', type: 'inherit', noteZh: '南宋「永嘉四靈」極力推崇賈島、姚合的五律苦吟鍛字功夫。' }
      ]
    },
    {
      id: 'yuanbai_xinyuefu',
      zh: '元白新樂府運動',
      en: 'Yuan-Bai New Yuefu Movement',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 800, yearEnd: 846,
      eraLabel: '中唐元和時期（9 世紀前半）',
      lat: 34.26, lon: 108.94, placeZh: '長安・江州・洛陽',
      coreThesisZh: '白居易、元稹、張籍、王建等倡導「文章合為時而著，歌詩合為事而作」，以淺顯通俗、平易流暢的語言諷刺時弊、同情百姓，同時創作出〈長恨歌〉〈琵琶行〉等長篇敘事巨製。',
      techniquesZh: '通俗平易、自創樂府新題、卒章顯志、長篇敘事抒情。',
      historyContextZh: '中唐稅賦繁重與宦官專權，文人試圖以詩歌干預現實政治。',
      sampleLineZh: '「同是天涯淪落人，相逢何必曾相識！」',
      keywords: ['白居易', '元稹', '新樂府', '薛濤', '劉禹錫'],
      relations: [
        { target: 'japan_kokinshu', type: 'fusion', noteZh: '《白氏文集》傳入平安時代日本後掀起狂潮，〈長恨歌〉直接啟發《源氏物語》與平安漢詩和歌！' },
        { target: 'may_fourth_new_poetry', type: 'inherit', noteZh: '千年後胡適推動白話新詩革命時，多次引白居易「老嫗能解」作為詩歌通俗化的歷史先聲。' }
      ]
    },
    {
      id: 'late_tang_aesthetic',
      zh: '晚唐唯美象徵與詠史派（小李杜）',
      en: 'Late Tang Aestheticism & Symbolism',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 830, yearEnd: 907,
      eraLabel: '晚唐（9 世紀中後期）',
      lat: 34.26, lon: 108.94, placeZh: '長安・揚州',
      coreThesisZh: '李商隱以迷離惝恍的〈無題〉詩把典故與象徵推向極致，被譽為中國古典象徵主義高峰；杜牧則以俊爽俊逸的七絕詠史懷古，合稱「小李杜」。',
      techniquesZh: '多義象徵、精工用典、穠麗哀婉、詠史借古諷今。',
      historyContextZh: '晚唐牛李黨爭、藩鎮割據與帝國夕陽餘暉下的末世華美感傷。',
      sampleLineZh: '「滄海月明珠有淚，藍田日暖玉生煙。」／「一騎紅塵妃子笑，無人知是荔枝來。」',
      keywords: ['李商隱', '杜牧', '溫庭筠', '晚唐'],
      relations: [
        { target: 'song_xikun', type: 'inherit', noteZh: '北宋初期「西崑體」刻意效法李商隱的穠麗用典，成為宋初主流。' },
        { target: 'french_symbolism', type: 'fusion', noteZh: '現代比較文學常將李商隱〈錦瑟〉的多義朦朧與法國馬拉美、波特萊爾象徵主義並稱東西雙璧。' }
      ]
    },
    {
      id: 'huajian_ci',
      zh: '花間詞派與南唐詞壇',
      en: 'Huajian & Southern Tang Ci Lyricism',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 880, yearEnd: 978,
      eraLabel: '晚唐五代（9 世紀末–10 世紀）',
      lat: 30.66, lon: 104.06, placeZh: '成都（西蜀）・金陵（南唐）',
      coreThesisZh: '溫庭筠、韋莊及《花間集》奠定文人倚聲填詞的穠麗香豔基調；南唐李煜、馮延巳則突破歌筵閨情，在亡國劇痛中將詞推向「眼界始大，感慨遂深」的抒情殿堂。',
      techniquesZh: '小令雙調、意象稠密香豔、亡國之音真摯深沉。',
      historyContextZh: '五代十國分裂，西蜀與南唐偏安繁華卻終歸覆滅。',
      sampleLineZh: '「問君能有幾多愁？恰似一江春水向東流。」',
      keywords: ['溫庭筠', '韋莊', '李煜', '花間', '南唐'],
      relations: [
        { target: 'song_wanyue', type: 'inherit', noteZh: '北宋晏殊、歐陽修、晏幾道直接承接南唐馮延巳與花間小令的雅致含蓄，開啟宋代婉約詞。' }
      ]
    },
    {
      id: 'song_xikun',
      zh: '宋初西崑體',
      en: 'Early Song Xikun Ornate Style',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 990, yearEnd: 1040,
      eraLabel: '北宋初期（10 世紀末–11 世紀初）',
      lat: 34.79, lon: 114.30, placeZh: '開封（汴京）',
      coreThesisZh: '楊億、劉筠等館閣文臣仿效李商隱，崇尚華麗辭藻、密緻用典與宮廷唱和，展現北宋昇平初年的典雅氣息，但也因流於堆砌而引發歐陽修詩文革新。',
      techniquesZh: '七律對仗精工、密集典故、穠麗雍容。',
      historyContextZh: '北宋統一初期崇文抑武，館閣編書唱和成風。',
      sampleLineZh: '「雲破月來花弄影」（同時期反撥華麗而興的宋詞新境）',
      keywords: ['西崑', '楊億', '林逋'],
      relations: [
        { target: 'jiangxi_school', type: 'rebel', noteZh: '歐陽修、梅堯臣、蘇軾反對西崑體的浮華空洞，開創平淡議論、貼近生活的宋詩新路。' }
      ]
    },
    {
      id: 'song_wanyue',
      zh: '宋代婉約詞派',
      en: 'Song Dynasty Graceful-Restrained Ci (Wanyue)',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 1010, yearEnd: 1250,
      eraLabel: '兩宋（11–13 世紀）',
      lat: 34.79, lon: 114.30, placeZh: '開封・杭州',
      coreThesisZh: '以晏殊、柳永、秦觀、周邦彥、李清照、晏幾道為代表，細膩刻畫相思離別、市井羈旅與家國身世之痛，音律諧婉、情景交融，是詞體「本色當行」的正宗主脈。',
      techniquesZh: '慢詞長調鋪敘、白描入詞、音律精嚴、以婉約寫深悲。',
      historyContextZh: '兩宋都市瓦肆勾欄繁榮，教坊歌伎傳唱催生長調慢詞革命。',
      sampleLineZh: '「尋尋覓覓，冷冷清清，淒淒慘慘戚戚。」／「衣帶漸寬終不悔，為伊消得人憔悴。」',
      keywords: ['柳永', '晏殊', '晏幾道', '秦觀', '李清照', '周邦彥', '歐陽修', '婉約'],
      relations: [
        { target: 'song_haofang', type: 'rebel', noteZh: '蘇軾不甘詞作僅為「柳七郎風味」的樽前歌兒，以「豪放」破除音律與題材疆界，與婉約形成雙峰對峙。' },
        { target: 'song_gelv_ci', type: 'inherit', noteZh: '南宋姜夔、吳文英繼承周邦彥的精嚴格律與綿密雕琢，發展出雅正格律詞派。' }
      ]
    },
    {
      id: 'song_haofang',
      zh: '宋代豪放詞派（蘇辛）',
      en: 'Song Dynasty Heroic-Unrestrained Ci (Haofang)',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 1070, yearEnd: 1210,
      eraLabel: '北宋中後期至南宋（11–13 世紀初）',
      lat: 30.45, lon: 114.87, placeZh: '黃州・密州・臨安・上饒',
      coreThesisZh: '蘇軾「以詩為詞」，將懷古、曠達、哲理與山川壯景寫入詞中；南宋辛棄疾更「以文為詞」，將金戈鐵馬、收復失土的悲憤英雄氣魄推向極致，並稱「蘇辛」。',
      techniquesZh: '破除音律束縛、用經史典故入詞、雄渾奔放氣象。',
      historyContextZh: '北宋黨爭貶謫與南宋靖康之難後偏安抗金的時代劇痛。',
      sampleLineZh: '「大江東去，浪淘盡，千古風流人物。」／「醉裡挑燈看劍，夢回吹角連營。」',
      keywords: ['蘇軾', '辛棄疾', '豪放', '張孝祥', '岳飛', '陸游'],
      relations: [
        { target: 'yuan_qu', type: 'inherit', noteZh: '蘇辛的口語化、奔放直率與戲劇張力，為元代散曲與雜劇的通俗豪邁開啟先路。' },
        { target: 'qing_changzhou_ci', type: 'inherit', noteZh: '清代陳維崧陽羨詞派與晚清愛國詞人皆遠宗蘇辛豪放筆力。' }
      ]
    },
    {
      id: 'jiangxi_school',
      zh: '江西詩派與宋詩理趣',
      en: 'Jiangxi Poetry School',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 1080, yearEnd: 1200,
      eraLabel: '北宋後期至南宋初（11–12 世紀）',
      lat: 28.68, lon: 115.89, placeZh: '江西・開封',
      coreThesisZh: '中國文學史上首個明確自覺的詩歌流派，以黃庭堅為宗主，尊杜甫為「一祖」、黃庭堅・陳師道・陳與義為「三宗」，主張「點鐵成金」「奪胎換骨」「無一字無來處」，化腐朽為神奇。',
      techniquesZh: '拗體瘦硬、點鐵成金、奪胎換骨、善用書卷典故與哲理機鋒。',
      historyContextZh: '雕版印刷普及令宋代士大夫博覽群書，探索在唐詩高峰之後如何另闢蹊徑。',
      sampleLineZh: '「桃李春風一杯酒，江湖夜雨十年燈。」（黃庭堅）',
      keywords: ['黃庭堅', '江西詩派', '陳師道', '楊萬里', '陸游', '范成大'],
      relations: [
        { target: 'song_siling', type: 'rebel', noteZh: '南宋中後期「永嘉四靈」與「江湖詩派」反感江西詩派過度掉書袋，轉而師法晚唐清麗白描。' },
        { target: 'ming_qizi', type: 'rebel', noteZh: '明代前後七子喊出「詩必盛唐」，全面否定宋詩與江西詩派的議論與理趣。' },
        { target: 'qing_shenyun', type: 'inherit', noteZh: '晚清「同光體」詩人重新高舉宋詩與黃庭堅瘦硬筆法，復興江西詩學傳統。' }
      ]
    },
    {
      id: 'song_siling',
      zh: '永嘉四靈、江湖詩派與中興四大家',
      en: 'Southern Song Four Masters & Jianghu Poets',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 1150, yearEnd: 1279,
      eraLabel: '南宋中後期（12–13 世紀）',
      lat: 30.27, lon: 120.15, placeZh: '臨安（杭州）・溫州・江南',
      coreThesisZh: '陸游、楊萬里、范成大、尤袤跳出江西派窠臼，以「誠齋體」活潑機趣與愛國熱忱開創南宋中興詩壇；永嘉四靈與江湖詩派則代表市井布衣文人的清苦寫實。',
      techniquesZh: '活法自然（誠齋體）、田園民俗寫實、晚唐五律精雕。',
      historyContextZh: '南宋偏安江南、商業發達而科舉擁擠，大批落第書生流寓江湖賣詩為生。',
      sampleLineZh: '「小荷才露尖尖角，早有蜻蜓立上頭。」／「王師北定中原日，家祭無忘告乃翁。」',
      keywords: ['陸游', '楊萬里', '范成大', '文天祥', '江湖詩派', '四靈'],
      relations: [
        { target: 'ming_gongan', type: 'inherit', noteZh: '明代公安派袁宏道極推崇楊萬里「誠齋體」的鮮活口語與不拘成法。' }
      ]
    },
    {
      id: 'song_gelv_ci',
      zh: '南宋格律雅詞派（姜張吳）',
      en: 'Southern Song Classical-Prosody Ci',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 1180, yearEnd: 1290,
      eraLabel: '南宋中晚期（12–13 世紀末）',
      lat: 30.27, lon: 120.15, placeZh: '杭州西湖・蘇州・揚州',
      coreThesisZh: '姜夔（「白石道人」）以自度清冷曲譜開創「清空騷雅」之風；吳文英（「夢窗」）則以華麗密麗、時空跳躍的意象群鑄造「七寶樓臺」般的現代意識流式詞境。',
      techniquesZh: '自度詞譜、清空詠物、意象跳接與密麗雕飾。',
      historyContextZh: '南宋後期文人雅集盛行與宋元易代前夕的感傷追憶。',
      sampleLineZh: '「二十四橋仍在，波心蕩、冷月無聲。」／「何處合成愁，離人心上秋。」',
      keywords: ['姜夔', '吳文英', '張炎', '王沂孫', '格律詞'],
      relations: [
        { target: 'qing_changzhou_ci', type: 'inherit', noteZh: '清代浙西詞派尊姜夔清空，常州詞派則深挖吳文英的「寄託」與密緻結構。' },
        { target: 'french_symbolism', type: 'fusion', noteZh: '現代學者常把吳文英《夢窗詞》打破線性時空的意象並置，比擬為超前六百年的東方象徵主義！' }
      ]
    },
    {
      id: 'yuan_qu',
      zh: '元曲（雜劇與散曲）',
      en: 'Yuan Dynasty Qu & Zaju Drama',
      region: 'china_classic',
      era: 'medieval',
      yearStart: 1271, yearEnd: 1368,
      eraLabel: '元代（13–14 世紀）',
      lat: 39.90, lon: 116.40, placeZh: '大都（北京）・杭州',
      coreThesisZh: '與唐詩、宋詞並稱中國古典韻文三大高峰，關漢卿、王實甫、馬致遠、白樸等在科舉中斷下深入勾欄瓦舍，以俚俗鮮活的北方口語與曲牌唱出平民悲歡與反抗禮教的愛情。',
      techniquesZh: '襯字活潑、本色口語與文采藻麗並重、一本四折戲劇結構。',
      historyContextZh: '元代廢止科舉近八十年，漢族士人地位驟降而轉向市民戲曲創作。',
      sampleLineZh: '「枯藤老樹昏鴉，小橋流水人家。」／「曉來誰染霜林醉？總是離人淚。」',
      keywords: ['關漢卿', '王實甫', '馬致遠', '張養浩', '元曲'],
      relations: [
        { target: 'ming_gongan', type: 'inherit', noteZh: '元曲大膽擁抱市井俗語與真情反叛，直接滋養明代湯顯祖傳奇戲曲與公安派通俗文學觀。' }
      ]
    },
    {
      id: 'ming_qizi',
      zh: '明代前後七子（復古派）',
      en: 'Ming Dynasty Archaist Revival (Seven Masters)',
      region: 'china_classic',
      era: 'early_modern',
      yearStart: 1495, yearEnd: 1590,
      eraLabel: '明代弘治至萬曆（15–16 世紀）',
      lat: 39.90, lon: 116.40, placeZh: '北京・中原・蘇州',
      coreThesisZh: '李夢陽、何景明、李攀龍、王世貞等高舉「文必秦漢，詩必盛唐」旗幟，力圖矯正明初「臺閣體」的平庸頌聖之風，重建宏大格調，然末流淪為生硬摹擬。',
      techniquesZh: '崇尚盛唐氣象與格調聲律、反對宋詩議論。',
      historyContextZh: '明中期科舉八股僵化，文人試圖藉古典高峰重振文學尊嚴。',
      sampleLineZh: '「文必秦漢，詩必盛唐。」（復古派核心口號）',
      keywords: ['前後七子', '唐寅', '高啟', '于謙', '復古'],
      relations: [
        { target: 'ming_gongan', type: 'rebel', noteZh: '晚明袁宏道「公安派」強烈反彈七子盲目摹古，提出「獨抒性靈，不拘格套」，引發中國文學史著名的古今大論戰！' },
        { target: 'qing_shenyun', type: 'inherit', noteZh: '清代沈德潛「格調說」延續了七子對盛唐聲調格律的推崇。' }
      ]
    },
    {
      id: 'ming_gongan',
      zh: '晚明公安派與性情解放',
      en: 'Late Ming Gong’an School',
      region: 'china_classic',
      era: 'early_modern',
      yearStart: 1590, yearEnd: 1644,
      eraLabel: '晚明萬曆至崇禎（16 世紀末–17 世紀中）',
      lat: 30.06, lon: 112.23, placeZh: '湖北公安・江南',
      coreThesisZh: '袁宗道、袁宏道、袁中道三兄弟受李贄「童心說」啟發，提出「獨抒性靈，不拘格套」，反對貴古賤今，肯定白話小說、戲曲與民歌的獨立文學價值。',
      techniquesZh: '清新自然小品文、日常口語入詩、反摹擬。',
      historyContextZh: '晚明江南市民商業經濟繁榮與陽明心學左派思潮解放個性。',
      sampleLineZh: '「獨抒性靈，不拘格套，非從自己胸臆流出，不肯下筆。」',
      keywords: ['公安派', '袁宏道', '唐寅', '性靈'],
      relations: [
        { target: 'qing_xingling', type: 'inherit', noteZh: '清代乾隆年間袁枚創立「性靈派」，正是全面承襲並發揚晚明公安派的個性解放精神。' },
        { target: 'may_fourth_new_poetry', type: 'inherit', noteZh: '周作人、林語堂等五四現代作家高度推崇公安派，視其為中國現代白話散文與自由個性的思想源頭。' }
      ]
    },
    {
      id: 'qing_shenyun',
      zh: '清代神韻說、格調說與肌理說',
      en: 'Qing Shenyun & Poetic Theory Schools',
      region: 'china_classic',
      era: 'early_modern',
      yearStart: 1660, yearEnd: 1790,
      eraLabel: '清初至乾隆（17–18 世紀）',
      lat: 36.65, lon: 117.00, placeZh: '山東・北京・江南',
      coreThesisZh: '王士禎提倡「神韻說」，追求王維、孟浩然般沖淡含蓄、言有盡而意無窮的韻味；沈德潛倡「格調說」，翁方綱倡「肌理說」，共同構成清代詩學百家爭鳴。',
      techniquesZh: '含蓄留白、遠神清韻、典雅聲律與考據學問入詩。',
      historyContextZh: '康乾盛世文字獄高壓下，士人轉向精緻審美與樸學考據。',
      sampleLineZh: '「鏡花水月，羚羊掛角，無跡可求。」（神韻說審美理想）',
      keywords: ['王士禎', '神韻', '納蘭性德', '吳偉業'],
      relations: [
        { target: 'qing_xingling', type: 'rebel', noteZh: '袁枚「性靈派」直指神韻說過於清淡疏離、肌理說過於堆砌學問，主張把真性情還給詩歌。' }
      ]
    },
    {
      id: 'qing_xingling',
      zh: '清代性靈派（袁枚・隨園）',
      en: 'Qing Xingling (Native Sensibility) School',
      region: 'china_classic',
      era: 'early_modern',
      yearStart: 1740, yearEnd: 1810,
      eraLabel: '清代乾嘉時期（18 世紀中後期）',
      lat: 32.06, lon: 118.77, placeZh: '南京隨園・江南',
      coreThesisZh: '以袁枚、趙翼、蔣士銓為領袖，標舉「性情」與「靈機」，打破道學與擬古束縛，提倡「江山代有才人出，各領風騷數百年」的文學進化觀，並破天荒廣收女弟子。',
      techniquesZh: '機趣敏捷、清新生動、日常細節與真摯個性。',
      historyContextZh: '乾嘉時期江南文人沙龍繁盛，市民審美與女性寫作社群崛起。',
      sampleLineZh: '「苔花如米小，也學牡丹開。」／「江山代有才人出，各領風騷數百年。」',
      keywords: ['袁枚', '性靈', '鄭板橋', '趙翼', '黃景仁'],
      relations: [
        { target: 'sturm_und_drang', type: 'fusion', noteZh: '【跨文明同期對照】幾乎就在袁枚於南京隨園主張「性靈解放」的同一時代（1770s），德國歌德與席勒也發動「狂飆突進」，東西方不約而同爆發反古典教條的個性覺醒！' },
        { target: 'late_qing_revolution', type: 'inherit', noteZh: '龔自珍、黃遵憲的「我手寫我口」與浪漫改革精神，遙承性靈派打破格套的膽識。' }
      ]
    },
    {
      id: 'qing_changzhou_ci',
      zh: '清代常州詞派與人間詞話',
      en: 'Qing Changzhou Ci & Wang Guowei Poetics',
      region: 'china_classic',
      era: 'romantic_19c',
      yearStart: 1790, yearEnd: 1927,
      eraLabel: '清中葉至民初（18 世紀末–20 世紀初）',
      lat: 31.81, lon: 119.97, placeZh: '江蘇常州・浙江海寧・北京',
      coreThesisZh: '張惠言、周濟創立常州詞派，強調詞須有「比興寄託」之深意；至民初王國維融會康德、叔本華哲學著成《人間詞話》，以「境界說」總結千年中國古典詞學。',
      techniquesZh: '比興寄託、沉鬱微婉、「有我之境／無我之境」美學批評。',
      historyContextZh: '清王朝由盛轉衰、西學東漸，古典詩詞在近代轉型中迎來理論總結。',
      sampleLineZh: '「詞以境界為最上。有境界則自成高格，自有名句。」',
      keywords: ['王國維', '納蘭性德', '常州詞派', '人間詞話'],
      relations: [
        { target: 'german_romanticism', type: 'fusion', noteZh: '王國維《人間詞話》直接吸收德國叔本華、尼采與康德美學，是中西詩學首次深度哲學嫁接！' }
      ]
    },
    {
      id: 'late_qing_revolution',
      zh: '晚清詩界革命與南社',
      en: 'Late Qing Poetic Revolution & Southern Society',
      region: 'china_classic',
      era: 'romantic_19c',
      yearStart: 1840, yearEnd: 1919,
      eraLabel: '晚清至辛亥（1840–1919）',
      lat: 31.23, lon: 121.47, placeZh: '上海・廣東・蘇州',
      coreThesisZh: '龔自珍、黃遵憲、梁啟超與秋瑾、柳亞子等「南社」詩人提出「我手寫我口」與「以舊風格含新意境」，將輪船、電報、自由、革命寫入古典詩體，敲響現代詩前奏。',
      techniquesZh: '新名詞入舊詩、激昂救亡、破除典故陳套。',
      historyContextZh: '鴉片戰爭、戊戌變法、辛亥革命的民族危亡與救亡啟蒙。',
      sampleLineZh: '「我手寫我口，古豈能拘牽！」／「秋風秋雨愁煞人。」',
      keywords: ['龔自珍', '黃遵憲', '秋瑾', '梁啟超', '南社', '詩界革命'],
      relations: [
        { target: 'may_fourth_new_poetry', type: 'inherit', noteZh: '黃遵憲「我手寫我口」為五四胡適白話新詩革命埋下最直接的思想火種。' }
      ]
    },

    // ════════════════════════════════════════════════════════════════════════
    // 二、現當代華語與港澳台詩歌流派（10 個）
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'may_fourth_new_poetry',
      zh: '五四白話新詩運動',
      en: 'May Fourth Vernacular New Poetry',
      region: 'sinophone_modern',
      era: 'modern_early20c',
      yearStart: 1917, yearEnd: 1926,
      eraLabel: '民國初年五四時期（1917–1926）',
      lat: 39.99, lon: 116.31, placeZh: '北京（北大紅樓）・上海',
      coreThesisZh: '胡適《嘗試集》、郭沫若《女神》、冰心《繁星》《春水》徹底打破千年文言格律，以現代漢語白話與自由分行抒寫科學、民主、個性解放與溫柔母愛。',
      techniquesZh: '現代白話自由詩、小詩體（受泰戈爾與俳句啟發）、浪漫狂飆抒情。',
      historyContextZh: '1917 文學革命與 1919 五四運動全面重塑中國現代語言與文化。',
      sampleLineZh: '「牆角的花，你孤芳自賞時，天地便小了。」（冰心）',
      keywords: ['胡適', '郭沫若', '冰心', '朱自清', '魯迅', '五四', '新文學'],
      relations: [
        { target: 'bengal_renaissance', type: 'fusion', noteZh: '印度詩聖泰戈爾《飛鳥集》傳入中國並於 1924 年訪華，直接啟發冰心《繁星》《春水》小詩熱潮！' },
        { target: 'american_transcendentalism', type: 'fusion', noteZh: '郭沫若《女神》直接受到惠特曼《草葉集》自由奔放長句的震撼影響。' },
        { target: 'crescent_moon_school', type: 'rebel', noteZh: '新月派認為早期白話詩過於散文化缺乏美感，遂提出重新建立「現代格律」。' }
      ]
    },
    {
      id: 'crescent_moon_school',
      zh: '新月派（現代格律詩派）',
      en: 'Crescent Moon School',
      region: 'sinophone_modern',
      era: 'modern_early20c',
      yearStart: 1923, yearEnd: 1933,
      eraLabel: '1920–1930 年代初',
      lat: 39.90, lon: 116.40, placeZh: '北京・上海',
      coreThesisZh: '徐志摩、聞一多、林徽因、朱湘、陳夢家等主張「帶著腳鐐跳舞」，提出現代新詩須具備「音樂美、繪畫美、建築美」三美原則，讓白話詩綻放精雕細琢的藝術光彩。',
      techniquesZh: '三美理論（音樂・繪畫・建築）、豆腐乾體整齊詩節、英美浪漫抒情音韻。',
      historyContextZh: '留學歐美的中國知識分子將劍橋、芝加哥的現代詩學帶回北京與上海。',
      sampleLineZh: '「輕輕的我走了，正如我輕輕的來。」（徐志摩）',
      keywords: ['徐志摩', '聞一多', '林徽因', '新月派', '陳夢家'],
      relations: [
        { target: 'british_romanticism', type: 'fusion', noteZh: '徐志摩深受雪萊、濟慈與拜倫的英倫浪漫音韻洗禮，將其化入漢語新詩節奏。' },
        { target: 'china_modernist_30s', type: 'rebel', noteZh: '三十年代戴望舒與《現代》雜誌詩人反對新月派過於規整的音韻「豆腐乾」，主張「詩應當擺脫音樂成分」轉向純粹現代意象。' }
      ]
    },
    {
      id: 'china_modernist_30s',
      zh: '三十年代中國現代派（象徵主義）',
      en: '1930s Chinese Modernist & Symbolist School',
      region: 'sinophone_modern',
      era: 'modern_early20c',
      yearStart: 1925, yearEnd: 1937,
      eraLabel: '1925–1937',
      lat: 31.23, lon: 121.47, placeZh: '上海（《現代》雜誌）',
      coreThesisZh: '李金髮、戴望舒、卞之琳、何其芳、廢名將法國象徵主義與晚唐唯美傳統嫁接，以朦朧意象、通感與內在情緒節奏書寫十里洋場的孤獨與哲思。',
      techniquesZh: '象徵暗示、意象跳躍、自由內在韻律、智性哲理。',
      historyContextZh: '上海現代都市崛起與國難將至的焦慮氛圍。',
      sampleLineZh: '「撐著油紙傘，獨自徬徨在悠長、悠長又寂寥的雨巷。」（戴望舒）',
      keywords: ['戴望舒', '卞之琳', '李金髮', '何其芳', '現代派'],
      relations: [
        { target: 'french_symbolism', type: 'fusion', noteZh: '戴望舒、李金髮直接留法並翻譯波特萊爾、魏爾倫，將巴黎象徵派靈魂引入上海雨巷！' },
        { target: 'nine_leaves_school', type: 'inherit', noteZh: '四十年代九葉詩派繼承現代派的意象與智性，並融入戰爭時代的現實重量。' },
        { target: 'hong_kong_urban_poetry', type: 'inherit', noteZh: '戴望舒抗戰時移居香港主編《星島日報》副刊，直接為香港現代詩播下種子！' }
      ]
    },
    {
      id: 'nine_leaves_school',
      zh: '九葉詩派與七月派',
      en: 'Nine Leaves & July Poetry Schools',
      region: 'sinophone_modern',
      era: 'modern_early20c',
      yearStart: 1937, yearEnd: 1949,
      eraLabel: '抗戰至解放前夕（1937–1949）',
      lat: 25.04, lon: 102.71, placeZh: '昆明（西南聯大）・重慶・上海',
      coreThesisZh: '穆旦、鄭敏、陳敬容、辛笛等九葉詩人在西南聯大受奧登與艾略特洗禮，將嚴酷戰爭現實、現代哲學思辨與精微意象熔為一爐；艾青與七月派則以沉鬱大地意象吶喊抗爭。',
      techniquesZh: '玄學智性隱喻、戲劇化內心衝突、現實與現代主義結合。',
      historyContextZh: '抗日戰爭烽火中，西南聯大匯聚中國頂尖學者與青年詩人。',
      sampleLineZh: '「我看見你的雙手在冰雪裡燃燒。」／「為什麼我的眼裡常含淚水？」',
      keywords: ['穆旦', '艾青', '九葉', '鄭敏', '西南聯大'],
      relations: [
        { target: 'high_modernism', type: 'fusion', noteZh: '西南聯大外文系燕卜蓀（William Empson）親授艾略特、奧登與葉慈，直接點燃穆旦等九葉詩人的現代智性！' },
        { target: 'misty_poets', type: 'inherit', noteZh: '1980 年代朦朧詩人重新發掘穆旦與九葉詩派，接續中斷三十年的漢語現代主義血脈。' }
      ]
    },
    {
      id: 'taiwan_modern_schools',
      zh: '台灣現代詩三大社（現代詩・藍星・創世紀）',
      en: 'Taiwan Modernist Poetry Triad',
      region: 'sinophone_modern',
      era: 'postwar_contemporary',
      yearStart: 1953, yearEnd: 1985,
      eraLabel: '1950–1980 年代',
      lat: 25.03, lon: 121.56, placeZh: '台北・高雄左營',
      coreThesisZh: '紀弦倡「橫的移植」創立現代派；余光中、覃子豪「藍星」守護抒情與古典根脈；瘂弦、洛夫、張默「創世紀」以超現實意象與戰爭創傷震撼華語詩壇，加上鄭愁予、楊牧、商禽等百花齊放。',
      techniquesZh: '超現實意象爆破、古典與現代對話、存在主義孤獨書寫。',
      historyContextZh: '戰後遷台歷史記憶、冷戰戒嚴與現代化轉型。',
      sampleLineZh: '「我達達的馬蹄是美麗的錯誤。」／「鄉愁是一枚小小的郵票。」',
      keywords: ['余光中', '洛夫', '瘂弦', '鄭愁予', '楊牧', '紀弦', '席慕蓉', '夏宇', '台灣'],
      relations: [
        { target: 'surrealism', type: 'fusion', noteZh: '創世紀詩社（洛夫、商禽、瘂弦）大膽嫁接法國超現實主義與中國古典煉字，創造出《石室之死亡》等華語奇觀！' },
        { target: 'hong_kong_urban_poetry', type: 'fusion', noteZh: '1960–80 年代港台詩刊（如《詩風》《素葉》《創世紀》）頻繁交流，余光中任教香港中文大學更促成兩地詩學深度互動。' }
      ]
    },
    {
      id: 'hong_kong_urban_poetry',
      zh: '香港現代主義與都市詩（也斯・西西・崑南）',
      en: 'Hong Kong Modernism & Urban Poetics',
      region: 'sinophone_modern',
      era: 'postwar_contemporary',
      yearStart: 1956, yearEnd: 2026,
      eraLabel: '1956 至今',
      lat: 22.32, lon: 114.17, placeZh: '香港（中環・旺角・沙田）',
      coreThesisZh: '由《文藝新潮》馬朗、崑南開啟先河，經也斯（梁秉鈞）、西西、淮遠、飲江、鍾國強、廖偉棠等發展出獨樹一幟的香港「都市詩」與「物詩」——在殖民、冷戰與高速都市變遷間，以細微日常食物、街景與跨界對話重構本土文化認同。',
      techniquesZh: '日常詠物、多語（粵語／英語／書面語）混成、反宏大敘事、都市漫遊。',
      historyContextZh: '戰後香港成為冷戰中轉站與國際都會，孕育自由開放的華語現代主義實驗場。',
      sampleLineZh: '「你說這是一個什麼樣的時代？在食物的香氣裡辨認一座城市的記憶。」',
      keywords: ['也斯', '梁秉鈞', '西西', '崑南', '飲江', '廖偉棠', '香港現代'],
      relations: [
        { target: 'new_york_school', type: 'fusion', noteZh: '也斯留美期間深受美國紐約派（法蘭克·奧哈拉）與日常都市詩啟發，轉化為極具香港市井溫度的書寫。' },
        { target: 'hk_cantopop_golden', type: 'fusion', noteZh: '香港嚴肅詩壇與粵語流行詞壇互相滲透——林夕、周耀輝、黃偉文皆吸收現代詩意象技巧，讓流行曲承載高度文學性。' }
      ]
    },
    {
      id: 'hk_cantopop_golden',
      zh: '香港粵語流行詞壇黃金派',
      en: 'Golden Age of Hong Kong Cantopop Lyricism',
      region: 'sinophone_modern',
      era: 'postwar_contemporary',
      yearStart: 1974, yearEnd: 2026,
      eraLabel: '1970 年代至今',
      lat: 22.28, lon: 114.16, placeZh: '香港（維多利亞港・紅館）',
      coreThesisZh: '自許冠傑與黎彼得開啟廣東話俗雅並用先河，歷經黃霑（武俠豪情）、盧國沾（哲理俠氣）、鄭國江（溫厚清雅）、林振強（鬼馬跳脫）、羅大佑（時代搖滾）到「兩個偉文」林夕與黃偉文，把粵語九聲六調鍛造成當代華人世界最具感染力的「活宋詞」。',
      techniquesZh: '粵語協音（倒字避忌）、古典詩詞意象化用、都市情感與時代寓言。',
      historyContextZh: '七八十年代香港經濟起飛、電視劇與黑膠唱片黃金期，以及跨世紀身份焦慮。',
      sampleLineZh: '「滄海一聲笑，滔滔兩岸潮。」／「在你身邊路雖遠未疲倦。」／「羅生門內各有真相。」',
      keywords: ['黃霑', '盧國沾', '鄭國江', '林振強', '林夕', '黃偉文', '羅大佑', '粵語', '詞壇'],
      relations: [
        { target: 'song_wanyue', type: 'inherit', noteZh: '香港粵語填詞依曲譜聲調填字（「協音」），本質上正是宋代「倚聲填詞」在二十世紀流行樂中的完美重生！' },
        { target: 'song_haofang', type: 'inherit', noteZh: '黃霑〈滄海一聲笑〉〈上海灘〉與盧國沾武俠詞直接繼承蘇辛與唐代邊塞詩的俠骨豪氣。' }
      ]
    },
    {
      id: 'misty_poets',
      zh: '朦朧詩派（《今天》世代）',
      en: 'Misty Poets (Menglongshi)',
      region: 'sinophone_modern',
      era: 'postwar_contemporary',
      yearStart: 1978, yearEnd: 1989,
      eraLabel: '1978–1980 年代',
      lat: 39.90, lon: 116.40, placeZh: '北京（《今天》油印刊物）',
      coreThesisZh: '北島、顧城、舒婷、芒克、楊煉、多多在文革結束後以地下刊物《今天》崛起，告別政治口號，以跳躍冷峻的意象、個體覺醒與「我不相信」的英雄懷疑精神震動整個華語世界。',
      techniquesZh: '高度凝練意象、跳躍蒙太奇、反叛口號化語言、個體主體性。',
      historyContextZh: '文革結束與改革開放初期的思想解放浪潮。',
      sampleLineZh: '「黑夜給了我黑色的眼睛，我卻用它尋找光明。」／「卑鄙是卑鄙者的通行證。」',
      keywords: ['北島', '顧城', '舒婷', '海子', '朦朧詩', '芒克'],
      relations: [
        { target: 'spanish_gen27', type: 'fusion', noteZh: '朦朧詩人大量閱讀「黃皮書」內部譯本，受羅爾卡、聶魯達、特朗斯特羅默等歐美現代大師強烈震盪！' },
        { target: 'post_misty_colloquial', type: 'rebel', noteZh: '1980 年代中期「第三代」詩人喊出「Pass 北島」，反對朦朧詩的崇高英雄姿態，轉向日常口語與反崇高。' }
      ]
    },
    {
      id: 'post_misty_colloquial',
      zh: '後朦朧、神性抒情與口語詩派',
      en: 'Post-Misty, Haizi Lyric & Colloquial Poetry',
      region: 'sinophone_modern',
      era: 'postwar_contemporary',
      yearStart: 1985, yearEnd: 2026,
      eraLabel: '1985 至今',
      lat: 32.06, lon: 118.79, placeZh: '北京・南京・成都',
      coreThesisZh: '一方面海子、西川、歐陽江河追求純粹神性抒情與史詩野心；另一方面韓東、于堅、余秀華等高舉「詩到語言為止」與粗糲日常口語，把詩歌拉回大地的呼吸與凡人生活。',
      techniquesZh: '日常口語白描、去崇高化、農村大地神話意象。',
      historyContextZh: '1990 年代市場經濟轉型與網際網路時代的多元發聲。',
      sampleLineZh: '「從明天起，做一個幸福的人，餵馬、劈柴，周遊世界。」（海子）',
      keywords: ['海子', '西川', '余秀華', '口語詩', '第三代'],
      relations: [
        { target: 'german_romanticism', type: 'fusion', noteZh: '海子深受德國荷爾德林的純粹神性與麥地意象感召，將浪漫主義與中國大地融為一體。' }
      ]
    },

    // ════════════════════════════════════════════════════════════════════════
    // 三、東亞日韓與東南亞流派（10 個）
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'japan_manyoshu',
      zh: '日本萬葉歌風（真率雄渾）',
      en: 'Japanese Man’yōshū Poetics',
      region: 'east_asia',
      era: 'medieval',
      yearStart: 600, yearEnd: 785,
      eraLabel: '飛鳥至奈良時代（7–8 世紀）',
      lat: 34.68, lon: 135.83, placeZh: '日本飛鳥・奈良（平城京）',
      coreThesisZh: '日本現存最早歌集《萬葉集》代表真誠樸實、雄渾豪邁的「益荒男振（大丈夫氣概）」，涵蓋天皇、貴族（柿本人麻呂、大伴家持）以至東國防人與平民的直率歌唱。',
      techniquesZh: '五七五七七短歌與長歌定型、枕詞與序詞、真率直抒胸臆。',
      historyContextZh: '日本吸收唐朝律令文化並以「萬葉假名」借漢字音義記錄日本語。',
      sampleLineZh: '「春光和煦麗日照，雲雀振翅上青霄。」（大伴家持）',
      keywords: ['萬葉', '柿本人麻呂', '大伴家持', '額田王', '奈良'],
      relations: [
        { target: 'japan_kokinshu', type: 'rebel', noteZh: '平安時代《古今和歌集》一改萬葉的粗獷直率，轉向機智典雅、細膩含蓄的宮廷「手弱女振」。' }
      ]
    },
    {
      id: 'japan_kokinshu',
      zh: '古今集與新古今「幽玄」美學',
      en: 'Kokinshū & Shin Kokinshū (Yūgen)',
      region: 'east_asia',
      era: 'medieval',
      yearStart: 905, yearEnd: 1221,
      eraLabel: '平安至鎌倉初期（10–13 世紀）',
      lat: 35.01, lon: 135.77, placeZh: '京都（平安京）',
      coreThesisZh: '紀貫之、小野小町、在原業平於《古今和歌集》確立「物哀」與掛詞雙關之美；至鎌倉初年藤原定家、西行法師編纂《新古今和歌集》，將和歌推向朦朧深邃、餘情妖豔的「幽玄（Yūgen）」極致。',
      techniquesZh: '掛詞（雙關）、緣語、本歌取（化用古歌）、幽玄餘情。',
      historyContextZh: '平安貴族沙龍文化極盛與源平合戰後的末世無常感。',
      sampleLineZh: '「花色已褪去，徒勞度春秋。」（小野小町）',
      keywords: ['紀貫之', '在原業平', '小野小町', '紫式部', '西行', '藤原定家', '古今', '新古今', '和歌'],
      relations: [
        { target: 'japan_basho_haikai', type: 'inherit', noteZh: '西行法師的漂泊歌風與《新古今》的連歌餘韻，直接孕育出江戶時代松尾芭蕉的俳諧。' }
      ]
    },
    {
      id: 'japan_basho_haikai',
      zh: '日本蕉風俳諧與俳句（芭蕉・蕪村・一茶）',
      en: 'Japanese Haikai & Haiku (Bashō School)',
      region: 'east_asia',
      era: 'early_modern',
      yearStart: 1670, yearEnd: 1827,
      eraLabel: '江戶時代（17–19 世紀初）',
      lat: 35.68, lon: 139.77, placeZh: '江戶（東京）・京都・奧羽',
      coreThesisZh: '松尾芭蕉將原本諧謔的俳諧提升至「閑寂（Sabi）」「不易流行」的禪意藝術高度；與謝蕪村注入繪畫色彩，小林一茶注入庶民慈悲，成為世界最短卻意境最深遠的詩體。',
      techniquesZh: '五七五十七音、季語（季節詞）、切字（や・かな・けり）留白。',
      historyContextZh: '江戶幕府鎖國和平期，町人市民文化與行腳旅遊風行。',
      sampleLineZh: '「古池や蛙飛びこむ水の音。」（松尾芭蕉）',
      keywords: ['松尾芭蕉', '與謝蕪村', '小林一茶', '正岡子規', '俳句', '俳諧'],
      relations: [
        { target: 'imagism', type: 'fusion', noteZh: '二十世紀初龐德讀到俳句的「兩意象瞬間碰撞」（疊加技法），寫下經典名作〈在地鐵車站〉，永遠改變了歐美現代詩！' },
        { target: 'may_fourth_new_poetry', type: 'fusion', noteZh: '周作人介紹日本俳句與短歌，與泰戈爾一同催生五四「小詩運動」。' }
      ]
    },
    {
      id: 'japan_modern_myojo',
      zh: '日本近代浪漫派與《明星》短歌革新',
      en: 'Japanese Modern Romanticism (Myōjō)',
      region: 'east_asia',
      era: 'modern_early20c',
      yearStart: 1895, yearEnd: 1925,
      eraLabel: '明治後期至大正（1895–1925）',
      lat: 35.68, lon: 139.76, placeZh: '東京',
      coreThesisZh: '與謝野晶子《亂髮》以大膽熾熱的女性情慾解放千年短歌；石川啄木以三行分行寫盡都市貧困悲哀；萩原朔太郎與高村光太郎則確立日本口語自由詩的現代靈魂。',
      techniquesZh: '口語自由詩、三行短歌、現代都市孤獨與女性自我宣言。',
      historyContextZh: '明治維新全盤西化、日俄戰爭反戰思潮與大正民主運動。',
      sampleLineZh: '「我的前方沒有道路，我的後方才形成道路。」（高村光太郎）',
      keywords: ['與謝野晶子', '石川啄木', '高村光太郎', '萩原朔太郎', '宮澤賢治', '中原中也'],
      relations: [
        { target: 'french_symbolism', type: 'fusion', noteZh: '上田敏譯介法國象徵詩集《海潮音》，直接震撼萩原朔太郎、中原中也與日本現代詩壇！' },
        { target: 'japan_arechi', type: 'rebel', noteZh: '二戰慘敗後，「荒地派」反思近代浪漫與戰爭狂熱，轉向冷峻存在主義廢墟書寫。' }
      ]
    },
    {
      id: 'japan_arechi',
      zh: '日本戰後「荒地派」與當代詩（谷川俊太郎）',
      en: 'Postwar Japanese Arechi & Contemporary Verse',
      region: 'east_asia',
      era: 'postwar_contemporary',
      yearStart: 1947, yearEnd: 2026,
      eraLabel: '1947 至今',
      lat: 35.68, lon: 139.76, placeZh: '東京',
      coreThesisZh: '戰後鮎川信夫等「荒地派」直面戰爭廢墟與道德危機；隨後谷川俊太郎以澄澈宇宙感與日常語言（《二十億光年的孤獨》）開拓戰後日本最廣受愛戴的現代抒情。',
      techniquesZh: '冷峻文明批判、透明日常口語、宇宙尺度抒情。',
      historyContextZh: '二戰後日本從廢墟重建、和平憲法與高度經濟成長。',
      sampleLineZh: '「萬有引力，是彼此孤獨的吸引力。」（谷川俊太郎）',
      keywords: ['谷川俊太郎', '荒地派', '戰後日本'],
      relations: [
        { target: 'high_modernism', type: 'fusion', noteZh: '日本戰後「荒地派（Arechi）」之名，正是直接取自 T.S. 艾略特的史詩《荒原》（The Waste Land）！' }
      ]
    },
    {
      id: 'korea_sijo_classic',
      zh: '朝鮮時調（Sijo）與古典歌辭',
      en: 'Korean Classical Sijo & Gasa',
      region: 'east_asia',
      era: 'early_modern',
      yearStart: 1392, yearEnd: 1890,
      eraLabel: '朝鮮王朝（14–19 世紀）',
      lat: 37.56, lon: 126.97, placeZh: '漢陽（首爾）・慶尚道',
      coreThesisZh: '韓國最具代表性的古典三行定型詩「時調」，以簡約三章四十五字容納忠節、自然山水與女性深情，尹善道與名妓才女黃真伊為其中雙璧。',
      techniquesZh: '初章・中章・終章三行結構、終章首三音節轉折驚奇。',
      historyContextZh: '訓民正音（韓文）創制後，本土韓語抒情文學蓬勃發展。',
      sampleLineZh: '「剪下冬至漫長之夜的腰身，捲藏在春風被褥之下。」（黃真伊）',
      keywords: ['黃真伊', '時調', '朝鮮', '尹善道'],
      relations: [
        { target: 'korea_resistance_minjung', type: 'inherit', noteZh: '現代韓國詩人（如金素月、韓龍雲）將古典民謠與時調的「恨（Han）」美學轉化為現代抒情。' }
      ]
    },
    {
      id: 'korea_resistance_minjung',
      zh: '韓國日治抵抗與民衆參與詩派',
      en: 'Korean Resistance & Minjung Poetry',
      region: 'east_asia',
      era: 'modern_early20c',
      yearStart: 1919, yearEnd: 1995,
      eraLabel: '1919–20 世紀末',
      lat: 37.56, lon: 126.97, placeZh: '首爾・全羅・平壤',
      coreThesisZh: '日治時期韓龍雲（《你的沉默》）、尹東柱（〈序詩〉）、金素月以純淨靈魂與沉默堅忍守護民族尊嚴；戰後民主化運動中，高銀《萬人譜》與金芝河則以史詩與民衆詩抗衡威權。',
      techniquesZh: '禪意悖論、自省良知獨白、民間口傳史詩。',
      historyContextZh: '1919 三一獨立運動、日治殖民壓迫與戰後韓國民主化抗爭。',
      sampleLineZh: '「直到死的那一天仰望天空，願沒有一點羞愧。」（尹東柱）',
      keywords: ['韓龍雲', '尹東柱', '高銀', '金素月', '韓國'],
      relations: [
        { target: 'bengal_renaissance', type: 'fusion', noteZh: '韓龍雲《你的沉默》深受泰戈爾《吉檀迦利》的東方神秘抒情與反殖民精神啟發！' }
      ]
    },

    // ════════════════════════════════════════════════════════════════════════
    // 四、歐洲古典至當代詩歌流派（24 個）
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'ancient_greek_epic_lyric',
      zh: '古希臘史詩與萊斯博斯抒情詩',
      en: 'Ancient Greek Epic & Lyric Poetry',
      region: 'europe',
      era: 'ancient',
      yearStart: -800, yearEnd: -400,
      eraLabel: '古希臘古風至古典期（前 8–前 5 世紀）',
      lat: 39.10, lon: 26.55, placeZh: '愛奧尼亞・萊斯博斯島・雅典',
      coreThesisZh: '西方文學雙重源頭：荷馬《伊利亞特》《奧德賽》以宏大英雄史詩奠定歐洲敘事傳統；薩福（Sappho）與品達則以豎琴伴奏的個人情詩與頌歌，開創西方「抒情詩（Lyric）」之名。',
      techniquesZh: '六音步長短短格（Dactylic Hexameter）、薩福詩節、史詩明喻。',
      historyContextZh: '愛琴海城邦文明勃興、希臘字母普及與泛希臘競技會。',
      sampleLineZh: '「女神啊，請歌唱佩琉斯之子阿基里斯的憤怒！」（荷馬）',
      keywords: ['荷馬', '薩福', '品達', '赫西俄德', '古希臘'],
      relations: [
        { target: 'roman_augustan', type: 'inherit', noteZh: '古羅馬維吉爾《埃涅阿斯紀》與賀拉斯直接仿效荷馬與薩福，將希臘詩學傳承至拉丁世界。' },
        { target: 'imagism', type: 'fusion', noteZh: '美國意象派女詩人 H.D. 與龐德對薩福殘篇的極簡凝練著迷，視為現代極簡主義的古代鼻祖！' }
      ]
    },
    {
      id: 'roman_augustan',
      zh: '古羅馬奧古斯都黃金詩派',
      en: 'Roman Augustan Golden Age Poetry',
      region: 'europe',
      era: 'ancient',
      yearStart: -43, yearEnd: 18,
      eraLabel: '羅馬帝國初期（前 1–1 世紀）',
      lat: 41.90, lon: 12.49, placeZh: '羅馬',
      coreThesisZh: '維吉爾《埃涅阿斯紀》、賀拉斯《頌歌集》與《詩藝》、奧維德《變形記》在羅馬和平時期鑄就西方古典拉丁詩最高典範，提出「及時行樂（Carpe Diem）」與「寓教於樂」不朽命題。',
      techniquesZh: '精嚴古典格律、神話變形敘事、優雅諷刺與田園牧歌。',
      historyContextZh: '羅馬由共和轉向奧古斯都帝國的政治重構與黃金和平。',
      sampleLineZh: '「抓住今天（Carpe diem），對明天少存幻想。」（賀拉斯）',
      keywords: ['維吉爾', '賀拉斯', '奧維德', '卡圖盧斯', '古羅馬'],
      relations: [
        { target: 'dolce_stil_novo', type: 'inherit', noteZh: '但丁在《神曲》中親選維吉爾為地獄與煉獄的嚮導，象徵中世紀向古典羅馬的致敬。' },
        { target: 'neoclassicism', type: 'inherit', noteZh: '十七、十八世紀英法新古典主義（德萊頓、蒲柏）直接自稱「奧古斯都時代」，奉賀拉斯《詩藝》為最高金律！' }
      ]
    },
    {
      id: 'norse_skaldic',
      zh: '北歐吟唱詩人與薩迦（Skaldic & Eddic）',
      en: 'Old Norse Eddic & Skaldic Poetry',
      region: 'europe',
      era: 'medieval',
      yearStart: 800, yearEnd: 1300,
      eraLabel: '維京時代至中世紀冰島（9–13 世紀）',
      lat: 64.15, lon: -21.94, placeZh: '冰島・挪威',
      coreThesisZh: '斯諾里·斯圖魯松《散文埃達》保存了北歐神話與宮廷吟唱詩人（Skald）極度繁複的詩學技巧，以頭韻與「隱喻複合詞（Kenning）」歌頌諸神黃昏、航海與英雄宿命。',
      techniquesZh: '頭韻法（Alliteration）、複雜隱喻複合詞 Kenning（如稱大海為「鯨魚之路」）。',
      historyContextZh: '維京人橫跨北大西洋定居冰島，形成歐洲最獨特的口傳史詩文化。',
      sampleLineZh: '「牲畜會死，親族會死，唯有美名永不消逝。」（《詩體埃達》）',
      keywords: ['斯諾里', '埃達', '北歐', '冰島'],
      relations: [
        { target: 'british_romanticism', type: 'fusion', noteZh: '十九世紀北歐神話重譯啟發英國浪漫主義、華格納歌劇以至托爾金與當代奇幻文學！' }
      ]
    },
    {
      id: 'provencal_troubadours',
      zh: '普羅旺斯吟遊詩人（Troubadours）',
      en: 'Provençal Troubadour Tradition',
      region: 'europe',
      era: 'medieval',
      yearStart: 1090, yearEnd: 1290,
      eraLabel: '中世紀盛期（11–13 世紀）',
      lat: 43.95, lon: 4.80, placeZh: '法國南部普羅旺斯・奧克西塔尼亞',
      coreThesisZh: '歐洲最早使用方言（而非拉丁文）創作的高雅抒情詩運動，發明了影響西方近千年的「典雅愛情（Courtly Love）」觀念，把對貴婦的仰慕升華為騎士精神與靈魂修煉。',
      techniquesZh: '方言配樂歌唱、複雜押韻詩體（Canso、Sestina 六節詩）。',
      historyContextZh: '中世紀法國南部封建宮廷繁榮與十字軍東征帶來的阿拉伯音樂文化交流。',
      sampleLineZh: '「我歌唱遙遠國度的愛人，縱然從未相見。」（若弗雷·呂代爾）',
      keywords: ['吟遊詩人', '普羅旺斯', 'Troubadour'],
      relations: [
        { target: 'arabic_golden_age', type: 'fusion', noteZh: '許多學者指出，安達盧斯（穆斯林西班牙）的阿拉伯抒情歌謠「穆瓦沙赫」跨過庇里牛斯山，直接啟發了普羅旺斯吟遊詩人的韻律與愛戀傳統！' },
        { target: 'dolce_stil_novo', type: 'inherit', noteZh: '普羅旺斯吟遊詩人因阿爾比十字軍流亡義大利，直接催生西西里詩派與但丁的「溫柔新體」！' }
      ]
    },
    {
      id: 'dolce_stil_novo',
      zh: '義大利「溫柔新體」（Dolce Stil Novo）',
      en: 'Italian Dolce Stil Novo',
      region: 'europe',
      era: 'medieval',
      yearStart: 1280, yearEnd: 1321,
      eraLabel: '中世紀晚期（13 世紀末–14 世紀初）',
      lat: 43.77, lon: 11.25, placeZh: '佛羅倫斯・波隆那',
      coreThesisZh: '以但丁、卡瓦爾坎蒂、圭尼澤利為核心，將吟遊詩人的世俗愛戀昇華為「天使般的女性引領靈魂通往神聖真理」的哲學詩學，以托斯卡納方言寫成《新生》與《神曲》，奠定現代義大利語基礎。',
      techniquesZh: '三韻句（Terza Rima）、十四行詩早期定型、高貴心靈（Cor Gentile）美學。',
      historyContextZh: '義大利北部商業城邦佛羅倫斯崛起，市民知識分子挑戰封建血統觀。',
      sampleLineZh: '「是愛，推動著太陽與其他星辰。」（但丁《神曲》）',
      keywords: ['但丁', '薄伽丘', '溫柔新體', '神曲'],
      relations: [
        { target: 'renaissance_sonnet', type: 'inherit', noteZh: '佩脫拉克承接但丁與溫柔新體，將十四行詩推向全歐洲文藝復興的狂潮。' },
        { target: 'victorian_pre_raphaelite', type: 'inherit', noteZh: '十九世紀英國羅塞蒂創立「拉斐爾前派」，專門翻譯並膜拜但丁與溫柔新體的中世紀靈性美學。' }
      ]
    },
    {
      id: 'renaissance_sonnet',
      zh: '文藝復興人文主義與十四行詩潮',
      en: 'Renaissance Humanism & Petrarchan Sonnet',
      region: 'europe',
      era: 'early_modern',
      yearStart: 1340, yearEnd: 1616,
      eraLabel: '文藝復興（14–17 世紀初）',
      lat: 43.77, lon: 11.25, placeZh: '佛羅倫斯・巴黎・倫敦・馬德里',
      coreThesisZh: '佩脫拉克《歌集》確立義大利體十四行詩典範，隨人文主義席捲全歐：法國「七星詩社」（龍沙）、葡萄牙卡蒙斯、義大利塔索與英國斯賓塞、莎士比亞各自以民族語鑄造輝煌史詩與愛情十四行詩。',
      techniquesZh: '佩脫拉克體與莎士比亞體十四行詩、人文主義自我覺醒、無韻五步抑揚格（Blank Verse）。',
      historyContextZh: '古登堡活字印刷術普及、古典希臘羅馬典籍重現與大航海時代。',
      sampleLineZh: '「我能否將你比作夏日？你比夏日更溫柔可愛。」（莎士比亞）',
      keywords: ['佩脫拉克', '莎士比亞', '龍沙', '卡蒙斯', '塔索', '斯賓塞', '文藝復興', '七星詩社'],
      relations: [
        { target: 'metaphysical_poets', type: 'rebel', noteZh: '十七世紀初約翰·鄧恩與玄學派厭倦佩脫拉克式甜美套語，刻意用生硬口語、圓規與跳蚤等奇喻顛覆文藝復興情詩！' }
      ]
    },
    {
      id: 'metaphysical_poets',
      zh: '英國玄學派詩人（Metaphysical Poets）',
      en: 'English Metaphysical Poetry',
      region: 'europe',
      era: 'early_modern',
      yearStart: 1600, yearEnd: 1678,
      eraLabel: '十七世紀（1600–1678）',
      lat: 51.51, lon: -0.10, placeZh: '倫敦・劍橋・比默頓',
      coreThesisZh: '約翰·鄧恩、喬治·赫伯特、安德魯·馬維爾、亨利·沃恩將冷峻邏輯辯論、天文科學與熾熱愛欲信仰熔為一爐，以出人意表的「奇喻（Conceit）」和圖像詩震懾讀者。',
      techniquesZh: '玄學奇喻（如雙腳規比喻戀人靈魂）、戲劇化急促開篇、圖像詩（〈復活節的翅膀〉）。',
      historyContextZh: '哥白尼與伽利略科學革命動搖中世紀宇宙觀，英國宗教改革與內戰風雲激盪。',
      sampleLineZh: '「沒有人是一座孤島。」（鄧恩）／「愛迎接了我，可我的靈魂卻步退縮。」（赫伯特）',
      keywords: ['鄧恩', '喬治·赫伯特', '馬維爾', '玄學派', '本·瓊生'],
      relations: [
        { target: 'neoclassicism', type: 'rebel', noteZh: '德萊頓與塞繆爾·約翰遜批評玄學派過於晦澀怪誕，轉而擁抱清晰明快的奧古斯都新古典主義。' },
        { target: 'high_modernism', type: 'inherit', noteZh: '沉寂兩百年後，T.S. 艾略特於 1921 年名文〈玄學派詩人〉為鄧恩與赫伯特大翻案，奉「感性與知性的統一」為現代主義最高典範！' }
      ]
    },
    {
      id: 'spanish_baroque',
      zh: '西班牙黃金時代與巴洛克貢戈拉派',
      en: 'Spanish Golden Age & Baroque (Culteranismo)',
      region: 'europe',
      era: 'early_modern',
      yearStart: 1580, yearEnd: 1695,
      eraLabel: '西班牙黃金時代（16–17 世紀）',
      lat: 40.41, lon: -3.70, placeZh: '馬德里・科爾多瓦・墨西哥城',
      coreThesisZh: '貢戈拉以極度繁複華麗的隱喻與倒裝句創立「誇飾派（Culteranismo）」，克維多以犀利雙關創立「概念派（Conceptismo）」；墨西哥修女胡安娜更將巴洛克智性推向美洲高峰。',
      techniquesZh: '繁複神話隱喻、拉丁化倒裝句法、華麗聲色與虛空（Vanitas）哲思。',
      historyContextZh: '西班牙帝國由黃金頂峰轉向衰落，反宗教改革巴洛克藝術輝煌而充滿張力。',
      sampleLineZh: '「趁青春金髮勝過純金，盡情享受吧，終將化為塵土、煙霧與虛無。」',
      keywords: ['貢戈拉', '克維多', '胡安娜', '洛佩', '巴洛克'],
      relations: [
        { target: 'spanish_gen27', type: 'inherit', noteZh: '1927 年羅爾卡、阿爾貝蒂等年輕詩人為紀念貢戈拉逝世三百週年而結社，史稱「二七年代」，重新點燃西班牙現代隱喻革命！' }
      ]
    },
    {
      id: 'neoclassicism',
      zh: '歐洲新古典主義與啟蒙諷刺派',
      en: 'Neoclassicism & Augustan Satire',
      region: 'europe',
      era: 'early_modern',
      yearStart: 1660, yearEnd: 1785,
      eraLabel: '十七世紀後期至十八世紀（啟蒙時代）',
      lat: 51.51, lon: -0.12, placeZh: '倫敦・巴黎',
      coreThesisZh: '英國德萊頓、亞歷山大·蒲柏與法國布瓦洛推崇理性、秩序、清晰與克制，以精雕細琢的「英雄雙韻體」和仿史詩（Mock-Epic）犀利諷刺社會虛偽與文壇庸才。',
      techniquesZh: '英雄雙韻體（Heroic Couplet）、警句對偶、仿史詩諷刺、明晰格律。',
      historyContextZh: '英國王政復辟、牛頓科學理性時代與歐洲啟蒙運動。',
      sampleLineZh: '「偉大的才智確實與瘋狂為鄰。」（德萊頓）／「犯錯是人之常情，寬恕乃神聖之舉。」（蒲柏）',
      keywords: ['德萊頓', '蒲柏', '伏爾泰', '新古典', '啟蒙', 'A.D. 霍普'],
      relations: [
        { target: 'british_romanticism', type: 'rebel', noteZh: '華茲華斯與柯爾律治 1798 年發表《抒情歌謠集》，猛烈抨擊新古典主義過於理性人工，宣告浪漫主義革命爆發！' },
        { target: 'australia_modern_poetry', type: 'inherit', noteZh: '二十世紀澳洲詩人 A.D. 霍普在自由詩浪潮中逆流而上，復興德萊頓與蒲柏的新古典諷刺格律。' }
      ]
    },
    {
      id: 'sturm_und_drang',
      zh: '德國狂飆突進與魏瑪古典主義',
      en: 'Sturm und Drang & Weimar Classicism',
      region: 'europe',
      era: 'romantic_19c',
      yearStart: 1767, yearEnd: 1832,
      eraLabel: '18 世紀後期–19 世紀初',
      lat: 50.98, lon: 11.33, placeZh: '法蘭克福・魏瑪・耶拿',
      coreThesisZh: '青年歌德與席勒以「狂飆突進」高舉天才、激情與反抗封建教條的大旗；成熟期轉入「魏瑪古典主義」，追求古希臘「高貴的單純與靜穆的偉大」和諧境界。',
      techniquesZh: '民謠體敘事詩、激情獨白、古典與現代融合的哲理詩劇（《浮士德》）。',
      historyContextZh: '德意志邦國林立、法國大革命衝擊與德意志民族文化覺醒。',
      sampleLineZh: '「永恆的女性，引領我們飛升。」（歌德《浮士德》）',
      keywords: ['歌德', '席勒', '狂飆突進', '魏瑪'],
      relations: [
        { target: 'german_romanticism', type: 'inherit', noteZh: '荷爾德林、諾瓦利斯與海涅在歌德巨影下進一步擁抱無限渴望、藍花象徵與民間奇幻，開啟德國浪漫主義。' },
        { target: 'may_fourth_new_poetry', type: 'fusion', noteZh: '郭沫若翻譯《少年維特的煩惱》與《浮士德》，將狂飆突進的叛逆激情注入五四新詩。' }
      ]
    },
    {
      id: 'british_romanticism',
      zh: '英國浪漫主義（湖畔詩人與革命三傑）',
      en: 'British Romanticism',
      region: 'europe',
      era: 'romantic_19c',
      yearStart: 1789, yearEnd: 1837,
      eraLabel: '1789–1837',
      lat: 54.46, lon: -3.08, placeZh: '英國湖區・倫敦・羅馬',
      coreThesisZh: '布萊克、華茲華斯、柯爾律治（「湖畔詩人」）與第二代拜倫、雪萊、濟慈崇尚自然神性、兒童純真、想像力至上與反抗暴政的自由精神，徹底解放西方抒情詩。',
      techniquesZh: '自然日常語言、崇高感（Sublime）、頌歌（Ode）、拜倫式叛逆英雄。',
      historyContextZh: '法國大革命浪潮、工業革命早期對田園的衝擊。',
      sampleLineZh: '「冬天來了，春天還會遠嗎？」（雪萊）／「美即是真，真即是美。」（濟慈）',
      keywords: ['華茲華斯', '柯爾律治', '拜倫', '雪萊', '濟慈', '布萊克', '伯恩斯', '浪漫主義'],
      relations: [
        { target: 'american_transcendentalism', type: 'inherit', noteZh: '愛默生與梭羅吸收柯爾律治與華茲華斯的自然神性哲學，在美國新英格蘭點燃超驗主義之火。' },
        { target: 'french_parnassianism', type: 'rebel', noteZh: '十九世紀中葉法國帕納斯派厭倦浪漫主義過度濫情，提出冷靜客觀的「為藝術而藝術」。' }
      ]
    },
    {
      id: 'german_romanticism',
      zh: '德國與歐洲大陸浪漫主義',
      en: 'German & Continental Romanticism',
      region: 'europe',
      era: 'romantic_19c',
      yearStart: 1795, yearEnd: 1856,
      eraLabel: '19 世紀前半',
      lat: 50.93, lon: 11.59, placeZh: '耶拿・海德堡・巴黎・聖彼得堡',
      coreThesisZh: '德國荷爾德林、諾瓦利斯、海涅，法國雨果、奈瓦爾，義大利萊奧帕爾迪，波蘭密茨凱維奇與俄國普希金、萊蒙托夫，將無限渴望（Sehnsucht）、民族自由解放與幽暗夢境推向全歐高峰。',
      techniquesZh: '藍花象徵、民間傳說與歌謠、浪漫反諷、民族史詩。',
      historyContextZh: '拿破崙戰爭後的歐洲民族主義覺醒與 1848 年革命浪潮。',
      sampleLineZh: '「人充滿勞績，但還詩意地棲居在這片大地上。」（荷爾德林）',
      keywords: ['荷爾德林', '海涅', '諾瓦利斯', '雨果', '奈瓦爾', '普希金', '萊蒙托夫', '萊奧帕爾迪', '密茨凱維奇', '裴多菲'],
      relations: [
        { target: 'french_symbolism', type: 'inherit', noteZh: '熱拉爾·德·奈瓦爾的夢境幻覺與德國浪漫派神祕通感，直接為波特萊爾與象徵主義打開大門。' },
        { target: 'surrealism', type: 'inherit', noteZh: '布勒東在《超現實主義宣言》中明確尊奉奈瓦爾與德國浪漫派為夢境書寫先祖！' }
      ]
    },
    {
      id: 'victorian_pre_raphaelite',
      zh: '維多利亞詩壇與拉斐爾前派',
      en: 'Victorian Poetry & Pre-Raphaelite Brotherhood',
      region: 'europe',
      era: 'romantic_19c',
      yearStart: 1837, yearEnd: 1901,
      eraLabel: '維多利亞時代（1837–1901）',
      lat: 51.51, lon: -0.13, placeZh: '倫敦・牛津・佛羅倫斯',
      coreThesisZh: '丁尼生、羅伯特與伊麗莎白·巴雷特·勃朗寧、馬修·阿諾德、克里斯蒂娜·羅塞蒂在工業帝國與達爾文信仰危機間，發展出戲劇獨白（Dramatic Monologue）、現代悲歌與拉斐爾前派的華麗中世紀繪畫感。',
      techniquesZh: '戲劇獨白、繁複敘事感官、信仰危機悲歌、跳躍節奏（霍普金斯）。',
      historyContextZh: '大英帝國鼎盛、工業化都市危機、達爾文《物種起源》與女權覺醒。',
      sampleLineZh: '「讓我數一數我有多愛你。」（勃朗寧夫人）／「我們置身於昏暗平原。」（阿諾德）',
      keywords: ['丁尼生', '勃朗寧', '阿諾德', '羅塞蒂', '霍普金斯', '維多利亞', '拉斐爾前派'],
      relations: [
        { target: 'high_modernism', type: 'inherit', noteZh: '勃朗寧的「戲劇獨白」直接啟發 T.S. 艾略特〈普魯弗洛克的情歌〉，而阿諾德〈多佛海灘〉預示了《荒原》的精神荒漠！' }
      ]
    },
    {
      id: 'french_parnassianism',
      zh: '法國帕納斯派（高蹈派）',
      en: 'French Parnassianism',
      region: 'europe',
      era: 'romantic_19c',
      yearStart: 1852, yearEnd: 1876,
      eraLabel: '19 世紀中後期（1852–1876）',
      lat: 48.85, lon: 2.35, placeZh: '巴黎',
      coreThesisZh: '戈蒂耶、勒孔特·德·李勒提出「為藝術而藝術」（L’art pour l’art），反對浪漫派過度宣洩個人感傷，追求如希臘大理石雕像般冷靜客觀、精雕細琢的形式美。',
      techniquesZh: '冷峻客觀描寫、雕塑感視覺、完美格律押韻。',
      historyContextZh: '法國第二帝國與實證主義興起，詩人試圖以純粹美學抵禦庸俗中產商業文化。',
      sampleLineZh: '「雕塑、銼磨、鑿刻，讓漂浮的夢凝結於堅硬的石塊！」（戈蒂耶）',
      keywords: ['帕納斯', '高蹈派', '戈蒂耶', '卡爾杜奇'],
      relations: [
        { target: 'french_symbolism', type: 'rebel', noteZh: '魏爾倫、蘭波與馬拉美反對帕納斯派的冰冷雕琢，喊出「音樂高於一切」，從客觀描繪轉向內在夢境象徵！' },
        { target: 'latin_american_modernismo', type: 'fusion', noteZh: '尼加拉瓜詩人魯本·達里奧將法國帕納斯派的華麗雕塑感與象徵派音樂性融合，引爆拉丁美洲「現代主義（Modernismo）」！' }
      ]
    },
    {
      id: 'french_symbolism',
      zh: '法國象徵主義（Symbolism）',
      en: 'French Symbolism',
      region: 'europe',
      era: 'romantic_19c',
      yearStart: 1857, yearEnd: 1900,
      eraLabel: '1857–19 世紀末',
      lat: 48.85, lon: 2.34, placeZh: '巴黎左岸',
      coreThesisZh: '全球現代詩歌的總震源！由波特萊爾《惡之華》開啟，魏爾倫、蘭波、馬拉美、瓦雷里接棒，主張詩不是直接「命名」事物，而是以通感（契合）、音樂性與暗示喚起潛意識與神秘真理。',
      techniquesZh: '通感聯覺（Correspondances）、暗示取代直述、自由詩早期實驗、純詩探索。',
      historyContextZh: '現代工業大都會巴黎成形，波希米亞反叛者直面都市異化與「審醜」。',
      sampleLineZh: '「香味、色彩和聲音彼此呼應。」（波特萊爾）／「我就是他者。」（蘭波）',
      keywords: ['波特萊爾', '蘭波', '魏爾倫', '馬拉美', '瓦雷里', '象徵主義'],
      relations: [
        { target: 'high_modernism', type: 'inherit', noteZh: '艾略特、葉慈、里爾克與龐德皆直接站在法國象徵主義肩膀上，塑造二十世紀全球現代主義。' },
        { target: 'china_modernist_30s', type: 'fusion', noteZh: '戴望舒、李金髮與卞之琳將法國象徵派引入中國，催生三十年代現代派。' },
        { target: 'russian_silver_age', type: 'fusion', noteZh: '布洛克等俄國象徵派深受法國象徵主義洗禮，並激發反叛者創立俄國阿克梅派。' }
      ]
    },
    {
      id: 'decadence_aestheticism',
      zh: '世紀末唯美與頹廢派（Decadentism）',
      en: 'Fin-de-Siècle Decadence & Aestheticism',
      region: 'europe',
      era: 'romantic_19c',
      yearStart: 1880, yearEnd: 1910,
      eraLabel: '19 世紀末（Fin-de-Siècle）',
      lat: 45.43, lon: 12.33, placeZh: '威尼斯・倫敦・巴黎・維也納',
      coreThesisZh: '英國王爾德、義大利鄧南遮、奧地利霍夫曼斯塔爾在世紀末以極致感官奢華、語音音樂性與反中產道德的姿態歌頌純粹美與衰敗的奇異魅力。',
      techniquesZh: '華麗擬聲音樂性、極致感官通感、反功利唯美宣言。',
      historyContextZh: '一戰前歐洲帝國的最後華美黃昏與工業資產階級價值的危機。',
      sampleLineZh: '「我聽見更嶄新的話語，由遠方的雨滴與綠葉娓娓道來。」（鄧南遮）',
      keywords: ['王爾德', '鄧南遮', '唯美', '頹廢派'],
      relations: [
        { target: 'italian_hermeticism', type: 'rebel', noteZh: '義大利二十世紀初翁加雷蒂、蒙塔萊等「隱逸派」反撥鄧南遮的華麗浮誇，轉向極簡冷峻的孤獨微光。' }
      ]
    },
    {
      id: 'russian_silver_age',
      zh: '俄國白銀時代（阿克梅派與俄國未來派）',
      en: 'Russian Silver Age (Acmeism & Futurism)',
      region: 'europe',
      era: 'modern_early20c',
      yearStart: 1895, yearEnd: 1930,
      eraLabel: '1895–1930',
      lat: 59.93, lon: 30.33, placeZh: '聖彼得堡・莫斯科',
      coreThesisZh: '俄國詩歌繼普希金「黃金時代」後的另一巔峰：阿赫瑪托娃、曼德爾施塔姆創立「阿克梅派（Acmeism）」，以澄澈具體的「世界文化鄉愁」對抗神秘象徵；馬雅可夫斯基則以「階梯詩」點燃未來派革命吼聲，茨維塔耶娃與帕斯捷爾納克更獨領風騷。',
      techniquesZh: '阿克梅派清晰建築感意象、未來派階梯分行與街頭爆裂音響。',
      historyContextZh: '沙皇覆滅、1917 十月革命與蘇聯初期的劇烈動盪與肅反悲劇。',
      sampleLineZh: '「我渴望世界文化。」（曼德爾施塔姆）／「在歷史的黑夜裡以記憶守護詩行。」',
      keywords: ['阿赫瑪托娃', '曼德爾施塔姆', '茨維塔耶娃', '馬雅可夫斯基', '帕斯捷爾納克', '布洛克', '阿克梅', '白銀時代'],
      relations: [
        { target: 'french_symbolism', type: 'rebel', noteZh: '阿克梅派明確反叛俄國象徵派的雲霧迷離，主張「玫瑰就是玫瑰，不是神秘彼岸的符號」！' },
        { target: 'central_europe_witness', type: 'inherit', noteZh: '戰後布羅茨基與中東歐見證詩人（米沃什、辛波絲卡）承襲曼德爾施塔姆在極權下守護語言尊嚴的精神。' }
      ]
    },
    {
      id: 'expressionism_dada',
      zh: '表現主義與達達主義（Expressionism & Dada）',
      en: 'German Expressionism & Dadaism',
      region: 'europe',
      era: 'modern_early20c',
      yearStart: 1910, yearEnd: 1924,
      eraLabel: '一戰前後（1910–1924）',
      lat: 47.37, lon: 8.54, placeZh: '柏林・維也納・蘇黎世',
      coreThesisZh: '特拉克爾、戈特弗里德·貝恩等德語表現主義以強烈扭曲的色彩與末日幻象吶喊大戰恐懼；蘇黎世伏爾泰酒館的達達主義（查拉、巴爾）則以荒誕拼貼與聲音詩徹底爆破理性戰爭文明。',
      techniquesZh: '強烈主觀色彩扭曲、反邏輯剪貼詩、無意義聲音詩（Sound Poetry）。',
      historyContextZh: '第一次世界大戰壕溝屠殺徹底粉碎歐洲啟蒙理性神話。',
      sampleLineZh: '「拿一份報紙，剪下每一個詞放進袋子搖勻，倒出來就是一首達達詩。」（查拉）',
      keywords: ['表現主義', '達達', '特拉克爾', '策蘭', '薩克斯'],
      relations: [
        { target: 'surrealism', type: 'inherit', noteZh: '達達主義在巴黎的瓦解直接孕育了安德烈·布勒東的「超現實主義」，從單純破壞轉向開掘潛意識夢境！' }
      ]
    },
    {
      id: 'surrealism',
      zh: '法國超現實主義（Surrealism）',
      en: 'French Surrealism',
      region: 'europe',
      era: 'modern_early20c',
      yearStart: 1924, yearEnd: 1966,
      eraLabel: '1924–20 世紀中葉',
      lat: 48.86, lon: 2.34, placeZh: '巴黎',
      coreThesisZh: '安德烈·布勒東於 1924 年發表《超現實主義宣言》，聯手阿拉貢、艾呂雅、勒內·夏爾，結合佛洛伊德潛意識學說，主張透過「自動書寫（Automatic Writing）」與夢境奇異並置解放人類想像力。',
      techniquesZh: '自動書寫、毫不相干意象碰撞出靈光、夢境與無意識聯想。',
      historyContextZh: '兩次世界大戰之間對資產階級理性與法西斯專制的全面反叛。',
      sampleLineZh: '「美將是痙攣性的，否則便不復存在。」（布勒東）／「地球像橘子一樣藍。」（艾呂雅）',
      keywords: ['布勒東', '阿拉貢', '艾呂雅', '超現實', '聖約翰·佩斯'],
      relations: [
        { target: 'latin_american_avantgarde', type: 'fusion', noteZh: '拉美詩人聶魯達、帕斯、巴列霍與塞澤爾吸收超現實主義的無意識洪流，熔鑄出充滿拉美土地與魔幻能量的現代史詩！' },
        { target: 'negritude_africa', type: 'fusion', noteZh: '馬丁尼克詩人艾梅·塞澤爾把超現實主義武器化，與布勒東結為摯友並創立反殖民「黑人精神運動」！' },
        { target: 'taiwan_modern_schools', type: 'fusion', noteZh: '1950–60 年代台灣創世紀詩社（洛夫、商禽）引進超現實主義，震動整個華語現代詩壇。' }
      ]
    },
    {
      id: 'spanish_gen27',
      zh: '西班牙「二七年代」（Generation of ’27）',
      en: 'Spanish Generation of ’27',
      region: 'europe',
      era: 'modern_early20c',
      yearStart: 1923, yearEnd: 1939,
      eraLabel: '1923–1939',
      lat: 40.42, lon: -3.70, placeZh: '馬德里・塞維亞・格拉納達',
      coreThesisZh: '羅爾卡、阿萊桑德雷、塞爾努達、阿爾貝蒂、吉倫與年輕一輩的米格爾·埃爾南德斯，將西班牙安達盧西亞吉普賽民謠「靈氣（Duende）」、貢戈拉巴洛克隱喻與巴黎超現實前衛完美結合，鑄就西班牙現代白銀時代。',
      techniquesZh: '民間謠曲與超現實隱喻融合、死亡與月亮象徵、音樂性節奏。',
      historyContextZh: '西班牙第二共和國文化黃金期，卻在 1936–1939 西班牙內戰中遭佛朗哥政權重創流散。',
      sampleLineZh: '「綠啊，我多麼愛你這綠色。」（羅爾卡）',
      keywords: ['羅爾卡', '埃爾南德斯', '馬查多', '希梅內斯', '二七年代'],
      relations: [
        { target: 'latin_american_avantgarde', type: 'fusion', noteZh: '羅爾卡與智利聶魯達、古巴紀廉結成跨大西洋生死之交，共同塑造二十世紀西語詩歌黃金聯盟！' }
      ]
    },
    {
      id: 'italian_hermeticism',
      zh: '義大利隱逸派（Hermeticism）',
      en: 'Italian Hermeticism (Ermetismo)',
      region: 'europe',
      era: 'modern_early20c',
      yearStart: 1916, yearEnd: 1950,
      eraLabel: '一戰至戰後初期（1916–1950）',
      lat: 43.77, lon: 11.25, placeZh: '佛羅倫斯・熱那亞・米蘭',
      coreThesisZh: '翁加雷蒂、蒙塔萊、誇西莫多面對法西斯宣傳語彙的污染，將詩歌壓縮至極度純粹、冷峻孤獨的隻字片語，以艱澀深邃的「封閉式」純詩守護語言不被政治玷污。',
      techniquesZh: '極簡短行（如翁加雷蒂兩行名詩〈早晨〉）、物象客觀對應、反修辭煽情。',
      historyContextZh: '一戰伊松佐河壕溝創傷與墨索里尼法西斯獨裁統治下的沉默抗拒。',
      sampleLineZh: '「我被無限所照亮。」（翁加雷蒂〈早晨〉全詩）',
      keywords: ['蒙塔萊', '翁加雷蒂', '誇西莫多', '隱逸派'],
      relations: [
        { target: 'french_symbolism', type: 'inherit', noteZh: '隱逸派上承馬拉美的純詩追求，卻剝離華麗裝飾，成為抵抗法西斯噪音的極簡堡壘。' }
      ]
    },
    {
      id: 'central_europe_witness',
      zh: '中東歐戰後見證與反諷詩派',
      en: 'Central & Eastern European Witness Poetry',
      region: 'europe',
      era: 'postwar_contemporary',
      yearStart: 1945, yearEnd: 2012,
      eraLabel: '1945–21 世紀初',
      lat: 50.06, lon: 19.94, placeZh: '克拉科夫・布拉格・維也納',
      coreThesisZh: '波蘭辛波絲卡、米沃什、赫伯特、扎加耶夫斯基，捷克塞弗爾特與德語流亡詩人策蘭、薩克斯，在納粹集中營與冷戰極權的歷史夾縫中，以冷靜反諷、日常細察與哲學清醒見證人性尊嚴。',
      techniquesZh: '冷靜反諷、去英雄化日常視角、歷史創傷見證、精準哲學提問。',
      historyContextZh: '二戰奧斯威辛浩劫、華沙廢墟、布拉格之春與鐵幕冷戰。',
      sampleLineZh: '「我偏愛寫詩的荒謬，勝過不寫詩的荒謬。」（辛波絲卡）',
      keywords: ['辛波絲卡', '米沃什', '塞弗爾特', '策蘭', '薩克斯', '布羅茨基', '赫伯特', '中東歐'],
      relations: [
        { target: 'misty_poets', type: 'fusion', noteZh: '1990 年代以來辛波絲卡與米沃什在華語世界廣為譯介，成為當代華語詩人反抗煽情、追求冷靜反諷的重要導師！' }
      ]
    },

    // ════════════════════════════════════════════════════════════════════════
    // 五、美洲、中東、南亞、非洲與大洋洲流派（16 個）
    // ════════════════════════════════════════════════════════════════════════
    {
      id: 'american_transcendentalism',
      zh: '美國超驗主義與民主自由詩（愛默生・惠特曼・狄金森）',
      en: 'American Transcendentalism & Free Verse',
      region: 'americas',
      era: 'romantic_19c',
      yearStart: 1836, yearEnd: 1892,
      eraLabel: '19 世紀中後期（1836–1892）',
      lat: 42.46, lon: -71.35, placeZh: '麻薩諸塞康科德・紐約布魯克林',
      coreThesisZh: '愛默生《論自然》與《自立》宣告美國精神獨立；惠特曼《草葉集》以排山倒海的自由詩長句高唱民主、身體與宇宙萬物；狄金森則在閣樓以破折號與極簡奇喻開掘靈魂深淵，共同奠定美國現代詩雙柱。',
      techniquesZh: '自由詩（Free Verse）革命、排比目錄式長句、破折號壓縮隱喻。',
      historyContextZh: '美國擺脫歐洲文化附庸、西進運動與南北戰爭廢奴時代。',
      sampleLineZh: '「我遼闊廣大，我包羅萬象。」（惠特曼）／「因為我無法為死神停步，他便仁慈地為我停下。」（狄金森）',
      keywords: ['愛默生', '惠特曼', '狄金森', '梭羅', '超驗主義', '朗費羅', '愛倫·坡'],
      relations: [
        { target: 'beat_generation', type: 'inherit', noteZh: '一百年後金斯堡〈嚎叫〉的奔流長句與反體制自由靈魂，正是惠特曼《草葉集》的二十世紀搖滾回聲！' },
        { target: 'latin_american_avantgarde', type: 'fusion', noteZh: '聶魯達《漫歌》以美洲大陸山川萬物為歌頌對象，明確向惠特曼的民主史詩致敬！' }
      ]
    },
    {
      id: 'imagism',
      zh: '英美意象派（Imagism）',
      en: 'Anglo-American Imagism',
      region: 'americas',
      era: 'modern_early20c',
      yearStart: 1912, yearEnd: 1917,
      eraLabel: '1912–1917',
      lat: 51.52, lon: -0.13, placeZh: '倫敦・芝加哥',
      coreThesisZh: '艾茲拉·龐德、H.D.（希爾達·杜立德）、威廉·卡洛斯·威廉斯、艾美·羅威爾發起短暫卻影響深遠的語言瘦身革命：提出「直接呈現事物」「絕不使用無助於呈現的多餘字眼」「依樂句而非節拍器譜寫節奏」。',
      techniquesZh: '極簡硬朗意象、視覺並置（Superposition）、日常物象（紅色獨輪車）。',
      historyContextZh: '歐美現代主義前夜，透過翻譯中國唐詩與日本俳句打破維多利亞冗長說教。',
      sampleLineZh: '「人群中這些面孔幽靈般顯現；濕漉漉黑色枝條上的花瓣。」（龐德）',
      keywords: ['龐德', 'H.D.', '威廉斯', '意象派', 'Imagism'],
      relations: [
        { target: 'high_modernism', type: 'inherit', noteZh: '意象派的精準語言鍛造直接為艾略特、史蒂文斯與哈特·克萊恩的高現代主義奠定技術基礎。' },
        { target: 'may_fourth_new_poetry', type: 'fusion', noteZh: '胡適留美期間正逢意象派熱潮，其「文學改良芻議」八不主義（不用典、去濫調、重具體）即深受意象派啟發！' }
      ]
    },
    {
      id: 'high_modernism',
      zh: '英美高現代主義（High Modernism）',
      en: 'Anglo-American High Modernism',
      region: 'americas',
      era: 'modern_early20c',
      yearStart: 1915, yearEnd: 1945,
      eraLabel: '1915–1945',
      lat: 51.51, lon: -0.12, placeZh: '倫敦・紐約・巴黎',
      coreThesisZh: 'T.S. 艾略特《荒原》、葉慈、龐德《詩章》、華萊士·史蒂文斯、哈特·克萊恩《橋》與瑪麗安·摩爾，以多語拼貼、神話結構、客觀對應物與斷裂蒙太奇描繪一戰後西方文明的廢墟與精神追尋。',
      techniquesZh: '神話法、跨文化多語拼貼、客觀對應物（Objective Correlative）、非個人化理論。',
      historyContextZh: '第一次世界大戰浩劫、大蕭條與現代工業都市的疏離感。',
      sampleLineZh: '「四月是最殘忍的季節，從死去的土地培育丁香。」（艾略特《荒原》）',
      keywords: ['艾略特', '葉慈', '龐德', '史蒂文斯', '哈特·克萊恩', '奧登', '弗羅斯特', '現代主義'],
      relations: [
        { target: 'confessional_poetry', type: 'rebel', noteZh: '戰後羅伯特·洛威爾、貝里曼與普拉斯厭倦艾略特冷靜克制的「非個人化面具」，撕開傷口開創赤裸直白的「自白派」！' },
        { target: 'beat_generation', type: 'rebel', noteZh: '垮掉的一代痛批現代主義學院派過於精英晦澀，把詩歌從大學講堂拉回爵士酒吧與公路！' }
      ]
    },
    {
      id: 'harlem_renaissance',
      zh: '哈林文藝復興（Harlem Renaissance）',
      en: 'Harlem Renaissance',
      region: 'americas',
      era: 'modern_early20c',
      yearStart: 1918, yearEnd: 1935,
      eraLabel: '1920–1930 年代初',
      lat: 40.81, lon: -73.95, placeZh: '紐約哈林區',
      coreThesisZh: '蘭斯頓·休斯、克勞德·麥凱、康蒂·卡倫等非裔美國詩人以爵士樂與藍調（Blues）節奏入詩，驕傲宣告黑人文化尊嚴、追尋「被推遲的夢想」，徹底改寫美國文學版圖。',
      techniquesZh: '爵士與藍調切分節奏、黑人口語歌謠、種族平權吶喊。',
      historyContextZh: '美國非裔大遷徙匯聚紐約哈林區，爵士時代與反種族隔離民權先聲。',
      sampleLineZh: '「一個被推遲的夢想會怎樣？它會像烈日下的葡萄乾一樣乾癟嗎？」（休斯）',
      keywords: ['休斯', '哈林', '安吉洛', '爵士'],
      relations: [
        { target: 'negritude_africa', type: 'fusion', noteZh: '哈林文藝復興詩作傳到巴黎，直接點燃桑戈爾與塞澤爾發起法語非裔「黑人精神運動（Négritude）」！' },
        { target: 'beat_generation', type: 'inherit', noteZh: '休斯的爵士即興朗誦詩（Jazz Poetry）為五十年代垮掉的一代和當代說唱（Hip-Hop）詩學奠基！' }
      ]
    },
    {
      id: 'latin_american_modernismo',
      zh: '拉美現代主義（Modernismo）',
      en: 'Latin American Modernismo',
      region: 'americas',
      era: 'romantic_19c',
      yearStart: 1888, yearEnd: 1916,
      eraLabel: '1888–1916',
      lat: 12.13, lon: -86.25, placeZh: '馬那瓜・布宜諾斯艾利斯・哈瓦那',
      coreThesisZh: '西語世界首個由拉丁美洲反向引領西班牙母國的偉大文學運動！由尼加拉瓜魯本·達里奧《藍》（1888）與古巴何塞·馬蒂開創，融合法國象徵與帕納斯音樂美，解放西班牙語百年格律。',
      techniquesZh: '天鵝與藍寶石華麗意象、大膽革新西語音步、世界主義美學。',
      historyContextZh: '拉美各國獨立後的文化自信覺醒與對抗美國擴張的拉美認同。',
      sampleLineZh: '「青春，神聖的寶藏，你一去不復返！」（達里奧）',
      keywords: ['達里奧', '何塞·馬蒂', '米斯特拉爾', '拉美現代主義'],
      relations: [
        { target: 'latin_american_avantgarde', type: 'rebel', noteZh: '二十世紀二十年代聶魯達、巴列霍與巴西班德拉告別達里奧優雅的天鵝，轉向泥土、血肉與前衛革命！' }
      ]
    },
    {
      id: 'latin_american_avantgarde',
      zh: '拉美前衛與魔幻大陸詩潮',
      en: 'Latin American Avant-Garde & Continental Epic',
      region: 'americas',
      era: 'modern_early20c',
      yearStart: 1922, yearEnd: 1985,
      eraLabel: '1922–1980 年代',
      lat: -33.45, lon: -70.66, placeZh: '聖地牙哥・利馬・墨西哥城・里約熱內盧',
      coreThesisZh: '智利聶魯達、米斯特拉爾，秘魯巴列霍，墨西哥帕斯，古巴紀廉，阿根廷博爾赫斯，以及巴西「現代藝術週」曼努埃爾·班德拉與塞西莉亞·梅雷萊斯，以磅礴大地史詩、非裔古巴節奏與哲學迷宮令拉美詩歌站上世界巔峰。',
      techniquesZh: '美洲大地史詩、非裔頌歌節奏（Son）、時間迷宮隱喻、日常平民口語。',
      historyContextZh: '拉美反獨裁、反殖民主義運動與本土印第安・非裔多元文化覺醒。',
      sampleLineZh: '「今夜我可以寫出最哀傷的詩篇。」（聶魯達）',
      keywords: ['聶魯達', '帕斯', '巴列霍', '博爾赫斯', '紀廉', '班德拉', '梅雷萊斯', '拉美'],
      relations: [
        { target: 'misty_poets', type: 'fusion', noteZh: '聶魯達、巴列霍與博爾赫斯的拉美魔幻意象跨越太平洋，成為八十年代中國朦朧詩與先鋒文學的精神導師。' }
      ]
    },
    {
      id: 'beat_generation',
      zh: '美國垮掉的一代（Beat Generation）',
      en: 'American Beat Generation',
      region: 'americas',
      era: 'postwar_contemporary',
      yearStart: 1955, yearEnd: 1969,
      eraLabel: '1950–1960 年代',
      lat: 37.79, lon: -122.40, placeZh: '舊金山（城市之光書店）・紐約格林威治村',
      coreThesisZh: '艾倫·金斯堡〈嚎叫〉、傑克·凱魯亞克、蓋瑞·施耐德、勞倫斯·費林蓋蒂反抗冷戰消費主義與保守體制，以爵士即興呼吸、街頭口語、東方禪宗與公路流浪精神掀翻戰後美國文化。',
      techniquesZh: '長呼吸口語排比、現場即興朗誦、禪宗山林精神、反審查直白書寫。',
      historyContextZh: '1950 年代美國麥卡錫主義冷戰壓抑與 1960 年代反越戰嬉皮運動前奏。',
      sampleLineZh: '「我看見我這一代最傑出的頭腦毀於瘋狂。」（金斯堡〈嚎叫〉）',
      keywords: ['金斯堡', '垮掉的一代', 'Beat', '凱魯亞克', '施耐德'],
      relations: [
        { target: 'ecopoetry_contemporary', type: 'inherit', noteZh: '蓋瑞·施耐德將寒山禪詩與美洲原住民自然觀結合，直接開啟當代「生態詩學」先聲！' }
      ]
    },
    {
      id: 'confessional_poetry',
      zh: '美國自白派詩歌（Confessional Poetry）',
      en: 'American Confessional Poetry',
      region: 'americas',
      era: 'postwar_contemporary',
      yearStart: 1959, yearEnd: 1974,
      eraLabel: '1959–1970 年代初',
      lat: 42.36, lon: -71.06, placeZh: '波士頓・明尼阿波利斯',
      coreThesisZh: '羅伯特·洛威爾《人生研究》（1959）、西爾維亞·普拉斯《愛麗兒》、約翰·貝里曼《夢歌》、安·塞克斯頓打破「詩歌應保持客觀距離」的現代主義鐵律，以驚人坦誠與藝術控制力直面家族創傷、精神崩潰與女性壓抑。',
      techniquesZh: '第一人稱赤裸剖析、戲劇化分裂自我（如貝里曼的「亨利」）、尖銳日常意象。',
      historyContextZh: '戰後美國郊區中產階級繁榮背後的心理焦慮與第二波女性主義萌芽。',
      sampleLineZh: '「生活，朋友們，真是件無聊透頂的事。我們不該說這樣的話。」（貝里曼）',
      keywords: ['普拉斯', '貝里曼', '洛威爾', '塞克斯頓', '自白派', 'Confessional'],
      relations: [
        { target: 'ecopoetry_contemporary', type: 'rebel', noteZh: '七十年代後生態詩學與語言詩派嘗試走出過度內向的個人創傷，重新連結自然萬物與公共語言結構。' }
      ]
    },
    {
      id: 'new_york_school',
      zh: '紐約派與黑山詩派（New York & Black Mountain）',
      en: 'New York School & Black Mountain Poets',
      region: 'americas',
      era: 'postwar_contemporary',
      yearStart: 1950, yearEnd: 1985,
      eraLabel: '1950–1980 年代',
      lat: 40.73, lon: -74.00, placeZh: '紐約曼哈頓・北卡羅來納黑山學院',
      coreThesisZh: '法蘭克·奧哈拉、約翰·阿什伯利與抽象表現主義畫家同遊曼哈頓，以機智、輕盈、電影感十足的「午餐詩」捕捉紐約街頭瞬間；查爾斯·奧爾森「黑山詩派」則提出「投射詩（Projective Verse）」，讓排版與呼吸合而為一。',
      techniquesZh: '「我做這個我做那個」即時漫遊詩、與現代繪畫跨界、開放版面呼吸排版。',
      historyContextZh: '二戰後紐約取代巴黎成為世界現代藝術與波普文化中心。',
      sampleLineZh: '「步出美術館買一份三明治，在午後街角寫下整座城市的脈搏。」',
      keywords: ['阿什伯利', '奧哈拉', '紐約派', '黑山', '畢曉普'],
      relations: [
        { target: 'hong_kong_urban_poetry', type: 'fusion', noteZh: '香港詩人也斯借鑒紐約派的都市漫遊與日常細察，創造出極具本土味道的香港都市詩！' }
      ]
    },
    {
      id: 'ecopoetry_contemporary',
      zh: '當代生態詩學與自然冥想（Ecopoetry）',
      en: 'Contemporary Ecopoetry & Nature Poetics',
      region: 'americas',
      era: 'postwar_contemporary',
      yearStart: 1965, yearEnd: 2026,
      eraLabel: '1960 年代至今',
      lat: 20.88, lon: -156.33, placeZh: '夏威夷茂宜島・麻州・全球',
      coreThesisZh: 'W.S. 默溫、瑪麗·奧利弗、蓋瑞·施耐德與當代全球生態詩人超越傳統「把自然當背景」的田園觀，將森林、海洋、物種滅絕與人類世危機置於倫理核心，傾聽非人生命的沉默語言。',
      techniquesZh: '無標點流動呼吸（默溫）、細緻物種觀察、反人類中心主義倫理。',
      historyContextZh: '工業污染、氣候危機與全球環境保護運動覺醒。',
      sampleLineZh: '「在世界的最後一天，我要種下一棵樹。」（W.S. 默溫）',
      keywords: ['默溫', '奧利弗', '生態詩', 'Ecopoetry', '希尼'],
      relations: [
        { target: 'high_tang_pastoral', type: 'fusion', noteZh: 'W.S. 默溫與蓋瑞·施耐德皆醉心翻譯唐宋山水禪詩，把東方「天人合一」哲學化為二十一世紀生態詩學的靈魂！' }
      ]
    },
    {
      id: 'arabic_muallaqat',
      zh: '阿拉伯前伊斯蘭「懸詩」派（Mu’allaqat）',
      en: 'Pre-Islamic Arabic Mu’allaqat',
      region: 'mideast_south_asia',
      era: 'ancient',
      yearStart: 500, yearEnd: 630,
      eraLabel: '公元 6–7 世紀初',
      lat: 24.71, lon: 46.67, placeZh: '阿拉伯半島內志・麥加烏卡茲市集',
      coreThesisZh: '以「流浪之王」伊姆魯·蓋斯為首的七位沙漠騎士詩人，傳說其最傑出長詩以金字抄於錦緞懸掛麥加克爾白神殿，奠定阿拉伯古典長詩「卡西達（Qasida）」憑弔舊營、讚美駿馬與部落榮耀的千年範式。',
      techniquesZh: '單一尾韻貫穿全詩、憑弔沙漠遺址起興（Nasib）、極致沙漠動物與雷雨描寫。',
      historyContextZh: '前伊斯蘭時期（Jahiliyyah）阿拉伯半島部族遊牧文化與口傳詩歌競技盛會。',
      sampleLineZh: '「停下來吧，朋友，讓我們憑弔摯愛與沙丘間故居的遺跡！」（伊姆魯·蓋斯）',
      keywords: ['伊姆魯·蓋斯', '懸詩', '阿拉伯', '卡西達'],
      relations: [
        { target: 'arabic_golden_age', type: 'inherit', noteZh: '伊斯蘭黃金時代的巴格達與安達盧斯宮廷詩人，皆以〈懸詩〉為語言純潔度與音律的最高典範。' }
      ]
    },
    {
      id: 'arabic_golden_age',
      zh: '阿拉伯阿拔斯黃金時代與現代自由詩',
      en: 'Arabic Golden Age & Modern Arab Resistance',
      region: 'mideast_south_asia',
      era: 'medieval',
      yearStart: 750, yearEnd: 2026,
      eraLabel: '8 世紀至當代',
      lat: 33.31, lon: 44.36, placeZh: '巴格達・科爾多瓦・貝魯特・拉姆安拉',
      coreThesisZh: '阿拔斯王朝阿布·努瓦斯、穆塔納比、阿爾馬阿里以都市酒歌、哲理懷疑與格言驚豔中世紀；二十世紀巴勒斯坦達爾維什、敘利亞阿多尼斯與卡巴尼則打破千年單韻格律，將阿拉伯詩推向現代自由詩與流亡抗爭高峰。',
      techniquesZh: '阿拔斯酒歌與警句、安達盧斯多韻歌謠（Muwashshah）、現代流亡意象自由詩。',
      historyContextZh: '巴格達智慧宮黃金時代、安達盧斯多元文化及現代中東歷史動盪。',
      sampleLineZh: '「在這片土地上，存在著值得活下去的事物。」（達爾維什）',
      keywords: ['達爾維什', '阿多尼斯', '紀伯倫', '穆塔納比', '阿拉伯'],
      relations: [
        { target: 'provencal_troubadours', type: 'fusion', noteZh: '中世紀西班牙安達盧斯的阿拉伯宮廷歌謠跨越文化邊界，深刻影響南法普羅旺斯吟遊詩人！' }
      ]
    },
    {
      id: 'persian_sufi_poetry',
      zh: '波斯蘇菲神秘詩派與四行詩',
      en: 'Persian Sufi Mystical & Rubaiyat Tradition',
      region: 'mideast_south_asia',
      era: 'medieval',
      yearStart: 1000, yearEnd: 1492,
      eraLabel: '11–15 世紀',
      lat: 29.59, lon: 52.58, placeZh: '設拉子・內沙布爾・科尼亞',
      coreThesisZh: '菲爾多西《列王紀》鑄造民族史詩，奧瑪·海亞姆以《魯拜集》四行詩發出「及時行樂」的宇宙哲思；魯米、哈菲茲、薩迪則將美酒、薔薇、夜鶯與愛戀化為蘇菲神秘主義與神合一的靈魂狂喜。',
      techniquesZh: '格扎爾（Ghazal）抒情詩、魯拜四行詩（Rubaiyat）、美酒與愛人雙關神秘象徵。',
      historyContextZh: '波斯文化在塞爾柱至帖木兒時期繁花似錦，成為橫跨中亞、印度與奧斯曼的雅言。',
      sampleLineZh: '「傷口，正是光照進你內心的地方。」（魯米）',
      keywords: ['魯米', '哈菲茲', '海亞姆', '薩迪', '菲爾多西', '波斯', '蘇菲'],
      relations: [
        { target: 'sturm_und_drang', type: 'fusion', noteZh: '晚年歌德讀到哈菲茲譯本後驚為天人，寫下東西文明對話傑作《西東詩集》（West-östlicher Divan）！' },
        { target: 'american_transcendentalism', type: 'fusion', noteZh: '愛默生熱愛並翻譯哈菲茲與薩迪，把波斯神秘主義融入美國超驗主義哲學！' }
      ]
    },
    {
      id: 'bengal_renaissance',
      zh: '印度古典梵詩、虔誠運動與孟加拉文藝復興',
      en: 'Indian Classical, Bhakti & Bengal Renaissance',
      region: 'mideast_south_asia',
      era: 'modern_early20c',
      yearStart: 400, yearEnd: 1941,
      eraLabel: '古典至 20 世紀前半',
      lat: 22.57, lon: 88.36, placeZh: '烏賈因・瓦拉納西・加爾各答',
      coreThesisZh: '自迦梨陀娑《雲使》華麗梵語劇詩，經中世紀卡比爾、米拉拜打破種姓藩籬的「虔誠運動（Bhakti）」民歌，至二十世紀泰戈爾《吉檀迦利》融會印度奧義書與現代人文精神，成為首位亞洲諾貝爾文學獎得主。',
      techniquesZh: '梵語味論（Rasa）美學、虔誠派口語歌謠、散文詩靈性抒情。',
      historyContextZh: '印度古典笈多黃金期、反種姓改革運動與殖民時代孟加拉文化復興。',
      sampleLineZh: '「生如夏花之絢爛，死如秋葉之靜美。」（泰戈爾）',
      keywords: ['泰戈爾', '迦梨陀娑', '卡比爾', '印度', '孟加拉'],
      relations: [
        { target: 'may_fourth_new_poetry', type: 'fusion', noteZh: '泰戈爾《飛鳥集》與 1924 年訪華（徐志摩、林徽因全程陪同），直接點燃中國五四小詩熱潮！' },
        { target: 'high_modernism', type: 'fusion', noteZh: '愛爾蘭詩人葉慈為泰戈爾英文版《吉檀迦利》親筆作序，助其一舉摘下 1913 年諾貝爾文學獎！' }
      ]
    },
    {
      id: 'negritude_africa',
      zh: '非洲黑人精神運動（Négritude）與後殖民詩歌',
      en: 'Négritude & Postcolonial African-Caribbean Poetry',
      region: 'africa_oceania',
      era: 'postwar_contemporary',
      yearStart: 1934, yearEnd: 2026,
      eraLabel: '1934 至今',
      lat: 14.71, lon: -17.46, placeZh: '巴黎・達喀爾・法蘭西堡・聖露西亞',
      coreThesisZh: '塞內加爾桑戈爾、馬丁尼克塞澤爾在巴黎發起「黑人精神運動」，自豪重塑非洲與加勒比海文化主體；戰後索因卡、德里克·沃爾科特（《奧梅羅斯》）更將非洲口傳鼓點與歐洲史詩熔為輝煌的後殖民世界文學。',
      techniquesZh: '非洲口傳鼓點節奏、克里奧爾多語融合、反殖民史詩改寫。',
      historyContextZh: '二十世紀非洲與加勒比海去殖民化獨立浪潮。',
      sampleLineZh: '「沒有任何種族壟斷美、智慧與力量。」（塞澤爾）',
      keywords: ['塞澤爾', '桑戈爾', '沃爾科特', '索因卡', '黑人精神', '非洲', '加勒比'],
      relations: [
        { target: 'surrealism', type: 'fusion', noteZh: '塞澤爾借用超現實主義的語言爆發力，將其轉化為震撼殖民帝國的反抗詩學！' }
      ]
    },
    {
      id: 'australia_modern_poetry',
      zh: '澳洲與大洋洲現代詩派',
      en: 'Australian & Oceanic Modern Poetry',
      region: 'africa_oceania',
      era: 'postwar_contemporary',
      yearStart: 1930, yearEnd: 2026,
      eraLabel: '1930 至今',
      lat: -35.28, lon: 149.13, placeZh: '雪梨・坎培拉・紅土內陸',
      coreThesisZh: 'A.D. 霍普以犀利新古典諷刺剖析南半球孤絕大陸，朱迪思·賴特與萊斯·默里則以生態意識、農村原野與對原住民歷史的深刻省思，為大洋洲詩歌在英語世界開闢獨一無二的雄渾聲音。',
      techniquesZh: '新古典諷刺格律、紅土荒漠意象、南半球生態與原住民記憶。',
      historyContextZh: '澳洲從英帝國殖民地走向獨立多元文化與生態反思。',
      sampleLineZh: '「只因荒漠之中，仍可能走出先知。」（A.D. 霍普〈澳大利亞〉）',
      keywords: ['A.D. 霍普', '萊斯·默里', '澳洲', '大洋洲'],
      relations: [
        { target: 'neoclassicism', type: 'inherit', noteZh: 'A.D. 霍普繼承德萊頓與蒲柏的諷刺機鋒，用以冷峻審視現代澳洲與西方文明。' }
      ]
    }
  ];

  // Auto-generate reverse lookup index for fast interactive graph rendering
  const byId = Object.create(null);
  SCHOOLS.forEach(s => { byId[s.id] = s; });

  window.KOP_SCHOOLS_BANK = {
    version: '2026.12.15',
    regions: [
      { id: 'all', label: '🌐 全部地區 All Regions' },
      { id: 'china_classic', label: '🏯 中國古典（先秦至晚清）' },
      { id: 'sinophone_modern', label: '🌆 現當代華語與港澳台' },
      { id: 'east_asia', label: '⛩️ 東亞日韓' },
      { id: 'europe', label: '🏛️ 歐洲（古希臘至當代）' },
      { id: 'americas', label: '🗽 美洲（北美與拉美）' },
      { id: 'mideast_south_asia', label: '🕌 中東、波斯與南亞' },
      { id: 'africa_oceania', label: '🌍 非洲、加勒比與大洋洲' }
    ],
    eras: [
      { id: 'all', label: '⏳ 全部時代 All Eras' },
      { id: 'ancient', label: '🏺 上古至魏晉（前 11 世紀–5 世紀）' },
      { id: 'medieval', label: '📜 中古與唐宋元（6–14 世紀）' },
      { id: 'early_modern', label: '🎭 文藝復興與明清（14–18 世紀）' },
      { id: 'romantic_19c', label: '🌊 浪漫、維多利亞與晚清（18 世紀末–19 世紀）' },
      { id: 'modern_early20c', label: '⚡ 現代主義與戰間期（1900–1945）' },
      { id: 'postwar_contemporary', label: '🚀 戰後與當代（1945 至今）' }
    ],
    relationMeta: {
      inherit: { label: '繼承傳承', badge: '→ 繼承', color: '#38bdf8' },
      rebel:   { label: '反叛對立', badge: '⚡ 反叛', color: '#fb7185' },
      fusion:  { label: '跨界融合', badge: '✦ 跨文化融合', color: '#f59e0b' }
    },
    schools: SCHOOLS,
    byId
  };
})();
