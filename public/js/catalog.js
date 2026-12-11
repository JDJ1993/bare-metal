/* Vehicle catalog: model lines, sub-models (trim / package) and their factory drivetrain and chassis equipment.
   Shared by the main app (vehicle picker, plate fitment) and the upgrade planner (planner.html).

   MODELS  make -> [[model, from, to, type, skipYears?]]   (model names are the ids plates use in `fits`)
   EQ      equipment id -> { sys, name, is? }                sys: engine | trans | axle | brakes | susp
           is: a more general item it counts as for plate fitment (an N-case 9-inch is a 'ford-9in')
   SUBS    'Make|Model' -> [{ id, name, from, to, eq: { sys: [ids] }, std?: { sys: id }, ratios?, notes?, st, src }]
           One record per run of years with the same factory equipment, so a trim can appear more than once
           (e.g. Mach 1 1969, Mach 1 1970). eq lists only equipment a source says was offered; std marks the
           standard item where a source says so. st: sourced | draft. src: ids into SOURCES.
   Never add a sub-model or an equipment line without a source. Leave it out if unsure. */

export const MODELS = {
  Chevrolet: [['3100 pickup · Advance Design', 1950, 1955, 'truck'], ['3100 pickup · Task Force', 1955, 1959, 'truck'], ['C10 pickup', 1960, 1966, 'truck'], ['C10 pickup', 1967, 1972, 'truck'], ['C10 pickup · Square Body', 1973, 1975, 'truck'], ['K5 Blazer', 1969, 1975, 'truck'], ['Bel Air', 1950, 1975, 'car'], ['Corvette', 1953, 1975, 'car'], ['Impala', 1958, 1975, 'car'], ['El Camino', 1959, 1975, 'car', [1961, 1962, 1963]], ['Chevelle', 1964, 1975, 'car'], ['Nova / Chevy II', 1962, 1975, 'car'], ['Camaro', 1967, 1975, 'car']],
  Ford: [['F-1 / F-100 pickup', 1950, 1956, 'truck'], ['F-100 pickup', 1957, 1966, 'truck'], ['F-100 pickup', 1967, 1975, 'truck'], ['Bronco', 1966, 1975, 'truck'], ['Ranchero', 1957, 1975, 'car'], ['Thunderbird', 1955, 1975, 'car'], ['Fairlane', 1955, 1970, 'car'], ['Galaxie', 1959, 1974, 'car'], ['Falcon', 1960, 1970, 'car'], ['Mustang', 1965, 1973, 'car'], ['Torino', 1968, 1975, 'car']],
  Dodge: [['B / C-series pickup', 1950, 1960, 'truck'], ['D100 Sweptline pickup', 1961, 1971, 'truck'], ['D100 pickup', 1972, 1975, 'truck'], ['Power Wagon', 1950, 1968, 'truck'], ['Coronet', 1950, 1975, 'car', [1960, 1961, 1962, 1963, 1964]], ['Dart', 1960, 1975, 'car'], ['Polara', 1960, 1973, 'car'], ['Charger', 1966, 1975, 'car'], ['Super Bee', 1968, 1971, 'car'], ['Challenger', 1970, 1974, 'car']],
};

export const SOURCES = {
  'w-ad': { t: 'Wikipedia: Chevrolet Advance Design', u: 'https://en.wikipedia.org/wiki/Chevrolet_Advance_Design', what: '3100/3600/3800 series; 216 six 1947-53, 235 six 1954-55; column shift from 1948; Hydra-Matic option 1954-55; open driveshaft replaced the torque tube in 1955; tube shocks from 1950' },
  'ocmp-eng': { t: 'Old Car Manual Project: Chevrolet engine specifications', u: 'https://chevy.oldcarmanualproject.com/models/engine.htm', what: '1950 Series 3100 engine: 216 cid, 92 hp, 6.6:1, one-barrel' },
  'bm-3100': { t: 'Bare Metal Manual plates 3-1 and 5-1 (sourced kits and shop manual)', u: 'https://chevy.oldcarmanualproject.com/1948_51truckshop/51ctsm0301.htm', what: 'Solid I-beam front axle on leaf springs; four-wheel hydraulic drums' },
  'w-mus1': { t: 'Wikipedia: Ford Mustang (first generation)', u: 'https://en.wikipedia.org/wiki/Ford_Mustang_(first_generation)', what: 'Engine tables by model year with codes and ratings; GT Equipment Package with disc brakes; C4 Cruise-O-Matic; V/W Cobra Jet axles; 351 HO mandatory Toploader and N-case' },
  'w-mach1': { t: 'Wikipedia: Ford Mustang Mach 1', u: 'https://en.wikipedia.org/wiki/Mustang_Mach_1', what: 'Mach 1 standard and optional engines, transmissions and axles by year, 1969-73' },
  'w-b302': { t: 'Wikipedia: Boss 302 Mustang', u: 'https://en.wikipedia.org/wiki/Boss_302_Mustang', what: 'G-code 302, 290 hp; four-speed; front disc brakes, larger sway bars, heavier spindles, reinforced shock towers' },
  'ms-b302': { t: 'Mustang Specs: 1970 Ford Mustang Boss 302', u: 'https://www.mustangspecs.com/1970-ford-mustang-boss/', what: 'Close-ratio four-speed, 3.50 Traction-Lok, front power discs, staggered-shock competition suspension, 16:1 steering box' },
  'b302-axle': { t: 'Boss302.com: Drag Pak and Boss 302 axle ratios', u: 'https://www.boss302.com/dragpak.php', what: '1969 Boss 302: 3.50 only (3.91 and 4.30 not released); 1970: 4.30 came with an oil cooler' },
  'w-b429': { t: 'Wikipedia: Boss 429', u: 'https://en.wikipedia.org/wiki/Boss_429', what: '429 semi-hemi, 375 hp, 735 cfm Holley; four-speed only; 3.91 Traction-Lok; first Mustang rear sway bar; battery in trunk' },
  'crg-model': { t: 'Camaro Research Group: 67-69 Camaro model information', u: 'https://camaros.org/model.shtml', what: 'Base, SS, Z28, COPO contents: standard engines, Muncie four-speed and 12-bolt on Z28, disc brakes on SS350, multi-leaf springs 1968-69' },
  'crg-eng': { t: 'Camaro Research Group: 67-69 engine codes', u: 'https://camaros.org/engine.shtml', what: 'RPO engines with cid and rated hp: L26, L22, LF7, L14, L30, LM1, L65, L48, L35, L34, L78, Z28, L72, ZL1' },
  'w-cam1': { t: 'Wikipedia: Chevrolet Camaro (first generation)', u: 'https://en.wikipedia.org/wiki/Chevrolet_Camaro_(first_generation)', what: 'Transmissions offered 1967-69 (Powerglide, TH350 from 1968, TH400 on SS396, Torque-Drive 1969); 1969 Z/28 3.73 standard; JL8 four-wheel discs 1969' },
  'w-cam2': { t: 'Wikipedia: Chevrolet Camaro (second generation)', u: 'https://en.wikipedia.org/wiki/Chevrolet_Camaro_(second_generation)', what: '1970-75 engines by year: 250 six, 307, 350, SS 396 (402), LT-1 Z/28; TH400 optional on 1970 Z/28' },
  'w-chev': { t: 'Wikipedia: Chevrolet Chevelle', u: 'https://en.wikipedia.org/wiki/Chevrolet_Chevelle', what: 'Series and SS packages by year, engines with ratings, transmissions, front discs optional 1967 and standard 1973' },
  'w-chg': { t: 'Wikipedia: Dodge Charger (B-body)', u: 'https://en.wikipedia.org/wiki/Dodge_Charger_(B-body)', what: 'Trims and engines by year 1966-75; A833 four-speed; A727 TorqueFlite on Daytona; Daytona 3.23 8-3/4; 1972 Dana 60 with 440 four-speed' },
  'w-chal': { t: 'Wikipedia: Dodge Challenger (1970)', u: 'https://en.wikipedia.org/wiki/Dodge_Challenger_(1970)', what: 'Base, R/T, T/A, Rallye engines and transmissions by year; T/A 3.55 or 3.90, front discs, Rallye suspension' },
  'w-bee': { t: 'Wikipedia: Dodge Super Bee', u: 'https://en.wikipedia.org/wiki/Dodge_Super_Bee', what: '383 Magnum standard; 426 Hemi; A12 440 Six Pack with Dana 60 4.10, 11 in HD drums; heavy-duty suspension' },
};

export const EQ = {
  // engines: Chevrolet
  'chev-216': { sys: 'engine', name: '216 cu in inline-6, 1-bbl, 92 hp' },
  'chev-235': { sys: 'engine', name: '235 cu in inline-6' },
  'chev-230': { sys: 'engine', name: '230 cu in inline-6 (L26), 140 hp' },
  'chev-250': { sys: 'engine', name: '250 cu in inline-6 (L22), 155 hp' },
  'chev-283': { sys: 'engine', name: '283 cu in V8, 4-bbl, 220 hp' },
  'chev-307': { sys: 'engine', name: '307 cu in V8 (L14), 200 hp' },
  'chev-327-210': { sys: 'engine', name: '327 cu in V8 (LF7), 210 hp' },
  'chev-327-275': { sys: 'engine', name: '327 cu in V8 (L30), 275 hp' },
  'chev-327': { sys: 'engine', name: '327 cu in V8, 4-bbl, 250 or 300 hp' },
  'chev-327-350': { sys: 'engine', name: '327 cu in V8 (L79), 350 hp' },
  'chev-302-z28': { sys: 'engine', name: '302 cu in V8 (Z28), 290 hp, Holley 4-bbl' },
  'chev-350-255': { sys: 'engine', name: '350 cu in V8 (LM1), 255 hp' },
  'chev-350-250': { sys: 'engine', name: '350 cu in V8 (L65), 250 hp' },
  'chev-350-ss': { sys: 'engine', name: '350 cu in V8 (L48), 295 hp (300 hp in 1969)' },
  'chev-350': { sys: 'engine', name: '350 cu in V8' },
  'chev-350-lt1': { sys: 'engine', name: '350 cu in V8 (LT-1), Holley 4-bbl, 360 hp gross 1970' },
  'chev-396-325': { sys: 'engine', name: '396 cu in V8 (L35), 325 hp' },
  'chev-396-350': { sys: 'engine', name: '396 cu in V8 (L34), 350 hp (360 hp in 1966 Chevelle)' },
  'chev-396-375': { sys: 'engine', name: '396 cu in V8 (L78), 375 hp' },
  'chev-396-z16': { sys: 'engine', name: '396 cu in V8 Turbo-Jet (Z16)' },
  'chev-402': { sys: 'engine', name: '402 cu in V8 (badged 396)' },
  'chev-400': { sys: 'engine', name: '400 cu in V8' },
  'chev-427-l72': { sys: 'engine', name: '427 cu in V8 (L72), 425 hp, iron block' },
  'chev-427-zl1': { sys: 'engine', name: '427 cu in V8 (ZL1), 430 hp, aluminum block and heads' },
  'chev-454-ls5': { sys: 'engine', name: '454 cu in V8 (LS5), 360 hp gross 1970' },
  'chev-454-ls6': { sys: 'engine', name: '454 cu in V8 (LS6), 450 hp, 800 cfm Holley' },
  'chev-454': { sys: 'engine', name: '454 cu in V8' },
  // engines: Ford
  'ford-170': { sys: 'engine', name: '170 cu in inline-6 (U), 105 hp' },
  'ford-200': { sys: 'engine', name: '200 cu in inline-6 (T), 1-bbl' },
  'ford-250': { sys: 'engine', name: '250 cu in inline-6 (L), 1-bbl' },
  'ford-289-2v': { sys: 'engine', name: '289 cu in V8 (C), 2-bbl' },
  'ford-289-4v': { sys: 'engine', name: '289 cu in V8 (A), 4-bbl, 225 hp' },
  'ford-289-hipo': { sys: 'engine', name: '289 cu in HiPo V8 (K), 4-bbl, 271 hp' },
  'ford-302-2v': { sys: 'engine', name: '302 cu in V8 (F), 2-bbl' },
  'ford-302-4v': { sys: 'engine', name: '302 cu in V8 (J), 230 hp' },
  'ford-302-boss': { sys: 'engine', name: '302 cu in Boss V8 (G), 4-bbl, 290 hp, solid lifters, 4-bolt mains' },
  'ford-351w-2v': { sys: 'engine', name: '351 cu in Windsor V8, 2-bbl, 250 hp' },
  'ford-351w-4v': { sys: 'engine', name: '351 cu in Windsor V8, 4-bbl, 290 hp' },
  'ford-351c-2v': { sys: 'engine', name: '351 cu in Cleveland V8 (H), 2-bbl' },
  'ford-351c-4v': { sys: 'engine', name: '351 cu in Cleveland V8 (M), 4-bbl' },
  'ford-351c-cj': { sys: 'engine', name: '351 cu in Cleveland Cobra Jet V8 (Q), 4-bbl' },
  'ford-351c-boss': { sys: 'engine', name: '351 cu in Boss Cleveland V8 (R), 4-bbl, 330 hp' },
  'ford-351c-ho': { sys: 'engine', name: '351 cu in Cleveland HO V8 (R), 4-bbl, 275 hp net' },
  'ford-390-2v': { sys: 'engine', name: '390 cu in FE V8 (X), 2-bbl, 270 hp' },
  'ford-390-4v': { sys: 'engine', name: '390 cu in FE V8 (S), 4-bbl' },
  'ford-428-cj': { sys: 'engine', name: '428 cu in Cobra Jet / Super Cobra Jet V8, 4-bbl, 335 hp' },
  'ford-429-cj': { sys: 'engine', name: '429 cu in Cobra Jet V8 (C), Rochester Quadrajet, 370 hp' },
  'ford-429-scj': { sys: 'engine', name: '429 cu in Super Cobra Jet V8 (J), Holley 4-bbl, 375 hp' },
  'ford-429-boss': { sys: 'engine', name: '429 cu in Boss V8 (semi-hemi heads), 735 cfm Holley, 375 hp' },
  // engines: Chrysler
  'mopar-198': { sys: 'engine', name: '198 cu in Slant-6' },
  'mopar-225': { sys: 'engine', name: '225 cu in Slant-6' },
  'mopar-318': { sys: 'engine', name: '318 cu in V8, 2-bbl' },
  'mopar-340': { sys: 'engine', name: '340 cu in V8, 4-bbl' },
  'mopar-340-6': { sys: 'engine', name: '340 Six Pack V8 (3x2-bbl), 290 hp' },
  'mopar-360': { sys: 'engine', name: '360 cu in V8' },
  'mopar-361': { sys: 'engine', name: '361 cu in V8, 2-bbl' },
  'mopar-383-2v': { sys: 'engine', name: '383 cu in V8, 2-bbl' },
  'mopar-383-4v': { sys: 'engine', name: '383 cu in Magnum V8, 4-bbl' },
  'mopar-400': { sys: 'engine', name: '400 cu in V8' },
  'mopar-440': { sys: 'engine', name: '440 cu in Magnum V8, 4-bbl, 375 hp gross' },
  'mopar-440-6': { sys: 'engine', name: '440 Six Pack V8 (3x2-bbl Holley), 390 hp' },
  'mopar-426-hemi': { sys: 'engine', name: '426 cu in Hemi V8, 425 hp' },
  // transmissions
  'gm-3spd-col': { sys: 'trans', name: '3-speed manual, column shift' },
  'manual-3spd': { sys: 'trans', name: '3-speed manual' },
  'manual-4spd': { sys: 'trans', name: '4-speed manual' },
  'gm-hydramatic': { sys: 'trans', name: 'Hydra-Matic 4-speed automatic' },
  'gm-saginaw-4': { sys: 'trans', name: 'Saginaw 4-speed manual (cast iron)' },
  'gm-muncie-4': { sys: 'trans', name: 'Muncie 4-speed manual' },
  'gm-powerglide': { sys: 'trans', name: 'Powerglide 2-speed automatic' },
  'gm-torque-drive': { sys: 'trans', name: 'Torque-Drive 2-speed semi-automatic' },
  'gm-th350': { sys: 'trans', name: 'Turbo Hydra-Matic 350' },
  'gm-th400': { sys: 'trans', name: 'Turbo Hydra-Matic 400' },
  'gm-thm': { sys: 'trans', name: 'Turbo Hydra-Matic 3-speed automatic' },
  'ford-c4': { sys: 'trans', name: 'C4 Cruise-O-Matic 3-speed automatic' },
  'ford-fmx': { sys: 'trans', name: 'FMX 3-speed automatic' },
  'ford-c6': { sys: 'trans', name: 'C6 3-speed automatic' },
  'ford-toploader': { sys: 'trans', name: 'Toploader 4-speed manual' },
  'ford-toploader-cr': { sys: 'trans', name: 'Toploader 4-speed manual, close ratio', is: 'ford-toploader' },
  'mopar-a833': { sys: 'trans', name: 'A833 4-speed manual' },
  'mopar-a727': { sys: 'trans', name: 'A727 TorqueFlite 3-speed automatic' },
  'mopar-torqueflite': { sys: 'trans', name: 'TorqueFlite 3-speed automatic' },
  // rear axles
  'gm-torque-tube': { sys: 'axle', name: 'Enclosed torque-tube drive, banjo rear axle' },
  'gm-open-drive': { sys: 'axle', name: 'Open driveshaft (Hotchkiss) rear axle' },
  'gm-12bolt': { sys: 'axle', name: 'GM 12-bolt (car)' },
  'gm-8.5': { sys: 'axle', name: 'GM 8-1/2 in rear axle' },
  'ford-9in': { sys: 'axle', name: 'Ford 9-inch' },
  'ford-9in-n': { sys: 'axle', name: 'Ford 9-inch, N-case', is: 'ford-9in' },
  'chrysler-8.75': { sys: 'axle', name: 'Chrysler 8-3/4 in' },
  'dana-60': { sys: 'axle', name: 'Dana 60' },
  // brakes
  'drum-4': { sys: 'brakes', name: 'Four-wheel hydraulic drums' },
  'drum-4-hd11': { sys: 'brakes', name: 'Heavy-duty 11 in drums' },
  'disc-front': { sys: 'brakes', name: 'Front disc, rear drum' },
  'disc-front-power': { sys: 'brakes', name: 'Power front disc, rear drum', is: 'disc-front' },
  'disc-4-jl8': { sys: 'brakes', name: 'Four-wheel disc (RPO JL8)' },
  // suspension
  'ibeam-leaf': { sys: 'susp', name: 'Solid I-beam front axle on leaf springs, tube shocks' },
  'ford-comp-susp': { sys: 'susp', name: 'Competition suspension (HD springs and shocks)' },
  'ford-b302-susp': { sys: 'susp', name: 'Competition suspension: staggered rear shocks, HD front bar, heavier spindles, reinforced towers' },
  'ford-b429-susp': { sys: 'susp', name: 'Boss 429 handling: 3/4 in rear sway bar (first on a Mustang), battery in trunk' },
  'gm-ss-susp': { sys: 'susp', name: 'SS chassis: multi-leaf rear springs (1968-69)' },
  'gm-z28-susp': { sys: 'susp', name: 'Z28 heavy-duty: matched springs, 4-leaf rear, 15 in wheels' },
  'gm-ss396-susp': { sys: 'susp', name: 'SS 396: higher-rate front springs, recalibrated shocks, thicker front bar' },
  'mopar-hd-susp': { sys: 'susp', name: 'Heavy-duty suspension' },
  'mopar-rallye-susp': { sys: 'susp', name: 'Rallye suspension: HD parts, stiffer rear springs' },
};

const SYSNAMES = { engine: 'Engine', trans: 'Transmission', axle: 'Rear axle', brakes: 'Brakes', susp: 'Suspension' };
export { SYSNAMES };

/* Sub-models. Model names must match MODELS. */
const MUS = 'Ford|Mustang', CAM = 'Chevrolet|Camaro';
export const SUBS = {
  'Chevrolet|3100 pickup · Advance Design': [
    { id: '3100', name: '3100 ½-ton', from: 1950, to: 1953, eq: { engine: ['chev-216'], trans: ['gm-3spd-col', 'manual-4spd'], axle: ['gm-torque-tube'], brakes: ['drum-4'], susp: ['ibeam-leaf'] }, std: { engine: 'chev-216', trans: 'gm-3spd-col' }, st: 'sourced', src: ['w-ad', 'ocmp-eng', 'bm-3100'] },
    { id: '3100', name: '3100 ½-ton', from: 1954, to: 1954, eq: { engine: ['chev-235'], trans: ['gm-3spd-col', 'manual-4spd', 'gm-hydramatic'], axle: ['gm-torque-tube'], brakes: ['drum-4'], susp: ['ibeam-leaf'] }, std: { engine: 'chev-235', trans: 'gm-3spd-col' }, notes: 'Hydra-Matic was a paid option from 1954.', st: 'sourced', src: ['w-ad', 'bm-3100'] },
    { id: '3100', name: '3100 ½-ton', from: 1955, to: 1955, eq: { engine: ['chev-235'], trans: ['gm-3spd-col', 'manual-4spd', 'gm-hydramatic'], axle: ['gm-open-drive'], brakes: ['drum-4'], susp: ['ibeam-leaf'] }, std: { engine: 'chev-235', trans: 'gm-3spd-col' }, notes: '1955 first series: open driveshaft replaced the torque tube.', st: 'sourced', src: ['w-ad', 'bm-3100'] },
    { id: '3600', name: '3600 ¾-ton', from: 1950, to: 1955, eq: {}, notes: 'Heavier-duty series. Its brakes, axle and springs differ from the 3100; equipment not added until sourced.', st: 'sourced', src: ['w-ad'] },
    { id: '3800', name: '3800 1-ton', from: 1950, to: 1955, eq: {}, notes: 'One-ton series. Equipment not added until sourced.', st: 'sourced', src: ['w-ad'] },
  ],
  [MUS]: [
    { id: 'base', name: 'Base (hardtop, fastback, convertible)', from: 1965, to: 1965, eq: { engine: ['ford-170', 'ford-200', 'ford-289-2v', 'ford-289-4v', 'ford-289-hipo'], trans: ['manual-3spd', 'ford-c4'] }, notes: 'The 170 six was used on early (1964½) cars. Factory 4-speed and other options not added until sourced.', st: 'sourced', src: ['w-mus1'] },
    { id: 'base', name: 'Base (hardtop, fastback, convertible)', from: 1966, to: 1966, eq: { engine: ['ford-200', 'ford-289-2v', 'ford-289-4v', 'ford-289-hipo'], trans: ['manual-3spd', 'ford-c4'] }, st: 'sourced', src: ['w-mus1'] },
    { id: 'base', name: 'Base (hardtop, fastback, convertible)', from: 1967, to: 1967, eq: { engine: ['ford-200', 'ford-289-2v', 'ford-289-4v', 'ford-289-hipo', 'ford-390-4v'] }, st: 'sourced', src: ['w-mus1'] },
    { id: 'base', name: 'Base (hardtop, fastback, convertible)', from: 1968, to: 1968, eq: { engine: ['ford-200', 'ford-289-2v', 'ford-302-2v', 'ford-302-4v', 'ford-390-2v', 'ford-390-4v', 'ford-428-cj'] }, st: 'sourced', src: ['w-mus1'] },
    { id: 'gt', name: 'GT Equipment Group', from: 1965, to: 1966, eq: { engine: ['ford-289-4v', 'ford-289-hipo'], trans: ['manual-3spd', 'ford-c4'], brakes: ['disc-front'] }, std: { brakes: 'disc-front' }, notes: 'V8 only (most often the 225 hp 289), fog lamps, rocker stripes, GT gauges, front disc brakes.', st: 'draft', src: ['w-mus1'] },
    { id: 'gt', name: 'GT Equipment Group', from: 1967, to: 1968, eq: { brakes: ['disc-front'] }, std: { brakes: 'disc-front' }, notes: 'Front disc brakes were GT equipment. Which V8s the GT required is not sourced yet. Dropped after 1969.', st: 'draft', src: ['w-mus1'] },
    { id: 'base', name: 'Base', from: 1969, to: 1969, eq: { engine: ['ford-200', 'ford-250', 'ford-302-2v', 'ford-351w-2v', 'ford-351w-4v', 'ford-390-4v', 'ford-428-cj'] }, ratios: 'Cobra Jet with V or W axle: 3.91 or 4.30 locking', st: 'draft', src: ['w-mus1'] },
    { id: 'grande', name: 'Grandé (hardtop)', from: 1969, to: 1973, eq: {}, notes: 'Luxury hardtop: soft ride, extra sound deadening, wood-grain interior, vinyl roof from 1971. Engine choices not sourced per trim yet.', st: 'sourced', src: ['w-mus1'] },
    { id: 'mach1', name: 'Mach 1 (SportsRoof)', from: 1969, to: 1969, eq: { engine: ['ford-351w-2v', 'ford-351w-4v', 'ford-390-4v', 'ford-428-cj'], trans: ['manual-3spd', 'manual-4spd', 'ford-fmx', 'ford-c6'], axle: ['ford-9in'], susp: ['ford-comp-susp'] }, std: { engine: 'ford-351w-2v', trans: 'manual-3spd', axle: 'ford-9in' }, ratios: 'Standard 9-inch 28-spline open; Traction-Lok optional; 428 CJ/SCJ 3.91 or 4.30', notes: 'FMX with small blocks, C6 with big blocks. 428 CJ with or without Ram Air.', st: 'sourced', src: ['w-mach1', 'w-mus1'] },
    { id: 'boss302', name: 'Boss 302', from: 1969, to: 1969, eq: { engine: ['ford-302-boss'], trans: ['ford-toploader-cr'], brakes: ['disc-front-power'], susp: ['ford-b302-susp'] }, std: { engine: 'ford-302-boss', trans: 'ford-toploader-cr', brakes: 'disc-front-power' }, ratios: '3.50 only (3.91 and 4.30 not released for 1969)', st: 'sourced', src: ['w-b302', 'ms-b302', 'b302-axle'] },
    { id: 'boss429', name: 'Boss 429', from: 1969, to: 1970, eq: { engine: ['ford-429-boss'], trans: ['manual-4spd'], susp: ['ford-b429-susp'] }, std: { engine: 'ford-429-boss', trans: 'manual-4spd' }, ratios: '3.91 Traction-Lok', notes: 'Hydraulic lifters in 1969, solid in 1970. Hurst shifter standard in 1970. 859 built for 1969, 499 for 1970.', st: 'sourced', src: ['w-b429'] },
    { id: 'base', name: 'Base', from: 1970, to: 1970, eq: { engine: ['ford-200', 'ford-250', 'ford-302-2v', 'ford-351c-2v', 'ford-351c-4v', 'ford-428-cj'] }, st: 'draft', src: ['w-mus1'] },
    { id: 'mach1', name: 'Mach 1 (SportsRoof)', from: 1970, to: 1970, eq: { engine: ['ford-351c-2v', 'ford-351w-2v', 'ford-351c-4v', 'ford-428-cj'] }, notes: '351 Cleveland 2V or 4V (M code, 300 hp); some early cars kept the Windsor 2V. 428 CJ listed for 1970 Mustangs; Mach 1 pairing not separately sourced.', st: 'draft', src: ['w-mach1', 'w-mus1'] },
    { id: 'boss302', name: 'Boss 302', from: 1970, to: 1970, eq: { engine: ['ford-302-boss'], trans: ['ford-toploader-cr'], brakes: ['disc-front-power'], susp: ['ford-b302-susp'] }, std: { engine: 'ford-302-boss', trans: 'ford-toploader-cr', brakes: 'disc-front-power' }, ratios: '3.50 Traction-Lok; 4.30 came with an engine oil cooler', notes: '7,013 built.', st: 'sourced', src: ['w-b302', 'ms-b302', 'b302-axle'] },
    { id: 'base', name: 'Base', from: 1971, to: 1971, eq: { engine: ['ford-250', 'ford-302-2v', 'ford-351c-2v', 'ford-351c-4v'] }, st: 'draft', src: ['w-mus1'] },
    { id: 'mach1', name: 'Mach 1 (SportsRoof)', from: 1971, to: 1971, eq: { engine: ['ford-302-2v', 'ford-351c-2v', 'ford-351c-4v', 'ford-351c-cj', 'ford-429-cj', 'ford-429-scj'], trans: ['manual-3spd'], susp: ['ford-comp-susp'] }, std: { engine: 'ford-302-2v', trans: 'manual-3spd', susp: 'ford-comp-susp' }, ratios: 'Drag Pak 3.91 (V) or 4.11 (Y) made a 429 a Super Cobra Jet', notes: '351 CJ (Q) from May 1971.', st: 'sourced', src: ['w-mach1', 'w-mus1'] },
    { id: 'boss351', name: 'Boss 351', from: 1971, to: 1971, eq: { engine: ['ford-351c-boss'] }, std: { engine: 'ford-351c-boss' }, notes: 'Transmission and axle not added until sourced.', st: 'sourced', src: ['w-mus1'] },
    { id: 'base', name: 'Base', from: 1972, to: 1973, eq: { engine: ['ford-250', 'ford-302-2v', 'ford-351c-2v', 'ford-351c-cj'] }, notes: 'Ratings are SAE net from 1972.', st: 'draft', src: ['w-mus1'] },
    { id: 'mach1', name: 'Mach 1 (SportsRoof)', from: 1972, to: 1972, eq: { engine: ['ford-302-2v', 'ford-351c-2v', 'ford-351c-cj', 'ford-351c-ho'] }, std: { engine: 'ford-302-2v' }, notes: '429s dropped. The 351 HO (R code, 398 built) required the Toploader 4-speed and an N-case 9-inch.', st: 'sourced', src: ['w-mach1', 'w-mus1'] },
    { id: '351ho', name: '351 HO', from: 1972, to: 1972, eq: { engine: ['ford-351c-ho'], trans: ['ford-toploader'], axle: ['ford-9in-n'] }, std: { engine: 'ford-351c-ho', trans: 'ford-toploader', axle: 'ford-9in-n' }, notes: '398 built, all at Dearborn. First full-time cold-air induction on a Mustang.', st: 'sourced', src: ['w-mus1'] },
    { id: 'mach1', name: 'Mach 1 (SportsRoof)', from: 1973, to: 1973, eq: { engine: ['ford-302-2v', 'ford-351c-2v', 'ford-351c-cj'] }, notes: 'Options as 1972 less the 351 HO. Ram Air only with the 351-2V.', st: 'sourced', src: ['w-mach1', 'w-mus1'] },
  ],
  [CAM]: [
    { id: 'base', name: 'Base (coupe, convertible)', from: 1967, to: 1968, eq: { engine: ['chev-230', 'chev-250', 'chev-327-210', 'chev-327-275'], trans: ['manual-3spd', 'manual-4spd', 'gm-saginaw-4', 'gm-powerglide', 'gm-th350'] }, std: { engine: 'chev-230', trans: 'manual-3spd' }, notes: 'RS appearance package could be added to any Camaro; it changes no mechanical parts. The L30 327/275 with M20 four-speed used a cast-iron Saginaw. TH350 from 1968.', st: 'sourced', src: ['crg-model', 'crg-eng', 'w-cam1'] },
    { id: 'base', name: 'Base (coupe, convertible)', from: 1969, to: 1969, eq: { engine: ['chev-230', 'chev-250', 'chev-327-210', 'chev-307', 'chev-350-255', 'chev-350-250'], trans: ['manual-3spd', 'manual-4spd', 'gm-muncie-4', 'gm-powerglide', 'gm-th350', 'gm-torque-drive'], axle: ['gm-12bolt'], brakes: ['disc-4-jl8'] }, std: { engine: 'chev-230', trans: 'manual-3spd' }, notes: 'Base V8 was the 327 until the 307 replaced it late in 1969. LM1 350/255 cars used the 12-bolt and, with a four-speed, a Muncie. RS appearance package fits any Camaro.', st: 'sourced', src: ['crg-model', 'crg-eng', 'w-cam1'] },
    { id: 'ss', name: 'SS (Super Sport)', from: 1967, to: 1969, eq: { engine: ['chev-350-ss', 'chev-396-325', 'chev-396-350', 'chev-396-375'], trans: ['manual-3spd', 'gm-muncie-4', 'gm-powerglide', 'gm-th350', 'gm-th400'], axle: ['gm-12bolt'], brakes: ['disc-front'], susp: ['gm-ss-susp'] }, std: { engine: 'chev-350-ss' }, notes: 'SS350s included front disc brakes and dual exhaust. All 67-69 factory big-block Camaros are SS (except COPO 427s). TH400 only in big-block cars. Some 1969 SS350 Powerglide cars did not get the 12-bolt.', st: 'sourced', src: ['crg-model', 'crg-eng', 'w-cam1'] },
    { id: 'z28', name: 'Z/28 (coupe)', from: 1967, to: 1969, eq: { engine: ['chev-302-z28'], trans: ['gm-muncie-4'], axle: ['gm-12bolt'], brakes: ['disc-front-power'], susp: ['gm-z28-susp'] }, std: { engine: 'chev-302-z28', trans: 'gm-muncie-4', axle: 'gm-12bolt', brakes: 'disc-front-power' }, ratios: '1969: 3.73 standard; Positraction optional', notes: 'No automatic or A/C. Power front discs were required but priced separately.', st: 'sourced', src: ['crg-model', 'crg-eng', 'w-cam1'] },
    { id: 'copo', name: 'COPO 427 (9561 L72 / 9560 ZL1)', from: 1969, to: 1969, eq: { engine: ['chev-427-l72', 'chev-427-zl1'], axle: ['gm-12bolt'] }, ratios: 'ZL1: 12-bolt 4.10', notes: 'Central Office Production Order cars, not SS models. No A/C, no convertibles.', st: 'sourced', src: ['crg-model', 'crg-eng'] },
    { id: 'base', name: 'Base', from: 1970, to: 1972, eq: { engine: ['chev-250', 'chev-307', 'chev-350'] }, notes: 'Ratings are SAE net from 1972. RS appearance package through 1972.', st: 'draft', src: ['w-cam2'] },
    { id: 'ss', name: 'SS (SS 350 / SS 396)', from: 1970, to: 1972, eq: { engine: ['chev-350', 'chev-402'] }, notes: 'The SS 396 actually displaced 402 cu in. Last year for the SS and the big block was 1972.', st: 'sourced', src: ['w-cam2'] },
    { id: 'z28', name: 'Z/28', from: 1970, to: 1974, eq: { engine: ['chev-350-lt1'], trans: ['manual-4spd', 'gm-th400'] }, std: { engine: 'chev-350-lt1' }, notes: 'LT-1: 360 hp gross 1970, 330 gross 1971, 255 net 1972; 245 net with hydraulic lifters 1973. TH400 offered with the Z/28 for the first time in 1970. RPO Z28 ended after 1974.', st: 'sourced', src: ['w-cam2'] },
  ],
  'Chevrolet|Chevelle': [
    { id: 'malibu-ss', name: 'Malibu SS', from: 1964, to: 1965, eq: { engine: ['chev-283', 'chev-327', 'chev-327-350'], trans: ['manual-3spd', 'gm-muncie-4', 'gm-powerglide'] }, notes: '327/350 (L79) for 1965.', st: 'draft', src: ['w-chev'] },
    { id: 'z16', name: 'Malibu SS 396 (Z16)', from: 1965, to: 1965, eq: { engine: ['chev-396-z16'], trans: ['gm-muncie-4'] }, std: { engine: 'chev-396-z16', trans: 'gm-muncie-4' }, notes: 'Wide-ratio Muncie four-speed only; narrowed rear axle.', st: 'sourced', src: ['w-chev'] },
    { id: 'ss396', name: 'SS 396', from: 1966, to: 1968, eq: { engine: ['chev-396-325', 'chev-396-350', 'chev-396-375'], susp: ['gm-ss396-susp'] }, std: { engine: 'chev-396-325' }, notes: 'Its own series 1966-68. Mid engine rated 360 hp in 1966, 350 from 1967. The 375 hp 396 came late in 1967. Front discs optional from 1967.', st: 'sourced', src: ['w-chev'] },
    { id: 'ss396', name: 'SS 396 (Z25 package)', from: 1969, to: 1970, eq: { engine: ['chev-396-325', 'chev-396-350', 'chev-396-375', 'chev-402'] }, notes: 'An option package on two-door models from 1969. 1970 cars use the 402, still badged 396.', st: 'draft', src: ['w-chev'] },
    { id: 'ss454', name: 'SS 454 (Z15)', from: 1970, to: 1970, eq: { engine: ['chev-454-ls5', 'chev-454-ls6'] }, std: { engine: 'chev-454-ls5' }, st: 'sourced', src: ['w-chev'] },
    { id: 'ss', name: 'Malibu SS', from: 1971, to: 1972, eq: { engine: ['chev-350', 'chev-402', 'chev-454-ls5', 'chev-454'] }, notes: '1971 standard SS engine was a 350 2-bbl; LS6 dropped early in 1971. Ratings net from 1972.', st: 'draft', src: ['w-chev'] },
    { id: 'malibu-ss', name: 'Malibu SS', from: 1973, to: 1973, eq: { engine: ['chev-350', 'chev-454'], trans: ['manual-3spd', 'manual-4spd', 'gm-thm'], axle: ['gm-8.5'], brakes: ['disc-front'] }, std: { brakes: 'disc-front' }, notes: 'Front discs standard on all 1973 Chevelles. SS dropped at year end.', st: 'draft', src: ['w-chev'] },
  ],
  'Dodge|Charger': [
    { id: 'base', name: 'Charger', from: 1966, to: 1966, eq: { engine: ['mopar-318', 'mopar-361', 'mopar-383-4v', 'mopar-426-hemi'], trans: ['manual-3spd', 'mopar-a833', 'mopar-torqueflite'] }, std: { engine: 'mopar-318', trans: 'manual-3spd' }, notes: '468 Hemi cars built.', st: 'sourced', src: ['w-chg'] },
    { id: 'base', name: 'Charger', from: 1967, to: 1967, eq: { engine: ['mopar-318', 'mopar-383-2v', 'mopar-383-4v', 'mopar-440', 'mopar-426-hemi'] }, std: { engine: 'mopar-318' }, st: 'sourced', src: ['w-chg'] },
    { id: 'rt', name: 'R/T', from: 1968, to: 1970, eq: { engine: ['mopar-440', 'mopar-426-hemi', 'mopar-440-6'] }, std: { engine: 'mopar-440' }, notes: '440 Six Pack added for 1970. SE could be combined with R/T from 1969.', st: 'sourced', src: ['w-chg'] },
    { id: 'base', name: 'Charger / SE', from: 1968, to: 1970, eq: { engine: ['mopar-225', 'mopar-318', 'mopar-383-2v', 'mopar-383-4v'] }, notes: '225 Slant-6 replaced the 318 as base engine mid-1968.', st: 'draft', src: ['w-chg'] },
    { id: 'c500', name: 'Charger 500', from: 1969, to: 1969, eq: { trans: ['mopar-torqueflite'] }, std: { trans: 'mopar-torqueflite' }, notes: 'Aero body for NASCAR homologation. Engines not added until sourced.', st: 'draft', src: ['w-chg'] },
    { id: 'daytona', name: 'Daytona', from: 1969, to: 1969, eq: { engine: ['mopar-440', 'mopar-426-hemi'], trans: ['mopar-a727', 'mopar-a833'], axle: ['chrysler-8.75'] }, std: { engine: 'mopar-440', trans: 'mopar-a727', axle: 'chrysler-8.75' }, ratios: '3.23 (489 case 8-3/4)', notes: 'A833 four-speed a no-cost option with the Hemi. 503 U.S. cars.', st: 'sourced', src: ['w-chg'] },
    { id: 'superbee', name: 'Super Bee', from: 1971, to: 1971, eq: { engine: ['mopar-383-4v', 'mopar-340'] }, std: { engine: 'mopar-383-4v' }, notes: 'One year on the Charger body. 340 was a $44 option over the low-compression 383.', st: 'draft', src: ['w-chg'] },
    { id: 'rt', name: 'R/T', from: 1971, to: 1971, eq: { engine: ['mopar-440', 'mopar-440-6', 'mopar-426-hemi'] }, notes: 'Last year for the 440 Six Pack.', st: 'draft', src: ['w-chg'] },
    { id: 'rallye', name: 'Rallye', from: 1972, to: 1972, eq: { engine: ['mopar-340', 'mopar-400', 'mopar-440'], trans: ['mopar-a833'], axle: ['dana-60'] }, ratios: 'Dana 60 only with 440 four-speed, HD suspension, 3.54', notes: 'Replaced the R/T. Pistol-grip four-speed with 340, 400 and 440.', st: 'draft', src: ['w-chg'] },
    { id: 'rallye', name: 'Rallye', from: 1973, to: 1974, eq: { engine: ['mopar-318', 'mopar-340', 'mopar-360', 'mopar-400', 'mopar-440'] }, notes: '340 only on the Rallye in 1973; replaced by a 360 4-bbl in 1974. No four-speed with the 440 in 1974.', st: 'draft', src: ['w-chg'] },
  ],
  'Dodge|Challenger': [
    { id: 'base', name: 'Challenger / SE', from: 1970, to: 1970, eq: { engine: ['mopar-225', 'mopar-318', 'mopar-340', 'mopar-383-2v', 'mopar-383-4v'], trans: ['manual-3spd', 'manual-4spd', 'mopar-torqueflite'] }, std: { engine: 'mopar-225', trans: 'manual-3spd' }, notes: '383 2-bbl came only with TorqueFlite; no four-speed with the 225 or 383 2-bbl.', st: 'sourced', src: ['w-chal'] },
    { id: 'rt', name: 'R/T', from: 1970, to: 1970, eq: { engine: ['mopar-383-4v', 'mopar-440', 'mopar-440-6', 'mopar-426-hemi'], trans: ['manual-3spd', 'manual-4spd', 'mopar-torqueflite'] }, std: { engine: 'mopar-383-4v', trans: 'manual-3spd' }, st: 'sourced', src: ['w-chal'] },
    { id: 'ta', name: 'T/A', from: 1970, to: 1970, eq: { engine: ['mopar-340-6'], trans: ['mopar-torqueflite', 'manual-4spd'], brakes: ['disc-front'], susp: ['mopar-rallye-susp'] }, std: { engine: 'mopar-340-6', brakes: 'disc-front', susp: 'mopar-rallye-susp' }, ratios: '3.55 or 3.90', notes: 'Hurst-shifted four-speed. E60x15 front, G60x15 rear tires. 2,539 built.', st: 'sourced', src: ['w-chal'] },
    { id: 'base', name: 'Challenger', from: 1971, to: 1971, eq: { engine: ['mopar-198', 'mopar-225', 'mopar-318', 'mopar-340', 'mopar-383-2v'] }, notes: 'The 198 six was coupe only.', st: 'draft', src: ['w-chal'] },
    { id: 'rt', name: 'R/T', from: 1971, to: 1971, eq: { engine: ['mopar-383-4v', 'mopar-340', 'mopar-440', 'mopar-440-6', 'mopar-426-hemi'] }, std: { engine: 'mopar-383-4v' }, notes: '340 a no-cost option. Last year for the Hemi.', st: 'sourced', src: ['w-chal'] },
    { id: 'rallye', name: 'Rallye', from: 1972, to: 1972, eq: { engine: ['mopar-318', 'mopar-340'], trans: ['manual-3spd', 'manual-4spd', 'mopar-torqueflite'] }, std: { engine: 'mopar-318' }, ratios: '3.55 Sure-Grip only with the 340 and HD suspension', notes: 'Four-speed only with the 340.', st: 'sourced', src: ['w-chal'] },
    { id: 'base', name: 'Challenger', from: 1973, to: 1974, eq: { engine: ['mopar-318', 'mopar-340', 'mopar-360'] }, notes: 'V8 hardtop only. 340 for 1973; 360 4-bbl replaced it in 1974.', st: 'sourced', src: ['w-chal'] },
  ],
  'Dodge|Super Bee': [
    { id: 'superbee', name: 'Super Bee', from: 1968, to: 1970, eq: { engine: ['mopar-383-4v', 'mopar-426-hemi', 'mopar-440-6'], trans: ['manual-3spd', 'mopar-a833'], susp: ['mopar-hd-susp'] }, std: { engine: 'mopar-383-4v', susp: 'mopar-hd-susp' }, notes: '440 Six Pack (A12) from mid-1969.', st: 'sourced', src: ['w-bee'] },
    { id: 'a12', name: 'Super Bee A12 440 Six Pack', from: 1969, to: 1969, eq: { engine: ['mopar-440-6'], trans: ['mopar-a833', 'mopar-torqueflite'], axle: ['dana-60'], brakes: ['drum-4-hd11'] }, std: { engine: 'mopar-440-6', axle: 'dana-60', brakes: 'drum-4-hd11' }, ratios: 'Dana 60, 4.10', notes: '"1969½" option A12: black steel wheels, G70x15 tires. 1,907 built.', st: 'sourced', src: ['w-bee'] },
  ],
};

/* ---------- helpers ---------- */
export const modelLine = (make, model, year) => (MODELS[make] || []).find(g => g[0] === model && (year == null || (year >= g[1] && year <= g[2])));
export const subsFor = (make, model, year) => (SUBS[make + '|' + model] || []).filter(s => year >= s.from && year <= s.to);
export const yearsFor = g => { const ys = []; for (let y = g[1]; y <= g[2]; y++) if (!(g[4] || []).includes(y)) ys.push(y); return ys; };
/* The equipment a vehicle has, per system: the picked option, else the sub-model's standard item, else the only item offered. */
export function equipped(v) {
  const s = v.sub && subsFor(v.make, v.model, v.year).find(x => x.id === v.sub); if (!s) return {};
  const out = {};
  for (const [sys, ids] of Object.entries(s.eq || {})) {
    const pick = v.cfg && v.cfg[sys];
    out[sys] = ids.includes(pick) ? pick : s.std && s.std[sys] ? s.std[sys] : ids.length === 1 ? ids[0] : null;
  }
  return out;
}
/* True when equipment `id` is `want` or a more specific version of it. */
export const eqIs = (id, want) => { for (let x = id; x; x = EQ[x] && EQ[x].is) if (x === want) return true; return false; };
export const subRecord = v => v.sub ? subsFor(v.make, v.model, v.year).find(x => x.id === v.sub) || null : null;
export const vehicleLabel = v => {
  const s = subRecord(v), m = v.model.split(' · ')[0], n = s ? s.name.replace(/ \(.*\)$/, '') : '';
  return `${v.year} ${v.make} ${m}${!n ? '' : m.split(' ').includes(n.split(' ')[0]) ? ' · ' + n : ' ' + n}`;
};
