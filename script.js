import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* =========================================================================
   DATA — every object a person can find, click, or search for.
   Distances/sizes are dramatised for visibility, not to scale.
   ========================================================================= */

const PLANETS = [
  { id: "mercury", name: "Mercury", radius: 0.9, orbitRadius: 14, orbitSpeed: 4.15, spin: 0.4, color: 0x9c9484,
    desc: "The smallest planet and the closest to the Sun, with almost no atmosphere to hold in heat.",
    facts: { "Distance from Sun": "58M km", "Diameter": "4,879 km", "Day length": "59 Earth days", "Year length": "88 Earth days", "Moons": "0" } },
  { id: "venus", name: "Venus", radius: 1.6, orbitRadius: 19, orbitSpeed: 1.62, spin: -0.15, color: 0xe8c27a,
    desc: "A thick carbon-dioxide atmosphere traps heat so effectively that Venus is the hottest planet in the solar system.",
    facts: { "Distance from Sun": "108M km", "Diameter": "12,104 km", "Day length": "243 Earth days", "Year length": "225 Earth days", "Moons": "0" } },
  { id: "earth", name: "Earth", radius: 1.7, orbitRadius: 25, orbitSpeed: 1, spin: 1.4, color: 0x4d90d9,
    desc: "The only known world with liquid water on its surface, plate tectonics, and life.",
    facts: { "Distance from Sun": "150M km", "Diameter": "12,742 km", "Day length": "24 hours", "Year length": "365.25 days", "Moons": "1" } },
  { id: "mars", name: "Mars", radius: 1.2, orbitRadius: 32, orbitSpeed: 0.53, spin: 1.3, color: 0xc1440e,
    desc: "Iron oxide dust gives the Red Planet its colour; it hosts the largest volcano in the solar system, Olympus Mons.",
    facts: { "Distance from Sun": "228M km", "Diameter": "6,779 km", "Day length": "24.6 hours", "Year length": "687 Earth days", "Moons": "2" } },
  { id: "jupiter", name: "Jupiter", radius: 4.4, orbitRadius: 58, orbitSpeed: 0.084, spin: 3, color: 0xd8ae70,
    desc: "The largest planet, a gas giant with a storm — the Great Red Spot — wider than Earth.",
    facts: { "Distance from Sun": "778M km", "Diameter": "139,820 km", "Day length": "9.9 hours", "Year length": "12 Earth years", "Moons": "95" } },
  { id: "saturn", name: "Saturn", radius: 3.8, orbitRadius: 76, orbitSpeed: 0.034, spin: 2.7, color: 0xe3c98d, ring: true,
    desc: "Best known for its bright, wide ring system made of countless chunks of ice and rock.",
    facts: { "Distance from Sun": "1.43B km", "Diameter": "116,460 km", "Day length": "10.7 hours", "Year length": "29 Earth years", "Moons": "146" } },
  { id: "uranus", name: "Uranus", radius: 2.6, orbitRadius: 92, orbitSpeed: 0.012, spin: -1.8, color: 0x9fd6e0,
    desc: "An ice giant that spins almost on its side, likely the result of an ancient, massive collision.",
    facts: { "Distance from Sun": "2.87B km", "Diameter": "50,724 km", "Day length": "17.2 hours", "Year length": "84 Earth years", "Moons": "28" } },
  { id: "neptune", name: "Neptune", radius: 2.5, orbitRadius: 106, orbitSpeed: 0.006, spin: 1.9, color: 0x5b7fe0,
    desc: "The windiest planet, with supersonic storms and a deep blue colour from methane in its atmosphere.",
    facts: { "Distance from Sun": "4.5B km", "Diameter": "49,244 km", "Day length": "16.1 hours", "Year length": "165 Earth years", "Moons": "16" } },
];

const NEBULAE = [
  { id: "orion", name: "Orion Nebula", color: 0xff9d7a, dist: 270, dir: [0.6, 0.1, -0.7],
    desc: "A vast stellar nursery visible to the naked eye, where thousands of new stars are being born from glowing gas.",
    facts: { "Distance": "1,344 ly", "Constellation": "Orion", "Type": "Emission nebula", "Span": "≈24 ly" } },
  { id: "crab", name: "Crab Nebula", color: 0x8fb8ff, dist: 310, dir: [-0.5, 0.35, 0.7],
    desc: "The wreckage of a star that Chinese astronomers watched explode as a supernova in the year 1054.",
    facts: { "Distance": "6,500 ly", "Constellation": "Taurus", "Type": "Supernova remnant", "Age": "≈970 years" } },
  { id: "eagle", name: "Eagle Nebula", color: 0xd98cff, dist: 340, dir: [0.2, -0.4, -0.85],
    desc: "Home to the Pillars of Creation, towering columns of gas and dust where new stars are still forming.",
    facts: { "Distance": "7,000 ly", "Constellation": "Serpens", "Type": "Star-forming region", "Span": "≈70 ly" } },
  { id: "carina", name: "Carina Nebula", color: 0xffce6b, dist: 300, dir: [-0.75, -0.2, 0.55],
    desc: "One of the sky's largest and brightest nebulae, home to the unstable, super-massive star Eta Carinae.",
    facts: { "Distance": "7,500 ly", "Constellation": "Carina", "Type": "Emission nebula", "Span": "≈300 ly" } },
  { id: "helix", name: "Helix Nebula", color: 0x7fe7d0, dist: 260, dir: [0.85, 0.25, 0.4],
    desc: "Nicknamed the 'Eye of God', this is the glowing shell of gas cast off by a dying, sun-like star.",
    facts: { "Distance": "650 ly", "Constellation": "Aquarius", "Type": "Planetary nebula", "Span": "≈2.5 ly" } },
];

const GALAXIES = [
  { id: "andromeda", name: "Andromeda Galaxy", color: 0x9fc6ff, dist: 560, dir: [0.5, 0.2, 0.85], arms: 2, tilt: 0.35,
    desc: "The nearest large spiral galaxy to our own, and the one the Milky Way is slowly falling towards.",
    facts: { "Distance": "2.5M ly", "Type": "Spiral", "Diameter": "≈220,000 ly", "Note": "Merges with the Milky Way in ≈4.5B years" } },
  { id: "whirlpool", name: "Whirlpool Galaxy", color: 0xffb08a, dist: 640, dir: [-0.7, -0.3, 0.6], arms: 2, tilt: 0.08,
    desc: "A textbook face-on spiral, its arms sharpened by the gravity of a smaller companion galaxy alongside it.",
    facts: { "Distance": "23M ly", "Constellation": "Canes Venatici", "Type": "Spiral", "Note": "Interacting with NGC 5195" } },
  { id: "sombrero", name: "Sombrero Galaxy", color: 0xe0c98d, dist: 700, dir: [0.3, -0.55, -0.75], arms: 3, tilt: 0.85,
    desc: "Seen almost edge-on, a bright core wrapped in a dark, dust-lined ring gives it its namesake silhouette.",
    facts: { "Distance": "31M ly", "Constellation": "Virgo", "Type": "Lenticular/spiral", "Note": "Unusually large central bulge" } },
  { id: "triangulum", name: "Triangulum Galaxy", color: 0xd98cff, dist: 590, dir: [-0.4, 0.5, -0.65], arms: 2, tilt: 0.2,
    desc: "The third-largest member of our Local Group, loosely bound and possibly an orbiting companion of Andromeda.",
    facts: { "Distance": "2.7M ly", "Constellation": "Triangulum", "Type": "Spiral", "Note": "Rich in active star formation" } },
  { id: "pinwheel", name: "Pinwheel Galaxy", color: 0x7fe7d0, dist: 680, dir: [0.75, 0.4, -0.35], arms: 3, tilt: 0.1,
    desc: "A grand, face-on spiral almost twice the width of the Milky Way, laced with bright star-forming regions.",
    facts: { "Distance": "21M ly", "Constellation": "Ursa Major", "Type": "Spiral", "Note": "≈170,000 ly across" } },
];

const SUN = { id: "sun", name: "The Sun", color: 0xffc766,
  desc: "A middle-aged yellow dwarf star, and the source of virtually all light and warmth in the solar system.",
  facts: { "Diameter": "1.39M km", "Surface temp": "5,500 °C", "Age": "≈4.6B years", "Type": "G-type main sequence" } };

/* =========================================================================
   SETUP
   ========================================================================= */

const canvas = document.getElementById("df-canvas");
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 4000);
const START_POS = new THREE.Vector3(0, 62, 150);
camera.position.copy(START_POS);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, logarithmicDepthBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 6;
controls.maxDistance = 1100;
controls.target.set(0, 0, 0);

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ---------- small texture helpers (procedural, no image assets) ---------- */

function radialTexture(colorInner, colorOuter, size = 128) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, colorInner);
  g.addColorStop(1, colorOuter);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

const glowTexture = radialTexture("rgba(255,255,255,1)", "rgba(255,255,255,0)");
const softTexture = radialTexture("rgba(255,255,255,0.9)", "rgba(255,255,255,0)");

/* ---------- starfield + galactic band ---------- */

function buildStarfield() {
  const count = 14000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color(0xffffff), new THREE.Color(0xbfd4ff),
    new THREE.Color(0xffe3b0), new THREE.Color(0xffc9c9),
  ];
  for (let i = 0; i < count; i++) {
    const r = 900 + Math.random() * 500;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({ size: 1.6, map: softTexture, transparent: true, vertexColors: true, depthWrite: false, sizeAttenuation: true });
  scene.add(new THREE.Points(geo, mat));
}

function buildGalacticBand() {
  const count = 6000;
  const positions = new Float32Array(count * 3);
  const m = new THREE.Matrix4().makeRotationX(0.9).multiply(new THREE.Matrix4().makeRotationY(0.4));
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const r = 850 + Math.random() * 480;
    const spread = (Math.random() - 0.5) * 90;
    const v = new THREE.Vector3(r * Math.cos(theta), spread, r * Math.sin(theta)).applyMatrix4(m);
    positions[i * 3] = v.x; positions[i * 3 + 1] = v.y; positions[i * 3 + 2] = v.z;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ size: 1.3, map: softTexture, color: 0xaebcff, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
  scene.add(new THREE.Points(geo, mat));
}

/* ---------- solar system ---------- */

const selectable = []; // { id, object3d, viewDistance, data, category }
const planetMeshes = {};

function buildSun() {
  const geo = new THREE.SphereGeometry(6, 48, 48);
  const mat = new THREE.MeshBasicMaterial({ color: SUN.color });
  const sun = new THREE.Mesh(geo, mat);
  scene.add(sun);

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color: 0xffcf8a, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.scale.set(38, 38, 1);
  sun.add(glow);

  const light = new THREE.PointLight(0xfff2d0, 3.2, 0, 0);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x8a8fb0, 0.35));

  selectable.push({ id: "sun", object3d: sun, viewDistance: 22, data: SUN, category: "solar" });
}

function buildPlanets() {
  PLANETS.forEach((p) => {
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);
    orbitGroup.rotation.y = Math.random() * Math.PI * 2;

    const ringGeo = new THREE.RingGeometry(p.orbitRadius - 0.05, p.orbitRadius + 0.05, 128);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x394159, side: THREE.DoubleSide, transparent: true, opacity: 0.35 });
    const orbitLine = new THREE.Mesh(ringGeo, ringMat);
    orbitLine.rotation.x = Math.PI / 2;
    scene.add(orbitLine);

    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius, 32, 32),
      new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.85, metalness: 0.05, emissive: p.color, emissiveIntensity: 0.08 })
    );
    mesh.position.set(p.orbitRadius, 0, 0);
    orbitGroup.add(mesh);

    if (p.ring) {
      const rGeo = new THREE.RingGeometry(p.radius * 1.4, p.radius * 2.3, 64);
      const rTex = radialTexture("rgba(230,210,170,0.9)", "rgba(230,210,170,0.05)");
      const rMat = new THREE.MeshBasicMaterial({ map: rTex, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
      const ringMesh = new THREE.Mesh(rGeo, rMat);
      ringMesh.rotation.x = Math.PI / 2.4;
      mesh.add(ringMesh);
    }

    const label = { orbitGroup, mesh, speed: p.orbitSpeed, spin: p.spin, angle: orbitGroup.rotation.y };
    planetMeshes[p.id] = label;
    selectable.push({ id: p.id, object3d: mesh, viewDistance: p.radius * 6 + 4, data: p, category: "solar" });
  });
}

function buildAsteroidBelt() {
  const count = 1400;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 42 + Math.random() * 10;
    const theta = Math.random() * Math.PI * 2;
    positions[i * 3] = r * Math.cos(theta);
    positions[i * 3 + 1] = (Math.random() - 0.5) * 1.6;
    positions[i * 3 + 2] = r * Math.sin(theta);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ size: 0.5, color: 0x9a9488, map: softTexture, transparent: true, depthWrite: false });
  scene.add(new THREE.Points(geo, mat));
}

/* ---------- nebulae ---------- */

function buildNebulae() {
  NEBULAE.forEach((n) => {
    const pos = new THREE.Vector3(...n.dir).normalize().multiplyScalar(n.dist);
    const group = new THREE.Group();
    group.position.copy(pos);
    scene.add(group);

    const hex = "#" + n.color.toString(16).padStart(6, "0");
    const tex = radialTexture(hex, "rgba(0,0,0,0)");
    for (let i = 0; i < 5; i++) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
      const s = 26 + Math.random() * 20;
      sprite.scale.set(s, s, 1);
      sprite.position.set((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 20);
      group.add(sprite);
    }
    // a scatter of bright points for embedded young stars
    const starCount = 60;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 26;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({ size: 0.9, color: 0xffffff, map: softTexture, transparent: true, depthWrite: false });
    group.add(new THREE.Points(geo, mat));

    selectable.push({ id: n.id, object3d: group, viewDistance: 46, data: n, category: "nebula" });
  });
}

/* ---------- galaxies ---------- */

function buildGalaxy(g) {
  const count = 3200;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const core = new THREE.Color(0xffffff);
  const edge = new THREE.Color(g.color);
  for (let i = 0; i < count; i++) {
    const armOffset = (i % g.arms) * (Math.PI * 2 / g.arms);
    const t = Math.random();
    const radius = t * 26;
    const angle = t * 6 + armOffset + (Math.random() - 0.5) * 0.5;
    const spread = (1 - t) * 2.2 + 0.3;
    const x = Math.cos(angle) * radius + (Math.random() - 0.5) * spread;
    const z = Math.sin(angle) * radius + (Math.random() - 0.5) * spread;
    const y = (Math.random() - 0.5) * (1 - t) * 2.4;
    positions[i * 3] = x; positions[i * 3 + 1] = y; positions[i * 3 + 2] = z;
    const c = core.clone().lerp(edge, Math.min(1, t * 1.3));
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({ size: 1.1, map: softTexture, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const points = new THREE.Points(geo, mat);

  const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
  coreGlow.scale.set(10, 10, 1);
  points.add(coreGlow);

  const pos = new THREE.Vector3(...g.dir).normalize().multiplyScalar(g.dist);
  const group = new THREE.Group();
  group.position.copy(pos);
  group.rotation.set(g.tilt, Math.random() * Math.PI, g.tilt * 0.6);
  group.add(points);
  scene.add(group);

  return { group, points };
}

function buildGalaxies() {
  GALAXIES.forEach((g) => {
    const built = buildGalaxy(g);
    selectable.push({ id: g.id, object3d: built.group, viewDistance: 60, data: g, category: "galaxy", spin: built.points });
  });
}

buildStarfield();
buildGalacticBand();
buildSun();
buildPlanets();
buildAsteroidBelt();
buildNebulae();
buildGalaxies();

/* =========================================================================
   LOADING VEIL — a short, orchestrated reveal rather than a blank cut.
   ========================================================================= */

const loadingEl = document.getElementById("df-loading");
const loadingFill = document.getElementById("df-loading-fill");
const loadingStatus = document.getElementById("df-loading-status");
const steps = ["Plotting stars…", "Igniting the Sun…", "Seeding nebulae…", "Spinning galaxies…", "Ready."];
let stepIndex = 0;
const loadingTimer = setInterval(() => {
  stepIndex++;
  loadingFill.style.width = `${(stepIndex / steps.length) * 100}%`;
  loadingStatus.textContent = steps[Math.min(stepIndex, steps.length - 1)];
  if (stepIndex >= steps.length) {
    clearInterval(loadingTimer);
    setTimeout(() => loadingEl.classList.add("is-hidden"), 350);
  }
}, 260);

/* =========================================================================
   TIME / PLAYBACK
   ========================================================================= */

let playing = true;
let speedMultiplier = 1;
const clock = new THREE.Clock();

document.getElementById("df-play").addEventListener("click", (e) => {
  playing = !playing;
  e.currentTarget.setAttribute("aria-pressed", String(playing));
  e.currentTarget.innerHTML = playing
    ? '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>'
    : '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 4l13 8-13 8V4z" fill="currentColor"/></svg>';
});

const speedRange = document.getElementById("df-speed-range");
const speedValue = document.getElementById("df-speed-value");
speedRange.addEventListener("input", () => {
  speedMultiplier = parseFloat(speedRange.value);
  speedValue.textContent = `${speedMultiplier.toFixed(1)}×`;
});

/* =========================================================================
   ZOOM / RESET
   ========================================================================= */

function dolly(factor) {
  const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
  const dist = THREE.MathUtils.clamp(dir.length() * factor, controls.minDistance, controls.maxDistance);
  dir.setLength(dist);
  camera.position.copy(controls.target).add(dir);
}
document.getElementById("df-zoom-in").addEventListener("click", () => dolly(0.8));
document.getElementById("df-zoom-out").addEventListener("click", () => dolly(1.25));
document.getElementById("df-reset").addEventListener("click", () => flyTo(null));

/* =========================================================================
   SELECTION — click, search, legend
   ========================================================================= */

const panel = document.getElementById("df-panel");
const panelKind = document.getElementById("df-panel-kind");
const panelName = document.getElementById("df-panel-name");
const panelDesc = document.getElementById("df-panel-desc");
const panelFacts = document.getElementById("df-panel-facts");
const hint = document.getElementById("df-hint");

const KIND_LABEL = { solar: "Solar system", nebula: "Nebula", galaxy: "Galaxy" };

let flightFrom = null, flightTo = null, flightStart = 0, flightDuration = 1100;

function dismissHint() {
  hint.classList.add("is-hidden");
}

function flyTo(entry) {
  dismissHint();
  const targetPos = entry ? entry.object3d.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(0, 0, 0);
  const viewDist = entry ? entry.viewDistance : 150;
  const dirFromOrigin = entry ? targetPos.clone().normalize() : new THREE.Vector3(0, 0.35, 1).normalize();
  const camGoal = entry
    ? targetPos.clone().add(dirFromOrigin.multiplyScalar(viewDist)).add(new THREE.Vector3(0, viewDist * 0.35, 0))
    : START_POS.clone();

  flightFrom = { pos: camera.position.clone(), target: controls.target.clone() };
  flightTo = { pos: camGoal, target: targetPos };
  flightStart = performance.now();

  if (entry) openPanel(entry); else closePanel();
}

function openPanel(entry) {
  panelKind.textContent = KIND_LABEL[entry.category];
  panelKind.style.color = entry.category === "solar" ? "#ff8a5b" : entry.category === "nebula" ? "#d98cff" : "#7fe7d0";
  panelName.textContent = entry.data.name;
  panelDesc.textContent = entry.data.desc;
  panelFacts.innerHTML = "";
  Object.entries(entry.data.facts).forEach(([k, v]) => {
    const row = document.createElement("div");
    row.innerHTML = `<dt>${k}</dt><dd>${v}</dd>`;
    panelFacts.appendChild(row);
  });
  panel.classList.add("is-open");
}
function closePanel() {
  panel.classList.remove("is-open");
}
document.getElementById("df-panel-close").addEventListener("click", closePanel);

/* ---- raycaster click ---- */
const raycaster = new THREE.Raycaster();
raycaster.params.Points.threshold = 2;
const pointer = new THREE.Vector2();

renderer.domElement.addEventListener("pointerdown", (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});
let pointerDownPos = null;
renderer.domElement.addEventListener("pointerup", (e) => {
  if (!pointerDownPos) return;
  const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (moved > 6) return; // was a drag, not a click
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const activeEntries = selectable.filter((s) => activeCategory === "all" || s.category === activeCategory);
  const objects = activeEntries.map((s) => s.object3d);
  const hits = raycaster.intersectObjects(objects, true);
  if (hits.length) {
    let obj = hits[0].object;
    while (obj && !activeEntries.find((s) => s.object3d === obj)) obj = obj.parent;
    const entry = activeEntries.find((s) => s.object3d === obj);
    if (entry) flyTo(entry);
  }
});

/* ---- search ---- */
const searchInput = document.getElementById("df-search");
const searchResults = document.getElementById("df-search-results");

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const matches = selectable.filter((s) => (activeCategory === "all" || s.category === activeCategory) && (!q || s.data.name.toLowerCase().includes(q)));
  searchResults.innerHTML = "";
  if (!matches.length) { searchResults.hidden = true; return; }
  matches.slice(0, 8).forEach((entry) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${entry.data.name}</span><small>${KIND_LABEL[entry.category]}</small>`;
    li.addEventListener("click", () => {
      flyTo(entry);
      searchInput.value = entry.data.name;
      searchResults.hidden = true;
    });
    searchResults.appendChild(li);
  });
  searchResults.hidden = false;
}
searchInput.addEventListener("focus", () => renderSearchResults(searchInput.value));
searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".df-search-wrap")) searchResults.hidden = true;
});

/* ---- legend / category filter ---- */
let activeCategory = "all";
document.querySelectorAll(".df-legend-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    document.querySelectorAll(".df-legend-item").forEach((b) => b.classList.toggle("is-active", b === btn));
    selectable.forEach((s) => {
      s.object3d.visible = activeCategory === "all" || s.category === activeCategory;
    });
  });
});

/* also dismiss the hint on first drag */
controls.addEventListener("start", dismissHint);

/* =========================================================================
   ANIMATE
   ========================================================================= */

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  if (playing) {
    const dt = delta * speedMultiplier;
    Object.values(planetMeshes).forEach((p) => {
      p.angle += dt * p.speed * 0.25;
      p.orbitGroup.rotation.y = p.angle;
      p.mesh.rotation.y += dt * p.spin;
    });
    selectable.forEach((s) => {
      if (s.category === "galaxy") s.object3d.rotation.y += dt * 0.01;
    });
  }

  if (flightTo) {
    const t = Math.min(1, (performance.now() - flightStart) / flightDuration);
    const eased = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(flightFrom.pos, flightTo.pos, eased);
    controls.target.lerpVectors(flightFrom.target, flightTo.target, eased);
    if (t >= 1) flightTo = null;
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();
