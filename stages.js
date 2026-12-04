/* ============================================================================
   THE KING OF POETS — 12 BESPOKE HD ANIMATED STAGES & GIMMICK RENDERERS
   Full 1280x720 widescreen parallax backgrounds with unique landmarks
   ============================================================================ */
'use strict';

window.POET_STAGES = (function(){
  const W = 1280, H = 720, FLOOR = 612;

  function drawSky(ctx, stg){
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR);
    g.addColorStop(0, stg.sky[0]);
    g.addColorStop(0.55, stg.sky[1]);
    g.addColorStop(1, stg.sky[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, FLOOR);
  }

  function drawFloorBase(ctx, col1, col2, lineCol){
    const g = ctx.createLinearGradient(0, FLOOR, 0, H);
    g.addColorStop(0, col1);
    g.addColorStop(1, col2);
    ctx.fillStyle = g;
    ctx.fillRect(0, FLOOR, W, H - FLOOR);
    ctx.fillStyle = lineCol || 'rgba(255,255,255,0.18)';
    ctx.fillRect(0, FLOOR, W, 3);
    // Perspective floor grid lines
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 2;
    for(let i = -8; i <= 8; i++){
      const xTop = W/2 + i * 95;
      const xBot = W/2 + i * 155;
      ctx.beginPath();
      ctx.moveTo(xTop, FLOOR);
      ctx.lineTo(xBot, H);
      ctx.stroke();
    }
  }

  function drawStars(ctx, time, count, alpha){
    ctx.save();
    for(let i=0; i<count; i++){
      const sx = (i * 197 + 53) % W;
      const sy = (i * 89 + 29) % 340;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(time * 2.2 + i));
      ctx.globalAlpha = tw * (alpha || 0.75);
      ctx.fillStyle = '#fff9e6';
      ctx.fillRect(sx, sy, (i%3===0)?3:2, (i%3===0)?3:2);
    }
    ctx.restore();
  }

  const RENDERERS = {
    // 1. ISLA NEGRA PACIFIC CLIFFS (Neruda / Walcott)
    islanegra(ctx, stg, time, gState){
      drawSky(ctx, stg);
      // Golden Pacific Sun & Lighthouse Beam
      const sunG = ctx.createRadialGradient(940, 210, 15, 940, 210, 180);
      sunG.addColorStop(0, 'rgba(255, 240, 180, 0.95)');
      sunG.addColorStop(0.35, 'rgba(243, 198, 95, 0.4)');
      sunG.addColorStop(1, 'rgba(243, 198, 95, 0)');
      ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(940, 210, 180, 0, Math.PI*2); ctx.fill();

      // Distant Andes silhouettes
      ctx.fillStyle = '#24456b';
      ctx.beginPath(); ctx.moveTo(0, 420);
      ctx.lineTo(180, 290); ctx.lineTo(350, 360); ctx.lineTo(540, 260); ctx.lineTo(740, 355);
      ctx.lineTo(980, 285); ctx.lineTo(1160, 345); ctx.lineTo(W, 310); ctx.lineTo(W, 430); ctx.lineTo(0, 430);
      ctx.closePath(); ctx.fill();

      // Lighthouse on left cliff
      ctx.fillStyle = '#26384d';
      ctx.beginPath(); ctx.moveTo(0, 460); ctx.lineTo(220, 420); ctx.lineTo(260, 500); ctx.lineTo(0, 520); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e8dfd1'; ctx.fillRect(92, 265, 34, 165);
      ctx.fillStyle = '#c93b2b'; ctx.fillRect(92, 305, 34, 24); ctx.fillRect(92, 355, 34, 24);
      ctx.fillStyle = '#ffd166'; ctx.fillRect(96, 245, 26, 20);
      // Rotating lighthouse beam
      ctx.save();
      ctx.translate(109, 255);
      ctx.rotate(Math.sin(time * 0.9) * 0.25);
      const beam = ctx.createLinearGradient(0, 0, 620, 0);
      beam.addColorStop(0, 'rgba(255, 241, 168, 0.35)');
      beam.addColorStop(1, 'rgba(255, 241, 168, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(620, -90); ctx.lineTo(620, 90); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Pacific Ocean
      const seaG = ctx.createLinearGradient(0, 415, 0, FLOOR);
      seaG.addColorStop(0, '#184b7a'); seaG.addColorStop(1, '#0b2540');
      ctx.fillStyle = seaG; ctx.fillRect(0, 415, W, FLOOR - 415);
      for(let i=0; i<16; i++){
        const wy = 428 + i*11;
        const wx = ((i*110 + time*45) % (W+180)) - 90;
        ctx.fillStyle = 'rgba(180, 230, 255, 0.24)';
        ctx.fillRect(wx, wy, 70 + (i%3)*25, 2);
      }

      // Neruda's Wooden Figurehead Balcony on right
      ctx.fillStyle = '#4a3122';
      ctx.fillRect(1020, 320, 260, 292);
      ctx.fillStyle = '#332016';
      ctx.fillRect(1000, 400, 280, 14);
      for(let rx=1025; rx<1270; rx+=32){ ctx.fillRect(rx, 414, 10, 85); }
      // Glowing green-ink window
      ctx.fillStyle = '#2ec4b6'; ctx.fillRect(1080, 345, 76, 52);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.strokeRect(1080, 345, 76, 52);

      // Floor: Coastal Stone Pier
      drawFloorBase(ctx, '#8c7a65', '#4f4236', '#f3c65f');
      // Wooden deck planks
      ctx.fillStyle = '#6e4e35';
      ctx.fillRect(0, FLOOR+4, W, 24);
      ctx.strokeStyle = '#382516'; ctx.lineWidth = 2;
      for(let px=0; px<W; px+=64){ ctx.beginPath(); ctx.moveTo(px, FLOOR+4); ctx.lineTo(px-18, FLOOR+28); ctx.stroke(); }

      // Seagulls
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      for(let b=0; b<4; b++){
        const bx = ((b*290 + time*55) % (W+100)) - 50;
        const by = 130 + b*35 + Math.sin(time*4 + b)*12;
        ctx.beginPath(); ctx.moveTo(bx-10, by); ctx.quadraticCurveTo(bx-4, by-8, bx, by); ctx.quadraticCurveTo(bx+4, by-8, bx+10, by); ctx.stroke();
      }

      // Active Tide Surge Visual
      if(gState && gState.tideX !== undefined && gState.tideActive){
        ctx.save();
        const tx = gState.tideX;
        const wg = ctx.createLinearGradient(tx - 90, 0, tx + 90, 0);
        wg.addColorStop(0, 'rgba(46,196,182,0)');
        wg.addColorStop(0.5, 'rgba(130, 240, 255, 0.72)');
        wg.addColorStop(1, 'rgba(46,196,182,0)');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.moveTo(tx-90, FLOOR+12);
        ctx.quadraticCurveTo(tx, FLOOR-95, tx+90, FLOOR+12);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    },

    // 2. SIX GALLERY JAZZ LOFT 1955 (Ginsberg / Harjo)
    sixgallery(ctx, stg, time, gState){
      drawSky(ctx, stg);
      // Exposed brick warehouse walls
      ctx.fillStyle = '#2b1620';
      ctx.fillRect(0, 0, W, FLOOR);
      ctx.fillStyle = 'rgba(255,140,90,0.06)';
      for(let y=20; y<FLOOR; y+=28){
        for(let x=(y%56===0?0:32); x<W; x+=64){
          ctx.fillRect(x, y, 58, 22);
        }
      }
      // Tall industrial arched windows looking out to San Francisco dusk
      [140, 480, 820].forEach((wx, idx)=>{
        ctx.fillStyle = '#332045';
        ctx.beginPath(); ctx.arc(wx+90, 175, 90, Math.PI, 0); ctx.lineTo(wx+180, 410); ctx.lineTo(wx, 410); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#140c18'; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = 'rgba(255,190,110,0.16)';
        ctx.fillRect(wx+20, 210, 140, 190);
      });

      // Neon "HOWL · SIX GALLERY 1955" Banner
      const pulse = gState && gState.jazzPulse ? 1 : 0.45 + 0.25*Math.sin(time*4);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 160, 40, ${pulse})`;
      ctx.lineWidth = 4;
      ctx.strokeRect(435, 78, 410, 74);
      ctx.fillStyle = 'rgba(15,8,24,0.85)'; ctx.fillRect(435, 78, 410, 74);
      ctx.textAlign = 'center';
      ctx.fillStyle = gState && gState.jazzPulse ? '#ffd166' : '#ff9f43';
      ctx.font = 'bold 28px "Impact", sans-serif';
      ctx.fillText('SIX GALLERY · BEAT JAZZ NIGHT', 640, 118);
      ctx.font = 'bold 13px monospace';
      ctx.fillStyle = '#d5b8ff';
      ctx.fillText('SAN FRANCISCO OCT 7, 1955 · "HOWL" PREMIERE', 640, 140);
      ctx.restore();

      // Jazz Band Silhouettes (Saxophonist & Bassist on left/right)
      ctx.fillStyle = '#120b1a';
      ctx.beginPath(); ctx.arc(170, 470, 22, 0, Math.PI*2); ctx.fill();
      ctx.fillRect(145, 494, 50, 118);
      ctx.strokeStyle = '#ff9f1c'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(185, 515); ctx.quadraticCurveTo(215, 540, 205, 565); ctx.stroke();

      // Hanging Edison Bulbs & Jazz Pulse Cones
      [210, 420, 640, 860, 1070].forEach((lx, i)=>{
        ctx.strokeStyle = '#111'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, 85 + (i%2)*25); ctx.stroke();
        const by = 85 + (i%2)*25;
        ctx.fillStyle = (gState && gState.jazzPulse) ? '#fff3b0' : '#ff9f43';
        ctx.beginPath(); ctx.arc(lx, by, 7, 0, Math.PI*2); ctx.fill();
        if(gState && gState.jazzPulse){
          const cg = ctx.createRadialGradient(lx, by, 5, lx, by+180, 180);
          cg.addColorStop(0, 'rgba(255,209,102,0.28)');
          cg.addColorStop(1, 'rgba(255,209,102,0)');
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.moveTo(lx, by); ctx.lineTo(lx-120, FLOOR); ctx.lineTo(lx+120, FLOOR); ctx.closePath(); ctx.fill();
        }
      });

      drawFloorBase(ctx, '#694738', '#332018', '#ff9f1c');
    },

    // 3. 4 A.M. PRIMROSE STREET (Plath / Eliot)
    londonflat(ctx, stg, time, gState){
      drawSky(ctx, stg);
      drawStars(ctx, time, 45, 0.7);
      // Giant Glowing Clock Tower Silhouette (4:00 A.M.)
      ctx.fillStyle = '#0e192e';
      ctx.fillRect(575, 110, 130, 500);
      ctx.beginPath(); ctx.moveTo(575, 110); ctx.lineTo(640, 35); ctx.lineTo(705, 110); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(640, 175, 36, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#0e192e'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(640, 175); ctx.lineTo(640, 148); ctx.moveTo(640, 175); ctx.lineTo(618, 192); ctx.stroke();

      // Georgian London Townhouses
      [40, 280, 780, 1020].forEach((bx, i)=>{
        ctx.fillStyle = i%2===0 ? '#18243d' : '#1f2b45';
        ctx.fillRect(bx, 220, 210, FLOOR-220);
        ctx.fillStyle = '#0c1322';
        ctx.fillRect(bx-6, 210, 222, 16);
        for(let wy=255; wy<500; wy+=95){
          for(let wx=bx+30; wx<bx+180; wx+=85){
            const lit = (i===1 && wy===255) || (i===2 && wy===350);
            ctx.fillStyle = lit ? '#ffb703' : '#0b101c';
            ctx.fillRect(wx, wy, 48, 66);
            if(lit){
              // Glowing silhouette of a glass Bell Jar or Typewriter
              ctx.fillStyle = 'rgba(255,93,115,0.45)';
              ctx.beginPath(); ctx.arc(wx+24, wy+42, 14, Math.PI, 0); ctx.lineTo(wx+38, wy+60); ctx.lineTo(wx+10, wy+60); ctx.closePath(); ctx.fill();
            }
          }
        }
      });

      // Gaslamps with soft frost halo
      [250, 1005].forEach(lx=>{
        ctx.fillStyle = '#0a0d14'; ctx.fillRect(lx-4, 340, 8, FLOOR-340);
        const lg = ctx.createRadialGradient(lx, 330, 6, lx, 330, 95);
        lg.addColorStop(0, 'rgba(255,214,130,0.8)');
        lg.addColorStop(1, 'rgba(255,214,130,0)');
        ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, 330, 95, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#fff3b0'; ctx.fillRect(lx-8, 322, 16, 18);
      });

      // Swirling 4 AM ground mist
      ctx.fillStyle = 'rgba(140, 180, 225, 0.14)';
      for(let m=0; m<6; m++){
        const mx = ((m*240 + time*30) % (W+240)) - 120;
        ctx.beginPath(); ctx.ellipse(mx, FLOOR-10, 190, 24, 0, 0, Math.PI*2); ctx.fill();
      }
      drawFloorBase(ctx, '#474c5c', '#212530', '#ff5d73');
    },

    // 4. HARLEM APOLLO PROMENADE (Angelou / Gorman)
    apollo(ctx, stg, time, gState){
      drawSky(ctx, stg);
      // Art Deco Apollo Theater Marquee Centerpiece
      ctx.fillStyle = '#2d1226'; ctx.fillRect(310, 95, 660, FLOOR-95);
      ctx.fillStyle = '#ffd166'; ctx.fillRect(360, 120, 560, 120);
      ctx.fillStyle = '#1b0b1a'; ctx.fillRect(372, 132, 536, 96);

      // Chasing marquee bulbs
      for(let b=0; b<28; b++){
        const on = Math.floor(time*10 + b) % 3 === 0;
        ctx.fillStyle = on ? '#fff3b0' : '#b86b14';
        ctx.beginPath(); ctx.arc(368 + b*20.5, 124, 4, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(368 + b*20.5, 236, 4, 0, Math.PI*2); ctx.fill();
      }
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ff4d6d'; ctx.font = 'bold 42px "Impact", sans-serif';
      ctx.fillText('APOLLO · STILL I RISE', 640, 182);
      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 14px monospace';
      ctx.fillText('HARLEM POETRY & RHYTHM NIGHT · LIVE', 640, 212);

      // Brownstone buildings flanking
      ctx.fillStyle = '#47232c'; ctx.fillRect(0, 180, 310, FLOOR-180); ctx.fillRect(970, 180, 310, FLOOR-180);
      ctx.fillStyle = '#ffae33';
      for(let wy=230; wy<510; wy+=95){
        ctx.fillRect(60, wy, 56, 62); ctx.fillRect(175, wy, 56, 62);
        ctx.fillRect(1035, wy, 56, 62); ctx.fillRect(1150, wy, 56, 62);
      }

      drawFloorBase(ctx, '#614a56', '#33242d', '#ffd166');

      // Moving Soul Spotlight Gimmick
      const sx = gState && gState.spotX !== undefined ? gState.spotX : (W/2 + Math.sin(time*0.7)*320);
      const sg = ctx.createLinearGradient(sx, 0, sx, FLOOR);
      sg.addColorStop(0, 'rgba(255, 224, 102, 0.05)');
      sg.addColorStop(1, 'rgba(255, 224, 102, 0.34)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.moveTo(sx-35, 0); ctx.lineTo(sx+35, 0); ctx.lineTo(sx+125, FLOOR); ctx.lineTo(sx-125, FLOOR); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255, 224, 102, 0.45)';
      ctx.beginPath(); ctx.ellipse(sx, FLOOR+6, 125, 16, 0, 0, Math.PI*2); ctx.fill();
    },

    // 5. GALILEE OLIVE TERRACE (Darwish / Carson)
    galilee(ctx, stg, time){
      drawSky(ctx, stg);
      // Warm Mediterranean Sun
      ctx.fillStyle = 'rgba(255, 240, 195, 0.85)';
      ctx.beginPath(); ctx.arc(980, 160, 56, 0, Math.PI*2); ctx.fill();

      // Rolling Terraced Hills
      ctx.fillStyle = '#4e6e58';
      ctx.beginPath(); ctx.moveTo(0, 440); ctx.quadraticCurveTo(320, 320, 660, 410); ctx.quadraticCurveTo(980, 310, W, 390); ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3b5744';
      ctx.beginPath(); ctx.moveTo(0, 500); ctx.quadraticCurveTo(420, 420, 840, 490); ctx.quadraticCurveTo(1080, 430, W, 480); ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.closePath(); ctx.fill();

      // Limestone Arches
      ctx.fillStyle = '#cbb799';
      [140, 960].forEach(ax=>{
        ctx.fillRect(ax, 270, 180, FLOOR-270);
        ctx.fillStyle = '#2d473b';
        ctx.beginPath(); ctx.arc(ax+90, 360, 58, Math.PI, 0); ctx.lineTo(ax+148, FLOOR); ctx.lineTo(ax+32, FLOOR); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#cbb799';
      });

      // Gnarled Ancient Olive Tree on center-left
      ctx.fillStyle = '#4f3b2b';
      ctx.beginPath(); ctx.moveTo(460, FLOOR); ctx.quadraticCurveTo(475, 450, 455, 360); ctx.lineTo(495, 360); ctx.quadraticCurveTo(510, 460, 535, FLOOR); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#5c8256';
      [[420,330,75],[500,300,88],[575,335,68],[470,260,65]].forEach(c=>{
        ctx.beginPath(); ctx.arc(c[0]+Math.sin(time*1.5)*4, c[1], c[2], 0, Math.PI*2); ctx.fill();
      });

      // Drifting olive leaves
      ctx.fillStyle = '#b5d99c';
      for(let l=0; l<12; l++){
        const lx = ((l*130 + time*42) % W);
        const ly = 200 + ((l*73 + time*22) % 360);
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(time + l);
        ctx.beginPath(); ctx.ellipse(0, 0, 7, 3, 0, 0, Math.PI*2); ctx.fill(); ctx.restore();
      }
      drawFloorBase(ctx, '#b8a282', '#736049', '#ede4cc');
    },

    // 6. KRAKOW CLOCKWORK SALON (Szymborska / Holub)
    krakow(ctx, stg, time){
      drawSky(ctx, stg);
      // Giant Surrealist Clockwork Gears in the Sky
      [[340, 210, 130, 0.3], [640, 185, 165, -0.2], [930, 230, 110, 0.45]].forEach(g=>{
        ctx.save();
        ctx.translate(g[0], g[1]);
        ctx.rotate(time * g[3]);
        ctx.strokeStyle = 'rgba(255, 220, 140, 0.25)';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(0, 0, g[2], 0, Math.PI*2); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, g[2]*0.6, 0, Math.PI*2); ctx.stroke();
        for(let t=0; t<12; t++){
          ctx.rotate(Math.PI/6);
          ctx.fillStyle = 'rgba(255, 220, 140, 0.28)';
          ctx.fillRect(-8, -g[2]-14, 16, 16);
        }
        ctx.restore();
      });

      // Clock face in center
      ctx.fillStyle = '#f2ead3'; ctx.beginPath(); ctx.arc(640, 185, 78, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#332920'; ctx.lineWidth = 5; ctx.stroke();
      ctx.save(); ctx.translate(640, 185);
      ctx.rotate(time * 0.8); ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0, -56); ctx.stroke();
      ctx.rotate(time * -0.65); ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(42, 0); ctx.stroke();
      ctx.restore();

      // Kraków Cloth Hall / Gothic Spires
      ctx.fillStyle = '#334257';
      ctx.fillRect(0, 360, W, FLOOR-360);
      [120, 270, 990, 1130].forEach(sx=>{
        ctx.fillStyle = '#242f40';
        ctx.beginPath(); ctx.moveTo(sx-40, 360); ctx.lineTo(sx, 200); ctx.lineTo(sx+40, 360); ctx.closePath(); ctx.fill();
      });
      // Black cat silhouette walking along stone parapet
      const catX = 220 + ((time * 38) % 840);
      ctx.fillStyle = '#090910';
      ctx.fillRect(catX, 450, 28, 14);
      ctx.beginPath(); ctx.arc(catX+28, 446, 8, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(catX+23, 440); ctx.lineTo(catX+25, 430); ctx.lineTo(catX+28, 440); ctx.fill();
      ctx.beginPath(); ctx.moveTo(catX, 452); ctx.quadraticCurveTo(catX-14, 434 + Math.sin(time*6)*6, catX-8, 428); ctx.strokeStyle='#090910'; ctx.lineWidth=3; ctx.stroke();

      drawFloorBase(ctx, '#827a7e', '#4c464a', '#9bf6ff');
    },

    // 7. MOSSBAWN PEAT & STONES (Heaney / Thomas)
    mossbawn(ctx, stg, time){
      drawSky(ctx, stg);
      // Emerald Irish hills
      ctx.fillStyle = '#243d32';
      ctx.beginPath(); ctx.moveTo(0, 440); ctx.quadraticCurveTo(360, 330, 720, 420); ctx.quadraticCurveTo(1040, 340, W, 410); ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.closePath(); ctx.fill();

      // Megalithic Standing Stones
      [[220, 310, 68], [320, 340, 55], [920, 300, 74], [1030, 355, 58]].forEach(st=>{
        ctx.fillStyle = '#4b524d';
        ctx.fillRect(st[0], st[1], st[2], FLOOR - st[1]);
        ctx.fillStyle = '#6e7871';
        ctx.fillRect(st[0]+6, st[1]+8, st[2]*0.35, FLOOR - st[1] - 12);
        // Glowing Celtic / Ogham rune carving
        ctx.fillStyle = `rgba(224, 179, 112, ${0.45 + 0.35*Math.sin(time*2 + st[0])})`;
        for(let r=0; r<5; r++) ctx.fillRect(st[0]+st[2]*0.4, st[1]+40+r*36, 18, 4);
      });

      // Peat smoke & embers
      ctx.fillStyle = 'rgba(224, 179, 112, 0.55)';
      for(let e=0; e<16; e++){
        const ex = (e * 93 + Math.sin(time + e)*25) % W;
        const ey = FLOOR - ((time*40 + e*47) % 240);
        ctx.fillRect(ex, ey, 3, 3);
      }
      drawFloorBase(ctx, '#5c4938', '#2b2017', '#e0b370');
    },

    // 8. COYOACAN SUNSTONE TEMPLE (Octavio Paz / Ada Limón)
    coyoacan(ctx, stg, time, gState){
      drawSky(ctx, stg);
      // Giant Rotating Aztec Piedra del Sol (Sunstone) in Sky
      const goldPhase = gState && gState.solarPhase;
      ctx.save();
      ctx.translate(640, 270);
      ctx.rotate(time * 0.14);
      ctx.fillStyle = goldPhase ? 'rgba(255, 209, 102, 0.34)' : 'rgba(255, 159, 67, 0.18)';
      ctx.beginPath(); ctx.arc(0, 0, 210, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = goldPhase ? '#ffd166' : '#ff9f43';
      ctx.lineWidth = goldPhase ? 6 : 3;
      ctx.beginPath(); ctx.arc(0, 0, 195, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 130, 0, Math.PI*2); ctx.stroke();
      for(let k=0; k<16; k++){
        ctx.rotate(Math.PI/8);
        ctx.beginPath(); ctx.moveTo(130, 0); ctx.lineTo(195, -14); ctx.lineTo(222, 0); ctx.lineTo(195, 14); ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Stepped Terracotta Pyramid in Background
      ctx.fillStyle = '#6e2a17';
      for(let s=0; s<5; s++){
        const pw = 660 - s*90;
        ctx.fillRect(640 - pw/2, FLOOR - 45*(s+1), pw, 45);
      }
      ctx.fillStyle = '#471a0e';
      ctx.fillRect(595, FLOOR - 265, 90, 42);

      // Marigold petals floating
      ctx.fillStyle = '#ffb703';
      for(let p=0; p<18; p++){
        const px = (p*87 + time*35) % W;
        const py = (p*67 + time*50) % FLOOR;
        ctx.fillRect(px, py, 5, 5);
      }
      drawFloorBase(ctx, '#a67653', '#593b25', '#ff9f43');
    },

    // 9. VICTORIA HARBOUR HKIPN (Bei Dao / Xi Xi)
    victoria(ctx, stg, time){
      drawSky(ctx, stg);
      drawStars(ctx, time, 35, 0.65);
      // Lion Rock Mountain Silhouette
      ctx.fillStyle = '#0c1f3d';
      ctx.beginPath(); ctx.moveTo(0, 410); ctx.lineTo(260, 280); ctx.lineTo(480, 320); ctx.lineTo(680, 240); ctx.lineTo(860, 275); ctx.lineTo(1080, 210); ctx.lineTo(W, 290); ctx.lineTo(W, 430); ctx.lineTo(0, 430); ctx.closePath(); ctx.fill();

      // Hong Kong Neon Waterfront Skyline
      const bldgs = [[60,290,55],[130,240,64],[210,275,52],[360,210,70],[455,250,58],[740,220,66],[830,190,74],[930,260,60],[1020,235,68],[1120,270,76]];
      bldgs.forEach((b, idx)=>{
        ctx.fillStyle = '#122645'; ctx.fillRect(b[0], b[1], b[2], 420-b[1]);
        ctx.fillStyle = idx%2===0 ? '#70d6ff' : '#ffd166';
        for(let wy=b[1]+14; wy<400; wy+=16){
          for(let wx=b[0]+8; wx<b[0]+b[2]-10; wx+=12){
            if((wx+wy+idx)%3 !== 0) ctx.fillRect(wx, wy, 6, 8);
          }
        }
      });

      // Vertical Neon Poetry Signboards
      [[290, 175, '詩歌之夜', '#ff4d6d'], [600, 130, 'HKIPN', '#70d6ff']].forEach(ns=>{
        const bh = ns[2].length * 32 + 24;
        ctx.fillStyle = 'rgba(10,16,36,0.9)'; ctx.fillRect(ns[0], ns[1], 44, bh);
        ctx.strokeStyle = ns[3]; ctx.lineWidth = 3; ctx.strokeRect(ns[0], ns[1], 44, bh);
        ctx.fillStyle = ns[3]; ctx.font = 'bold 20px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        for(let c=0; c<ns[2].length; c++) ctx.fillText(ns[2][c], ns[0]+22, ns[1]+34+c*32);
      });

      // Victoria Harbour Water + Traditional Red Junk Boat
      const seaG = ctx.createLinearGradient(0, 420, 0, FLOOR);
      seaG.addColorStop(0, '#0a2342'); seaG.addColorStop(1, '#041226');
      ctx.fillStyle = seaG; ctx.fillRect(0, 420, W, FLOOR-420);

      const jx = 260 + Math.sin(time*0.4)*80, jy = 495 + Math.sin(time*2.2)*5;
      ctx.fillStyle = '#4a2b18';
      ctx.beginPath(); ctx.moveTo(jx-95, jy); ctx.lineTo(jx+105, jy); ctx.lineTo(jx+80, jy+32); ctx.lineTo(jx-75, jy+32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#c92a2a';
      ctx.beginPath(); ctx.moveTo(jx-55, jy-5); ctx.lineTo(jx-15, jy-110); ctx.lineTo(jx+25, jy-95); ctx.lineTo(jx-5, jy-5); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(jx+15, jy-5); ctx.lineTo(jx+55, jy-125); ctx.lineTo(jx+92, jy-100); ctx.lineTo(jx+65, jy-5); ctx.closePath(); ctx.fill();

      drawFloorBase(ctx, '#697282', '#353b47', '#70d6ff');
    },

    // 10. SEOUL GLASS DRAWER SNOW (Han Kang / Kim Hyesoon)
    seoul(ctx, stg, time){
      drawSky(ctx, stg);
      // Hanok tiled roof silhouettes
      ctx.fillStyle = '#1b2433';
      ctx.fillRect(60, 290, 320, FLOOR-290);
      ctx.fillRect(900, 290, 320, FLOOR-290);
      ctx.beginPath(); ctx.moveTo(20, 290); ctx.quadraticCurveTo(220, 240, 420, 290); ctx.lineTo(390, 320); ctx.lineTo(50, 320); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(860, 290); ctx.quadraticCurveTo(1060, 240, 1260, 290); ctx.lineTo(1230, 320); ctx.lineTo(890, 320); ctx.closePath(); ctx.fill();

      // Luminous Glass Drawers floating in courtyard
      [470, 640, 810].forEach((dx, idx)=>{
        const dy = 210 + Math.sin(time*1.6 + idx)*10;
        ctx.fillStyle = 'rgba(230, 255, 240, 0.14)';
        ctx.fillRect(dx-55, dy, 110, 52);
        ctx.strokeStyle = 'rgba(230, 255, 240, 0.55)'; ctx.lineWidth = 2;
        ctx.strokeRect(dx-55, dy, 110, 52);
        ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(dx, dy+26, 5, 0, Math.PI*2); ctx.fill();
      });

      // Snowfall & Crimson/White Camellia Petals
      for(let s=0; s<45; s++){
        const sx = (s*71 + time*24 + Math.sin(time+s)*15) % W;
        const sy = (s*53 + time*48) % FLOOR;
        ctx.fillStyle = s%7===0 ? '#ff6b8b' : '#ffffff';
        ctx.beginPath(); ctx.arc(sx, sy, s%7===0 ? 4 : 2.5, 0, Math.PI*2); ctx.fill();
      }
      drawFloorBase(ctx, '#88909c', '#4f5661', '#e6ffe9');
    },

    // 11. THE LIBRARY OF BABEL (Borges / Celan)
    babel(ctx, stg, time){
      drawSky(ctx, stg);
      // Perspective Hexagonal Gallery Walls
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.28)'; ctx.lineWidth = 3;
      for(let ring=1; ring<=5; ring++){
        const rw = ring * 180, rh = ring * 95;
        ctx.strokeRect(640 - rw/2, 310 - rh/2, rw, rh);
      }
      // Endless Bookshelf Columns
      [110, 250, 950, 1090].forEach(bx=>{
        ctx.fillStyle = '#2e221b'; ctx.fillRect(bx, 70, 90, FLOOR-70);
        for(let sy=90; sy<FLOOR-20; sy+=36){
          ctx.fillStyle = '#5c402d'; ctx.fillRect(bx+4, sy, 82, 6);
          for(let bk=bx+8; bk<bx+80; bk+=11){
            ctx.fillStyle = (bk%3===0) ? '#9e2a2b' : ((bk%2===0) ? '#3a6073' : '#d4a373');
            ctx.fillRect(bk, sy-22, 8, 22);
          }
        }
      });

      // Center Rotating Aleph Singularity
      ctx.save(); ctx.translate(640, 260);
      const ag = ctx.createRadialGradient(0, 0, 4, 0, 0, 95);
      ag.addColorStop(0, '#ffffff'); ag.addColorStop(0.25, '#ffd166'); ag.addColorStop(1, 'rgba(255,209,102,0)');
      ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 0, 95, 0, Math.PI*2); ctx.fill();
      ctx.rotate(time*0.6); ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2;
      ctx.strokeRect(-44, -44, 88, 88);
      ctx.rotate(Math.PI/4); ctx.strokeRect(-44, -44, 88, 88);
      ctx.restore();

      // Mirror Portals on left & right edges (Interactive Gimmick!)
      [95, W-95].forEach(mx=>{
        ctx.save();
        ctx.strokeStyle = '#9bf6ff'; ctx.lineWidth = 4;
        ctx.fillStyle = 'rgba(155, 246, 255, 0.16)';
        ctx.beginPath(); ctx.ellipse(mx, FLOOR-125, 22, 105, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        ctx.restore();
      });

      drawFloorBase(ctx, '#4f3f36', '#241c18', '#ffd166');
    },

    // 12. TWILIGHT BRIDGE & STARLIGHT (Vuong / Glück / Tanikawa)
    wasteland(ctx, stg, time){
      drawSky(ctx, stg);
      drawStars(ctx, time, 65, 0.9);
      // Great Crescent Moon & Nebula Band
      const ng = ctx.createLinearGradient(0, 80, W, 380);
      ng.addColorStop(0, 'rgba(112, 214, 255, 0)');
      ng.addColorStop(0.5, 'rgba(213, 184, 255, 0.22)');
      ng.addColorStop(1, 'rgba(255, 159, 67, 0)');
      ctx.fillStyle = ng; ctx.fillRect(0, 90, W, 240);

      ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(640, 195, 52, 0, Math.PI*2); ctx.fill();

      // Mirror River & Suspension Bridge Cables
      ctx.fillStyle = '#181a36'; ctx.fillRect(0, 440, W, FLOOR-440);
      ctx.strokeStyle = 'rgba(255, 220, 170, 0.35)'; ctx.lineWidth = 3;
      [260, 1020].forEach(tx=>{
        ctx.fillStyle = '#25243d'; ctx.fillRect(tx-16, 160, 32, FLOOR-160);
        ctx.beginPath(); ctx.moveTo(tx, 170); ctx.quadraticCurveTo(640, 390, tx===260?1020:260, 170); ctx.stroke();
      });

      // Glowing Monarch Butterflies & Starlight Particles
      for(let i=0; i<14; i++){
        const bx = ((i*110 + time*40) % W);
        const by = 220 + Math.sin(time*2.8 + i)*65 + (i%3)*55;
        ctx.fillStyle = i%2===0 ? '#ff9f1c' : '#c8d6f0';
        ctx.beginPath(); ctx.ellipse(bx, by, 5, 3, Math.sin(time*12+i)*0.5, 0, Math.PI*2); ctx.fill();
      }
      drawFloorBase(ctx, '#5c5773', '#2a2738', '#c8d6f0');
    }
  };

  function drawStage(ctx, stg, time, gState, benchLeft, benchRight){
    const fn = RENDERERS[stg.id] || RENDERERS.islanegra;
    fn(ctx, stg, time, gState);

    // Draw Benched 3v3 Teammates cheering on the sidelines
    if(benchLeft && benchLeft.length){
      benchLeft.forEach((c, idx)=>{
        drawSpectator(ctx, c, 95 + idx*62, FLOOR - 4, 1, time);
      });
    }
    if(benchRight && benchRight.length){
      benchRight.forEach((c, idx)=>{
        drawSpectator(ctx, c, W - 95 - idx*62, FLOOR - 4, -1, time);
      });
    }
  }

  function drawSpectator(ctx, c, x, y, facing, time){
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing * 0.62, 0.62);
    const bob = Math.abs(Math.sin(time*4 + x)) * 4;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(0, 4, 24, 6, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = c.pantsCol; ctx.fillRect(-13, -55, 11, 55); ctx.fillRect(2, -55, 11, 55);
    ctx.fillStyle = c.topCol;
    ctx.beginPath(); ctx.roundRect(-20, -112 - bob, 40, 60, 8); ctx.fill();
    ctx.fillStyle = c.accentCol; ctx.fillRect(-20, -80 - bob, 40, 6);
    ctx.fillStyle = c.skin; ctx.beginPath(); ctx.arc(0, -128 - bob, 14, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = c.hair; ctx.beginPath(); ctx.arc(0, -132 - bob, 15, Math.PI, Math.PI*2); ctx.fill();
    ctx.restore();
  }

  return { drawStage };
})();
