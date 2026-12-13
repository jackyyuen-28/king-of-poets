// King of Poets — Runtime Character Deduplicator
// 自動檢測 window.POETS 中的重複角色（包括遊戲原版的「阿馬拉爾」與「葉輝」及任何重疊 slug/nameCn），保留資料較完整的一筆並移除較差的一筆。
(function () {
  function scorePoet(p) {
    if (!p || typeof p !== "object") return -1;
    let s = 0;
    const slug = p.slug || p.id || "";
    const detail = (window.POET_DETAILS && window.POET_DETAILS[slug]) || p;
    const quote = (window.POET_QUOTES && window.POET_QUOTES[slug]) || p.quote;
    if (detail.bio && String(detail.bio).trim().length > 10) s += 3;
    if (Array.isArray(detail.moves) && detail.moves.length >= 5) s += 3;
    else if (Array.isArray(detail.moves) && detail.moves.length > 0) s += 1;
    if (quote && (quote.orig || quote.cn || String(quote).trim().length > 5)) s += 2;
    if (p.portrait) s += 1;
    if (p.sprite) s += 1;
    if (p.stageId) s += 1;
    if (window.POET_GEO && window.POET_GEO[slug]) s += 1;
    if (detail.mbti) s += 0.5;
    if (detail.zodiac) s += 0.5;
    return s;
  }

  function dedupPoetsList(list) {
    if (!Array.isArray(list)) return { list, removed: [] };
    const seenByKey = new Map();
    const removed = [];
    const kept = [];

    for (const p of list) {
      const key = (p.nameCn || p.slug || p.displayName || "").trim();
      if (!key) { kept.push(p); continue; }
      if (!seenByKey.has(key)) {
        seenByKey.set(key, kept.length);
        kept.push(p);
      } else {
        const idx = seenByKey.get(key);
        const existing = kept[idx];
        if (scorePoet(p) > scorePoet(existing)) {
          removed.push(existing);
          kept[idx] = p;
        } else {
          removed.push(p);
        }
      }
    }
    return { list: kept, removed };
  }

  if (Array.isArray(window.POETS)) {
    const res = dedupPoetsList(window.POETS);
    window.POETS.length = 0;
    window.POETS.push(...res.list);
    window.POETS_DEDUP_REMOVED = res.removed;
    if (res.removed.length > 0) {
      console.info("[King of Poets Dedup] Removed weaker duplicates:", res.removed.map(x => x.nameCn || x.slug));
    }
  }
})();
