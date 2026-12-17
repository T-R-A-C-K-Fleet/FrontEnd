const app = document.querySelector('#app');

const trucks = [
  { id: 'TRK-101', make: 'Freightliner Cascadia', short: 'Freightliner', vin: '3AKJHHDR1NSAA0101', device: 'IOT-2184', status: 'Linked', cargo: 'Packaged foods', shipment: 'SHP-4201', eta: 'Today, 16:30' },
  { id: 'TRK-102', make: 'Kenworth T680', short: 'Kenworth', vin: '1XKYDP9X1PJAA0102', device: 'IOT-2185', status: 'Linked', cargo: 'Paper products', shipment: 'SHP-4202', eta: 'Today, 17:15' },
  { id: 'TRK-103', make: 'Volvo VNL 760', short: 'Volvo', vin: '4V4NC9EH1PNAA0103', device: 'IOT-2186', status: 'Linked', cargo: '—', shipment: '—', eta: '—' },
  { id: 'TRK-104', make: 'Peterbilt 579', short: 'Peterbilt', vin: '1XPCDP9X1RDFA0104', device: 'IOT-2187', status: 'Linked', cargo: 'Electrical supplies', shipment: 'SHP-4204', eta: 'Today, 14:20' },
  { id: 'TRK-105', make: 'Mack Anthem', short: 'Mack', vin: '1M1AN4GY1RMFA0105', device: '—', status: 'Unlinked', cargo: '—', shipment: '—', eta: '—' },
  { id: 'TRK-106', make: 'International LT Series', short: 'International', vin: '3HSDZAPR1PNAA0106', device: '—', status: 'Unlinked', cargo: '—', shipment: '—', eta: '—' },
];

const metricData = [
  ['Engine RPM', '1130', 'rpm', 16, '#e86c78'], ['Speed', '128.4', 'km/h', 65, '#4599e2'], ['Coolant temp', '98.5', '°C', 62, '#26a968'],
  ['Engine load', '43.4', '%', 43, '#ee9437'], ['Throttle', '32.3', '%', 32, '#a05bb3'], ['Intake air temp', '31.2', '°C', 46, '#28b6c0'],
  ['Air flow (MAF)', '8.85', 'g/s', 18, '#d9ad38'], ['Fuel level', '55.4', '%', 55, '#76b932'], ['Module voltage', '13.99', 'V', 66, '#d7659b'],
];

const icon = (name, size = 22) => {
  const paths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 14 4-5M5 18h14"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/><path d="M3 20h18"/>',
    user: '<circle cx="10" cy="7" r="4"/><path d="M3 21v-2a7 7 0 0 1 11.3-5.5M16 18l5-5 2 2-5 5-3 1 1-3Z"/>',
    box: '<path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z"/><path d="m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    truck: '<path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    trend: '<path d="m3 16 6-6 4 4 8-9"/><path d="M15 5h6v6"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.grid}</svg>`;
};

const providerLogo = (provider) => {
  if (provider === 'apple') return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.63-2.2.45-3.06-.35C2.79 15.1 3.5 7.33 9.04 7.04c1.3.07 2.2.73 3 .78 1.17-.23 2.28-.9 3.53-.81 1.5.12 2.63.71 3.39 1.78-3.1 1.86-2.36 5.95.49 7.1-.57 1.49-1.31 2.96-2.4 4.39ZM12.05 6.79c-.15-2.21 1.64-4.04 3.7-4.22.29 2.56-2.32 4.48-3.7 4.22Z"/></svg>';
  if (provider === 'google') return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.09-1.92 3.28-4.75 3.28-8.09Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.28-1.93-6.15-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.85 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.16a11 11 0 0 0 0 9.88l3.69-2.84Z"/><path fill="#EA4335" d="M12 5.37c1.62 0 3.07.56 4.21 1.66l3.15-3.15C17.45 2.19 14.97 1 12 1A11 11 0 0 0 2.16 7.06l3.69 2.84C6.72 7.3 9.14 5.37 12 5.37Z"/></svg>';
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F35325" d="M1 1h10v10H1z"/><path fill="#81BC06" d="M13 1h10v10H13z"/><path fill="#05A6F0" d="M1 13h10v10H1z"/><path fill="#FFBA08" d="M13 13h10v10H13z"/></svg>';
};

const route = () => (location.hash.replace(/^#\/?/, '') || 'home').toLowerCase();
const go = (name) => { location.hash = `/${name}`; window.scrollTo({ top: 0, behavior: 'smooth' }); };
const statusPill = (text, type = '') => `<span class="pill ${type || text.toLowerCase().replaceAll(' ', '-')}">${text}</span>`;
const publicNav = (auth = false) => `<header class="public-nav"><a class="wordmark" href="#/home">T.R.A.C.K.</a><nav><a href="#/home">Home</a><a href="#/home#about">About</a><a href="#/home#contact">Contact Us</a><a href="#/home#pricing">Pricing</a></nav><div class="public-actions"><a href="#/signin">Login</a><a class="button button-blue nav-cta" href="#/${auth ? 'signin' : 'signup'}">${auth ? 'Sign In' : 'Sign up'}</a><button class="mobile-menu" aria-label="Toggle navigation">☰</button></div></header>`;

const landing = () => `${publicNav()}<main class="landing-main"><section class="hero-copy"><span class="eyebrow badge-blue">Fleet management for road vehicles</span><h1>Know your fleet before it breaks down.</h1><p>T.R.A.C.K. connects road vehicles to live telemetry, GPS tracking and predictive maintenance, so repairs happen before breakdowns do.</p><div class="hero-actions"><a class="button button-blue" href="#/signup">Get started</a><a class="button button-outline" href="#/home#about">See how it works</a></div><div class="compatibility">OBD-II <span>·</span> CAN <span>·</span> GPS <span>·</span> Cellular</div></section><figure class="hero-art"><img src="assets/truck-hero.png" alt="Illustration of a connected cargo truck" /></figure><section class="feature-grid" id="about"><article class="feature-card"><span class="feature-icon">${icon('gauge', 24)}</span><h3>Live telemetry</h3><p>Engine health, oil level and fuel efficiency from every vehicle, plus GPS tracking.</p></article><article class="feature-card"><span class="feature-icon">${icon('trend', 24)}</span><h3>Predictive maintenance</h3><p>Remaining useful life estimates flag faults before they become roadside repairs.</p></article><article class="feature-card"><span class="feature-icon">${icon('bell', 24)}</span><h3>Alerts for every role</h3><p>Visual and audio fault alerts, with dashboards for fleet managers, drivers and admins.</p></article></section></main>`;

const authScreen = (signup = false) => `${publicNav(true)}<main class="auth-shell"><div class="auth-panel"><div class="auth-copy"><span class="eyebrow">${signup ? 'Create your workspace' : 'Welcome back'}</span><h1>${signup ? 'Start your fleet journey.' : 'Good to see you again.'}</h1><p>${signup ? 'Create an organization account to connect your vehicles.' : 'Sign in to see what’s happening across your fleet.'}</p></div><form class="auth-form" data-auth="${signup ? 'signup' : 'signin'}">${signup ? '<div class="field-row"><label>First name<input name="first" placeholder="Alex" required /></label><label>Last name<input name="last" placeholder="Rivera" required /></label></div>' : ''}<label>Organization Email<input type="email" name="email" placeholder="john.doe@track.org" required /></label>${signup ? '<label>Organization name<input name="organization" placeholder="Acme Logistics" required /></label>' : ''}<label>Password<input type="password" name="password" placeholder="Password" minlength="8" required /></label><button class="button button-blue auth-submit" type="submit">${signup ? 'Create account' : 'Login'}</button><div class="social-separator"><span></span>${signup ? 'or sign up with' : 'or Login with'}<span></span></div><div class="social-buttons"><button type="button" class="social apple" aria-label="Continue with Apple">${providerLogo('apple')}</button><button type="button" class="social google" aria-label="Continue with Google">${providerLogo('google')}</button><button type="button" class="social microsoft" aria-label="Continue with Microsoft">${providerLogo('microsoft')}</button></div><p class="auth-switch">${signup ? 'Already have an account?' : 'New to T.R.A.C.K.?'} <a href="#/${signup ? 'signin' : 'signup'}">${signup ? 'Sign in' : 'Create an account'}</a></p></form><div class="auth-illustration"><img src="assets/truck-cargo.png" alt="T.R.A.C.K. delivery truck illustration" /></div></div></main>`;

const sideNav = (active) => {
  const links = [['overview', 'grid', 'Fleet overview'], ['metrics', 'gauge', 'Vehicle metrics'], ['map', 'pin', 'Live fleet map'], ['assign', 'user', 'Assign a truck'], ['cargo', 'box', 'Cargo tracking'], ['admin', 'plus', 'Admin dashboard']];
  return `<aside class="sidebar"><a class="sidebar-logo" href="#/overview" aria-label="T.R.A.C.K. dashboard">T<span>.</span></a><nav>${links.map(([id, glyph, label]) => `<a href="#/${id}" class="side-link ${active === id ? 'active' : ''}" title="${label}" aria-label="${label}">${icon(glyph, 25)}<span>${label}</span></a>`).join('')}</nav><a class="sidebar-help" href="#/admin" title="Fleet settings">${icon('user', 22)}</a></aside>`;
};

const dashFrame = (active, content, title = 'Fleet workspace') => `${sideNav(active)}<main class="dashboard"><div class="mobile-dash-head"><a class="wordmark" href="#/overview">T.R.A.C.K.</a><button class="mobile-menu" aria-label="Toggle dashboard navigation">☰</button></div>${content}</main>`;
const pageHead = (eyebrow, title, subtitle, right = '') => `<div class="page-heading"><div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${subtitle}</p></div>${right}</div>`;
const kpi = (label, value, note, color = '') => `<article class="kpi-card"><div><span>${label}</span><strong class="${color}">${value}</strong></div><small>${note}</small></article>`;
const sampleTag = '<span class="sample-tag">Sample fleet data</span>';

const mapGraphic = (compact = false) => `<div class="map-graphic ${compact ? 'compact' : ''}"><svg viewBox="0 0 1200 650" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map showing truck locations and delivery routes"><rect width="1200" height="650" fill="#e8dfcf"/><path d="M-20 475C135 440 210 586 357 543s244-89 380-34 281 104 488 35" fill="none" stroke="#91bde0" stroke-width="38"/><path d="M778-30c-18 144-58 199-30 302s113 111 120 224-42 127-54 186" fill="none" stroke="#91bde0" stroke-width="35"/><path d="M-10 120 240 250 470 198 680 335 920 260 1210 365M-10 335 190 290 350 120 535 70 740 140 920 68 1210 175M70 660 150 490 315 420 460 600 585 490 760 530 905 405 1110 590M225-20 255 160 190 290 255 470 225 670M510-20 490 185 560 360 525 620M1035-20 980 170 1040 365 980 650" fill="none" stroke="#fffaf2" stroke-width="11"/><path d="M0 120 240 250 470 198 680 335 920 260 1200 365M0 335 190 290 350 120 535 70 740 140 920 68 1200 175M70 650 150 490 315 420 460 600 585 490 760 530 905 405 1110 590" fill="none" stroke="#7799b2" stroke-width="5"/><path d="m535 70 205 70 153 123-13 101-195-29-120-142Z" fill="none" stroke="#245a98" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 120 240 250 470 198M0 335 190 290 350 120 535 70M70 650 150 490 315 420 460 600" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>${[[55,147],[241,250],[467,198],[638,105],[740,140],[890,248],[1022,300],[350,120],[190,290],[315,420],[460,600],[760,530],[905,405],[1110,590],[684,320],[522,500],[1020,95],[82,505],[602,183],[850,80],[304,244],[650,535],[1100,375],[425,85],[94,352],[942,540]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="${i===5?23:18}" fill="${i===6||i===12?'#a1431d':i===8?'#426174':'#245a98'}" stroke="white" stroke-width="4"/><path d="M-10 -3h13v9h-13zM3 0h5l4 4v2H3z" fill="none" stroke="white" stroke-width="2.4" stroke-linejoin="round"/><circle cx="-6" cy="8" r="2.2" fill="white"/><circle cx="7" cy="8" r="2.2" fill="white"/></g>`).join('')}</svg><div class="map-callout"><strong>TRK-108 <span class="pill in-transit">● En route</span></strong><span>North Hub → Riverside Depot</span><small>42 km/h&nbsp; · &nbsp;Updated just now</small></div></div>`;

const statusChart = () => `<div class="chart"><div class="chart-lines"><i></i><i></i><i></i><svg viewBox="0 0 720 190" preserveAspectRatio="none"><path d="M0 145 C85 132 112 112 170 96 S275 49 359 62 482 93 540 113 645 139 720 149" stroke="#e86c78"/><path d="M0 78 C70 94 140 111 165 137 S235 149 286 136 407 111 487 82 624 45 720 30" stroke="#4599e2"/><path d="M0 112 C120 110 148 102 183 57 S269 61 365 55 500 50 720 28" stroke="#43bd6d"/></svg></div><div class="chart-legend"><span><i class="dot red"></i>Engine RPM&nbsp; 1130</span><span><i class="dot blue"></i>Speed&nbsp; 128</span><span><i class="dot green"></i>Coolant&nbsp; 99</span></div><div class="chart-foot"><span>Earlier readings</span><span>Latest reading</span></div></div>`;

const overview = () => dashFrame('overview', `${pageHead('Fleet operations', 'Fleet overview', 'Track vehicles, spot delivery delays, and prioritize maintenance.', sampleTag)}<section class="kpi-grid four">${kpi('Vehicles en route','22','Across 4 active routes','blue-text')}${kpi('On-time deliveries','96%','+4% this week','green-text')}${kpi('Vehicles needing attention','1','Requires review','orange-text')}${kpi('Maintenance flags','2','Due this week','red-text')}</section><section class="overview-grid"><article class="panel map-panel"><div class="panel-head"><div><h2>Live tracking map</h2><p>Current location for your active vehicles.</p></div><a href="#/map" class="text-link">Open map ${icon('arrow',16)}</a></div>${mapGraphic(true)}<div class="map-legend"><b>Fleet status</b><span><i class="dot blue"></i>22 En route</span><span><i class="dot slate"></i>6 Idle</span><span><i class="dot orange"></i>4 Delayed</span></div></article><article class="panel performance-panel"><div class="panel-head"><div><h2>Delivery performance</h2><p>Last 7 days</p></div><select aria-label="Delivery performance period"><option>Last 7 days</option><option>Last 30 days</option></select></div><div class="performance-chart"><div class="chart-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div><svg viewBox="0 0 400 210" preserveAspectRatio="none"><path d="M0 138 65 114 130 132 195 75 260 91 330 48 400 64" fill="none" stroke="#245a98" stroke-width="4"/><path d="M0 138 65 114 130 132 195 75 260 91 330 48 400 64V210H0Z" fill="#eaf2fb"/></svg><div class="day-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div><div class="performance-foot"><strong>96% <small>on time</small></strong><span>+4% from last week</span></div></article></section><section class="overview-grid lower-grid"><article class="panel"><div class="panel-head"><div><h2>Today's deliveries</h2><p>Latest shipment activity</p></div><a href="#/cargo" class="text-link">View all ${icon('arrow',16)}</a></div>${deliveryTable()}</article><article class="panel maintenance-panel"><div class="panel-head"><div><h2>ML maintenance predictions</h2><p>Sample model output</p></div><span class="pill attention">2 due</span></div><div class="prediction"><div><b>TRK-106</b><span>Brake pad wear</span></div><strong>High</strong><small>Inspection recommended this week</small></div><div class="prediction"><div><b>TRK-102</b><span>Coolant temperature</span></div><strong class="medium">Medium</strong><small>Monitor next scheduled route</small></div><a href="#/metrics" class="button button-outline small-button">Review vehicle metrics</a></article></section>`);

function deliveryTable() {
  const rows = [trucks[0], trucks[1], trucks[3]];
  return `<div class="table-wrap"><table><thead><tr><th>Truck</th><th>Shipment</th><th>Destination</th><th>Status</th><th>ETA</th></tr></thead><tbody>${rows.map((t, i) => `<tr><td><b>${t.id}</b><small>${t.short}</small></td><td>${t.shipment}</td><td>${['Central Market','Northside Retail','Harbor Warehouse'][i]}</td><td>${statusPill(['Staged','Loading','In transit'][i])}</td><td>${t.eta.replace('Today, ','')}</td></tr>`).join('')}</tbody></table></div>`;
}

const metrics = () => dashFrame('metrics', `${pageHead('Fleet operations','Vehicle metrics','TRK-106 · International LT Series',`<label class="select-label">Vehicle<select id="metric-truck">${trucks.map(t=>`<option>${t.id} · ${t.make}</option>`).join('')}</select></label>`)}<section class="metrics-layout"><div class="metrics-main"><div class="metric-grid">${metricData.map(([label,value,unit,percent,color])=>`<article class="metric-card"><span>${label}</span><strong style="color:${color}">${value}<small>${unit}</small></strong><div class="meter"><i style="width:${percent}%;background:${color}"></i></div></article>`).join('')}</div><article class="panel telemetry-panel"><div class="panel-head"><h2>Telemetry trends</h2><div class="chart-legend compact-legend"><span><i class="dot red"></i>Engine RPM&nbsp; 1130</span><span><i class="dot blue"></i>Speed&nbsp; 128</span><span><i class="dot green"></i>Coolant&nbsp; 99</span></div></div>${statusChart()}</article></div><aside class="panel assessment"><div class="panel-head"><div><h2>ML maintenance assessment</h2><p>Vehicle-specific breakdown risk assessment</p></div></div><div class="criticality"><div><b>Breakdown criticality</b><small>Sample model output</small></div><strong>84 <small>/ 100</small></strong><div class="meter"><i style="width:84%"></i></div><p>Higher scores indicate greater concern, not a breakdown probability.</p></div><h3>Observed vehicle signals</h3><div class="signal-row"><b>Brake pad wear</b><span>90% wear</span></div><div class="signal-row"><b>Coolant temperature</b><span>98.5 °C · Rising</span></div><div class="next-step"><b>Recommended next step</b><p>Ask maintenance to inspect the brake pads and review the cooling system before clearing the truck for dispatch.</p></div><p class="assessment-note">Use the score to prioritize inspection. It does not confirm a fault or predict a breakdown time.</p></aside></section>`);

const mapPage = () => dashFrame('map', `${pageHead('', 'Live fleet map', 'Monitor truck locations and trip status at a glance.', '<span class="tracked-count">●&nbsp; 32 trucks tracked</span>')}<section class="full-map">${mapGraphic()}<div class="map-controls"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button></div></section><div class="map-legend full-map-legend"><b>Fleet status</b><span><i class="dot blue"></i>22 En route</span><span><i class="dot slate"></i>6 Idle</span><span><i class="dot orange"></i>4 Delayed</span><span class="map-source">Sample fleet data</span></div>`);

const assignmentTable = () => `<div class="table-wrap"><table><thead><tr><th></th><th>Truck ID</th><th>Make and model</th><th>VIN</th><th>Device ID</th><th>Status</th></tr></thead><tbody>${trucks.map(t=>`<tr class="selectable-row ${t.id===selectedTruck?'selected':''}" data-truck="${t.id}"><td><input type="radio" name="selected-truck" value="${t.id}" ${t.id===selectedTruck?'checked':''} aria-label="Select ${t.id}" /></td><td><b>${t.id}</b></td><td>${t.make}</td><td>${t.vin}</td><td>${t.device}</td><td>${statusPill(t.status)}</td></tr>`).join('')}</tbody></table></div>`;
let selectedTruck = 'TRK-105';
const assign = () => {
  const current = trucks.find(t => t.id === selectedTruck) || trucks[4];
  const available = trucks.filter(t => t.device === '—');
  const deviceOptions = ['IOT-2188','IOT-2189','IOT-2190'].map((d,i)=>`<option ${i===0?'selected':''}>${d} · Available</option>`).join('');
  return dashFrame('assign', `${pageHead('Fleet management','Assign a truck','Choose a truck from your fleet to activate.',sampleTag)}<section class="assign-layout"><article class="panel"><div class="panel-head"><div><h2>Fleet trucks</h2><p>Search by truck ID, VIN, make, or model.</p></div><span class="muted">${trucks.length} vehicles</span></div><label class="search-field">${icon('search',18)}<input id="truck-search" placeholder="Search fleet" /></label>${assignmentTable()}<div class="table-note">Only unlinked trucks can be assigned an IoT device.</div></article><aside class="panel assign-details"><div class="panel-head"><div><h2>Assignment details</h2><p>Link an IoT device to a truck.</p></div></div><label class="field-label">Select a truck<select id="assign-truck">${available.map(t=>`<option ${t.id===current.id?'selected':''} value="${t.id}">${t.id} · ${t.short}</option>`).join('')}</select></label><div class="truck-summary"><span>Selected truck</span><strong>${current.id} · ${current.make}</strong><small>VIN ${current.vin}</small></div><label class="field-label">Available IoT device<select id="assign-device">${deviceOptions}</select></label><button class="button button-blue full-button" id="assign-button">Assign truck</button><div class="inline-feedback" id="assign-feedback" aria-live="polite"></div><div class="info-note">${icon('box',19)}<span>New trucks appear here after they are added to your fleet.</span></div></aside></section>`);
};

let selectedCargo = 'TRK-104';
const cargoManifest = (truck) => {
  if (truck.id === 'TRK-104') return { shipment:'SHP-4204', status:'In transit', route:'East Hub → Harbor Warehouse', eta:'ETA today, 14:20', items:[['Sensor assemblies','12 cartons','180 kg'],['Mounting kits','8 cartons','96 kg'],['Cable harnesses','6 cartons','72 kg']], total:'26 cartons', weight:'348 kg' };
  if (truck.id === 'TRK-101') return { shipment:'SHP-4201', status:'Staged', route:'West Depot → Central Market', eta:'ETA today, 16:30', items:[['Packaged foods','18 pallets','420 kg'],['Dry goods','6 pallets','96 kg']], total:'24 pallets', weight:'516 kg' };
  if (truck.id === 'TRK-102') return { shipment:'SHP-4202', status:'Loading', route:'North Hub → Northside Retail', eta:'ETA today, 17:15', items:[['Paper products','14 pallets','310 kg'],['Office supplies','4 pallets','64 kg']], total:'18 pallets', weight:'374 kg' };
  return { shipment:'—', status:'No cargo', route:'No active shipment', eta:'No delivery scheduled', items:[], total:'0 items', weight:'0 kg' };
};
const cargo = () => {
  const active = trucks.find(t=>t.id===selectedCargo) || trucks[3];
  const manifest = cargoManifest(active);
  return dashFrame('cargo', `${pageHead('Fleet operations','Cargo tracking','See what each truck is carrying, where it’s headed, and when it’s due.',sampleTag)}<section class="kpi-grid three">${kpi('Fleet trucks','6','Trucks monitored')}${kpi('Trucks with cargo','3','Staged, loading, or in transit')}${kpi('In transit','1','En route to delivery','green-text')}</section><section class="cargo-layout"><article class="panel"><div class="panel-head cargo-table-head"><div><h2>Cargo by truck</h2><p>Select a truck to review its manifest.</p></div><label class="search-field">${icon('search',18)}<input id="cargo-search" placeholder="Search truck, shipment, or cargo" /></label></div><div class="table-wrap"><table><thead><tr><th>Truck</th><th>Cargo</th><th>Shipment ID</th><th>Status</th><th>Delivery ETA</th></tr></thead><tbody>${trucks.map(t=>`<tr class="selectable-row ${selectedCargo===t.id?'selected':''}" data-cargo="${t.id}"><td><b>${t.id}</b><small>${t.make}</small></td><td>${t.cargo}</td><td>${t.shipment}</td><td>${statusPill(t.cargo==='—'?'No cargo':t.id==='TRK-104'?'In transit':t.id==='TRK-101'?'Staged':'Loading')}</td><td>${t.eta}</td></tr>`).join('')}</tbody></table></div><div class="table-note">6 trucks shown · 3 with cargo</div></article><aside class="panel manifest"><div class="panel-head"><div><h2>Shipment manifest</h2><p>${active.id} · ${manifest.shipment}</p></div>${statusPill(manifest.status)}</div><div class="route-card"><span>Delivery route</span><b>${manifest.route}</b><small>${manifest.eta}</small></div><div class="items-title"><b>Cargo items</b><span>${manifest.items.length} line items</span></div>${manifest.items.length?manifest.items.map(([name,qty,weight])=>`<div class="cargo-item"><div><b>${name}</b><small>${qty}</small></div><span>${weight}</span></div>`).join(''):'<div class="empty-state">No cargo is assigned to this truck.</div>'}<div class="manifest-total"><b>Total: ${manifest.total}</b><strong>${manifest.weight}</strong></div></aside></section>`);
};

let inviteNotice = '';
const admin = () => dashFrame('admin', `${pageHead('Fleet administration','Admin dashboard','Link trucks to IoT devices and manage access to your fleet workspace.',sampleTag)}<section class="kpi-grid four">${kpi('Fleet trucks','6','Truck records')}${kpi('Linked trucks','4','Device assigned','green-text')}${kpi('Unlinked trucks','2','Need a device','orange-text')}${kpi('Pending invites','1','Awaiting acceptance')}</section><section class="admin-layout"><article class="panel"><div class="panel-head"><div><h2>Truck-device assignments</h2><p>Select an unlinked truck to pair it with an available IoT device.</p></div></div>${assignmentTable()}<div class="admin-link-row"><div><span>Selected truck</span><strong>${trucks.find(t=>t.id===selectedTruck)?.id || 'TRK-105'} · ${trucks.find(t=>t.id===selectedTruck)?.make || 'Mack Anthem'}</strong></div><select id="admin-device"><option>IOT-2188 · Available</option><option>IOT-2189 · Available</option></select><button class="button button-blue" id="admin-link">Link device</button></div><div class="inline-feedback" id="admin-feedback" aria-live="polite"></div></article><aside class="admin-side"><article class="panel invite-panel"><div class="panel-head"><div><h2>Invite a user</h2><p>Send an invite to set up a fleet account.</p></div></div><form id="invite-form"><div class="field-row"><label>First name<input name="first" placeholder="Alex" required /></label><label>Last name<input name="last" placeholder="Rivera" required /></label></div><label>Work email<input type="email" name="email" placeholder="alex.rivera@example.com" required /></label><label>Role<select name="role"><option>Fleet manager</option><option>Dispatcher</option><option>Maintenance</option><option>Driver</option></select></label><button class="button button-blue full-button">Send invitation</button><p class="inline-feedback" id="invite-feedback" aria-live="polite">${inviteNotice}</p></form></article><article class="panel pending-card"><b>Pending invitation</b><div><div><strong>Morgan Lee</strong><small>Dispatcher · Sent today</small></div>${statusPill('Pending')}</div></article></aside></section>`);

const vehicleMetrics = () => `<div class="overview-grid">${metricData.slice(0,6).map(([label,value,unit,percent,color])=>`<article class="metric-card"><span>${label}</span><strong style="color:${color}">${value}<small>${unit}</small></strong><div class="meter"><i style="width:${percent}%;background:${color}"></i></div></article>`).join('')}</div>`;

const render = () => {
  const current = route();
  const screens = { home: landing, signup:()=>authScreen(true), signin:()=>authScreen(false), overview, metrics, map:mapPage, assign, cargo, admin };
  app.innerHTML = (screens[current] || landing)();
  bindInteractions();
};

function bindInteractions() {
  document.querySelectorAll('.mobile-menu').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.public-nav')?.classList.toggle('menu-open');
    document.querySelector('.sidebar')?.classList.toggle('mobile-open');
  }));
  document.querySelector('[data-auth]')?.addEventListener('submit', event => {
    event.preventDefault();
    const type = event.currentTarget.dataset.auth;
    if (type === 'signup') go('signin'); else go('overview');
  });
  document.querySelector('#metric-truck')?.addEventListener('change', event => {
    const title = document.querySelector('.page-heading p');
    const chosen = trucks.find(t => event.target.value.startsWith(t.id));
    if (title && chosen) title.textContent = `${chosen.id} · ${chosen.make}`;
  });
  document.querySelectorAll('[data-truck]').forEach(row => row.addEventListener('click', () => {
    selectedTruck = row.dataset.truck;
    document.querySelectorAll('[data-truck]').forEach(r => { r.classList.toggle('selected', r.dataset.truck === selectedTruck); r.querySelector('input')?.toggleAttribute('checked', r.dataset.truck === selectedTruck); });
    const selected = document.querySelector('#assign-truck');
    if (selected && [...selected.options].some(o => o.value === selectedTruck)) selected.value = selectedTruck;
  }));
  document.querySelector('#assign-truck')?.addEventListener('change', event => { selectedTruck = event.target.value; render(); });
  document.querySelector('#truck-search')?.addEventListener('input', event => {
    const query = event.target.value.toLowerCase();
    document.querySelectorAll('[data-truck]').forEach(row => row.hidden = !row.textContent.toLowerCase().includes(query));
  });
  document.querySelector('#assign-button')?.addEventListener('click', () => {
    const truck = trucks.find(t => t.id === selectedTruck);
    if (truck) { truck.status = 'Linked'; truck.device = document.querySelector('#assign-device').value.split(' ')[0]; }
    const feedback = document.querySelector('#assign-feedback');
    if (feedback) feedback.textContent = `${selectedTruck} is now linked to ${truck?.device}.`;
    app.innerHTML = assign(); bindInteractions();
    const next = document.querySelector('#assign-feedback'); if (next) next.textContent = `${selectedTruck} is now linked to ${truck?.device}.`;
  });
  document.querySelectorAll('[data-cargo]').forEach(row => row.addEventListener('click', () => { selectedCargo = row.dataset.cargo; render(); }));
  document.querySelector('#cargo-search')?.addEventListener('input', event => {
    const query = event.target.value.toLowerCase();
    document.querySelectorAll('[data-cargo]').forEach(row => row.hidden = !row.textContent.toLowerCase().includes(query));
  });
  document.querySelector('#invite-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    inviteNotice = `Invitation sent to ${data.get('email')}.`;
    render();
  });
  document.querySelector('#admin-link')?.addEventListener('click', () => {
    const truck = trucks.find(t=>t.id===selectedTruck);
    if (truck) { truck.status='Linked'; truck.device=document.querySelector('#admin-device').value.split(' ')[0]; }
    render();
    const feedback = document.querySelector('#admin-feedback'); if (feedback) feedback.textContent = `${selectedTruck} has been linked to ${truck?.device}.`;
  });
}

window.addEventListener('hashchange', render);
render();
