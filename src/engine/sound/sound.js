import * as __dep_0 from '@/engine/sound/audio.js';

var D = __dep_0;
const { min: I, max: C } = Math;
function J(o) {
  const i = (0, D.cues)(o);
  let u,
    h,
    r,
    A = 0,
    R = -1;
  return (s, l = 0) => {
    if (
      ![
        'punch',
        'glass',
        'perfect',
        'cut',
        'card',
        'rush',
        'dodge',
        'drawMoon',
        'openMoon',
        'castMoon',
      ].includes(s)
    )
      return i(s, l);
    const V = o.channel();
    if (!V) return;
    const { ctx: c, master: d } = V,
      v = c.currentTime;
    if (h !== c) {
      ((h = c), (u = c.createBuffer(1, c.sampleRate, c.sampleRate)));
      const t = u.getChannelData(0);
      let a = 91451;
      for (let n = 0; n < t.length; n++)
        ((a = (a * 16807) % 2147483647), (t[n] = a / 10737418235e-1 - 1));
      ((r = c.createDynamicsCompressor()),
        (r.threshold.value = -13),
        (r.knee.value = 10),
        (r.ratio.value = 4.8),
        (r.attack.value = 0.003),
        (r.release.value = 0.069),
        r.connect(d));
    }
    const b = 1 + ((A++ % 7) - 3) * 0.012,
      e = (t, a, n, q, F = 0, B = 'sine', z = 0.005, G = 1) => {
        const x = B === 'air',
          f = x ? c.createBufferSource() : c.createOscillator(),
          m = c.createGain(),
          p = v + F,
          y = p + n;
        let T;
        if (x) {
          const g = c.createBiquadFilter();
          ((g.type = 'bandpass'),
            (g.Q.value = G),
            (f.buffer = u),
            f.connect(g),
            g.connect(m),
            (T = g.frequency));
        } else ((f.type = B), f.connect(m), (T = f.frequency));
        (T.setValueAtTime(t * b, p),
          T.exponentialRampToValueAtTime(a * b, y),
          m.gain.setValueAtTime(1e-4, p),
          m.gain.exponentialRampToValueAtTime(C(2e-4, q), p + z),
          m.gain.exponentialRampToValueAtTime(C(2e-4, q * 0.18), p + n * 0.49 + z * 0.46),
          m.gain.exponentialRampToValueAtTime(1e-4, y),
          m.connect(r),
          x ? f.start(p, (A % 6) * 0.076) : f.start(p),
          f.stop(y + 0.005));
      };
    if (s === 'drawMoon') {
      (e(212, 52, 0.428, 0.265, 0, 'sine', 0.009),
        e(4980, 246, 0.46, 0.287, 0, 'air', 0.023, 0.88));
      const t = l ? 440 : 392;
      (e(t * 0.5, t, 0.622, 0.11, 0.037, 'sine', 0.115),
        e(t * 1.49, t * 1.5, 0.5, 0.081, 0.048, 'sine', 0.048));
      return;
    }
    if (s === 'openMoon') {
      const t = l ? 440 : 392;
      for (let a = 0; a < 3; a++) {
        const n = t * [2, 3, 4][a];
        (e(n * 1.022, n, 0.49, 0.106 - a * 0.023, 0.045 * a),
          e(3900, 1120, 0.117, 0.13, 0.091 * a, 'air', 0.018));
      }
      e(431, l ? 4300 : 2480, 0.489, 0.21, 0.013, 'air', 0.137, 0.93);
      return;
    }
    if (s === 'castMoon') {
      (e(333, 4990, 0.349, 0.41, 0, 'air', 0.225, 0.722),
        e(114, l ? 64 : 168, 0.327, 0.168, 0, 'triangle', 0.204));
      return;
    }
    if (s === 'perfect') {
      e(6300, 286, 0.304, 0.26, 0, 'air', 0.004, 0.6);
      for (const [t, a] of [880, 1320, 1975.53].entries())
        e(a * 1.013, a, 0.51, 0.117 - t * 0.018, 0.044 * t);
      return;
    }
    if (s === 'punch' || s === 'glass') {
      const t = s === 'punch',
        a = I(1, l),
        n = (0.49 + 0.63 * a) * (v - R < 0.043 ? 0.61 : 1);
      ((R = v),
        e(t ? 5400 : 7500, t ? 463 : 1147, 0.094 + 0.045 * a, 0.62 * n, 0, 'air', 0.002, 0.44),
        e(t ? 181 : 205, t ? 41 : 62, 0.167 + 0.112 * a, 0.41 * n, 0.003, 'sine', 0.004),
        e(854, 133, 0.112 + 0.123 * a, 0.49 * n, 0.008, 'air', 0.005, 0.93),
        t
          ? (e(327, 72, 0.089 + 0.026 * a, 0.289 * n, 0, 'triangle', 0.002),
            e(1310, 166, 0.097 + 0.064 * a, 0.413 * n, 0.009, 'air', 0.003, 0.88),
            a > 0.63 && e(224, 68, 0.164, 0.163 * n, 0.036, 'sine', 0.004))
          : (e(1174.66, 1318.51, 0.189, 0.105 * n, 0.004),
            e(1760, 1760, 0.31, 0.084 * n, 0.021),
            e(2637, 2637, 0.224, 0.041 * n, 0.042)),
        a > 0.72 &&
          (e(97, 34, 0.368, 0.329 * n, 0.029),
          e(3700, 274, 0.287, 0.298 * n, 0.045, 'air', 0.006, 0.76)));
    } else if (s === 'card')
      (e(3800, 7700, 0.101, 0.224, 0, 'air', 0.006),
        e(5370, 1210, 0.177, 0.263, 0.017, 'air', 0.005),
        e(659.25 + l * 96, 1318.5 + l * 108, 0.154, 0.068, 0.021));
    else if (s === 'cut') {
      const t = l === 2,
        a = t ? 0.042 : 0.058;
      (e(317, l === 1 ? 1620 : 2070, 0.112, 0.26, a, 'air', 0.044, 0.71),
        e(
          t ? 2570 : 1760,
          176,
          t ? 0.205 : 0.126,
          t ? 0.358 : 0.236,
          a + 0.051,
          'air',
          0.013,
          0.86
        ));
    } else {
      const t = s === 'rush';
      (e(t ? 5320 : 3440, 286, t ? 0.43 : 0.309, t ? 0.34 : 0.253, 0, 'air', 0.014, 0.48),
        e(162, t ? 57 : 99, 0.26, 0.19, 0, 'sine', 0.024),
        e(452, 2230, 0.211, 0.197, 0.056, 'air', 0.079));
    }
  };
}

export { J as cues };
