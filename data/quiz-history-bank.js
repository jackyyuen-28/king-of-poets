/* ============================================================================
   THE KING OF POETS — 中外歷史與文學全方位問答題庫 (HISTORY & ERA QUIZ BANK)
   40 題精選深度歷史×詩歌專題題庫（涵蓋中國史、香港史、東亞史、歐美與世界史）
   ============================================================================ */
window.KOP_HISTORY_QUIZ_BANK = [
  // ── 中國與東亞歷史 × 詩歌專題（20 題）────────────────────────────────────
  {
    id: 'hist_cn_01',
    region: 'eastasia',
    eraTag: '戰國・楚秦爭霸 (前340–前278)',
    promptZh: '公元前 278 年，秦將白起攻破楚國郢都，哪位詩人悲憤懷石自沉汨羅江，並以《離騷》開創中國浪漫主義「楚辭」傳統？',
    hintZh: '他曾任楚國左徒與三閭大夫，亦是端午節龍舟與糉子習俗紀念的核心人物。',
    options: [
      { id: 'qu_yuan', labelZh: '屈原', sub: 'Qu Yuan · 戰國楚國' },
      { id: 'song_yu', labelZh: '宋玉', sub: 'Song Yu · 戰國楚國' },
      { id: 'jia_yi', labelZh: '賈誼', sub: 'Jia Yi · 西漢' },
      { id: 'cao_zhi', labelZh: '曹植', sub: 'Cao Zhi · 漢魏建安' }
    ],
    answerId: 'qu_yuan',
    poetId: 'qu_yuan',
    explainZh: '屈原主張聯齊抗秦卻遭讒言放逐，聞秦軍破郢後投汨羅江殉國，其《離騷》《九歌》與《詩經》並稱「風騷」，奠定中國兩千年詩學雙璧。'
  },
  {
    id: 'hist_cn_02',
    region: 'eastasia',
    eraTag: '東漢末年・建安風骨 (196–220)',
    promptZh: '東漢末年群雄割據、戰火連綿，哪位政治家兼詩人於赤壁大戰前夕橫槊賦詩，寫下「對酒當歌，人生幾何」與「周公吐哺，天下歸心」？',
    hintZh: '他是曹魏政權的奠基者，與兩位兒子合稱「三曹」。',
    options: [
      { id: 'cao_cao', labelZh: '曹操', sub: 'Cao Cao · 漢末建安' },
      { id: 'cao_pi', labelZh: '曹丕', sub: 'Cao Pi · 曹魏開國' },
      { id: 'wang_can', labelZh: '王粲', sub: 'Wang Can · 建安七子' },
      { id: 'ruan_ji', labelZh: '阮籍', sub: 'Ruan Ji · 竹林七賢' }
    ],
    answerId: 'cao_cao',
    poetId: 'cao_cao',
    explainZh: '曹操〈短歌行〉抒發亂世求賢若渴的雄心；他與曹丕、曹植及建安七子在戰亂中開創慷慨悲涼的「建安風骨」。'
  },
  {
    id: 'hist_cn_03',
    region: 'eastasia',
    eraTag: '東晉・門閥士族與隱逸 (365–427)',
    promptZh: '東晉末年政局動盪、門閥專權，哪位詩人因「不為五斗米折腰」辭去彭澤縣令，歸隱田園並寫下〈歸去來兮辭〉與〈桃花源記〉？',
    hintZh: '他自號「五柳先生」，被譽為中國田園詩鼻祖。',
    options: [
      { id: 'tao_yuanming', labelZh: '陶淵明', sub: 'Tao Yuanming · 東晉' },
      { id: 'xie_lingyun', labelZh: '謝靈運', sub: 'Xie Lingyun · 南朝宋' },
      { id: 'wang_wei', labelZh: '王維', sub: 'Wang Wei · 盛唐' },
      { id: 'meng_haoran', labelZh: '孟浩然', sub: 'Meng Haoran · 盛唐' }
    ],
    answerId: 'tao_yuanming',
    poetId: 'tao_yuanming',
    explainZh: '陶淵明在東晉與劉宋易代之際選擇躬耕隱居，〈桃花源記〉寄託了亂世中對和平平等社會的烏托邦理想。'
  },
  {
    id: 'hist_cn_04',
    region: 'eastasia',
    eraTag: '初唐・武周革命 (684)',
    promptZh: '公元 684 年徐敬業起兵反對武則天稱帝，哪位「初唐四傑」起草〈討武曌檄〉，令武則天讀到「一抔之土未乾，六尺之孤何託」時驚歎「宰相之過也」？',
    hintZh: '他七歲便寫出〈詠鵝〉，亦著有〈在獄詠蟬〉。',
    options: [
      { id: 'luo_binwang', labelZh: '駱賓王', sub: 'Luo Binwang · 初唐四傑' },
      { id: 'wang_bo', labelZh: '王勃', sub: 'Wang Bo · 初唐四傑' },
      { id: 'chen_ziang', labelZh: '陳子昂', sub: 'Chen Zi’ang · 初唐革新' },
      { id: 'zhang_jiuling', labelZh: '張九齡', sub: 'Zhang Jiuling · 盛唐名相' }
    ],
    answerId: 'luo_binwang',
    poetId: 'luo_binwang',
    explainZh: '駱賓王的〈代李敬業傳檄天下文〉氣勢排山倒海，連對手武則天都為其才華折服，責問宰相為何讓此等奇才流落民間。'
  },
  {
    id: 'hist_cn_05',
    region: 'eastasia',
    eraTag: '盛唐・開元盛世轉折 (736–755)',
    promptZh: '唐玄宗開元後期，哪位出身廣東韶關的賢相曾力諫勿重用李林甫與安祿山，預言安祿山必反，並留有「海上生明月，天涯共此時」千古名聯？',
    hintZh: '他曾主持開鑿梅關古道，連通嶺南與中原交通。',
    options: [
      { id: 'zhang_jiuling', labelZh: '張九齡', sub: 'Zhang Jiuling · 開元名相' },
      { id: 'li_bai', labelZh: '李白', sub: 'Li Bai · 詩仙' },
      { id: 'wang_changling', labelZh: '王昌齡', sub: 'Wang Changling · 七絕聖手' },
      { id: 'gao_shi', labelZh: '高適', sub: 'Gao Shi · 盛唐邊塞' }
    ],
    answerId: 'zhang_jiuling',
    poetId: 'zhang_jiuling',
    explainZh: '張九齡被罷相後，唐玄宗怠政重用李林甫與安祿山，終釀 755 年安史之亂；玄宗逃往蜀中時痛悔未聽張九齡忠諫。'
  },
  {
    id: 'hist_cn_06',
    region: 'eastasia',
    eraTag: '盛唐・安史之亂 (755–763)',
    promptZh: '755 年安史之亂徹底改變了唐朝國運。哪位詩人因以〈春望〉、〈三吏〉、〈三別〉如實記錄戰亂民生疾苦，而被後世尊為「詩史」與「詩聖」？',
    hintZh: '他與李白並稱「李杜」，晚年曾居於成都浣花溪草堂。',
    options: [
      { id: 'du_fu', labelZh: '杜甫', sub: 'Du Fu · 詩聖' },
      { id: 'bai_juyi', labelZh: '白居易', sub: 'Bai Juyi · 中唐新樂府' },
      { id: 'cen_shen', labelZh: '岑參', sub: 'Cen Shen · 盛唐邊塞' },
      { id: 'zhang_ji_tang', labelZh: '張繼', sub: 'Zhang Ji · 楓橋夜泊' }
    ],
    answerId: 'du_fu',
    poetId: 'du_fu',
    explainZh: '杜甫親歷長安陷落與流離蜀中，〈石壕吏〉〈春望〉「國破山河在」成為盛唐由盛轉衰最沉痛的歷史見證。'
  },
  {
    id: 'hist_cn_07',
    region: 'eastasia',
    eraTag: '中唐・新樂府與社會批判 (800s)',
    promptZh: '中唐貞元、元和年間藩鎮割據、賦稅沉重，哪位詩人倡導「文章合為時而著，歌詩合為事而作」，以〈賣炭翁〉〈長恨歌〉〈琵琶行〉聞名於世？',
    hintZh: '他與元稹並稱「元白」，詩歌在當時連日本平安朝廷亦競相傳抄。',
    options: [
      { id: 'bai_juyi', labelZh: '白居易', sub: 'Bai Juyi · 詩魔' },
      { id: 'han_yu', labelZh: '韓愈', sub: 'Han Yu · 古文運動領袖' },
      { id: 'liu_yuxi', labelZh: '劉禹錫', sub: 'Liu Yuxi · 詩豪' },
      { id: 'li_he', labelZh: '李賀', sub: 'Li He · 詩鬼' }
    ],
    answerId: 'bai_juyi',
    poetId: 'bai_juyi',
    explainZh: '白居易發起「新樂府運動」，以淺白語言針砭宮市剝削與戰爭苦難，其《白氏長慶集》對日本《源氏物語》影響深遠。'
  },
  {
    id: 'hist_cn_08',
    region: 'eastasia',
    eraTag: '五代十國・南唐亡國 (975)',
    promptZh: '公元 975 年北宋滅南唐，哪位亡國君主被俘汴京，在軟禁中以血淚寫下〈虞美人〉「問君能有幾多愁，恰似一江春水向東流」，將詞從花間艷情推向人生悲劇高峰？',
    hintZh: '他被後世稱為「詞中之帝」，相傳於七夕生日賜牽機藥而逝。',
    options: [
      { id: 'li_yu', labelZh: '李煜', sub: 'Li Yu · 南唐後主' },
      { id: 'wen_tingyun', labelZh: '溫庭筠', sub: 'Wen Tingyun · 花間詞鼻祖' },
      { id: 'yan_shu', labelZh: '晏殊', sub: 'Yan Shu · 北宋宰相' },
      { id: 'liu_yong', labelZh: '柳永', sub: 'Liu Yong · 北宋慢詞' }
    ],
    answerId: 'li_yu',
    poetId: 'li_yu',
    explainZh: '王國維評李煜詞「儼有釋迦基督擔荷人類罪惡之意」，亡國之痛使宋詞得以徹底擺脫酒筵助興的局限。'
  },
  {
    id: 'hist_cn_09',
    region: 'eastasia',
    eraTag: '北宋・熙寧變法與烏臺詩案 (1079)',
    promptZh: '北宋神宗年間新舊黨爭激烈，哪位大文豪於 1079 年因「烏臺詩案」險遭殺身之禍、貶謫黃州，反而在赤壁寫出〈念奴嬌・赤壁懷古〉與前後〈赤壁賦〉？',
    hintZh: '他號東坡居士，是宋代豪放詞派的開山宗師。',
    options: [
      { id: 'su_shi', labelZh: '蘇軾', sub: 'Su Shi · 蘇東坡' },
      { id: 'wang_anshi', labelZh: '王安石', sub: 'Wang Anshi · 變法宰相' },
      { id: 'ouyang_xiu', labelZh: '歐陽修', sub: 'Ouyang Xiu · 北宋文宗' },
      { id: 'huang_tingjian', labelZh: '黃庭堅', sub: 'Huang Tingjian · 江西詩派' }
    ],
    answerId: 'su_shi',
    poetId: 'su_shi',
    explainZh: '烏臺詩案是宋代最著名的文字獄，蘇軾遭貶黃州後由儒入佛道，淬鍊出豁達超然的「東坡精神」，成就宋代文學巔峰。'
  },
  {
    id: 'hist_cn_10',
    region: 'eastasia',
    eraTag: '兩宋之交・靖康之變 (1127)',
    promptZh: '1127 年金兵攻陷汴京（靖康之變），哪位女詞人經歷國破家亡、夫死物散，詞風從少女時期的清麗明快轉為晚年〈聲聲慢〉「尋尋覓覓，冷冷清清」的淒苦深沉？',
    hintZh: '她號易安居士，與丈夫趙明誠合編《金石錄》。',
    options: [
      { id: 'li_qingzhao', labelZh: '李清照', sub: 'Li Qingzhao · 千古第一才女' },
      { id: 'zhu_shuzhen', labelZh: '朱淑真', sub: 'Zhu Shuzhen · 宋代女詞人' },
      { id: 'xue_tao', labelZh: '薛濤', sub: 'Xue Tao · 唐代女詩人' },
      { id: 'qiu_jin', labelZh: '秋瑾', sub: 'Qiu Jin · 近代女俠' }
    ],
    answerId: 'li_qingzhao',
    poetId: 'li_qingzhao',
    explainZh: '靖康之變把李清照的人生與創作劈為上下兩半，她也在〈夏日絕句〉中寫下「至今思項羽，不肯過江東」，暗諷南宋朝廷偏安江南。'
  },
  {
    id: 'hist_cn_11',
    region: 'eastasia',
    eraTag: '南宋・抗金北伐 (1160s–1200s)',
    promptZh: '哪位南宋豪放詞人年輕時曾率五十騎直闖五萬金兵大營生擒叛徒，南歸後卻長年遭主和派壓抑，只能「醉裡挑燈看劍」，留下〈破陣子〉與〈永遇樂〉？',
    hintZh: '他字幼安、號稼軒，與蘇軾並稱「蘇辛」。',
    options: [
      { id: 'xin_qiji', labelZh: '辛棄疾', sub: 'Xin Qiji · 詞中之龍' },
      { id: 'lu_you', labelZh: '陸游', sub: 'Lu You · 放翁' },
      { id: 'yue_fei', labelZh: '岳飛', sub: 'Yue Fei · 精忠武穆' },
      { id: 'wen_tianxiang', labelZh: '文天祥', sub: 'Wen Tianxiang · 宋末忠臣' }
    ],
    answerId: 'xin_qiji',
    poetId: 'xin_qiji',
    explainZh: '辛棄疾本身就是抗金義軍猛將，南渡後雖懷復國雄才卻壯志難酬，遂將滿腔家國熱血熔鑄於六百餘首稼軒詞中。'
  },
  {
    id: 'hist_cn_12',
    region: 'eastasia',
    eraTag: '清代乾隆・揚州商業與文人畫 (1740s)',
    promptZh: '清代乾隆年間，哪位「揚州八怪」代表人物在山東濰縣任官時因未經上司批准開倉賑災遭罷官，離任時僅攜墨竹清風，並寫下〈竹石〉「千磨萬擊還堅勁」？',
    hintZh: '他以「詩、書、畫三絕」及「難得糊塗」題字著稱。',
    options: [
      { id: 'zheng_banqiao', labelZh: '鄭板橋', sub: 'Zheng Banqiao · 揚州八怪' },
      { id: 'tang_yin', labelZh: '唐寅', sub: 'Tang Yin · 明代吳門四才子' },
      { id: 'nalan_xingde', labelZh: '納蘭性德', sub: 'Nalan Xingde · 清初詞宗' },
      { id: 'gong_zizhen', labelZh: '龔自珍', sub: 'Gong Zizhen · 晚清革新' }
    ],
    answerId: 'zheng_banqiao',
    poetId: 'zheng_banqiao',
    explainZh: '鄭板橋在「衙齋臥聽蕭蕭竹，疑是民間疾苦聲」中展現清官民本精神，罷官後回揚州賣畫維生，成為文人獨立風骨的典範。'
  },
  {
    id: 'hist_cn_13',
    region: 'eastasia',
    eraTag: '晚清・辛亥革命前夜 (1907)',
    promptZh: '1907 年晚清革命風起雲湧，哪位留日歸國、創辦《中國女報》的「鑒湖女俠」在紹興起義失敗被捕，就義前揮筆寫下「秋風秋雨愁煞人」？',
    hintZh: '她亦寫有豪放名篇〈滿江紅・小住京華〉：「身不得，男兒列；心卻比，男兒烈！」',
    options: [
      { id: 'qiu_jin', labelZh: '秋瑾', sub: 'Qiu Jin · 鑒湖女俠' },
      { id: 'bing_xin', labelZh: '冰心', sub: 'Bing Xin · 五四女詩人' },
      { id: 'lin_huiyin', labelZh: '林徽因', sub: 'Lin Huiyin · 新月派' },
      { id: 'li_qingzhao', labelZh: '李清照', sub: 'Li Qingzhao · 宋代詞宗' }
    ],
    answerId: 'qiu_jin',
    poetId: 'qiu_jin',
    explainZh: '秋瑾是近代中國女權運動與民主革命的先驅烈士，她以古典詩詞寫出振聾發聵的現代女性覺醒呼聲。'
  },
  {
    id: 'hist_cn_14',
    region: 'eastasia',
    eraTag: '五四新文化運動 (1919–1923)',
    promptZh: '五四新文化運動打破文言壟斷、掀起白話新詩浪潮。哪位女詩人受印度詩聖泰戈爾《飛鳥集》啟發，寫出《繁星》《春水》，掀起 1920 年代「小詩體」熱潮？',
    hintZh: '她的筆名取自唐代王昌齡名句「一片冰心在玉壺」。',
    options: [
      { id: 'bing_xin', labelZh: '冰心', sub: 'Bing Xin · 繁星春水' },
      { id: 'xu_zhimo', labelZh: '徐志摩', sub: 'Xu Zhimo · 新月派' },
      { id: 'hu_shi', labelZh: '胡適', sub: 'Hu Shi · 嘗試集' },
      { id: 'wen_yiduo', labelZh: '聞一多', sub: 'Wen Yiduo · 死水' }
    ],
    answerId: 'bing_xin',
    poetId: 'bing_xin',
    explainZh: '冰心的《繁星》《春水》把泰戈爾的哲理短歌融入現代漢語，以母愛、童真與海洋星空滋養了整整一個世紀的華文讀者。'
  },
  {
    id: 'hist_cn_15',
    region: 'eastasia',
    eraTag: '日本平安時代・國風文化 (905)',
    promptZh: '日本平安時代為確立本國和歌地位，醍醐天皇敕令編纂第一部敕撰和歌集《古今和歌集》。哪位歌宗撰寫了劃時代的〈假名序〉，提出「日本和歌以人心為種子」？',
    hintZh: '他同時也以女性口吻寫下日本第一部假名日記《土佐日記》。',
    options: [
      { id: 'ki_no_tsurayuki', labelZh: '紀貫之', sub: 'Ki no Tsurayuki · 平安歌宗' },
      { id: 'ariwara_no_narihira', labelZh: '在原業平', sub: 'Ariwara no Narihira · 六歌仙' },
      { id: 'matsuo_basho', labelZh: '松尾芭蕉', sub: 'Matsuo Bashō · 江戶俳聖' },
      { id: 'ono_no_komachi', labelZh: '小野小町', sub: 'Ono no Komachi · 六歌仙' }
    ],
    answerId: 'ki_no_tsurayuki',
    poetId: 'ki_no_tsurayuki',
    explainZh: '905 年《古今和歌集》〈假名序〉標誌日本擺脫純漢詩主導、建立「國風文化」與假名文學理論的歷史里程碑。'
  },
  {
    id: 'hist_cn_16',
    region: 'eastasia',
    eraTag: '韓國日治時期・三一獨立運動 (1919)',
    promptZh: '1919 年朝鮮半島爆發「三一獨立運動」，哪位身為三十三位民族代表之一的佛教禪僧，在雪嶽山百潭寺寫出詩集《你的沉默》，以「你」隱喻失落的祖國與佛法？',
    hintZh: '他號「萬海」（Manhae），是韓國現代詩最重要的奠基人之一。',
    options: [
      { id: 'han_yong_un', labelZh: '韓龍雲', sub: 'Han Yong-un · 萬海禪僧' },
      { id: 'yun_dong_ju', labelZh: '尹東柱', sub: 'Yun Dong-ju · 數星之夜' },
      { id: 'kim_sowol', labelZh: '金素月', sub: 'Kim Sowol · 杜鵑花' },
      { id: 'ko_un', labelZh: '高銀', sub: 'Ko Un · 萬人譜' }
    ],
    answerId: 'han_yong_un',
    poetId: 'han_yong_un',
    explainZh: '韓龍雲在日治高壓統治下拒不改姓創氏，以《你的沉默》將佛教空有哲學化作不屈的民族守望，影響後世無數韓國詩人。'
  },
  {
    id: 'hist_cn_17',
    region: 'eastasia',
    eraTag: '香港粵語流行曲黃金時代 (1980s)',
    promptZh: '1980 年代香港經濟起飛、粵語流行曲席捲亞洲。哪位被譽為「鬼才詞人」的香港填詞大師，以奇巧比喻寫下〈洋蔥頭〉、〈每天愛你多一些〉與〈千千闋歌〉？',
    hintZh: '他同時也是著名漫畫家與專欄作家，外號「洋蔥頭」。',
    options: [
      { id: 'richard_lam', labelZh: '林振強', sub: 'Richard Lam · 香港鬼才詞人' },
      { id: 'wyman_wong', labelZh: '黃偉文', sub: 'Wyman Wong · 當代詞魔' },
      { id: 'james_wong', labelZh: '黃霑', sub: 'James Wong · 霑叔' },
      { id: 'lin_xi', labelZh: '林夕', sub: 'Lin Xi · 詞聖' }
    ],
    answerId: 'richard_lam',
    poetId: 'richard_lam',
    explainZh: '林振強以天馬行空的都市幽默與深情細膩（如悼念妹妹的〈笛子姑娘〉）塑造了八九十年代香港人的集體記憶。'
  },
  {
    id: 'hist_cn_18',
    region: 'eastasia',
    eraTag: '香港當代流行文化 (1990s–2020s)',
    promptZh: '香港樂壇素有「兩個偉文」之稱。哪位以時尚前衛造型著稱的詞人寫下〈浮誇〉〈陀飛輪〉〈最佳損友〉，深刻剖析千禧世代的都會焦慮與時間價值？',
    hintZh: '他曾舉辦轟動全城的《Concert YY 作品展》。',
    options: [
      { id: 'wyman_wong', labelZh: '黃偉文', sub: 'Wyman Wong · 阿Y' },
      { id: 'richard_lam', labelZh: '林振強', sub: 'Richard Lam · 洋蔥頭' },
      { id: 'lo_kwok_tsim', labelZh: '盧國沾', sub: 'Lo Kwok-tsim · 詞聖' },
      { id: 'cheng_kwok_kong', labelZh: '鄭國江', sub: 'Cheng Kwok-kong · 詞壇宗師' }
    ],
    answerId: 'wyman_wong',
    poetId: 'wyman_wong',
    explainZh: '黃偉文與原名梁偉文的林夕並稱「兩個偉文」，其歌詞以高度戲劇張力與鋒利社會觀察，把粵語流行曲推向現代都市詩學。'
  },
  {
    id: 'hist_cn_19',
    region: 'eastasia',
    eraTag: '藏族文化史・十七世紀拉薩 (1683–1706)',
    promptZh: '十七世紀末至十八世紀初，哪位生於門隅、身處拉薩政教漩渦中的藏族傳奇詩人，以深情自由的情歌叩問「世間安得雙全法，不負如來不負卿」？',
    hintZh: '他留下的情歌至今在青藏高原與華語世界廣為傳唱。',
    options: [
      { id: 'tsangyang_gyatso', labelZh: '倉央嘉措', sub: 'Tsangyang Gyatso · 藏族詩人' },
      { id: 'tang_yin', labelZh: '唐寅', sub: 'Tang Yin · 明代才子' },
      { id: 'nalan_xingde', labelZh: '納蘭性德', sub: 'Nalan Xingde · 清初詞人' },
      { id: 'gong_zizhen', labelZh: '龔自珍', sub: 'Gong Zizhen · 晚清詩人' }
    ],
    answerId: 'tsangyang_gyatso',
    poetId: 'tsangyang_gyatso',
    explainZh: '倉央嘉措處於六世達賴喇嘛的崇高名位卻嚮往凡俗真愛與自由，其藏語民歌體詩作打破神聖與世俗界線，歷久不衰。'
  },
  {
    id: 'hist_cn_20',
    region: 'eastasia',
    eraTag: '明代江南・市民文化興起 (1470–1524)',
    promptZh: '明代弘治年間江南商品經濟繁榮，哪位「吳門四才子」因科舉舞弊案蒙冤革去功名後，在蘇州桃花塢建桃花庵賣畫為生，寫下「別人笑我太瘋癲，我笑他人看不穿」？',
    hintZh: '他字伯虎，自號「江南第一風流才子」。',
    options: [
      { id: 'tang_yin', labelZh: '唐寅', sub: 'Tang Yin · 唐伯虎' },
      { id: 'zheng_banqiao', labelZh: '鄭板橋', sub: 'Zheng Banqiao · 揚州八怪' },
      { id: 'wu_wenying', labelZh: '吳文英', sub: 'Wu Wenying · 南宋夢窗' },
      { id: 'yan_jidao', labelZh: '晏幾道', sub: 'Yan Jidao · 北宋小山' }
    ],
    answerId: 'tang_yin',
    poetId: 'tang_yin',
    explainZh: '唐寅受科場案牽連斷絕仕途後，轉而以職業畫家身分自立，〈桃花庵歌〉體現了明代中葉江南市民文化中放達不羈的個性解放。'
  },

  // ── 世界歷史 × 詩歌專題（20 題）──────────────────────────────────────────
  {
    id: 'hist_w_01',
    region: 'world',
    eraTag: '古希臘城邦・愛琴海抒情時代 (前7世紀)',
    promptZh: '公元前七世紀古希臘萊斯博斯島文化繁盛，哪位女詩人被柏拉圖譽為「第十位繆斯」，以熾熱細膩的抒情詩歌頌愛與美？',
    hintZh: '英語中與萊斯博斯島相關的詞彙亦源於她的故鄉。',
    options: [
      { id: 'sappho', labelZh: '薩福', sub: 'Sappho · 古希臘萊斯博斯島' },
      { id: 'homer', labelZh: '荷馬', sub: 'Homer · 古希臘史詩' },
      { id: 'hilda_doolittle', labelZh: 'H.D.（希爾達·杜利特爾）', sub: 'H.D. · 現代意象派' },
      { id: 'virgil', labelZh: '維吉爾', sub: 'Virgil · 古羅馬' }
    ],
    answerId: 'sappho',
    poetId: 'sappho',
    explainZh: '薩福的抒情詩多以殘片傳世，卻深刻塑造了西方個人主觀抒情詩傳統，連二十世紀意象派詩人 H.D. 亦深受其啟發。'
  },
  {
    id: 'hist_w_02',
    region: 'world',
    eraTag: '古羅馬・奧古斯都黃金時代 (前1世紀)',
    promptZh: '羅馬由共和轉入奧古斯都帝國時代，哪位詩人受命撰寫拉丁民族史詩《埃涅阿斯紀》，追述特洛伊英雄建立羅馬先祖的宏偉神話？',
    hintZh: '一千年後，但丁在《神曲》中奉他為地獄與煉獄的引路導師。',
    options: [
      { id: 'virgil', labelZh: '維吉爾', sub: 'Virgil · 古羅馬史詩宗師' },
      { id: 'ovid', labelZh: '奧維德', sub: 'Ovid · 變形記' },
      { id: 'horace', labelZh: '賀拉斯', sub: 'Horace · 及時行樂' },
      { id: 'catullus', labelZh: '卡圖盧斯', sub: 'Catullus · 羅馬共和抒情' }
    ],
    answerId: 'virgil',
    poetId: 'virgil',
    explainZh: '維吉爾的《埃涅阿斯紀》將荷馬史詩傳統轉化為羅馬帝國的建國史詩，對歐洲中世紀與文藝復興文學影響無與倫比。'
  },
  {
    id: 'hist_w_03',
    region: 'world',
    eraTag: '意大利文藝復興黎明 (1300s)',
    promptZh: '十四世紀佛羅倫斯黑死病肆虐、人文主義萌芽，哪位「文藝復興三傑」之一寫成《十日談》，與但丁、彼特拉克共同以意大利俗語開啟歐洲人文主義時代？',
    hintZh: '他也是史上首位為但丁《神曲》公開講座並加上「神聖」稱號的學者。',
    options: [
      { id: 'boccaccio', labelZh: '薄伽丘', sub: 'Giovanni Boccaccio · 十日談' },
      { id: 'dante', labelZh: '但丁', sub: 'Dante Alighieri · 神曲' },
      { id: 'petrarch', labelZh: '彼特拉克', sub: 'Petrarch · 人文主義之父' },
      { id: 'giosue_carducci', labelZh: '卡爾杜奇', sub: 'Giosuè Carducci · 1906 諾獎' }
    ],
    answerId: 'boccaccio',
    poetId: 'boccaccio',
    explainZh: '1348 年歐洲黑死病背景下，薄伽丘在《十日談》裡讓十位青年避居莊園講述百則故事，歌頌人性、機智與現世歡愉，震動中世紀神學秩序。'
  },
  {
    id: 'hist_w_04',
    region: 'world',
    eraTag: '伊斯蘭黃金時代・波斯蘇菲神秘主義 (1207–1273)',
    promptZh: '十三世紀蒙古西征動盪中亞與波斯，哪位蘇菲派神秘主義大師定居安納托利亞科尼亞，創設旋轉舞教團並寫出被譽為「波斯語古蘭經」的《瑪斯納維》？',
    hintZh: '他因遇見流浪苦行僧沙姆斯而蛻變為世界級神秘愛之詩人。',
    options: [
      { id: 'rumi', labelZh: '魯米', sub: 'Rumi · 波斯蘇菲詩聖' },
      { id: 'hafez', labelZh: '哈菲茲', sub: 'Hafez · 設拉子夜鶯' },
      { id: 'omar_khayyam', labelZh: '奧瑪·海亞姆', sub: 'Omar Khayyam · 魯拜集' },
      { id: 'saadi', labelZh: '薩迪', sub: 'Saadi · 薔薇園' }
    ],
    answerId: 'rumi',
    poetId: 'rumi',
    explainZh: '魯米在蒙古鐵騎席捲絲路的動盪年代，以跨越宗教與國界的宇宙之愛撫慰人心，至今仍是全球最暢銷的詩人之一。'
  },
  {
    id: 'hist_w_05',
    region: 'world',
    eraTag: '英國伊麗莎白與詹姆斯時代 (1590s–1630s)',
    promptZh: '英國文藝復興戲劇黃金時代，哪位與莎士比亞在「美人魚酒館」徹夜辯論的摯友兼勁敵，寫下名曲〈致西莉亞〉（「請只用眼神為我祝酒」）並為《第一對開本》題辭讚譽莎翁「不屬於一個時代，而屬於所有世紀」？',
    hintZh: '他是英國首位領取王室津貼的準桂冠詩人。',
    options: [
      { id: 'ben_jonson', labelZh: '本·瓊生', sub: 'Ben Jonson · 英國文藝復興' },
      { id: 'shakespeare', labelZh: '莎士比亞', sub: 'William Shakespeare · 吟遊詩人' },
      { id: 'john_milton', labelZh: '約翰·彌爾頓', sub: 'John Milton · 失樂園' },
      { id: 'john_donne', labelZh: '約翰·多恩', sub: 'John Donne · 玄學派' }
    ],
    answerId: 'ben_jonson',
    poetId: 'ben_jonson',
    explainZh: '本·瓊生以古典簡練詩風與諷刺喜劇聞名，他在 1623 年莎士比亞《第一對開本》寫下的悼詩奠定了莎翁跨越時代的歷史地位。'
  },
  {
    id: 'hist_w_06',
    region: 'world',
    eraTag: '美國超驗主義與獨立記憶 (1830s–1860s)',
    promptZh: '十九世紀美國亟欲擺脫歐洲文化附庸地位，哪位康科德思想家發表〈論自然〉與〈康科德頌〉（「那一聲響徹全球的槍響」），成為美國超驗主義領袖並極力提攜惠特曼？',
    hintZh: '梭羅曾在他所有的瓦爾登湖畔林地蓋起小木屋。',
    options: [
      { id: 'ralph_waldo_emerson', labelZh: '拉爾夫·沃爾多·愛默生', sub: 'Emerson · 超驗主義領袖' },
      { id: 'whitman', labelZh: '華特·惠特曼', sub: 'Walt Whitman · 草葉集' },
      { id: 'dickinson', labelZh: '艾蜜莉·狄金森', sub: 'Emily Dickinson · 阿默斯特隱士' },
      { id: 'longfellow', labelZh: '朗費羅', sub: 'Longfellow · 美國國民詩人' }
    ],
    answerId: 'ralph_waldo_emerson',
    poetId: 'ralph_waldo_emerson',
    explainZh: '愛默生被譽為美國思想獨立宣言的起草者，他 1855 年給惠特曼《草葉集》的回信「我向你偉大事業的開端致敬」成為美國文學史名句。'
  },
  {
    id: 'hist_w_07',
    region: 'world',
    eraTag: '英國維多利亞時代・工業革命與女權 (1840s–1860s)',
    promptZh: '維多利亞工業革命帶來繁榮也伴隨殘酷童工壓榨。哪位女詩人一方面寫下《葡萄牙十四行詩集》第 43 首傳世情詩，一方面以〈孩子們的哭聲〉推動英國議會改革童工法？',
    hintZh: '她與同為詩人的丈夫羅伯特·勃朗寧私奔至佛羅倫斯定居。',
    options: [
      { id: 'elizabeth_barrett_browning', labelZh: '伊麗莎白·巴雷特·勃朗寧', sub: 'E. B. Browning · 維多利亞女詩人' },
      { id: 'emily_bronte', labelZh: '艾蜜莉·勃朗特', sub: 'Emily Brontë · 呼嘯山莊' },
      { id: 'christina_rossetti', labelZh: '克里斯蒂娜·羅塞蒂', sub: 'Christina Rossetti · 前拉斐爾派' },
      { id: 'gerard_manley_hopkins', labelZh: '霍普金斯', sub: 'G. M. Hopkins · 跳躍節奏' }
    ],
    answerId: 'elizabeth_barrett_browning',
    poetId: 'elizabeth_barrett_browning',
    explainZh: '勃朗寧夫人不僅是浪漫情詩巨擘，更以詩歌介入廢奴、反童工與意大利統一運動，改寫了維多利亞時代女性知識分子的公共角色。'
  },
  {
    id: 'hist_w_08',
    region: 'world',
    eraTag: '法國十九世紀・浪漫主義轉向象徵主義 (1854)',
    promptZh: '十九世紀巴黎現代化與精神焦慮交織，哪位法國詩人在〈失勢的王子〉寫下「憂鬱的黑日」與「被毀高塔的阿基坦王子」，影響波德萊爾並被艾略特直接引用進《荒原》結尾？',
    hintZh: '他也曾將歌德《浮士德》譯成法文，著有夢境傑作《奧蕾莉亞》。',
    options: [
      { id: 'gerard_de_nerval', labelZh: '熱拉爾·德·奈瓦爾', sub: 'Gérard de Nerval · 黑日詩人' },
      { id: 'baudelaire', labelZh: '夏爾·波德萊爾', sub: 'Baudelaire · 惡之花' },
      { id: 'rimbaud', labelZh: '阿蒂爾·蘭波', sub: 'Rimbaud · 地獄一季' },
      { id: 'andre_breton', labelZh: '安德烈·布勒東', sub: 'André Breton · 超現實主義' }
    ],
    answerId: 'gerard_de_nerval',
    poetId: 'gerard_de_nerval',
    explainZh: '奈瓦爾以「夢是第二人生」開啟潛意識書寫先河，成為連結德國浪漫主義、法國象徵主義與二十世紀超現實主義的關鍵橋樑。'
  },
  {
    id: 'hist_w_09',
    region: 'world',
    eraTag: '意大利統一運動與諾貝爾獎 (1906)',
    promptZh: '十九世紀末意大利完成民族統一（Risorgimento），哪位詩人以古典雄渾詩風鼓吹共和與民族復興，並於 1906 年成為意大利首位諾貝爾文學獎得主？',
    hintZh: '他曾代表博洛尼亞大學出任參議員，代表作有《蠻族頌歌》。',
    options: [
      { id: 'giosue_carducci', labelZh: '喬蘇埃·卡爾杜奇', sub: 'Giosuè Carducci · 1906 諾獎' },
      { id: 'leopardi', labelZh: '萊奧帕爾迪', sub: 'Leopardi · 浪漫悲歌' },
      { id: 'montale', labelZh: '蒙塔萊', sub: 'Eugenio Montale · 1975 諾獎' },
      { id: 'boccaccio', labelZh: '薄伽丘', sub: 'Boccaccio · 文藝復興' }
    ],
    answerId: 'giosue_carducci',
    poetId: 'giosue_carducci',
    explainZh: '卡爾杜奇被譽為新統一意大利的民族桂冠詩人，1906 年瑞典學院盛讚他「深邃的學識與充滿創造力的抒情力量」。'
  },
  {
    id: 'hist_w_10',
    region: 'world',
    eraTag: '一戰前後・英美現代主義意象派 (1912)',
    promptZh: '1912 年倫敦大英博物館茶室裡，艾茲拉·龐德讀完哪位美國女詩人的手稿後激動簽下「Imagiste」，宣告英美「意象派」現代詩運動正式誕生？',
    hintZh: '她以兩字母縮寫為筆名，代表作包括〈海玫瑰〉與〈山林女神〉。',
    options: [
      { id: 'hilda_doolittle', labelZh: 'H.D.（希爾達·杜利特爾）', sub: 'H.D. · 意象派核心' },
      { id: 'sylvia_plath', labelZh: '希薇亞·普拉斯', sub: 'Sylvia Plath · 自白派' },
      { id: 'bishop', labelZh: '伊麗莎白·畢曉普', sub: 'Elizabeth Bishop · 美國桂冠' },
      { id: 'marianne_moore', labelZh: '瑪麗安·摩爾', sub: 'Marianne Moore · 現代主義' }
    ],
    answerId: 'hilda_doolittle',
    poetId: 'hilda_doolittle',
    explainZh: 'H.D. 以希臘大理石般冷峻精準的意象徹底革新英語詩歌，摒棄維多利亞時代冗詞贅語，奠定二十世紀現代詩美學基石。'
  },
  {
    id: 'hist_w_11',
    region: 'world',
    eraTag: '兩次大戰之間・巴黎前衛革命 (1924)',
    promptZh: '一戰的理性崩潰催生了巴黎前衛藝術浪潮。哪位法國詩人於 1924 年發表《超現實主義宣言》，倡導「自動書寫」解放夢境與潛意識，並影響達利、馬格利特等大師？',
    hintZh: '他在《娜嘉》寫下名言：「美必將是痙攣性的，否則就不復存在。」',
    options: [
      { id: 'andre_breton', labelZh: '安德烈·布勒東', sub: 'André Breton · 超現實教皇' },
      { id: 'apollinaire', labelZh: '阿波利奈爾', sub: 'Apollinaire · 圖像詩先驅' },
      { id: 'saint_john_perse', labelZh: '聖約翰·佩斯', sub: 'Saint-John Perse · 1960 諾獎' },
      { id: 'valery', labelZh: '保羅·瓦雷里', sub: 'Paul Valéry · 純詩大師' }
    ],
    answerId: 'andre_breton',
    poetId: 'andre_breton',
    explainZh: '布勒東以醫學與精神分析背景發起超現實主義運動，反抗導致世界大戰的狹隘工具理性，徹底改寫二十世紀全球藝術史。'
  },
  {
    id: 'hist_w_12',
    region: 'world',
    eraTag: '美國咆哮的二十年代・紐約現代化 (1930)',
    promptZh: '1920 年代紐約摩天大樓與鋼鐵橋樑崛起，哪位美國現代主義詩人為回應艾略特《荒原》的幻滅，以布魯克林大橋為「豎琴與祭壇」寫成史詩《橋》？',
    hintZh: '創作期間他巧合地租住於布魯克林大橋總工程師當年督工的同一間房。',
    options: [
      { id: 'hart_crane', labelZh: '哈特·克萊恩', sub: 'Hart Crane · 橋' },
      { id: 'eliot', labelZh: 'T. S. 艾略特', sub: 'T. S. Eliot · 荒原' },
      { id: 'wallace_stevens', labelZh: '華萊士·史蒂文斯', sub: 'Wallace Stevens · 現代哲思' },
      { id: 'langston_hughes', labelZh: '蘭斯頓·休斯', sub: 'Langston Hughes · 哈萊姆文藝復興' }
    ],
    answerId: 'hart_crane',
    poetId: 'hart_crane',
    explainZh: '哈特·克萊恩試圖把現代工業地標升華為美國新神話，將惠特曼的民主激情與高難度現代主義語言熔於一爐。'
  },
  {
    id: 'hist_w_13',
    region: 'world',
    eraTag: '巴西現代主義・文化獨立 (1922–1930s)',
    promptZh: '1922 年聖保羅現代藝術週開啟巴西文化本土化浪潮。哪位生於累西腓的詩人以幽默口語寫下〈我要去帕薩爾加達〉，使「帕薩爾加達」成為巴西人家喻戶曉的自由夢土代名詞？',
    hintZh: '他青年罹患肺結核被判不久人世，卻以詩歌微笑活到八十二歲。',
    options: [
      { id: 'manuel_bandeira', labelZh: '曼努埃爾·班德拉', sub: 'Manuel Bandeira · 帕薩爾加達' },
      { id: 'cecilia_meireles', labelZh: '塞西莉亞·梅雷萊斯', sub: 'Cecília Meireles · 米納斯謠曲' },
      { id: 'drummond', labelZh: '卡洛斯·德魯蒙德', sub: 'Drummond de Andrade · 巴西現代詩' },
      { id: 'nicolas_guillen', labelZh: '尼古拉斯·紀廉', sub: 'Nicolás Guillén · 古巴國寶' }
    ],
    answerId: 'manuel_bandeira',
    poetId: 'manuel_bandeira',
    explainZh: '班德拉解放了巴西詩歌對歐陸學院格律的依賴，把日常街巷與口語化作深情抒情，成為巴西現代主義最重要奠基者之一。'
  },
  {
    id: 'hist_w_14',
    region: 'world',
    eraTag: '西班牙內戰・反法西斯悲歌 (1936–1942)',
    promptZh: '1936 年西班牙內戰爆發，繼洛爾卡遇害後，哪位牧羊人出身的共和派戰士詩人在佛朗哥獄中為飢餓幼子寫下〈洋蔥搖籃曲〉，31 歲病逝獄中？',
    hintZh: '其成名作《不息的雷電》曾獲洛爾卡與聶魯達一致盛讚。',
    options: [
      { id: 'miguel_hernandez', labelZh: '米格爾·埃爾南德斯', sub: 'Miguel Hernández · 牧羊雷電詩人' },
      { id: 'lorca', labelZh: '加西亞·洛爾卡', sub: 'Federico García Lorca · 二七年代' },
      { id: 'machado', labelZh: '安東尼奧·馬查多', sub: 'Antonio Machado · 九八年代' },
      { id: 'neruda', labelZh: '巴勃羅·聶魯達', sub: 'Pablo Neruda · 智利諾獎' }
    ],
    answerId: 'miguel_hernandez',
    poetId: 'miguel_hernandez',
    explainZh: '米格爾·埃爾南德斯的詩歌見證了二十世紀歐洲反法西斯鬥爭的血與火，〈洋蔥搖籃曲〉至今仍是西語世界最催淚的經典。'
  },
  {
    id: 'hist_w_15',
    region: 'world',
    eraTag: '二戰與大屠殺記憶・諾貝爾獎 (1940–1966)',
    promptZh: '1940 年在瑞典作家拉格洛夫奔走營救下，哪位德語猶太女詩人於最後一刻逃離納粹集中營流亡斯德哥爾摩，以星塵與金蝶悼念大屠殺受難者並於 1966 年獲諾貝爾文學獎？',
    hintZh: '她與保羅·策蘭長期通信，互相支撐渡過戰後創傷。',
    options: [
      { id: 'nelly_sachs', labelZh: '奈莉·薩克斯', sub: 'Nelly Sachs · 1966 諾獎' },
      { id: 'paul_celan', labelZh: '保羅·策蘭', sub: 'Paul Celan · 死亡賦格' },
      { id: 'szymborska', labelZh: '維斯拉瓦·辛波絲卡', sub: 'Szymborska · 1996 諾獎' },
      { id: 'akhmatova', labelZh: '安娜·阿赫瑪托娃', sub: 'Akhmatova · 安魂曲' }
    ],
    answerId: 'nelly_sachs',
    poetId: 'nelly_sachs',
    explainZh: '奈莉·薩克斯在流亡中以「啊，煙囪」等震懾人心的詩行銘記大屠殺歷史，瑞典學院讚譽她「以動人的力量詮釋了以色列的命運」。'
  },
  {
    id: 'hist_w_16',
    region: 'world',
    eraTag: '太空時代黎明・冷戰生態警世 (1956)',
    promptZh: '早在 1957 年蘇聯發射第一顆人造衛星之前，哪位曾當過水手的瑞典諾獎詩人便寫出 103 節太空史詩《阿尼亞拉號》，預言核戰後的地球難民在深空永恆漂流？',
    hintZh: '他於 1974 年榮獲諾貝爾文學獎，詩中設有能重現地球記憶的「米瑪」全息之鏡。',
    options: [
      { id: 'harry_martinson', labelZh: '哈里·馬丁松', sub: 'Harry Martinson · 1974 諾獎' },
      { id: 'transtromer', labelZh: '托馬斯·特朗斯特羅姆', sub: 'Tranströmer · 2011 諾獎' },
      { id: 'saint_john_perse', labelZh: '聖約翰·佩斯', sub: 'Saint-John Perse · 1960 諾獎' },
      { id: 'seamus_heaney', labelZh: '謝默斯·希尼', sub: 'Seamus Heaney · 1995 諾獎' }
    ],
    answerId: 'harry_martinson',
    poetId: 'harry_martinson',
    explainZh: '《阿尼亞拉號》是世界文學史上最偉大的科幻長詩之一，在冷戰核威脅與太空競賽前夕，深刻反思人類科技傲慢與宇宙孤獨。'
  },
  {
    id: 'hist_w_17',
    region: 'world',
    eraTag: '二十世紀外交與跨文化史詩 (1924–1960)',
    promptZh: '哪位生於法屬加勒比瓜德羅普島的外交官詩人，曾於駐北京期間在西山古廟寫下《遠征》（Anabase）並由 T.S. 艾略特親譯英文，最終於 1960 年榮獲諾貝爾文學獎？',
    hintZh: '他的代表海洋史詩名為《海標》（Amers）。',
    options: [
      { id: 'saint_john_perse', labelZh: '聖約翰·佩斯', sub: 'Saint-John Perse · 1960 諾獎' },
      { id: 'dereck_walcott', labelZh: '德里克·沃爾科特', sub: 'Derek Walcott · 1992 諾獎' },
      { id: 'aime_cesaire', labelZh: '艾梅·塞澤爾', sub: 'Aimé Césaire · 黑人性運動' },
      { id: 'octavio_paz', labelZh: '奧克塔維奧·帕斯', sub: 'Octavio Paz · 1990 諾獎' }
    ],
    answerId: 'saint_john_perse',
    poetId: 'saint_john_perse',
    explainZh: '聖約翰·佩斯兼具法國外交部秘書長與流亡詩人雙重經歷，其作品橫跨加勒比海、中國大漠與大西洋，氣象宏大。'
  },
  {
    id: 'hist_w_18',
    region: 'world',
    eraTag: '加勒比反殖與非裔古巴文化 (1930s–1960s)',
    promptZh: '二十世紀中葉拉美與加勒比海反殖浪潮高漲，哪位古巴國寶詩人將非洲鼓點與「松戈」音樂節奏融入西語詩歌，寫下〈牆〉（「向玫瑰與白鴿敞開」）？',
    hintZh: '他與西班牙詩人洛爾卡、智利詩人聶魯達私交甚篤。',
    options: [
      { id: 'nicolas_guillen', labelZh: '尼古拉斯·紀廉', sub: 'Nicolás Guillén · 古巴國寶' },
      { id: 'jose_marti', labelZh: '何塞·馬蒂', sub: 'José Martí · 古巴國父' },
      { id: 'ruben_dario', labelZh: '魯本·達里奧', sub: 'Rubén Darío · 現代主義之父' },
      { id: 'manuel_bandeira', labelZh: '曼努埃爾·班德拉', sub: 'Manuel Bandeira · 巴西現代詩' }
    ],
    answerId: 'nicolas_guillen',
    poetId: 'nicolas_guillen',
    explainZh: '紀廉開創「非裔古巴詩歌」（Poesía Afroantillana），打破殖民白人精英對西語詩壇的壟斷，為加勒比多元文化發聲。'
  },
  {
    id: 'hist_w_19',
    region: 'world',
    eraTag: '冷戰東歐・布拉格之春與七七憲章 (1968–1984)',
    promptZh: '1968 年「布拉格之春」遭華約坦克鎮壓後，哪位勇敢簽署《七七憲章》的布拉格抒情詩人於 1984 年成為捷克首位諾貝爾文學獎得主，以《鼠疫紀念柱》守望自由？',
    hintZh: '他一生深情歌詠查理大橋、伏爾塔瓦河與布拉格百塔。',
    options: [
      { id: 'jaroslav_seifert', labelZh: '雅羅斯拉夫·塞弗爾特', sub: 'Jaroslav Seifert · 1984 諾獎' },
      { id: 'milosz', labelZh: '切斯瓦夫·米沃什', sub: 'Czesław Miłosz · 1980 諾獎' },
      { id: 'brodsky', labelZh: '約瑟夫·布羅茨基', sub: 'Joseph Brodsky · 1987 諾獎' },
      { id: 'rilke', labelZh: '萊納·瑪利亞·里爾克', sub: 'Rilke · 出生於布拉格' }
    ],
    answerId: 'jaroslav_seifert',
    poetId: 'jaroslav_seifert',
    explainZh: '塞弗爾特在極權審查與病榻之上仍堅守作家良知，他的諾貝爾獎鼓舞了無數在鐵幕下渴望自由的中東歐人民。'
  },
  {
    id: 'hist_w_20',
    region: 'world',
    eraTag: '巴西殖民獨立史・黃金城記憶 (1789 / 1953)',
    promptZh: '十八世紀末巴西米納斯吉拉斯爆發反葡萄牙殖民起義（Inconfidência Mineira）。二十世紀哪位巴西女詩人以歐魯普雷圖山城為舞台寫成《米納斯起義謠曲》，留下「自由是餵養人類夢想的詞語」名言？',
    hintZh: '她同時也是巴西第一座公共兒童圖書館的創辦人。',
    options: [
      { id: 'cecilia_meireles', labelZh: '塞西莉亞·梅雷萊斯', sub: 'Cecília Meireles · 巴西女詩人' },
      { id: 'gabriela_mistral', labelZh: '加夫列拉·米斯特拉爾', sub: 'Mistral · 智利 1945 諾獎' },
      { id: 'sor_juana', labelZh: '胡安娜·伊內斯修女', sub: 'Sor Juana · 墨西哥巴洛克' },
      { id: 'elizabeth_barrett_browning', labelZh: '勃朗寧夫人', sub: 'E. B. Browning · 維多利亞女詩人' }
    ],
    answerId: 'cecilia_meireles',
    poetId: 'cecilia_meireles',
    explainZh: '梅雷萊斯以十年歷史考證完成《米納斯起義謠曲》，把十八世紀爭取獨立的烈士蒂拉登特斯化作巴西民族自由精神的不朽史詩。'
  }
];
