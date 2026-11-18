/* Independently authored teaching model. No market records or external inputs. */
(function () {
  "use strict";
  function syntheticSteps(length) {
    let state = 628719;
    function uniform() {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    }
    return Array.from({length}, (_, i) => {
      const regime = Math.sin(i / 7) * 16;
      return {edge: 17 + regime + (uniform() - .5) * 160,
              absence: uniform(), latencyLoad: .4 + uniform() * 1.2};
    });
  }
  function simulate(options) {
    const steps = syntheticSteps(84);
    const path = [100], reference = [100];
    let skipped = 0, maxDrawdown = 0, peak = 100;
    const fraction = options.size / 100;
    for (const step of steps) {
      const previous = path.at(-1), ideal = reference.at(-1);
      const capital = options.mode === "compound" ? previous : 100;
      const referenceCapital = options.mode === "compound" ? ideal : 100;
      const delay = options.latency / 38 * step.latencyLoad;
      const missed = step.absence < options.missing / 100;
      if (missed) skipped++;
      const basisPoints = step.edge - options.cost - options.slippage - delay;
      const next = previous + (missed ? 0 : capital * fraction * basisPoints / 10000);
      path.push(next);
      reference.push(ideal + referenceCapital * fraction * step.edge / 10000);
      peak = Math.max(peak, next);
      maxDrawdown = Math.max(maxDrawdown, (peak - next) / peak);
    }
    return {path, reference, skipped, maxDrawdown};
  }

  if (typeof module === "object" && module.exports) module.exports = {simulate};
  else globalThis.keutruSimulation = {simulate};
})();
