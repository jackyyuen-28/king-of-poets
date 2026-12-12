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
  ];
  const portraitImages = {};
  function ensurePortraitImage(id){
    if(!RASTER_PORTRAIT_IDS.includes(id)) return null;
    let img = portraitImages[id];
    if(!img){
      img = new Image();
      img.decoding = 'async';
      img.src = `assets/portraits/${id}.jpg?v=20270103`;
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
  ];
  const POSE_MAP_STD = { idle:0, walk:0, light:1, heavy:2, sweep:2, special:3, special2:2, super:3, throw:1, block:0, hit:0, ko:0 };
  function ensureSprite(id){
    if(!RASTER_SPRITE_IDS.includes(id)) return null;
    let rs = RASTER_SPRITES[id];
    if(!rs){
      const img = new Image();
      img.decoding = 'async';
      img.fetchPriority = 'high';
      img.src = `assets/sprites/${id}.png?v=20270103`;
      rs = { img, cellW: 340, cellH: 340, map: POSE_MAP_STD };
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
  function drawPortrait(ctx, c, x, y, w, h, flip, expr){
    const rImg = ensurePortraitImage(c.id);
    if(rImg && rImg.complete && rImg.naturalWidth > 0){
      ctx.save();
      ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      ctx.translate(x + w/2, y + h/2);
      if(flip) ctx.scale(-1, 1);
      // Cover fit so square portraits fill both square icons and tall KOF XIII panels cleanly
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
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();

    // Dynamic energy burst background
    const bg = ctx.createLinearGradient(x, y, x + w, y + h);
    bg.addColorStop(0, '#0a0f24');
    bg.addColorStop(0.55, shadeHex(c.topCol, 0.85));
    bg.addColorStop(1, '#070914');
    ctx.fillStyle = bg; ctx.fillRect(x, y, w, h);

    // Radiating Capcom speedlines
    ctx.save();
    ctx.translate(x + w*0.5, y + h*0.42);
    ctx.strokeStyle = c.accentCol;
    ctx.globalAlpha = 0.26;
    ctx.lineWidth = 2.5;
    for(let a=0; a<16; a++){
      const ang = (a / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang)*w*0.18, Math.sin(ang)*w*0.18);
      ctx.lineTo(Math.cos(ang)*w*0.75, Math.sin(ang)*w*0.75);
      ctx.stroke();
    }
    ctx.restore();

    ctx.translate(x + w*0.5, y + h*0.55);
    if(flip) ctx.scale(-1, 1);
    const s = Math.min(w, h) / 112;
    ctx.scale(s, s);

    // Iconic Shoulders & Outfit Silhouettes in Portrait
    const coatCol = c.id === 'gorman' ? '#f4b41a' : (c.id === 'holub' ? '#eef4fa' : c.topCol);
    ctx.fillStyle = coatCol;
    ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-54, 58); ctx.lineTo(-40, 14); ctx.quadraticCurveTo(0, 0, 40, 14); ctx.lineTo(54, 58);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Outfit-specific portrait details!
    if(c.id === 'neruda'){
      // Colorful striped Andean poncho over green coat
      ctx.fillStyle = '#1b4965';
      ctx.beginPath(); ctx.moveTo(-44, 58); ctx.lineTo(-26, 12); ctx.lineTo(26, 12); ctx.lineTo(44, 58); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c1121f'; ctx.fillRect(-32, 34, 64, 8);
      ctx.fillStyle = '#fcbf49'; ctx.fillRect(-36, 46, 72, 5);
    } else if(c.id === 'szymborska'){
      // Pearl necklace on teal blazer
      ctx.fillStyle = '#ffffff';
      for(let p=-3; p<=3; p++){
        ctx.beginPath(); ctx.arc(p*6.5, 22 + (3-Math.abs(p))*2.5, 3, 0, Math.PI*2); ctx.fill();
      }
    } else if(c.id === 'darwish'){
      // Keffiyeh scarf over charcoal suit shoulders
      ctx.fillStyle = '#f2efe6';
      ctx.beginPath(); ctx.moveTo(-28, 12); ctx.lineTo(-10, 58); ctx.lineTo(-28, 58); ctx.lineTo(-38, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(28, 12); ctx.lineTo(10, 58); ctx.lineTo(28, 58); ctx.lineTo(38, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if(c.id === 'angelou'){
      // Large sculptural golden earrings!
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(-26, 6, 7, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(26, 6, 7, 0, Math.PI*2); ctx.stroke();
    } else if(c.id === 'hankang'){
      // White Hanbok collar & ribbon
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(-20, 12); ctx.lineTo(0, 38); ctx.lineTo(20, 12); ctx.lineTo(14, 12); ctx.lineTo(0, 30); ctx.lineTo(-14, 12); ctx.closePath(); ctx.fill();
    } else if(c.id === 'harjo'){
      // Turquoise collar accent
      ctx.fillStyle = '#2ec4b6';
      ctx.beginPath(); ctx.moveTo(-18, 14); ctx.lineTo(0, 36); ctx.lineTo(18, 14); ctx.closePath(); ctx.fill();
    } else {
      // Crisp shirt/collar V
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.moveTo(-16, 12); ctx.lineTo(0, 34); ctx.lineTo(16, 12); ctx.closePath(); ctx.fill();
    }

    // Neck & Clavicle Shadow
    ctx.fillStyle = shadeHex(c.skin, 0.85);
    ctx.fillRect(-10, -4, 20, 22);

    // Chiseled Head & Jawline
    ctx.beginPath();
    ctx.moveTo(-23, -34); ctx.lineTo(-22, -5); ctx.lineTo(-12, 10); ctx.lineTo(0, 15);
    ctx.lineTo(13, 10); ctx.lineTo(22, -5); ctx.lineTo(23, -34);
    ctx.quadraticCurveTo(0, -44, -23, -34);
    ctx.closePath();
    ctx.fillStyle = c.skin; ctx.fill();

    // Dramatic Bengus diagonal cel-shading shadow on left face plane
    ctx.save(); ctx.clip();
    ctx.fillStyle = 'rgba(70, 22, 12, 0.24)';
    ctx.beginPath(); ctx.moveTo(-24, -38); ctx.lineTo(-3, -38); ctx.lineTo(-7, 16); ctx.lineTo(-24, 16); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#0c0814'; ctx.lineWidth = 2.8; ctx.stroke();

    // Sculpted Nose & Brow Bridge Shadow
    ctx.strokeStyle = shadeHex(c.skin, 0.62); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, -17); ctx.lineTo(3, -5); ctx.lineTo(-2, -3); ctx.stroke();

    // Fierce Anime/Arcade Eyes
    const fierce = expr === 'attack' || expr === 'super';
    [-9, 10].forEach((ex, i)=>{
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(ex - 7, -15);
      ctx.quadraticCurveTo(ex, fierce ? -19 : -20, ex + 7, -15);
      ctx.quadraticCurveTo(ex, -11, ex - 7, -15);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = c.id === 'borges' ? '#90a4b8' : (c.eyeCol || '#1a151c');
      ctx.beginPath(); ctx.arc(ex + (i===0?1:0), -15, 3.6, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(ex - 1, -17, 2.2, 2.2);
    });

    // Dynamic Eyebrows
    ctx.strokeStyle = c.hair; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-17, fierce ? -23 : -21); ctx.lineTo(-2, fierce ? -19 : -22);
    ctx.moveTo(3, fierce ? -19 : -22); ctx.lineTo(18, fierce ? -23 : -21);
    ctx.stroke();

    // Facial hair
    if(c.facial === 'beard'){
      ctx.fillStyle = c.hair;
      ctx.beginPath(); ctx.moveTo(-20, -2); ctx.quadraticCurveTo(0, 26, 20, -2); ctx.lineTo(14, 18); ctx.lineTo(-14, 18); ctx.closePath(); ctx.fill();
    } else if(c.facial === 'stache'){
      ctx.fillStyle = c.hair;
      ctx.beginPath(); ctx.ellipse(1, -1, 11, 3.6, 0, 0, Math.PI*2); ctx.fill();
    }

    // Expressive Mouth
    ctx.fillStyle = '#6b2024';
    if(fierce){
      ctx.beginPath(); ctx.roundRect(-6, 3, 13, 6, 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(-4, 3.5, 9, 2.2);
    } else {
      ctx.beginPath(); ctx.moveTo(-5, 5); ctx.quadraticCurveTo(1, 7, 7, 4); ctx.strokeStyle='#6b2024'; ctx.lineWidth=2.5; ctx.stroke();
    }

    drawHairAndHeadgear(ctx, c, 0, -14, 24, true);

    // Bright Rim Highlight
    ctx.strokeStyle = c.accentCol; ctx.lineWidth = 2.5; ctx.globalAlpha = 0.75;
    ctx.beginPath(); ctx.arc(0, -14, 25, -0.55, 0.75); ctx.stroke();
    ctx.restore();
  }

  // === SIGNATURE LITERARY WEAPON / RELIC PROPS ===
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
    const x = f.x, y = f.y;

    // Ground Contact Shadow
    const airRatio = Math.max(0.35, 1 - (floorY - y) / 420);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
    ctx.beginPath(); ctx.ellipse(x, floorY + 6, 52 * airRatio, 14 * airRatio, 0, 0, Math.PI*2); ctx.fill();

    // If character has a real KOF/SF raster sprite sheet, render it!
    const rs = ensureSprite(c.id);
    if(rs && rs.img.complete && rs.img.naturalWidth > 0){
      let frameIdx = rs.map.idle;
      if(f.attack){
        frameIdx = rs.map[f.attack.kind] !== undefined ? rs.map[f.attack.kind] : 1;
      } else if(f.hitstun > 0) frameIdx = rs.map.hit;
      else if(f.blocking) frameIdx = rs.map.block;

      // Afterimage trails for dashes/EX/evade
      for(const tr of f.trail){
        ctx.save();
        ctx.globalAlpha = tr.t * 1.4;
        ctx.translate(tr.x, tr.y);
        ctx.scale(f.facing, 1);
        ctx.drawImage(rs.img, frameIdx*rs.cellW, 0, rs.cellW, rs.cellH, -155, -295, 310, 310);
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
          ctx.drawImage(rs.img, frameIdx*rs.cellW, 0, rs.cellW, rs.cellH, -162, -304, 324, 324);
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
      else if(f.state === 'walk'){ bobY = -Math.abs(Math.sin(f.anim*13))*10; sx = 1 + Math.sin(f.anim*13)*0.03; }
      else if(f.state === 'idle'){ sy = 1 + Math.sin(f.anim*5.5)*0.025; }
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

      ctx.scale(sx, sy);
      ctx.drawImage(rs.img, frameIdx*rs.cellW, 0, rs.cellW, rs.cellH, -162 + pushX, -304 + bobY, 324, 324);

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

  return { drawPortrait, drawFighter };
})();
