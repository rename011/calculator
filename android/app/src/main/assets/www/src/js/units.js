const UNIT_MODES = ['length', 'weight', 'temperature', 'area', 'volume', 'time', 'speed', 'data', 'pressure', 'power', 'fuel', 'angle'];

const UNIT_CATEGORIES = {
  length: {
    label: 'LENGTH',
    units: [
      { code: 'mm',  name: 'Millimeter',    toBase: 0.001 },
      { code: 'cm',  name: 'Centimeter',    toBase: 0.01 },
      { code: 'm',   name: 'Meter',         toBase: 1 },
      { code: 'km',  name: 'Kilometer',     toBase: 1000 },
      { code: 'in',  name: 'Inch',          toBase: 0.0254 },
      { code: 'ft',  name: 'Foot',          toBase: 0.3048 },
      { code: 'yd',  name: 'Yard',          toBase: 0.9144 },
      { code: 'mi',  name: 'Mile',          toBase: 1609.344 },
      { code: 'nmi', name: 'Nautical Mile', toBase: 1852 }
    ]
  },
  weight: {
    label: 'WEIGHT',
    units: [
      { code: 'mg', name: 'Milligram',    toBase: 0.000001 },
      { code: 'g',  name: 'Gram',         toBase: 0.001 },
      { code: 'kg', name: 'Kilogram',     toBase: 1 },
      { code: 't',  name: 'Metric Tonne', toBase: 1000 },
      { code: 'oz', name: 'Ounce',        toBase: 0.028349523125 },
      { code: 'lb', name: 'Pound',        toBase: 0.45359237 },
      { code: 'st', name: 'Stone',        toBase: 6.35029318 }
    ]
  },
  temperature: {
    label: 'TEMPERATURE',
    units: [
      { code: '°C', name: 'Celsius' },
      { code: '°F', name: 'Fahrenheit' },
      { code: 'K',  name: 'Kelvin' }
    ]
  },
  area: {
    label: 'AREA',
    units: [
      { code: 'mm²',   name: 'Sq Millimeter', toBase: 0.000001 },
      { code: 'cm²',   name: 'Sq Centimeter', toBase: 0.0001 },
      { code: 'm²',    name: 'Sq Meter',      toBase: 1 },
      { code: 'km²',   name: 'Sq Kilometer',  toBase: 1000000 },
      { code: 'ft²',   name: 'Sq Foot',       toBase: 0.09290304 },
      { code: 'yd²',   name: 'Sq Yard',       toBase: 0.83612736 },
      { code: 'gaj',   name: 'Gaj (Sq Yd)',   toBase: 0.83612736 },
      { code: 'bigha', name: 'Bigha (Pucca)', toBase: 2508.38208 },
      { code: 'acre',  name: 'Acre',          toBase: 4046.8564224 },
      { code: 'ha',    name: 'Hectare',       toBase: 10000 }
    ]
  },
  volume: {
    label: 'VOLUME',
    units: [
      { code: 'ml',    name: 'Milliliter',  toBase: 0.001 },
      { code: 'L',     name: 'Liter',       toBase: 1 },
      { code: 'm³',    name: 'Cubic Meter', toBase: 1000 },
      { code: 'tsp',   name: 'Teaspoon',    toBase: 0.00492892159375 },
      { code: 'tbsp',  name: 'Tablespoon',  toBase: 0.01478676478125 },
      { code: 'cup',   name: 'US Cup',      toBase: 0.2365882365 },
      { code: 'fl oz', name: 'Fluid Ounce', toBase: 0.0295735295625 },
      { code: 'gal',   name: 'US Gallon',   toBase: 3.785411784 }
    ]
  },
  time: {
    label: 'TIME',
    units: [
      { code: 'ms',  name: 'Millisecond', toBase: 0.001 },
      { code: 's',   name: 'Second',      toBase: 1 },
      { code: 'min', name: 'Minute',      toBase: 60 },
      { code: 'hr',  name: 'Hour',        toBase: 3600 },
      { code: 'day', name: 'Day',         toBase: 86400 },
      { code: 'wk',  name: 'Week',        toBase: 604800 },
      { code: 'mo',  name: 'Month (avg)', toBase: 2629746 },
      { code: 'yr',  name: 'Year (avg)',  toBase: 31556952 }
    ]
  },
  speed: {
    label: 'SPEED',
    units: [
      { code: 'm/s',  name: 'Meter/sec',   toBase: 1 },
      { code: 'km/h', name: 'Km/hour',     toBase: 1 / 3.6 },
      { code: 'mph',  name: 'Mile/hour',   toBase: 0.44704 },
      { code: 'kn',   name: 'Knot',        toBase: 1852 / 3600 },
      { code: 'Ma',   name: 'Mach (sea)',  toBase: 340.29 }
    ]
  },
  data: {
    label: 'DATA',
    units: [
      { code: 'b',  name: 'Bit',      toBase: 0.125 },
      { code: 'B',  name: 'Byte',     toBase: 1 },
      { code: 'KB', name: 'Kilobyte', toBase: 1024 },
      { code: 'MB', name: 'Megabyte', toBase: 1048576 },
      { code: 'GB', name: 'Gigabyte', toBase: 1073741824 },
      { code: 'TB', name: 'Terabyte', toBase: 1099511627776 },
      { code: 'PB', name: 'Petabyte', toBase: 1125899906842624 }
    ]
  },
  pressure: {
    label: 'PRESSURE',
    units: [
      { code: 'Pa',  name: 'Pascal',     toBase: 1 },
      { code: 'kPa', name: 'Kilopascal', toBase: 1000 },
      { code: 'bar', name: 'Bar',        toBase: 100000 },
      { code: 'psi', name: 'PSI',        toBase: 6894.757293168 },
      { code: 'atm', name: 'Atmosphere', toBase: 101325 }
    ]
  },
  power: {
    label: 'POWER & ENERGY',
    units: [
      { code: 'W',    name: 'Watt',        kind: 'power',  toBase: 1 },
      { code: 'kW',   name: 'Kilowatt',    kind: 'power',  toBase: 1000 },
      { code: 'HP',   name: 'Horsepower',  kind: 'power',  toBase: 745.699872 },
      { code: 'J',    name: 'Joule',       kind: 'energy', toBase: 1 },
      { code: 'kJ',   name: 'Kilojoule',   kind: 'energy', toBase: 1000 },
      { code: 'kcal', name: 'Kilocalorie', kind: 'energy', toBase: 4184 },
      { code: 'kWh',  name: 'Kilowatt-hr', kind: 'energy', toBase: 3600000 }
    ]
  },
  fuel: {
    label: 'FUEL EFFICIENCY',
    units: [
      { code: 'km/L',    name: 'Km per Liter' },
      { code: 'L/100km', name: 'L per 100 km' },
      { code: 'mpg',     name: 'US MPG' }
    ]
  },
  angle: {
    label: 'ANGLE',
    units: [
      { code: 'deg',  name: 'Degree',  toBase: 1 },
      { code: 'rad',  name: 'Radian',  toBase: 180 / Math.PI },
      { code: 'grad', name: 'Gradian', toBase: 0.9 }
    ]
  }
};

const UNIT_STORAGE_KEY = 'god_calc_units_v4';

const unitState = {
  category: 'length',
  pairs: {
    length:      { from: 'km',   to: 'mi' },
    weight:      { from: 'kg',   to: 'lb' },
    temperature: { from: '°C',   to: '°F' },
    area:        { from: 'ft²',  to: 'gaj' },
    volume:      { from: 'L',    to: 'ml' },
    time:        { from: 'hr',   to: 'min' },
    speed:       { from: 'km/h', to: 'mph' },
    data:        { from: 'GB',   to: 'MB' },
    pressure:    { from: 'bar',  to: 'psi' },
    power:       { from: 'kW',   to: 'HP' },
    fuel:        { from: 'km/L', to: 'L/100km' },
    angle:       { from: 'deg',  to: 'rad' }
  }
};

(function loadSavedUnits() {
  try {
    const saved = JSON.parse(localStorage.getItem(UNIT_STORAGE_KEY) || 'null');
    if (!saved) return;
    if (UNIT_CATEGORIES[saved.category]) unitState.category = saved.category;
    if (saved.pairs) {
      UNIT_MODES.forEach((cat) => {
        const p = saved.pairs[cat];
        const list = UNIT_CATEGORIES[cat].units;
        if (p && list.some((u) => u.code === p.from) && list.some((u) => u.code === p.to)) {
          unitState.pairs[cat] = { from: p.from, to: p.to };
        }
      });
    }
  } catch (e) {}
})();

function saveUnitState() {
  try {
    localStorage.setItem(UNIT_STORAGE_KEY, JSON.stringify({
      category: unitState.category,
      pairs: unitState.pairs
    }));
  } catch (e) {}
}

function getActiveUnitList(cat = unitState.category) {
  return (UNIT_CATEGORIES[cat] || UNIT_CATEGORIES.length).units;
}

function getActiveUnitPair(cat = unitState.category) {
  return unitState.pairs[cat] || unitState.pairs.length;
}

function getUnitMeta(code, cat = unitState.category) {
  const list = getActiveUnitList(cat);
  return list.find((u) => u.code === code) || list[0];
}

function setUnitCategory(cat) {
  if (!UNIT_CATEGORIES[cat]) return;
  unitState.category = cat;
  saveUnitState();
}

function setUnitPair(fromCode, toCode, cat = unitState.category) {
  const list = getActiveUnitList(cat);
  const pair = getActiveUnitPair(cat);
  if (list.some((u) => u.code === fromCode)) pair.from = fromCode;
  if (list.some((u) => u.code === toCode)) pair.to = toCode;
  saveUnitState();
}

function swapUnits(cat = unitState.category) {
  const pair = getActiveUnitPair(cat);
  const tmp = pair.from;
  pair.from = pair.to;
  pair.to = tmp;
  saveUnitState();
}

function convertTemperature(num, fromCode, toCode) {
  if (fromCode === toCode) return num;
  let c = num;
  if (fromCode === '°F') c = (num - 32) * (5 / 9);
  else if (fromCode === 'K') c = num - 273.15;

  if (toCode === '°F') return c * (9 / 5) + 32;
  if (toCode === 'K') return c + 273.15;
  return c;
}

function getTempCelsius(rawValue, fromCode) {
  const num = parseFloat(rawValue);
  if (!Number.isFinite(num)) return 25;
  return convertTemperature(num, fromCode, '°C');
}

function convertFuelEfficiency(num, fromCode, toCode) {
  if (fromCode === toCode) return num;
  if (num === 0) return 0;
  let kml = num;
  if (fromCode === 'L/100km') kml = 100 / num;
  else if (fromCode === 'mpg') kml = num * 0.425143707;

  if (toCode === 'L/100km') return 100 / kml;
  if (toCode === 'mpg') return kml / 0.425143707;
  return kml;
}

function convertPowerEnergy(num, fromU, toU) {
  if (fromU.code === toU.code) return num;
  if (fromU.kind === toU.kind) {
    return (num * fromU.toBase) / toU.toBase;
  }
  // Bridge power <-> energy assuming 1 hour (3600 s).
  if (fromU.kind === 'power' && toU.kind === 'energy') {
    return (num * fromU.toBase * 3600) / toU.toBase;
  }
  return ((num * fromU.toBase) / 3600) / toU.toBase;
}

function convertUnitValue(rawValue, cat = unitState.category) {
  const num = parseFloat(rawValue);
  if (!Number.isFinite(num)) return 0;
  const pair = getActiveUnitPair(cat);
  if (cat === 'temperature') {
    return convertTemperature(num, pair.from, pair.to);
  }
  if (cat === 'fuel') {
    return convertFuelEfficiency(num, pair.from, pair.to);
  }
  const fromU = getUnitMeta(pair.from, cat);
  const toU = getUnitMeta(pair.to, cat);
  if (cat === 'power') {
    return convertPowerEnergy(num, fromU, toU);
  }
  return (num * fromU.toBase) / toU.toBase;
}

function formatUnitNumber(num) {
  if (!Number.isFinite(num)) return 'Error';
  const abs = Math.abs(num);
  if (abs === 0) return '0';
  if (abs >= 1e10 || abs < 1e-5) {
    return num.toExponential(4).replace(/\.?0+e/, 'e');
  }
  const decimals = abs >= 1000 ? 2 : (abs >= 1 ? 4 : 5);
  return Number(num.toFixed(decimals)).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
}

function formatUnitDisplay(rawValue, cat = unitState.category) {
  const pair = getActiveUnitPair(cat);
  return `${formatUnitNumber(convertUnitValue(rawValue, cat))} ${pair.to}`;
}

function getUnitRatioText(cat = unitState.category) {
  const pair = getActiveUnitPair(cat);
  if (cat === 'temperature') {
    if (pair.from === pair.to) return `1 ${pair.from} = 1 ${pair.to}`;
    const key = `${pair.from}->${pair.to}`;
    const formulas = {
      '°C->°F': '°F = (°C × 9/5) + 32',
      '°F->°C': '°C = (°F − 32) × 5/9',
      '°C->K':  'K = °C + 273.15',
      'K->°C':  '°C = K − 273.15',
      '°F->K':  'K = (°F − 32) × 5/9 + 273.15',
      'K->°F':  '°F = (K − 273.15) × 9/5 + 32'
    };
    return formulas[key] || `0 ${pair.from} = ${formatUnitNumber(convertTemperature(0, pair.from, pair.to))} ${pair.to}`;
  }
  if (cat === 'fuel') {
    if (pair.from === pair.to) return `1 ${pair.from} = 1 ${pair.to}`;
    if (pair.from === 'L/100km' || pair.to === 'L/100km') {
      return `10 ${pair.from} = ${formatUnitNumber(convertFuelEfficiency(10, pair.from, pair.to))} ${pair.to}`;
    }
    return `1 ${pair.from} = ${formatUnitNumber(convertFuelEfficiency(1, pair.from, pair.to))} ${pair.to}`;
  }
  const fromU = getUnitMeta(pair.from, cat);
  const toU = getUnitMeta(pair.to, cat);
  if (cat === 'power' && fromU.kind !== toU.kind) {
    return `1 ${pair.from} = ${formatUnitNumber(convertPowerEnergy(1, fromU, toU))} ${pair.to} (1 hr)`;
  }
  const ratio = fromU.toBase / toU.toBase;
  return `1 ${pair.from} = ${formatUnitNumber(ratio)} ${pair.to}`;
}
