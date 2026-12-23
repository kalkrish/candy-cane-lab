/* Physics and levels. No drawing code here, so it also runs in Node for testing.
   World is 16 wide x 12 tall, y points up, floor top is y = 1. */
const makeEngine = (P) => {
  const W = 16, H = 12, R = 0.14, STEP = 1 / 60;
  const V = (x, y) => P.Vec2(x, y);

  /* ---------- pieces a level can be built from ---------- */
  const box = (id, x, y, w, h, o = {}) => ({ k: 'box', id, x, y, w, h, ...o });
  const poly = (id, pts, o = {}) => ({ k: 'poly', id, x: 0, y: 0, pts, ...o });
  const ball = (id, x, y, r, skin, o = {}) => ({ k: 'ball', id, x, y, r, skin, dyn: 1, ...o });
  const cup = (id, x, y, w, h, o = {}) => ({ k: 'cup', id, x, y, w, h, ...o });      // x,y = middle of the base
  const cart = (id, x, y, w, h, o = {}) => ({ k: 'cart', id, x, y, w, h, dyn: 1, ...o }); // y = ground under wheels
  const beam = (id, x, y, w, o = {}) => ({ k: 'beam', id, x, y, w, dyn: 1, ...o });  // see-saw on a pivot
  const peg = (x, y) => ({ k: 'ball', id: 'peg', x, y, r: 0.2, skin: 'peg', fr: 2 });
  const floor = (x0 = -2, x1 = 18, top = 1) => box('floor', (x0 + x1) / 2, top - 2, x1 - x0, 4, { skin: 'ground' });
  const rect = (x0, y0, x1, y1) => ({ x0, y0, x1, y1 });

  /* ---------- the 20 levels ---------- */
  const L = [];
  const add = (city, name, goal, hint, o) => L.push({ city, name, goal, hint, hold: 0, max: 5, ink: 40, prep: 1, no: [], ...o });

  add('Seattle', 'Off the shelf', 'Knock the ornament off the shelf and onto the snow.',
    'Whatever you draw falls. Drop something slanted beside the ornament.', {
      parts: [floor(), box('shelf', 8, 4.5, 3.2, 0.4, { skin: 'wood' }), ball('orn', 8, 5.2, 0.5, 'ornament')],
      win: g => g.touch('orn', 'floor'), par: [6, 10], show: [[8,5.2,.8,'Knock this off'],[11.3,1.3,.6,'Onto the snow']] });

  add('Seattle', 'Cocoa spill', 'Tip the cocoa mug over on its side.',
    'A tall line that leans will fall over. The higher it hits the mug, the better.', {
      parts: [floor(), cup('mug', 8.5, 1, 1.15, 2.4, { dyn: 1, skin: 'mug', den: .5 })],
      win: g => g.tilt('mug') > 60, hold: .4, par: [8, 7], show: [[8.5,2.2,1.6,'Tip this mug over']] });

  add('Seattle', 'Floating bridge', 'Get the snowball across the lake to the cabin.',
    'Nothing moves until you lift your finger. Lay a bridge from shore to shore.', {
      parts: [poly('land', [[-2, -1], [6, -1], [6, 4], [4, 4.1], [-2, 6]], { skin: 'snowbank' }),
        poly('land', [[9.6, -1], [18, -1], [18, 3.3], [9.6, 3.8]], { skin: 'snowbank' }), ball('snow', 1, 5.75, 0.5, 'snowball')],
      water: rect(6, 0, 9.6, 1.6), target: rect(13, 3, 16, 6), skinT: 'cabin',
      win: g => g.in('snow', 13, 3, 17, 7), lose: g => g.y('snow') < 1.6, par: [7, 9], show: [[1,5.75,.8,'Get this snowball'],[14.4,4.4,1.5,'To the cabin']], why: 'The snowball fell in the lake.' });

  add('Seattle', 'Pike Place toss', 'Guide the ornament into the market crate.',
    'The two gold pegs will hold up a slide.', {
      parts: [floor(), peg(3, 6.2), peg(7.4, 4.6), cup('crate', 10.6, 1, 2.6, 1.9, { skin: 'crate' }), ball('orn', 3.6, 10, 0.45, 'ornament')],
      win: g => g.in('orn', 9.3, 1, 11.9, 2.7), hold: 1, lose: g => g.touch('orn', 'floor'), par: [8, 5], show: [[3.6,10,.75,'Get this ornament'],[10.6,2,1.5,'Into the crate']], why: 'The ornament missed the crate.' });

  add('Seattle', 'Queen Anne hill', 'Stop the snowball from rolling off the hill for 5 seconds.',
    'Light walls get pushed along. More ink means more weight.', {
      parts: [floor(), poly('hill', [[-2, 1], [12, 1], [12, 4], [-2, 7.8]], { skin: 'snowbank' }), ball('snow', 1.6, 7.45, 0.6, 'snowball', { den: 4 })],
      no: [rect(0, 7, 5, 12)],
      win: g => g.y('snow') > 3.5 && g.x('snow') < 12.4, hold: 5, lose: g => g.touch('snow', 'floor'), par: [21, 7], show: [[1.6,7.45,.9,'Stop this snowball'],[12,4.2,.8,'Before it falls here']], why: 'The snowball rolled off the hill.' });

  add('Seattle', 'As tall as the Needle', 'Build something that stays above the star line for 3 seconds.',
    'Wide at the bottom, narrow at the top, just like the real one.', {
      parts: [floor(), box('deck', 8, 1.5, 3, 1, { skin: 'crate' })], line: 8.4, ink: 20, max: 3,
      win: g => g.top() > 8.4, hold: 3, par: [16, 5], show: [[8,2.2,1.2,'Build up from here'],[8,8.4,.7,'Past this line']] });

  add('Chennai', 'Marina Beach cricket', 'Bowl the ball and knock down all three stumps.',
    'You only need a nudge. The ramp does the rest.', {
      parts: [floor(), poly('ramp', [[-2, 1], [7, 1], [5, 1.6], [2.6, 4.6], [-2, 4.6]], { skin: 'sand' }), ball('cricket', 1.6, 5.02, 0.42, 'cricket', { den: 3 }),
        ...[11.4, 11.9, 12.4].map((x, i) => box('st' + i, x, 2.1, 0.18, 2.2, { dyn: 1, skin: 'stump', den: .6 }))],
      no: [rect(4.4, 0, 16, 12)], max: 3,
      win: g => [0, 1, 2].every(i => g.tilt('st' + i) > 50), hold: .3, par: [8, 9], show: [[1.6,5,.7,'Roll this ball'],[11.9,2.1,1.4,'Hit all 3 stumps']], why: 'The ball got away.' });

  add('Chennai', 'Light both lamps', 'With one shape, touch both lamps at once for 3 seconds.',
    'Go up and over the temple tower. Set each foot inside a lamp.', {
      parts: [floor(), box('post', 3.5, 2, 0.9, 2, { skin: 'stone' }), box('post', 12.5, 2.6, 0.9, 3.2, { skin: 'stone' }),
        cup('lampA', 3.5, 3, 1.7, 0.8, { skin: 'diya' }), cup('lampB', 12.5, 4.2, 1.7, 0.8, { skin: 'diya' }),
        poly('tower', [[6.3, 1], [9.7, 1], [8.9, 8], [7.1, 8]], { skin: 'gopuram' })], max: 1, only: 1, ink: 24,
      win: g => g.drawn('lampA') && g.drawn('lampB'), hold: 3, par: [22, 5], show: [[3.5,3.6,1.1,'Touch this lamp'],[12.5,4.8,1.1,'And this lamp']] });

  add('Chennai', 'Auto to the temple', 'Push the auto-rickshaw all the way to the flower gate.',
    'Something round and heavy at the top of the ramp makes a good engine.', {
      parts: [floor(), poly('ramp', [[-2, 1], [4.6, 1], [3.2, 1.6], [-2, 6]], { skin: 'sand' }), cart('auto', 6.4, 1, 2.3, 1.1, { skin: 'auto', den: .7 })],
      no: [rect(4.8, 0, 16, 12)], ink: 26, max: 3, target: rect(13, 1, 15.6, 4.4), skinT: 'gate',
      win: g => g.x('auto') > 13, par: [19, 5], show: [[6.4,2,1.4,'Push this auto'],[14.3,2.6,1.5,'To the gate']], why: 'The auto rolled away.' });

  add('Chennai', 'Idli drop', 'Land both idlis in the steamer. Everything stays frozen until your second shape.',
    'One slide on each side. Rest each slide on its two pegs.', {
      parts: [floor(), peg(2.6, 6.3), peg(5.4, 4.7), peg(13.4, 7.1), peg(10.8, 5.2), cup('pot', 8, 1, 2.8, 1.7, { skin: 'steel' }),
        ball('idA', 3, 10, 0.42, 'idli'), ball('idB', 12.9, 10, 0.42, 'idli')], prep: 2, max: 2, ink: 12,
      win: g => g.in('idA', 6.6, 1, 9.4, 2.7) && g.in('idB', 6.6, 1, 9.4, 2.7), hold: 1, lose: g => g.touch('idA', 'floor') || g.touch('idB', 'floor'), par: [11, 5], show: [[3,10,.7,'Catch this idli'],[8,2,1.6,'In the steamer'],[12.9,10,.7,'And this one']], why: 'An idli fell on the sand.' });

  add('Chennai', 'Balance the scales', 'Level the scale and keep it level for 3 seconds.',
    'Match the weight of the gift. Too far down? Draw less, or move closer to the middle.', {
      parts: [floor(), beam('scale', 8, 4.4, 10, { keel: 1, lip: .4, drag: 8, lim: 14, a: 14, skin: 'brass' }), box('gift', 3.95, 4.13, 1.1, 1.1, { a: 14, dyn: 1, skin: 'gift', den: 1.4 })],
      ink: 16, max: 4, no: [rect(0, 0, 7.6, 12)],
      win: g => g.tilt('scale') < 5 && g.y('gift') > 3 && g.count() > 0, hold: 3, par: [6, 11], show: [[3.95,4.13,1,'Balance this gift'],[11.5,5.4,.9,'With weight here']] });

  add('Chennai', 'Lantern on a pole', 'Catch the star lantern and hold it above the dashed line for 5 seconds.',
    'Draw one shape with a bowl on top and legs that hug the pole.', {
      parts: [floor(), box('pole', 8, 3, 0.6, 4, { skin: 'palm' }), ball('star', 8.9, 10, 0.5, 'star', { den: 2.5 })], ink: 15, max: 1, lineG: 5, no: [rect(0, 0, 5.6, 12), rect(10.4, 0, 16, 12)],
      win: g => g.y('star') > 5 && g.t > 1, hold: 5, lose: g => g.touch('star', 'floor'), par: [14, 7], show: [[8.9,10,.8,'Catch this star'],[8,5.2,.7,'On top of the pole']], why: 'The star landed on the sand.' });

  add('Japan', 'Shinkansen crossing', 'Get the bullet train to the station. You can only draw inside the valley.',
    'Stand a table in the valley with its top level with the track.', {
      parts: [poly('land', [[-2, -1], [5.4, -1], [5.4, 4], [4.2, 4], [-2, 6.8]], { skin: 'track' }), box('floor', 8, 0, 6, 2, { skin: 'ground' }),
        poly('land', [[10.6, -1], [18, -1], [18, 3.75], [10.6, 3.75]], { skin: 'track' }), cart('train', 1.5, 5.24, 2.4, 1, { a: -.424, skin: 'train', den: .8 })],
      no: [rect(0, 0, 5.6, 12), rect(10.4, 0, 16, 12)], max: 2, ink: 18, target: rect(12.6, 3.75, 15.8, 7), skinT: 'station',
      win: g => g.x('train') > 13, lose: g => g.y('train') < 3.2, par: [11, 5], show: [[1.7,5.7,1.4,'Get this train'],[14.2,5,1.5,'To the station']], why: 'The train fell into the valley.' });

  add('Japan', 'Lucky lift', 'Lift the gift above the dashed line and hold it for 2 seconds.',
    'You can only reach the inside half of the see-saw, so you need a lot of ink.', {
      parts: [floor(), beam('see', 8, 2.6, 11, { drag: 16, fr: 2, lip: .4, lim: 15, a: 13, skin: 'red' }), box('gift', 3.45, 2.34, 1.2, 1.2, { a: 13, dyn: 1, skin: 'gift', den: 1.1 })],
      no: [rect(0, 0, 7.8, 12), rect(11, 0, 16, 12)], ink: 26, max: 3, lineG: 4.1,
      win: g => g.y('gift') > 4.1, hold: 2, par: [14, 9], show: [[3.45,2.4,1,'Lift this gift'],[3.45,4.6,.6,'Above this line']] });

  add('Japan', 'Strawberry shortcake', 'Land the strawberry on the Christmas cake and keep it there for 3 seconds.',
    'A gentle slide is a slow slide. A little wall on the cake helps too. Frozen until your second shape.', {
      parts: [floor(), peg(3.4, 7.2), peg(7.6, 5.6), box('cake', 11.6, 2.4, 4, 2.8, { skin: 'cake', fr: 1 }), ball('berry', 3.6, 10, 0.42, 'berry', { ad: 4, fr: 1 })], prep: 2, max: 2, ink: 11,
      win: g => g.in('berry', 9.6, 3.8, 13.6, 5.6), hold: 3, lose: g => g.touch('berry', 'floor'), par: [9, 9], show: [[3.6,10,.7,'Land this strawberry'],[11.6,4.2,1.1,'On the cake']], why: 'The strawberry missed the cake.' });

  add('Japan', 'Lantern dominoes', 'Topple all five stone lanterns. You can only draw on the left.',
    'Hit the first one high and hard. Drop from up near the top.', {
      parts: [floor(), ...[4.6, 6.7, 8.8, 10.9].map((x, i) => box('l' + i, x, 2.3, 0.75, 2.6, { dyn: 1, skin: 'lantern', den: 1 })), box('l4', 13, 2.6, 0.85, 3.2, { dyn: 1, skin: 'lantern', den: .6 })],
      no: [rect(4, 0, 16, 12)], ink: 14, max: 1,
      win: g => [0, 1, 2, 3, 4].every(i => g.tilt('l' + i) > 40), hold: .3, par: [13, 7], show: [[4.6,2.6,1.4,'Hit this one'],[13,2.6,1.6,'So they all fall']] });

  add('Japan', 'Over Mount Fuji', 'Launch the snowball over Mount Fuji to the village.',
    'Drop something heavy, from as high as you can, on the empty end of the see-saw.', {
      parts: [floor(), beam('see', 3.4, 2.7, 5.2, { lip: .35, lo: 36, hi: 4, a: 4, skin: 'red' }), box('stop', 1.2, 1.7, 0.5, 1.4, { skin: 'wood' }), ball('snow', 1.4, 3.13, 0.4, 'snowball', { den: .5 }),
        poly('fuji', [[6.6, 1], [11.6, 1], [9.5, 5.2], [8.7, 5.2]], { skin: 'fuji' })],
      no: [rect(0, 0, 3.4, 12), rect(6.2, 0, 16, 12)], max: 2, ink: 24, target: rect(11.8, 1, 15.8, 3.4), skinT: 'village',
      win: g => g.x('snow') > 11.4 && g.y('snow') < 3, hold: .3, par: [7, 6], show: [[1.4,3.2,.7,'Launch this snowball'],[13.8,2,1.5,'To the village']], why: 'The snowball missed the village.' });

  add('Japan', 'Tip the onsen', 'Spill the yuzu out of the hot tub and onto the snow.',
    'The tub sticks out past its stone. Hang something heavy on one rim, like a hook.', {
      parts: [floor(), box('deck', 8, 2.4, 1.4, 2.8, { skin: 'stone' }), cup('tub', 8, 3.8, 2.8, 1.9, { dyn: 1, skin: 'tub', den: 1.6 }), ball('yuzu', 8, 4.45, 0.42, 'yuzu')],
      no: [rect(7.4, 3.9, 8.6, 12)], ink: 20, max: 2,
      win: g => g.touch('yuzu', 'floor'), par: [11, 4], show: [[8,4.6,1.4,'Tip out the yuzu'],[10.8,1.3,.6,'Onto the snow']] });

  add('Everywhere', 'Sleigh run', 'Send the sleigh across the rooftops without dropping a gift. Frozen until your second shape.',
    'First build the bridge between the roofs. Then give the sleigh a push from behind.', {
      parts: [poly('land', [[-2, -1], [5.2, -1], [5.2, 4], [4.6, 4], [1, 4.9], [-2, 7]], { skin: 'roof' }), box('ledge', 5.6, 1.35, .8, 4.7, { skin: 'roof' }), box('floor', 8, -.6, 5, 2, { skin: 'ground' }),
        box('ledge', 10.4, 1.25, .8, 4.5, { skin: 'roof' }), box('land', 14.4, 1.4, 7.2, 4.8, { skin: 'roof' }),
        cart('sleigh', 3, 4.41, 2.6, 0.5, { a: -.245, open: 1, skin: 'sleigh', den: 1 }), box('g0', 2.66, 5.62, 0.7, 0.7, { a: -14, dyn: 1, skin: 'gift', den: .5 }), box('g1', 3.73, 5.36, 0.7, 0.7, { a: -14, dyn: 1, skin: 'gift', den: .5 })],
      no: [rect(1.4, 4, 5.2, 12), rect(10.8, 0, 16, 12)], prep: 2, max: 2, ink: 24, target: rect(12.4, 3.8, 15.4, 6.6), skinT: 'chimney',
      win: g => g.x('sleigh') > 11.2 && g.y('g0') > 4 && g.y('g1') > 4 && Math.abs(g.x('g0') - g.x('sleigh')) < 1.6 && Math.abs(g.x('g1') - g.x('sleigh')) < 1.6,
      lose: g => g.y('sleigh') < 3 || g.y('g0') < 3.5 || g.y('g1') < 3.5, par: [15, 7], show: [[3.1,5.2,1.5,'Get this sleigh'],[12.9,4.9,1.4,'To the chimney']], why: 'The sleigh or a gift fell.' });

  add('Everywhere', 'Three cities, one sleigh', 'Land all three ornaments in the sleigh. Frozen until your third shape.',
    'Two slides, and one nudge for the ornament on the shelf. It can share a slide on the way down.', {
      parts: [floor(), peg(1.8, 7), peg(5, 5), peg(14.2, 7), peg(11, 5), box('shelf', 8, 8.2, 2.6, 0.3, { skin: 'wood' }), cup('bigsleigh', 8, 1, 3, 1.8, { skin: 'bigsleigh' }),
        ball('oS', 2.3, 10.6, 0.42, 'oS'), ball('oC', 8, 8.77, 0.42, 'oC'), ball('oJ', 13.7, 10.6, 0.42, 'oJ')],
      no: [rect(6, 0, 10, 7.6)], prep: 3, max: 3, ink: 17,
      win: g => ['oS', 'oC', 'oJ'].every(i => g.in(i, 6.5, 1, 9.5, 3.1)), hold: 1, lose: g => ['oS', 'oC', 'oJ'].some(i => g.touch(i, 'floor')), par: [16, 12], show: [[2.3,10.6,.7,'Ornament 1'],[8,2.2,1.7,'All 3 in here'],[8,8.8,.7,'Ornament 2'],[13.7,10.6,.7,'Ornament 3']], why: 'An ornament missed the sleigh.' });

  /* $1.00 rising 20 cents a level, with a $5.00 finale */
  L.forEach((l, i) => { l.n = i + 1; l.cents = i === 19 ? 500 : 100 + 20 * i; });

  /* ---------- difficulty: 1 easy, 2 medium, 3 hard ----------
     Easy: more ink, two spare shapes, shorter holds. Hard: just enough ink, no spare shapes, longer holds. */
  const tune = (l, d) => d === 1 ? { ...l, ink: Math.round(l.ink * 1.4), max: l.only ? 1 : l.max + 2, hold: l.hold > .5 ? Math.max(1, Math.round(l.hold * .6)) : l.hold }
    : d === 3 ? { ...l, ink: l.par[0], max: l.prep, hold: l.hold > .5 ? l.hold + 2 : l.hold } : l;

  /* ---------- one running attempt ---------- */
  function start(base, diff = 2) {
    const level = tune(base, diff);
    const world = new P.World({ gravity: V(0, -10) });
    const g = { level, world, b: {}, items: [], shapes: [], t: 0, held: 0, inkUsed: 0, state: 'ready', wheels: [] };
    const fx = (body, shape, p) => body.createFixture({ shape, density: p.dyn ? (p.den || 1) : 0, friction: p.fr ?? .6, restitution: p.k === 'ball' && p.dyn ? .15 : .02 });
    for (const p of level.parts) {
      const a = (p.a || 0) * (p.k === 'cart' ? 1 : Math.PI / 180);
      const body = world.createBody({ type: p.dyn ? 'dynamic' : 'static', position: V(p.x, p.y), angle: a, bullet: p.k === 'ball' && !!p.dyn, angularDamping: p.ad ?? (p.k === 'ball' ? .4 : 0) });
      if (p.k === 'box') fx(body, new P.Box(p.w / 2, p.h / 2), p);
      if (p.k === 'poly') { // split into pieces that share the first corner
        for (let i = 1; i < p.pts.length - 1; i++) fx(body, new P.Polygon([p.pts[0], p.pts[i], p.pts[i + 1]].map(q => V(q[0], q[1]))), p);
      }
      if (p.k === 'ball') fx(body, new P.Circle(p.r), p);
      if (p.k === 'cup') {
        const s = .1;
        fx(body, new P.Box(p.w / 2, s, V(0, s), 0), p);
        for (const d of [-1, 1]) fx(body, new P.Box(s, p.h / 2, V(d * (p.w / 2 - s), p.h / 2), 0), p);
      }
      if (p.k === 'cart') {
        const wr = .36, up = V(-Math.sin(a) * wr * 1.3, Math.cos(a) * wr * 1.3);
        body.setPosition(V(p.x + up.x, p.y + up.y));
        fx(body, new P.Box(p.w / 2, p.open ? .12 : p.h / 2, V(0, p.open ? .12 : p.h / 2), 0), p);
        if (p.open) for (const d of [-1, 1]) fx(body, new P.Box(.1, .45, V(d * (p.w / 2 - .1), .45), 0), p);
        for (const d of [-1, 1]) {
          const c = body.getWorldPoint(V(d * (p.w / 2 - .45), -.08)), wb = world.createBody({ type: 'dynamic', position: c });
          wb.createFixture({ shape: new P.Circle(wr), density: 1, friction: .9 });
          world.createJoint(new P.RevoluteJoint({}, body, wb, c)); wb.tag = p.id; g.wheels.push({ body: wb, r: wr, skin: p.skin });
        }
      }
      if (p.k === 'beam') {
        fx(body, new P.Box(p.w / 2, .15), p);
        if (p.lip) for (const d of [-1, 1]) fx(body, new P.Box(.1, p.lip / 2, V(d * (p.w / 2 - .1), .15 + p.lip / 2), 0), p);
        if (p.keel) { const f = body.createFixture({ shape: new P.Circle(V(0, -1.3), .35), density: 70, friction: .5 }); f.setSensor(true); }
        const post = world.createBody({ position: V(p.x, p.y) }), rad = Math.PI / 180, lo = -(p.lo ?? p.lim) * rad, hi = (p.hi ?? p.lim) * rad;
        world.createJoint(new P.RevoluteJoint({ enableLimit: true, lowerAngle: lo - a, upperAngle: hi - a, enableMotor: true, motorSpeed: 0, maxMotorTorque: p.drag ?? .5 }, post, body, V(p.x, p.y)));
      }
      body.tag = p.id; g.b[p.id] = body; g.items.push({ p, body });
    }
    const deg = id => { let d = Math.abs(g.b[id].getAngle() * 180 / Math.PI) % 360; return d > 180 ? 360 - d : d; };
    const touching = (f) => { for (let c = world.getContactList(); c; c = c.getNext()) if (c.isTouching()) { const a = c.getFixtureA().getBody(), b = c.getFixtureB().getBody(); if (f(a, b) || f(b, a)) return true; } return false; };
    Object.assign(g, {
      x: id => g.b[id].getPosition().x, y: id => g.b[id].getPosition().y, tilt: deg, count: () => g.shapes.length,
      in: (id, x0, y0, x1, y1) => { const p = g.b[id].getPosition(); return p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1; },
      touch: (a, b) => touching((m, n) => m.tag === a && n.tag === b),
      drawn: id => touching((m, n) => m.tag === 'draw' && n.tag === id),
      top: () => { let t = 0; for (const s of g.shapes) for (const q of s.pts) t = Math.max(t, s.body.getWorldPoint(V(q[0], q[1])).y + R); return t; },
    });

    /* ink cannot pass through things, no-draw areas or the frame */
    const probe = new P.Circle(R), xf = P.Transform.identity();
    g.free = (x, y) => {
      if (x < R || x > W - R || y < R || y > H - R) return false;
      for (const z of level.no) if (x > z.x0 - R && x < z.x1 + R && y > z.y0 - R && y < z.y1 + R) return false;
      xf.p.set(x, y); let hit = false;
      world.queryAABB(new P.AABB(V(x - R, y - R), V(x + R, y + R)), f => {
        if (!f.isSensor() && P.Distance.testOverlap(f.getShape(), 0, probe, 0, f.getBody().getTransform(), xf)) hit = true;
        return !hit;
      });
      return !hit;
    };
    g.inkLeft = () => Math.max(0, level.ink - g.inkUsed);
    g.canDraw = () => (g.state === 'ready' || g.state === 'run') && g.shapes.length < level.max && g.inkLeft() > .3;
    g.begin = (x, y) => { if (!g.canDraw() || !g.free(x, y)) return false; g.stroke = [[x, y]]; g.strokeInk = 0; return true; };
    g.extend = (x, y) => {
      const s = g.stroke; if (!s) return;
      let [px, py] = s[s.length - 1]; const d = Math.hypot(x - px, y - py); if (d < .1) return;
      const n = Math.ceil(d / .08), dx = (x - px) / n, dy = (y - py) / n, st = d / n; let moved = 0;
      for (let i = 0; i < n; i++) {
        if (g.strokeInk + st > g.inkLeft() || !g.free(px + dx, py + dy)) break;
        px += dx; py += dy; g.strokeInk += st; moved += st;
      }
      if (moved > .02) s.push([px, py]);
    };
    g.end = () => {
      const s = g.stroke; g.stroke = null; if (!s) return null;
      const pts = thin(s, .05); let len = 0, cx = 0, cy = 0;
      if (pts.length < 2) pts.push([pts[0][0] + .12, pts[0][1]]);
      for (const p of pts) { cx += p[0] / pts.length; cy += p[1] / pts.length; }
      const body = world.createBody({ type: 'dynamic', position: V(cx, cy) }), loc = pts.map(p => [p[0] - cx, p[1] - cy]);
      for (let i = 0; i < loc.length; i++) {
        body.createFixture({ shape: new P.Circle(V(loc[i][0], loc[i][1]), R), density: i && i < loc.length - 1 ? 0 : 1, friction: .6, restitution: .02 });
        if (!i) continue;
        const [ax, ay] = loc[i - 1], [bx, by] = loc[i], l = Math.hypot(bx - ax, by - ay); len += l;
        if (l > .02) body.createFixture({ shape: new P.Box(l / 2, R, V((ax + bx) / 2, (ay + by) / 2), Math.atan2(by - ay, bx - ax)), density: 1.5, friction: .6, restitution: .02 });
      }
      body.tag = 'draw'; g.inkUsed += Math.max(g.strokeInk, .3);
      const sh = { body, pts: loc }; g.shapes.push(sh);
      if (g.state === 'ready' && g.shapes.length >= level.prep) g.state = 'run';
      return sh;
    };
    g.still = () => g.t > 2 && [...g.items.filter(i => i.p.dyn), ...g.shapes, ...g.wheels].every(o => { const v = o.body.getLinearVelocity(); return Math.hypot(v.x, v.y) < .06 && Math.abs(o.body.getAngularVelocity()) < .08; });
    g.step = () => {
      if (g.state !== 'run') return;
      world.step(STEP, 8, 4); g.t += STEP;
      if (level.win(g)) { g.held += STEP; if (g.held >= level.hold) g.state = 'won'; } else g.held = 0;
      if (g.state === 'run' && (level.lose?.(g) || lostSomething(g))) { g.state = 'lost'; g.why = level.lose?.(g) && level.why || 'It rolled off the edge.'; }
    };
    return g;
  }
  const lostSomething = g => g.items.some(({ p, body }) => p.dyn && (p.k === 'ball' || p.k === 'cart') && (body.getPosition().x < -1.2 || body.getPosition().x > 17.2 || body.getPosition().y < -2));
  function thin(p, e) { // drop points that add nothing to the curve
    if (p.length < 3) return p.slice();
    const [a, b] = [p[0], p[p.length - 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, k = 0;
    for (let i = 1; i < p.length - 1; i++) {
      const d = l < 1e-6 ? Math.hypot(p[i][0] - a[0], p[i][1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / l;
      if (d > m) { m = d; k = i; }
    }
    return m > e ? thin(p.slice(0, k + 1), e).slice(0, -1).concat(thin(p.slice(k), e)) : [a, b];
  }
  return { W, H, R, STEP, levels: L, start, tune };
};
if (typeof module !== 'undefined') module.exports = makeEngine;
