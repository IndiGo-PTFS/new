/* ============================================================
   IndiGo PTFS — App Engine
   ============================================================ */

const GIST_ID = "54fe47b6b0ac2da29877ea40be511426";
const GIST_URL = `https://api.github.com/gists/${GIST_ID}`;

const DIRECTORS = [
  { id: 2584824134, name: "AviaVey", role: "Chairman", stripes: 4 },
  { id: 1739114234, name: "Ragz", role: "Vice Chairman", stripes: 3 },
  { id: 2848225325, name: "Lemoon", role: "Chief of Operations", stripes: 3 },
  { id: 2985040306, name: "serverscriptsx", role: "Developer, Chief of Marketing and Public Relations", stripes: 3 },
];

const flights = [
  { num: "6E-201", dep: "DEL", arr: "BOM", time: "14:30", status: "Route" },
  { num: "6E-455", dep: "BLR", arr: "DXB", time: "15:15", status: "Route" },
  { num: "6E-812", dep: "DEL", arr: "IST", time: "16:00", status: "Route" },
  { num: "6E-107", dep: "BOM", arr: "SIN", time: "16:45", status: "Route" },
  { num: "6E-334", dep: "CCU", arr: "JED", time: "17:20", status: "Route" },
  { num: "6E-519", dep: "MAA", arr: "MLE", time: "18:05", status: "Route" },
  { num: "6E-221", dep: "DEL", arr: "LHR", time: "19:30", status: "Route" },
  { num: "6E-233", dep: "DEL", arr: "COK", time: "21:30", status: "Route" },
  { num: "6E-253", dep: "DEL", arr: "CCJ", time: "23:45", status: "Route" },
  { num: "6E-273", dep: "DEL", arr: "TRV", time: "22:30", status: "Route" },
  { num: "6E-245", dep: "DEL", arr: "MAA", time: "00:30", status: "Route" },
  { num: "6E-243", dep: "DEL", arr: "BLR", time: "06:25", status: "Route" }
];

const services = [
  {
    title: "6E Economy",
    desc: "The classic IndiGo experience. Comfortable seating with the best on-time performance.",
    icon: "users",
    features: ["Standard Legroom", "Buy-on-Board Meals", "Modern Cabin"]
  },
  {
    title: "6E Stretch",
    desc: "Priority boarding and extra legroom seats in the front rows and emergency exits.",
    icon: "move-horizontal",
    features: ["Extra Legroom", "Priority Boarding", "Dedicated Cabin Space"]
  },
  {
    title: "IndiGo Stretch (Business)",
    desc: "Our premium dual-class offering for the busy traveler. Luxury and efficiency combined.",
    icon: "briefcase",
    features: ["Deep Recline Seats", "Gourmet Meals", "No-Convenience Fee"]
  }
];

const specRows = [
  { key:'manufacturer', label:'Manufacturer', icon:'building-2' },
  { key:'maxSpeed',     label:'Max Speed',     icon:'gauge' },
  { key:'cruiseSpeed',  label:'Cruise Speed', icon:'plane-takeoff' },
  { key:'range',        label:'Range',        icon:'ruler' },
  { key:'capacity',     label:'Capacity',     icon:'users' },
  { key:'engine',       label:'Engine',       icon:'plane-takeoff' },
  { key:'joinedIndigo', label:'Joined IndiGo',icon:'calendar' },
  { key:'creationDate', label:'Creation Date',icon:'calendar' },
];

// ── Render Functions ──────────────────────────────────────────

async function renderAnnouncements() {
  const container = document.getElementById('announcements-list');
  if (!container) return;

  try {
    const res = await fetch(`${GIST_URL}?nocache=${Date.now()}`);
    const data = await res.json();
    const logs = JSON.parse(data.files["announcements.json"].content);

    container.innerHTML = logs.map(log => `
      <div class="announcement-card glass scroll-reveal">
        <div class="announcement-header" style="display: flex; align-items: center; margin-bottom: 1rem;">
          <img src="image3.png" alt="Avatar" 
               style="width: 48px; height: 48px; border-radius: 50%; border: 2px solid #0080ff; margin-right: 12px;" 
               onerror="this.src='p1.png'">
          <div>
            <div style="font-weight: 700; color: #fff;">${log.author}</div>
            <div style="font-size: 0.65rem; color: #0080ff; font-weight: 800; letter-spacing: 1px;">OFFICIAL DISPATCH</div>
          </div>
        </div>
        <div class="announcement-body" style="color: rgba(255,255,255,0.7); line-height: 1.6;">
          ${log.text.replace(/\n/g, '<br>')}
        </div>
      </div>
    `).join('');
    observeScrollReveal();
  } catch (e) {
    console.error("Gist Sync Error");
  }
}

function statusClass(status) {
  if (status === 'Route')   return 'status-ontime';
  if (status === 'Boarding')  return 'status-boarding';
  return 'status-scheduled';
}

function renderFlights() {
  const grid = document.getElementById('flights-grid');
  if (!grid) return;

  grid.innerHTML = flights.map((f, i) => `
    <div class="flight-card glass card-hover scroll-reveal" style="transition-delay:${i * 80}ms">
      <div class="flight-card-top">
        <span class="flight-num">${f.num}</span>
        <span class="status-badge ${statusClass(f.status)}">${f.status}</span>
      </div>
      <div class="flight-route">
        <span class="airport-code">${f.dep}</span>
        <div class="route-line">
          <div class="line-seg"></div>
          <div class="plane-icon"><i data-lucide="plane"></i></div>
          <div class="line-seg"></div>
        </div>
        <span class="airport-code">${f.arr}</span>
      </div>
      <div class="flight-time">Departure: ${f.time} UTC</div>
    </div>
  `).join('');
  
  lucide.createIcons();
  observeScrollReveal();
}

function renderServices() {
  const container = document.getElementById('services-grid');
  if (!container) return;

  container.innerHTML = services.map(s => `
    <div class="service-card glass card-hover scroll-reveal">
      <div class="service-icon-wrapper">
        <i data-lucide="${s.icon}" class="icon-sky"></i>
      </div>
      <h3 class="font-display">${s.title}</h3>
      <p>${s.desc}</p>
      <ul class="service-features">
        ${s.features.map(f => `<li><i data-lucide="check-circle-2"></i> ${f}</li>`).join('')}
      </ul>
    </div>
  `).join('');
  
  lucide.createIcons();
  observeScrollReveal();
}

async function renderLeadership() {
  const container = document.getElementById('leadership-grid');
  if (!container) return;

  container.innerHTML = DIRECTORS.map(d => `
    <div class="leader-card glass card-hover scroll-reveal">
      <div class="leader-avatar">
        <img data-roblox-id="${d.id}" src="p1.png" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">
      </div>
      <div class="leader-name">${d.name}</div>
      <div class="leader-role">${d.role}</div>
      <div class="rank-stripes">
        ${'<div class="stripe"></div>'.repeat(d.stripes)}
      </div>
    </div>
  `).join('');

  const ids = DIRECTORS.map(d => d.id).join(',');
  try {
    const res = await fetch(`https://thumbnails.roproxy.com/v1/users/avatar-headshot?userIds=${ids}&size=420x420&format=Png&isCircular=false`);
    const json = await res.json();
    json.data.forEach(imgData => {
      const img = document.querySelector(`img[data-roblox-id="${imgData.targetId}"]`);
      if (img) img.src = imgData.imageUrl;
    });
  } catch (e) {
    console.error("Roblox API Error");
  }
  observeScrollReveal();
}

// ── Utils & Init ─────────────────────────────────────────────

function observeScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderAnnouncements();
  renderLeadership();
  renderFlights();
  renderServices();
  
  if (window.lucide) lucide.createIcons();
  
  // Auto-refresh announcements every minute
  setInterval(renderAnnouncements, 60000);
});
// ── Fleet Data ──────────────────────────────────────────────
const fleet = [
  { 
    name: "Airbus A320neo", 
    type: "Short-Medium Haul", 
    image: "3.png", 
    large: true,
    specs: { registration: "VT-IZB", manufacturer: "Airbus", maxSpeed: "876 km/h", cruiseSpeed: "833 km/h", range: "6,300 km", capacity: "186 Seats", engine: "CFM LEAP-1A", joinedIndigo: "2016", creationDate: "2014" }
  },
  { 
    name: "Airbus A321neo", 
    type: "Medium Haul", 
    image: "3.png", 
    large: false,
    specs: { registration: "VT-IUA", manufacturer: "Airbus", maxSpeed: "876 km/h", cruiseSpeed: "833 km/h", range: "7,400 km", capacity: "232 Seats", engine: "CFM LEAP-1A", joinedIndigo: "2018", creationDate: "2017" }
  },
  { 
    name: "Boeing 777-300ER", 
    type: "Long Haul", 
    image: "2.png", 
    large: false,
    specs: { registration: "VT-IFX", manufacturer: "Boeing", maxSpeed: "945 km/h", cruiseSpeed: "892 km/h", range: "13,649 km", capacity: "531 Seats", engine: "GE90-115B", joinedIndigo: "2023", creationDate: "2004" }
  },
  { 
    name: "Boeing 787-9", 
    type: "Long Haul", 
    image: "1.png", 
    large: false,
    specs: { registration: "VT-IMG", manufacturer: "Boeing", maxSpeed: "954 km/h", cruiseSpeed: "903 km/h", range: "14,140 km", capacity: "290 Seats", engine: "GEnx-1B", joinedIndigo: "2024", creationDate: "2009" }
  },
  { 
    name: "ATR 72-600", 
    type: "Regional", 
    image: "4.jpg", 
    large: false,
    specs: { registration: "VT-IWA", manufacturer: "ATR", maxSpeed: "510 km/h", cruiseSpeed: "460 km/h", range: "1,333 km", capacity: "78 Seats", engine: "PW127M", joinedIndigo: "2017", creationDate: "2007" }
  }
];

// ── Render Fleet Function ────────────────────────────────────
function renderFleet() {
  const grid = document.getElementById('fleet-grid');
  if (!grid) return;

  grid.innerHTML = fleet.map((item, i) => `
    <div class="fleet-item glass ${item.large ? 'large' : ''} scroll-reveal"
         style="transition-delay:${i * 100}ms"
         onclick="openFleetModal(${i})">
      <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='p1.png'"/>
      <div class="fleet-item-overlay"></div>
      <div class="fleet-item-info">
        <h3 class="font-display">${item.name}</h3>
        <p>${item.type}</p>
      </div>
      <span class="fleet-item-badge">View Specs</span>
    </div>
  `).join('');
  
  observeScrollReveal();
}
document.addEventListener('DOMContentLoaded', () => {
  renderAnnouncements();
  renderLeadership();
  renderFlights();
  renderServices();
  renderFleet(); // <--- Add this line
  
  if (window.lucide) lucide.createIcons();
});
// ── Modal Logic ─────────────────────────────────────────────

function openFleetModal(idx) {
  const item = fleet[idx];
  const modal = document.getElementById('fleet-modal');
  
  // Set images and basic info
  document.getElementById('modal-img').src = item.image;
  document.getElementById('modal-name').textContent = item.name;
  document.getElementById('modal-reg-type').textContent = `${item.specs.registration} · ${item.type}`;

  // Map the specRows data to the modal
  document.getElementById('modal-specs').innerHTML = specRows.map(row => `
    <div class="spec-row">
      <div class="spec-label">
        <i data-lucide="${row.icon}"></i>
        <span>${row.label}</span>
      </div>
      <span class="spec-val">${item.specs[row.key]}</span>
    </div>
  `).join('');

  // Show modal and refresh icons
  modal.classList.remove('hidden');
  lucide.createIcons();
}

function closeFleetModal(e) {
  // Only close if clicking the "X" or the darkened background
  if (!e || e.target === document.getElementById('fleet-modal') || e.target.classList.contains('modal-close')) {
    document.getElementById('fleet-modal').classList.add('hidden');
  }
}
