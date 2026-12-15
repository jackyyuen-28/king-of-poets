/* ============================================================================
   THE KING OF POETS — 2000s CAPCOM ARCADE STAGES & LIVE ATMOSPHERE LAYER
   Combines hand-painted stage illustrations with live animated parallax & gimmicks
   ============================================================================ */
'use strict';

window.POET_STAGES = (function(){
  const W = 1280, H = 720, FLOOR = 636;

  // Preload available bespoke stage backgrounds
  const PAINTED_IDS = [
    'islanegra', 'sixgallery', 'londonflat', 'apollo', 'galilee',
    'krakow', 'mossbawn', 'coyoacan', 'victoria', 'seoul', 'babel', 'wasteland',
    'yatou', 'qinghai', 'stockholm', 'petersburg', 'lvov', 'taipei_deathroom',
    'lima_rain', 'damascus', 'lisbon', 'granada', 'shantiniketan', 'changan', 'dufu_cottage',
    'wangchuan_bamboo', 'miluo_dragon_boat', 'jiangnan_rain_alley', 'beigu_pavilion',
    'westlake_snow_bridge',
    'w_h_auden_stage',
    'carol_ann_duffy_stage',
    'simon_armitage_stage',
    'imtiaz_dharker_stage',
    'linton_kwesi_johnson_stage',
    'claudia_rankine_stage',
    'tracy_k_smith_stage',
    'natasha_trethewey_stage',
    'niyi_osundare_stage',
    'kwame_dawes_stage',
    'warsan_shire_stage',
    'tishani_doshi_stage',
    'fady_joudah_stage',
    'rupi_kaur_stage',
    'yin_jiang_stage',
    'choi_yan_pui_stage',
    'yang_mu_stage',
    'nalan_xingde_stage',
    'xu_zhimo_stage',
    'li_jinfa_stage',
    'guillaume_apollinaire_stage',
    'rene_char_stage',
    'czeslaw_milosz_stage',
    'edith_sodergran_stage',
    'gary_snyder_stage',
    'nicanor_parra_stage',
    'gabriela_mistral_stage',
    'nazim_hikmet_stage',
    'nizar_qabbani_stage',
    'faiz_ahmed_faiz_stage',
    'kamala_das_stage',
    'forugh_farrokhzad_stage',
    'constantine_cavafy_stage',
    'george_seferis_stage',
    'philip_larkin_stage',
    'ted_hughes_stage',
    'adrienne_rich_stage',
    'marina_tsvetaeva_stage',
    'leopold_sedar_senghor_stage',
    'aime_cesaire_stage',
    'hongkong_1950', 'hongkong_1980',
    'walcott_pitons',
    'harjo_red_earth',
    'eliot_london_bridge',
    'gorman_capitol_dawn',
    'carson_glass_volcano',
    'holub_prague_lab',
    'thomas_laugharne',
    'limon_orange_pasture',
    'xixi_floating_city',
    'kimhyesoon_shaman_mirror',
    'celan_seine_snow',
    'tanikawa_cosmos_classroom',
    'vuong_tobacco_farm',
    'liaowei_rooftop_darkroom',
    'zhengchouyu_lotus_lane',
    'akhmatova_fontanka',
    'rilke_duino_castle',
    'yugwongchung_postage_sea',
    'baudelaire_paris_arcades',
    'rimbaud_drunken_boat',
    'dickinson_amherst_garden',
    'whitman_brooklyn_ferry',
    'basho_narrow_road',
    'sushi_red_cliff',
    'baijuyi_xunyang_pipa',
    'taoyuanming_five_willows',
    'gu_cheng_stage', 'shu_ting_stage', 'zhai_yongming_stage', 'yu_jian_stage', 'zheng_xiaoqiong_stage', 'yu_xiuhua_stage', 'huang_canran_stage', 'xia_yu_stage', 'bishop_stage', 'ohara_stage', 'lorde_stage', 'boland_stage', 'herbert_stage', 'christensen_stage', 'amichai_stage', 'adnan_stage', 'pizarnik_stage', 'dalton_stage', 'brathwaite_stage', 'okigbo_stage', 'krog_stage', 'murray_stage', 'terayama_stage', 'yun_dongju_stage',
    'shakespeare_stage', 'sappho_stage', 'keats_stage', 'eluard_stage', 'bonnefoy_stage', 'dante_stage', 'rumi_stage', 'hafiz_stage', 'goethe_stage', 'blake_stage', 'shelley_stage', 'hugo_stage', 'verlaine_stage', 'pushkin_stage', 'mayakovsky_stage', 'machado_stage', 'huidobro_stage', 'brodsky_stage', 'montale_stage', 'soyinka_stage', 'dai_wangshu_stage', 'ai_qing_stage', 'bian_zhilin_stage', 'feng_zhi_stage',
    'ling_yu_stage', 'ashbery_stage', 'atwood_stage', 'okri_stage', 'cao_yubo_stage', 'chen_mie_stage', 'luo_feng_stage', 'huang_yubang_stage', 'deng_xiaohua_stage', 'yuan_zhaochang_stage', 'guan_mengnan_stage', 'ng_mei_kwan_stage', 'mary_oliver_stage', 'anne_sexton_stage', 'robert_lowell_stage', 'wordsworth_stage', 'byron_stage', 'gibran_stage', 'pasternak_stage', 'coleridge_stage', 'yeats_stage', 'robert_frost_stage', 'ezra_pound_stage', 'wallace_stevens_stage',
    'song_zijiang_stage', 'chen_tszhim_stage', 'zheng_zhengheng_stage', 'zhou_hanhui_stage', 'tsang_wingchung_stage', 'yim_honyam_stage', 'lo_chunyu_stage', 'xu_lizhi_stage', 'yang_biwei_stage', 'cao_shuying_stage', 'wang_erdong_stage', 'hu_sang_stage', 'yang_qingxiang_stage', 'saihate_tahi_stage', 'fuzuki_yumi_stage', 'akegata_misei_stage', 'okamoto_maho_stage', 'shibata_satoko_stage', 'kishida_masayuki_stage', 'weinberger_stage', 'hijazi_stage', 'takahashi_mutsuo_stage', 'lleshanaku_stage', 'drawert_stage', 'coral_bracho_stage', 'ouyang_jianghe_stage', 'hung_hung_stage', 'wu_yin_ching_stage', 'yip_fai_stage', 'dragomoshchenko_stage', 'bejan_matur_stage', 'cd_wright_stage', 'maria_baranda_stage', 'muldoon_stage', 'bonvicino_stage', 'scheuermann_stage', 'salamun_stage', 'vivek_narayanan_stage', 'chen_ko_hua_stage', 'lo_chih_cheng_stage', 'tian_yuan_stage', 'wong_leung_wo_stage', 'xi_chuan_stage', 'yao_feng_stage', 'yu_xiang_stage', 'aase_berg_stage', 'conchitina_cruz_stage', 'menna_elfyn_stage', 'lee_seong_bok_stage', 'tim_lilburn_stage', 'zeyar_lynn_stage', 'dunya_mikhail_stage', 'peter_minter_stage', 'tomasz_rozycki_stage', 'olvido_garcia_valdes_stage', 'jeffrey_yang_stage', 'raul_zurita_stage', 'han_dong_stage', 'lan_lan_stage', 'un_sio_san_stage', 'ye_mimi_stage', 'agi_mishol_stage', 'anne_waldman_stage', 'chen_li_stage', 'etienne_lalonde_stage', 'fernando_pinto_do_amaral_stage', 'gemma_gorga_stage', 'ghassan_zaqtan_stage', 'gleb_shulpyakov_stage', 'jean_michel_espitallier_stage', 'ko_ko_thett_stage', 'mohammed_bennis_stage', 'nikola_madzirov_stage', 'noriko_mizuta_stage', 'peter_cole_stage', 'song_lin_stage', 'wang_xiaoni_stage', 'yoko_tawada_stage', 'agnes_lam_stage', 'anja_utler_stage', 'charles_bernstein_stage', 'chen_dongdong_stage', 'chen_xianfa_stage', 'chow_yiu_fai_stage', 'dmitry_vedenyapin_stage', 'gabeba_baderoon_stage', 'george_szirtes_stage', 'haris_vlavianos_stage', 'javier_bello_stage', 'john_burnside_stage', 'julia_fiedorczuk_stage', 'lorna_crozier_stage', 'major_jackson_stage', 'maram_al_masri_stage', 'moon_chung_hee_stage', 'hirata_toshiko_stage', 'nuno_judice_stage', 'jerome_game_stage', 'semezdin_mehmedinovic_stage', 'mark_tredinnick_stage', 'cui_jian_stage', 'ana_luisa_amaral_stage', 'maxim_amelin_stage', 'renato_sandoval_stage', 'jen_bervin_stage', 'ana_blandiana_stage', 'tamim_al_barghouti_stage', 'abbas_beydoun_stage', 'milosz_biedrzycki_stage', 'derek_chung_stage', 'louise_dupre_stage', 'forrest_gander_stage', 'hwang_yuwon_stage', 'maozi_stage', 'mathura_stage', 'sergio_raimondi_stage', 'ana_ristovic_stage', 'satchidanandan_stage', 'martin_solotruk_stage', 'ales_steger_stage', 'maria_stepanova_stage', 'krisztina_toth_stage', 'ijeoma_umebinyuo_stage', 'anastassis_vistonitis_stage', 'jan_wagner_stage', 'ernest_wichner_stage', 'yang_chiahsien_stage', 'yasuhiro_yotsumoto_stage', 'yu_youyou_stage', 'zhou_yunpeng_stage', 'diana_bellessi_stage', 'olga_sedakova_stage', 'will_alexander_stage', 'frank_baez_stage', 'yvon_le_men_stage', 'koike_masayo_stage', 'lesley_harrison_stage', 'daniela_danz_stage', 'lu_yating_stage', 'jiang_tao_stage', 'lu_dean_stage', 'ya_shi_stage', 'collier_nogues_stage', 'florence_ng_stage', 'bai_hua_stage', 'don_mee_choi_stage', 'aura_christi_stage', 'afrizal_malna_stage', 'wolfgang_kubin_stage', 'wang_xiaolong_stage', 'yolanda_castano_stage', 'si_rongyun_stage', 'lidija_dimkovska_stage', 'liang_xiaoming_stage', 'yu_fan_stage', 'zhou_yu_stage', 'kiwao_nomura_stage', 'senadin_musabegovic_stage', 'maria_negroni_stage', 'srikanth_reddy_stage', 'you_yipiao_stage', 'alvin_pang_stage', 'hai_sui_yu_stage', 'kulleh_grasi_stage', 'osaki_sayaka_stage', 'jacky_yuen_stage', 'ye_hui_stage', 'zhu_yu_stage', 'jiang_libo_stage', 'li_nan_stage', 'du_lulu_stage', 'marin_sorescu_stage', 'nichita_stanescu_stage', 'vasko_popa_stage', 'miroslav_antic_stage', 'tadeusz_rozewicz_stage', 'vaclav_hrabe_stage', 'ivan_wernisch_stage', 'dezso_tandori_stage', 'agnes_nemes_nagy_stage', 'janos_pilinszky_stage', 'attila_jozsef_stage', 'nikola_vaptsarov_stage', 'blaga_dimitrova_stage', 'ales_debeljak_stage', 'georgi_gospodinov_stage', 'kapka_kassabova_stage', 'zhou_mengdie_stage', 'ya_xian_stage', 'bai_qiu_stage', 'lin_hengtai_stage', 'chin_lien_stage', 'chen_chienwu_stage', 'hsi_mujung_stage', 'hsiang_yang_stage', 'tang_chuan_stage', 'ching_hsianghai_stage', 'lin_wanyu_stage', 'yeh_ching_stage', 'cao_cao_stage', 'li_he_stage', 'homer_stage',
    'song_yu_stage', 'cai_wenji_stage', 'cao_zhi_stage', 'ruan_ji_stage', 'ji_kang_stage', 'xie_lingyun_stage', 'xie_tiao_stage', 'yu_xin_stage', 'chen_ziang_stage', 'zhang_ruoxu_stage', 'meng_haoran_stage', 'gao_shi_stage', 'cen_shen_stage', 'wang_changling_stage', 'liu_yuxi_stage', 'liu_zongyuan_stage', 'han_yu_stage', 'du_mu_stage', 'wen_tingyun_stage', 'li_yu_stage', 'liu_yong_stage', 'ouyang_xiu_stage', 'wang_anshi_stage', 'huang_tingjian_stage', 'lu_you_stage', 'yang_wanli_stage', 'jiang_kui_stage', 'wen_tianxiang_stage', 'guan_hanqing_stage', 'ma_zhiyuan_stage', 'gao_qi_stage', 'gong_zizhen_stage', 'wen_yiduo_stage', 'lin_huiyin_stage', 'zhu_xiang_stage', 'fei_ming_stage', 'xin_di_stage', 'mu_dan_stage', 'niu_han_stage', 'chang_yao_stage', 'shi_zhi_stage', 'duo_duo_stage', 'zhang_zao_stage', 'ji_xian_stage', 'shang_qin_stage', 'dai_tian_stage', 'ji_hun_stage', 'wang_jiaxin_stage',
    'qu_yuan_miluo', 'song_yu_gaotang', 'yin_jifu_fang', 'xu_mu_road', 'jing_ke_yishui', 'xiang_yu_gaixia', 'sima_shanglin', 'cai_wenji_steppe', 'cao_zhi_luoriver', 'ruan_ji_bamboo', 'tao_nanshan', 'xie_yongjia', 'cen_luntai', 'gao_yumen', 'wang_yumen', 'liu_wuyi', 'du_mu_qinhuai', 'yu_xuanji_temple', 'li_yu_jinling', 'wen_shangshan', 'wei_jiangnan', 'guan_theater', 'ma_ancient_road', 'qiao_westlake', 'komachi_heian', 'basho_oldpond', 'chuya_tokyo_snow', 'yun_seoul_stars', 'hwang_kaesong', 'ho_thanglong', 'sappho_lesbos', 'virgil_rome', 'ovid_tiber', 'dante_inferno', 'petrarch_vaucluse', 'pizan_paris', 'mutanabbi_aleppo', 'khansa_najd', 'khayyam_nishapur', 'hafez_shiraz', 'kalidasa_ujjain', 'mirabai_chittor', 'wheatley_boston', 'dunbar_dayton', 'latino_granada', 'sor_juana_convent', 'gongora_cordoba', 'matos_bahia', 'pindar_olympia', 'theocritus_sicily', 'hesiod_helicon', 'horace_sabine', 'catullus_verona', 'lucretius_forum', 'chaucer_tabard', 'shakespeare_globe', 'milton_eden', 'blake_soho', 'keats_hampstead', 'burns_alloway', 'dafydd_cymru', 'moore_dublin', 'villon_paris_alley', 'ronsard_loire', 'hugo_notredame', 'mallarme_salon', 'walther_wurzburg', 'goethe_weimar', 'holderlin_tubingen', 'heine_lorelei', 'ariosto_ferrara', 'tasso_sorrento', 'leopardi_recanati', 'garcilaso_toledo', 'rosalia_santiago', 'camoes_lisbon', 'pushkin_petersburg', 'lermontov_caucasus', 'tyutchev_ovstug', 'shevchenko_dnipro', 'mickiewicz_vilnius', 'petofi_pest', 'macha_doksy', 'snorri_reykholt', 'wergeland_oslo', 'tegner_lund', 'grundtvig_copenhagen', 'vondel_amsterdam', 'eminescu_botosani', 'solomos_zakynthos', 'poe_baltimore', 'longfellow_cambridge', 'lazarus_nyharbor', 'lampman_ottawa', 'dario_leon', 'marti_havana', 'zhuangzi_meng', 'ji_kang_shanyang', 'meng_lumen', 'liu_yongzhou', 'han_yu_languan', 'ouyang_chuzhou', 'lu_you_shen', 'tang_peony', 'gong_hangzhou', 'hitomaro_asuka', 'murasaki_ishiyama', 'saigyo_yoshino', 'buson_uji', 'akiko_sakai', 'takuboku_iwate', 'jeong_damyang', 'heo_gangneung', 'nguyen_du_hatinh', 'rizal_bagumbayan', 'aeschylus_dionysus', 'sophocles_colonus', 'euripides_salamis', 'martial_bilbilis', 'born_hautefort', 'spenser_faerie', 'donne_stpauls', 'pope_twickenham', 'tennyson_farringford', 'browning_darktower', 'rossetti_market', 'lamartine_bourget', 'musset_paris', 'gautier_atelier', 'schiller_weimar', 'novalis_jena', 'droste_hulshoff', 'foscolo_santacroce', 'lope_madrid', 'becquer_seville', 'verde_chiado', 'nekrasov_volga', 'lesya_volyn', 'slowacki_montblanc', 'norwid_warsaw', 'preseren_bled', 'rainis_jurmala', 'runeberg_porvoo', 'ferdowsi_tus', 'saadi_shiraz', 'nizami_ganja', 'nuwas_baghdad', 'ibn_arabi_murcia', 'emre_eskisehir', 'kabir_varanasi', 'khusrau_delhi', 'navoi_samarkand', 'bradstreet_andover', 'harper_philadelphia', 'hernandez_pampas', 'bilac_rio', 'equiano_atlantic', 'placido_matanzas', 'maerlant_damme',
    'hk_shatin_center', 'hk_mtr_80s', 'hk_kcr_yellowhead', 'hk_cuhk_80s', 'hk_hku_80s', 'hk_hkust_90s', 'hk_starferry_80s', 'hk_estate_80s',
  ];
  if (window.KOP_PACKS && window.KOP_PACKS.getStageArtIds) {
    window.KOP_PACKS.getStageArtIds().forEach(id => { if (!PAINTED_IDS.includes(id)) PAINTED_IDS.push(id); });
  }
  const stageImages = {};
  // Lazy-load stage art on first draw instead of preloading all ~98 images:
  // preloading queued the newest stages last, so they stayed blank for ages.
  function ensureStageImage(id){
    if(!PAINTED_IDS.includes(id)) return null;
    let img = stageImages[id];
    if(!img){
      img = new Image();
      img.decoding = 'async';
      if('fetchPriority' in img) img.fetchPriority = 'high';
      img.src = `assets/stages/${id}.jpg?v=20261219`;
      stageImages[id] = img;
    }
    return img;
  }

  // Rich atmospheric overlays drawn OVER painted stages so every stage feels alive
  const OVERLAYS = {
    islanegra(ctx, time, gState){
      // Sweeping lighthouse beam
      ctx.save();
      ctx.translate(188, 128);
      ctx.rotate(Math.sin(time * 0.85) * 0.24);
      const beam = ctx.createLinearGradient(0, 0, 720, 0);
      beam.addColorStop(0, 'rgba(255, 240, 175, 0.28)');
      beam.addColorStop(1, 'rgba(255, 240, 175, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(720, -110); ctx.lineTo(720, 110); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Sea spray sparkles
      ctx.fillStyle = 'rgba(220, 248, 255, 0.45)';
      for(let i=0; i<16; i++){
        const sx = 220 + ((i*47 + time*35) % 420);
        const sy = 440 + Math.sin(time*3 + i)*35;
        ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI*2); ctx.fill();
      }

      // Active Pacific Tide wave gimmick
      if(gState && gState.tideActive){
        ctx.save();
        const tx = gState.tideX;
        const wg = ctx.createLinearGradient(tx - 110, 0, tx + 110, 0);
        wg.addColorStop(0, 'rgba(46,196,182,0)');
        wg.addColorStop(0.5, 'rgba(135, 242, 255, 0.82)');
        wg.addColorStop(1, 'rgba(46,196,182,0)');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.moveTo(tx - 110, FLOOR + 14);
        ctx.quadraticCurveTo(tx, FLOOR - 115, tx + 110, FLOOR + 14);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
        ctx.restore();
      }
    },

    sixgallery(ctx, time, gState){
      const pulse = gState && gState.jazzPulse;
      if(pulse){
        ctx.save();
        ctx.fillStyle = 'rgba(255, 190, 75, 0.16)';
        ctx.fillRect(0, 0, W, FLOOR);
        ctx.strokeStyle = 'rgba(255, 209, 102, 0.85)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, FLOOR + 2); ctx.lineTo(W, FLOOR + 2); ctx.stroke();
        ctx.restore();
      }
      // Floating dusty jazz light motes
      ctx.fillStyle = pulse ? 'rgba(255, 225, 130, 0.78)' : 'rgba(255, 180, 90, 0.35)';
      for(let i=0; i<18; i++){
        const mx = (i*83 + Math.sin(time*1.3+i)*30) % W;
        const my = 120 + ((i*59 + time*18) % 420);
        ctx.beginPath(); ctx.arc(mx, my, 2.5, 0, Math.PI*2); ctx.fill();
      }
    },

    londonflat(ctx, time){
      // Drifting 4 A.M. cold cobalt fog wisps
      ctx.save();
      for(let m=0; m<5; m++){
        const mx = ((m*310 + time*28) % (W + 320)) - 160;
        const g = ctx.createRadialGradient(mx, FLOOR - 15, 10, mx, FLOOR - 15, 200);
        g.addColorStop(0, 'rgba(130, 175, 230, 0.22)');
        g.addColorStop(1, 'rgba(130, 175, 230, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(mx - 200, FLOOR - 130, 400, 150);
      }
      ctx.restore();
    },

    apollo(ctx, time, gState){
      const sx = gState && gState.spotX !== undefined ? gState.spotX : W/2;
      ctx.save();
      const sg = ctx.createLinearGradient(sx, 0, sx, FLOOR);
      sg.addColorStop(0, 'rgba(255, 230, 130, 0.04)');
      sg.addColorStop(1, 'rgba(255, 230, 130, 0.32)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(sx - 45, 0); ctx.lineTo(sx + 45, 0);
      ctx.lineTo(sx + 135, FLOOR); ctx.lineTo(sx - 135, FLOOR);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = 'rgba(255, 224, 102, 0.45)';
      ctx.beginPath(); ctx.ellipse(sx, FLOOR + 6, 135, 18, 0, 0, Math.PI*2); ctx.fill();
      ctx.restore();
    },

    galilee(ctx, time){
      // Sunbeams & drifting silver-olive leaves
      ctx.save();
      ctx.fillStyle = '#c5e0a8';
      for(let i=0; i<14; i++){
        const lx = (i*117 + time*42) % W;
        const ly = 140 + ((i*61 + time*26) % 440);
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(time*1.6 + i);
        ctx.beginPath(); ctx.ellipse(0, 0, 7, 3, 0, 0, Math.PI*2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    },

    krakow(ctx, time, gState){
      // Soft sparkling surrealist dust + Zero-G astral rings when clockwork chimes
      ctx.save();
      if(gState && gState.zeroG > 0){
        ctx.fillStyle = 'rgba(155, 246, 255, 0.10)';
        ctx.fillRect(0, 0, W, FLOOR);
        ctx.strokeStyle = 'rgba(155, 246, 255, 0.45)'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(W/2, 260, 140 + Math.sin(time*6)*14, 0, Math.PI*2); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(155, 246, 255, 0.55)';
      for(let i=0; i<16; i++){
        const sx = (i*97 + Math.sin(time + i)*35) % W;
        const sy = 90 + ((i*73 + time*16) % 420);
        ctx.beginPath(); ctx.arc(sx, sy, 2.4, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
    },

    mossbawn(ctx, time){
      // Glowing floating peat embers
      ctx.save();
      for(let i=0; i<20; i++){
        const ex = (i*79 + Math.sin(time*1.8 + i)*25) % W;
        const ey = FLOOR - ((time*38 + i*47) % 340);
        ctx.fillStyle = i%2===0 ? 'rgba(255, 195, 100, 0.65)' : 'rgba(224, 179, 112, 0.4)';
        ctx.beginPath(); ctx.arc(ex, ey, 2.5, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
    },

    coyoacan(ctx, time, gState){
      const gold = gState && gState.solarPhase;
      if(gold){
        ctx.save();
        const sg = ctx.createRadialGradient(640, 240, 40, 640, 240, 420);
        sg.addColorStop(0, 'rgba(255, 220, 110, 0.32)');
        sg.addColorStop(1, 'rgba(255, 159, 67, 0)');
        ctx.fillStyle = sg; ctx.fillRect(0, 0, W, FLOOR);
        ctx.restore();
      }
      ctx.fillStyle = '#ffb703';
      for(let i=0; i<18; i++){
        const px = (i*89 + time*34) % W;
        const py = (i*67 + time*44) % FLOOR;
        ctx.beginPath(); ctx.ellipse(px, py, 4.5, 2.5, time + i, 0, Math.PI*2); ctx.fill();
      }
    },

    seoul(ctx, time, gState){
      // Falling snowflakes & crimson camellia petals + catchable healing petals
      for(let i=0; i<42; i++){
        const sx = (i*73 + time*26 + Math.sin(time + i)*18) % W;
        const sy = (i*53 + time*52) % FLOOR;
        ctx.fillStyle = i%6===0 ? 'rgba(255, 77, 109, 0.85)' : 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath(); ctx.arc(sx, sy, i%6===0 ? 4 : 2.3, 0, Math.PI*2); ctx.fill();
      }
      if(gState && gState.petals){
        gState.petals.forEach(pt=>{
          ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(time*2.2);
          ctx.fillStyle = '#ff4d6d'; ctx.beginPath(); ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI*2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          ctx.restore();
        });
      }
    },

    babel(ctx, time){
      // Shimmering interactive teleport/reflect mirror portals on left/right
      [96, W - 96].forEach(mx=>{
        ctx.save();
        ctx.fillStyle = `rgba(155, 246, 255, ${0.12 + 0.08*Math.sin(time*5)})`;
        ctx.beginPath(); ctx.ellipse(mx, FLOOR - 150, 40, 132, 0, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = `rgba(255, 209, 102, ${0.5 + 0.35*Math.sin(time*5)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(mx, FLOOR - 150, 42 + Math.sin(time*4)*5, 132, 0, 0, Math.PI*2);
        ctx.stroke();
        ctx.restore();
      });
    },

    victoria(ctx, time, gState){
      // Harbour Typhoon directional wind streaks
      const wd = (gState && gState.windDir) || 1;
      ctx.save();
      ctx.strokeStyle = 'rgba(112, 214, 255, 0.36)';
      ctx.lineWidth = 2.4;
      for(let i=0; i<12; i++){
        const rawX = (i*145 + time*380*wd) % (W + 180);
        const wx = rawX < -90 ? rawX + W + 180 : rawX - 90;
        const wy = 110 + (i*53) % 420;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 68*wd, wy + 10); ctx.stroke();
      }
      ctx.restore();
    },

    wasteland(ctx, time, gState){
      // Starlight twilight stardust motes & interactive Echo Runes
      ctx.save();
      for(let i=0; i<22; i++){
        const sx = (i*83 + Math.sin(time*1.4 + i)*28) % W;
        const sy = 100 + ((i*67 + time*22) % 450);
        ctx.fillStyle = i%2===0 ? 'rgba(255, 195, 110, 0.55)' : 'rgba(200, 214, 240, 0.55)';
        ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI*2); ctx.fill();
      }
      if(gState && gState.runes){
        gState.runes.forEach(rn=>{
          ctx.fillStyle = 'rgba(200, 214, 240, 0.25)';
          ctx.beginPath(); ctx.ellipse(rn.x, FLOOR - 2, 48, 12, 0, 0, Math.PI*2); ctx.fill();
          ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(rn.x, FLOOR - 34 + Math.sin(time*4)*6, 18, 0, Math.PI*2); ctx.stroke();
        });
      }
      ctx.restore();
    },

    yatou(ctx, time, gState){
      // Dim sum rising bamboo steam vents, neon Hong Kong plaque glow & telegraphed heal vent ring
      ctx.save();
      for(let i=0; i<12; i++){
        const sy = FLOOR - 40 - ((time*52 + i*52) % 300);
        const sx = 200 + Math.sin(time*2.2 + i)*28 + (i%2)*860;
        const g = ctx.createRadialGradient(sx, sy, 4, sx, sy, 58);
        g.addColorStop(0, 'rgba(255, 248, 224, 0.25)');
        g.addColorStop(1, 'rgba(255, 248, 224, 0)');
        ctx.fillStyle = g; ctx.fillRect(sx-60, sy-60, 120, 120);
      }
      if(gState && (gState.steamWarn > 0 || gState.steamUp)){
        const sx = gState.steamX || 640;
        const isBurst = gState.steamBurst > 0;
        const pulse = 0.55 + 0.45 * Math.sin(time * 12);
        const rg = ctx.createRadialGradient(sx, FLOOR, 8, sx, FLOOR, isBurst ? 135 : 95);
        rg.addColorStop(0, isBurst ? 'rgba(128, 237, 153, 0.62)' : `rgba(255, 209, 102, ${0.32 * pulse})`);
        rg.addColorStop(1, 'rgba(128, 237, 153, 0)');
        ctx.fillStyle = rg; ctx.fillRect(sx - 135, FLOOR - 140, 270, 165);
        ctx.strokeStyle = isBurst ? '#80ed99' : '#ffd166'; ctx.lineWidth = isBurst ? 4 : 2.5;
        ctx.beginPath(); ctx.ellipse(sx, FLOOR, isBurst ? 118 : 88, 18, 0, 0, Math.PI*2); ctx.stroke();
        ctx.fillStyle = isBurst ? '#80ed99' : '#ffe8a3';
        ctx.font = 'bold 11px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(isBurst ? '♨ TEA STEAM BURST! 茶霧回血' : '♨ STEAM VENT · 蒸籠即將噴發', sx, FLOOR - 26);
      }
      ctx.restore();
    },

    qinghai(ctx, time, gState){
      // Sweeping sunrise rays, golden wheat bloom wave & swirling chaff
      ctx.save();
      const flash = (gState && gState.wheatFlash > 0) ? gState.wheatFlash : 0;
      const ray = ctx.createRadialGradient(W*0.5, 160, 30, W*0.5, 160, 620);
      ray.addColorStop(0, `rgba(255, 224, 115, ${0.16 + flash * 0.28})`);
      ray.addColorStop(1, 'rgba(255, 200, 70, 0)');
      ctx.fillStyle = ray; ctx.fillRect(0, 0, W, FLOOR);
      if(flash > 0){
        const waveX = (1 - flash) * W;
        const wg = ctx.createLinearGradient(waveX - 110, 0, waveX + 110, 0);
        wg.addColorStop(0, 'rgba(255, 224, 102, 0)');
        wg.addColorStop(0.5, `rgba(255, 230, 128, ${0.42 * flash})`);
        wg.addColorStop(1, 'rgba(255, 224, 102, 0)');
        ctx.fillStyle = wg; ctx.fillRect(waveX - 110, 0, 220, FLOOR);
      }
      ctx.fillStyle = 'rgba(255, 224, 102, 0.72)';
      for(let i=0; i<24; i++){
        const wx = (i*79 + time*(54 + flash*90)) % W;
        const wy = 220 + ((i*43 + Math.sin(time*2.1+i)*38) % 380);
        ctx.beginPath(); ctx.ellipse(wx, wy, 5.5, 2, time*1.5+i, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
    },

    stockholm(ctx, time, gState){
      // Nordic snowfall + floating translucent piano musical stave lines + stasis frost keys
      ctx.save();
      ctx.strokeStyle = 'rgba(155, 246, 255, 0.22)'; ctx.lineWidth = 1.5;
      for(let s=0; s<4; s++){
        const sy = 150 + s*14 + Math.sin(time*1.3 + s)*4;
        ctx.beginPath(); ctx.moveTo(0, sy); ctx.bezierCurveTo(W*0.33, sy-16, W*0.66, sy+16, W, sy); ctx.stroke();
      }
      if(gState && gState.pianoFreeze > 0){
        ctx.fillStyle = 'rgba(155, 246, 255, 0.16)'; ctx.fillRect(0, 0, W, FLOOR);
        ctx.strokeStyle = 'rgba(200, 250, 255, 0.85)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(W/2, FLOOR - 140, 260, 140, 0, 0, Math.PI*2); ctx.stroke();
        // Translucent floating piano keys bar
        for(let k=0; k<14; k++){
          const kx = W/2 - 210 + k*30;
          ctx.fillStyle = 'rgba(240, 252, 255, 0.34)'; ctx.fillRect(kx, 128, 26, 46);
          ctx.strokeStyle = 'rgba(155, 246, 255, 0.65)'; ctx.lineWidth = 1; ctx.strokeRect(kx, 128, 26, 46);
          if(k % 7 !== 2 && k % 7 !== 6 && k < 13){
            ctx.fillStyle = 'rgba(10, 24, 48, 0.65)'; ctx.fillRect(kx + 18, 128, 14, 28);
          }
        }
      }
      ctx.fillStyle = 'rgba(235, 248, 255, 0.76)';
      for(let i=0; i<34; i++){
        ctx.beginPath(); ctx.arc((i*61 + time*22)%W, (i*47 + time*38)%FLOOR, 2.3, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
    },

    petersburg(ctx, time, gState){
      // Heavy Neva snow, lantern shimmer & cathedral bell shockwave rings
      ctx.save();
      ctx.fillStyle = 'rgba(240, 248, 255, 0.80)';
      for(let i=0; i<40; i++){
        ctx.beginPath(); ctx.arc((i*53 + Math.sin(time+i)*22)%W, (i*39 + time*58)%FLOOR, 2.4, 0, Math.PI*2); ctx.fill();
      }
      if(gState && gState.bellWave > 0){
        const r = (1 - gState.bellWave) * 620;
        ctx.strokeStyle = 'rgba(255, 215, 130, 0.65)'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(W/2, 220, r, 0, Math.PI*2); ctx.stroke();
        ctx.strokeStyle = 'rgba(155, 246, 255, 0.45)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(W/2, 220, r * 0.72, 0, Math.PI*2); ctx.stroke();
      }
      ctx.restore();
    },

    lvov(ctx, time){
      // Sweeping golden center sun sanctuary beacon + soaring swifts
      ctx.save();
      const sg = ctx.createLinearGradient(W/2, 0, W/2, FLOOR);
      sg.addColorStop(0, 'rgba(255, 220, 130, 0.24)'); sg.addColorStop(1, 'rgba(255, 220, 130, 0.04)');
      ctx.fillStyle = sg; ctx.fillRect(W/2 - 140, 0, 280, FLOOR);
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.72)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(W/2, FLOOR, 140, 18, 0, 0, Math.PI*2); ctx.stroke();
      ctx.fillStyle = '#241c18';
      for(let s=0; s<7; s++){
        const sx = (s*210 + time*125) % (W+100) - 50, sy = 110 + Math.sin(time*2.3+s)*45;
        ctx.beginPath(); ctx.moveTo(sx-14, sy-3); ctx.quadraticCurveTo(sx, sy+5, sx+14, sy-3); ctx.lineTo(sx, sy+3); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    },

    taipei_deathroom(ctx, time, gState){
      // Surreal luminous amethyst ink spirals, moonlight dust & drifting bursting ink orbs
      ctx.save();
      ctx.strokeStyle = 'rgba(213, 184, 255, 0.32)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(W/2, 270, 120 + Math.sin(time*1.5)*16, 175, Math.sin(time*0.7)*0.1, 0, Math.PI*2); ctx.stroke();
      for(let i=0; i<20; i++){
        const ix = (i*117 + Math.sin(time*1.8+i)*35) % W, iy = 120 + ((i*67 + time*26) % 480);
        ctx.fillStyle = i%2===0 ? 'rgba(213, 184, 255, 0.55)' : 'rgba(112, 214, 255, 0.45)';
        ctx.beginPath(); ctx.arc(ix, iy, 3.2, 0, Math.PI*2); ctx.fill();
      }
      if(gState && gState.inkOrbs){
        gState.inkOrbs.forEach(ob=>{
          ctx.save(); ctx.translate(ob.x, ob.y);
          const og = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
          og.addColorStop(0, 'rgba(20, 10, 40, 0.95)'); og.addColorStop(0.65, 'rgba(184, 155, 255, 0.75)'); og.addColorStop(1, 'rgba(184, 155, 255, 0)');
          ctx.fillStyle = og; ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI*2); ctx.fill();
          ctx.strokeStyle = '#d5b8ff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(0, 0, 15 + Math.sin(time*8)*2, 0, Math.PI*2); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 13px "Noto Sans TC", serif'; ctx.textAlign = 'center';
          ctx.fillText('墨', 0, 5);
          ctx.restore();
        });
      }
      ctx.restore();
    },

    lima_rain(ctx, time, gState){
      // Slanting Thursday storm rain + street puddle ripples + vertical lightning telegraph shaft
      ctx.save();
      if(gState && gState.rainWarn > 0 && gState.rainStrikeX){
        const lx = gState.rainStrikeX;
        const pulse = 0.45 + 0.55 * Math.abs(Math.sin(time * 18));
        const lg = ctx.createLinearGradient(lx - 42, 0, lx + 42, 0);
        lg.addColorStop(0, 'rgba(112, 214, 255, 0)');
        lg.addColorStop(0.5, `rgba(140, 230, 255, ${0.38 * pulse})`);
        lg.addColorStop(1, 'rgba(112, 214, 255, 0)');
        ctx.fillStyle = lg; ctx.fillRect(lx - 42, 0, 84, FLOOR);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.85 * pulse})`; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(lx, FLOOR, 44, 11, 0, 0, Math.PI*2); ctx.stroke();
        ctx.fillStyle = '#9bf6ff'; ctx.font = 'bold 11px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('⚡ LIGHTNING · 落雷預警', lx, FLOOR - 24);
      }
      ctx.strokeStyle = 'rgba(180, 225, 255, 0.38)'; ctx.lineWidth = 1.6;
      for(let i=0; i<52; i++){
        const rx = (i*31 + time*190) % W, ry = (i*59 + time*640) % FLOOR;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 14, ry + 32); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(112, 214, 255, 0.42)';
      for(let p=0; p<5; p++){
        const px = 160 + p*240, pr = ((time*38 + p*12)%32);
        ctx.beginPath(); ctx.ellipse(px, FLOOR + 12, pr, pr*0.25, 0, 0, Math.PI*2); ctx.stroke();
      }
      ctx.restore();
    },

    damascus(ctx, time){
      // Dual flaming desert braziers at x=240 & x=1040 + glowing ground flame buff zones!
      ctx.save();
      [240, W - 240].forEach(bx => {
        ctx.strokeStyle = 'rgba(255, 183, 3, 0.72)'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(bx, FLOOR, 55, 13, 0, 0, Math.PI*2); ctx.stroke();
        ctx.fillStyle = '#4a3525'; ctx.fillRect(bx-16, FLOOR-42, 32, 42);
        const fg = ctx.createRadialGradient(bx, FLOOR-56, 4, bx, FLOOR-56, 52);
        fg.addColorStop(0, 'rgba(255, 235, 130, 0.95)'); fg.addColorStop(0.5, 'rgba(255, 95, 30, 0.72)'); fg.addColorStop(1, 'rgba(255, 60, 0, 0)');
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(bx, FLOOR-56 + Math.sin(time*12+bx)*4, 50, 0, Math.PI*2); ctx.fill();
      });
      ctx.restore();
    },

    lisbon(ctx, time, gState){
      // Overhead Lisbon tram cable spark + bilingual Pessoa Heteronym Aura badge
      ctx.save();
      const badge = gState && gState.heteroMode ? gState.heteroMode : 'power';
      const sparkCol = badge === 'speed' ? '#80ed99' : (badge === 'meter' ? '#70d6ff' : '#ffd166');
      const heteroLabel = badge === 'speed'
        ? 'CAMPOS 坎波斯 · SPEED 疾風 +22%'
        : (badge === 'meter' ? 'REIS 雷斯 · METER 靈感 +15%' : 'CAEIRO 卡埃羅 · POWER 力量 +25%');
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.42)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 148); ctx.lineTo(W, 148); ctx.stroke();
      const tx = (time*260)%W;
      ctx.fillStyle = sparkCol; ctx.beginPath(); ctx.arc(tx, 148, 6, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = 'rgba(10, 16, 36, 0.84)'; ctx.fillRect(W/2 - 155, 122, 310, 22);
      ctx.strokeStyle = sparkCol; ctx.lineWidth = 1.5; ctx.strokeRect(W/2 - 155, 122, 310, 22);
      ctx.fillStyle = sparkCol; ctx.font = 'bold 11px "Noto Sans TC", monospace'; ctx.textAlign = 'center';
      ctx.fillText(`🚋 ${heteroLabel}`, W/2, 137);
      ctx.restore();
    },

    granada(ctx, time, gState){
      // Emerald Alhambra moonbeams + duende acoustic halo + bilingual moon badge + fireflies
      ctx.save();
      if(gState && gState.duendeGreen){
        ctx.fillStyle = 'rgba(80, 237, 153, 0.14)'; ctx.fillRect(0, 0, W, FLOOR);
        ctx.strokeStyle = 'rgba(128, 237, 153, 0.56)'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(W*0.72, 175, 110 + Math.sin(time*6)*12, 0, Math.PI*2); ctx.stroke();
        ctx.fillStyle = 'rgba(5, 31, 24, 0.84)'; ctx.fillRect(W/2 - 150, 122, 300, 22);
        ctx.strokeStyle = '#80ed99'; ctx.lineWidth = 1.5; ctx.strokeRect(W/2 - 150, 122, 300, 22);
        ctx.fillStyle = '#80ed99'; ctx.font = 'bold 11px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('☾ GREEN MOON DUENDE · 綠月浮空與必殺增傷', W/2, 137);
      }
      ctx.fillStyle = '#80ed99';
      for(let i=0; i<20; i++){
        ctx.beginPath(); ctx.arc((i*97 + Math.sin(time*1.6+i)*40)%W, 180 + ((i*53 + time*22)%400), 2.5, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
    },

    shantiniketan(ctx, time, gState){
      // Floating golden lotus petals & catchable Golden Lotus Blossoms
      ctx.save(); ctx.fillStyle = '#fcbf49';
      for(let i=0; i<22; i++){
        const px = (i*89 + Math.sin(time*1.2+i)*35)%W, py = FLOOR - ((time*28 + i*43)%360);
        ctx.beginPath(); ctx.ellipse(px, py, 5.5, 2.5, time+i, 0, Math.PI*2); ctx.fill();
      }
      if(gState && gState.lotuses){
        gState.lotuses.forEach(lt=>{
          ctx.save(); ctx.translate(lt.x, lt.y);
          const lg = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
          lg.addColorStop(0, 'rgba(255, 240, 160, 0.92)'); lg.addColorStop(1, 'rgba(252, 191, 73, 0)');
          ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI*2); ctx.fill();
          ctx.fillStyle = '#ffd166';
          for(let p=0; p<6; p++){
            ctx.save(); ctx.rotate((p/6)*Math.PI*2 + time*1.4);
            ctx.beginPath(); ctx.ellipse(0, -10, 5, 11, 0, 0, Math.PI*2); ctx.fill();
            ctx.restore();
          }
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI*2); ctx.fill();
          ctx.restore();
        });
      }
      ctx.restore();
    },

    changan(ctx, time){
      // Celestial Milky Way sword-starlight cascades & moonbeam glow
      ctx.save();
      ctx.strokeStyle = 'rgba(112, 214, 255, 0.48)'; ctx.lineWidth = 2;
      for(let i=0; i<18; i++){
        const sx = (i*107 + time*85)%W, sy = (i*79 + time*260)%FLOOR;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 8, sy + 28); ctx.stroke();
      }
      ctx.restore();
    }
  };

  // Bespoke Multi-Layer Painterly HD Renderers for Victoria Harbour & Twilight Bridge
  const PROCEDURAL_PAINTERLY = {
    victoria(ctx, stg, time){
      // Rich indigo twilight sky
      const sky = ctx.createLinearGradient(0, 0, 0, 430);
      sky.addColorStop(0, '#050e24');
      sky.addColorStop(0.55, '#13315c');
      sky.addColorStop(1, '#3b6d9c');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 430);

      // Stars & soft cloud bands
      for(let i=0; i<45; i++){
        const sx = (i*173 + 41) % W, sy = (i*61 + 19) % 210;
        ctx.fillStyle = `rgba(255,248,220,${0.3 + 0.5*Math.abs(Math.sin(time*2+i))})`;
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Lion Rock & Victoria Peak layered silhouettes
      ctx.fillStyle = '#0c1d38';
      ctx.beginPath(); ctx.moveTo(0, 420); ctx.lineTo(240, 275); ctx.lineTo(480, 315); ctx.lineTo(680, 225); ctx.lineTo(890, 275); ctx.lineTo(1120, 210); ctx.lineTo(W, 290); ctx.lineTo(W, 430); ctx.lineTo(0, 430); ctx.closePath(); ctx.fill();

      // Atmospheric skyline skyscrapers with warm/cyan window glow
      const bldgs = [[45,250,62],[120,200,72],[210,245,58],[335,175,82],[435,215,66],[525,155,78],[695,185,74],[790,145,86],[900,220,66],[985,180,78],[1085,225,74],[1180,255,75]];
      bldgs.forEach((b, idx)=>{
        const bg = ctx.createLinearGradient(b[0], b[1], b[0], 430);
        bg.addColorStop(0, '#163056'); bg.addColorStop(1, '#09162b');
        ctx.fillStyle = bg; ctx.fillRect(b[0], b[1], b[2], 430 - b[1]);
        ctx.strokeStyle = 'rgba(112, 214, 255, 0.25)'; ctx.lineWidth = 1.5; ctx.strokeRect(b[0], b[1], b[2], 430 - b[1]);
        for(let wy=b[1]+16; wy<410; wy+=16){
          for(let wx=b[0]+10; wx<b[0]+b[2]-12; wx+=12){
            if((wx+wy+idx)%3 !== 0){
              ctx.fillStyle = (wx+idx)%2===0 ? 'rgba(112, 214, 255, 0.78)' : 'rgba(255, 209, 102, 0.78)';
              ctx.fillRect(wx, wy, 6, 9);
            }
          }
        }
      });

      // Glowing Vertical Neon Poetry Signs with Bloom
      [[278, 165, '詩歌之夜', '#ff4d6d'], [622, 130, 'HKIPN', '#70d6ff']].forEach(ns=>{
        const bh = ns[2].length * 34 + 26;
        const glow = ctx.createRadialGradient(ns[0]+24, ns[1]+bh/2, 10, ns[0]+24, ns[1]+bh/2, 120);
        glow.addColorStop(0, ns[3] + '44'); glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow; ctx.fillRect(ns[0]-90, ns[1]-60, 220, bh+120);
        ctx.fillStyle = 'rgba(8, 14, 32, 0.92)'; ctx.fillRect(ns[0], ns[1], 48, bh);
        ctx.strokeStyle = ns[3]; ctx.lineWidth = 3; ctx.strokeRect(ns[0], ns[1], 48, bh);
        ctx.fillStyle = ns[3]; ctx.font = 'bold 21px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        for(let c=0; c<ns[2].length; c++) ctx.fillText(ns[2][c], ns[0]+24, ns[1]+36+c*34);
      });

      // Shimmering Harbour Water
      const seaG = ctx.createLinearGradient(0, 425, 0, FLOOR);
      seaG.addColorStop(0, '#0a2342'); seaG.addColorStop(1, '#040e1f');
      ctx.fillStyle = seaG; ctx.fillRect(0, 425, W, FLOOR - 425);
      for(let r=0; r<28; r++){
        const rx = (r*97 + Math.sin(time*1.5+r)*30) % W;
        const ry = 435 + (r*13) % 160;
        ctx.fillStyle = r%2===0 ? 'rgba(112,214,255,0.22)' : 'rgba(255,209,102,0.18)';
        ctx.fillRect(rx, ry, 45 + (r%4)*18, 3);
      }

      // Animated Traditional Red Junk Boat
      const jx = 280 + Math.sin(time*0.35)*95, jy = 505 + Math.sin(time*2.2)*5;
      ctx.fillStyle = '#3d2214';
      ctx.beginPath(); ctx.moveTo(jx-105, jy); ctx.lineTo(jx+115, jy); ctx.lineTo(jx+88, jy+34); ctx.lineTo(jx-82, jy+34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#c92a2a';
      ctx.beginPath(); ctx.moveTo(jx-60, jy-5); ctx.lineTo(jx-18, jy-120); ctx.lineTo(jx+26, jy-102); ctx.lineTo(jx-6, jy-5); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(jx+18, jy-5); ctx.lineTo(jx+62, jy-136); ctx.lineTo(jx+102, jy-108); ctx.lineTo(jx+72, jy-5); ctx.closePath(); ctx.fill();

      // Stone Waterfront Promenade Floor
      const fg = ctx.createLinearGradient(0, FLOOR, 0, H);
      fg.addColorStop(0, '#5a6375'); fg.addColorStop(1, '#262b36');
      ctx.fillStyle = fg; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#70d6ff'; ctx.fillRect(0, FLOOR, W, 3);
      // Harbour Wind Streaks
      ctx.strokeStyle = 'rgba(190, 235, 255, 0.22)'; ctx.lineWidth = 2;
      for(let w=0; w<6; w++){
        const wx = ((w*260 + time*220) % (W+240)) - 120;
        const wy = 240 + w*62;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 120, wy - 8); ctx.stroke();
      }
    },

    wasteland(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#090a1f');
      sky.addColorStop(0.5, '#251742');
      sky.addColorStop(1, '#6e3d6b');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);

      // Nebula Aurora Ribbon
      const neb = ctx.createLinearGradient(0, 80, W, 360);
      neb.addColorStop(0, 'rgba(112,214,255,0)');
      neb.addColorStop(0.45, 'rgba(213,184,255,0.28)');
      neb.addColorStop(0.75, 'rgba(255,159,67,0.22)');
      neb.addColorStop(1, 'rgba(112,214,255,0)');
      ctx.fillStyle = neb; ctx.fillRect(0, 80, W, 250);

      for(let i=0; i<70; i++){
        const sx = (i*197 + 23) % W, sy = (i*83 + 17) % 360;
        ctx.fillStyle = `rgba(255,250,235,${0.3 + 0.7*Math.abs(Math.sin(time*2.2+i))})`;
        ctx.fillRect(sx, sy, (i%4===0)?3:2, (i%4===0)?3:2);
      }

      // Luminous Moon & Halo
      const mg = ctx.createRadialGradient(640, 190, 20, 640, 190, 190);
      mg.addColorStop(0, 'rgba(255, 245, 215, 0.95)');
      mg.addColorStop(0.3, 'rgba(213, 184, 255, 0.35)');
      mg.addColorStop(1, 'rgba(213, 184, 255, 0)');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(640, 190, 190, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#fff8e7'; ctx.beginPath(); ctx.arc(640, 190, 52, 0, Math.PI*2); ctx.fill();

      // Mirror River + Suspension Bridge Towers & Cables
      const rg = ctx.createLinearGradient(0, 440, 0, FLOOR);
      rg.addColorStop(0, '#141530'); rg.addColorStop(1, '#261a3d');
      ctx.fillStyle = rg; ctx.fillRect(0, 440, W, FLOOR - 440);

      [250, 1030].forEach(tx=>{
        ctx.fillStyle = '#1e1c36'; ctx.fillRect(tx-18, 150, 36, FLOOR - 150);
        ctx.strokeStyle = 'rgba(255, 215, 140, 0.45)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(tx, 165); ctx.quadraticCurveTo(640, 395, tx===250?1030:250, 165); ctx.stroke();
      });

      // Glowing Monarch Butterflies & Petals
      for(let i=0; i<18; i++){
        const bx = ((i*103 + time*44) % W);
        const by = 180 + Math.sin(time*2.8 + i)*75 + (i%3)*55;
        ctx.fillStyle = i%2===0 ? '#ff9f1c' : '#d5b8ff';
        ctx.beginPath(); ctx.ellipse(bx, by, 6, 3.5, Math.sin(time*14+i)*0.5, 0, Math.PI*2); ctx.fill();
      }

      const fg = ctx.createLinearGradient(0, FLOOR, 0, H);
      fg.addColorStop(0, '#595370'); fg.addColorStop(1, '#221f2e');
      ctx.fillStyle = fg; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#c8d6f0'; ctx.fillRect(0, FLOOR, W, 3);
    },

    petersburg(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#091426'); sky.addColorStop(0.55, '#1d3252'); sky.addColorStop(1, '#4b6b8f');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      // Gilded Cathedral Domes & Silhouettes
      ctx.fillStyle = '#142138';
      ctx.fillRect(460, 260, 360, FLOOR - 260);
      [510, 640, 770].forEach((dx, idx)=>{
        const r = idx===1 ? 66 : 42, cy = idx===1 ? 210 : 250;
        ctx.fillStyle = '#d4a338'; ctx.beginPath(); ctx.arc(dx, cy, r, Math.PI, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#1b2b47'; ctx.fillRect(dx - r*0.7, cy, r*1.4, FLOOR - cy);
      });
      // River embankment & warm gaslamps
      ctx.fillStyle = '#101d30'; ctx.fillRect(0, 480, W, FLOOR - 480);
      [180, 420, 860, 1100].forEach(lx=>{
        ctx.fillStyle = '#181a24'; ctx.fillRect(lx-4, 340, 8, FLOOR-340);
        const lg = ctx.createRadialGradient(lx, 336, 4, lx, 336, 65);
        lg.addColorStop(0, 'rgba(255,220,140,0.9)'); lg.addColorStop(1, 'rgba(255,220,140,0)');
        ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, 336, 65, 0, Math.PI*2); ctx.fill();
      });
      ctx.fillStyle = '#4e596b'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#c8d6f0'; ctx.fillRect(0, FLOOR, W, 3);
    },

    lvov(ctx, stg){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#2a1d15'); sky.addColorStop(0.55, '#825736'); sky.addColorStop(1, '#e8ae64');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      // Sandstone Habsburg facades & archway windows
      [40, 260, 520, 780, 1020].forEach((bx, i)=>{
        ctx.fillStyle = i%2===0 ? '#3d2a20' : '#4d3527';
        ctx.fillRect(bx, 185 + (i%3)*25, 210, FLOOR - (185 + (i%3)*25));
        for(let w=0; w<4; w++){
          ctx.fillStyle = (i+w)%2===0 ? 'rgba(255,209,102,0.75)' : 'rgba(255,159,67,0.45)';
          ctx.fillRect(bx + 24 + w*44, 240, 24, 42);
        }
      });
      ctx.fillStyle = '#755f4d'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#f4d35e'; ctx.fillRect(0, FLOOR, W, 3);
    },

    taipei_deathroom(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#07060d'); sky.addColorStop(0.6, '#1c182e'); sky.addColorStop(1, '#3c3152');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      // Ancient cracked basalt arches & twisted driftwood silhouettes
      ctx.fillStyle = '#110f1a';
      ctx.fillRect(80, 120, 110, FLOOR-120); ctx.fillRect(W-190, 120, 110, FLOOR-120);
      ctx.beginPath(); ctx.arc(W/2, 240, 175, Math.PI, Math.PI*2); ctx.strokeStyle='#241e33'; ctx.lineWidth=38; ctx.stroke();
      ctx.strokeStyle = 'rgba(213, 184, 255, 0.45)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(W/2, 240, 95, 130, Math.sin(time*0.8)*0.08, 0, Math.PI*2); ctx.stroke();
      ctx.fillStyle = '#2d2838'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#b8b8ff'; ctx.fillRect(0, FLOOR, W, 3);
    },

    lima_rain(ctx, stg){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#0b1017'); sky.addColorStop(0.6, '#242c3b'); sky.addColorStop(1, '#4b596e');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      [60, 300, 620, 940].forEach((bx, i)=>{
        ctx.fillStyle = '#181e29'; ctx.fillRect(bx, 170 + (i%2)*40, 240, FLOOR-170);
        ctx.fillStyle = 'rgba(112, 214, 255, 0.25)'; ctx.fillRect(bx+35, 250, 32, 55);
      });
      ctx.fillStyle = '#2f3745'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#70d6ff'; ctx.fillRect(0, FLOOR, W, 3);
    },

    damascus(ctx, stg){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#2b1008'); sky.addColorStop(0.55, '#7a3114'); sky.addColorStop(1, '#f28b30');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      ctx.fillStyle = '#3d1c10';
      for(let a=0; a<5; a++){
        const ax = 120 + a*260;
        ctx.fillRect(ax-24, 220, 48, FLOOR-220);
        ctx.beginPath(); ctx.arc(ax+106, 220, 106, Math.PI, Math.PI*2); ctx.strokeStyle='#3d1c10'; ctx.lineWidth=32; ctx.stroke();
      }
      ctx.fillStyle = '#755336'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#ffb703'; ctx.fillRect(0, FLOOR, W, 3);
    },

    lisbon(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#122236'); sky.addColorStop(0.55, '#3b5c7a'); sky.addColorStop(1, '#f2b166');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      // Atlantic backdrop + Parked Vintage Yellow No.28 Tram silhouette!
      ctx.fillStyle = '#1b3552'; ctx.fillRect(0, 430, W, FLOOR - 430);
      ctx.fillStyle = '#f2b705'; ctx.beginPath(); ctx.roundRect(470, 360, 340, 195, 16); ctx.fill();
      ctx.fillStyle = '#182436'; [495, 575, 655, 735].forEach(wx => ctx.fillRect(wx, 388, 56, 68));
      ctx.fillStyle = '#5c5550'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#ffd166'; ctx.fillRect(0, FLOOR, W, 3);
    },

    granada(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#041410'); sky.addColorStop(0.6, '#0d3d2f'); sky.addColorStop(1, '#226b4f');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      // Giant Emerald Granada Moon!
      const mg = ctx.createRadialGradient(W*0.72, 175, 25, W*0.72, 175, 180);
      mg.addColorStop(0, 'rgba(180, 255, 210, 0.95)'); mg.addColorStop(1, 'rgba(80, 237, 153, 0)');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(W*0.72, 175, 180, 0, Math.PI*2); ctx.fill();
      // Cypress & Alhambra columns
      ctx.fillStyle = '#09241b';
      [140, 220, 1060, 1140].forEach(cx => { ctx.beginPath(); ctx.ellipse(cx, 380, 32, 230, 0, 0, Math.PI*2); ctx.fill(); });
      ctx.fillStyle = '#2d453d'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#80ed99'; ctx.fillRect(0, FLOOR, W, 3);
    },

    shantiniketan(ctx, stg){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#2b1907'); sky.addColorStop(0.55, '#8c5f18'); sky.addColorStop(1, '#f4c456');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      // Ancient Banyan canopy & hanging roots
      ctx.fillStyle = '#26381c';
      ctx.beginPath(); ctx.ellipse(W/2, 95, 580, 150, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#3d2817';
      [180, 320, 960, 1100].forEach(rx => ctx.fillRect(rx, 110, 28, FLOOR-110));
      ctx.fillStyle = '#6e583b'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#fcbf49'; ctx.fillRect(0, FLOOR, W, 3);
    },

    changan(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#030614'); sky.addColorStop(0.55, '#0c1c42'); sky.addColorStop(1, '#1d4078');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      // Glowing Milky Way cascade & Tang Pavilion silhouette
      const mw = ctx.createLinearGradient(W/2 - 120, 0, W/2 + 120, FLOOR);
      mw.addColorStop(0, 'rgba(112,214,255,0)'); mw.addColorStop(0.5, 'rgba(165,230,255,0.28)'); mw.addColorStop(1, 'rgba(112,214,255,0)');
      ctx.fillStyle = mw; ctx.fillRect(0, 0, W, FLOOR);
      ctx.fillStyle = '#fff5d6'; ctx.beginPath(); ctx.arc(W/2, 165, 56, 0, Math.PI*2); ctx.fill();
      // Carved Vermilion Tang Pavilion eaves
      ctx.fillStyle = '#691418';
      ctx.beginPath(); ctx.moveTo(240, 295); ctx.lineTo(1040, 295); ctx.lineTo(940, 225); ctx.lineTo(340, 225); ctx.closePath(); ctx.fill();
      ctx.fillRect(360, 295, 24, FLOOR-295); ctx.fillRect(896, 295, 24, FLOOR-295);
      ctx.fillStyle = '#2d394d'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      ctx.fillStyle = '#70d6ff'; ctx.fillRect(0, FLOOR, W, 3);
    },

    dufu_cottage(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#202a36'); sky.addColorStop(0.58, '#53616c'); sky.addColorStop(1, '#c99b65');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      ctx.fillStyle = '#394943';
      ctx.beginPath(); ctx.moveTo(0, 420); ctx.lineTo(170, 270); ctx.lineTo(370, 405); ctx.lineTo(590, 255); ctx.lineTo(810, 410); ctx.lineTo(1030, 290); ctx.lineTo(W, 405); ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.fill();
      ctx.fillStyle = '#513e32'; ctx.fillRect(770, 425, 300, 180);
      ctx.fillStyle = '#332b29'; ctx.beginPath(); ctx.moveTo(735, 435); ctx.lineTo(910, 340); ctx.lineTo(1105, 435); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#96764f'; ctx.fillRect(870, 490, 48, 115); ctx.fillRect(1000, 486, 40, 50);
      ctx.strokeStyle = 'rgba(255,221,157,0.55)'; ctx.lineWidth = 3;
      for(let i=0; i<10; i++){
        const x = (i*139 + time*18) % W, y = 110 + (i*47)%390;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x-16, y+10); ctx.stroke();
      }
      ctx.fillStyle = '#403b38'; ctx.fillRect(0, FLOOR, W, H-FLOOR);
      ctx.fillStyle = '#e6c27a'; ctx.fillRect(0, FLOOR, W, 3);
    },

    wangchuan_bamboo(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#102a32'); sky.addColorStop(0.58, '#376b65'); sky.addColorStop(1, '#a8b88b');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      ctx.fillStyle = 'rgba(190,225,190,0.16)';
      for(let i=0; i<5; i++) ctx.fillRect(0, 300+i*42, W, 18);
      ctx.fillStyle = '#1c3932';
      ctx.beginPath(); ctx.moveTo(0, 470); ctx.lineTo(180, 315); ctx.lineTo(360, 435); ctx.lineTo(570, 285); ctx.lineTo(770, 445); ctx.lineTo(970, 330); ctx.lineTo(W, 460); ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.fill();
      ctx.strokeStyle = '#203b2e'; ctx.lineWidth = 17;
      [75,145,250,1010,1110,1200].forEach((x,i)=>{
        const sway = Math.sin(time*0.7+i)*8;
        ctx.beginPath(); ctx.moveTo(x, FLOOR); ctx.quadraticCurveTo(x+sway, 340, x+12, 100); ctx.stroke();
        ctx.strokeStyle = '#80a36c'; ctx.lineWidth = 4;
        for(let y=210; y<570; y+=62){ ctx.beginPath(); ctx.moveTo(x-7, y); ctx.lineTo(x+10, y-2); ctx.stroke(); }
        ctx.strokeStyle = '#203b2e'; ctx.lineWidth = 17;
      });
      ctx.fillStyle = '#334b3d'; ctx.fillRect(0, FLOOR, W, H-FLOOR);
      ctx.fillStyle = '#9be0b0'; ctx.fillRect(0, FLOOR, W, 3);
    },

    miluo_dragon_boat(ctx, stg, time, gState){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#102b42'); sky.addColorStop(0.58, '#39788b'); sky.addColorStop(1, '#a7c7af');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      ctx.fillStyle = '#274e4d';
      ctx.beginPath(); ctx.moveTo(0, 405); ctx.lineTo(210, 265); ctx.lineTo(410, 410); ctx.lineTo(650, 235); ctx.lineTo(880, 405); ctx.lineTo(1080, 275); ctx.lineTo(W, 395); ctx.lineTo(W, 520); ctx.lineTo(0, 520); ctx.fill();
      const water = ctx.createLinearGradient(0, 430, 0, FLOOR);
      water.addColorStop(0, '#347b8c'); water.addColorStop(1, '#173f58');
      ctx.fillStyle = water; ctx.fillRect(0, 430, W, FLOOR-430);
      ctx.fillStyle = '#3a2925';
      const bx = 340 + Math.sin(time*0.6)*55, by = 520;
      ctx.beginPath(); ctx.moveTo(bx-140,by); ctx.lineTo(bx+165,by); ctx.lineTo(bx+125,by+30); ctx.lineTo(bx-112,by+30); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#d85a3b'; ctx.beginPath(); ctx.moveTo(bx+145,by); ctx.lineTo(bx+190,by-17); ctx.lineTo(bx+165,by+8); ctx.fill();
      ctx.strokeStyle = 'rgba(198,238,235,0.7)'; ctx.lineWidth = 3;
      for(let i=0; i<18; i++){
        const x = (i*91 + time*72) % W, y = 448+(i*29)%156;
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+30,y+2); ctx.stroke();
      }
      if(gState && gState.tideActive){
        const tx = gState.tideX, wave = ctx.createLinearGradient(tx-100,0,tx+100,0);
        wave.addColorStop(0,'rgba(112,214,255,0)'); wave.addColorStop(0.5,'rgba(210,250,255,0.82)'); wave.addColorStop(1,'rgba(112,214,255,0)');
        ctx.fillStyle = wave; ctx.beginPath(); ctx.moveTo(tx-100,FLOOR+10); ctx.quadraticCurveTo(tx,FLOOR-95,tx+100,FLOOR+10); ctx.fill();
      }
      ctx.fillStyle = '#4d695f'; ctx.fillRect(0, FLOOR, W, H-FLOOR);
      ctx.fillStyle = '#70d6ff'; ctx.fillRect(0, FLOOR, W, 3);
    },

    jiangnan_rain_alley(ctx, stg, time){
      const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
      sky.addColorStop(0, '#17202b'); sky.addColorStop(0.58, '#495861'); sky.addColorStop(1, '#a2a19a');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, FLOOR);
      [[20,220,260,390],[300,175,245,430],[735,195,255,410],[1010,245,245,360]].forEach((b,i)=>{
        ctx.fillStyle = i%2 ? '#373e43' : '#454447'; ctx.fillRect(b[0],b[1],b[2],b[3]);
        ctx.fillStyle = '#292a31'; ctx.beginPath(); ctx.moveTo(b[0]-22,b[1]+18); ctx.lineTo(b[0]+b[2]/2,b[1]-45); ctx.lineTo(b[0]+b[2]+22,b[1]+18); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,194,115,0.78)';
        for(let wx=b[0]+28; wx<b[0]+b[2]-22; wx+=62) ctx.fillRect(wx,b[1]+55,26,40);
      });
      for(let i=0; i<8; i++){
        const x = 120+i*148, swing = Math.sin(time*2+i)*5;
        ctx.fillStyle = '#a13f43'; ctx.beginPath(); ctx.ellipse(x+swing,290+(i%3)*26,24,34,0,0,Math.PI*2); ctx.fill();
        ctx.fillStyle = '#ffd18a'; ctx.fillRect(x-2+swing,322+(i%3)*26,4,26);
      }
      ctx.strokeStyle = 'rgba(195,222,230,0.4)'; ctx.lineWidth = 2;
      for(let i=0; i<46; i++){
        const x=(i*67+time*115)%W, y=(i*103+time*270)%FLOOR;
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-9,y+22); ctx.stroke();
      }
      ctx.fillStyle = '#454b4d'; ctx.fillRect(0,FLOOR,W,H-FLOOR);
      ctx.fillStyle = '#b8d5d3'; ctx.fillRect(0,FLOOR,W,3);
    },

    beigu_pavilion(ctx, stg, time){
      const sky = ctx.createLinearGradient(0,0,0,FLOOR);
      sky.addColorStop(0,'#241b20'); sky.addColorStop(0.55,'#704638'); sky.addColorStop(1,'#d39b5d');
      ctx.fillStyle=sky; ctx.fillRect(0,0,W,FLOOR);
      ctx.fillStyle='#59453d';
      ctx.beginPath(); ctx.moveTo(0,440); ctx.lineTo(190,335); ctx.lineTo(360,430); ctx.lineTo(530,300); ctx.lineTo(740,430); ctx.lineTo(970,320); ctx.lineTo(W,420); ctx.lineTo(W,FLOOR); ctx.lineTo(0,FLOOR); ctx.fill();
      ctx.fillStyle='#4b3028'; ctx.fillRect(405,350,470,180);
      ctx.fillStyle='#2e2425'; ctx.beginPath(); ctx.moveTo(350,365); ctx.lineTo(640,245); ctx.lineTo(930,365); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#b17746'; ctx.fillRect(470,370,18,160); ctx.fillRect(790,370,18,160);
      [210,1070].forEach((x,i)=>{
        const pulse=0.48+0.22*Math.sin(time*4+i);
        const glow=ctx.createRadialGradient(x,430,5,x,430,90);
        glow.addColorStop(0,`rgba(255,170,70,${pulse})`); glow.addColorStop(1,'rgba(255,120,40,0)');
        ctx.fillStyle=glow; ctx.fillRect(x-90,340,180,180);
        ctx.fillStyle='#ffae52'; ctx.beginPath(); ctx.moveTo(x,450); ctx.quadraticCurveTo(x-24,410,x,375); ctx.quadraticCurveTo(x+26,415,x,450); ctx.fill();
      });
      ctx.fillStyle='#55433c'; ctx.fillRect(0,FLOOR,W,H-FLOOR);
      ctx.fillStyle='#ffb35c'; ctx.fillRect(0,FLOOR,W,3);
    },

    westlake_snow_bridge(ctx, stg, time){
      const sky=ctx.createLinearGradient(0,0,0,FLOOR);
      sky.addColorStop(0,'#293849'); sky.addColorStop(0.58,'#8297a2'); sky.addColorStop(1,'#d8d8d0');
      ctx.fillStyle=sky; ctx.fillRect(0,0,W,FLOOR);
      ctx.fillStyle='#d5dedc';
      ctx.beginPath(); ctx.moveTo(0,410); ctx.lineTo(170,275); ctx.lineTo(340,405); ctx.lineTo(540,250); ctx.lineTo(760,415); ctx.lineTo(990,280); ctx.lineTo(W,400); ctx.lineTo(W,475); ctx.lineTo(0,475); ctx.fill();
      ctx.fillStyle='#7fa3ad'; ctx.fillRect(0,430,W,FLOOR-430);
      ctx.strokeStyle='#eee9dc'; ctx.lineWidth=28; ctx.beginPath(); ctx.moveTo(300,510); ctx.quadraticCurveTo(640,280,980,510); ctx.stroke();
      ctx.strokeStyle='#545f66'; ctx.lineWidth=8; ctx.beginPath(); ctx.moveTo(292,510); ctx.quadraticCurveTo(640,278,988,510); ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,0.72)'; ctx.lineWidth=2;
      for(let i=0;i<34;i++){
        const x=(i*137+31)%W, y=(i*83+time*58)%FLOOR;
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-3,y+8); ctx.stroke();
      }
      ctx.fillStyle='#68757b'; ctx.fillRect(0,FLOOR,W,H-FLOOR);
      ctx.fillStyle='#d8eff2'; ctx.fillRect(0,FLOOR,W,3);
    }
  };

  function drawSpectator(ctx, c, x, y, facing, time){
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing * 0.56, 0.56);
    const bob = Math.abs(Math.sin(time*4 + x)) * 4;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(0, 4, 26, 7, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = c.pantsCol; ctx.fillRect(-14, -62, 12, 62); ctx.fillRect(2, -62, 12, 62);
    ctx.fillStyle = c.topCol;
    ctx.beginPath(); ctx.roundRect(-22, -124 - bob, 44, 65, 9); ctx.fill();
    ctx.fillStyle = c.accentCol; ctx.fillRect(-22, -88 - bob, 44, 6);
    ctx.fillStyle = c.skin; ctx.beginPath(); ctx.arc(0, -142 - bob, 15, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = c.hair; ctx.beginPath(); ctx.arc(0, -147 - bob, 16, Math.PI, Math.PI*2); ctx.fill();
    ctx.restore();
  }


  // === 3-MODE STAGE SYSTEM (p1_home default | free | random_swap) ===
  const STAGE_MODE_KEY = 'kop_stage_mode';
  let stageMode = 'p1_home';
  try {
    const saved = localStorage.getItem(STAGE_MODE_KEY);
    if(saved === 'p1_home' || saved === 'free' || saved === 'random_swap') stageMode = saved;
  } catch(e){}

  let _lastFightDrawTime = -1;
  let _firstP1Char = null;
  let _curP1Id = null, _curP2Id = null;
  let _lastPairKey = '';
  let _randomStage = null;
  let _stageToast = { text: '', sub: '', until: 0 };
  let _stageFlashUntil = 0;

  function setStageMode(mode){
    if(mode !== 'p1_home' && mode !== 'free' && mode !== 'random_swap') return;
    stageMode = mode;
    try { localStorage.setItem(STAGE_MODE_KEY, mode); } catch(e){}
    if(mode === 'random_swap'){
      _lastPairKey = '';
    }
  }
  function getStageMode(){ return stageMode; }

  function pickRandomStage(excludeId){
    const list = (window.POET_DATA && window.POET_DATA.STAGES) ? window.POET_DATA.STAGES : [];
    if(!list.length) return null;
    let chosen = list[Math.floor(Math.random() * list.length)];
    for(let tries = 0; tries < 6 && chosen && chosen.id === excludeId && list.length > 1; tries++){
      chosen = list[Math.floor(Math.random() * list.length)];
    }
    if(chosen) ensureStageImage(chosen.id);
    return chosen;
  }

  function reportFighter(f, time){
    if(!f || !f.char) return;
    const isP1 = (f.isP1 !== undefined) ? f.isP1 : (f.player === 1);
    // Detect fresh match start when time jumps back or gap > 1.5s from last fight draw
    if(_lastFightDrawTime >= 0 && (time < _lastFightDrawTime - 0.5 || time - _lastFightDrawTime > 1.5)){
      _firstP1Char = null;
      _curP1Id = null; _curP2Id = null;
      _lastPairKey = '';
      _randomStage = null;
    }
    if(isP1){
      if(!_firstP1Char) _firstP1Char = f.char;
      _curP1Id = f.char.id;
    } else {
      _curP2Id = f.char.id;
    }
    if(stageMode === 'random_swap' && _curP1Id && _curP2Id){
      const pairKey = _curP1Id + '|' + _curP2Id;
      if(pairKey !== _lastPairKey){
        _lastPairKey = pairKey;
        const prevId = _randomStage ? _randomStage.id : '';
        _randomStage = pickRandomStage(prevId);
        if(_randomStage){
          _stageFlashUntil = time + 0.45;
          _stageToast = {
            text: `🎲 隨機換場 · ${_randomStage.nameZh || _randomStage.name}`,
            sub: _randomStage.poet ? `主場詩人：${_randomStage.poet}` : '',
            until: time + 2.8
          };
        }
      }
    }
  }

  function resolveEffectiveStage(stg, time, isFightRender){
    if(!isFightRender) return stg;
    _lastFightDrawTime = time;
    const stagesList = (window.POET_DATA && window.POET_DATA.STAGES) ? window.POET_DATA.STAGES : [];
    if(stageMode === 'p1_home' && _firstP1Char && stagesList.length){
      const hIdx = _firstP1Char.homeStage;
      if(typeof hIdx === 'number' && stagesList[hIdx]) return stagesList[hIdx];
    }
    if(stageMode === 'random_swap'){
      if(!_randomStage){
        _randomStage = pickRandomStage(stg ? stg.id : '');
        if(_randomStage){
          _stageFlashUntil = time + 0.45;
          _stageToast = {
            text: `🎲 隨機舞台 · ${_randomStage.nameZh || _randomStage.name}`,
            sub: _randomStage.poet ? `主場詩人：${_randomStage.poet}` : '',
            until: time + 2.8
          };
        }
      }
      if(_randomStage) return _randomStage;
    }
    return stg;
  }

  function drawStage(ctx, stg, time, gState, benchLeft, benchRight){
    const isFightRender = (benchLeft !== undefined);
    const activeStg = resolveEffectiveStage(stg, time || 0, isFightRender) || stg;
    stg = activeStg;
    const img = ensureStageImage(stg.id);
    if(img && img.complete && img.naturalWidth > 0){
      ctx.drawImage(img, 0, 0, W, H);
    } else if(PROCEDURAL_PAINTERLY[stg.id]){
      PROCEDURAL_PAINTERLY[stg.id](ctx, stg, time, gState);
    } else {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, stg.sky[0]); sky.addColorStop(0.6, stg.sky[1]); sky.addColorStop(1, stg.sky[2]);
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = stg.floorCol; ctx.fillRect(0, FLOOR, W, H - FLOOR);
    }

    if(OVERLAYS[stg.id]) OVERLAYS[stg.id](ctx, time, gState);

    // Subtle top/bottom vignette for crisp HUD & fighter readability
    const vig = ctx.createLinearGradient(0, 0, 0, H);
    vig.addColorStop(0, 'rgba(4, 7, 16, 0.42)');
    vig.addColorStop(0.16, 'rgba(4, 7, 16, 0)');
    vig.addColorStop(0.84, 'rgba(4, 7, 16, 0)');
    vig.addColorStop(1, 'rgba(4, 7, 16, 0.48)');
    ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);

    // Random-swap stage transition flash & toast banner
    if(isFightRender && time < _stageFlashUntil){
      const alpha = Math.max(0, (_stageFlashUntil - time) / 0.45) * 0.55;
      ctx.save();
      ctx.fillStyle = `rgba(255, 245, 210, ${alpha})`;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    if(isFightRender && _stageToast.text && time < _stageToast.until){
      const rem = _stageToast.until - time;
      const a = rem < 0.5 ? rem / 0.5 : 1;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = 'rgba(10, 15, 32, 0.86)';
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.82)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(W/2 - 230, 82, 460, 48, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd166';
      ctx.font = 'bold 16px "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(_stageToast.text, W/2, 104);
      if(_stageToast.sub){
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '12px "Noto Sans TC", sans-serif';
        ctx.fillText(_stageToast.sub, W/2, 122);
      }
      ctx.restore();
    }
  }


  // Thumbnail for Codex stage tour / stage select cards. Uses the painted
  // image when present; otherwise renders the procedural stage scaled down,
  // so new stages already show a true preview before their art is generated.
  function drawStageThumbnail(ctx, stg, x, y, w, h, time){
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.clip();
    const img = stageImages[stg.id];
    if(img && img.complete && img.naturalWidth > 0){
      // Cover-crop the 16:9 painting into the thumbnail box.
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      ctx.translate(x, y);
      ctx.scale(w / W, h / H);
      drawStage(ctx, stg, time || 0, null);
    }
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = stg.accent || 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.stroke();
    ctx.restore();
  }

  function hasPaintedStage(stg){
    const img = ensureStageImage(stg.id);
    return !!(img && img.complete && img.naturalWidth > 0);
  }

  function preloadStage(id){ return ensureStageImage(id); }
  return { drawStage, drawStageThumbnail, hasPaintedStage, preloadStage, setStageMode, getStageMode, reportFighter, FLOOR };
})();
