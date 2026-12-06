/* ============================================================================
   THE KING OF POETS — 2000s CAPCOM ARCADE STAGES & LIVE ATMOSPHERE LAYER
   Combines hand-painted stage illustrations with live animated parallax & gimmicks
   ============================================================================ */
'use strict';

window.POET_STAGES = (function(){
  const W = 1280, H = 720, FLOOR = 636;

  // Preload 12 bespoke hand-painted Capcom/SNK-style stage backgrounds
  const PAINTED_IDS = [
    'islanegra', 'sixgallery', 'londonflat', 'apollo', 'galilee',
    'krakow', 'mossbawn', 'coyoacan', 'victoria', 'seoul', 'babel', 'wasteland'
  ];
  const stageImages = {};
  PAINTED_IDS.forEach(id => {
    const img = new Image();
    img.src = `assets/stages/${id}.jpg`;
    stageImages[id] = img;
  });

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

  function drawStage(ctx, stg, time, gState, benchLeft, benchRight){
    const img = stageImages[stg.id];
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
  }

  return { drawStage, FLOOR };
})();
