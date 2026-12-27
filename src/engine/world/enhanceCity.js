import * as __dep_0 from '@/engine/world/stoneworks.js';
import * as __dep_1 from '@/engine/world/canal.js';
import * as __dep_2 from '@/engine/world/skyline.js';
import * as __dep_3 from '@/engine/world/market.js';
import * as __dep_4 from '@/engine/world/rooflines.js';

var u = __dep_0,
  g = __dep_1,
  c = __dep_2,
  h = __dep_3,
  y = __dep_4;
const a = new WeakMap();
function C(t) {
  if (a.has(t)) return a.get(t);
  let n = 280818;
  const e = (0, u.masonry)(t, () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296),
    r = { groups: [], triangles: 0 },
    s = (f) => {
      const i = e.flush(f);
      if (i) {
        const p = i.geometry.getAttribute('position').count / 3;
        return (r.groups.push({ name: f, triangles: p }), (r.triangles += p), i);
      }
    };
  return (
    (0, y.stitch)(t, e, r, s),
    (0, h.market)(t, e, r, s),
    (0, c.rooftops)(t, e, r, s),
    (0, g.waterfront)(t, e, r, s),
    a.set(t, r),
    r
  );
}

export { C as enhanceCity };
