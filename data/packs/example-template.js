/* ============================================================================
   新詩人／新舞台／新招式擴充範本（複製此檔改名為 data/packs/pack-xxx.js 即可）
   步驟：
   1. 複製本檔並把 enabled 改為 true
   2. 填寫詩人資料、真實詩題招式、精準座標與舞台資料
   3. 放入對應圖片：assets/portraits/<id>.jpg、assets/sprites/<id>.png、assets/stages/<stageId>.jpg
   4. 在 index.html 的 pack-loader.js 下方加一行 <script src="data/packs/你的檔名.js"></script>
   5. 執行 node scripts/validate.mjs --bump 自動檢查並更新快取版本
   ============================================================================ */
(function () {
  'use strict';

  // (選用) 如需為新詩人自訂專屬大絕視覺，直接在此註冊，完全不用修改 engine.js：
  if (window.KOP_VFX) {
    window.KOP_VFX.registerSpecial('example_harbour_lantern', ({ base, f, m, projectiles, spawnPopup, sfx }) =>
      Object.assign(base, {
        startup: 0.12, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#ffd166', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (44 + idx * 18), y: f.y - 110 + k * 30,
              vx: (600 + idx * 40) * f.facing, vy: k * 25,
              dmg: Math.ceil(m.dmg * 0.45), r: 19, color: idx === 1 ? '#ffd700' : '#5ce1e6',
              glyph: m.glyph || '燈', owner: f, life: 1.75, spin: 14, moveObj: m
            });
          });
          sfx.orb();
        }
      })
    );

    window.KOP_VFX.registerSuper('example_moonlit_tide', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.85;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#ffd700', true);
        for (let k = 0; k < 7; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'swarm', x: f.x + dir * (40 + k * 34), y: 500 - (k % 3) * 55,
            vx: (540 + k * 45) * dir, vy: (k % 2 ? 1 : -1) * 70,
            dmg: 6, r: 20, color: k % 2 ? '#ffd700' : '#5ce1e6', glyph: '潮', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        ctx.strokeStyle = `rgba(92, 225, 230, ${0.8 * p})`;
        ctx.lineWidth = 7 * p;
        for (let w = 0; w < 3; w++) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 40) {
            const y = FLOOR - 80 - w * 40 + Math.sin(x * 0.015 + superFX.t * 6 + w) * 22;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
    });
  }

  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      packId: 'example-template',
      enabled: false, // 複製修改後改為 true 即自動載入

      // 新增獨立舞台（例如香港懷舊地圖）
      stages: [
        {
          id: 'hk_example_pier',
          name: 'KOWLOON FERRY PIER · 1980s',
          nameZh: '香港懷舊・九龍公眾碼頭',
          poet: 'HONG KONG 80s–90s · 香港懷舊舞台',
          region: 'eastasia',
          lore: 'Evening ferries gliding across Victoria Harbour under neon waterfront signs.',
          loreZh: '八十年代維港暮色與公眾碼頭渡輪燈影。'
        }
      ],

      // 新增詩人（含內嵌專屬舞台，自動綁定 homeStage）
      poets: [
        {
          id: 'example_poet_slug',
          name: 'EXAMPLE POET',
          fullName: 'EXAMPLE POET 示範詩人',
          nameZh: '示範詩人',
          country: 'HONG KONG',
          flag: '🇭🇰',
          years: '1980–',
          region: 'eastasia',       // eastasia | southasia | middleeast | europe | americas | africa | oceania | classics
          hallOfFame: false,        // 設為 true 會顯示金色邊框（無分數／數值加成）
          archetype: 'HONG KONG POET · 香港詩人',
          style: 'CITY & HARBOUR',
          accentCol: '#5ce1e6',
          geo: { lat: 22.32, lon: 114.17, placeZh: '香港', birth: 1980, death: null },
          faction: { primary: '香港本土', secondary: '都市抒情' },
          bioZh: '在此填寫經考據的中文詩人簡介（代表詩集、寫作脈絡與文學史位置）。',
          bio: 'Verified English literary biography covering major collections and poetic style.',
          knowledgeZh: '一則真實有趣的詩歌或生平小知識。',
          knowledge: 'A verified literary note or historical detail about the poet.',
          quote: {
            quoteZh: '填寫真實原詩句。',
            quoteEn: 'Authentic English verse or translation.',
            source: '〈真實詩題〉(年份)',
            langNote: '中文原作／英譯'
          },
          // 所有招式名稱必須使用真實詩題、詩集名或原詩短句，不可使用虛構格鬥詞
          moves: {
            light:    { nameZh: '真實詩題一', name: 'Real Poem Title 1', src: '〈真實詩題一〉', poemZh: '原詩句一', poem: 'Verse line 1' },
            heavy:    { nameZh: '真實詩題二', name: 'Real Poem Title 2', src: '〈真實詩題二〉', poemZh: '原詩句二', poem: 'Verse line 2' },
            special:  { nameZh: '真實詩題三', name: 'Real Poem Title 3', src: '〈真實詩題三〉', poemZh: '原詩句三', poem: 'Verse line 3', spType: 'example_harbour_lantern', glyph: '燈' },
            special2: { nameZh: '真實詩題四', name: 'Real Poem Title 4', src: '〈真實詩題四〉', poemZh: '原詩句四', poem: 'Verse line 4', spType: 'antiair_pillar', glyph: '夜' },
            super:    { nameZh: '代表長詩或詩集名', name: 'Signature Collection', src: '《代表詩集》', poemZh: '代表詩句', poem: 'Signature verse', superType: 'example_moonlit_tide' }
          },
          // 專屬舞台（可填寫與詩人來源地不同的真實地理 region，例如歐洲或美洲）
          stage: {
            id: 'example_poet_stage',
            name: 'HARBOUR PROMENADE',
            nameZh: '海濱長廊・夜燈',
            region: 'eastasia',
            lore: 'A quiet harbour promenade glowing after rain.',
            loreZh: '雨後燈影倒映的海濱長廊。'
          }
        }
      ]
    });
  }
})();
