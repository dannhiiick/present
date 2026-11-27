import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import './tax.css';

const slides = [
  {
    kind: 'intro', section: 'ТЕМА 08 · НАЛОГООБЛОЖЕНИЕ', title: 'Налоги —<br><em>часть модели.</em>',
    lead: 'Налоговая система стартапа начинается не с декларации, а с понимания того, как устроены доходы, расходы и команда.',
    result: '03', resultLabel: 'решения до устойчивого роста',
    detail: 'Режим · планирование · обязательства. Разберём основу — без сложных формул и налоговых сюрпризов.',
    caption: 'Деньги под контролем — рост без сюрпризов',
  },
  {
    kind: 'regimes', section: '8.1 · НАЛОГОВЫЕ РЕЖИМЫ', title: 'Сначала —<br><em>подходящий режим.</em>',
    lead: 'Выбирайте не «самый дешёвый налог», а систему, которая подходит вашей форме бизнеса, расходам, клиентам и планам роста.',
    result: '4 направления', resultLabel: 'для первичного сравнения',
    stats: [['УСН', 'доходы / разница'], ['ПСН', 'ИП · виды деятельности'], ['ОСНО', 'общий порядок']],
    detail: 'НПД может подойти отдельному основателю на старте, но это не универсальный режим для команды или растущей компании. Сверьте право на применение и сочетание режимов.',
    note: 'Ставки, лимиты, НДС, виды деятельности и правила зависят от страны, региона и даты. Здесь — учебная карта для РФ, не налоговая рекомендация.',
    caption: 'Режим под бизнес-модель, а не наоборот',
  },
  {
    kind: 'planning', section: '8.2 · НАЛОГОВОЕ ПЛАНИРОВАНИЕ', title: 'Планируйте<br><em>деньги заранее.</em>',
    lead: 'Налоговый платёж — не неожиданность, если он заранее встроен в бюджет и календарь денежных потоков.',
    result: 'Выручка ≠ прибыль', resultLabel: 'а прибыль ≠ деньги на счёте',
    formula: 'Поступления → резерв → расходы → налоги по календарю',
    stats: [['Прогноз', 'на 3–6 месяцев'], ['Резерв', 'отдельно от оборотки'], ['Пересмотр', 'при изменении модели']],
    detail: 'Сопоставляйте варианты режима на сценариях выручки и подтверждённых расходов. Закладывайте сроки оплат, фонд оплаты труда и возможный рост нагрузки.',
    caption: 'Налоговый резерв защищает runway',
  },
  {
    kind: 'records', section: '8.3 · УЧЁТ ОБЯЗАТЕЛЬСТВ', title: 'Учёт — это<br><em>рабочий ритм.</em>',
    lead: 'Чтобы платить вовремя и по расчёту, настройте цепочку: документ → операция → учёт в объёме, обязательном для вашей формы бизнеса → отчётность → платёж.',
    result: '5 опор', resultLabel: 'надёжного налогового процесса',
    stats: [['Документы', 'сразу и по факту'], ['Календарь', 'с ответственными'], ['Сверка', 'регулярно']],
    detail: 'Разделяйте деньги компании и личные средства. Храните первичку, сверяйте данные банка и учёта, фиксируйте начисления по сотрудникам и сохраняйте подтверждения платежей.',
    caption: 'Документируйте каждую операцию',
  },
  {
    kind: 'checklist', section: 'ИТОГ · ПЛАН ДЕЙСТВИЙ', title: 'Порядок<br><em>с первого дня.</em>',
    lead: 'Настройте налоговую опору до того, как оборот и команда вырастут.',
    result: '1 раз в месяц', resultLabel: 'короткая налоговая сверка',
    checks: [
      'Сверить режим и критерии его применения',
      'Обновить прогноз доходов, расходов и налогов',
      'Проверить календарь сдачи отчётности и платежей',
      'Собрать первичные документы и сверить банк',
      'Зафиксировать ответственного и следующий пересмотр',
    ],
    detail: 'Перед запуском и при изменениях модели перепроверьте правила в ФНС и региональных источниках. Для решения по вашей ситуации обратитесь к бухгалтеру или налоговому специалисту.',
    note: 'Учебный материал. Не является налоговой консультацией; актуальные требования проверяйте на дату применения.',
    caption: 'Сверка сегодня — меньше спешки завтра',
  },
];

const slidesRoot = document.querySelector('#slides');
const rail = document.querySelector('#slide-rail');
slidesRoot.innerHTML = slides.map((slide, index) => `
  <section class="slide slide--${slide.kind}" id="slide-${index}" data-step="${index}" aria-labelledby="slide-title-${index}" style="--slide-accent: ${index % 2 ? '#65704f' : '#b35d3f'}">
    <div class="slide-content">
      <div class="slide-meta"><span>${slide.section}</span><span>${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}</span></div>
      <h1 id="slide-title-${index}">${slide.title}</h1>
      <p class="slide-lead">${slide.lead}</p>
      <div class="slide-result"><strong>${slide.result}</strong><span>${slide.resultLabel}</span></div>
      ${slide.formula ? `<div class="slide-formula"><span>ПРИНЦИП</span><code>${slide.formula}</code></div>` : ''}
      ${slide.stats ? `<div class="slide-stats">${slide.stats.map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`).join('')}</div>` : ''}
      ${slide.checks ? `<ul class="checklist">${slide.checks.map((check) => `<li>${check}</li>`).join('')}</ul>` : ''}
      <p class="slide-detail">${slide.detail}</p>
      ${slide.note ? `<p class="tax-note">${slide.note}</p>` : ''}
      ${index === 0 ? '<a class="start-link" href="#slide-1"><span aria-hidden="true">↓</span> Начать разбор</a>' : ''}
    </div>
  </section>`).join('');
rail.innerHTML = slides.map((slide, index) => `<button type="button" data-go-to="${index}" aria-label="Раздел ${index + 1}: ${slide.section}" title="${slide.section}"${index === 0 ? ' aria-current="step"' : ''}></button>`).join('');

const canvas = document.querySelector('#scene-canvas');
const loading = document.querySelector('#scene-loading');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
camera.position.set(5.4, 4.5, 8.8);
camera.lookAt(1.35, 0.5, 0);

let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
} catch (error) {
  console.error('Не удалось запустить 3D-сцену. Презентация продолжит работу без неё.', error);
  canvas.hidden = true;
  document.querySelector('#scene-caption').textContent = '3D недоступно — листайте разделы кнопками или прокруткой';
}
if (renderer) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();
}

scene.add(new THREE.HemisphereLight('#fffaf0', '#55564d', 2.1));
const keyLight = new THREE.DirectionalLight('#fff0d6', 4.4);
keyLight.position.set(-4.5, 8, 6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1536, 1536);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight('#b7c3d0', 2.6);
rimLight.position.set(5, 4, -5);
scene.add(rimLight);
const warmFill = new THREE.PointLight('#d99a61', 1.2, 14);
warmFill.position.set(1, 3.2, 4);
scene.add(warmFill);

const mat = {
  graphite: new THREE.MeshStandardMaterial({ color: '#30342f', roughness: 0.34, metalness: 0.7 }),
  dark: new THREE.MeshStandardMaterial({ color: '#454a43', roughness: 0.45, metalness: 0.55 }),
  paper: new THREE.MeshStandardMaterial({ color: '#f2ecdc', roughness: 0.82 }),
  ivory: new THREE.MeshStandardMaterial({ color: '#fffaf0', roughness: 0.5 }),
  brass: new THREE.MeshPhysicalMaterial({ color: '#c49a5b', roughness: 0.25, metalness: 0.88, clearcoat: 0.35 }),
  copper: new THREE.MeshPhysicalMaterial({ color: '#a65e3b', roughness: 0.29, metalness: 0.82, clearcoat: 0.25 }),
  olive: new THREE.MeshStandardMaterial({ color: '#77805d', roughness: 0.36, metalness: 0.36 }),
  blue: new THREE.MeshPhysicalMaterial({ color: '#6f8790', roughness: 0.24, metalness: 0.48, clearcoat: 0.55 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#aabbb5', roughness: 0.12, metalness: 0.24, transparent: true, opacity: 0.83, clearcoat: 1 }),
  display: new THREE.MeshPhysicalMaterial({ color: '#26332d', roughness: 0.16, metalness: 0.24, clearcoat: 0.8 }),
};

const world = new THREE.Group();
scene.add(world);
const stage = new THREE.Group();
world.add(stage);

function addMesh(parent, geometry, material, position = [0, 0, 0], rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

addMesh(stage, new THREE.CylinderGeometry(2.12, 2.2, 0.18, 96), mat.graphite, [0, -0.08, 0]);
addMesh(stage, new THREE.CylinderGeometry(2.04, 2.08, 0.1, 96), mat.paper, [0, 0.04, 0]);
addMesh(stage, new THREE.TorusGeometry(2.07, 0.018, 10, 96), mat.brass, [0, 0.1, 0], [Math.PI / 2, 0, 0]);
addMesh(stage, new THREE.TorusGeometry(1.83, 0.008, 8, 96), mat.dark, [0, 0.101, 0], [Math.PI / 2, 0, 0]);
for (let bolt = 0; bolt < 20; bolt += 1) {
  const angle = bolt / 20 * Math.PI * 2;
  addMesh(stage, new THREE.SphereGeometry(0.022, 16, 10), mat.brass, [Math.cos(angle) * 1.98, 0.145, Math.sin(angle) * 1.98]);
}

function makeDocumentTexture(heading, subheading, accent = '#a65e3b') {
  const page = document.createElement('canvas');
  page.width = 512;
  page.height = 640;
  const ctx = page.getContext('2d');
  ctx.fillStyle = '#f6f1e5';
  ctx.fillRect(0, 0, page.width, page.height);
  ctx.fillStyle = accent;
  ctx.fillRect(42, 42, 52, 7);
  ctx.fillStyle = '#333a32';
  ctx.font = '700 31px Arial, sans-serif';
  ctx.fillText(heading, 42, 116);
  ctx.fillStyle = '#6e7167';
  ctx.font = '500 18px monospace';
  ctx.fillText(subheading, 42, 152);
  ctx.strokeStyle = '#d7d0c0';
  ctx.lineWidth = 2;
  for (let row = 0; row < 7; row += 1) {
    const y = 218 + row * 49;
    ctx.beginPath();
    ctx.moveTo(42, y);
    ctx.lineTo(row % 3 === 1 ? 390 : 452, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#b35d3f';
  ctx.beginPath();
  ctx.arc(390, 526, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ead7bd';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(390, 526, 24, 0, Math.PI * 2);
  ctx.stroke();
  const texture = new THREE.CanvasTexture(page);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 1;
  return texture;
}

function makePaper(parent, heading, subtitle, position, rotation = [0, 0, 0], scale = 1) {
  const group = new THREE.Group();
  group.position.set(...position);
  group.rotation.set(...rotation);
  group.scale.setScalar(scale);
  parent.add(group);
  addMesh(group, new RoundedBoxGeometry(1.16, 1.5, 0.055, 4, 0.018), mat.paper);
  const texture = makeDocumentTexture(heading, subtitle);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.39), new THREE.MeshStandardMaterial({ map: texture, roughness: 0.74, side: THREE.DoubleSide }));
  face.position.z = 0.03;
  group.add(face);
  addMesh(group, new THREE.BoxGeometry(0.07, 0.07, 0.024), mat.brass, [-0.44, 0.62, 0.054], [0, 0, -Math.PI / 4]);
  return group;
}

function makeCoinTexture(mark = '₽') {
  const face = document.createElement('canvas');
  face.width = 256;
  face.height = 256;
  const ctx = face.getContext('2d');
  ctx.fillStyle = '#c49a5b';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#f1d8a5';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(128, 128, 101, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(128, 128, 85, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#fff1cb';
  ctx.font = '600 108px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(mark, 128, 132);
  const texture = new THREE.CanvasTexture(face);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const coinFace = new THREE.MeshStandardMaterial({ map: makeCoinTexture(), roughness: 0.25, metalness: 0.85 });
function makeCoinStack(parent, x, z, count, scale = 1, material = mat.brass) {
  for (let index = 0; index < count; index += 1) {
    const coin = addMesh(parent, new THREE.CylinderGeometry(0.24 * scale, 0.24 * scale, 0.075 * scale, 48), [material, coinFace, coinFace], [x, 0.16 + index * 0.078 * scale, z]);
    coin.rotation.y = (index % 2) * 0.06;
    addMesh(parent, new THREE.TorusGeometry(0.205 * scale, 0.008 * scale, 8, 48), mat.ivory, [x, 0.16 + index * 0.078 * scale + 0.039 * scale, z], [Math.PI / 2, 0, 0]);
  }
}

function makeModel() {
  const group = new THREE.Group();
  stage.add(group);
  return group;
}
const models = [];
const registerModel = () => { const model = makeModel(); models.push(model); return model; };

const intro = registerModel();
makeCoinStack(intro, -0.9, 0.2, 6, 1.05);
makeCoinStack(intro, -0.2, 0.38, 4, 0.78, mat.copper);
for (let index = 0; index < 5; index += 1) {
  const height = 0.35 + index * 0.25;
  addMesh(intro, new RoundedBoxGeometry(0.3, height, 0.38, 4, 0.035), [mat.blue, mat.olive, mat.brass, mat.copper, mat.blue][index], [0.45 + index * 0.31, 0.15 + height / 2, -0.35]);
}
addMesh(intro, new THREE.TorusGeometry(1.1, 0.018, 8, 96, Math.PI * 1.55), mat.copper, [0.1, 1.5, -0.25], [0.65, 0.1, -0.4]);
addMesh(intro, new THREE.ConeGeometry(0.09, 0.22, 24), mat.copper, [1.1, 1.15, 0.35], [0, 0, -0.65]);

const regimes = registerModel();
makePaper(regimes, 'РЕЖИМЫ', 'СРАВНИТЕ УСЛОВИЯ', [-0.8, 0.92, -0.34], [0, -0.18, 0]);
const regimeColors = [mat.olive, mat.brass, mat.blue, mat.copper];
const regimeHeights = [0.72, 1.16, 0.92, 0.58];
regimeHeights.forEach((height, index) => {
  const x = -0.5 + index * 0.46;
  addMesh(regimes, new RoundedBoxGeometry(0.34, height, 0.4, 5, 0.045), regimeColors[index], [x + 0.45, 0.15 + height / 2, 0.56]);
  addMesh(regimes, new THREE.BoxGeometry(0.37, 0.045, 0.43), mat.brass, [x + 0.45, 0.17 + height, 0.56]);
});
makeCoinStack(regimes, 1.25, 0.75, 4, 0.72);
addMesh(regimes, new THREE.TorusGeometry(1.18, 0.018, 8, 96), mat.blue, [0.28, 0.21, 0.18], [Math.PI / 2, 0, 0]);

const planning = registerModel();
makePaper(planning, 'НАЛОГОВЫЙ', 'ПЛАН И РЕЗЕРВ', [-0.72, 0.9, -0.36], [0.02, -0.14, 0]);
addMesh(planning, new RoundedBoxGeometry(0.92, 0.22, 0.78, 5, 0.07), mat.graphite, [0.57, 0.3, 0.1]);
addMesh(planning, new RoundedBoxGeometry(0.78, 0.055, 0.58, 4, 0.025), mat.display, [0.57, 0.45, 0.1]);
addMesh(planning, new THREE.PlaneGeometry(0.58, 0.26), new THREE.MeshStandardMaterial({ color: '#c6d2b0', emissive: '#6f876d', emissiveIntensity: 0.32 }), [0.57, 0.45, 0.397]);
for (let row = 0; row < 3; row += 1) {
  for (let column = 0; column < 4; column += 1) {
    const keyMat = (row === 0 && column === 3) ? mat.copper : mat.dark;
    addMesh(planning, new RoundedBoxGeometry(0.11, 0.055, 0.1, 3, 0.018), keyMat, [0.27 + column * 0.2, 0.17, 0.39 + row * 0.16]);
  }
}
makeCoinStack(planning, 1.27, -0.16, 5, 0.83, mat.olive);
addMesh(planning, new THREE.TorusGeometry(0.66, 0.025, 10, 72, Math.PI * 1.65), mat.copper, [0.45, 1.18, -0.05], [Math.PI / 2, 0, -0.5]);
addMesh(planning, new THREE.ConeGeometry(0.1, 0.23, 24), mat.copper, [1.0, 1.58, -0.05], [0, 0, -0.72]);

const records = registerModel();
makePaper(records, 'УЧЁТ', 'ПЕРВИЧНЫЕ ДОКУМЕНТЫ', [-0.56, 1.0, 0.08], [0.02, -0.06, 0]);
makePaper(records, 'ПЛАТЁЖИ', 'КАЛЕНДАРЬ И СВЕРКА', [0.25, 0.77, -0.2], [0.04, 0.16, 0], 0.83);
for (let layer = 0; layer < 5; layer += 1) {
  addMesh(records, new RoundedBoxGeometry(0.94, 0.055, 0.68, 3, 0.018), layer % 2 ? mat.ivory : mat.paper, [-0.1, 0.19 + layer * 0.06, -0.73]);
}
addMesh(records, new THREE.CylinderGeometry(0.055, 0.075, 1.55, 20), mat.blue, [1.0, 0.43, 0.73], [0, 0, -0.68]);
addMesh(records, new THREE.ConeGeometry(0.06, 0.22, 20), mat.brass, [0.5, 0.0, 0.73], [0, 0, -0.68]);
addMesh(records, new THREE.CylinderGeometry(0.075, 0.05, 0.22, 20), mat.copper, [1.18, 0.78, 0.73], [0, 0, -0.68]);
makeCoinStack(records, -1.12, 0.78, 3, 0.72, mat.brass);

const checklist = registerModel();
addMesh(checklist, new THREE.BoxGeometry(0.12, 1.75, 1.12), mat.graphite, [-0.84, 0.94, -0.18]);
makePaper(checklist, 'КОНТРОЛЬ', 'ЧЕК-ЛИСТ СТАРТА', [-0.72, 1.01, 0.46], [0, -0.1, 0], 0.9);
const shieldShape = new THREE.Shape();
shieldShape.moveTo(-0.45, 0.58);
shieldShape.lineTo(0.45, 0.58);
shieldShape.lineTo(0.4, -0.04);
shieldShape.quadraticCurveTo(0.34, -0.38, 0, -0.64);
shieldShape.quadraticCurveTo(-0.34, -0.38, -0.4, -0.04);
shieldShape.closePath();
const shield = new THREE.ExtrudeGeometry(shieldShape, { depth: 0.12, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.035, bevelThickness: 0.04 });
addMesh(checklist, shield, mat.olive, [0.82, 1.1, 0.32], [0, -0.12, 0]);
const checkPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.97, 1.14, 0.49),
  new THREE.Vector3(1.1, 0.99, 0.49),
  new THREE.Vector3(1.37, 1.37, 0.49),
]);
addMesh(checklist, new THREE.TubeGeometry(checkPath, 20, 0.045, 10, false), mat.ivory);
for (let index = 0; index < 4; index += 1) {
  addMesh(checklist, new RoundedBoxGeometry(0.24, 0.44 + index * 0.16, 0.28, 4, 0.025), index === 3 ? mat.olive : mat.brass, [0.55 + index * 0.36, 0.15 + (0.44 + index * 0.16) / 2, -0.55]);
}

models.forEach((model, index) => {
  model.scale.setScalar(index === 0 ? 1 : 0.001);
});

const sections = [...document.querySelectorAll('.slide')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const progressFill = document.querySelector('#progress-fill');
const activeCounter = document.querySelector('#slide-counter');
let activeStep = -1;
let scrollProgress = 0;
let animationFrame = 0;
let dragPointer = null;
let userRotationX = 0;
let userRotationY = 0;
const desiredPosition = new THREE.Vector3();
const desiredTarget = new THREE.Vector3();
const cameraPositions = sections.map((_, index) => new THREE.Vector3(4.8 + Math.sin(index * 0.8) * 1.15, 4.15 + (index % 3) * 0.38, 8.8));
const cameraTargets = sections.map((_, index) => new THREE.Vector3(1.2 + Math.sin(index * 0.56) * 0.22, 0.48, 0));
const mobileCameraPositions = sections.map(() => new THREE.Vector3(2.5, 4.7, 9.5));
const mobileCameraTargets = sections.map(() => new THREE.Vector3(0, 0.52, 0));

function smoothStep(start, end, value) {
  const amount = THREE.MathUtils.clamp((value - start) / (end - start), 0, 1);
  return amount * amount * (3 - 2 * amount);
}
function samplePath(points, progress, target) {
  const segment = Math.min(Math.floor(progress), points.length - 2);
  return target.copy(points[segment]).lerp(points[segment + 1], smoothStep(0, 1, progress - segment));
}
function resizeScene() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  if (!width || !height) return;
  if (renderer) renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.fov = width < 680 ? 43 : 33;
  camera.updateProjectionMatrix();
  world.position.set(width < 680 ? 0 : 2.15, width < 680 ? 0.68 : 0, 0);
  world.scale.setScalar(width < 680 ? 0.72 : 0.86);
}
function setActiveStep(step) {
  if (step === activeStep) return;
  activeStep = step;
  activeCounter.innerHTML = `${String(step + 1).padStart(2, '0')} <i>/</i> ${String(sections.length).padStart(2, '0')}`;
  document.querySelector('#scene-label').textContent = slides[step].section;
  document.querySelector('#scene-caption').textContent = slides[step].caption;
  document.querySelectorAll('[data-go-to]').forEach((button) => {
    if (Number(button.dataset.goTo) === step) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
}
function updatePresentation() {
  const marker = window.scrollY + window.innerHeight * 0.5;
  let step = sections.findIndex((section) => marker >= section.offsetTop && marker < section.offsetTop + section.offsetHeight);
  if (step < 0) step = marker < sections[0].offsetTop ? 0 : sections.length - 1;
  const section = sections[step];
  const localProgress = (marker - section.offsetTop) / Math.max(section.offsetHeight, 1);
  scrollProgress = THREE.MathUtils.clamp(step + localProgress - 0.5, 0, sections.length - 1);
  progressFill.style.width = `${scrollProgress / (sections.length - 1) * 100}%`;
  setActiveStep(step);
}
function goToSlide(step) {
  const target = sections[THREE.MathUtils.clamp(step, 0, sections.length - 1)];
  target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
}

window.addEventListener('scroll', updatePresentation, { passive: true });
window.addEventListener('resize', () => { resizeScene(); updatePresentation(); });
document.querySelector('#previous-slide').addEventListener('click', () => goToSlide(activeStep - 1));
document.querySelector('#next-slide').addEventListener('click', () => goToSlide(activeStep + 1));
document.querySelectorAll('[data-go-to]').forEach((button) => button.addEventListener('click', () => goToSlide(Number(button.dataset.goTo))));
window.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('button, a')) return;
  if (['ArrowDown', 'PageDown', ' '].includes(event.key)) { event.preventDefault(); goToSlide(activeStep + 1); }
  else if (['ArrowUp', 'PageUp'].includes(event.key)) { event.preventDefault(); goToSlide(activeStep - 1); }
});

function animate() {
  if (!renderer) return;
  animationFrame = requestAnimationFrame(animate);
  const elapsed = performance.now() * 0.001;
  const progress = THREE.MathUtils.clamp(scrollProgress, 0, sections.length - 1);
  const mobileViewport = window.innerWidth < 680;
  samplePath(mobileViewport ? mobileCameraPositions : cameraPositions, progress, desiredPosition);
  samplePath(mobileViewport ? mobileCameraTargets : cameraTargets, progress, desiredTarget);
  camera.position.lerp(desiredPosition, reducedMotion ? 1 : 0.075);
  camera.lookAt(desiredTarget);
  const activeModelIndex = Math.min(models.length - 1, Math.max(0, Math.round(progress)));
  models.forEach((model, index) => {
    if (index !== activeModelIndex) {
      model.scale.setScalar(0.001);
      model.position.y = -0.2;
      return;
    }
    const scale = THREE.MathUtils.lerp(model.scale.x, 1, reducedMotion ? 1 : 0.12);
    model.scale.setScalar(scale);
    model.position.y = (1 - scale) * 0.28 + (reducedMotion ? 0 : Math.sin(elapsed + index) * 0.028);
    model.rotation.y = (index % 2 ? -0.08 : 0.08) + progress * 0.1;
  });
  world.rotation.y = progress * 0.12 + userRotationY + (reducedMotion ? 0 : Math.sin(elapsed * 0.2) * 0.02);
  world.rotation.x = userRotationX + Math.sin(progress * 0.35) * 0.016;
  stage.rotation.y = progress * 0.2 + (reducedMotion ? 0 : Math.sin(elapsed * 0.4) * 0.02);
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
  userRotationY += (event.clientX - dragPointer.x) * 0.007;
  userRotationX = THREE.MathUtils.clamp(userRotationX + (event.clientY - dragPointer.y) * 0.004, -0.3, 0.3);
  dragPointer = { x: event.clientX, y: event.clientY };
});
function stopDragging() { dragPointer = null; canvas.classList.remove('is-dragging'); }
canvas.addEventListener('pointerup', stopDragging);
canvas.addEventListener('pointercancel', stopDragging);
document.querySelector('#scene-reset').addEventListener('click', () => { userRotationX = 0; userRotationY = 0; });

resizeScene();
updatePresentation();
if (renderer) animate();
window.addEventListener('pagehide', () => cancelAnimationFrame(animationFrame), { once: true });
window.setTimeout(() => loading.classList.add('is-hidden'), 400);
