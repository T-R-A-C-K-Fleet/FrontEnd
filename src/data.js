// Sample fleet data (same values as the original app.js).

export const initialTrucks = [
  { id: 'TRK-101', make: 'Freightliner Cascadia', short: 'Freightliner', vin: '3AKJHHDR1NSAA0101', device: 'IOT-2184', status: 'Linked', cargo: 'Packaged foods', shipment: 'SHP-4201', eta: 'Today, 16:30' },
  { id: 'TRK-102', make: 'Kenworth T680', short: 'Kenworth', vin: '1XKYDP9X1PJAA0102', device: 'IOT-2185', status: 'Linked', cargo: 'Paper products', shipment: 'SHP-4202', eta: 'Today, 17:15' },
  { id: 'TRK-103', make: 'Volvo VNL 760', short: 'Volvo', vin: '4V4NC9EH1PNAA0103', device: 'IOT-2186', status: 'Linked', cargo: '—', shipment: '—', eta: '—' },
  { id: 'TRK-104', make: 'Peterbilt 579', short: 'Peterbilt', vin: '1XPCDP9X1RDFA0104', device: 'IOT-2187', status: 'Linked', cargo: 'Electrical supplies', shipment: 'SHP-4204', eta: 'Today, 14:20' },
  { id: 'TRK-105', make: 'Mack Anthem', short: 'Mack', vin: '1M1AN4GY1RMFA0105', device: '—', status: 'Unlinked', cargo: '—', shipment: '—', eta: '—' },
  { id: 'TRK-106', make: 'International LT Series', short: 'International', vin: '3HSDZAPR1PNAA0106', device: '—', status: 'Unlinked', cargo: '—', shipment: '—', eta: '—' },
];

// [label, value, unit, percent, color]
export const metricData = [
  ['Engine RPM', '1130', 'rpm', 16, '#e86c78'], ['Speed', '128.4', 'km/h', 65, '#4599e2'], ['Coolant temp', '98.5', '°C', 62, '#26a968'],
  ['Engine load', '43.4', '%', 43, '#ee9437'], ['Throttle', '32.3', '%', 32, '#a05bb3'], ['Intake air temp', '31.2', '°C', 46, '#28b6c0'],
  ['Air flow (MAF)', '8.85', 'g/s', 18, '#d9ad38'], ['Fuel level', '55.4', '%', 55, '#76b932'], ['Module voltage', '13.99', 'V', 66, '#d7659b'],
];

export const devices = ['IOT-2184', 'IOT-2185', 'IOT-2186', 'IOT-2187', 'IOT-2188', 'IOT-2189', 'IOT-2190'];

export const demoDrivers = [
  ['Omar Hassan', 'DRV-024 · No truck assigned'],
  ['Youssef Mahmoud', 'DRV-025 · No truck assigned'],
  ['Khaled El-Sayed', 'DRV-026 · No truck assigned'],
];

export const availableDrivers = trucks =>
  demoDrivers.filter(([name]) => !trucks.some(truck => truck.assignedDriver === name));

export const availableDevices = (trucks) =>
  devices.filter((device) => !trucks.some((truck) => truck.device === device));

export const mapPins = [[55,147],[241,250],[467,198],[638,105],[740,140],[890,248],[1022,300],[350,120],[190,290],[315,420],[460,600],[760,530],[905,405],[1110,590],[684,320],[522,500],[1020,95],[82,505],[602,183],[850,80],[304,244],[650,535],[1100,375],[425,85],[94,352],[942,540]];

export const cargoStatus = (truck) =>
  truck.cargo === '—' ? 'No cargo' : truck.id === 'TRK-104' ? 'In transit' : truck.id === 'TRK-101' ? 'Staged' : 'Loading';

export const cargoManifest = (truck) => {
  if (truck.id === 'TRK-104') return { shipment: 'SHP-4204', status: 'In transit', route: 'East Hub → Harbor Warehouse', eta: 'ETA today, 14:20', items: [['Sensor assemblies', '12 cartons', '180 kg'], ['Mounting kits', '8 cartons', '96 kg'], ['Cable harnesses', '6 cartons', '72 kg']], total: '26 cartons', weight: '348 kg' };
  if (truck.id === 'TRK-101') return { shipment: 'SHP-4201', status: 'Staged', route: 'West Depot → Central Market', eta: 'ETA today, 16:30', items: [['Packaged foods', '18 pallets', '420 kg'], ['Dry goods', '6 pallets', '96 kg']], total: '24 pallets', weight: '516 kg' };
  if (truck.id === 'TRK-102') return { shipment: 'SHP-4202', status: 'Loading', route: 'North Hub → Northside Retail', eta: 'ETA today, 17:15', items: [['Paper products', '14 pallets', '310 kg'], ['Office supplies', '4 pallets', '64 kg']], total: '18 pallets', weight: '374 kg' };
  return { shipment: '—', status: 'No cargo', route: 'No active shipment', eta: 'No delivery scheduled', items: [], total: '0 items', weight: '0 kg' };
};

// Case-insensitive match against all of a row's visible text, like the original search boxes.
export const matches = (query, ...fields) =>
  fields.join(' ').toLowerCase().includes(query.trim().toLowerCase());
