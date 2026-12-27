const n = (t, r, u, e = u) => ({ duration: t, release: r, link: u, cancel: e }),
  c = {
    card: [
      n(0.417, 0.139, 0.299, 0.165),
      n(0.399, 0.142, 0.302, 0.177),
      n(0.568, 0.216, 0.465, 0.296),
    ],
    cut: [
      n(0.412, 0.178, 0.302, 0.203),
      n(0.416, 0.186, 0.318, 0.212),
      n(0.624, 0.184, 0.507, 0.337),
    ],
    deck: n(0.714, 0.336, 0.494, 0.407),
    rush: n(0.61, 0.332, 0.413, 0.388),
    dodge: n(0.477, 0, 0.261, 0.221),
    crown: n(1.25, 0.51, 1.038),
    moon: n(1.067, 0.456, 0.836),
    hurt: n(0.31, 0, 0.15),
    down: n(0.68, 0, 0.68),
  },
  d = (t, r = 0) => (Array.isArray(c[t]) ? c[t][r] : c[t]);
function x(t, r, u) {
  return !r || u === 'basic'
    ? t.lock
    : Math.min(t.lock, Math.max(0, (r.cancel ?? r.duration) - r.elapsed));
}
function b() {
  let t = null,
    r = null;
  return {
    clear() {
      t = r = null;
    },
    push(u, e, l) {
      const i = { key: u, until: e + Math.min(0.53, Math.max(0.236, l + 0.095)) };
      if (u === 'basic' && t && t.key !== 'basic') {
        r = { key: u, until: i.until + 0.51 };
        return;
      }
      ((t = i), (r = null));
    },
    read(u) {
      return (t?.until < u && ((t = r), (r = null)), t?.until < u && (t = null), t?.key);
    },
    pop() {
      ((t = r), (r = null));
    },
  };
}

export { x as gate, b as inputBuffer, d as rhythm };
