function C(s) {
  let t;
  return (e, p = 0) => {
    const l = s.channel();
    if (!l) return;
    const { ctx: u, master: q } = l,
      A = u.currentTime,
      R = (o, n, c, h = 0) => {
        const r = u.createGain(),
          a = A + h;
        return (
          r.gain.setValueAtTime(1e-4, a),
          r.gain.exponentialRampToValueAtTime(c, a + 0.012),
          r.gain.exponentialRampToValueAtTime(1e-4, a + n),
          o.connect(r),
          r.connect(q),
          [a, a + n + 0.01]
        );
      };
    function f(o, n, c, h, r = 0, a = 'sine') {
      const i = u.createOscillator(),
        [g, T] = R(i, c, h, r);
      ((i.type = a),
        i.frequency.setValueAtTime(o, g),
        i.frequency.exponentialRampToValueAtTime(n, T),
        i.start(g),
        i.stop(T));
    }
    function m(o, n, c, h) {
      if (!t) {
        t = u.createBuffer(1, u.sampleRate, u.sampleRate);
        let T = t.getChannelData(0);
        for (let V = 0; V < T.length; V++) T[V] = Math.random() * 2 - 1;
      }
      const r = u.createBufferSource(),
        a = u.createBiquadFilter();
      ((r.buffer = t),
        (a.type = 'bandpass'),
        (a.Q.value = 0.86),
        a.frequency.setValueAtTime(o, A),
        a.frequency.exponentialRampToValueAtTime(n, A + c),
        r.connect(a));
      const [i, g] = R(a, c, h);
      (r.start(i), r.stop(g));
    }
    if (e === 'swap') return s.bell('swap');
    if (e === 'hit' || e === 'hurt' || e === 'strike')
      (f(e === 'hit' ? 173 : 128, 37, 0.31, 0.37),
        m(e === 'hit' ? 3800 : 1245, 132, 0.22, p ? 0.63 : 0.39));
    else if (e === 'spawn' || e === 'lost')
      (f(164, 55, 1.38, 0.24, 0, 'triangle'), f(246, 82, 1.56, 0.12, 0.08), m(480, 86, 0.88, 0.22));
    else if (e === 'won' || e === 'link') {
      const o = e === 'won';
      (o ? [392, 493.88, 587.33, 783.99, 987.76, 1174.66] : [660, 988, 1320]).forEach((n, c) =>
        f(n, n, o ? 1.28 : 0.58, o ? 0.17 : 0.106, c * (o ? 0.124 : 0.048))
      );
    } else
      e === 'card'
        ? (m(5200, 830, 0.2, 0.28), f(720 + p * 140, 1090 + p * 140, 0.172, 0.079))
        : e === 'cut' || e === 'dodge' || e === 'rush'
          ? (m(e === 'rush' ? 5800 : 2700, 240, e === 'cut' ? 0.24 : 0.46, 0.48),
            f(327 + p * 27, 78, 0.21, 0.102))
          : (m(4600, 87, 0.87, 0.34),
            f(108, 44, 0.86, 0.31),
            (e === 'moon' ? [440, 659, 880, 1318] : [392, 587, 784, 1174]).forEach((n, c) =>
              f(n, n * 1.013, 0.79, 0.124, 0.08 * c, 'triangle')
            ));
  };
}

export { C as cues };
