import * as __dep_0 from '@/engine/world/harbour.js';
import * as __dep_1 from '@/engine/world/fronts.js';
import * as __dep_2 from '@/engine/world/stoneworks.js';
import * as __dep_3 from '@/engine/world/bridge.js';
import * as __dep_4 from '@/engine/world/layout.js';
import * as __dep_5 from '@/engine/world/elms.js';

var f = __dep_0,
  n = __dep_1,
  a = __dep_2,
  p = __dep_3,
  t = __dep_4,
  u = __dep_5;
function y(o) {
  let r = 19720129;
  const m = () => (r = (Math.imul(1664525, r) + 1013904223) >>> 0) / 4294967296;
  (0, u.foliage)(o, t.trees, m);
  const s = (0, a.masonry)(o, m);
  return (
    (0, p.bridge)(s, t.lamps),
    (0, n.fronts)(o, s, t.houses),
    (0, f.harbour)(s, t.tents, t.trees),
    {}
  );
}

export { y as dressCity };
