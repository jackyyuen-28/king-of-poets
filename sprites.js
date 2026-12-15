/* ============================================================================
   THE KING OF POETS — 2000s CAPCOM / SNK STYLE FIGHTERS & PORTRAITS
   Heroic ~245px anatomy, 3-tone cel-shading, dynamic poses & bespoke outfits
   ============================================================================ */
'use strict';

window.POET_SPRITES = (function(){

  // Preload available authored raster portraits and transparent sprite sheets
  const RASTER_PORTRAIT_IDS = [
    'neruda','angelou','darwish','szymborska','heaney','paz',
    'plath','ginsberg','thomas','celan','gluck','holub',
    'beidao','hankang','kimhyesoon','tanikawa','xixi','walcott',
    'carson','vuong','harjo','limon','gorman','borges',
    'yeshi','transtromer','haizi','mandelstam','zagajewski','lofu','vallejo','liaowei',
    'adonis','pessoa','yugwongchung','zhengchouyu','rilke','eliot','akhmatova','lorca',
    'dickinson','whitman','baudelaire','tagore','rimbaud','basho','sushi','libai','dufu','baijuyi','wangwei','lishangyin','liqzhao','xinqiji','quyuan','taoyuanming',
    'w_h_auden',
    'carol_ann_duffy',
    'simon_armitage',
    'imtiaz_dharker',
    'linton_kwesi_johnson',
    'claudia_rankine',
    'tracy_k_smith',
    'natasha_trethewey',
    'niyi_osundare',
    'kwame_dawes',
    'warsan_shire',
    'tishani_doshi',
    'fady_joudah',
    'rupi_kaur',
    'yin_jiang',
    'choi_yan_pui',
    'yang_mu',
    'nalan_xingde',
    'xu_zhimo',
    'li_jinfa',
    'guillaume_apollinaire',
    'rene_char',
    'czeslaw_milosz',
    'edith_sodergran',
    'gary_snyder',
    'nicanor_parra',
    'gabriela_mistral',
    'nazim_hikmet',
    'nizar_qabbani',
    'faiz_ahmed_faiz',
    'kamala_das',
    'forugh_farrokhzad',
    'constantine_cavafy',
    'george_seferis',
    'philip_larkin',
    'ted_hughes',
    'adrienne_rich',
    'marina_tsvetaeva',
    'leopold_sedar_senghor',
    'aime_cesaire',
    'gu_cheng', 'shu_ting', 'zhai_yongming', 'yu_jian', 'zheng_xiaoqiong', 'yu_xiuhua', 'huang_canran', 'xia_yu', 'bishop', 'ohara', 'lorde', 'boland', 'herbert', 'christensen', 'amichai', 'adnan', 'pizarnik', 'dalton', 'brathwaite', 'okigbo', 'krog', 'murray', 'terayama', 'yun_dongju',
    'shakespeare', 'sappho', 'keats', 'eluard', 'bonnefoy', 'dante', 'rumi', 'hafiz', 'goethe', 'blake', 'shelley', 'hugo', 'verlaine', 'pushkin', 'mayakovsky', 'machado', 'huidobro', 'brodsky', 'montale', 'soyinka', 'dai_wangshu', 'ai_qing', 'bian_zhilin', 'feng_zhi',
    'ling_yu', 'ashbery', 'atwood', 'okri', 'cao_yubo', 'chen_mie', 'luo_feng', 'huang_yubang', 'deng_xiaohua', 'yuan_zhaochang', 'guan_mengnan', 'ng_mei_kwan', 'mary_oliver', 'anne_sexton', 'robert_lowell', 'wordsworth', 'byron', 'gibran', 'pasternak', 'coleridge', 'yeats', 'robert_frost', 'ezra_pound', 'wallace_stevens',
    'song_zijiang', 'chen_tszhim', 'zheng_zhengheng', 'zhou_hanhui', 'tsang_wingchung', 'yim_honyam', 'lo_chunyu', 'xu_lizhi', 'yang_biwei', 'cao_shuying', 'wang_erdong', 'hu_sang', 'yang_qingxiang', 'saihate_tahi', 'fuzuki_yumi', 'akegata_misei', 'okamoto_maho', 'shibata_satoko', 'kishida_masayuki', 'weinberger', 'hijazi', 'takahashi_mutsuo', 'lleshanaku', 'drawert', 'coral_bracho', 'ouyang_jianghe', 'hung_hung', 'wu_yin_ching', 'yip_fai', 'dragomoshchenko', 'bejan_matur', 'cd_wright', 'maria_baranda', 'muldoon', 'bonvicino', 'scheuermann', 'salamun', 'vivek_narayanan', 'chen_ko_hua', 'lo_chih_cheng', 'tian_yuan', 'wong_leung_wo', 'xi_chuan', 'yao_feng', 'yu_xiang', 'aase_berg', 'conchitina_cruz', 'menna_elfyn', 'lee_seong_bok', 'tim_lilburn', 'zeyar_lynn', 'dunya_mikhail', 'peter_minter', 'tomasz_rozycki', 'olvido_garcia_valdes', 'jeffrey_yang', 'raul_zurita', 'han_dong', 'lan_lan', 'un_sio_san', 'ye_mimi', 'agi_mishol', 'anne_waldman', 'chen_li', 'etienne_lalonde', 'fernando_pinto_do_amaral', 'gemma_gorga', 'ghassan_zaqtan', 'gleb_shulpyakov', 'jean_michel_espitallier', 'ko_ko_thett', 'mohammed_bennis', 'nikola_madzirov', 'noriko_mizuta', 'peter_cole', 'song_lin', 'wang_xiaoni', 'yoko_tawada', 'agnes_lam', 'anja_utler', 'charles_bernstein', 'chen_dongdong', 'chen_xianfa', 'chow_yiu_fai', 'dmitry_vedenyapin', 'gabeba_baderoon', 'george_szirtes', 'haris_vlavianos', 'javier_bello', 'john_burnside', 'julia_fiedorczuk', 'lorna_crozier', 'major_jackson', 'maram_al_masri', 'moon_chung_hee', 'hirata_toshiko', 'nuno_judice', 'jerome_game', 'semezdin_mehmedinovic', 'mark_tredinnick', 'cui_jian', 'ana_luisa_amaral', 'maxim_amelin', 'renato_sandoval', 'jen_bervin', 'ana_blandiana', 'tamim_al_barghouti', 'abbas_beydoun', 'milosz_biedrzycki', 'derek_chung', 'louise_dupre', 'forrest_gander', 'hwang_yuwon', 'maozi', 'mathura', 'sergio_raimondi', 'ana_ristovic', 'satchidanandan', 'martin_solotruk', 'ales_steger', 'maria_stepanova', 'krisztina_toth', 'ijeoma_umebinyuo', 'anastassis_vistonitis', 'jan_wagner', 'ernest_wichner', 'yang_chiahsien', 'yasuhiro_yotsumoto', 'yu_youyou', 'zhou_yunpeng', 'diana_bellessi', 'olga_sedakova', 'will_alexander', 'frank_baez', 'yvon_le_men', 'koike_masayo', 'lesley_harrison', 'daniela_danz', 'lu_yating', 'jiang_tao', 'lu_dean', 'ya_shi', 'collier_nogues', 'florence_ng', 'bai_hua', 'don_mee_choi', 'aura_christi', 'afrizal_malna', 'wolfgang_kubin', 'wang_xiaolong', 'yolanda_castano', 'si_rongyun', 'lidija_dimkovska', 'liang_xiaoming', 'yu_fan', 'zhou_yu', 'kiwao_nomura', 'senadin_musabegovic', 'maria_negroni', 'srikanth_reddy', 'you_yipiao', 'alvin_pang', 'hai_sui_yu', 'kulleh_grasi', 'osaki_sayaka', 'jacky_yuen', 'ye_hui', 'zhu_yu', 'jiang_libo', 'li_nan', 'du_lulu', 'marin_sorescu', 'nichita_stanescu', 'vasko_popa', 'miroslav_antic', 'tadeusz_rozewicz', 'vaclav_hrabe', 'ivan_wernisch', 'dezso_tandori', 'agnes_nemes_nagy', 'janos_pilinszky', 'attila_jozsef', 'nikola_vaptsarov', 'blaga_dimitrova', 'ales_debeljak', 'georgi_gospodinov', 'kapka_kassabova', 'zhou_mengdie', 'ya_xian', 'bai_qiu', 'lin_hengtai', 'chin_lien', 'chen_chienwu', 'hsi_mujung', 'hsiang_yang', 'tang_chuan', 'ching_hsianghai', 'lin_wanyu', 'yeh_ching', 'cao_cao', 'li_he', 'homer',
    'song_yu', 'cai_wenji', 'cao_zhi', 'ruan_ji', 'ji_kang', 'xie_lingyun', 'xie_tiao', 'yu_xin', 'chen_ziang', 'zhang_ruoxu', 'meng_haoran', 'gao_shi', 'cen_shen', 'wang_changling', 'liu_yuxi', 'liu_zongyuan', 'han_yu', 'du_mu', 'wen_tingyun', 'li_yu', 'liu_yong', 'ouyang_xiu', 'wang_anshi', 'huang_tingjian', 'lu_you', 'yang_wanli', 'jiang_kui', 'wen_tianxiang', 'guan_hanqing', 'ma_zhiyuan', 'gao_qi', 'gong_zizhen', 'wen_yiduo', 'lin_huiyin', 'zhu_xiang', 'fei_ming', 'xin_di', 'mu_dan', 'niu_han', 'chang_yao', 'shi_zhi', 'duo_duo', 'zhang_zao', 'ji_xian', 'shang_qin', 'dai_tian', 'ji_hun', 'wang_jiaxin',
    'qu_yuan', 'yin_jifu', 'xu_mu_furen', 'jing_ke', 'xiang_yu', 'sima_xiangru', 'tao_yuanming', 'yu_xuanji', 'wei_zhuang', 'qiao_ji', 'ono_no_komachi', 'matsuo_basho', 'nakahara_chuya', 'hwang_jini', 'ho_xuan_huong', 'virgil', 'ovid', 'petrarch', 'christine_de_pizan', 'al_mutanabbi', 'al_khansa', 'omar_khayyam', 'hafez', 'kalidasa', 'mirabai', 'phillis_wheatley', 'paul_laurence_dunbar', 'juan_latino', 'sor_juana', 'luis_de_gongora', 'gregorio_de_matos', 'pindar', 'theocritus', 'hesiod', 'horace', 'catullus', 'lucretius', 'geoffrey_chaucer', 'william_shakespeare', 'john_milton', 'william_blake', 'john_keats', 'robert_burns', 'dafydd_ap_gwilym', 'thomas_moore', 'francois_villon', 'pierre_de_ronsard', 'victor_hugo', 'stephane_mallarme', 'walther_von_der_vogelweide', 'friedrich_holderlin', 'heinrich_heine', 'ludovico_ariosto', 'torquato_tasso', 'giacomo_leopardi', 'garcilaso_de_la_vega', 'rosalia_de_castro', 'luis_de_camoes', 'alexander_pushkin', 'mikhail_lermontov', 'fyodor_tyutchev', 'taras_shevchenko', 'adam_mickiewicz', 'sandor_petofi', 'karel_hynek_macha', 'snorri_sturluson', 'henrik_wergeland', 'esaias_tegner', 'nikolaj_grundtvig', 'joost_van_den_vondel', 'mihai_eminescu', 'dionysios_solomos', 'edgar_allan_poe', 'henry_wadsworth_longfellow', 'emma_lazarus', 'archibald_lampman', 'ruben_dario', 'jose_marti', 'zhuangzi', 'tang_xianzu', 'kakinomoto_no_hitomaro', 'murasaki_shikibu', 'saigyo', 'yosa_buson', 'yosano_akiko', 'ishikawa_takuboku', 'jeong_cheol', 'heo_nanseolheon', 'nguyen_du', 'jose_rizal', 'aeschylus', 'sophocles', 'euripides', 'martial', 'bertrand_de_born', 'edmund_spenser', 'john_donne', 'alexander_pope', 'alfred_tennyson', 'robert_browning', 'christina_rossetti', 'alphonse_de_lamartine', 'alfred_de_musset', 'theophile_gautier', 'friedrich_schiller', 'novalis', 'annette_von_droste', 'ugo_foscolo', 'lope_de_vega', 'gustavo_adolfo_becquer', 'cesario_verde', 'nikolay_nekrasov', 'lesya_ukrainka', 'juliusz_slowacki', 'cyprian_norwid', 'france_preseren', 'janis_rainis', 'johan_ludvig_runeberg', 'ferdowsi', 'saadi', 'nizami_ganjavi', 'abu_nuwas', 'ibn_arabi', 'yunus_emre', 'kabir', 'amir_khusrau', 'alisher_navoi', 'anne_bradstreet', 'frances_harper', 'jose_hernandez', 'olavo_bilac', 'equiano', 'gabriel_placido', 'jacob_van_maerlant',
  ];
  if (window.KOP_PACKS && window.KOP_PACKS.getPortraitIds) {
    window.KOP_PACKS.getPortraitIds().forEach(id => { if (!RASTER_PORTRAIT_IDS.includes(id)) RASTER_PORTRAIT_IDS.push(id); });
  }
  const portraitImages = {};
  function ensurePortraitImage(id){
    if(!RASTER_PORTRAIT_IDS.includes(id)) return null;
    let img = portraitImages[id];
    if(!img){
      img = new Image();
      img.decoding = 'async';
      img.src = `assets/portraits/${id}.jpg?v=20261219`;
      portraitImages[id] = img;
    }
    return img;
  }

  const RASTER_SPRITES = {};
  const RASTER_SPRITE_IDS = [
    'neruda','angelou','darwish','szymborska','heaney','paz',
    'plath','ginsberg','thomas','celan','gluck','holub',
    'beidao','hankang','kimhyesoon','tanikawa','xixi','walcott',
    'carson','vuong','harjo','limon','gorman','borges',
    'yeshi','transtromer','haizi','mandelstam','zagajewski','lofu','vallejo','liaowei',
    'adonis','pessoa','yugwongchung','zhengchouyu','rilke','eliot','akhmatova','lorca',
    'dickinson','whitman','baudelaire','tagore','rimbaud','basho','sushi','libai','dufu','baijuyi','wangwei','lishangyin','liqzhao','xinqiji','quyuan','taoyuanming',
    'w_h_auden',
    'carol_ann_duffy',
    'simon_armitage',
    'imtiaz_dharker',
    'linton_kwesi_johnson',
    'claudia_rankine',
    'tracy_k_smith',
    'natasha_trethewey',
    'niyi_osundare',
    'kwame_dawes',
    'warsan_shire',
    'tishani_doshi',
    'fady_joudah',
    'rupi_kaur',
    'yin_jiang',
    'choi_yan_pui',
    'yang_mu',
    'nalan_xingde',
    'xu_zhimo',
    'li_jinfa',
    'guillaume_apollinaire',
    'rene_char',
    'czeslaw_milosz',
    'edith_sodergran',
    'gary_snyder',
    'nicanor_parra',
    'gabriela_mistral',
    'nazim_hikmet',
    'nizar_qabbani',
    'faiz_ahmed_faiz',
    'kamala_das',
    'forugh_farrokhzad',
    'constantine_cavafy',
    'george_seferis',
    'philip_larkin',
    'ted_hughes',
    'adrienne_rich',
    'marina_tsvetaeva',
    'leopold_sedar_senghor',
    'aime_cesaire',
    'gu_cheng', 'shu_ting', 'zhai_yongming', 'yu_jian', 'zheng_xiaoqiong', 'yu_xiuhua', 'huang_canran', 'xia_yu', 'bishop', 'ohara', 'lorde', 'boland', 'herbert', 'christensen', 'amichai', 'adnan', 'pizarnik', 'dalton', 'brathwaite', 'okigbo', 'krog', 'murray', 'terayama', 'yun_dongju',
    'shakespeare', 'sappho', 'keats', 'eluard', 'bonnefoy', 'dante', 'rumi', 'hafiz', 'goethe', 'blake', 'shelley', 'hugo', 'verlaine', 'pushkin', 'mayakovsky', 'machado', 'huidobro', 'brodsky', 'montale', 'soyinka', 'dai_wangshu', 'ai_qing', 'bian_zhilin', 'feng_zhi',
    'ling_yu', 'ashbery', 'atwood', 'okri', 'cao_yubo', 'chen_mie', 'luo_feng', 'huang_yubang', 'deng_xiaohua', 'yuan_zhaochang', 'guan_mengnan', 'ng_mei_kwan', 'mary_oliver', 'anne_sexton', 'robert_lowell', 'wordsworth', 'byron', 'gibran', 'pasternak', 'coleridge', 'yeats', 'robert_frost', 'ezra_pound', 'wallace_stevens',
    'song_zijiang', 'chen_tszhim', 'zheng_zhengheng', 'zhou_hanhui', 'tsang_wingchung', 'yim_honyam', 'lo_chunyu', 'xu_lizhi', 'yang_biwei', 'cao_shuying', 'wang_erdong', 'hu_sang', 'yang_qingxiang', 'saihate_tahi', 'fuzuki_yumi', 'akegata_misei', 'okamoto_maho', 'shibata_satoko', 'kishida_masayuki', 'weinberger', 'hijazi', 'takahashi_mutsuo', 'lleshanaku', 'drawert', 'coral_bracho', 'ouyang_jianghe', 'hung_hung', 'wu_yin_ching', 'yip_fai', 'dragomoshchenko', 'bejan_matur', 'cd_wright', 'maria_baranda', 'muldoon', 'bonvicino', 'scheuermann', 'salamun', 'vivek_narayanan', 'chen_ko_hua', 'lo_chih_cheng', 'tian_yuan', 'wong_leung_wo', 'xi_chuan', 'yao_feng', 'yu_xiang', 'aase_berg', 'conchitina_cruz', 'menna_elfyn', 'lee_seong_bok', 'tim_lilburn', 'zeyar_lynn', 'dunya_mikhail', 'peter_minter', 'tomasz_rozycki', 'olvido_garcia_valdes', 'jeffrey_yang', 'raul_zurita', 'han_dong', 'lan_lan', 'un_sio_san', 'ye_mimi', 'agi_mishol', 'anne_waldman', 'chen_li', 'etienne_lalonde', 'fernando_pinto_do_amaral', 'gemma_gorga', 'ghassan_zaqtan', 'gleb_shulpyakov', 'jean_michel_espitallier', 'ko_ko_thett', 'mohammed_bennis', 'nikola_madzirov', 'noriko_mizuta', 'peter_cole', 'song_lin', 'wang_xiaoni', 'yoko_tawada', 'agnes_lam', 'anja_utler', 'charles_bernstein', 'chen_dongdong', 'chen_xianfa', 'chow_yiu_fai', 'dmitry_vedenyapin', 'gabeba_baderoon', 'george_szirtes', 'haris_vlavianos', 'javier_bello', 'john_burnside', 'julia_fiedorczuk', 'lorna_crozier', 'major_jackson', 'maram_al_masri', 'moon_chung_hee', 'hirata_toshiko', 'nuno_judice', 'jerome_game', 'semezdin_mehmedinovic', 'mark_tredinnick', 'cui_jian', 'ana_luisa_amaral', 'maxim_amelin', 'renato_sandoval', 'jen_bervin', 'ana_blandiana', 'tamim_al_barghouti', 'abbas_beydoun', 'milosz_biedrzycki', 'derek_chung', 'louise_dupre', 'forrest_gander', 'hwang_yuwon', 'maozi', 'mathura', 'sergio_raimondi', 'ana_ristovic', 'satchidanandan', 'martin_solotruk', 'ales_steger', 'maria_stepanova', 'krisztina_toth', 'ijeoma_umebinyuo', 'anastassis_vistonitis', 'jan_wagner', 'ernest_wichner', 'yang_chiahsien', 'yasuhiro_yotsumoto', 'yu_youyou', 'zhou_yunpeng', 'diana_bellessi', 'olga_sedakova', 'will_alexander', 'frank_baez', 'yvon_le_men', 'koike_masayo', 'lesley_harrison', 'daniela_danz', 'lu_yating', 'jiang_tao', 'lu_dean', 'ya_shi', 'collier_nogues', 'florence_ng', 'bai_hua', 'don_mee_choi', 'aura_christi', 'afrizal_malna', 'wolfgang_kubin', 'wang_xiaolong', 'yolanda_castano', 'si_rongyun', 'lidija_dimkovska', 'liang_xiaoming', 'yu_fan', 'zhou_yu', 'kiwao_nomura', 'senadin_musabegovic', 'maria_negroni', 'srikanth_reddy', 'you_yipiao', 'alvin_pang', 'hai_sui_yu', 'kulleh_grasi', 'osaki_sayaka', 'jacky_yuen', 'ye_hui', 'zhu_yu', 'jiang_libo', 'li_nan', 'du_lulu', 'marin_sorescu', 'nichita_stanescu', 'vasko_popa', 'miroslav_antic', 'tadeusz_rozewicz', 'vaclav_hrabe', 'ivan_wernisch', 'dezso_tandori', 'agnes_nemes_nagy', 'janos_pilinszky', 'attila_jozsef', 'nikola_vaptsarov', 'blaga_dimitrova', 'ales_debeljak', 'georgi_gospodinov', 'kapka_kassabova', 'zhou_mengdie', 'ya_xian', 'bai_qiu', 'lin_hengtai', 'chin_lien', 'chen_chienwu', 'hsi_mujung', 'hsiang_yang', 'tang_chuan', 'ching_hsianghai', 'lin_wanyu', 'yeh_ching', 'cao_cao', 'li_he', 'homer',
    'song_yu', 'cai_wenji', 'cao_zhi', 'ruan_ji', 'ji_kang', 'xie_lingyun', 'xie_tiao', 'yu_xin', 'chen_ziang', 'zhang_ruoxu', 'meng_haoran', 'gao_shi', 'cen_shen', 'wang_changling', 'liu_yuxi', 'liu_zongyuan', 'han_yu', 'du_mu', 'wen_tingyun', 'li_yu', 'liu_yong', 'ouyang_xiu', 'wang_anshi', 'huang_tingjian', 'lu_you', 'yang_wanli', 'jiang_kui', 'wen_tianxiang', 'guan_hanqing', 'ma_zhiyuan', 'gao_qi', 'gong_zizhen', 'wen_yiduo', 'lin_huiyin', 'zhu_xiang', 'fei_ming', 'xin_di', 'mu_dan', 'niu_han', 'chang_yao', 'shi_zhi', 'duo_duo', 'zhang_zao', 'ji_xian', 'shang_qin', 'dai_tian', 'ji_hun', 'wang_jiaxin',
    'qu_yuan', 'yin_jifu', 'xu_mu_furen', 'jing_ke', 'xiang_yu', 'sima_xiangru', 'tao_yuanming', 'yu_xuanji', 'wei_zhuang', 'qiao_ji', 'ono_no_komachi', 'matsuo_basho', 'nakahara_chuya', 'hwang_jini', 'ho_xuan_huong', 'virgil', 'ovid', 'petrarch', 'christine_de_pizan', 'al_mutanabbi', 'al_khansa', 'omar_khayyam', 'hafez', 'kalidasa', 'mirabai', 'phillis_wheatley', 'paul_laurence_dunbar', 'juan_latino', 'sor_juana', 'luis_de_gongora', 'gregorio_de_matos', 'pindar', 'theocritus', 'hesiod', 'horace', 'catullus', 'lucretius', 'geoffrey_chaucer', 'william_shakespeare', 'john_milton', 'william_blake', 'john_keats', 'robert_burns', 'dafydd_ap_gwilym', 'thomas_moore', 'francois_villon', 'pierre_de_ronsard', 'victor_hugo', 'stephane_mallarme', 'walther_von_der_vogelweide', 'friedrich_holderlin', 'heinrich_heine', 'ludovico_ariosto', 'torquato_tasso', 'giacomo_leopardi', 'garcilaso_de_la_vega', 'rosalia_de_castro', 'luis_de_camoes', 'alexander_pushkin', 'mikhail_lermontov', 'fyodor_tyutchev', 'taras_shevchenko', 'adam_mickiewicz', 'sandor_petofi', 'karel_hynek_macha', 'snorri_sturluson', 'henrik_wergeland', 'esaias_tegner', 'nikolaj_grundtvig', 'joost_van_den_vondel', 'mihai_eminescu', 'dionysios_solomos', 'edgar_allan_poe', 'henry_wadsworth_longfellow', 'emma_lazarus', 'archibald_lampman', 'ruben_dario', 'jose_marti', 'zhuangzi', 'tang_xianzu', 'kakinomoto_no_hitomaro', 'murasaki_shikibu', 'saigyo', 'yosa_buson', 'yosano_akiko', 'ishikawa_takuboku', 'jeong_cheol', 'heo_nanseolheon', 'nguyen_du', 'jose_rizal', 'aeschylus', 'sophocles', 'euripides', 'martial', 'bertrand_de_born', 'edmund_spenser', 'john_donne', 'alexander_pope', 'alfred_tennyson', 'robert_browning', 'christina_rossetti', 'alphonse_de_lamartine', 'alfred_de_musset', 'theophile_gautier', 'friedrich_schiller', 'novalis', 'annette_von_droste', 'ugo_foscolo', 'lope_de_vega', 'gustavo_adolfo_becquer', 'cesario_verde', 'nikolay_nekrasov', 'lesya_ukrainka', 'juliusz_slowacki', 'cyprian_norwid', 'france_preseren', 'janis_rainis', 'johan_ludvig_runeberg', 'ferdowsi', 'saadi', 'nizami_ganjavi', 'abu_nuwas', 'ibn_arabi', 'yunus_emre', 'kabir', 'amir_khusrau', 'alisher_navoi', 'anne_bradstreet', 'frances_harper', 'jose_hernandez', 'olavo_bilac', 'equiano', 'gabriel_placido', 'jacob_van_maerlant',
  ];
  if (window.KOP_PACKS && window.KOP_PACKS.getSpriteIds) {
    window.KOP_PACKS.getSpriteIds().forEach(id => { if (!RASTER_SPRITE_IDS.includes(id)) RASTER_SPRITE_IDS.push(id); });
  }
  const POSE_MAP_STD = { idle:0, walk:0, light:1, heavy:2, sweep:2, special:3, special2:2, super:3, throw:1, block:0, hit:0, ko:0 };
  const TARGET_WORLD_H = 290;
  let _spriteScanCanvas = null;
  function calibrateSpriteMetrics(rs){
    const img = rs.img;
    const nw = img.naturalWidth || 0, nh = img.naturalHeight || 0;
    if(!nw || !nh) return;
    const isGrid2x2 = (nw === nh) || (Math.abs(nw / nh - 1) < 0.25);
    const cols = isGrid2x2 ? 2 : 4;
    const rows = isGrid2x2 ? 2 : 1;
    const cellW = Math.floor(nw / cols);
    const cellH = Math.floor(nh / rows);
    rs.cols = cols;
    rs.cellW = cellW;
    rs.cellH = cellH;
    let drawW = 324, drawH = 324;
    const frameFootRatio = [0.958, 0.958, 0.958, 0.958];
    try {
      if(!_spriteScanCanvas) _spriteScanCanvas = document.createElement('canvas');
      const scale = Math.min(1, 256 / Math.max(cellW, cellH));
      const sw = Math.max(1, Math.round(cellW * scale));
      const sh = Math.max(1, Math.round(cellH * scale));
      _spriteScanCanvas.width = sw;
      _spriteScanCanvas.height = sh;
      const sctx = _spriteScanCanvas.getContext('2d', { willReadFrequently: true });
      let idleMinY = sh, idleMaxY = 0;
      for(let fi = 0; fi < 4; fi++){
        const sx = (fi % cols) * cellW;
        const sy = Math.floor(fi / cols) * cellH;
        sctx.clearRect(0, 0, sw, sh);
        sctx.drawImage(img, sx, sy, cellW, cellH, 0, 0, sw, sh);
        const data = sctx.getImageData(0, 0, sw, sh).data;
        let minY = sh, maxY = -1;
        for(let y = 0; y < sh; y++){
          const rowOff = y * sw * 4;
          for(let x = 0; x < sw; x++){
            if(data[rowOff + x * 4 + 3] > 32){
              if(y < minY) minY = y;
              if(y > maxY) maxY = y;
            }
          }
        }
        if(maxY >= minY){
          frameFootRatio[fi] = (maxY + 1) / sh;
          if(fi === 0){ idleMinY = minY; idleMaxY = maxY; }
        }
      }
      if(idleMaxY > idleMinY){
        const idleRatio = (idleMaxY - idleMinY + 1) / sh;
        drawH = Math.max(275, Math.min(480, TARGET_WORLD_H / idleRatio));
        drawW = drawH * (cellW / cellH);
      }
    } catch(e) {
      drawW = 324;
      drawH = 324;
    }
    rs.drawW = drawW;
    rs.drawH = drawH;
    rs.frameFootRatio = frameFootRatio;
    rs.calibrated = true;
  }
  function ensureSprite(id){
    if(!RASTER_SPRITE_IDS.includes(id)) return null;
    let rs = RASTER_SPRITES[id];
    if(!rs){
      const img = new Image();
      img.decoding = 'async';
      img.fetchPriority = 'high';
      img.src = `assets/sprites/${id}.png?v=20261219`;
      rs = { img, cols: 4, cellW: 340, cellH: 340, drawW: 324, drawH: 324, frameFootRatio: [0.958, 0.958, 0.958, 0.958], calibrated: false, map: POSE_MAP_STD };
      img.addEventListener('load', () => calibrateSpriteMetrics(rs));
      RASTER_SPRITES[id] = rs;
    }
    return rs;
  }

  // Color helpers for authentic 2-tone & 3-tone cel-shading
  function hexToRgb(hex){
    const h = (hex || '#888888').replace('#','');
    const n = parseInt(h.length===3 ? h.split('').map(c=>c+c).join('') : h, 16);
    return [(n>>16)&255, (n>>8)&255, n&255];
  }
  function shadeHex(hex, factor){
    const [r,g,b] = hexToRgb(hex);
    const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
    return `rgb(${clamp(r*factor)},${clamp(g*factor)},${clamp(b*factor)})`;
  }

  // Tapered, anatomical cel-shaded limb with shadow side & crisp ink outline
  function drawTaperedLimb(ctx, x1, y1, x2, y2, w1, w2, baseCol, curveAmt){
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const nx = -uy, ny = ux;
    const mx = (x1 + x2)*0.5 + nx*(curveAmt || 0);
    const my = (y1 + y2)*0.5 + ny*(curveAmt || 0);
    const mw = (w1 + w2)*0.56;

    // Base fill
    ctx.beginPath();
    ctx.moveTo(x1 + nx*w1, y1 + ny*w1);
    ctx.quadraticCurveTo(mx + nx*mw, my + ny*mw, x2 + nx*w2, y2 + ny*w2);
    ctx.lineTo(x2 - nx*w2, y2 - ny*w2);
    ctx.quadraticCurveTo(mx - nx*mw, my - ny*mw, x1 - nx*w1, y1 - ny*w1);
    ctx.closePath();
    ctx.fillStyle = baseCol;
    ctx.fill();

    // Cel-shade lower/back half
    ctx.save();
    ctx.clip();
    ctx.fillStyle = shadeHex(baseCol, 0.72);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.lineTo(x2 - nx*w2*1.4, y2 - ny*w2*1.4);
    ctx.quadraticCurveTo(mx - nx*mw*1.4, my - ny*mw*1.4, x1 - nx*w1*1.4, y1 - ny*w1*1.4);
    ctx.closePath();
    ctx.fill();

    // Rim highlight on upper edge
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x1 + nx*w1*0.75, y1 + ny*w1*0.75);
    ctx.quadraticCurveTo(mx + nx*mw*0.75, my + ny*mw*0.75, x2 + nx*w2*0.75, y2 + ny*w2*0.75);
    ctx.stroke();
    ctx.restore();

    // Bold Capcom ink outline
    ctx.strokeStyle = '#0c0814';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x1 + nx*w1, y1 + ny*w1);
    ctx.quadraticCurveTo(mx + nx*mw, my + ny*mw, x2 + nx*w2, y2 + ny*w2);
    ctx.lineTo(x2 - nx*w2, y2 - ny*w2);
    ctx.quadraticCurveTo(mx - nx*mw, my - ny*mw, x1 - nx*w1, y1 - ny*w1);
    ctx.closePath();
    ctx.stroke();
  }

  // Sculpted Hair & Headgear (never covers eyes!)
  function drawHairAndHeadgear(ctx, c, hx, hy, R, isPortrait){
    ctx.save();
    ctx.translate(hx, hy);
    const hs = c.hairStyle;
    const ink = '#0c0814';
    const hairDark = shadeHex(c.hair, 0.7);
    const hairHi = shadeHex(c.hair, 1.25);

    // Side locks / Flowing hair framing face
    if(hs === 'flowing'){
      ctx.fillStyle = c.hair; ctx.strokeStyle = ink; ctx.lineWidth = 2.2;
      [[-1, 1], [1, 1]].forEach(([sx])=>{
        ctx.beginPath();
        ctx.moveTo(sx*R*0.86, -R*0.7);
        ctx.quadraticCurveTo(sx*R*1.48, R*0.25, sx*R*1.12, R*1.65);
        ctx.lineTo(sx*R*0.74, R*1.55);
        ctx.quadraticCurveTo(sx*R*0.95, R*0.4, sx*R*0.82, -R*0.42);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      });
    } else if(hs === 'bob'){
      ctx.fillStyle = c.hair; ctx.strokeStyle = ink; ctx.lineWidth = 2.2;
      [-1, 1].forEach(sx=>{
        ctx.beginPath();
        ctx.moveTo(sx*R*0.9, -R*0.7);
        ctx.quadraticCurveTo(sx*R*1.32, R*0.15, sx*R*1.02, R*0.92);
        ctx.lineTo(sx*R*0.72, R*0.8);
        ctx.lineTo(sx*R*0.8, -R*0.45);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      });
    }

    // Crown Hair strictly above brow line (-R*0.45)
    ctx.fillStyle = c.hair; ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
    if(hs === 'wildcurl'){
      for(let i=-3; i<=3; i++){
        ctx.beginPath();
        ctx.arc(i*R*0.27, -R*0.94 + Math.abs(i)*2.5, R*0.36, 0, Math.PI*2);
        ctx.fill(); ctx.stroke();
      }
    } else if(hs === 'bun'){
      ctx.beginPath(); ctx.arc(-R*0.62, -R*1.15, R*0.42, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-R*0.96, -R*0.46); ctx.quadraticCurveTo(-R*0.88, -R*1.22, 0, -R*1.20);
      ctx.quadraticCurveTo(R*0.88, -R*1.22, R*0.96, -R*0.46);
      ctx.quadraticCurveTo(0, -R*0.76, -R*0.96, -R*0.46);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-R*0.98, -R*0.42);
      ctx.quadraticCurveTo(-R*0.90, -R*1.22, 0, -R*1.20);
      ctx.quadraticCurveTo(R*0.94, -R*1.18, R*0.98, -R*0.42);
      ctx.quadraticCurveTo(R*0.35, -R*0.78, -R*0.2, -R*0.66);
      ctx.quadraticCurveTo(-R*0.62, -R*0.62, -R*0.98, -R*0.42);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Hair specular streak
      ctx.strokeStyle = hairHi; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-R*0.5, -R*0.96); ctx.quadraticCurveTo(0, -R*1.08, R*0.5, -R*0.95); ctx.stroke();
    }

    // Iconic Headwear
    ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
    if(hs === 'beret'){
      ctx.fillStyle = '#181c2b';
      ctx.beginPath(); ctx.ellipse(-R*0.12, -R*0.98, R*1.28, R*0.46, -0.18, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#2d354d';
      ctx.beginPath(); ctx.ellipse(-R*0.2, -R*1.08, R*0.85, R*0.22, -0.18, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = c.accentCol; ctx.fillRect(-2, -R*1.46, 4, 7);
    } else if(hs === 'flatcap'){
      ctx.fillStyle = '#5c432d';
      ctx.beginPath(); ctx.ellipse(R*0.1, -R*0.88, R*1.22, R*0.44, 0.06, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#382819'; ctx.fillRect(0, -R*0.74, R*1.28, R*0.22); ctx.strokeRect(0, -R*0.74, R*1.28, R*0.22);
    } else if(hs === 'turban'){
      // Maya Angelou's majestic African-print headwrap crown
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.ellipse(0, -R*0.92, R*1.18, R*0.68, -0.05, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = c.topCol; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(-R*0.95, -R*0.92); ctx.quadraticCurveTo(0, -R*0.52, R*0.95, -R*0.92); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-R*0.75, -R*1.18); ctx.quadraticCurveTo(0, -R*0.82, R*0.75, -R*1.18); ctx.stroke();
    } else if(hs === 'keffiyeh'){
      // Framed cleanly around crown & sides without blocking face
      ctx.fillStyle = '#f2efe6';
      ctx.beginPath();
      ctx.moveTo(-R*1.12, R*1.15); ctx.lineTo(-R*1.12, -R*0.45);
      ctx.quadraticCurveTo(-R*1.0, -R*1.28, 0, -R*1.24);
      ctx.quadraticCurveTo(R*1.0, -R*1.28, R*1.12, -R*0.45);
      ctx.lineTo(R*1.12, R*1.15); ctx.lineTo(R*0.84, R*1.15);
      ctx.lineTo(R*0.86, -R*0.58);
      ctx.quadraticCurveTo(0, -R*0.78, -R*0.86, -R*0.58);
      ctx.lineTo(-R*0.84, R*1.15); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#18181f'; ctx.fillRect(-R*1.08, -R*0.98, R*2.16, R*0.22);
    } else if(hs === 'headband'){
      // Amanda Gorman's iconic crimson padded satin headband crown!
      ctx.fillStyle = '#e01e37';
      ctx.beginPath();
      ctx.arc(0, -R*0.42, R*1.06, Math.PI*1.08, Math.PI*1.92);
      ctx.lineWidth = R*0.32; ctx.strokeStyle = '#e01e37'; ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = ink; ctx.stroke();
    } else if(hs === 'fedora'){
      // Fernando Pessoa's Lisbon fedora hat!
      ctx.fillStyle = '#181a24';
      ctx.beginPath(); ctx.ellipse(0, -R*0.86, R*1.42, R*0.26, -0.04, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-R*0.82, -R*1.48, R*1.64, R*0.64, 8); ctx.fill(); ctx.stroke();
    }

    // Glasses
    if(c.glasses){
      ctx.strokeStyle = c.id === 'beidao' ? '#181822' : '#ffd166';
      ctx.lineWidth = isPortrait ? 2.8 : 2.0;
      ctx.fillStyle = 'rgba(180, 235, 255, 0.22)';
      ctx.beginPath(); ctx.arc(-R*0.32, -R*0.14, R*0.27, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(R*0.38, -R*0.14, R*0.27, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-R*0.05, -R*0.14); ctx.lineTo(R*0.11, -R*0.14); ctx.stroke();
    }
    ctx.restore();
  }

  // === 2000s BENGUS / ALPHA 3 HEROIC PORTRAIT RENDERER ===
  // Elegant loading placeholder: dark silhouette + accent glow + shimmer.
  // (Replaces the old flat procedural cartoon faces while raster art loads.)
  function drawSilhouettePortrait(ctx, c, x, y, w, h){
    const t = performance.now() / 1000;
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const bg = ctx.createLinearGradient(x, y, x, y + h);
    bg.addColorStop(0, '#0b1128'); bg.addColorStop(0.6, '#101a3d'); bg.addColorStop(1, '#05070f');
    ctx.fillStyle = bg; ctx.fillRect(x, y, w, h);
    // Accent halo behind the silhouette
    const cx = x + w/2, cy = y + h*0.44, R = Math.min(w, h);
    const halo = ctx.createRadialGradient(cx, cy, R*0.05, cx, cy, R*0.62);
    halo.addColorStop(0, (c.accentCol || '#ffd166') + '55');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo; ctx.fillRect(x, y, w, h);
    // Head + shoulders silhouette
    ctx.fillStyle = 'rgba(4,6,16,0.92)';
    ctx.strokeStyle = c.accentCol || '#ffd166';
    ctx.lineWidth = Math.max(1.5, R*0.008);
    ctx.shadowColor = c.accentCol || '#ffd166';
    ctx.shadowBlur = 14 + 8*Math.sin(t*3.2);
    ctx.beginPath(); ctx.arc(cx, y + h*0.40, R*0.20, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - R*0.42, y + h);
    ctx.quadraticCurveTo(cx - R*0.40, y + h*0.66, cx - R*0.16, y + h*0.60);
    ctx.lineTo(cx + R*0.16, y + h*0.60);
    ctx.quadraticCurveTo(cx + R*0.40, y + h*0.66, cx + R*0.42, y + h);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    // Shimmer sweep
    const sx = x + ((t*0.55) % 1.6 - 0.3) * w;
    const shim = ctx.createLinearGradient(sx - w*0.22, y, sx + w*0.22, y);
    shim.addColorStop(0, 'rgba(255,255,255,0)');
    shim.addColorStop(0.5, 'rgba(255,255,255,0.13)');
    shim.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shim; ctx.fillRect(x, y, w, h);
    if(h >= 110){
      ctx.fillStyle = 'rgba(220,230,250,0.92)';
      ctx.font = `bold ${Math.max(13, Math.min(19, w*0.075))}px "Noto Sans TC", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(c.nameZh || c.name || '', cx, y + h - 30);
      ctx.fillStyle = 'rgba(160,180,220,0.85)';
      ctx.font = '12px "Noto Sans TC", sans-serif';
      ctx.fillText('載入中 LOADING…', cx, y + h - 12);
    }
    ctx.restore();
  }

  function drawPortrait(ctx, c, x, y, w, h, flip, expr){
    const rImg = ensurePortraitImage(c.id);
    if(rImg && rImg.complete && rImg.naturalWidth > 0){
      ctx.save();
      ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      ctx.translate(x + w/2, y + h/2);
      if(flip) ctx.scale(-1, 1);
      const scale = Math.max(w / rImg.naturalWidth, h / rImg.naturalHeight);
      const dw = rImg.naturalWidth * scale, dh = rImg.naturalHeight * scale;
      ctx.drawImage(rImg, -dw/2, -dh/2, dw, dh);
      if(expr === 'attack' || expr === 'super'){
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(255, 190, 90, 0.16)';
        ctx.fillRect(-w/2, -h/2, w, h);
      }
      ctx.restore();
      return;
    }
    drawSilhouettePortrait(ctx, c, x, y, w, h);
  }

  function drawWeaponProp(ctx, c, hx, hy, time, rotBonus){
    ctx.save();
    ctx.translate(hx, hy);
    if(rotBonus) ctx.rotate(rotBonus);
    const p = c.prop;
    ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.4;

    if(p === 'pen' || p === 'quill'){
      ctx.rotate(-0.55);
      ctx.fillStyle = c.id === 'neruda' ? '#2ec4b6' : '#ffd166';
      ctx.beginPath(); ctx.moveTo(-4, 8); ctx.lineTo(-7, -46); ctx.lineTo(0, -68); ctx.lineTo(7, -46); ctx.lineTo(4, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-1.5, -68, 3, 18);
      // Glowing ink aura at nib
      ctx.fillStyle = c.accentCol; ctx.globalAlpha = 0.55 + 0.3*Math.sin(time*12);
      ctx.beginPath(); ctx.arc(0, -70, 9, 0, Math.PI*2); ctx.fill();
    } else if(p === 'spade' || p === 'oar'){
      ctx.rotate(-0.42);
      ctx.fillStyle = '#6e4726'; ctx.fillRect(-4, -64, 8, 128); ctx.strokeRect(-4, -64, 8, 128);
      ctx.fillStyle = p === 'spade' ? '#b0bac7' : '#d4a373';
      ctx.beginPath(); ctx.moveTo(-16, -64); ctx.lineTo(16, -64); ctx.lineTo(11, -104); ctx.lineTo(-11, -104); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'scissors'){
      ctx.rotate(-0.35);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-12, -56); ctx.lineTo(0, -40); ctx.lineTo(12, -56); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(-9, 10, 9, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(9, 10, 9, 0, Math.PI*2); ctx.stroke();
    } else if(p === 'sunstone' || p === 'planet' || p === 'aleph'){
      ctx.rotate(time * 2.4);
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.arc(0, -18, 19, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, -18, 30, 8, 0.35, 0, Math.PI*2); ctx.stroke();
    } else if(p === 'sax'){
      ctx.fillStyle = '#f4a261';
      ctx.beginPath(); ctx.moveTo(-6, -38); ctx.lineTo(6, -38); ctx.lineTo(18, 12); ctx.lineTo(-3, 18); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'mic' || p === 'lantern' || p === 'laurel'){
      ctx.fillStyle = '#ffd166'; ctx.fillRect(-4, -34, 8, 36);
      ctx.beginPath(); ctx.arc(0, -40, 12, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    } else if(p === 'olive' || p === 'snowbranch' || p === 'ironrose' || p === 'iris'){
      ctx.rotate(-0.3);
      ctx.strokeStyle = '#5c4028'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -48); ctx.stroke();
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.arc(0, -52, 12, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-10, -28, 9, 4, -0.5, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(10, -20, 9, 4, 0.5, 0, Math.PI*2); ctx.fill();
    } else if(p === 'volcano_wing'){
      ctx.fillStyle = '#ff4d4d';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-38, -50); ctx.lineTo(-10, -24); ctx.lineTo(-28, -64); ctx.lineTo(8, -14); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'crystal' || p === 'microscope'){
      ctx.fillStyle = '#9bf6ff';
      ctx.beginPath(); ctx.moveTo(0, -56); ctx.lineTo(14, -22); ctx.lineTo(0, 8); ctx.lineTo(-14, -22); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'origami' || p === 'butterfly' || p === 'crow'){
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(-24, -36); ctx.lineTo(-6, -8); ctx.lineTo(24, -36); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'harmonium' || p === 'typewriter' || p === 'camera'){
      ctx.fillStyle = '#2d2438'; ctx.fillRect(-18, -22, 36, 22); ctx.strokeRect(-18, -22, 36, 22);
      ctx.fillStyle = p === 'camera' ? '#70d6ff' : '#f5f2eb';
      if(p === 'camera'){ ctx.beginPath(); ctx.arc(0, -11, 8, 0, Math.PI*2); ctx.fill(); ctx.stroke(); }
      else { ctx.fillRect(-13, -18, 26, 7); }
    } else if(p === 'teacup'){
      ctx.fillStyle = '#f2efe6';
      ctx.beginPath(); ctx.arc(0, -14, 12, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#80ed99'; ctx.fillRect(-9, -15, 18, 3);
    } else if(p === 'wheat'){
      ctx.rotate(-0.35);
      ctx.fillStyle = '#ffd166';
      [-6, 0, 6].forEach(wx => { ctx.fillRect(wx-2, -48, 4, 52); ctx.beginPath(); ctx.ellipse(wx, -54, 4, 10, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke(); });
    } else if(p === 'stele' || p === 'ice'){
      ctx.fillStyle = p === 'ice' ? '#9bf6ff' : '#3d394a';
      ctx.beginPath(); ctx.roundRect(-10, -56, 20, 64, 4); ctx.fill(); ctx.stroke();
    } else if(c.id === 'libai'){
      ctx.rotate(-0.45);
      ctx.fillStyle = '#70d6ff';
      ctx.beginPath(); ctx.moveTo(-4, 6); ctx.lineTo(-5, -72); ctx.lineTo(0, -88); ctx.lineTo(5, -72); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd166'; ctx.fillRect(-11, -2, 22, 6);
    } else {
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.arc(0, -18, 11, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function drawCompanion(ctx, c, x, y, facing, time){
    if(!c.companion || c.companion === 'none') return;
    ctx.save();
    if(c.companion === 'cat'){
      const cx = x - facing * 82, cy = y - 2;
      ctx.fillStyle = '#11111a';
      ctx.fillRect(cx-16, cy-22, 32, 16);
      ctx.beginPath(); ctx.arc(cx + facing*16, cy-25, 10, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + facing*19, cy-27, 2.5, 0, Math.PI*2); ctx.stroke();
      ctx.strokeStyle = '#11111a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx - facing*16, cy-16); ctx.quadraticCurveTo(cx - facing*34, cy-40 + Math.sin(time*7)*8, cx - facing*22, cy-48); ctx.stroke();
    } else if(c.companion === 'butterfly' || c.companion === 'bees' || c.companion === 'crane' || c.companion === 'bird'){
      for(let i=0; i<3; i++){
        const bx = x + Math.cos(time*3.2 + i*2.1) * 72;
        const by = y - 195 + Math.sin(time*4.5 + i*1.7) * 32;
        ctx.fillStyle = c.accentCol;
        ctx.beginPath();
        ctx.ellipse(bx-6, by, 8, 4.5, Math.sin(time*18+i)*0.55, 0, Math.PI*2);
        ctx.ellipse(bx+6, by, 8, 4.5, -Math.sin(time*18+i)*0.55, 0, Math.PI*2);
        ctx.fill();
      }
    } else if(c.companion === 'crow'){
      const bx = x - facing * 66 + Math.sin(time*2.6)*18;
      const by = y - 220 + Math.cos(time*3.4)*14;
      ctx.fillStyle = '#14101c';
      ctx.beginPath(); ctx.ellipse(bx, by, 18, 9, 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(bx-28, by-10+Math.sin(time*14)*8); ctx.lineTo(bx, by); ctx.lineTo(bx+28, by-10+Math.sin(time*14)*8); ctx.strokeStyle='#14101c'; ctx.lineWidth=5; ctx.stroke();
    } else if(c.companion === 'tiger'){
      ctx.globalAlpha = 0.58 + 0.22*Math.sin(time*4);
      const tx = x - facing * 92, ty = y - 55 + Math.sin(time*2.5)*8;
      ctx.fillStyle = '#ff9f1c';
      ctx.beginPath(); ctx.ellipse(tx, ty, 34, 18, 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(tx + facing*30, ty-11, 14, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(tx-10, ty-14); ctx.lineTo(tx-8, ty+10); ctx.moveTo(tx+6, ty-15); ctx.lineTo(tx+8, ty+10); ctx.stroke();
    }
    ctx.restore();
  }

  // === MULTI-PHASE 2000s STREET FIGHTER POSE SOLVER ===
  function computePose(f, time){
    const t = f.anim;
    const walking = f.state === 'walk';
    const crouch = (f.crouching || f.blocking) ? 1 : 0;
    const bounce = walking ? Math.abs(Math.sin(t*13))*7 : Math.sin(t*5.2)*4;
    const stride = walking ? Math.sin(t*13)*34 : (!f.onGround ? 18 : 0);

    // Default Heroic Martial Stance (~245px tall!)
    const pose = {
      bodyTilt: walking ? 0.08 : (f.dashT > 0 ? 0.34 : (f.hitstun > 0 ? -0.22 : 0.04)),
      hipY: -108 + bounce + crouch*36,
      shoY: -188 + bounce + crouch*44,
      headY: -222 + bounce + crouch*44,
      bKneeX: -28 - stride*0.45, bKneeY: -56 + crouch*18,
      bFootX: -40 - stride,      bFootY: -6,
      fKneeX: 28 + stride*0.45,  fKneeY: -58 + crouch*20,
      fFootX: 38 + stride,       fFootY: -6,
      bElbX: -26, bElbY: -152 + bounce + crouch*40,
      bHandX: -12, bHandY: -162 + bounce + crouch*40,
      fElbX: 28,  fElbY: -146 + bounce + crouch*38,
      fHandX: 62, fHandY: -152 + bounce + crouch*38,
      propRot: 0.48, smear: null
    };

    if(f.blocking){
      pose.fElbX = 30; pose.fElbY = -155 + crouch*38;
      pose.fHandX = 36; pose.fHandY = -196 + crouch*38;
      pose.bElbX = 16; pose.bElbY = -152 + crouch*38;
      pose.bHandX = 28; pose.bHandY = -188 + crouch*38;
      return pose;
    }

    // Air Jump Kick / Air Light!
    if(!f.onGround && f.attack){
      const a = f.attack;
      if(a.kind === 'heavy' || a.kind === 'light'){
        pose.bodyTilt = -0.45;
        pose.bKneeX = -18; pose.bKneeY = -74; pose.bFootX = -42; pose.bFootY = -44;
        pose.fKneeX = 48; pose.fKneeY = -72;
        pose.fFootX = a.kind === 'heavy' ? 105 : 78;
        pose.fFootY = a.kind === 'heavy' ? -40 : -52;
        pose.fHandX = 68; pose.fHandY = -175;
        pose.smear = { kind: a.kind === 'heavy' ? 'kick' : 'jab', x: 75, y: -55, r: 78 };
        return pose;
      }
    }

    if(!f.attack) return pose;

    const a = f.attack;
    const total = a.startup + a.active + a.recovery;
    const isWindup = a.t < a.startup;
    const isActive = a.t >= a.startup && a.t < a.startup + a.active + 0.06;

    if(a.kind === 'light'){
      if(isWindup){
        pose.bodyTilt = -0.10; pose.fHandX = 18; pose.fHandY = -165;
      } else if(isActive){
        pose.bodyTilt = 0.20;
        pose.fElbX = 55; pose.fElbY = -172;
        pose.fHandX = 104; pose.fHandY = -176;
        pose.bHandX = -26; pose.bHandY = -158;
        pose.smear = { kind:'jab', x: 72, y: -176, r: 58 };
      }
    } else if(a.kind === 'heavy'){
      if(isWindup){
        pose.bodyTilt = -0.22;
        pose.fKneeX = 14; pose.fKneeY = -98; pose.fFootX = 8; pose.fFootY = -62;
        pose.fHandX = 10; pose.fHandY = -175;
      } else if(isActive){
        // Dynamic SF Roundhouse High Kick + Weapon Swing!
        pose.bodyTilt = -0.26;
        pose.fKneeX = 52; pose.fKneeY = -132;
        pose.fFootX = 108; pose.fFootY = -168;
        pose.fElbX = 45; pose.fElbY = -168;
        pose.fHandX = 95; pose.fHandY = -182;
        pose.propRot = 0.7;
        pose.smear = { kind:'kick', x: 35, y: -135, r: 96 };
      }
    } else if(a.kind === 'sweep'){
      // Classic Low Sweep sliding on floor!
      pose.hipY = -58; pose.shoY = -112; pose.headY = -142;
      pose.bodyTilt = -0.35;
      pose.bHandX = -38; pose.bHandY = -10;
      pose.bKneeX = -18; pose.bKneeY = -30; pose.bFootX = -35; pose.bFootY = -6;
      if(isActive){
        pose.fKneeX = 55; pose.fKneeY = -20;
        pose.fFootX = 114; pose.fFootY = -10;
        pose.smear = { kind:'sweep', x: 48, y: -22, r: 85 };
      }
    } else if(a.kind === 'special'){
      if(isWindup){
        pose.bodyTilt = -0.18;
        pose.fHandX = -14; pose.fHandY = -142;
        pose.bHandX = -26; pose.bHandY = -146;
      } else {
        // Hadouken Double-Palm Forward Cast!
        pose.bodyTilt = 0.24;
        pose.hipY = -92; pose.shoY = -168; pose.headY = -200;
        pose.fKneeX = 44; pose.fKneeY = -48; pose.fFootX = 58; pose.fFootY = -6;
        pose.fElbX = 48; pose.fElbY = -150; pose.fHandX = 94; pose.fHandY = -152;
        pose.bElbX = 40; pose.bElbY = -146; pose.bHandX = 86; pose.bHandY = -148;
      }
    } else if(a.kind === 'special2'){
      // Shoryuken Rising Dragon Uppercut!
      pose.bodyTilt = 0.14;
      pose.bKneeX = -18; pose.bKneeY = -64; pose.bFootX = -22; pose.bFootY = -10;
      pose.fKneeX = 28;  pose.fKneeY = -98; pose.fFootX = 24;  pose.fFootY = -44;
      pose.fElbX = 28;  pose.fElbY = -215;
      pose.fHandX = 32; pose.fHandY = -262;
      pose.propRot = -0.3;
      pose.smear = { kind:'upper', x: 30, y: -195, r: 92 };
    } else if(a.kind === 'throw'){
      pose.bodyTilt = 0.28;
      pose.fHandX = 88; pose.fHandY = -185;
      pose.bHandX = 68; pose.bHandY = -170;
    }

    return pose;
  }

  function drawFighter(ctx, f, time, floorY){
    const c = f.char;
    if(window.POET_STAGES && window.POET_STAGES.reportFighter){
      window.POET_STAGES.reportFighter(f, time);
    }
    const x = f.x, y = f.y;

    // Ground Contact Shadow
    const airRatio = Math.max(0.35, 1 - (floorY - y) / 420);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
    ctx.beginPath(); ctx.ellipse(x, floorY + 6, 52 * airRatio, 14 * airRatio, 0, 0, Math.PI*2); ctx.fill();

    // Raster sprite still loading: elegant dark silhouette + accent glow,
    // never the old flat procedural cartoon body.
    const rsCheck = ensureSprite(c.id);
    if(!rsCheck || !rsCheck.img.complete || rsCheck.img.naturalWidth === 0){
      const bob = Math.sin(time*5.5)*3;
      ctx.save();
      ctx.translate(x, y + bob);
      ctx.scale(f.facing || 1, 1);
      ctx.fillStyle = 'rgba(4,6,16,0.90)';
      ctx.strokeStyle = c.accentCol || '#ffd166';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = c.accentCol || '#ffd166';
      ctx.shadowBlur = 18 + 10*Math.sin(time*3.4);
      // Head
      ctx.beginPath(); ctx.arc(6, -252, 30, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      // Torso + coat
      ctx.beginPath();
      ctx.moveTo(-34, -218); ctx.quadraticCurveTo(4, -232, 42, -216);
      ctx.lineTo(52, -96); ctx.quadraticCurveTo(8, -78, -40, -96);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Legs in fighting stance
      ctx.beginPath();
      ctx.moveTo(-30, -100); ctx.lineTo(2, -100); ctx.lineTo(-16, -4); ctx.lineTo(-44, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(8, -100); ctx.lineTo(40, -100); ctx.lineTo(62, -4); ctx.lineTo(34, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Guard arms
      ctx.beginPath();
      ctx.moveTo(30, -205); ctx.quadraticCurveTo(76, -196, 84, -158); ctx.lineTo(58, -148);
      ctx.quadraticCurveTo(48, -178, 18, -186); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(220,230,250,0.9)';
      ctx.font = 'bold 14px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.scale(f.facing || 1, 1);
      ctx.fillText('載入中…', 0, -296);
      ctx.restore();
      return;
    }

    // If character has a real KOF/SF raster sprite sheet, render it!
    const rs = ensureSprite(c.id);
    if(rs && rs.img.complete && rs.img.naturalWidth > 0){
      let frameIdx = rs.map.idle;
      if(f.attack){
        frameIdx = rs.map[f.attack.kind] !== undefined ? rs.map[f.attack.kind] : 1;
      } else if(f.hitstun > 0) frameIdx = rs.map.hit;
      else if(f.blocking) frameIdx = rs.map.block;

      if(!rs.calibrated) calibrateSpriteMetrics(rs);
      const spCols = rs.cols || 4;
      const srcX = (frameIdx % spCols) * rs.cellW;
      const srcY = Math.floor(frameIdx / spCols) * rs.cellH;
      const dw = rs.drawW || 324;
      const dh = rs.drawH || 324;
      const footRatio = (rs.frameFootRatio && rs.frameFootRatio[frameIdx]) || 0.958;
      const dyBase = 6 - dh * footRatio;

      // Afterimage trails for dashes/EX/evade
      for(const tr of f.trail){
        ctx.save();
        ctx.globalAlpha = tr.t * 1.4;
        ctx.translate(tr.x, tr.y);
        ctx.scale(f.facing, 1);
        ctx.drawImage(rs.img, srcX, srcY, rs.cellW, rs.cellH, -dw*0.48, dyBase + 9, dw*0.96, dh*0.96);
        ctx.restore();
      }
      if(f.rollT > 0){
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for(let g=1; g<=2; g++){
          ctx.globalAlpha = 0.30 / g;
          ctx.save();
          ctx.translate(x - Math.sign(f.vx || f.facing) * g * 26, y - 4 * g);
          ctx.scale(f.facing, 1);
          ctx.rotate(0.14);
          ctx.drawImage(rs.img, srcX, srcY, rs.cellW, rs.cellH, -dw/2, dyBase, dw, dh);
          ctx.restore();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.translate(x, y);
      if(f.state === 'ko'){ ctx.rotate(f.facing * -1.45); ctx.translate(-35, -38); }
      else if(f.rollT > 0){ ctx.rotate(f.facing * 0.16); ctx.globalAlpha = 0.68; }
      else if(f.hitstun > 0){ ctx.rotate(f.facing * -0.14); }
      ctx.scale(f.facing, 1);

      // Subtle breathing / walk bob / crouch squash / attack lunge so every sprite animates vibrantly
      let sx = 1, sy = 1, bobY = 0, pushX = 0;
      if(f.rollT > 0){ sx = 1.12; sy = 0.90; bobY = -8; }
      else if(f.crouching || f.blocking){ sy = 0.80; sx = 1.08; }
      else if(f.attack){
        const p = Math.min(1, f.attack.t / 0.14);
        if(f.attack.kind === 'light'){ pushX = 14 * Math.sin(p * Math.PI); sx = 1.07; sy = 0.96; }
        else if(f.attack.kind === 'heavy' || f.attack.kind === 'sweep'){ pushX = 20 * Math.sin(p * Math.PI); bobY = f.attack.kind === 'heavy' ? -14 * Math.sin(p * Math.PI) : 8; sx = 1.10; sy = f.attack.kind === 'sweep' ? 0.84 : 1.04; }
        else if(f.attack.kind === 'special' || f.attack.kind === 'special2' || f.attack.kind === 'super'){ pushX = 16; bobY = -10; sx = 1.10; sy = 1.06; }
      }
      else if(!f.onGround){ bobY = -6; sy = 1.04; sx = 0.96; }
      else if(f.state === 'walk'){
        // Anti-glide: step-cycle bob + footfall squash + lean into travel
        // direction, so the sprite reads as stepping, not floating/sliding.
        const step = f.anim * 11;
        const lift = Math.abs(Math.sin(step));
        bobY = -lift * 9;
        sy = 1 - (1 - lift) * 0.045;          // squash on footfall
        sx = 1 + (1 - lift) * 0.035;
        const travel = Math.sign(f.vx || 0) * (f.facing || 1); // +1 forward, -1 backward
        ctx.translate(0, -150);
        ctx.rotate(0.055 * travel + Math.sin(step) * 0.018);
        ctx.translate(0, 150);
        // Dust puffs at each footfall (phase near step extremes)
        const footPhase = Math.abs(Math.sin(step));
        if(footPhase < 0.35){
          ctx.save();
          ctx.fillStyle = 'rgba(210,200,180,0.35)';
          const side = Math.sin(step) >= 0 ? 34 : -34;
          for(let d = 0; d < 3; d++){
            ctx.beginPath();
            ctx.ellipse(side - travel * d * 14, -4 - d * 3, 10 + d * 5, 4 + d * 2, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }
      else if(f.state === 'idle'){
        // Subtle breathing: gentle vertical bob + chest-scale, feet planted.
        bobY = Math.sin(f.anim * 3.2) * 2.5;
        sy = 1 + Math.sin(f.anim * 3.2) * 0.018;
        sx = 1 - Math.sin(f.anim * 3.2) * 0.008;
      }
      if(f.dashT > 0){ ctx.rotate(0.24); }

      // Active Buff / Counter / Enjambment Aura around raster fighters too
      if(f.buffTime > 0 || f.counter > 0 || f.enjabGlow > 0){
        ctx.save();
        ctx.strokeStyle = f.counter > 0 ? '#ffd166' : (f.buffColor || c.accentCol);
        ctx.lineWidth = 3.5;
        ctx.globalAlpha = 0.45 + 0.35 * Math.sin(time * 14);
        ctx.beginPath(); ctx.ellipse(0, -130, 74, 134, 0, 0, Math.PI*2); ctx.stroke();
        ctx.restore();
      }

      // ★ Developer Exclusive (Jacky Yuen / 熒惑): Behind-sprite Yinghuo Mars Orbit & Eclipse Wings (Beyond 4-Frame Limit)
      if(c.id === 'jacky_yuen'){
        ctx.save();
        const isHigh = !!(f.attack && (f.attack.kind === 'special' || f.attack.kind === 'special2' || f.attack.kind === 'super'));
        const isAtk = !!f.attack;
        const pulse = 0.72 + 0.28 * Math.sin(time * (isHigh ? 14 : 4.5));
        // Tilted Mars-Yinghuo astronomical orbit rings behind body
        ctx.translate(pushX * 0.4, -148 + bobY);
        ctx.save();
        ctx.rotate(time * (isHigh ? 2.8 : 0.7));
        ctx.strokeStyle = isHigh ? `rgba(253, 224, 71, ${0.85 * pulse})` : `rgba(52, 211, 153, ${0.42 * pulse})`;
        ctx.lineWidth = isHigh ? 3.2 : 1.8;
        ctx.setLineDash([10, 6]);
        ctx.beginPath(); ctx.ellipse(0, 0, isHigh ? 128 : 88, isHigh ? 46 : 30, 0.35, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        ctx.save();
        ctx.rotate(-time * (isHigh ? 2.2 : 0.55));
        ctx.strokeStyle = isHigh ? `rgba(251, 113, 133, ${0.82 * pulse})` : `rgba(253, 224, 71, ${0.34 * pulse})`;
        ctx.lineWidth = isHigh ? 2.8 : 1.5;
        ctx.beginPath(); ctx.ellipse(0, 0, isHigh ? 116 : 78, isHigh ? 42 : 26, -0.45, 0, Math.PI * 2); ctx.stroke();
        // Orbiting crimson-gold Mars (熒惑) star orb
        const oa = time * (isHigh ? 6.5 : 2.2);
        ctx.fillStyle = '#fb7185';
        ctx.beginPath(); ctx.arc(Math.cos(oa) * (isHigh ? 116 : 78), Math.sin(oa) * (isHigh ? 42 : 26), isHigh ? 7 : 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // Luminous eclipse-feather light wings flaring during specials/super or heavy attack
        if(isHigh || (isAtk && f.attack.kind === 'heavy')){
          ctx.globalCompositeOperation = 'lighter';
          [-1, 1].forEach(side => {
            const wg = ctx.createLinearGradient(0, -40, side * 155, -105);
            wg.addColorStop(0, 'rgba(253, 224, 71, 0.72)');
            wg.addColorStop(0.5, 'rgba(52, 211, 153, 0.52)');
            wg.addColorStop(1, 'rgba(251, 113, 133, 0)');
            ctx.fillStyle = wg;
            ctx.beginPath();
            ctx.moveTo(side * 12, -10);
            ctx.quadraticCurveTo(side * 88, -118 - Math.sin(time * 18) * 14, side * 165, -72);
            ctx.quadraticCurveTo(side * 110, 12, side * 12, 26);
            ctx.closePath();
            ctx.fill();
          });
        }
        ctx.restore();
      }

      ctx.scale(sx, sy);
      ctx.drawImage(rs.img, srcX, srcY, rs.cellW, rs.cellH, -dw/2 + pushX, dyBase + bobY, dw, dh);

      // ★ Developer Exclusive (Jacky Yuen / 熒惑): Foreground Reactive Synaptic FX & Rune Halo
      if(c.id === 'jacky_yuen'){
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        // Subtle floating synaptic nodes in idle/walk
        for(let i = 0; i < 4; i++){
          const a = time * 2.1 + i * 1.57;
          const nx = Math.cos(a) * 62 + pushX * 0.5;
          const ny = -142 + Math.sin(a * 1.3) * 76 + bobY;
          ctx.fillStyle = i % 2 ? 'rgba(52, 211, 153, 0.65)' : 'rgba(253, 224, 71, 0.65)';
          ctx.beginPath(); ctx.arc(nx, ny, 3.2, 0, Math.PI * 2); ctx.fill();
        }
        // Extra multi-layer emerald-gold crescent blade slash on light/heavy
        if(f.attack && (f.attack.kind === 'light' || f.attack.kind === 'heavy')){
          const spP = Math.min(1, f.attack.t / 0.16);
          ctx.strokeStyle = f.attack.kind === 'heavy' ? '#fde047' : '#34d399';
          ctx.lineWidth = f.attack.kind === 'heavy' ? 10 : 6;
          ctx.globalAlpha = Math.max(0, 0.9 - spP * 0.65);
          ctx.beginPath();
          ctx.arc(52 + pushX, -152 + bobY, f.attack.kind === 'heavy' ? 112 : 84, -1.05, 0.85);
          ctx.stroke();
        }
        // Floating poetic rune ring ("熒・惑・詩・鳴") on special/super
        if(f.attack && (f.attack.kind === 'special' || f.attack.kind === 'special2' || f.attack.kind === 'super')){
          const runes = ['熒', '惑', '詩', '鳴'];
          ctx.font = 'bold 18px "Noto Sans TC", serif';
          ctx.textAlign = 'center';
          runes.forEach((ch, idx) => {
            const ra = time * 5.2 + idx * (Math.PI / 2);
            const rx = Math.cos(ra) * 92 + pushX;
            const ry = -148 + Math.sin(ra) * 38 + bobY;
            ctx.fillStyle = idx % 2 ? '#fde047' : '#34d399';
            ctx.fillText(ch, rx, ry);
          });
        }
        // Hexagonal synaptic shield shimmer on block
        if(f.blocking){
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 3;
          ctx.beginPath();
          for(let h = 0; h < 6; h++){
            const ha = (h / 6) * Math.PI * 2 + time * 1.5;
            const hx = 46 + Math.cos(ha) * 52, hy = -145 + Math.sin(ha) * 52;
            if(h === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
          }
          ctx.closePath(); ctx.stroke();
        }
        ctx.restore();
      }

      // Stylized KOF attack slash smear for energetic attacks
      if(f.attack && f.attack.t >= (f.attack.startup || 0.06) && f.attack.t <= (f.attack.startup || 0.06) + 0.16){
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = c.accentCol || '#ffd166';
        ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.arc(46 + pushX, -155 + bobY, 88, -0.85, 0.75);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(46 + pushX, -155 + bobY, 84, -0.7, 0.6);
        ctx.stroke();
        ctx.restore();
      }

      if(f.hitstun > 0 && Math.floor(time*30)%2 === 0){
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.35;
        ctx.drawImage(rs.img, frameIdx*rs.cellW, 0, rs.cellW, rs.cellH, -162, -304 + bobY, 324, 324);
      }
      if(f.blocking){
        ctx.strokeStyle = '#5ce1e6'; ctx.fillStyle = 'rgba(92,225,230,0.22)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(42, -145, 58, -1.15, 1.15); ctx.stroke(); ctx.fill();
      }
      ctx.restore();
      return;
    }

    // Afterimage Dash / EX Ghosts
    for(const tr of f.trail){
      ctx.save();
      ctx.globalAlpha = tr.t * 1.45;
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.roundRect(tr.x - 28, tr.y - 220, 56, 215, 18); ctx.fill();
      ctx.restore();
    }

    // Active Aura Ring
    if(f.buffTime > 0 || f.counter > 0 || f.enjabGlow > 0){
      ctx.save();
      ctx.strokeStyle = f.counter > 0 ? '#ffd166' : (f.buffColor || c.accentCol);
      ctx.lineWidth = 4;
      ctx.globalAlpha = 0.5 + 0.35*Math.sin(time*15);
      ctx.beginPath(); ctx.ellipse(x, y - 115, 62, 118, 0, 0, Math.PI*2); ctx.stroke();
      ctx.restore();
    }

    if(f.state !== 'ko') drawCompanion(ctx, c, x, y, f.facing, time);

    const pose = computePose(f, time);

    ctx.save();
    ctx.translate(x, y);

    if(f.state === 'ko'){
      ctx.rotate(f.facing * -1.48);
      ctx.translate(-34, -36);
    } else if(f.rollT > 0){
      ctx.rotate(f.facing * 0.16);
      ctx.globalAlpha = 0.68;
    }

    ctx.scale(f.facing, 1);

    // Subtle body lean
    if(f.state !== 'ko' && f.rollT <= 0){
      ctx.translate(0, -108);
      ctx.rotate(pose.bodyTilt);
      ctx.translate(0, 108);
    }

    // Flowing Long Coat / Poncho / Hanbok / Wings behind body
    const coatCol = c.id === 'gorman' ? '#f4b41a' : (c.id === 'holub' ? '#eef4fa' : c.topCol);
    if(c.id === 'carson' || c.id === 'rilke' || c.id === 'baudelaire'){
      // Bespoke glowing wings for Carson, Rilke (Duino Angel), and Baudelaire (Albatross)
      ctx.save();
      ctx.fillStyle = c.id === 'carson' ? 'rgba(255, 65, 75, 0.78)' : (c.id === 'rilke' ? 'rgba(232, 224, 181, 0.72)' : 'rgba(42, 28, 62, 0.85)');
      ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-12, pose.shoY + 12);
      ctx.quadraticCurveTo(-88, pose.shoY - 72, -106, pose.shoY + 18);
      ctx.quadraticCurveTo(-55, pose.shoY + 34, -22, pose.hipY - 8);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else if(c.id === 'libai' || c.id === 'lofu'){
      // Immortal Milky Way Celestial Ribbon / Poetry Devil Storm Aura
      ctx.save();
      ctx.strokeStyle = c.id === 'libai' ? 'rgba(112, 214, 255, 0.82)' : 'rgba(184, 184, 255, 0.72)';
      ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, pose.shoY);
      ctx.bezierCurveTo(-72, pose.shoY - 40 + Math.sin(time*5)*16, -82, pose.hipY + 25, -24, pose.hipY - 12);
      ctx.stroke();
      ctx.restore();
    }
    if(c.outfit === 'longcoat' || c.outfit === 'trench' || c.outfit === 'hanbok' || c.outfit === 'shawl' || c.id === 'gorman' || c.id === 'holub'){
      const wave = Math.sin(f.anim*7.5)*14 + (f.state==='walk' ? -18 : 0);
      ctx.fillStyle = shadeHex(coatCol, 0.86);
      ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-18, pose.hipY - 12);
      ctx.quadraticCurveTo(-48 + wave*0.5, -55, -52 + wave, -18);
      ctx.lineTo(-4 + wave*0.4, -14);
      ctx.lineTo(14, pose.hipY);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Back Leg (Muscular / Tailored Pants)
    drawTaperedLimb(ctx, -14, pose.hipY, pose.bKneeX, pose.bKneeY, 17, 14, shadeHex(c.pantsCol, 0.88), -4);
    drawTaperedLimb(ctx, pose.bKneeX, pose.bKneeY, pose.bFootX, pose.bFootY, 14, 10, shadeHex(c.pantsCol, 0.85), -3);
    ctx.fillStyle = '#15101d'; ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(pose.bFootX - 13, pose.bFootY - 8, 32, 13, 4); ctx.fill(); ctx.stroke();

    // Back Arm
    drawTaperedLimb(ctx, -18, pose.shoY + 10, pose.bElbX, pose.bElbY, 12, 10, shadeHex(coatCol, 0.82), -3);
    drawTaperedLimb(ctx, pose.bElbX, pose.bElbY, pose.bHandX, pose.bHandY, 10, 8, c.skin, 2);
    ctx.fillStyle = c.skin; ctx.beginPath(); ctx.arc(pose.bHandX, pose.bHandY, 8, 0, Math.PI*2); ctx.fill(); ctx.stroke();

    // Heroic Angled 3/4 Torso
    ctx.beginPath();
    ctx.moveTo(-26, pose.shoY);
    ctx.quadraticCurveTo(0, pose.shoY - 8, 28, pose.shoY);
    ctx.lineTo(20, pose.hipY + 6);
    ctx.lineTo(-20, pose.hipY + 6);
    ctx.closePath();
    ctx.fillStyle = coatCol; ctx.fill();
    // Cel-shade torso back half
    ctx.save(); ctx.clip();
    ctx.fillStyle = shadeHex(coatCol, 0.74);
    ctx.fillRect(-30, pose.shoY - 12, 26, 110);
    ctx.restore();
    ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.8; ctx.stroke();

    // Iconic Outfit Overlays on Torso
    if(c.id === 'neruda'){
      // Woven Chilean striped poncho draped across chest & shoulders!
      ctx.fillStyle = '#1b4965';
      ctx.beginPath(); ctx.moveTo(-30, pose.shoY+2); ctx.lineTo(30, pose.shoY+2); ctx.lineTo(34, pose.hipY-4); ctx.lineTo(0, pose.hipY+18); ctx.lineTo(-34, pose.hipY-4); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c1121f'; ctx.fillRect(-28, pose.shoY+34, 56, 10);
      ctx.fillStyle = '#fcbf49'; ctx.fillRect(-26, pose.shoY+48, 52, 6);
    } else if(c.id === 'darwish'){
      // Keffiyeh scarf draped cleanly around neck & lapels
      ctx.fillStyle = '#f2efe6';
      ctx.beginPath(); ctx.moveTo(-14, pose.shoY); ctx.lineTo(0, pose.shoY+42); ctx.lineTo(14, pose.shoY); ctx.lineTo(6, pose.shoY); ctx.lineTo(0, pose.shoY+28); ctx.lineTo(-6, pose.shoY); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if(c.id === 'angelou'){
      // Golden geometric African sash & necklace
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-22, pose.hipY - 8, 44, 12);
      ctx.beginPath(); ctx.arc(2, pose.shoY + 18, 12, 0, Math.PI); ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4; ctx.stroke();
    } else if(c.id === 'heaney'){
      // Cream cable-knit sweater chest under brown tweed vest
      ctx.fillStyle = '#ede5d5';
      ctx.beginPath(); ctx.moveTo(-12, pose.shoY); ctx.lineTo(0, pose.shoY+48); ctx.lineTo(14, pose.shoY); ctx.closePath(); ctx.fill();
    } else {
      // Crisp shirt / collar V + accent belt
      ctx.fillStyle = c.outfit === 'brawler' ? c.skin : '#f5f2eb';
      ctx.beginPath(); ctx.moveTo(-10, pose.shoY); ctx.lineTo(2, pose.shoY+34); ctx.lineTo(14, pose.shoY); ctx.closePath(); ctx.fill();
      ctx.fillStyle = c.accentCol; ctx.fillRect(-21, pose.hipY - 4, 42, 8);
    }

    // Front Leg (Dynamic Kicking / Striding Leg)
    drawTaperedLimb(ctx, 12, pose.hipY, pose.fKneeX, pose.fKneeY, 18, 14.5, c.pantsCol, 5);
    drawTaperedLimb(ctx, pose.fKneeX, pose.fKneeY, pose.fFootX, pose.fFootY, 14.5, 10.5, c.pantsCol, 4);
    ctx.fillStyle = '#181224'; ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(pose.fFootX - 12, pose.fFootY - 12);
    ctx.lineTo(pose.fFootX + 10, pose.fFootY - 9);
    ctx.quadraticCurveTo(pose.fFootX + 28, pose.fFootY - 2, pose.fFootX + 26, pose.fFootY + 5);
    ctx.lineTo(pose.fFootX - 14, pose.fFootY + 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c.accentCol; ctx.fillRect(pose.fFootX - 12, pose.fFootY + 2, 36, 3);

    // Neck connecting Torso to Head
    ctx.fillStyle = shadeHex(c.skin, 0.84); ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.4;
    ctx.fillRect(-3, pose.shoY - 22, 14, 24); ctx.strokeRect(-3, pose.shoY - 22, 14, 24);

    // Sculpted Anime/Arcade Jawline Head
    ctx.save();
    ctx.translate(3, pose.headY);
    ctx.beginPath();
    ctx.moveTo(-17, -16);
    ctx.lineTo(-16, 4);
    ctx.lineTo(-6, 17);
    ctx.lineTo(8, 19);
    ctx.lineTo(19, 8);
    ctx.lineTo(20, -14);
    ctx.quadraticCurveTo(2, -24, -17, -16);
    ctx.closePath();
    ctx.fillStyle = c.skin; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = 'rgba(85, 28, 15, 0.22)';
    ctx.fillRect(-20, -24, 15, 46);
    ctx.restore();
    ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.6; ctx.stroke();

    // Fierce Angled Eye & Brow
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(4, -5); ctx.lineTo(17, -7); ctx.lineTo(15, 1); ctx.lineTo(5, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.id === 'borges' ? '#90a4b8' : (c.eyeCol || '#14101c');
    ctx.beginPath(); ctx.arc(12, -3.5, 3, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(11, -5, 1.5, 1.5);
    ctx.strokeStyle = c.hair; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(3, -10); ctx.lineTo(18, -7.5); ctx.stroke();
    if(c.facial === 'stache'){ ctx.fillStyle = c.hair; ctx.beginPath(); ctx.ellipse(11, 6, 8, 2.8, 0, 0, Math.PI*2); ctx.fill(); }
    else if(c.facial === 'beard'){ ctx.fillStyle = c.hair; ctx.beginPath(); ctx.moveTo(-12, 4); ctx.quadraticCurveTo(4, 24, 18, 6); ctx.lineTo(10, 19); ctx.lineTo(-6, 18); ctx.closePath(); ctx.fill(); }
    ctx.restore();

    drawHairAndHeadgear(ctx, c, 3, pose.headY, 19.5, false);

    // Front Arm + Sculpted Martial Fist + Held Literary Relic
    const armCol = c.outfit === 'brawler' ? c.skin : coatCol;
    drawTaperedLimb(ctx, 15, pose.shoY + 10, pose.fElbX, pose.fElbY, 13, 10.5, armCol, 4);
    drawTaperedLimb(ctx, pose.fElbX, pose.fElbY, pose.fHandX, pose.fHandY, 10.5, 8.5, c.skin, 3);
    ctx.fillStyle = c.skin; ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(pose.fHandX - 8, pose.fHandY - 8, 17, 16, 5); ctx.fill(); ctx.stroke();

    if(f.state !== 'ko') drawWeaponProp(ctx, c, pose.fHandX + 5, pose.fHandY, time, pose.propRot);

    // Block Guard Hex Barrier
    if(f.blocking){
      ctx.save();
      ctx.strokeStyle = '#5ce1e6'; ctx.fillStyle = 'rgba(92, 225, 230, 0.24)'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(38, pose.shoY + 18, 48, -1.15, 1.15); ctx.stroke(); ctx.fill();
      ctx.restore();
    }

    // Dynamic 2000s Capcom Attack Smears!
    if(pose.smear){
      const sm = pose.smear;
      ctx.save();
      ctx.strokeStyle = c.accentCol;
      ctx.lineWidth = sm.kind === 'jab' ? 10 : 16;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if(sm.kind === 'jab'){
        ctx.moveTo(sm.x - 24, sm.y); ctx.lineTo(sm.x + sm.r, sm.y);
      } else if(sm.kind === 'upper'){
        ctx.arc(sm.x - 10, sm.y + 30, sm.r, -1.4, 0.2);
      } else {
        ctx.arc(sm.x, sm.y, sm.r, -0.8, 0.75);
      }
      ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  function preloadImages(ids){
    const imgs = [];
    for(const id of ids || []){
      const p = ensurePortraitImage(id); if(p) imgs.push(p);
      const rs = ensureSprite(id); if(rs) imgs.push(rs.img);
    }
    return imgs;
  }
  return { drawPortrait, drawFighter, preloadImages };
})();
