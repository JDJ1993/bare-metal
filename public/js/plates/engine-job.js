/* Job requirements shared by the full-engine teardown plates (Plates 1-x). */
export const ENGINE_JOB = {
  where: 'Shop job: engine out of the vehicle, on an engine stand', level: 'Advanced', time: 'Not estimated yet',
  tools: ['Engine hoist and an engine stand rated for the engine', 'Drain pans', 'Socket set and wrenches (SAE)', 'Breaker bar', 'Torque wrench', 'Bolt-on harmonic balancer puller', 'Ridge reamer', 'Plastic or brass mallet', 'Gasket scraper', 'Bags, tags and a marker for keeping parts in order', 'Micrometers and a bore gauge, or a machine shop'],
  safety: ['Use a hoist and stand rated for the engine, and bolt the stand with grade 8 bolts fully threaded into the block.', 'Drain the oil and coolant before the engine goes on the stand.', 'Never put any part of your body under an engine hanging on a hoist.', 'Keep every valvetrain part, rod cap and main cap in order and facing the same way. They wear in as matched pairs.'],
};
export const mainsBetweenPins = (L, bs) => { const p = L.pins.map(q => q.x); return [p[0] - bs / 2, ...p.slice(1).map((x, i) => (x + p[i]) / 2), p.at(-1) + bs / 2]; };
