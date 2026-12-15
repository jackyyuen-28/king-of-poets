/* ============================================================================
   THE KING OF POETS — Expansion Pack: Road-to-700 Batch 07 (road700-b07)
   13 Poets: Zuo Si, Lu Zhaolin, He Zhu, Yu Qian, Zhu Ziqing, Jonathan Lee,
             Shen Haobo (Giant Butterfly Super!), Yamanoue no Okura,
             Thomas Gray, A. E. Housman, Francis Ponge, Theodore Roethke,
             Charles Simic
   + Bespoke Creator VFX for Jacky Yuen (阮文略 / 熒惑) & Shen Haobo (沈浩波)
   ============================================================================ */
'use strict';

(function(){
  // ── 1. Register Custom Modular VFX (KOP_VFX) ──
  if(window.KOP_VFX){
    // ★ SHEN HAOBO — SUPER: 超巨型蝴蝶 (Giant Butterfly, 〈蝴蝶〉)
    window.KOP_VFX.registerSuper('shen_haobo_giant_butterfly', {
      fire({ f, o, sm, dir, col, projectiles, spawnPopup, closeHit, superFX, clamp, W, FLOOR, sfx }){
        f.invuln = 0.75;
        f.buffDmg = Math.max(f.buffDmg, 1.28);
        f.buffTime = 5.5;
        f.buffColor = '#c084fc';
        spawnPopup(f.x, f.y - 225, '超巨型蝴蝶 · GIANT BUTTERFLY', '撕去斑斕羽翼 · 破繭震撼全場！', '#f0abfc', true);
        // 10 iridescent scale-wing projectiles fanning across the entire arena
        for(let k = 0; k < 10; k++){
          const ang = -0.85 + (k / 9) * 1.7;
          const spd = 460 + (k % 3) * 85;
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 56, y: FLOOR - 155 + (k - 4.5) * 26,
            vx: Math.cos(ang) * spd * dir, vy: Math.sin(ang) * 240,
            dmg: 4, r: 22, color: k % 3 === 0 ? '#38bdf8' : (k % 3 === 1 ? '#e879f9' : '#fbbf24'),
            glyph: k % 2 === 0 ? '蝶' : '翼', owner: f, life: 2.3, waveMove: true, moveObj: sm
          });
        }
        // Twin giant iridescent wing-beat shockwaves
        ['蝴蝶', '斑斕羽翼'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (48 + idx * 78), y: FLOOR - 115 - idx * 62,
            vx: (620 + idx * 95) * dir, vy: 0,
            dmg: 10, r: 38, grow: true,
            color: idx ? '#38bdf8' : '#e879f9', owner: f, life: 2.3, moveObj: sm
          });
        });
        closeHit(17, -450);
        if(sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }){
        // Colossal full-screen iridescent butterfly unfurling and flapping across 1280x720!
        const t = superFX.t || 0;
        const cx = W * 0.5;
        const cy = FLOOR * 0.45 - (1 - p) * 24;
        const flap = 0.62 + 0.38 * Math.abs(Math.cos(t * 7.5));
        const scale = (0.78 + (1 - p) * 0.48);

        ctx.save();
        // Twilight violet-indigo cosmic veil
        const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, W * 0.62);
        bg.addColorStop(0, `rgba(192, 132, 252, ${0.42 * p})`);
        bg.addColorStop(0.45, `rgba(56, 189, 248, ${0.22 * p})`);
        bg.addColorStop(1, `rgba(15, 10, 34, ${0.38 * p})`);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, FLOOR);

        ctx.translate(cx, cy);
        ctx.scale(scale, scale);

        // Draw symmetric colossal wings (left & right)
        [-1, 1].forEach(side => {
          ctx.save();
          ctx.scale(side * flap, 1);

          // Upper forewing (huge sweeping swallowtail silhouette)
          const ug = ctx.createLinearGradient(0, -240, 480, 30);
          ug.addColorStop(0, `rgba(251, 191, 36, ${0.86 * p})`);
          ug.addColorStop(0.32, `rgba(232, 121, 249, ${0.82 * p})`);
          ug.addColorStop(0.68, `rgba(56, 189, 248, ${0.80 * p})`);
          ug.addColorStop(1, `rgba(88, 28, 135, ${0.78 * p})`);
          ctx.fillStyle = ug;
          ctx.strokeStyle = `rgba(255, 244, 214, ${0.92 * p})`;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(8, -18);
          ctx.bezierCurveTo(130, -260, 430, -295, 510, -145);
          ctx.bezierCurveTo(525, -45, 360, 28, 170, 22);
          ctx.quadraticCurveTo(60, 18, 8, 8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Lower hindwing with long elegant swallowtail streamer
          const lg = ctx.createLinearGradient(0, 0, 380, 230);
          lg.addColorStop(0, `rgba(244, 114, 182, ${0.82 * p})`);
          lg.addColorStop(0.5, `rgba(129, 140, 248, ${0.78 * p})`);
          lg.addColorStop(1, `rgba(45, 212, 191, ${0.75 * p})`);
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.moveTo(8, 10);
          ctx.bezierCurveTo(180, 24, 385, 70, 355, 195);
          ctx.bezierCurveTo(320, 265, 225, 275, 195, 210);
          ctx.quadraticCurveTo(150, 295, 120, 260);
          ctx.bezierCurveTo(95, 200, 40, 125, 8, 38);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Luminous stained-glass wing veins & eyespots
          ctx.strokeStyle = `rgba(255, 250, 235, ${0.58 * p})`;
          ctx.lineWidth = 2;
          [[18, -12, 465, -140], [18, -6, 395, -55], [18, 4, 305, 8], [18, 20, 310, 165], [18, 28, 195, 195]].forEach(([x1, y1, x2, y2]) => {
            ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.45 - 24, x2, y2); ctx.stroke();
          });
          // Iridescent wing eyespots
          [[315, -135, 34], [225, 130, 26]].forEach(([ex, ey, er]) => {
            ctx.fillStyle = `rgba(255, 248, 220, ${0.78 * p})`;
            ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = `rgba(99, 102, 241, ${0.85 * p})`;
            ctx.beginPath(); ctx.arc(ex, ey, er * 0.58, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * p})`;
            ctx.beginPath(); ctx.arc(ex - er * 0.2, ey - er * 0.2, er * 0.2, 0, Math.PI * 2); ctx.fill();
          });
          ctx.restore();
        });

        // Glowing butterfly thorax & delicate antennae
        ctx.fillStyle = `rgba(30, 18, 52, ${0.95 * p})`;
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.9 * p})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(0, 10, 14, 78, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        [-1, 1].forEach(s => {
          ctx.beginPath();
          ctx.moveTo(s * 5, -62);
          ctx.quadraticCurveTo(s * 42, -135, s * 96, -155);
          ctx.stroke();
          ctx.fillStyle = `rgba(253, 224, 71, ${0.95 * p})`;
          ctx.beginPath(); ctx.arc(s * 96, -155, 5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();

        // Swirling shimmering scale-dust particles across the arena
        ctx.save();
        for(let i = 0; i < 54; i++){
          const ang = i * 0.42 + t * 2.2;
          const dist = 90 + ((i * 37 + t * 290) % 560);
          const px = cx + Math.cos(ang) * dist;
          const py = cy + Math.sin(ang) * dist * 0.52;
          ctx.fillStyle = i % 3 === 0 ? `rgba(253, 224, 71, ${0.88 * p})` : (i % 3 === 1 ? `rgba(232, 121, 249, ${0.85 * p})` : `rgba(56, 189, 248, ${0.85 * p})`);
          ctx.beginPath(); ctx.ellipse(px, py, 5, 2.5, ang, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    });

    // ★ YU QIAN — SUPER: 石灰清白火煉陣 (〈石灰吟〉)
    window.KOP_VFX.registerSuper('yu_qian_limestone_forge', {
      fire({ f, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }){
        f.invuln = 0.7; f.buffDmg = Math.max(f.buffDmg, 1.25); f.buffTime = 5.0; f.buffColor = '#f8fafc';
        spawnPopup(f.x, f.y - 220, '石灰吟 · 烈火焚燒若等閒', '要留清白在人間！', '#f8fafc', true);
        for(let k = 0; k < 7; k++){
          projectiles.push({
            vfxKey: 'sunstone', shape: 'prism',
            x: f.x + dir * (40 + k * 24), y: FLOOR - 80 - k * 24,
            vx: (540 + k * 45) * dir, vy: (k % 2 ? -45 : 35),
            dmg: 5, r: 20, color: k % 2 ? '#f8fafc' : '#fb923c', glyph: '白', owner: f, life: 2.0, spin: 16, moveObj: sm
          });
        }
        projectiles.push({ vfxKey: 'saxwave', shape: 'textwave', text: '清白在人間', x: f.x + dir * 60, y: FLOOR - 125, vx: 660 * dir, vy: 0, dmg: 12, r: 36, grow: true, color: '#f8fafc', owner: f, life: 2.2, moveObj: sm });
        closeHit(16, -420);
        if(sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }){
        ctx.save();
        const g = ctx.createLinearGradient(0, FLOOR, 0, 80);
        g.addColorStop(0, `rgba(251, 146, 60, ${0.42 * p})`);
        g.addColorStop(0.5, `rgba(248, 250, 252, ${0.32 * p})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, FLOOR);
        for(let r = 0; r < 4; r++){
          ctx.strokeStyle = r % 2 ? `rgba(255,255,255,${0.8 * p})` : `rgba(251,146,60,${0.7 * p})`;
          ctx.lineWidth = 4 * p;
          ctx.beginPath(); ctx.arc(W / 2, FLOOR - 150, ((1 - p) * 520 + r * 110) % 620, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }
    });

    // ★ JONATHAN LEE — SUPER: 越過山丘・木吉他共鳴 (〈山丘〉)
    window.KOP_VFX.registerSuper('jonathan_lee_hill_acoustic', {
      fire({ f, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }){
        spawnPopup(f.x, f.y - 220, '山丘 · ACROSS THE HILL', '越過山丘，才發現無人等候', '#fbbf24', true);
        ['山丘', '凡人歌', '領悟'].forEach((t, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: t,
            x: f.x + dir * (48 + idx * 65), y: FLOOR - 95 - idx * 48,
            vx: (580 + idx * 85) * dir, vy: 0, dmg: 9, r: 34, grow: true,
            color: idx === 1 ? '#f59e0b' : '#fde68a', owner: f, life: 2.2, moveObj: sm
          });
        });
        closeHit(15, -410);
        if(sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }){
        ctx.save();
        for(let s = 0; s < 6; s++){
          const sy = 150 + s * 52;
          ctx.strokeStyle = `rgba(253, 224, 71, ${0.72 * p})`;
          ctx.lineWidth = 3 * p;
          ctx.beginPath();
          ctx.moveTo(40, sy);
          ctx.quadraticCurveTo(W / 2, sy + Math.sin(superFX.t * 24 + s) * 42 * p, W - 40, sy);
          ctx.stroke();
        }
        ctx.restore();
      }
    });

    // ★ CREATOR JACKY YUEN (阮文略 / 熒惑) — SPECIAL 1: 突觸桑柔電弧 (〈桑柔〉)
    window.KOP_VFX.registerSpecial('jacky_synapse_mulberry', ({ base, f, o, m, projectiles, spawnPopup, clamp, W, FLOOR, sfx }) => {
      return Object.assign(base, {
        startup: 0.11, recovery: 0.19,
        onFire(f, o){
          spawnPopup(f.x, f.y - 205, '〈蜂巢〉', '六角形的燹火波及所有房屋與花園', '#34d399', false);
          // 3-lane glowing synaptic lightning orbs + mulberry leaf-glyphs
          [-1, 0, 1].forEach((lane, idx) => {
            projectiles.push({
              shape: 'prism',
              x: f.x + f.facing * (44 + idx * 18), y: f.y - 112 + lane * 36,
              vx: (670 + idx * 55) * f.facing, vy: lane * 30,
              dmg: Math.ceil(m.dmg * 0.45), r: 20,
              color: idx === 1 ? '#fde047' : '#10b981',
              glyph: ['蜂', '火', '巢'][idx], owner: f, life: 1.8, spin: 18, moveObj: m
            });
          });
          // Cross-synapse rear flank arc near opponent
          if(o){
            const bx = clamp(o.x + (o.x < W / 2 ? 200 : -200), 90, W - 90);
            const bdir = o.x > bx ? 1 : -1;
            projectiles.push({
              shape: 'prism', x: bx, y: f.y - 155, vx: bdir * 580, vy: 70,
              dmg: Math.ceil(m.dmg * 0.5), r: 21, color: '#38bdf8', glyph: '火', owner: f, life: 1.5, spin: 20, moveObj: m
            });
          }
          if(sfx && sfx.orb) sfx.orb();
        }
      });
    });

    // ★ CREATOR JACKY YUEN (阮文略 / 熒惑) — SPECIAL 2: 次生演替・夜航星軌 (〈夜航〉)
    window.KOP_VFX.registerSpecial('jacky_secondary_succession', ({ base, f, o, m, projectiles, spawnPopup, clamp, W, FLOOR, sfx }) => {
      return Object.assign(base, {
        startup: 0.12, recovery: 0.20,
        onFire(f, o){
          spawnPopup(f.x, f.y - 205, '〈夜路〉', '惟旺角深夜如晝，我背着賣剩的詩集走向遠方', '#f59e0b', false);
          // Rising anti-air emerald-gold ecological swarm + Mars ember blade
          for(let k = 0; k < 6; k++){
            projectiles.push({
              shape: 'swarm',
              x: f.x + f.facing * (34 + k * 22), y: f.y - 60 - k * 32,
              vx: (540 + k * 55) * f.facing, vy: -110 + k * 28,
              dmg: Math.ceil(m.dmg * 0.32), r: 19,
              color: k % 2 ? '#fb7185' : '#34d399',
              glyph: k % 2 ? '河' : '夜', owner: f, life: 2.0, waveMove: true, moveObj: m
            });
          }
          projectiles.push({
            shape: 'textwave', text: '定位千年以後的銀河',
            x: f.x + f.facing * 56, y: f.y - 128, vx: 690 * f.facing, vy: 0,
            dmg: Math.ceil(m.dmg * 0.55), r: 30, grow: true, color: '#fde047', owner: f, life: 1.8, moveObj: m
          });
          if(sfx && sfx.shoot) sfx.shoot();
        }
      });
    });

    // ★ CREATOR JACKY YUEN (阮文略 / 熒惑) — ULTRA-LAVISH DEVELOPER SUPER: 熒惑守心・滿月骨將鳴
    window.KOP_VFX.registerSuper('jacky_yinghuo_eclipse', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, superFX, clamp, W, FLOOR, sfx }){
        f.hp = Math.min(f.maxHp, f.hp + 16);
        f.invuln = 1.0;
        f.buffDmg = Math.max(f.buffDmg, 1.36);
        f.buffTime = 7.0;
        f.buffColor = '#34d399';
        spawnPopup(f.x, f.y - 235, '〈骨將鳴〉', '但我們的骨灰有魔力／你可以在月圓之夜點燃它們', '#fde047', true);

        // 12-way Mars-Eclipse + Synaptic radial star-burst
        const glyphs = ['骨', '灰', '月', '蜂', '火', '夜', '河', '露', '路', '鐘', '杖', '詩'];
        for(let k = 0; k < 12; k++){
          const ang = (k / 12) * Math.PI * 2;
          projectiles.push({
            vfxKey: 'sunstone', shape: 'prism',
            x: f.x + Math.cos(ang) * 76, y: FLOOR - 155 + Math.sin(ang) * 62,
            vx: (480 + (k % 3) * 85) * dir + Math.cos(ang) * 165,
            vy: Math.sin(ang) * 195 - 24,
            dmg: 4, r: 21,
            color: k % 3 === 0 ? '#fb7185' : (k % 3 === 1 ? '#fde047' : '#34d399'),
            glyph: glyphs[k], owner: f, life: 2.35, spin: 20, moveObj: sm
          });
        }
        // 3 cascading luminous verse shockwaves
        ['但我們的骨灰有魔力', '定位千年以後的銀河', '時間終將殘酷而我們是露水'].forEach((t, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: t,
            x: f.x + dir * (44 + idx * 72), y: FLOOR - 95 - idx * 54,
            vx: (620 + idx * 95) * dir, vy: 0,
            dmg: 8, r: 38, grow: true,
            color: idx === 0 ? '#fb7185' : (idx === 1 ? '#34d399' : '#fde047'),
            owner: f, life: 2.4, moveObj: sm
          });
        });
        // Descending Mars-eclipse meteors aimed around opponent
        const tx = o ? o.x : W * 0.65;
        [-120, 0, 120].forEach((dx, idx) => {
          projectiles.push({
            vfxKey: 'aleph', shape: 'prism',
            x: clamp(tx + dx, 80, W - 80), y: 40 - idx * 35,
            vx: dx * -0.4, vy: 560 + idx * 45,
            dmg: 6, r: 24, color: idx === 1 ? '#fde047' : '#fb7185', glyph: '星', owner: f, life: 1.9, spin: 22, moveObj: sm
          });
        });
        closeHit(18, -460);
        if(sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }){
        const t = superFX.t || 0;
        const cx = W * 0.5, cy = 190;
        ctx.save();

        // 1. Deep cosmic twilight-to-emerald eclipse sky
        const sky = ctx.createRadialGradient(cx, cy, 24, cx, cy, W * 0.72);
        sky.addColorStop(0, `rgba(255, 248, 210, ${0.88 * p})`);
        sky.addColorStop(0.22, `rgba(251, 113, 133, ${0.46 * p})`);
        sky.addColorStop(0.52, `rgba(16, 185, 129, ${0.30 * p})`);
        sky.addColorStop(1, `rgba(6, 12, 28, ${0.58 * p})`);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, FLOOR);

        // 2. Luminous Full Moon Eclipse Disc + Crimson Mars (熒惑) Halo
        const moonR = 78 + (1 - p) * 20;
        ctx.fillStyle = `rgba(255, 252, 232, ${0.95 * p})`;
        ctx.beginPath(); ctx.arc(cx, cy, moonR, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = `rgba(251, 113, 133, ${0.9 * p})`;
        ctx.lineWidth = 6 * p;
        ctx.beginPath(); ctx.arc(cx, cy, moonR + 14 + Math.sin(t * 14) * 4, 0, Math.PI * 2); ctx.stroke();

        // 3. Triple 3D-tilted Rotating Yinghuo Astronomical Rings
        for(let r = 0; r < 3; r++){
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (r % 2 ? -1.4 : 1.7) + r * 0.9);
          ctx.strokeStyle = r === 0 ? `rgba(253, 224, 71, ${0.86 * p})` : (r === 1 ? `rgba(52, 211, 153, ${0.82 * p})` : `rgba(251, 113, 133, ${0.84 * p})`);
          ctx.lineWidth = (4.2 - r * 0.6) * p;
          ctx.setLineDash(r === 1 ? [14, 8] : []);
          ctx.beginPath(); ctx.ellipse(0, 0, 260 + r * 68, 72 + r * 26, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
          // Orbiting crimson-gold Mars satellites
          const satA = t * (3.2 + r) + r * 2;
          const sx = Math.cos(satA) * (260 + r * 68), sy = Math.sin(satA) * (72 + r * 26);
          ctx.fillStyle = `rgba(255, 240, 175, ${0.95 * p})`;
          ctx.beginPath(); ctx.arc(sx, sy, 8, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // 4. Full-screen Synaptic Gap Neural Lightning Web
        ctx.strokeStyle = `rgba(52, 211, 153, ${0.55 * p})`;
        ctx.lineWidth = 2 * p;
        for(let n = 0; n < 10; n++){
          const nx1 = (n * 143 + t * 80) % W;
          const ny1 = 120 + ((n * 97) % (FLOOR - 180));
          const nx2 = ((n + 3) * 187 - t * 65 + W * 4) % W;
          const ny2 = 120 + (((n + 2) * 113) % (FLOOR - 180));
          ctx.beginPath(); ctx.moveTo(nx1, ny1); ctx.lineTo((nx1 + nx2) / 2, (ny1 + ny2) / 2 - 22); ctx.lineTo(nx2, ny2); ctx.stroke();
          ctx.fillStyle = `rgba(253, 224, 71, ${0.9 * p})`;
          ctx.beginPath(); ctx.arc(nx1, ny1, 4.5, 0, Math.PI * 2); ctx.fill();
        }

        // 5. Expanding Golden-Emerald Resonant Rings ("骨將鳴") + Rising Ash-Fireflies
        for(let r = 0; r < 5; r++){
          const rr = ((1 - p) * 640 + r * 110) % 680;
          ctx.strokeStyle = r % 2 ? `rgba(253, 224, 71, ${0.72 * p})` : `rgba(52, 211, 153, ${0.72 * p})`;
          ctx.lineWidth = (5.5 - r * 0.7) * p;
          ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
        }
        for(let e = 0; e < 48; e++){
          const ex = ((e * 127.5 + t * 135 * (e % 2 ? 1 : -0.8)) % W + W) % W;
          const ey = FLOOR - (((e * 79 + t * (190 + (e % 5) * 42)) % (FLOOR - 30)));
          ctx.fillStyle = e % 3 === 0 ? `rgba(251, 113, 133, ${0.92 * p})` : (e % 3 === 1 ? `rgba(253, 224, 71, ${0.92 * p})` : `rgba(52, 211, 153, ${0.9 * p})`);
          ctx.beginPath(); ctx.arc(ex, ey, 2.5 + (e % 4) * 1.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    });
  }

  // ── 2. Register Batch 7 (13 Poets & 13 Stages) ──
  if (window.KOP_PACKS && typeof window.KOP_PACKS.registerPack === 'function') {
    window.KOP_PACKS.registerPack({
      id: 'road700-b07',
      title: 'Road to 700 — Batch 07 (673 Poets)',
    poets: [
      {
        id: 'zuo_si',
        name: 'ZUO SI', fullName: 'ZUO SI 左思', nameZh: '左思',
        country: 'CHINA (WESTERN JIN)', flag: '🇨🇳', years: 'c. 250–305',
        region: 'eastasia', era: 'classic', movement: 'chinese_classical',
        hasPortrait: true, hasSprite: true,
        archetype: 'TAICHONG SCHOLAR · 太沖詠史', style: 'LOFTY RIGOUR, LUOYANG PAPER',
        topCol: '#334155', accentCol: '#f59e0b', pantsCol: '#1e293b', skin: '#e0b48c', hair: '#141414',
        outfit: 'hanfu', stats: [4, 4, 4, 4],
        words: ['洛陽紙貴！', '振衣千仞岡！'],
        bio: 'Zuo Si (c. 250–305), courtesy name Taichong, was the foremost Western Jin poet. He spent ten years composing the Three Capitals Rhapsody, triggering the idiom "paper grows dear in Luoyang" as everyone copied it. His "Poems on History" fuse bold indignation against aristocratic privilege with towering moral ambition.',
        bioZh: '左思（約250－305），字太沖，西晉最傑出詩人。歷時十年撰成《三都賦》，豪貴競相傳抄致「洛陽紙貴」。其〈詠史〉八首借古諷今，抨擊門閥世族制度，筆力雄健，開後世詠史詩風骨之先河。',
        knowledge: 'His Three Capitals Rhapsody (三都賦) inspired the immortal idiom "Luoyang paper becomes expensive" (洛陽紙貴).',
        knowledgeZh: '《三都賦》引發「洛陽紙貴」佳話；〈詠史〉「振衣千仞岡，濯足萬里流」氣格千古獨步。',
        quote: {
          quoteZh: '振衣千仞岡，濯足萬里流。',
          quoteEn: 'I shake my robe atop a thousand-fathom ridge, and wash my feet in a ten-thousand-mile stream.',
          source: '〈詠史〉其五', langNote: '西晉五言古詩'
        },
        geo: { lat: 34.62, lon: 112.45, placeZh: '洛陽（西晉）' },
        faction: { id: 'chinese_classical', label: '古典華夏詩詞 · 魏晉風骨' },
        moves: {
          light: { name: 'Scroll Jab', nameZh: '三都卷擊', src: '《三都賦》', poem: 'Ten years of brushwork shake the capital.', poemZh: '十年構思成三都，洛陽紙價一時高。', dmg: 6, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
          heavy: { name: 'Pine in the Valley', nameZh: '鬱鬱澗底松', src: '〈詠史〉其二', poem: 'A towering pine lies hidden in the gorge.', poemZh: '鬱鬱澗底松，離離山上苗。', dmg: 13, range: 126, startup: 0.15, active: 0.11, recovery: 0.23, kb: 210 },
          special: { name: 'Luoyang Paper Storm', nameZh: '洛陽紙貴', src: '《三都賦》', poem: 'Countless copied sheets sweep across Luoyang.', poemZh: '豪貴之家，競相傳寫，洛陽為之紙貴。', spType: 'fast_proj', dmg: 12, color: '#f59e0b', glyph: '紙' },
          special2: { name: 'Thousand-Fathom Ridge', nameZh: '千仞振衣', src: '〈詠史〉其五', poem: 'Shake off the dust atop a thousand-fathom peak!', poemZh: '振衣千仞岡，濯足萬里流。', spType: 'antiair_pillar', dmg: 13, color: '#64748b', glyph: '岡' },
          super: { name: 'Three Capitals Grand Rhapsody', nameZh: '詠史千仞・萬里長流', src: '〈詠史〉其五', poem: 'I shake my robe atop a thousand-fathom ridge, and wash my feet in a ten-thousand-mile stream.', poemZh: '振衣千仞岡，濯足萬里流。', superType: 'global_echo', dmg: 22, color: '#f59e0b' }
        },
        stage: {
          id: 'zuo_si_luoyang_paper_market', name: 'LUOYANG PAPER MARKET', nameZh: '洛陽紙貴・西晉書市',
          hasArt: true,
          poet: 'ZUO SI 左思', sky: ['#1e293b', '#92400e', '#fcd34d'], accent: '#f59e0b', floorCol: '#57534e',
          gimmickId: 'echo', gimmick: 'LUOYANG PAPER MARKET · 洛陽紙貴',
          lore: 'The bustling Western Jin book courtyard of Luoyang where paper soared in price as scholars copied the Three Capitals Rhapsody.',
          loreZh: '西晉洛陽古書市，文士爭抄《三都賦》，宣紙堆積如山、燈火輝映。'
        }
      },
      {
        id: 'lu_zhaolin',
        name: 'LU ZHAOLIN', fullName: 'LU ZHAOLIN 盧照鄰', nameZh: '盧照鄰',
        country: 'CHINA (EARLY TANG)', flag: '🇨🇳', years: 'c. 634–689',
        region: 'eastasia', era: 'classic', movement: 'chinese_classical',
        hasPortrait: true, hasSprite: true,
        archetype: 'EARLY TANG FOUR · 初唐四傑', style: 'CHANGAN BALLAD, FLOWING GRACE',
        topCol: '#047857', accentCol: '#fde047', pantsCol: '#064e3b', skin: '#e2b890', hair: '#141414',
        outfit: 'hanfu', stats: [4, 4, 4, 4],
        words: ['得成比目何辭死！', '長安大道連狹斜！'],
        bio: 'Lu Zhaolin (c. 634–689), one of the Four Paragons of the Early Tang, mastered seven-character ballads (gexing). His magnum opus "Chang\'an Antiquity" paints the dazzling splendour and poignant transience of the imperial capital.',
        bioZh: '盧照鄰（約634－689），字昇之，初唐四傑之一，尤工七言歌行。代表作〈長安古意〉以穠麗流動的長篇結構描繪盛世長安的繁華與滄桑，「得成比目何辭死，願作鴛鴦不羨仙」傳誦千古。',
        knowledge: 'One of the Four Paragons of the Early Tang alongside Wang Bo, Yang Jiong, and Luo Binwang.',
        knowledgeZh: '與王勃、楊炯、駱賓王並稱「初唐四傑」，〈長安古意〉奠定唐代七言長篇歌行氣局。',
        quote: {
          quoteZh: '得成比目何辭死，願作鴛鴦不羨仙。',
          quoteEn: 'Could we become paired fish, why fear death? As mandarin ducks together, we envy not the immortals.',
          source: '〈長安古意〉', langNote: '初唐七言歌行'
        },
        geo: { lat: 34.26, lon: 108.94, placeZh: '長安（初唐）' },
        faction: { id: 'chinese_classical', label: '古典華夏詩詞 · 初唐四傑' },
        moves: {
          light: { name: 'Emerald Sleeve Strike', nameZh: '長安拂袖', src: '〈長安古意〉', poem: 'Broad avenues of Chang\'an wind past gilded lanes.', poemZh: '長安大道連狹斜，青牛白馬七香車。', dmg: 6, range: 100, startup: 0.06, active: 0.08, recovery: 0.12, kb: 72 },
          heavy: { name: 'Golden Carriage Thrust', nameZh: '青牛白馬', src: '〈長安古意〉', poem: 'Jade wheels and dragon steeds thunder down the street.', poemZh: '玉輦縱橫過主第，金鞭絡繹向侯家。', dmg: 13, range: 124, startup: 0.15, active: 0.11, recovery: 0.23, kb: 206 },
          special: { name: 'Lantern Stream', nameZh: '繁星燈影', src: '〈十五夜觀燈〉', poem: 'Lanterns bloom like stars across the Tang capital.', poemZh: '錦里開芳宴，蘭缸豔早年。', spType: 'fast_proj', dmg: 12, color: '#10b981', glyph: '燈' },
          special2: { name: 'Swallow in the Clouds', nameZh: '比翼騰雲', src: '〈長安古意〉', poem: 'Paired wings ascend above the misty eaves.', poemZh: '節物風光不相待，桑田碧海須臾改。', spType: 'antiair_pillar', dmg: 13, color: '#fde047', glyph: '翼' },
          super: { name: 'Elegy of Chang\'an Antiquity', nameZh: '長安古意・鴛鴦不羨仙', src: '〈長安古意〉', poem: 'Could we become paired fish, why fear death? As mandarin ducks together, we envy not the immortals.', poemZh: '得成比目何辭死，願作鴛鴦不羨仙。', superType: 'global_echo', dmg: 22, color: '#10b981' }
        },
        stage: {
          id: 'lu_zhaolin_changan_vermilion', name: 'CHANGAN VERMILION AVENUE', nameZh: '長安古意・朱雀大街',
          hasArt: true,
          poet: 'LU ZHAOLIN 盧照鄰', sky: ['#1e1b4b', '#9a3412', '#fbbf24'], accent: '#10b981', floorCol: '#44403c',
          gimmickId: 'spotlight', gimmick: 'CHANGAN VERMILION AVENUE · 長安古意',
          lore: 'The grand lantern-lit Vermilion Avenue of Early Tang Chang\'an, shimmering with silk banners and evening rain.',
          loreZh: '初唐長安朱雀大街，暮色中宮門巍峨、華燈倒映雨濕青石。'
        }
      },
      {
        id: 'he_zhu',
        name: 'HE ZHU', fullName: 'HE ZHU 賀鑄', nameZh: '賀鑄',
        country: 'CHINA (NORTHERN SONG)', flag: '🇨🇳', years: '1052–1125',
        region: 'eastasia', era: 'classic', movement: 'chinese_classical',
        hasPortrait: true, hasSprite: true,
        archetype: 'PLUM-RAIN SWORDSMAN · 賀梅子', style: 'HEROIC BLADE & MISTY CI',
        topCol: '#991b1b', accentCol: '#f59e0b', pantsCol: '#451a03', skin: '#dca880', hair: '#141414',
        outfit: 'armor_scholar', stats: [4, 4, 4, 4],
        words: ['一川煙草，滿城風絮！', '梅子黃時雨！'],
        bio: 'He Zhu (1052–1125), nicknamed "He Plum-Rain" (賀梅子), was a towering Northern Song poet who blended chivalric martial dash with exquisite lyric melancholy. His ci "Green Jade Table" closes with one of the most celebrated metaphors for sorrow in Chinese literature.',
        bioZh: '賀鑄（1052－1125），字方回，北宋傑出詞人，身高七尺、俠氣逼人而又詞筆深婉。憑〈青玉案〉「一川煙草，滿城風絮，梅子黃時雨」三喻閑愁，被譽為「賀梅子」，兼擅豪放與婉約兩脈。',
        knowledge: 'Earned the affectionate nickname "He Meizi" (賀梅子) for his unforgettable line on plum-season rain.',
        knowledgeZh: '因〈青玉案〉「試問閑愁都幾許？一川煙草，滿城風絮，梅子黃時雨」得號「賀梅子」。',
        quote: {
          quoteZh: '試問閑愁都幾許？一川煙草，滿城風絮，梅子黃時雨。',
          quoteEn: 'Ask how much idle sorrow weighs? A plain of misty grass, a city of drifting willow-floss, and rain when plums turn yellow.',
          source: '〈青玉案・凌波不過橫塘路〉', langNote: '北宋詞'
        },
        geo: { lat: 31.30, lon: 120.58, placeZh: '姑蘇橫塘（北宋）' },
        faction: { id: 'chinese_classical', label: '古典華夏詩詞 · 宋詞名家' },
        moves: {
          light: { name: 'Hengtang Blade', nameZh: '橫塘輕劍', src: '〈青玉案〉', poem: 'Light footsteps glide past Hengtang Road.', poemZh: '凌波不過橫塘路，但目送、芳塵去。', dmg: 6, range: 106, startup: 0.06, active: 0.08, recovery: 0.12, kb: 76 },
          heavy: { name: 'Chivalric Slash', nameZh: '六州歌頭斬', src: '〈六州歌頭〉', poem: 'A young swordsman vows to defend the frontier.', poemZh: '少年俠氣，交結五都雄。', dmg: 14, range: 128, startup: 0.15, active: 0.11, recovery: 0.23, kb: 220 },
          special: { name: 'Drifting Willow-Floss', nameZh: '滿城風絮', src: '〈青玉案〉', poem: 'Willow catkins whirl across the misty city.', poemZh: '一川煙草，滿城風絮。', spType: 'fast_proj', dmg: 12, color: '#ef4444', glyph: '絮' },
          special2: { name: 'Plum-Rain Pillar', nameZh: '梅子黃時雨', src: '〈青玉案〉', poem: 'Yellow-plum rain rises in shimmering curtains.', poemZh: '梅子黃時雨，愁湧姑蘇城。', spType: 'antiair_pillar', dmg: 13, color: '#f59e0b', glyph: '梅' },
          super: { name: 'Three Sorrows of Suzhou', nameZh: '青玉案・梅子黃時雨', src: '〈青玉案〉', poem: 'Ask how much idle sorrow weighs? A plain of misty grass, a city of drifting willow-floss, and rain when plums turn yellow.', poemZh: '試問閑愁都幾許？一川煙草，滿城風絮，梅子黃時雨。', superType: 'global_echo', dmg: 22, color: '#ef4444' }
        },
        stage: {
          id: 'he_zhu_suzhou_plum_rain', name: 'SUZHOU HENGTANG PLUM RAIN', nameZh: '姑蘇橫塘・梅子黃時雨',
          hasArt: true,
          poet: 'HE ZHU 賀鑄', sky: ['#334155', '#64748b', '#cbd5e1'], accent: '#ef4444', floorCol: '#475569',
          gimmickId: 'tide', gimmick: 'SUZHOU PLUM RAIN · 梅子黃時雨',
          lore: 'Misty summer plum rain falling over Suzhou\'s stone bridges, weeping willows, and Hengtang canal.',
          loreZh: '姑蘇橫塘石橋與垂柳運河，煙草迷濛、風絮飄飛、梅雨淅瀝。'
        }
      },
      {
        id: 'yu_qian',
        name: 'YU QIAN', fullName: 'YU QIAN 于謙', nameZh: '于謙',
        country: 'CHINA (MING)', flag: '🇨🇳', years: '1398–1457',
        region: 'eastasia', era: 'classic', movement: 'chinese_classical',
        hasPortrait: true, hasSprite: true,
        archetype: 'IRON MINISTER · 鐵骨丹心', style: 'LIMESTONE RESOLVE, UNYIELDING',
        topCol: '#b91c1c', accentCol: '#f8fafc', pantsCol: '#1f2937', skin: '#e0b48c', hair: '#141414',
        outfit: 'official', stats: [4, 4, 4, 4],
        words: ['粉骨碎身渾不怕！', '要留清白在人間！'],
        bio: 'Yu Qian (1398–1457), Ming Dynasty Minister of War who saved Beijing during the 1449 Tumu Crisis, was also a poet of blazing moral integrity. His youthful quatrain "Song of Limestone" became the quintessential declaration of incorruptible loyalty in Chinese culture.',
        bioZh: '于謙（1398－1457），字廷益，明代民族英雄與傑出詩人。土木之變時力挽狂瀾、保衛北京。其少時名作〈石灰吟〉以石灰歷經千錘萬鑿、烈火焚燒自喻，「要留清白在人間」成千古浩然正氣絕唱。',
        knowledge: 'Wrote "Song of Limestone" (石灰吟) as a teenager and lived out its vow defending Beijing in 1449.',
        knowledgeZh: '少年即賦〈石灰吟〉明志，後於京師保衛戰死守德勝門，一生踐行「清白在人間」。',
        quote: {
          quoteZh: '粉骨碎身渾不怕，要留清白在人間。',
          quoteEn: 'I fear not being ground to dust and shattered bones — I only wish to leave pure integrity in the human world.',
          source: '〈石灰吟〉', langNote: '明代七言絕句'
        },
        geo: { lat: 39.95, lon: 116.38, placeZh: '北京德勝門／杭州（明代）' },
        faction: { id: 'chinese_classical', label: '古典華夏詩詞 · 明代忠烈詩人' },
        moves: {
          light: { name: 'Chisel Strike', nameZh: '千錘萬鑿', src: '〈石灰吟〉', poem: 'A thousand hammers carve stone from the deep mountain.', poemZh: '千錘萬鑿出深山。', dmg: 6, range: 100, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
          heavy: { name: 'Deshengmen Bulwark', nameZh: '德勝門鐵掌', src: '〈入京〉', poem: 'Clean sleeves carry only wind into the capital.', poemZh: '清風兩袖朝天去，免得閭閻話短長。', dmg: 14, range: 124, startup: 0.15, active: 0.11, recovery: 0.23, kb: 218 },
          special: { name: 'Kiln Flame Palm', nameZh: '烈火焚燒', src: '〈石灰吟〉', poem: 'Fierce flames burn as if it were nothing.', poemZh: '烈火焚燒若等閒。', spType: 'fast_proj', dmg: 12, color: '#fb923c', glyph: '烈' },
          special2: { name: 'Pure Integrity Pillar', nameZh: '清風兩袖', src: '〈入京〉', poem: 'Upright wind rises like an unbreakable column.', poemZh: '但願蒼生俱飽暖，不辭辛苦出山林。', spType: 'antiair_pillar', dmg: 13, color: '#f8fafc', glyph: '清' },
          super: { name: 'Song of Limestone', nameZh: '石灰吟・要留清白在人間', src: '〈石灰吟〉', poem: 'I fear not being ground to dust and shattered bones — I only wish to leave pure integrity in the human world.', poemZh: '粉骨碎身渾不怕，要留清白在人間。', superType: 'yu_qian_limestone_forge', dmg: 23, color: '#f8fafc' }
        },
        stage: {
          id: 'yu_qian_deshengmen_rampart', name: 'DESHENGMEN FORTRESS RAMPART', nameZh: '北京德勝門・忠烈城樓',
          hasArt: true,
          poet: 'YU QIAN 于謙', sky: ['#450a0a', '#c2410c', '#fbbf24'], accent: '#f8fafc', floorCol: '#57534e',
          gimmickId: 'sunstone', gimmick: 'DESHENGMEN RAMPART · 烈火清白',
          lore: 'The battlements of Ming Beijing\'s Deshengmen at fiery dusk, where Yu Qian rallied the city against invasion.',
          loreZh: '明代北京德勝門城樓，殘陽如血、旌旗獵獵、石灰烈火微塵飛揚。'
        }
      },
      {
        id: 'zhu_ziqing',
        name: 'ZHU ZIQING', fullName: 'ZHU ZIQING 朱自清', nameZh: '朱自清',
        country: 'CHINA (MODERN)', flag: '🇨🇳', years: '1898–1948',
        region: 'eastasia', era: 'modern', movement: 'modern_chinese',
        hasPortrait: true, hasSprite: true,
        archetype: 'MOONLIT SCHOLAR · 清華文星', style: 'LYRIC POISE, LOTUS MIST',
        topCol: '#374151', accentCol: '#93c5fd', pantsCol: '#1f2937', skin: '#e2bc98', hair: '#141414',
        outfit: 'changshan', stats: [3, 4, 4, 5],
        words: ['月光如流水一般！', '還原一個平平常常的我！'],
        bio: 'Zhu Ziqing (1898–1948), Tsinghua University professor, pioneering May Fourth poet and master of modern Chinese lyrical prose. Alongside his beloved essays "Moonlight over the Lotus Pond" and "Back View", his long poem "Destruction" (毀滅) is a landmark of early Chinese new poetry.',
        bioZh: '朱自清（1898－1948），字佩弦，五四新文學代表詩人、散文家與清華大學中文系主任。長詩〈毀滅〉以綿密音律與內心掙扎開拓中國新詩藝術邊界，〈荷塘月色〉〈背影〉與〈匆匆〉更是現代漢語抒情典範。',
        knowledge: 'His 1922 long poem "Destruction" (毀滅) and prose-poem masterpiece "Moonlight over the Lotus Pond" shaped modern Chinese lyricism.',
        knowledgeZh: '長詩〈毀滅〉被譽為五四新詩傑作；〈荷塘月色〉與〈蹤跡〉詩集奠定現代漢語抒情美學。',
        quote: {
          quoteZh: '月光如流水一般，靜靜地瀉在這一片葉子和花上。',
          quoteEn: 'Moonlight, like flowing water, pours quietly over these leaves and blossoms.',
          source: '〈荷塘月色〉(1927)', langNote: '現代抒情散文詩'
        },
        geo: { lat: 40.00, lon: 116.33, placeZh: '北京清華園' },
        faction: { id: 'modern_chinese', label: '五四新詩與現代漢詩' },
        moves: {
          light: { name: 'Footprint Palm', nameZh: '蹤跡輕掌', src: '《蹤跡》', poem: 'Quiet steps linger beside the lotus bank.', poemZh: '匆匆太匆匆，日子從水盆裡過去。', dmg: 6, range: 100, startup: 0.06, active: 0.08, recovery: 0.12, kb: 72 },
          heavy: { name: 'Quiet Resolve', nameZh: '背影沉步', src: '〈背影〉', poem: 'A steadfast silhouette endures through time.', poemZh: '我望著他戴著黑布小帽的背影。', dmg: 13, range: 122, startup: 0.15, active: 0.11, recovery: 0.23, kb: 205 },
          special: { name: 'Lotus Mist Wave', nameZh: '荷塘清霧', src: '〈荷塘月色〉', poem: 'Thin milky mist drifts over the jade lotus pond.', poemZh: '薄薄的青霧浮起在荷塘裡。', spType: 'fast_proj', dmg: 12, color: '#93c5fd', glyph: '荷' },
          special2: { name: 'Destruction Awakening', nameZh: '毀滅自省', src: '〈毀滅〉', poem: 'Strip away illusions to walk step by step on solid earth.', poemZh: '從此我不再仰眼看青天，不再低頭看白水。', spType: 'antiair_pillar', dmg: 13, color: '#60a5fa', glyph: '醒' },
          super: { name: 'Moonlight Over the Lotus Pond', nameZh: '荷塘月色・流光如水', src: '〈荷塘月色〉', poem: 'Moonlight, like flowing water, pours quietly over these leaves and blossoms.', poemZh: '月光如流水一般，靜靜地瀉在這一片葉子和花上。', superType: 'global_echo', dmg: 22, color: '#93c5fd' }
        },
        stage: {
          id: 'zhu_ziqing_tsinghua_lotus_pond', name: 'TSINGHUA MOONLIT LOTUS POND', nameZh: '清華園・荷塘月色',
          hasArt: true,
          poet: 'ZHU ZIQING 朱自清', sky: ['#0f172a', '#1e3a5f', '#64748b'], accent: '#93c5fd', floorCol: '#475569',
          gimmickId: 'whitesnow', gimmick: 'MOONLIT LOTUS POND · 荷塘月色',
          lore: 'The serene moonlit lotus pond of Tsinghua Garden, where silver light pours like water over jade leaves.',
          loreZh: '北京清華園荷塘夜色，銀月清輝如流水瀉落田田荷葉與青霧之上。'
        }
      },
      {
        id: 'jonathan_lee',
        name: 'JONATHAN LEE', fullName: 'JONATHAN LEE 李宗盛', nameZh: '李宗盛',
        country: 'TAIWAN', flag: '🇹🇼', years: '1958–',
        region: 'eastasia', era: 'modern', movement: 'hk_tw_modern',
        hasPortrait: true, hasSprite: true,
        archetype: 'GODFATHER OF MANDOPOP · 華語詞曲宗師', style: 'ACOUSTIC NARRATIVE, SOULFUL',
        topCol: '#1d4ed8', accentCol: '#fbbf24', pantsCol: '#1e293b', skin: '#e0b088', hair: '#374151',
        outfit: 'modern', stats: [4, 3, 5, 4],
        words: ['越過山丘，雖然已白了頭！', '你我皆凡人！'],
        bio: 'Jonathan Lee (born 1958), revered as the "Godfather of Mandopop", is a Taiwanese master lyricist, composer, and luthier. With conversational candour and psychological depth, songs like "The Hill" (山丘), "Song of Mortals" (凡人歌), and "Epiphany" (領悟) distilled decades of urban longing into enduring contemporary Chinese lyrics.',
        bioZh: '李宗盛（1958－），台灣傳奇詞曲創作人、音樂製作人與吉他製琴師，被譽為「華語音樂教父」。〈山丘〉〈凡人歌〉〈鬼迷心竅〉〈領悟〉等名作以口語化敘事直抵人性幽微，將人生滄桑寫成無數華人的共同詩篇。',
        knowledge: 'Won the Golden Melody Award for Best Lyricist and Song of the Year with "The Hill" (山丘, 2013).',
        knowledgeZh: '2013 年憑〈山丘〉奪得金曲獎最佳作詞人與年度歌曲獎，一句「越過山丘，才發現無人等候」唱盡半生滄桑。',
        quote: {
          quoteZh: '越過山丘，雖然已白了頭；喋喋不休，時不我予的哀愁。',
          quoteEn: 'Crossing over the hill, though my hair has turned white; murmuring on, the sorrow of time slipping away.',
          source: '〈山丘〉(2013)', langNote: '華語經典歌詞'
        },
        geo: { lat: 25.03, lon: 121.56, placeZh: '台北北投' },
        faction: { id: 'hk_tw_modern', label: '華語流行詞壇與現代抒情' },
        moves: {
          light: { name: 'Acoustic Neck Jab', nameZh: '木吉他點弦', src: '〈凡人歌〉', poem: 'You and I are all mere mortals in this world.', poemZh: '你我皆凡人，生在人世間。', dmg: 6, range: 104, startup: 0.06, active: 0.08, recovery: 0.12, kb: 76 },
          heavy: { name: 'Lee Guitar Swing', nameZh: '手工琴重擊', src: '〈鬼迷心竅〉', poem: 'Spring breeze cannot compare to a single smile.', poemZh: '春風再美也比不上你的笑。', dmg: 13, range: 128, startup: 0.15, active: 0.11, recovery: 0.23, kb: 212 },
          special: { name: 'Song of Mortals', nameZh: '凡人歌音波', src: '〈凡人歌〉', poem: 'Toiling day and night, never a moment of ease.', poemZh: '終日奔波苦，一刻不得閒。', spType: 'fast_proj', dmg: 12, color: '#fbbf24', glyph: '歌' },
          special2: { name: 'Epiphany Chord', nameZh: '領悟和弦', src: '〈領悟〉', poem: 'Ah, what a painful awakening.', poemZh: '啊，多麼痛的領悟！', spType: 'antiair_pillar', dmg: 13, color: '#f59e0b', glyph: '悟' },
          super: { name: 'Across the Hill', nameZh: '山丘・越過歲月', src: '〈山丘〉', poem: 'Crossing over the hill, though my hair has turned white; murmuring on, the sorrow of time slipping away.', poemZh: '越過山丘，雖然已白了頭；喋喋不休，時不我予的哀愁。', superType: 'jonathan_lee_hill_acoustic', dmg: 22, color: '#fbbf24' }
        },
        stage: {
          id: 'jonathan_lee_taipei_guitar_hill', name: 'TAIPEI GUITAR WORKSHOP & HILLS', nameZh: '台北木吉他工坊・山丘暮色',
          hasArt: true,
          poet: 'JONATHAN LEE 李宗盛', sky: ['#1e1b4b', '#7c2d12', '#f59e0b'], accent: '#fbbf24', floorCol: '#451a03',
          gimmickId: 'jazzbeat', gimmick: 'ACOUSTIC HILL STAGE · 山丘共鳴',
          lore: 'A warm timber acoustic stage and handmade guitar workshop overlooking the twilight hills of Taipei.',
          loreZh: '俯瞰台北暮色群山的木吉他製琴工坊與不插電小劇場，暖黃燈光映照歲月琴弦。'
        }
      },
      {
        id: 'shen_haobo',
        name: 'SHEN HAOBO', fullName: 'SHEN HAOBO 沈浩波', nameZh: '沈浩波',
        country: 'CHINA (CONTEMPORARY)', flag: '🇨🇳', years: '1976–',
        region: 'eastasia', era: 'modern', movement: 'modern_chinese',
        hasPortrait: true, hasSprite: true,
        archetype: 'AVANT-GARDE BUTTERFLY · 先鋒破繭者', style: 'FIERCE CANDOUR, GIANT BUTTERFLY',
        topCol: '#18181b', accentCol: '#e879f9', pantsCol: '#09090b', skin: '#e2b890', hair: '#18181b',
        outfit: 'modern', stats: [4, 4, 5, 4],
        words: ['撕去斑斕羽翼！', '我不能被恐懼吃掉！'],
        bio: 'Shen Haobo (born 1976, Taixing, Jiangsu; Beijing Normal University, 1999) is a major contemporary Chinese avant-garde poet and publisher, a key voice of the "Lower Body" (下半身) movement and "folk stance" (民間立場). His celebrated long poem "Butterfly" (《蝴蝶》) confronts mediocrity and self-transformation with raw, electrifying honesty.',
        bioZh: '沈浩波（1976－），江蘇泰興人，1999年畢業於北京師範大學中文系，當代中國先鋒詩人、出版家，「民間立場」與「下半身詩歌運動」重要發起人。著有《心藏大惡》《文樓村記事》《蝴蝶》《命令我沉默》《向命要詩》等，長詩《蝴蝶》以逼視平庸與撕裂自我的尖銳痛感震動華語詩壇。',
        knowledge: 'Winner of the 11th Chinese Language Literature Media Award and People\'s Literature Poetry Prize; his long poem "Butterfly" (蝴蝶) is a modern Chinese landmark.',
        knowledgeZh: '獲第 11 屆華語文學傳媒大獎、《人民文學》詩歌獎與中國首屆桂冠詩集獎；代表長詩《蝴蝶》被譽為新世紀漢詩重要里程碑。',
        quote: {
          quoteZh: '我已習慣一次次撕去自己艱難生長出的斑斕羽翼，露出醜陋的身體——蟲子的本相。',
          quoteEn: 'I have grown used to tearing off, again and again, the dazzling wings I painfully grew, revealing the raw body beneath — the true form of the larva.',
          source: '《蝴蝶》第一輯', langNote: '當代先鋒長詩'
        },
        geo: { lat: 39.90, lon: 116.40, placeZh: '北京／江蘇泰興' },
        faction: { id: 'modern_chinese', label: '當代先鋒漢詩 · 民間立場' },
        moves: {
          light: { name: 'Defiant Jab', nameZh: '直拳破默', src: '《命令我沉默》', poem: 'I will not be devoured by fear.', poemZh: '我不能被恐懼吃掉。', dmg: 6, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 76 },
          heavy: { name: 'Lower-Body High Kick', nameZh: '民間疾踢', src: '《向命要詩》', poem: 'Demand poetry directly from life itself!', poemZh: '向命要詩，撕開平庸的夜色！', dmg: 14, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 222 },
          special: { name: 'Scale-Dust Gale', nameZh: '鱗粉風暴', src: '《蝴蝶》', poem: 'Shredded wing-scales scatter like neon thunder.', poemZh: '平庸時代的驚雷，在於對自身平庸的逼視。', spType: 'fast_proj', dmg: 12, color: '#e879f9', glyph: '鱗' },
          special2: { name: 'Cocoon Break', nameZh: '破繭升空', src: '《蝴蝶》', poem: 'Break out of the grey swamp into raw light!', poemZh: '從荒野走來的孤獨靈魂，破繭而出！', spType: 'antiair_pillar', dmg: 13, color: '#38bdf8', glyph: '繭' },
          super: { name: 'Colossal Butterfly', nameZh: '超巨型蝴蝶・破繭震天', src: '《蝴蝶》', poem: 'I have grown used to tearing off, again and again, the dazzling wings I painfully grew, revealing the raw body beneath.', poemZh: '我已習慣一次次撕去自己艱難生長出的斑斕羽翼，露出醜陋的身體——蟲子的本相。', superType: 'shen_haobo_giant_butterfly', dmg: 24, color: '#e879f9' }
        },
        stage: {
          id: 'shen_haobo_beijing_butterfly_dusk', name: 'BEIJING TWILIGHT GIANT BUTTERFLY', nameZh: '北京暮色・巨蝶破繭天台',
          hasArt: true,
          poet: 'SHEN HAOBO 沈浩波', sky: ['#1e1b4b', '#701a75', '#f59e0b'], accent: '#e879f9', floorCol: '#3f3f46',
          gimmickId: 'typhoon', gimmick: 'GIANT BUTTERFLY SKY · 巨蝶振翅',
          lore: 'A wide contemporary Beijing rooftop at violet-amber twilight beneath a colossal iridescent butterfly hovering over the skyline.',
          loreZh: '紫金暮色下的當代北京高樓天台，一隻超巨型斑斕光蝶在城市天際線上展翅飛舞。'
        }
      },
      {
        id: 'yamanoue_no_okura',
        name: 'YAMANOUE NO OKURA', fullName: 'YAMANOUE NO OKURA 山上憶良', nameZh: '山上憶良',
        country: 'JAPAN (NARA)', flag: '🇯🇵', years: 'c. 660–733',
        region: 'eastasia', era: 'classic', movement: 'east_asian_classical',
        hasPortrait: true, hasSprite: true,
        archetype: 'MANYO HUMANIST · 萬葉民生歌人', style: 'COMPASSIONATE STAFF, WINTER EARTH',
        topCol: '#334155', accentCol: '#fb923c', pantsCol: '#1e293b', skin: '#dfb28c', hair: '#d1d5db',
        outfit: 'kimono', stats: [4, 3, 5, 4],
        words: ['比白銀黃金更珍貴的是孩子！', '風雨交加之夜！'],
        bio: 'Yamanoue no Okura (c. 660–733) was one of the most original poets of Japan\'s Man\'yōshū anthology. Unlike courtly love poets, he wrote movingly of poverty, aging, and parental love—most famously in his "Dialogue on Poverty" (貧窮問答歌).',
        bioZh: '山上憶良（約660－733），日本奈良時代《萬葉集》獨樹一幟的社會派歌人，曾隨遣唐使赴華。不寫宮廷綺豔，專注貧窮、老病與舐犢親情，〈貧窮問答歌〉與〈思子等歌〉展現深厚人道關懷。',
        knowledge: 'Served as envoy to Tang China in 702 and pioneered social realism in the Man\'yōshū.',
        knowledgeZh: '曾任遣唐使少錄赴唐，〈貧窮問答歌〉與「白銀黃金豈勝子寶」皆為《萬葉集》傳世名篇。',
        quote: {
          quoteZh: '銀也罷，金也罷，玉也罷，怎能比得上孩子這份至寶？',
          quoteEn: 'What are silver, what are gold, what are jewels to me? Can any treasure surpass one\'s children?',
          source: '《萬葉集》〈思子等歌〉', langNote: '奈良和歌'
        },
        geo: { lat: 33.59, lon: 130.40, placeZh: '筑前國（九州福岡）' },
        faction: { id: 'east_asian_classical', label: '東亞古典詩歌 · 萬葉歌風' },
        moves: {
          light: { name: 'Hemp-Staff Jab', nameZh: '寒夜杖擊', src: '〈貧窮問答歌〉', poem: 'Through wind-mixed rain and sleet-mixed snow.', poemZh: '風雜雨降之夜，雨雜雪降之夜。', dmg: 6, range: 108, startup: 0.06, active: 0.08, recovery: 0.12, kb: 76 },
          heavy: { name: 'Chikuzen Sweep', nameZh: '筑前掃雪', src: '〈貧窮問答歌〉', poem: 'No hearth smoke rises from the cold earthen pot.', poemZh: '竈中無火氣，甑內結蛛絲。', dmg: 13, range: 128, startup: 0.15, active: 0.11, recovery: 0.23, kb: 212 },
          special: { name: 'Hearth Ember', nameZh: '寒爐暖火', src: '〈思子等歌〉', poem: 'A humble ember warms the bitter winter night.', poemZh: '吃瓜思孩子，吃栗愈思量。', spType: 'fast_proj', dmg: 12, color: '#fb923c', glyph: '暖' },
          special2: { name: 'Envoy\'s Staff', nameZh: '遣唐古杖', src: '《萬葉集》', poem: 'Raise the wooden staff against the freezing gale.', poemZh: '天地雖廣，於我何窄。', spType: 'antiair_pillar', dmg: 13, color: '#94a3b8', glyph: '雪' },
          super: { name: 'Treasure Beyond Gold and Silver', nameZh: '思子寶歌・人間至愛', src: '〈思子等歌〉', poem: 'What are silver, what are gold, what are jewels to me? Can any treasure surpass one\'s children?', poemZh: '銀也罷，金也罷，玉也罷，怎能比得上孩子這份至寶？', superType: 'global_echo', dmg: 22, color: '#fb923c' }
        },
        stage: {
          id: 'yamanoue_no_okura_chikuzen_snow', name: 'CHIKUZEN SNOWY VILLAGE', nameZh: '筑前寒夜・茅屋雪原',
          hasArt: true,
          poet: 'YAMANOUE NO OKURA 山上憶良', sky: ['#1e293b', '#334155', '#94a3b8'], accent: '#fb923c', floorCol: '#64748b',
          gimmickId: 'whitesnow', gimmick: 'CHIKUZEN WINTER · 寒夜爐火',
          lore: 'A snowy Nara-period village lane in Chikuzen, where warm orange hearth light glows from humble thatched roofs.',
          loreZh: '奈良時代九州筑前雪夜村道，茅屋窗內透出微弱暖橘爐火，對映蒼藍飛雪。'
        }
      },
      {
        id: 'thomas_gray',
        name: 'THOMAS GRAY', fullName: 'THOMAS GRAY 托馬斯·格雷', nameZh: '托馬斯·格雷',
        country: 'UNITED KINGDOM', flag: '🇬🇧', years: '1716–1771',
        region: 'europe', era: 'early_modern', movement: 'european',
        hasPortrait: true, hasSprite: true,
        archetype: 'CHURCHYARD ELEGIAC · 墓園輓歌詩人', style: 'TWILIGHT CANE, ELEGIAC GRACE',
        topCol: '#4c1d95', accentCol: '#d8b4fe', pantsCol: '#1e1b4b', skin: '#f0cdb8', hair: '#e5e7eb',
        outfit: 'georgian', stats: [3, 4, 4, 5],
        words: ['The paths of glory lead but to the grave!', '暮鐘敲響白晝終結！'],
        bio: 'Thomas Gray (1716–1771), Cambridge scholar and foremost "Graveyard Poet", bridged English Neoclassicism and Romanticism. His "Elegy Written in a Country Churchyard" (1751) meditates with stately music on the uncelebrated lives of the rural poor.',
        bioZh: '托馬斯·格雷（1716－1771），18 世紀英國劍橋學者與「墓園詩派」代表，銜接新古典主義與浪漫主義。〈鄉村墓園輓歌〉以莊嚴沉鬱的節奏追思無名農民的一生，「榮耀之路，終究通向墳墓」成英語文學不朽名言。',
        knowledge: 'Declined the British Poet Laureateship in 1757; his "Elegy" took nearly a decade to polish.',
        knowledgeZh: '1757 年婉拒英國桂冠詩人頭銜；〈鄉村墓園輓歌〉歷經近十年反覆錘鍊，影響華茲華斯等浪漫派。',
        quote: {
          quoteZh: '榮耀之路，終究只通向墳墓。',
          quoteEn: 'The paths of glory lead but to the grave.',
          source: 'Elegy Written in a Country Churchyard (1751)', langNote: '18 世紀英語墓園輓歌'
        },
        geo: { lat: 51.54, lon: -0.58, placeZh: '斯托克波吉斯／劍橋（英國）' },
        faction: { id: 'european', label: '英國墓園派與前浪漫主義' },
        moves: {
          light: { name: 'Silver-Cane Thrust', nameZh: '銀杖輕刺', src: 'Elegy (1751)', poem: 'The curfew tolls the knell of parting day.', poemZh: '晚鐘敲響了白晝逝去的喪音。', dmg: 6, range: 106, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
          heavy: { name: 'Yew-Tree Sweep', nameZh: '紫杉杖掃', src: 'Elegy (1751)', poem: 'Beneath those rugged elms, that yew-tree\'s shade.', poemZh: '在嶙峋榆樹與紫杉蔭影之下。', dmg: 13, range: 126, startup: 0.15, active: 0.11, recovery: 0.23, kb: 210 },
          special: { name: 'Curfew Bell Wave', nameZh: '暮鐘輓音', src: 'Elegy (1751)', poem: 'Far from the madding crowd\'s ignoble strife.', poemZh: '遠離塵囂群眾卑微的紛爭。', spType: 'fast_proj', dmg: 12, color: '#c084fc', glyph: '鐘' },
          special2: { name: 'Unseen Flower', nameZh: '荒漠孤花', src: 'Elegy (1751)', poem: 'Full many a flower is born to blush unseen.', poemZh: '多少鮮花盛放於無人注視之處。', spType: 'antiair_pillar', dmg: 13, color: '#a855f7', glyph: '輓' },
          super: { name: 'Elegy in a Country Churchyard', nameZh: '鄉村墓園輓歌・榮耀歸塵', src: 'Elegy Written in a Country Churchyard', poem: 'The paths of glory lead but to the grave.', poemZh: '榮耀之路，終究只通向墳墓。', superType: 'global_echo', dmg: 22, color: '#c084fc' }
        },
        stage: {
          id: 'thomas_gray_stoke_poges_churchyard', name: 'STOKE POGES COUNTRY CHURCHYARD', nameZh: '斯托克波吉斯・鄉村墓園暮色',
          hasArt: true,
          poet: 'THOMAS GRAY 托馬斯·格雷', sky: ['#1e1b4b', '#581c87', '#f59e0b'], accent: '#c084fc', floorCol: '#44403c',
          gimmickId: 'nevabells', gimmick: 'CURFEW CHURCHYARD · 暮鐘輓歌',
          lore: 'The ivy-mantled Gothic church tower and ancient yew trees of Stoke Poges at violet curfew dusk.',
          loreZh: '英國斯托克波吉斯常春藤古教堂與紫杉墓園，紫金暮色中晚鐘悠悠。'
        }
      },
      {
        id: 'a_e_housman',
        name: 'A. E. HOUSMAN', fullName: 'A. E. HOUSMAN A.E. 豪斯曼', nameZh: 'A.E. 豪斯曼',
        country: 'UNITED KINGDOM', flag: '🇬🇧', years: '1859–1936',
        region: 'europe', era: 'romantic', movement: 'european',
        hasPortrait: true, hasSprite: true,
        archetype: 'SHROPSHIRE STOIC · 什羅普郡歌者', style: 'CRISP QUATRAIN, CHERRY BLOSSOM',
        topCol: '#78350f', accentCol: '#fbcfe8', pantsCol: '#292524', skin: '#f0cdb8', hair: '#4b5563',
        outfit: 'edwardian', stats: [4, 4, 4, 4],
        words: ['Loveliest of trees, the cherry now!', '藍色的記憶群山！'],
        bio: 'Alfred Edward Housman (1859–1936), renowned Cambridge classical scholar and author of "A Shropshire Lad" (1896), wrote crystalline, deceptively simple quatrains about fleeting youth, spring cherry blossoms, and stoic endurance.',
        bioZh: 'A.E. 豪斯曼（1859－1936），英國劍橋古典學權威與詩人。1896 年自費出版《什羅普郡少年》，以清澈簡潔的民謠四行體寫青春易逝、春日櫻花與宿命感，成為英詩最常被譜曲與背誦的經典之一。',
        knowledge: '"Loveliest of trees, the cherry now" is one of the most beloved English lyrics on the brevity of life.',
        knowledgeZh: '〈樹中最美莫如櫻〉以人生七十減去二十只剩五十載春光，成為英語詩壇惜時名篇。',
        quote: {
          quoteZh: '群樹之中最美者，莫如今日櫻花開，沿著林間小徑垂掛白雪般的繁花。',
          quoteEn: 'Loveliest of trees, the cherry now is hung with bloom along the bough.',
          source: 'A Shropshire Lad II (1896)', langNote: '愛德華時代英語抒情詩'
        },
        geo: { lat: 52.71, lon: -2.75, placeZh: '什羅普郡／劍橋（英國）' },
        faction: { id: 'european', label: '英國維多利亞與愛德華抒情詩' },
        moves: {
          light: { name: 'Stoic Straight', nameZh: '古學直拳', src: 'A Shropshire Lad', poem: 'Fifty springs are little room to see the cherry.', poemZh: '五十個春天仍嫌太短。', dmg: 6, range: 100, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
          heavy: { name: 'Shropshire Lunge', nameZh: '什羅普突拳', src: 'To an Athlete Dying Young', poem: 'Runners whom renown outran.', poemZh: '榮譽超越了奔跑的少年。', dmg: 13, range: 124, startup: 0.15, active: 0.11, recovery: 0.23, kb: 212 },
          special: { name: 'Cherry Snow Flurry', nameZh: '櫻雪紛飛', src: 'Loveliest of Trees', poem: 'To see the cherry hung with snow.', poemZh: '看林間櫻樹掛滿如雪繁花。', spType: 'fast_proj', dmg: 12, color: '#fbcfe8', glyph: '櫻' },
          special2: { name: 'Blue Remembered Hills', nameZh: '藍山記憶', src: 'Into My Heart', poem: 'What are those blue remembered hills?', poemZh: '那是怎樣的藍色記憶群山？', spType: 'antiair_pillar', dmg: 13, color: '#93c5fd', glyph: '丘' },
          super: { name: 'Loveliest of Trees', nameZh: '什羅普郡櫻花・五十春光', src: 'A Shropshire Lad II', poem: 'Loveliest of trees, the cherry now is hung with bloom along the bough.', poemZh: '群樹之中最美者，莫如今日櫻花開，沿著林間小徑垂掛白雪般的繁花。', superType: 'global_echo', dmg: 22, color: '#fbcfe8' }
        },
        stage: {
          id: 'a_e_housman_shropshire_cherry_lane', name: 'SHROPSHIRE CHERRY WOODLAND LANE', nameZh: '什羅普郡・春日櫻花林道',
          hasArt: true,
          poet: 'A. E. HOUSMAN A.E. 豪斯曼', sky: ['#60a5fa', '#bae6fd', '#fef3c7'], accent: '#fbcfe8', floorCol: '#78716c',
          gimmickId: 'wheatdawn', gimmick: 'SHROPSHIRE BLOSSOM · 春櫻流光',
          lore: 'A sun-dappled Shropshire woodland path arched by blooming white cherry trees overlooking blue remembered hills.',
          loreZh: '英國什羅普郡春日林道，盛放白櫻拱立小徑，遠方藍色記憶群山綿延。'
        }
      },
      {
        id: 'francis_ponge',
        name: 'FRANCIS PONGE', fullName: 'FRANCIS PONGE 弗朗西斯·龐熱', nameZh: '弗朗西斯·龐熱',
        country: 'FRANCE', flag: '🇫🇷', years: '1899–1988',
        region: 'europe', era: 'modern', movement: 'european',
        hasPortrait: true, hasSprite: true,
        archetype: 'POET OF THINGS · 物派散文詩宗師', style: 'TACTILE PRECISION, PEBBLE & PINE',
        topCol: '#785535', accentCol: '#84cc16', pantsCol: '#292524', skin: '#f0cdb8', hair: '#9ca3af',
        outfit: 'tweed', stats: [4, 4, 4, 4],
        words: ['站在物的一邊！', 'Le parti pris des choses!'],
        bio: 'Francis Ponge (1899–1988), French modernist master of the prose poem, championed "Le parti pris des choses" (The Voice of Things, 1942)—giving intense linguistic attention to pebbles, bread, rain, oysters, and pine groves, deeply influencing Camus, Sartre, and contemporary world poetry.',
        bioZh: '弗朗西斯·龐熱（1899－1988），法國現代主義散文詩宗師，代表作《站在物一邊》（Le Parti pris des choses, 1942）以百科全書般的精確與哲思凝視卵石、麵包、雨水、松林與牡蠣，深受卡繆與沙特推崇。',
        knowledge: 'Awarded the Neustadt International Prize for Literature (1974); pioneer of "thing-poetry" (物派詩學).',
        knowledgeZh: '1974 年獲紐斯塔特國際文學獎，開創「站在物一邊」的現象學詠物詩傳統。',
        quote: {
          quoteZh: '卵石並非容易定義之物，它正是石頭在被磨成沙礫之前那段漫長的生命。',
          quoteEn: 'The pebble is not an easy thing to define; it is stone in that long epoch before it becomes sand.',
          source: 'Le Parti pris des choses · 〈卵石〉(1942)', langNote: '法語散文詩'
        },
        geo: { lat: 43.61, lon: 3.88, placeZh: '蒙彼利埃／普羅旺斯（法國）' },
        faction: { id: 'european', label: '法國現代主義與「物派」散文詩' },
        moves: {
          light: { name: 'Tactile Palm', nameZh: '觸物輕推', src: 'Le Pain', poem: 'The surface of bread is a marvel of valleys and ridges.', poemZh: '麵包的表皮宛如山谷與丘陵的奇觀。', dmg: 6, range: 100, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
          heavy: { name: 'Pebble Throw', nameZh: '卵石重擲', src: 'Le Galet', poem: 'Weight and silence condensed into smooth stone.', poemZh: '沉重與沉默凝結於溫潤卵石之中。', dmg: 13, range: 124, startup: 0.15, active: 0.11, recovery: 0.23, kb: 214 },
          special: { name: 'Pine-Wood Resound', nameZh: '松林詞語', src: 'Le Carnet du bois de pins', poem: 'Needles and resin speak their own strict grammar.', poemZh: '松針與樹脂擁有自身的嚴密語法。', spType: 'fast_proj', dmg: 12, color: '#84cc16', glyph: '物' },
          special2: { name: 'Raindrop Prism', nameZh: '雨水細析', src: 'Pluie', poem: 'Rain falls in an intricate clockwork of silver threads.', poemZh: '雨水以精密鐘錶般的銀線落下。', spType: 'antiair_pillar', dmg: 13, color: '#94a3b8', glyph: '石' },
          super: { name: 'The Voice of Things', nameZh: '站在物一邊・卵石與松林', src: 'Le Parti pris des choses (1942)', poem: 'The pebble is not an easy thing to define; it is stone in that long epoch before it becomes sand.', poemZh: '卵石並非容易定義之物，它正是石頭在被磨成沙礫之前那段漫長的生命。', superType: 'global_echo', dmg: 22, color: '#84cc16' }
        },
        stage: {
          id: 'francis_ponge_provence_pine_courtyard', name: 'PROVENCE PINE & PEBBLE COURTYARD', nameZh: '普羅旺斯・松林卵石庭院',
          hasArt: true,
          poet: 'FRANCIS PONGE 弗朗西斯·龐熱', sky: ['#38bdf8', '#fde68a', '#fb923c'], accent: '#84cc16', floorCol: '#a8a29e',
          gimmickId: 'roots', gimmick: 'VOICE OF THINGS · 物之肌理',
          lore: 'A sunlit Provençal stone courtyard beside Mediterranean pines, river pebbles, and rustic bread on a timber table.',
          loreZh: '陽光斑駁的法國普羅旺斯石灰岩庭院，地中海松林環繞，卵石與木桌麵包靜靜呼吸。'
        }
      },
      {
        id: 'theodore_roethke',
        name: 'THEODORE ROETHKE', fullName: 'THEODORE ROETHKE 西奧多·羅特克', nameZh: '西奧多·羅特克',
        country: 'UNITED STATES', flag: '🇺🇸', years: '1908–1963',
        region: 'americas', era: 'modern', movement: 'americas',
        hasPortrait: true, hasSprite: true,
        archetype: 'GREENHOUSE MYSTIC · 溫室生命詩人', style: 'EARTHY POWER, BOTANICAL SURGE',
        topCol: '#713f12', accentCol: '#22c55e', pantsCol: '#292524', skin: '#f0cdb8', hair: '#a16207',
        outfit: 'wool_blazer', stats: [5, 3, 4, 4],
        words: ['I wake to sleep, and take my waking slow!', '在黑暗時期，眼睛開始看見！'],
        bio: 'Theodore Roethke (1908–1963), Pulitzer Prize and two-time National Book Award winner, grew up in his father\'s Michigan greenhouses. His visceral, rhythmic poems—"The Waking", "My Papa\'s Waltz", and the greenhouse sequence—channel subterranean roots, orchids, and ecstatic spiritual awakening.',
        bioZh: '西奧多·羅特克（1908－1963），美國普立茲詩歌獎與兩屆國家圖書獎得主，成長於父親的密歇根大型花卉溫室。代表作〈醒來〉〈溫室組詩〉以強烈的節奏與植物根莖意象書寫生命躁動與靈魂覺醒，深刻影響普拉斯與詹姆斯·萊特。',
        knowledge: 'Won the 1954 Pulitzer Prize for "The Waking"; famous villanelle line: "I wake to sleep, and take my waking slow."',
        knowledgeZh: '1954 年憑《醒來》獲普立茲詩歌獎，其維拉內拉體〈醒來〉為 20 世紀美詩必讀經典。',
        quote: {
          quoteZh: '我醒來是為了入睡，我緩慢地迎接清醒；我走去我必須去的地方，而我感覺到命運。',
          quoteEn: 'I wake to sleep, and take my waking slow. I learn by going where I have to go.',
          source: 'The Waking (1953)', langNote: '美國現代維拉內拉詩'
        },
        geo: { lat: 43.42, lon: -83.95, placeZh: '薩吉諾溫室／西雅圖（美國）' },
        faction: { id: 'americas', label: '美國戰後抒情與生態心理詩派' },
        moves: {
          light: { name: 'Greenhouse Hook', nameZh: '溫室重拳', src: 'Cuttings', poem: 'Sticks-in-a-drowse droop over sugary loam.', poemZh: '插枝在濕潤泥土中緩緩甦醒。', dmg: 7, range: 100, startup: 0.06, active: 0.08, recovery: 0.12, kb: 78 },
          heavy: { name: 'Root Shoulder Charge', nameZh: '根莖撞擊', src: 'Root Cellar', poem: 'Nothing would give up life: even the dirt kept breathing.', poemZh: '沒有任何東西願意放棄生命：連泥土都在呼吸。', dmg: 14, range: 124, startup: 0.15, active: 0.11, recovery: 0.23, kb: 222 },
          special: { name: 'Orchid Tendril', nameZh: '蘭花藤蔓', src: 'Orchids', poem: 'They lean over the path, adder-mouthed.', poemZh: '蘭花俯身小徑，散發潮濕生命氣息。', spType: 'fast_proj', dmg: 12, color: '#22c55e', glyph: '藤' },
          special2: { name: 'Dark-Time Vision', nameZh: '暗夜見光', src: 'In a Dark Time', poem: 'In a dark time, the eye begins to see!', poemZh: '在黑暗時期，眼睛開始看見！', spType: 'antiair_pillar', dmg: 13, color: '#a855f7', glyph: '醒' },
          super: { name: 'The Waking Greenhouse', nameZh: '醒來・溫室生命狂潮', src: 'The Waking (1953)', poem: 'I wake to sleep, and take my waking slow. I learn by going where I have to go.', poemZh: '我醒來是為了入睡，我緩慢地迎接清醒；我走去我必須去的地方，而我感覺到命運。', superType: 'global_echo', dmg: 23, color: '#22c55e' }
        },
        stage: {
          id: 'theodore_roethke_michigan_greenhouse', name: 'MICHIGAN GLASS ORCHID GREENHOUSE', nameZh: '密歇根・玻璃蘭花溫室',
          hasArt: true,
          poet: 'THEODORE ROETHKE 西奧多·羅特克', sky: ['#14532d', '#4ade80', '#fef9c3'], accent: '#22c55e', floorCol: '#7c2d12',
          gimmickId: 'roots', gimmick: 'ORCHID GREENHOUSE · 溫室生機',
          lore: 'A vast sunlit Victorian glass greenhouse in Michigan overflowing with orchids, mist, and climbing ferns.',
          loreZh: '密歇根玻璃拱頂植物溫室，陽光穿透潮濕薄霧，蘭花、蕨類與藤蔓蓬勃生長。'
        }
      },
      {
        id: 'charles_simic',
        name: 'CHARLES SIMIC', fullName: 'CHARLES SIMIC 查爾斯·西米克', nameZh: '查爾斯·西米克',
        country: 'UNITED STATES / SERBIA', flag: '🇺🇸', years: '1938–2023',
        region: 'americas', era: 'modern', movement: 'americas',
        hasPortrait: true, hasSprite: true,
        archetype: 'MIDNIGHT SURREALIST · 午夜超現實桂冠', style: 'WRY FABLE, SILVER FORK',
        topCol: '#3f6212', accentCol: '#fde047', pantsCol: '#1f2937', skin: '#f0cdb8', hair: '#e5e7eb',
        outfit: 'corduroy', stats: [4, 4, 4, 4],
        words: ['This strange thing must have crept right out of hell!', '失眠者的午夜旅館！'],
        bio: 'Charles Simic (1938–2023), Belgrade-born American poet, U.S. Poet Laureate (2007–08) and 1990 Pulitzer Prize winner for "The World Doesn\'t End". Blending Balkan folklore, dark wartime memory, and deadpan American surrealism, he turns forks, stones, and midnight diners into miniature metaphysical fables.',
        bioZh: '查爾斯·西米克（1938－2023），生於貝爾格萊德的美國前桂冠詩人，1990 年憑散文詩集《世界並未終結》獲普立茲詩歌獎。結合巴爾幹民間寓言、戰時記憶與冷面超現實幽默，將叉子、石頭與午夜餐館化為奇異而深邃的現代神話。',
        knowledge: 'Won the 1990 Pulitzer Prize for "The World Doesn\'t End" and served as the 15th U.S. Poet Laureate.',
        knowledgeZh: '第 15 任美國桂冠詩人，代表作〈叉子〉與《失眠旅館》以簡潔荒誕意象享譽國際。',
        quote: {
          quoteZh: '這奇異之物必是剛從地獄爬出：它形如鳥足，食人族戴在頸項上的那種。',
          quoteEn: 'This strange thing must have crept right out of hell. It resembles a bird\'s foot worn around the cannibal\'s neck.',
          source: 'Fork (1969)', langNote: '當代美國超現實詩'
        },
        geo: { lat: 43.13, lon: -70.93, placeZh: '新罕布夏／紐約（美國）' },
        faction: { id: 'americas', label: '美國當代超現實與中東歐流亡詩脈' },
        moves: {
          light: { name: 'Silver Fork Jab', nameZh: '銀叉輕刺', src: 'Fork', poem: 'It resembles a bird\'s foot gleaming in moonlight.', poemZh: '月光下閃爍的鳥足銀叉。', dmg: 6, range: 104, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
          heavy: { name: 'Stone Inside Sweep', nameZh: '石中秘境', src: 'Stone', poem: 'Go inside a stone — that would be my way.', poemZh: '走進一塊石頭裡面，那就是我的方式。', dmg: 13, range: 124, startup: 0.15, active: 0.11, recovery: 0.23, kb: 210 },
          special: { name: 'Winged Key Conjure', nameZh: '失眠飛鑰', src: 'Hotel Insomnia', poem: 'A midnight key unlocks a room of floating dreams.', poemZh: '午夜飛鑰開啟失眠旅館的夢境之門。', spType: 'fast_proj', dmg: 12, color: '#fde047', glyph: '叉' },
          special2: { name: 'Diner Shadow Rise', nameZh: '餐館鬼影', src: 'The World Doesn\'t End', poem: 'The world doesn\'t end while the midnight diner glows.', poemZh: '只要午夜餐館還亮著燈，世界就並未終結。', spType: 'antiair_pillar', dmg: 13, color: '#94a3b8', glyph: '夢' },
          super: { name: 'The World Doesn\'t End', nameZh: '世界並未終結・午夜銀叉寓言', src: 'Fork / The World Doesn\'t End', poem: 'This strange thing must have crept right out of hell. It resembles a bird\'s foot worn around the cannibal\'s neck.', poemZh: '這奇異之物必是剛從地獄爬出：它形如鳥足，食人族戴在頸項上的那種。', superType: 'global_echo', dmg: 22, color: '#fde047' }
        },
        stage: {
          id: 'charles_simic_midnight_diner_corner', name: 'MIDNIGHT INSOMNIA DINER CORNER', nameZh: '失眠旅館・午夜超現實街角',
          hasArt: true,
          poet: 'CHARLES SIMIC 查爾斯·西米克', sky: ['#090d1a', '#1e293b', '#334155'], accent: '#fde047', floorCol: '#27272a',
          gimmickId: 'clockwork', gimmick: 'HOTEL INSOMNIA · 午夜寓言',
          lore: 'A quiet brick street corner and glowing empty midnight diner beneath an oversized surreal full moon.',
          loreZh: '碩大滿月懸掛下的紅磚午夜餐館街角，濕滑石板路上浮動著超現實暗影與微光。'
        }
      }
    ]
    });
  }
})();
