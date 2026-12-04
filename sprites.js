/* ============================================================================
   THE KING OF POETS — HD CHARACTER PORTRAITS, ARTICULATED SPRITES & PROPS
   ============================================================================ */
'use strict';

window.POET_SPRITES = (function(){

  function drawLimb(ctx, x1, y1, x2, y2, w1, w2, fill, shade){
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const nx = -Math.sin(ang), ny = Math.cos(ang);
    ctx.beginPath();
    ctx.moveTo(x1 + nx*w1, y1 + ny*w1);
    ctx.lineTo(x2 + nx*w2, y2 + ny*w2);
    ctx.lineTo(x2 - nx*w2, y2 - ny*w2);
    ctx.lineTo(x1 - nx*w1, y1 - ny*w1);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    if(shade){
      ctx.beginPath();
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.lineTo(x2 - nx*w2, y2 - ny*w2);
      ctx.lineTo(x1 - nx*w1, y1 - ny*w1);
      ctx.closePath();
      ctx.fillStyle = shade;
      ctx.fill();
    }

    ctx.strokeStyle = '#09070f';
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x1 + nx*w1, y1 + ny*w1);
    ctx.lineTo(x2 + nx*w2, y2 + ny*w2);
    ctx.lineTo(x2 - nx*w2, y2 - ny*w2);
    ctx.lineTo(x1 - nx*w1, y1 - ny*w1);
    ctx.closePath();
    ctx.stroke();
  }

  function drawHairAndHat(ctx, c, headX, headY, R, isPortrait){
    ctx.save();
    ctx.translate(headX, headY);
    const hs = c.hairStyle;

    // Back hair for long/flowing/bob (drawn BEFORE face on portraits? Wait: hair is called after face, so keep bangs above eyes and side locks outside face!)
    if(hs === 'flowing'){
      ctx.fillStyle = c.hair;
      ctx.strokeStyle = '#09070f'; ctx.lineWidth = 2;
      // Left & Right side locks framing face without covering eyes
      ctx.beginPath();
      ctx.moveTo(-R*0.92, -R*0.75);
      ctx.quadraticCurveTo(-R*1.45, R*0.3, -R*1.12, R*1.65);
      ctx.lineTo(-R*0.78, R*1.65);
      ctx.quadraticCurveTo(-R*0.96, R*0.4, -R*0.84, -R*0.45);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(R*0.92, -R*0.75);
      ctx.quadraticCurveTo(R*1.45, R*0.3, R*1.12, R*1.65);
      ctx.lineTo(R*0.78, R*1.65);
      ctx.quadraticCurveTo(R*0.96, R*0.4, R*0.84, -R*0.45);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if(hs === 'bob'){
      ctx.fillStyle = c.hair;
      ctx.strokeStyle = '#09070f'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-R*0.96, -R*0.7);
      ctx.quadraticCurveTo(-R*1.28, R*0.2, -R*1.05, R*0.95);
      ctx.lineTo(-R*0.78, R*0.85);
      ctx.lineTo(-R*0.84, -R*0.45);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(R*0.96, -R*0.7);
      ctx.quadraticCurveTo(R*1.28, R*0.2, R*1.05, R*0.95);
      ctx.lineTo(R*0.78, R*0.85);
      ctx.lineTo(R*0.84, -R*0.45);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Crown / Top Hair (stays strictly above brow line -R*0.48 so eyes are always crisp & expressive!)
    ctx.fillStyle = c.hair;
    ctx.strokeStyle = '#09070f';
    ctx.lineWidth = 2.2;

    if(hs === 'wildcurl'){
      for(let i=-3; i<=3; i++){
        ctx.beginPath();
        ctx.arc(i*R*0.28, -R*0.96 + Math.abs(i)*2.5, R*0.36, 0, Math.PI*2);
        ctx.fill(); ctx.stroke();
      }
    } else if(hs === 'bun'){
      ctx.beginPath(); ctx.arc(-R*0.65, -R*1.12, R*0.40, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-R*0.98, -R*0.46);
      ctx.quadraticCurveTo(-R*0.9, -R*1.22, 0, -R*1.20);
      ctx.quadraticCurveTo(R*0.9, -R*1.22, R*0.98, -R*0.46);
      ctx.quadraticCurveTo(0, -R*0.78, -R*0.98, -R*0.46);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-R*1.0, -R*0.42);
      ctx.quadraticCurveTo(-R*0.92, -R*1.22, 0, -R*1.20);
      ctx.quadraticCurveTo(R*0.95, -R*1.20, R*1.0, -R*0.42);
      ctx.quadraticCurveTo(R*0.35, -R*0.76, -R*0.25, -R*0.66);
      ctx.quadraticCurveTo(-R*0.65, -R*0.62, -R*1.0, -R*0.42);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Hats / Headwear
    if(hs === 'beret'){
      ctx.fillStyle = '#141824';
      ctx.beginPath(); ctx.ellipse(-R*0.1, -R*0.95, R*1.22, R*0.44, -0.15, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c.accentCol; ctx.fillRect(-2, -R*1.42, 4, 6);
    } else if(hs === 'flatcap'){
      ctx.fillStyle = '#4f3a27';
      ctx.beginPath(); ctx.ellipse(R*0.08, -R*0.85, R*1.18, R*0.42, 0.05, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#2e2115'; ctx.fillRect(0, -R*0.72, R*1.25, R*0.2);
    } else if(hs === 'turban'){
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.ellipse(0, -R*0.85, R*1.15, R*0.62, -0.05, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = c.topCol; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-R*0.9, -R*0.85); ctx.quadraticCurveTo(0, -R*0.55, R*0.9, -R*0.85); ctx.stroke();
    } else if(hs === 'keffiyeh'){
      ctx.fillStyle = '#f2efe6';
      ctx.strokeStyle = '#09070f'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-R*1.12, R*1.15);
      ctx.lineTo(-R*1.12, -R*0.42);
      ctx.quadraticCurveTo(-R*1.0, -R*1.25, 0, -R*1.22);
      ctx.quadraticCurveTo(R*1.0, -R*1.25, R*1.12, -R*0.42);
      ctx.lineTo(R*1.12, R*1.15);
      ctx.lineTo(R*0.85, R*1.15);
      ctx.lineTo(R*0.86, -R*0.58);
      ctx.quadraticCurveTo(0, -R*0.75, -R*0.86, -R*0.58);
      ctx.lineTo(-R*0.85, R*1.15);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#18181f';
      ctx.fillRect(-R*1.08, -R*0.98, R*2.16, R*0.22);
    } else if(hs === 'headband'){
      ctx.fillStyle = c.accentCol;
      ctx.fillRect(-R*1.05, -R*0.82, R*2.1, R*0.26);
      ctx.strokeRect(-R*1.05, -R*0.82, R*2.1, R*0.26);
    }

    // Glasses
    if(c.glasses){
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = isPortrait ? 2.6 : 1.8;
      ctx.fillStyle = 'rgba(180, 235, 255, 0.22)';
      ctx.beginPath(); ctx.arc(-R*0.32, -R*0.12, R*0.26, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(R*0.38, -R*0.12, R*0.26, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-R*0.06, -R*0.12); ctx.lineTo(R*0.12, -R*0.12); ctx.stroke();
    }
    ctx.restore();
  }

  function drawPortrait(ctx, c, x, y, w, h, flip, expr){
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();

    // Rich dynamic portrait backdrop
    const bg = ctx.createLinearGradient(x, y, x + w, y + h);
    bg.addColorStop(0, '#0c1328');
    bg.addColorStop(0.6, c.topCol);
    bg.addColorStop(1, '#080b18');
    ctx.fillStyle = bg; ctx.fillRect(x, y, w, h);

    // Subtle poetic aura circle behind head
    ctx.fillStyle = c.accentCol;
    ctx.globalAlpha = 0.22;
    ctx.beginPath(); ctx.arc(x + w*0.5, y + h*0.42, w*0.42, 0, Math.PI*2); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.translate(x + w*0.5, y + h*0.54);
    if(flip) ctx.scale(-1, 1);
    const s = Math.min(w, h) / 110;
    ctx.scale(s, s);

    // Shoulders & Cultural Attire
    ctx.fillStyle = c.topCol;
    ctx.strokeStyle = '#09070f'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-48, 55); ctx.lineTo(-36, 12); ctx.quadraticCurveTo(0, 2, 36, 12); ctx.lineTo(48, 55);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Collar / Scarf / Hanbok V-neck
    ctx.fillStyle = c.outfit === 'hanbok' ? '#ffffff' : c.accentCol;
    ctx.beginPath(); ctx.moveTo(-16, 12); ctx.lineTo(0, 34); ctx.lineTo(16, 12); ctx.closePath(); ctx.fill();

    // Neck
    ctx.fillStyle = c.skin;
    ctx.fillRect(-10, -4, 20, 22);

    // Jaw & Head
    ctx.beginPath();
    ctx.moveTo(-23, -34); ctx.lineTo(-22, -4); ctx.quadraticCurveTo(-20, 12, 0, 15);
    ctx.quadraticCurveTo(20, 12, 22, -4); ctx.lineTo(23, -34);
    ctx.quadraticCurveTo(0, -44, -23, -34);
    ctx.closePath();
    ctx.fillStyle = c.skin; ctx.fill();
    ctx.stroke();

    // Cheek shadow
    ctx.fillStyle = 'rgba(90, 35, 15, 0.22)';
    ctx.beginPath(); ctx.moveTo(-22, -32); ctx.lineTo(-6, -32); ctx.lineTo(-9, 12); ctx.lineTo(-22, -4); ctx.closePath(); ctx.fill();

    // Expressive Eyes & Brows
    const fierce = expr === 'attack' || expr === 'super';
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-9, -15, 6.5, fierce ? 3.5 : 4.2, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10, -15, 6.5, fierce ? 3.5 : 4.2, 0, 0, Math.PI*2); ctx.fill();

    ctx.fillStyle = c.id === 'borges' ? '#8d99ae' : (c.eyeCol || '#1a151c');
    ctx.beginPath(); ctx.arc(-8, -15, 3.4, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(11, -15, 3.4, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-9, -17, 2, 2); ctx.fillRect(10, -17, 2, 2);

    // Brows
    ctx.strokeStyle = c.hair; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-17, fierce ? -22 : -21); ctx.lineTo(-3, fierce ? -19 : -21);
    ctx.moveTo(4, fierce ? -19 : -21); ctx.lineTo(18, fierce ? -22 : -21);
    ctx.stroke();

    // Facial hair
    if(c.facial === 'beard'){
      ctx.fillStyle = c.hair;
      ctx.beginPath(); ctx.moveTo(-20, -2); ctx.quadraticCurveTo(0, 26, 20, -2); ctx.lineTo(14, 18); ctx.lineTo(-14, 18); ctx.closePath(); ctx.fill();
    } else if(c.facial === 'stache'){
      ctx.fillStyle = c.hair;
      ctx.beginPath(); ctx.ellipse(1, -2, 11, 3.2, 0, 0, Math.PI*2); ctx.fill();
    }

    // Mouth
    ctx.fillStyle = '#752b2b';
    if(fierce){
      ctx.fillRect(-5, 3, 12, 5);
      ctx.fillStyle = '#fff'; ctx.fillRect(-4, 3, 10, 2);
    } else {
      ctx.fillRect(-4, 4, 10, 2.5);
    }

    drawHairAndHat(ctx, c, 0, -14, 24, true);

    // Rim lighting
    ctx.strokeStyle = c.accentCol; ctx.lineWidth = 2; ctx.globalAlpha = 0.6;
    ctx.beginPath(); ctx.arc(0, -14, 25, -0.6, 0.7); ctx.stroke();
    ctx.restore();
  }

  function drawWeaponProp(ctx, c, hx, hy, time){
    ctx.save();
    ctx.translate(hx, hy);
    const p = c.prop;
    ctx.strokeStyle = '#09070f'; ctx.lineWidth = 2;

    if(p === 'pen' || p === 'quill'){
      ctx.rotate(-0.5);
      ctx.fillStyle = c.id === 'neruda' ? '#2ec4b6' : '#ffd166';
      ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-5, -34); ctx.lineTo(0, -46); ctx.lineTo(5, -34); ctx.lineTo(3, 0); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillRect(-1, -46, 2, 10);
    } else if(p === 'spade' || p === 'oar'){
      ctx.rotate(-0.4);
      ctx.fillStyle = '#6e4726'; ctx.fillRect(-3, -44, 6, 86); ctx.strokeRect(-3, -44, 6, 86);
      ctx.fillStyle = p === 'spade' ? '#9ea7b3' : '#d4a373';
      ctx.beginPath(); ctx.moveTo(-12, -44); ctx.lineTo(12, -44); ctx.lineTo(8, -72); ctx.lineTo(-8, -72); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'scissors'){
      ctx.rotate(-0.3);
      ctx.fillStyle = '#d9e2ec';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-8, -36); ctx.lineTo(0, -28); ctx.lineTo(8, -36); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(-6, 7, 6, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(6, 7, 6, 0, Math.PI*2); ctx.stroke();
    } else if(p === 'sunstone' || p === 'planet' || p === 'aleph'){
      ctx.rotate(time * 2.5);
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.arc(0, -14, 14, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, -14, 22, 6, 0.4, 0, Math.PI*2); ctx.stroke();
    } else if(p === 'mic' || p === 'lantern' || p === 'laurel'){
      ctx.fillStyle = '#ffd166'; ctx.fillRect(-3, -24, 6, 26);
      ctx.beginPath(); ctx.arc(0, -28, 9, 0, Math.PI*2); ctx.fill(); ctx.stroke();
    } else if(p === 'sax'){
      ctx.fillStyle = '#f4a261';
      ctx.beginPath(); ctx.moveTo(-4, -26); ctx.lineTo(4, -26); ctx.lineTo(12, 8); ctx.lineTo(-2, 12); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'olive' || p === 'snowbranch' || p === 'ironrose' || p === 'iris'){
      ctx.rotate(-0.35);
      ctx.strokeStyle = '#5c4028'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, -34); ctx.stroke();
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.arc(0, -36, 9, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-7, -20, 6, 3, -0.5, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(7, -14, 6, 3, 0.5, 0, Math.PI*2); ctx.fill();
    } else if(p === 'crystal' || p === 'microscope'){
      ctx.fillStyle = '#9bf6ff';
      ctx.beginPath(); ctx.moveTo(0, -38); ctx.lineTo(10, -16); ctx.lineTo(0, 6); ctx.lineTo(-10, -16); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'origami' || p === 'butterfly' || p === 'crow'){
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(-16, -26); ctx.lineTo(-4, -6); ctx.lineTo(16, -26); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'volcano_wing'){
      ctx.fillStyle = '#ff4d4d';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-26, -34); ctx.lineTo(-6, -18); ctx.lineTo(-20, -44); ctx.lineTo(4, -10); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if(p === 'harmonium' || p === 'typewriter'){
      ctx.fillStyle = '#33293a'; ctx.fillRect(-14, -16, 28, 16); ctx.strokeRect(-14, -16, 28, 16);
      ctx.fillStyle = '#f5f2eb'; ctx.fillRect(-10, -13, 20, 5);
    } else {
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.arc(0, -14, 8, 0, Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }

  function drawCompanion(ctx, c, x, y, facing, time){
    if(!c.companion || c.companion === 'none') return;
    ctx.save();
    if(c.companion === 'cat'){
      const cx = x - facing * 58, cy = y - 2;
      ctx.fillStyle = '#11111a';
      ctx.fillRect(cx-14, cy-18, 26, 14);
      ctx.beginPath(); ctx.arc(cx + facing*14, cy-20, 8, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + facing*16, cy-22, 2, 0, Math.PI*2); ctx.stroke();
      ctx.strokeStyle = '#11111a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - facing*14, cy-14); ctx.quadraticCurveTo(cx - facing*26, cy-32 + Math.sin(time*7)*6, cx - facing*18, cy-38); ctx.stroke();
    } else if(c.companion === 'butterfly' || c.companion === 'bees' || c.companion === 'crane' || c.companion === 'bird'){
      for(let i=0; i<3; i++){
        const bx = x + Math.cos(time*3.2 + i*2.1) * 52;
        const by = y - 135 + Math.sin(time*4.5 + i*1.7) * 26;
        ctx.fillStyle = c.accentCol;
        ctx.beginPath();
        ctx.ellipse(bx-4, by, 6, 3.5, Math.sin(time*18+i)*0.5, 0, Math.PI*2);
        ctx.ellipse(bx+4, by, 6, 3.5, -Math.sin(time*18+i)*0.5, 0, Math.PI*2);
        ctx.fill();
      }
    } else if(c.companion === 'crow'){
      const bx = x - facing * 48 + Math.sin(time*2.6)*14;
      const by = y - 155 + Math.cos(time*3.4)*10;
      ctx.fillStyle = '#14101c';
      ctx.beginPath(); ctx.ellipse(bx, by, 14, 7, 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(bx-20, by-8+Math.sin(time*14)*6); ctx.lineTo(bx, by); ctx.lineTo(bx+20, by-8+Math.sin(time*14)*6); ctx.strokeStyle='#14101c'; ctx.lineWidth=4; ctx.stroke();
    } else if(c.companion === 'tiger'){
      ctx.globalAlpha = 0.55 + 0.2*Math.sin(time*4);
      const tx = x - facing * 66, ty = y - 42 + Math.sin(time*2.5)*6;
      ctx.fillStyle = '#ff9f1c';
      ctx.beginPath(); ctx.ellipse(tx, ty, 24, 13, 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(tx + facing*22, ty-8, 11, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = '#1c1208'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(tx-8, ty-10); ctx.lineTo(tx-6, ty+8); ctx.moveTo(tx+4, ty-11); ctx.lineTo(tx+6, ty+8); ctx.stroke();
    }
    ctx.restore();
  }

  function drawFighter(ctx, f, time, floorY){
    const c = f.char;
    const x = f.x, y = f.y;

    // Ground shadow
    const airRatio = Math.max(0.35, 1 - (floorY - y) / 360);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath(); ctx.ellipse(x, floorY + 5, 36 * airRatio, 10 * airRatio, 0, 0, Math.PI*2); ctx.fill();

    // Afterimage ghost trail (dashes / EX / buffs)
    for(const tr of f.trail){
      ctx.save();
      ctx.globalAlpha = tr.t * 1.4;
      ctx.fillStyle = c.accentCol;
      ctx.beginPath(); ctx.roundRect(tr.x - 22, tr.y - 148, 44, 146, 12); ctx.fill();
      ctx.restore();
    }

    // Active Aura Buff Ring
    if(f.buffTime > 0 || f.counter > 0 || f.enjabGlow > 0){
      ctx.save();
      ctx.strokeStyle = f.counter > 0 ? '#ffd166' : (f.buffColor || c.accentCol);
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.55 + 0.35*Math.sin(time*14);
      ctx.beginPath(); ctx.ellipse(x, y - 75, 44, 82, 0, 0, Math.PI*2); ctx.stroke();
      ctx.restore();
    }

    // Companion
    if(f.state !== 'ko') drawCompanion(ctx, c, x, y, f.facing, time);

    ctx.save();
    ctx.translate(x, y);

    if(f.state === 'ko'){
      ctx.rotate(f.facing * -1.48);
      ctx.translate(-22, -26);
    } else if(f.rollT > 0){
      ctx.translate(0, -52);
      ctx.rotate(f.facing * (0.34 - f.rollT) * 20);
      ctx.translate(0, 52);
    } else if(f.hitstun > 0){
      ctx.rotate(f.facing * -0.14);
    }

    ctx.scale(f.facing, 1);

    const t = f.anim;
    const walking = f.state === 'walk';
    const crouch = (f.crouching || f.blocking) ? 26 : 0;
    const bob = walking ? Math.abs(Math.sin(t*12))*5 : Math.sin(t*4.2)*3;
    const stride = walking ? Math.sin(t*12)*24 : (!f.onGround ? 14 : 0);

    let atkReach = 0, atkLift = 0, kickReach = 0, sweepExtend = 0;
    if(f.attack){
      const a = f.attack;
      if(a.t < a.startup + a.active + 0.08){
        if(a.kind === 'sweep'){ sweepExtend = 48; }
        else if(a.kind === 'heavy'){ kickReach = 40; atkReach = 24; atkLift = -14; }
        else if(a.kind === 'throw'){ atkReach = 34; atkLift = -18; }
        else if(a.kind === 'special' || a.kind === 'special2'){ atkReach = 36; atkLift = -24; }
        else { atkReach = 34; atkLift = -4; }
      }
    }

    const hipY  = -68 + bob + crouch*0.7;
    const shoY  = -120 + bob + crouch;
    const headY = -145 + bob + crouch;

    // Flowing Long Coat / Hanbok / Shawl back tail
    if(c.outfit === 'longcoat' || c.outfit === 'trench' || c.outfit === 'hanbok' || c.outfit === 'shawl'){
      const wave = Math.sin(t*7)*9 + (walking ? -12 : 0);
      ctx.fillStyle = c.topCol;
      ctx.strokeStyle = '#09070f'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-14, hipY - 8);
      ctx.lineTo(-34 + wave, -16);
      ctx.lineTo(-2 + wave*0.5, -14);
      ctx.lineTo(8, hipY);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // Back Leg
    const bHipX = -9, bKneeX = -16 - stride*0.5, bKneeY = -36 + crouch*0.45;
    const bFootX = -20 - stride, bFootY = -5;
    drawLimb(ctx, bHipX, hipY, bKneeX, bKneeY, 12, 10, c.pantsCol, 'rgba(0,0,0,0.28)');
    drawLimb(ctx, bKneeX, bKneeY, bFootX, bFootY, 10, 8, c.pantsCol, 'rgba(0,0,0,0.32)');
    ctx.fillStyle = '#14101c'; ctx.beginPath(); ctx.roundRect(bFootX-10, bFootY-6, 22, 9, 3); ctx.fill();

    // Front Leg (with Kick or Low Sweep extension)
    const fHipX = 9;
    const fKneeX = 16 + stride*0.5 + kickReach*0.45 + sweepExtend*0.5;
    const fKneeY = -36 + crouch*0.45 - kickReach*0.45 + sweepExtend*0.35;
    const fFootX = 20 + stride + kickReach + sweepExtend;
    const fFootY = -5 - kickReach*0.8 + sweepExtend*0.05;
    drawLimb(ctx, fHipX, hipY, fKneeX, fKneeY, 12.5, 10.5, c.pantsCol, 'rgba(0,0,0,0.16)');
    drawLimb(ctx, fKneeX, fKneeY, fFootX, fFootY, 10.5, 8.5, c.pantsCol, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = '#14101c'; ctx.beginPath(); ctx.roundRect(fFootX-8, fFootY-6, 24, 9, 3); ctx.fill();

    // Back Arm
    drawLimb(ctx, -14, shoY+6, -22, shoY+24, 8.5, 7, c.topCol, 'rgba(0,0,0,0.32)');
    drawLimb(ctx, -22, shoY+24, -10, shoY+16, 7, 5.5, c.skin, 'rgba(80,30,15,0.25)');

    // Torso
    ctx.beginPath();
    ctx.moveTo(-20, shoY); ctx.lineTo(20, shoY);
    ctx.lineTo(15, hipY); ctx.lineTo(-15, hipY);
    ctx.closePath();
    ctx.fillStyle = c.topCol; ctx.fill();
    ctx.strokeStyle = '#09070f'; ctx.lineWidth = 2.6; ctx.stroke();

    // Collar / Tie / Sash / Accent
    ctx.fillStyle = c.outfit === 'brawler' ? c.skin : '#f5f2eb';
    ctx.beginPath(); ctx.moveTo(-8, shoY); ctx.lineTo(0, shoY+24); ctx.lineTo(10, shoY); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.accentCol;
    ctx.fillRect(-16, hipY-5, 32, 7);

    // Head
    ctx.fillStyle = c.skin;
    ctx.strokeStyle = '#09070f'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(3, headY, 14, 0, Math.PI*2); ctx.fill(); ctx.stroke();

    // Eyes
    ctx.fillStyle = '#ffffff'; ctx.fillRect(6, headY-4, 7, 4);
    ctx.fillStyle = '#11111a'; ctx.fillRect(10, headY-4, 3.5, 4);
    if(c.facial === 'stache'){ ctx.fillStyle = c.hair; ctx.fillRect(6, headY+3, 8, 3); }
    else if(c.facial === 'beard'){ ctx.fillStyle = c.hair; ctx.beginPath(); ctx.arc(3, headY+5, 11, 0, Math.PI); ctx.fill(); }

    drawHairAndHat(ctx, c, 2, headY, 14.5, false);

    // Front Arm + Held Weapon / Literary Prop
    const fShoX = 11;
    const fElbX = (f.blocking ? 16 : 9) + atkReach*0.45;
    const fElbY = shoY + (f.blocking ? 6 : 22) + atkLift*0.5;
    const fHandX = (f.blocking ? 22 : 24) + atkReach;
    const fHandY = shoY + (f.blocking ? -6 : 14) + atkLift;

    drawLimb(ctx, fShoX, shoY+6, fElbX, fElbY, 9, 7.5, c.outfit==='brawler' ? c.skin : c.topCol, 'rgba(0,0,0,0.2)');
    drawLimb(ctx, fElbX, fElbY, fHandX, fHandY, 7.5, 6, c.skin, 'rgba(80,30,15,0.2)');
    ctx.fillStyle = c.skin; ctx.beginPath(); ctx.arc(fHandX, fHandY, 5.5, 0, Math.PI*2); ctx.fill();

    // Signature Literary Prop in Hand
    if(f.state !== 'ko') drawWeaponProp(ctx, c, fHandX + 4, fHandY, time);

    // Block Guard Shield Visual
    if(f.blocking){
      ctx.strokeStyle = '#5ce1e6';
      ctx.fillStyle = 'rgba(92, 225, 230, 0.22)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(24, shoY + 12, 34, -1.1, 1.1);
      ctx.stroke(); ctx.fill();
    }

    // Melee Attack Slash Smear Arc
    if(f.attack && (f.attack.melee || f.attack.kind==='sweep') && f.attack.fired && f.attack.t < f.attack.startup + f.attack.active + 0.04){
      ctx.strokeStyle = c.accentCol;
      ctx.lineWidth = f.attack.kind === 'heavy' || f.attack.kind === 'sweep' ? 11 : 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if(f.attack.kind === 'sweep'){
        ctx.arc(28, -24, 62, -0.3, 0.7);
      } else {
        ctx.arc(16, -92, f.attack.kind === 'heavy' ? 78 : 60, -0.75, 0.75);
      }
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    ctx.restore();
  }

  return { drawPortrait, drawFighter };
})();
