function Q() {
  let e,
    a,
    d,
    y,
    f = !1;
  const { min: k, max: W, PI: x, sin: M, exp: b } = Math,
    q = [-1, -1],
    B = [-10, -10],
    G = [0, 0];
  function F() {
    if (e) return;
    const t = window.AudioContext || window.webkitAudioContext;
    if (!t) return;
    ((e = new t({ latencyHint: 'interactive' })),
      (a = e.createGain()),
      (a.gain.value = 0),
      a.connect(e.destination));
    const p = e.sampleRate;
    function s(r) {
      let n = e.createBuffer(1, Math.round(p * 0.23), p);
      const i = n.getChannelData(0);
      let c = 0,
        o = 0,
        l = 0,
        u = 148245;
      for (let g = 0; g < i.length; g++) {
        u = (1664525 * u + 1013904223) >>> 0;
        const T = u / 2147483648 - 1,
          m = g / p;
        ((c += 0.151 * (T - c)), (o += 0.037 * (c - o)), (l += 0.56 * (T - l)));
        let h = M(x * 2 * (132 * m + 0.662 * (1 - b(-m * 178)))) * 0.102 + o * 0.587,
          w = (l - c) * 0.134;
        i[g] =
          (1 - b(-m * 882)) *
          (h * b(-m * (r ? 56 : 44)) +
            w * b(-m * 112) +
            (c + 0.057 * T) * b(-(((m - 0.042) * (r ? 31 : 64)) ** 2)) * (r ? 0.227 : 0.092));
      }
      return n;
    }
    ((d = s(!1)), (y = s(!0)));
  }
  function H(t) {
    if (t && !e)
      try {
        F();
      } catch {
        return;
      }
    !e ||
      !a ||
      ((f = t),
      f && e.state === 'suspended' && e.resume().catch(() => {}),
      a.gain.setTargetAtTime(f ? 0.462 : 0, e.currentTime, 0.034));
  }
  function S(t, p) {
    if (!e.createStereoPanner) {
      t.connect(a);
      return;
    }
    let s = e.createStereoPanner();
    ((s.pan.value = p), t.connect(s), s.connect(a));
  }
  function I(t, p) {
    if (!f) return;
    let s = e.currentTime;
    for (let r of t) {
      const n = r.id,
        i = r.cycle % 0.5,
        c = G[n] > 0.005 && r.lift < 0.003;
      if (((i < q[n] && r.v > 0.38 && r.lift < 0.008) || c) && s - B[n] > 0.111) {
        let o = e.createBufferSource(),
          l = e.createGain();
        const u = 0.959 + 0.088 * Math.random();
        ((o.buffer = r.y < -1e3 ? y : d),
          (o.playbackRate.value = (n === 1 ? 1.126 : 0.984) * u),
          (l.gain.value =
            (n === p ? 0.652 : 0.391) * (c ? 1.316 : 0.442 + k(1, r.v * 0.219) * 0.526)),
          o.connect(l),
          S(l, n ? 0.172 : -0.172),
          o.start(),
          (B[n] = s));
      }
      ((q[n] = i), (G[n] = r.lift));
    }
  }
  function C(t) {
    if (!f) return;
    const p = {
      star: [783.99, 1046.5],
      magic: [587.33, 880, 1174.66],
      calm: [880, 587.33],
      paw: [523.25, 659.25, 783.99, 1046.5],
      snap: [1050],
      swap: [783.99],
      day: [659, 880],
    }[t];
    let s = 0;
    for (let r of p) {
      const n = t === 'paw' ? 0.118 : t === 'swap' ? 0 : 0.078;
      let i = e.currentTime + n * s + (t === 'paw' ? 0.812 : 0.013);
      for (let c of [1, 2.001]) {
        let o = e.createOscillator(),
          l = e.createGain();
        ((o.frequency.value = r * c),
          (o.type = 'sine'),
          (l.gain.value = 1e-5),
          l.gain.setValueAtTime(1e-5, i),
          l.gain.exponentialRampToValueAtTime(
            (t === 'swap' ? 0.018 : 0.05) * (c > 1 ? 0.104 : 1),
            i + 0.009
          ));
        let u = t === 'snap' || t === 'swap' ? 0.136 : t === 'paw' ? 1.167 : 0.707;
        (l.gain.exponentialRampToValueAtTime(2e-5, i + u),
          o.connect(l),
          S(l, Math.min(0.6, -0.286 + 0.213 * s)),
          o.start(i),
          o.stop(i + u + 0.012));
      }
      s++;
    }
  }
  let P = [],
    v = null,
    V = !1;
  function O(t, p, s = !1) {
    if (!e) return;
    if (t < 0) {
      v && v.gain.setTargetAtTime(0, e.currentTime, 0.128);
      return;
    }
    if (!f) return;
    if (!V) {
      V = !0;
      const n = e.sampleRate;
      ((v = e.createGain()), (v.gain.value = 0), v.connect(a));
      for (let i of [-1, 1]) {
        let c = e.createBufferSource();
        const o = e.createBuffer(1, Math.round(n * 6.25), n),
          l = o.getChannelData(0);
        let u = 0,
          g = 0,
          T = i * 194923;
        for (let w = 0; w < l.length; w++) {
          const A = w / n;
          T = (1664525 * T + 1013904223) >>> 0;
          const D = T / 2147483648 - 1;
          ((u += (D - u) * 0.157),
            (g += (u - g) * 0.028),
            (l[w] =
              (u - g + 0.127 * D) *
              (0.53 +
                0.314 * M((2 * x * A * 7) / 6.25 + 0.617 * i) +
                0.177 * M((2 * x * A * 12) / 6.25 + 0.801 * i)) *
              k(1, Math.abs(A - 6.25) * 28, A * 28)));
        }
        ((c.buffer = o), (c.loop = !0));
        const m = e.createBiquadFilter();
        ((m.type = 'lowpass'), (m.frequency.value = 1960));
        const h = e.createStereoPanner?.() || e.createGain();
        (h.pan && (h.pan.value = 0.75 * i),
          c.connect(m),
          m.connect(h),
          h.connect(v),
          c.start(),
          P.push({ a: c, filt: m }));
      }
    }
    const r = e.currentTime;
    for (let { a: n, filt: i } of P)
      (n.playbackRate.setTargetAtTime(0.711 + t * 0.076, r, 0.187),
        i.frequency.setTargetAtTime(689 + (1470 + t * 140) * (1 - p * 0.74), r, 0.214));
    (v.gain.setTargetAtTime(0.057 + t * 0.032 + p * 0.041, r, 0.209), s && C('star'));
  }
  function j() {
    e && e.state !== 'closed' && e.close().catch(() => {});
  }
  return {
    volume: H,
    step: I,
    bell: C,
    river: O,
    release: j,
    channel: () => (f ? { ctx: e, master: a } : null),
  };
}

export { Q as soundscape };
