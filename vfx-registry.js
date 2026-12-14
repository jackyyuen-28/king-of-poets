/* ============================================================================
   THE KING OF POETS — MODULAR VFX & MOVE REGISTRY
   Register custom Special & MAX Super animations without editing engine.js!
   ============================================================================ */
(function () {
  'use strict';
  const specials = Object.create(null);
  const supers = Object.create(null);

  function registerSpecial(key, builderFn) {
    if (key && typeof builderFn === 'function') specials[key] = builderFn;
  }

  function registerSuper(key, def) {
    if (key && def && typeof def === 'object') supers[key] = def;
  }

  function buildSpecial(key, env) {
    const fn = specials[key];
    return fn ? fn(env) : null;
  }

  function fireSuper(key, env) {
    const def = supers[key];
    if (def && typeof def.execute === 'function') {
      def.execute(env);
      return true;
    }
    return false;
  }

  function drawSuper(key, env) {
    const def = supers[key];
    if (def && typeof def.draw === 'function') {
      def.draw(env);
      return true;
    }
    return false;
  }

  window.KOP_VFX = {
    registerSpecial,
    registerSuper,
    buildSpecial,
    fireSuper,
    drawSuper,
    hasSpecial: key => !!specials[key],
    hasSuper: key => !!supers[key]
  };
})();
