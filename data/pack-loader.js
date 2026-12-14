/* ============================================================================
   THE KING OF POETS — ZERO-REGRESSION EXPANSION PACK LOADER
   Add new poets & stages in data/packs/<your-pack>.js without touching data.js!
   ============================================================================ */
(function () {
  'use strict';
  const queue = [];

  function registerPack(pack) {
    if (!pack || pack.enabled === false) return;
    queue.push(pack);
  }

  function normalizeMoves(poet) {
    if (!poet.moves) return;
    const defaults = {
      light:    { dmg: 6,  range: 105, startup: 0.06, active: 0.08, recovery: 0.11, kb: 70,  label: 'light attack',  labelZh: '輕擊' },
      heavy:    { dmg: 14, range: 128, startup: 0.15, active: 0.11, recovery: 0.23, kb: 220, label: 'heavy attack',  labelZh: '重擊' },
      special:  { dmg: 12, spType: 'fast_proj', glyph: '詩', label: 'first special',  labelZh: '特技一' },
      special2: { dmg: 13, spType: 'antiair_pillar', glyph: '韻', label: 'second special', labelZh: '特技二' },
      super:    { dmg: 22, superType: 'global_echo', label: 'MAX Super', labelZh: 'MAX 超必殺' }
    };
    Object.keys(defaults).forEach(k => {
      const m = poet.moves[k];
      if (!m) return;
      const d = defaults[k];
      Object.keys(d).forEach(prop => {
        if (prop === 'label' || prop === 'labelZh') return;
        if (m[prop] === undefined) m[prop] = d[prop];
      });
      if (!m.color) m.color = poet.accentCol || '#ffd166';
      if (!m.explanation && m.poem) m.explanation = `${m.poem} (${d.label}, ${m.dmg} dmg)`;
      if (!m.explanationZh && m.poemZh) m.explanationZh = `${m.poemZh}（${d.labelZh} · 傷害 ${m.dmg}）`;
      if (!m.quoteStatus) m.quoteStatus = 'authentic-verse';
      if (m.quoteStatusZh === undefined) m.quoteStatusZh = '';
    });
  }

  function apply(CHARS, STAGES) {
    const charIds = new Set(CHARS.map(c => c.id));
    const stageIdxById = new Map(STAGES.map((s, i) => [s.id, i]));

    queue.forEach(pack => {
      // 1. Standalone stages
      if (Array.isArray(pack.stages)) {
        pack.stages.forEach(stg => {
          if (!stg || !stg.id) return;
          if (stageIdxById.has(stg.id)) {
            console.warn('[KOP_PACKS] Skipped duplicate stage id:', stg.id);
            return;
          }
          const copy = Object.assign({
            hidden: false,
            region: 'eastasia',
            sky: ['#141e30', '#243b55', '#5ce1e6'],
            accent: '#ffd166',
            floorCol: '#2a3346',
            gimmickId: 'tide',
            gimmick: 'POETIC RESONANCE · 詩意共鳴',
            education: stg.lore || '',
            educationZh: stg.loreZh || ''
          }, stg);
          stageIdxById.set(copy.id, STAGES.length);
          STAGES.push(copy);
        });
      }

      // 2. Poets (with optional inline stage)
      if (Array.isArray(pack.poets)) {
        pack.poets.forEach(raw => {
          if (!raw || !raw.id) return;
          if (charIds.has(raw.id)) {
            console.warn('[KOP_PACKS] Skipped duplicate poet id:', raw.id);
            return;
          }
          const poet = Object.assign({
            era: 'modern',
            movement: 'contemporary',
            topCol: '#264653',
            accentCol: '#ffd166',
            pantsCol: '#1a202c',
            skin: '#e8c4a2',
            hair: '#1c1c1c',
            eyeCol: '#221c18',
            outfit: 'academic',
            hairStyle: 'short',
            glasses: false,
            facial: 'none',
            prop: 'pen',
            companion: 'none',
            pitch: 1.0,
            stats: [4, 4, 4, 4],
            hallOfFame: false
          }, raw);

          // Inline stage binding by ID (no manual array index!)
          if (poet.stage && poet.stage.id) {
            const stg = Object.assign({
              poetId: poet.id,
              poet: `${poet.fullName || poet.name} ${poet.nameZh || ''}`.trim(),
              hidden: false,
              region: poet.stage.region || poet.region || 'eastasia',
              sky: ['#162238', '#2a3f5f', '#7098b8'],
              accent: poet.accentCol || '#ffd166',
              floorCol: '#2c3548',
              gimmickId: 'tide',
              gimmick: 'POETIC RESONANCE · 詩意共鳴',
              education: poet.stage.lore || '',
              educationZh: poet.stage.loreZh || ''
            }, poet.stage);
            if (!stageIdxById.has(stg.id)) {
              stageIdxById.set(stg.id, STAGES.length);
              STAGES.push(stg);
            }
            poet.homeStage = stageIdxById.get(stg.id);
            delete poet.stage;
          } else if (typeof poet.homeStageId === 'string' && stageIdxById.has(poet.homeStageId)) {
            poet.homeStage = stageIdxById.get(poet.homeStageId);
          } else if (typeof poet.homeStage !== 'number') {
            poet.homeStage = 0;
          }

          poet.education = poet.knowledge || '';
          poet.educationZh = poet.knowledgeZh || '';
          normalizeMoves(poet);

          // Also register into POET_FACTIONS / POET_QUOTES if provided inline
          if (poet.faction && window.POET_FACTIONS) window.POET_FACTIONS[poet.id] = poet.faction;
          if (poet.quote && window.POET_QUOTES) window.POET_QUOTES[poet.id] = poet.quote;

          charIds.add(poet.id);
          CHARS.push(poet);
        });
      }
    });
  }

  function getPortraitIds() {
    const ids = [];
    queue.forEach(p => (p.poets || []).forEach(c => { if (c && c.id && c.hasPortrait) ids.push(c.id); }));
    return ids;
  }
  function getSpriteIds() {
    const ids = [];
    queue.forEach(p => (p.poets || []).forEach(c => { if (c && c.id && c.hasSprite) ids.push(c.id); }));
    return ids;
  }
  function getStageArtIds() {
    const ids = [];
    queue.forEach(p => {
      (p.stages || []).forEach(s => { if (s && s.id && s.hasArt) ids.push(s.id); });
      (p.poets || []).forEach(c => { if (c && c.stage && c.stage.id && c.stage.hasArt) ids.push(c.stage.id); });
    });
    return ids;
  }

  window.KOP_PACKS = { registerPack, apply, getPortraitIds, getSpriteIds, getStageArtIds, list: () => queue.slice() };
})();
