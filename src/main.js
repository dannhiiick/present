import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import './styles.css';

const canvas = document.querySelector('#scene-canvas');
const sceneFrame = document.querySelector('#scene-frame');
const loading = document.querySelector('#scene-loading');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
camera.position.set(5.2, 4.8, 8.9);
camera.lookAt(1.2, 0.35, 0);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const environmentGenerator = new THREE.PMREMGenerator(renderer);
const roomEnvironment = new RoomEnvironment();
scene.environment = environmentGenerator.fromScene(roomEnvironment, 0.04).texture;
roomEnvironment.dispose();
environmentGenerator.dispose();

scene.add(new THREE.HemisphereLight('#fffdf3', '#74776a', 2.25));
const keyLight = new THREE.DirectionalLight('#fff3dc', 4.1);
keyLight.position.set(-4, 8, 6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.left = -5;
keyLight.shadow.camera.right = 5;
keyLight.shadow.camera.top = 6;
keyLight.shadow.camera.bottom = -5;
keyLight.shadow.bias = -0.0004;
scene.add(keyLight);
const coolLight = new THREE.DirectionalLight('#a9bbff', 2.1);
coolLight.position.set(5, 3, -5);
scene.add(coolLight);
const fillLight = new THREE.PointLight('#f0b47e', 0.8, 15);
fillLight.position.set(0, 3.5, 3);
scene.add(fillLight);

const materials = {
  ink: new THREE.MeshStandardMaterial({ color: '#252b28', roughness: 0.32, metalness: 0.72 }),
  dark: new THREE.MeshStandardMaterial({ color: '#4b514a', roughness: 0.48, metalness: 0.45 }),
  paper: new THREE.MeshStandardMaterial({ color: '#f3f0e5', roughness: 0.82 }),
  white: new THREE.MeshStandardMaterial({ color: '#fffdf5', roughness: 0.52 }),
  brass: new THREE.MeshStandardMaterial({ color: '#bd8d4b', roughness: 0.27, metalness: 0.84 }),
  red: new THREE.MeshStandardMaterial({ color: '#bd4334', roughness: 0.42, metalness: 0.16 }),
  blue: new THREE.MeshStandardMaterial({ color: '#7889a8', roughness: 0.24, metalness: 0.5 }),
  green: new THREE.MeshStandardMaterial({ color: '#798348', roughness: 0.36, metalness: 0.54 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#9eb6b2', roughness: 0.14, metalness: 0.35, transparent: true, opacity: 0.76, clearcoat: 0.8 }),
};

function makeMesh(geometry, material, parent, position = [0, 0, 0], rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const floor = makeMesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.15 }), scene, [0, -0.16, 0], [-Math.PI / 2, 0, 0]);
floor.receiveShadow = true;
const world = new THREE.Group();
scene.add(world);
const platform = new THREE.Group();
world.add(platform);
makeMesh(new THREE.CylinderGeometry(2.12, 2.18, 0.16, 96), materials.ink, platform, [0, -0.04, 0]);
makeMesh(new THREE.CylinderGeometry(2.04, 2.1, 0.1, 96), materials.paper, platform, [0, 0.07, 0]);
makeMesh(new THREE.TorusGeometry(2.075, 0.018, 8, 96), materials.brass, platform, [0, 0.125, 0], [Math.PI / 2, 0, 0]);
makeMesh(new THREE.TorusGeometry(1.78, 0.009, 6, 96), materials.dark, platform, [0, 0.126, 0], [Math.PI / 2, 0, 0]);
for (let bolt = 0; bolt < 20; bolt += 1) {
  const angle = (bolt / 20) * Math.PI * 2;
  makeMesh(new THREE.SphereGeometry(0.026, 12, 8), materials.brass, platform, [Math.cos(angle) * 1.98, 0.153, Math.sin(angle) * 1.98]);
}

function makeLabelTexture(title, subtitle, accent = '#d6ef54') {
  const textureCanvas = document.createElement('canvas');
  textureCanvas.width = 768;
  textureCanvas.height = 960;
  const context = textureCanvas.getContext('2d');
  context.fillStyle = '#f6f3e8';
  context.fillRect(0, 0, 768, 960);
  context.fillStyle = accent;
  context.fillRect(68, 68, 44, 8);
  context.fillStyle = '#72766c';
  context.font = '500 24px monospace';
  context.fillText('PRAVO / DELO     2026', 68, 117);
  context.fillStyle = '#242925';
  context.font = '700 52px Arial, sans-serif';
  context.fillText(title, 68, 226);
  context.fillStyle = '#72766c';
  context.font = '400 27px Arial, sans-serif';
  context.fillText(subtitle, 68, 278);
  context.strokeStyle = '#d4d1c5';
  context.lineWidth = 2;
  for (let index = 0; index < 7; index += 1) {
    context.beginPath();
    context.moveTo(68, 354 + index * 62);
    context.lineTo(index === 3 ? 585 : 665, 354 + index * 62);
    context.stroke();
  }
  context.fillStyle = '#bd4334';
  context.beginPath();
  context.arc(563, 774, 62, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#f3d9b8';
  context.lineWidth = 5;
  context.beginPath();
  context.arc(563, 774, 48, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = '#f5ead7';
  context.font = '500 39px Georgia, serif';
  context.textAlign = 'center';
  context.fillText('П', 563, 788);
  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeDocument(parent, title, subtitle, position, rotation, accent) {
  const documentGroup = new THREE.Group();
  documentGroup.position.set(...position);
  documentGroup.rotation.set(...rotation);
  parent.add(documentGroup);
  makeMesh(new THREE.BoxGeometry(1.26, 1.63, 0.055), materials.dark, documentGroup, [0.025, -0.035, -0.025]);
  makeMesh(new THREE.BoxGeometry(1.25, 1.64, 0.055), materials.paper, documentGroup, [0, 0, 0]);
  const texture = makeLabelTexture(title, subtitle, accent);
  const page = new THREE.Mesh(new THREE.PlaneGeometry(1.19, 1.55), new THREE.MeshStandardMaterial({ map: texture, roughness: 0.74, side: THREE.DoubleSide }));
  page.position.z = 0.031;
  documentGroup.add(page);
  makeMesh(new THREE.BoxGeometry(0.08, 0.08, 0.024), materials.brass, documentGroup, [-0.48, 0.68, 0.054], [0, 0, -Math.PI / 4]);
  return documentGroup;
}

const forms = new THREE.Group();
platform.add(forms);
const formOrbit = new THREE.Group();
forms.add(formOrbit);
makeMesh(new RoundedBoxGeometry(0.78, 2.05, 0.78, 5, 0.045), materials.ink, formOrbit, [-0.26, 1.22, -0.1]);
makeMesh(new THREE.BoxGeometry(0.84, 0.13, 0.84), materials.brass, formOrbit, [-0.26, 0.46, -0.1]);
for (let floorIndex = 0; floorIndex < 6; floorIndex += 1) {
  for (let pane = 0; pane < 2; pane += 1) {
    const windowMaterial = (floorIndex + pane) % 3 === 0 ? materials.blue : materials.glass;
    makeMesh(new RoundedBoxGeometry(0.32, 0.22, 0.025, 3, 0.012), windowMaterial, formOrbit, [-0.46 + pane * 0.4, 0.68 + floorIndex * 0.29, 0.307]);
  }
  makeMesh(new THREE.BoxGeometry(0.79, 0.018, 0.022), materials.brass, formOrbit, [-0.26, 0.53 + floorIndex * 0.29, 0.31]);
}
makeMesh(new THREE.BoxGeometry(1.08, 0.12, 1.08), materials.paper, formOrbit, [-0.26, 2.32, -0.1]);
makeMesh(new THREE.CylinderGeometry(0.13, 0.16, 0.08, 32), materials.brass, formOrbit, [-0.26, 2.42, -0.1]);
makeMesh(new THREE.SphereGeometry(0.12, 32, 20), materials.red, formOrbit, [-0.26, 2.55, -0.1]);
makeMesh(new THREE.TorusGeometry(0.72, 0.012, 8, 96), materials.brass, formOrbit, [-0.26, 0.9, -0.1], [Math.PI / 2, 0, 0]);
makeMesh(new RoundedBoxGeometry(0.34, 0.84, 0.46, 4, 0.025), materials.paper, formOrbit, [0.98, 0.56, 0.15], [0, -0.2, 0]);
makeMesh(new THREE.BoxGeometry(0.42, 0.08, 0.52), materials.brass, formOrbit, [0.98, 1.02, 0.15], [0, -0.2, 0]);
for (let column = 0; column < 3; column += 1) {
  makeMesh(new THREE.CylinderGeometry(0.038, 0.05, 0.75, 12), materials.red, formOrbit, [0.72 + column * 0.24, 0.36, 0.67]);
}
makeMesh(new THREE.TorusGeometry(1.2, 0.012, 8, 96), materials.blue, formOrbit, [0, 0.22, 0], [Math.PI / 2, 0.08, 0]);
makeMesh(new THREE.SphereGeometry(0.065, 24, 16), materials.red, formOrbit, [1.12, 0.27, 0]);

const contracts = new THREE.Group();
platform.add(contracts);
makeDocument(contracts, 'ДОГОВОР', 'РАБОТА И УСЛОВИЯ', [-0.24, 1.12, 0], [0.08, 0.04, -0.13], '#d6ef54');
const secondDocument = makeDocument(contracts, 'ПРИЛОЖЕНИЕ', 'РЕЗУЛЬТАТ И СРОКИ', [0.84, 0.75, -0.06], [0.12, 0.04, 0.12], '#9cacdc');
secondDocument.scale.setScalar(0.78);
makeMesh(new THREE.CylinderGeometry(0.18, 0.2, 0.09, 32), materials.red, contracts, [-0.65, 0.28, 0.55], [0, 0, 0]);
makeMesh(new THREE.TorusGeometry(0.15, 0.018, 8, 32), materials.brass, contracts, [-0.65, 0.33, 0.55]);
makeMesh(new THREE.CylinderGeometry(0.023, 0.036, 1.45, 16), materials.ink, contracts, [0.68, 0.22, 0.78], [0, 0, -0.64]);
makeMesh(new THREE.ConeGeometry(0.026, 0.15, 12), materials.brass, contracts, [0.26, -0.23, 0.78], [0, 0, -0.64]);
makeMesh(new THREE.CylinderGeometry(0.051, 0.026, 0.18, 12), materials.red, contracts, [0.93, 0.46, 0.78], [0, 0, -0.64]);
for (let layer = 0; layer < 4; layer += 1) {
  makeMesh(new THREE.BoxGeometry(0.92, 0.045, 0.66), layer % 2 ? materials.white : materials.paper, contracts, [-0.15, 0.23 + layer * 0.047, -0.73]);
}

const rules = new THREE.Group();
platform.add(rules);
makeMesh(new THREE.BoxGeometry(0.86, 0.075, 1.26), materials.dark, rules, [-0.26, 0.27, -0.13]);
makeMesh(new THREE.BoxGeometry(0.82, 0.065, 1.22), materials.paper, rules, [-0.26, 0.34, -0.13]);
for (let row = 0; row < 3; row += 1) {
  makeMesh(new THREE.BoxGeometry(0.07, 0.018, 0.07), row === 1 ? materials.red : materials.green, rules, [-0.55, 0.39, -0.54 + row * 0.4]);
  makeMesh(new THREE.BoxGeometry(0.4, 0.018, 0.025), materials.dark, rules, [-0.2, 0.39, -0.54 + row * 0.4]);
  makeMesh(new THREE.BoxGeometry(0.23, 0.018, 0.025), materials.dark, rules, [0.26, 0.39, -0.54 + row * 0.4]);
}
const shieldShape = new THREE.Shape();
shieldShape.moveTo(-0.49, 0.64);
shieldShape.lineTo(0.49, 0.64);
shieldShape.lineTo(0.45, -0.06);
shieldShape.quadraticCurveTo(0.35, -0.44, 0, -0.73);
shieldShape.quadraticCurveTo(-0.35, -0.44, -0.45, -0.06);
shieldShape.closePath();
const shieldGeometry = new THREE.ExtrudeGeometry(shieldShape, { depth: 0.12, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.045, bevelThickness: 0.045 });
makeMesh(shieldGeometry, materials.green, rules, [0.72, 1.27, 0.2], [0, -0.12, 0]);
const checkCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.89, 1.25, 0.39),
  new THREE.Vector3(1.02, 1.08, 0.39),
  new THREE.Vector3(1.32, 1.47, 0.39),
]);
makeMesh(new THREE.TubeGeometry(checkCurve, 24, 0.045, 10, false), materials.paper, rules);
for (let bar = 0; bar < 5; bar += 1) {
  const height = 0.35 + (bar % 3) * 0.19;
  makeMesh(new THREE.BoxGeometry(0.14, height, 0.17), bar === 3 ? materials.red : materials.blue, rules, [-1.12 + bar * 0.28, 0.21 + height / 2, 0.8]);
}
makeMesh(new THREE.TorusGeometry(1.04, 0.012, 8, 96), materials.brass, rules, [0.1, 0.24, 0], [Math.PI / 2, 0, 0]);

const sceneGroups = [forms, contracts, rules];
sceneGroups.forEach((group, index) => {
  group.scale.setScalar(index === 0 ? 1 : 0.001);
  group.visible = true;
});

const stepContent = [
  { label: 'ПРОЛОГ · ИДЕЯ → СИСТЕМА', caption: 'Соберите правовую основу', title: 'Правовая архитектура' },
  { label: '01 / ФОРМА БИЗНЕСА', caption: 'Форма задаёт контур', title: 'Юридическая форма' },
  { label: '02 / ДОГОВОРНАЯ РАБОТА', caption: 'Условия становятся ясными', title: 'Договорная работа' },
  { label: '03 / СРЕДА И ПРАВИЛА', caption: 'Система держит нагрузку', title: 'Требования закона' },
  { label: 'ЭПИЛОГ · КАРТА ЗАПУСКА', caption: 'Основа собрана', title: 'План запуска' },
];
const slides = [...document.querySelectorAll('.chapter, .launch')];
let activeStep = -1;
let scrollProgress = 0;
let frame = 0;
let userRotationX = 0;
let userRotationY = 0;
let dragPointer = null;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const cameraPositions = [
  new THREE.Vector3(5.2, 4.8, 8.9),
  new THREE.Vector3(6.6, 4.4, 8.4),
  new THREE.Vector3(3.9, 5.4, 8.6),
  new THREE.Vector3(6.5, 5.1, 8.8),
  new THREE.Vector3(4.5, 4.3, 9.2),
];
const mobileCameraPositions = [
  new THREE.Vector3(2.7, 4.4, 9.5),
  new THREE.Vector3(3.4, 4.1, 9.5),
  new THREE.Vector3(1.7, 4.8, 9.7),
  new THREE.Vector3(3.2, 4.6, 9.8),
  new THREE.Vector3(2.4, 4.1, 10),
];
const cameraTargets = [
  new THREE.Vector3(-1.5, 0.38, 0),
  new THREE.Vector3(-1.45, 0.4, 0),
  new THREE.Vector3(-1.65, 0.42, 0),
  new THREE.Vector3(-1.42, 0.42, 0),
  new THREE.Vector3(-1.55, 0.4, 0),
];
const mobileCameraTargets = cameraTargets.map((target) => new THREE.Vector3(-0.3, target.y, target.z));
const desiredCameraPosition = new THREE.Vector3();
const desiredCameraTarget = new THREE.Vector3();

function smoothStep(edge0, edge1, value) {
  const amount = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return amount * amount * (3 - 2 * amount);
}

function samplePath(points, progress, target) {
  const segment = Math.min(Math.floor(progress), points.length - 2);
  const amount = smoothStep(0, 1, progress - segment);
  return target.copy(points[segment]).lerp(points[segment + 1], amount);
}

function resizeScene() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.fov = width < 680 ? 42 : 33;
  camera.updateProjectionMatrix();
  world.position.set(width < 680 ? 0 : 1.25, width < 680 ? -2.3 : 0.05, 0);
  world.scale.set(width < 680 ? 0.82 : 0.82, width < 680 ? 1.5 : 0.82, width < 680 ? 0.82 : 0.82);
}

function setActiveStep(step) {
  if (step === activeStep) return;
  activeStep = step;
  const content = stepContent[step];
  document.querySelector('#scene-label').textContent = content.label;
  document.querySelector('#scene-caption').textContent = content.caption;
  document.querySelector('#scene-count').textContent = String(step + 1).padStart(2, '0');
  document.querySelector('#scene-coordinates').textContent = `54°N · ${String(step + 1).padStart(2, '0')}`;
  document.querySelector('#scene-index-number').textContent = String(step + 1).padStart(2, '0');
  document.querySelector('#scene-index-title').textContent = content.title;
  slides.forEach((slide, index) => slide.classList.toggle('is-active', index === step));
  document.querySelectorAll('[data-nav-step]').forEach((link) => {
    link.classList.toggle('is-active', Number(link.dataset.navStep) === step);
  });
  document.querySelectorAll('[data-go-to]').forEach((button) => {
    if (Number(button.dataset.goTo) === step) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
}

function updatePresentation() {
  const marker = window.scrollY + window.innerHeight * 0.5;
  let step = slides.findIndex((slide) => marker >= slide.offsetTop && marker < slide.offsetTop + slide.offsetHeight);
  if (step < 0) step = marker < slides[0].offsetTop ? 0 : slides.length - 1;
  const slide = slides[step];
  const center = slide.offsetTop + slide.offsetHeight * 0.5;
  scrollProgress = THREE.MathUtils.clamp(step + (marker - center) / slide.offsetHeight, 0, slides.length - 1);
  document.querySelector('#progress-fill').style.width = `${scrollProgress / (slides.length - 1) * 100}%`;
  setActiveStep(step);
}

function goToSlide(step) {
  const target = slides[THREE.MathUtils.clamp(step, 0, slides.length - 1)];
  target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
}

window.addEventListener('scroll', updatePresentation, { passive: true });
window.addEventListener('resize', () => {
  resizeScene();
  updatePresentation();
});
slides.forEach((slide) => slide.dataset.step && (slide.id = slide.id || `slide-${slide.dataset.step}`));
document.querySelector('#previous-slide').addEventListener('click', () => goToSlide(activeStep - 1));
document.querySelector('#next-slide').addEventListener('click', () => goToSlide(activeStep + 1));
document.querySelectorAll('[data-go-to]').forEach((button) => {
  button.addEventListener('click', () => goToSlide(Number(button.dataset.goTo)));
});
window.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('button, a, [role="tab"]')) return;
  if (['ArrowDown', 'PageDown', ' '].includes(event.key)) {
    event.preventDefault();
    goToSlide(activeStep + 1);
  } else if (['ArrowUp', 'PageUp'].includes(event.key)) {
    event.preventDefault();
    goToSlide(activeStep - 1);
  }
});
resizeScene();
updatePresentation();

function animate() {
  frame = requestAnimationFrame(animate);
  const elapsed = performance.now() * 0.001;
  const progress = THREE.MathUtils.clamp(scrollProgress, 0, slides.length - 1);
  const mobileViewport = window.innerWidth < 680;
  samplePath(mobileViewport ? mobileCameraPositions : cameraPositions, progress, desiredCameraPosition);
  samplePath(mobileViewport ? mobileCameraTargets : cameraTargets, progress, desiredCameraTarget);
  camera.position.lerp(desiredCameraPosition, reducedMotion ? 1 : 0.085);
  camera.lookAt(desiredCameraTarget);

  const formWeight = 1 - smoothStep(1.2, 1.8, progress);
  const contractWeight = smoothStep(1.2, 1.8, progress) * (1 - smoothStep(2.2, 2.8, progress));
  const ruleWeight = smoothStep(2.2, 2.8, progress);
  const weights = [formWeight, contractWeight, ruleWeight];
  sceneGroups.forEach((group, index) => {
    const target = Math.max(0.001, weights[index]);
    const amount = reducedMotion ? 1 : 0.12;
    const nextScale = THREE.MathUtils.lerp(group.scale.x, target, amount);
    group.scale.setScalar(nextScale);
    group.position.y = (1 - nextScale) * 0.45 + (reducedMotion ? 0 : Math.sin(elapsed * 1.15 + index) * 0.055 * nextScale);
    group.rotation.y = (index - 1) * 0.14 + progress * 0.24;
    group.rotation.x = Math.sin(progress * 0.7 + index) * 0.035;
  });
  world.rotation.y = progress * 0.27 + userRotationY + (reducedMotion ? 0 : Math.sin(elapsed * 0.22) * 0.04);
  world.rotation.x = userRotationX + Math.sin(progress * 0.6) * 0.035;
  platform.rotation.y = progress * 0.9 + (reducedMotion ? 0 : Math.sin(elapsed * 0.42) * 0.055);
  platform.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.2) * 0.045;
  renderer.render(scene, camera);
}
canvas.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  dragPointer = { x: event.clientX, y: event.clientY };
  canvas.setPointerCapture(event.pointerId);
  canvas.classList.add('is-dragging');
});
canvas.addEventListener('pointermove', (event) => {
  if (!dragPointer) return;
  userRotationY += (event.clientX - dragPointer.x) * 0.008;
  userRotationX = THREE.MathUtils.clamp(userRotationX + (event.clientY - dragPointer.y) * 0.004, -0.35, 0.35);
  dragPointer = { x: event.clientX, y: event.clientY };
});
function stopDragging() {
  dragPointer = null;
  canvas.classList.remove('is-dragging');
}
canvas.addEventListener('pointerup', stopDragging);
canvas.addEventListener('pointercancel', stopDragging);
document.querySelector('#scene-reset').addEventListener('click', () => {
  userRotationX = 0;
  userRotationY = 0;
});
window.addEventListener('pagehide', () => cancelAnimationFrame(frame), { once: true });
animate();
window.setTimeout(() => loading.classList.add('is-hidden'), 400);

const entities = {
  ip: {
    index: 'А',
    title: 'Индивидуальный предприниматель',
    copy: 'Подходит, когда вы ведёте дело самостоятельно и хотите простую структуру. Предприниматель отвечает по обязательствам своим имуществом; налоги и отчётность зависят от выбранного режима.',
    note: 'Проверьте режим налогообложения, страховые взносы и доступность нужного вида деятельности.',
  },
  ooo: {
    index: 'Б',
    title: 'Общество с ограниченной ответственностью',
    copy: 'Удобно для партнёрства и отдельных правил управления. Доли, решения участников и выход из бизнеса требуют ясных договорённостей; ответственность и исключения определяются законом.',
    note: 'Согласуйте устав, распределение долей, порядок принятия решений и права на результаты работы.',
  },
  npd: {
    index: 'В',
    title: 'Налог на профессиональный доход',
    copy: 'Специальный налоговый режим для подходящей самостоятельной деятельности. Он доступен не для любой бизнес-модели: действуют ограничения по видам деятельности, доходу и привлечению работников.',
    note: 'НПД — налоговый режим, а не отдельная форма компании. Проверьте актуальные ограничения на сайте ФНС.',
  },
};

document.querySelectorAll('.entity-switch__button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.entity-switch__button').forEach((tab) => {
      const selected = tab === button;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    const entity = entities[button.dataset.entity];
    document.querySelector('#entity-index').textContent = entity.index;
    document.querySelector('#entity-title').textContent = entity.title;
    document.querySelector('#entity-copy').textContent = entity.copy;
    document.querySelector('#entity-note').textContent = entity.note;
  });
});

document.querySelector('#download-checklist').addEventListener('click', () => {
  const checklist = [
    'ПРАВО / ДЕЛО — КАРТА ЮРИДИЧЕСКОГО ЗАПУСКА',
    '',
    '01. ОПИШИТЕ МОДЕЛЬ',
    '[ ] Кто клиент и за что он платит?',
    '[ ] Есть ли партнёры, сотрудники, подрядчики или инвесторы?',
    '[ ] Какие главные риски и активы нужно защитить?',
    '',
    '02. ВЫБЕРИТЕ ФОРМУ',
    '[ ] Сравните ИП, ООО и НПД для своей модели и состава команды.',
    '[ ] Проверьте налоги, ответственность, отчётность и ограничения.',
    '[ ] Уточните актуальные условия на сайте ФНС.',
    '',
    '03. ЗАКРЕПИТЕ ДОГОВОРЁННОСТИ',
    '[ ] Предмет, результат и критерии приёмки.',
    '[ ] Сроки, оплата, расходы и последствия просрочки.',
    '[ ] Права на результаты, конфиденциальность и персональные данные.',
    '[ ] Полномочия подписанта, реквизиты и приложения.',
    '',
    '04. СВЕРЬТЕ ТРЕБОВАНИЯ',
    '[ ] Налоги, учёт, касса и правила продаж.',
    '[ ] Персональные данные и их защита.',
    '[ ] Оформление команды и охрана труда.',
    '[ ] Лицензии, разрешения и отраслевые правила.',
    '',
    'Образовательный материал. Не является юридической консультацией. Проверяйте актуальность требований.',
  ].join('\n');
  const blob = new Blob([checklist], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pravo-delo-checklist.txt';
  link.click();
  URL.revokeObjectURL(url);
});
