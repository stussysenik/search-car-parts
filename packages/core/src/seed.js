// Real OEM numbers, sourced where a public catalogue confirms fitment.
// No prices here: a price needs a live seller quote or a licensed catalogue.
export const seed = {
  '0446502220': {
    partKey: '0446502220', oem: '04465-02220', name: 'Disc brake pad kit, front',
    make: 'Toyota', model: 'Corolla 2009-2013',
    fitment: 'catalogue', provenance: 'Toyota genuine parts catalogue',
    source: 'https://autoparts.toyota.com/products/product/pad-kit-disc-brake-0446502220',
  },
  '5Q0698151': {
    partKey: '5Q0698151', oem: '5Q0698151', name: 'Disc brake pad set, front',
    make: 'Volkswagen / Škoda', model: 'Golf Mk7 / Octavia Mk3 (MQB)',
    fitment: 'unverified', provenance: 'owner brief; MQB shared components',
    source: null,
  },
  'FL3Z2V001A': {
    partKey: 'FL3Z2V001A', oem: 'FL3Z-2V001-A', name: 'Disc brake pad set, front',
    make: 'Ford', model: 'F-150 2018 3.5L',
    fitment: 'unverified', provenance: 'owner brief',
    source: null,
  },
  '45022TBAA00': {
    partKey: '45022TBAA00', oem: '45022-TBA-A00', name: 'Disc brake pad set, front',
    make: 'Honda', model: 'Civic 2016-2021',
    fitment: 'catalogue', provenance: 'Honda genuine parts catalogue',
    source: 'https://www.hondaautomotiveparts.com/oem-parts/honda-brake-pads-front-45022tbaa00',
  },
};

// Part-type photography: real components, not model-specific catalogue art.
export const partCatalog = [
  { key: 'brake-pad', name: 'Disc brake pad set', query: 'brake pad set',
    prefer: ['performance disk brake pads', 'disc brake pads'],
    reject: ['shimano', 'v-brake', 'cantilever', 'brake pad.jpg'] },
  { key: 'brake-rotor', name: 'Brake disc rotor', query: 'car brake disc',
    prefer: ['brake discs', 'disc brake car'], reject: ['shimano', 'bike', 'magura'] },
  { key: 'oil-filter', name: 'Oil filter', query: 'oil filter',
    prefer: ['engine oil filter', 'oil filter cutaway'], reject: ['wrench'] },
  { key: 'air-filter', name: 'Air filter', query: 'air filter',
    prefer: ['cabin filter', 'truck air filter', 'air filter'], reject: ['hepa', 'hvac', 'railways'] },
  { key: 'spark-plug', name: 'Spark plug', query: 'spark plug', prefer: ['spark plug'] },
  { key: 'water-pump', name: 'Water pump', query: 'engine cooling water pump',
    prefer: ['water pump hub'], reject: ['oil works', 'marine'] },
  { key: 'serpentine-belt', name: 'Serpentine belt', query: 'serpentine belt',
    prefer: ['front of engine'], reject: ['geology', 'soil', 'buckle', 'hook', 'map'] },
  { key: 'strut', name: 'Suspension strut', query: 'macpherson strut',
    prefer: ['macphersonstrut', 'mcpherson strut'], reject: ['elle', 'bar'] },
  { key: 'blower-motor', name: 'Blower motor', query: 'car heater fan motor',
    prefer: ['blower motor'], reject: ['organ', 'dpla'] },
];

export const seedQueries = [
  { make: 'Toyota', model: 'Corolla', year: 2019, generation: 'E210', trim: 'LE', region: 'us', part: '04465-02220' },
  { make: 'Volkswagen', model: 'Golf', year: 2017, generation: 'Mk7', trim: 'TSI', region: 'eu', part: '5Q0698151' },
  { make: 'Škoda', model: 'Octavia', year: 2018, generation: 'Mk3', trim: 'TSI', region: 'eu', part: '5Q0698151' },
  { make: 'Ford', model: 'F-150', year: 2018, generation: 'XLT', trim: '3.5L', region: 'us', part: 'FL3Z-2V001-A' },
  { make: 'Honda', model: 'Civic', year: 2019, generation: 'FC', trim: 'LX', region: 'us', part: '45022-TBA-A00' },
];
