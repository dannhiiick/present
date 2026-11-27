import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import './finance.css';

const slides = [
  {
    kind: 'intro', section: 'ФИНАНСОВАЯ МОДЕЛЬ', title: 'Деньги любят<br><em>точность.</em>',
    lead: 'Восемь практических задач: от первой продажи до решения инвестора. Все суммы — в тенге.',
    result: '8', resultLabel: 'финансовых показателей', detail: 'Листайте вниз или переходите между слайдами стрелками.', caption: 'От идеи к точным решениям',
  },
  {
    kind: 'revenue', section: 'ЗАДАЧА 01 · REVENUE', title: 'Сначала —<br><em>выручка.</em>',
    lead: 'Магазин продал 100 курток по 35 000 ₸, 150 брюк по 20 000 ₸ и 200 футболок по 8 000 ₸.',
    result: '8 100 000 ₸', resultLabel: 'общая выручка за месяц',
    formula: '3 500 000 + 3 000 000 + 1 600 000',
    detail: 'Больше всего принесли куртки: 3 500 000 ₸. Рост выручки: больше продаж, выше средний чек и повторные покупки.', caption: 'Выручка · 8,1 млн ₸',
    stats: [['Куртки', '3,5 млн'], ['Брюки', '3,0 млн'], ['Футболки', '1,6 млн']],
  },
  {
    kind: 'expenses', section: 'РАСХОДЫ · EXPENSES', title: 'Посчитайте<br><em>стоимость работы.</em>',
    lead: 'Месячные расходы кофейни: аренда 400 тыс., зарплата 800 тыс., продукты 600 тыс., реклама 150 тыс., коммунальные 100 тыс. и прочее 50 тыс. ₸.',
    result: '2 100 000 ₸', resultLabel: 'всего расходов за месяц',
    formula: '400 000 + 800 000 + 600 000 + 150 000 + 100 000 + 50 000',
    detail: 'Самая крупная статья — зарплата: 800 000 ₸. Сокращать можно закупки, рекламные каналы и прочие расходы, не ухудшая качество и сервис.', caption: 'Расходы · 2,1 млн ₸',
    stats: [['Зарплата', '800 тыс.'], ['Продукты', '600 тыс.'], ['Аренда', '400 тыс.']],
  },
  {
    kind: 'profit', section: 'ПРИБЫЛЬ · PROFIT', title: 'Что осталось<br><em>после расходов?</em>',
    lead: 'Выручка предприятия — 5 000 000 ₸, общие расходы — 3 700 000 ₸.',
    result: '1 300 000 ₸', resultLabel: 'прибыль за месяц', formula: '5 000 000 − 3 700 000 = 1 300 000',
    detail: 'Если расходы вырастут на 500 000 ₸, прибыль снизится до 800 000 ₸. Увеличить её помогут рост продаж и контроль затрат.', caption: 'Выручка − затраты = прибыль',
    stats: [['Выручка', '5,0 млн'], ['Расходы', '3,7 млн'], ['После роста затрат', '0,8 млн']],
  },
  {
    kind: 'ebitda', section: 'ЗАДАЧА 04 · EBITDA', title: 'Операционная<br><em>мощность.</em>',
    lead: 'Выручка — 20 млн ₸; операционные расходы без амортизации — 12 млн ₸. Амортизация — 1,5 млн, проценты — 0,5 млн, налоги — 1 млн ₸.',
    result: '8 000 000 ₸', resultLabel: 'EBITDA за год', formula: '20 000 000 − 12 000 000 = 8 000 000',
    detail: 'Амортизация не вычитается: это неденежное бухгалтерское начисление. EBITDA показывает результат операций до процентов, налогов и амортизации, но не равна свободному денежному потоку.', caption: 'EBITDA · 8 млн ₸',
    stats: [['Амортизация', 'не вычитается'], ['Проценты', 'до учёта'], ['Налоги', 'до учёта']],
  },
  {
    kind: 'cashflow', section: 'ЗАДАЧА 05 · CASH FLOW', title: 'Прибыль — не<br><em>все деньги.</em>',
    lead: 'Поступления: продажи 6 млн ₸ и кредит 1 млн ₸. Выплаты: зарплата 1,5 млн, аренда 0,5 млн, товар 2 млн, оборудование 1 млн и погашение кредита 0,5 млн ₸.',
    result: '+1 500 000 ₸', resultLabel: 'чистый денежный поток', formula: 'Приток 7 000 000 − отток 5 500 000',
    detail: 'Общий приток — 7 000 000 ₸. Общий отток — 5 500 000 ₸. Результат положительный: за месяц денег поступило больше, чем выплачено.', caption: 'Денежный поток · +1,5 млн ₸',
    stats: [['Приток', '7,0 млн'], ['Отток', '5,5 млн'], ['Баланс', '+1,5 млн']],
  },
  {
    kind: 'roi', section: 'ЗАДАЧА 06 · ROI', title: 'Доходность<br><em>на вложенный капитал.</em>',
    lead: 'Магазин получил 1 500 000 ₸ чистой прибыли при вложении 5 000 000 ₸.',
    result: '30%', resultLabel: 'ROI за год', formula: '(1 500 000 ÷ 5 000 000) × 100%',
    detail: 'Каждые вложенные 100 ₸ принесли 30 ₸ чистой прибыли за год. Если прибыль вырастет до 2 000 000 ₸, ROI составит 40%.', caption: 'ROI · 30% за год',
    stats: [['Инвестиции', '5,0 млн'], ['Прибыль', '1,5 млн'], ['При прибыли 2 млн', '40% ROI']],
  },
  {
    kind: 'irr', section: 'ЗАДАЧА 08 · IRR', title: 'Проверка<br><em>доходности.</em>',
    lead: 'Инвестиция — 5 000 000 ₸. Проект возвращает по 2 000 000 ₸ в конце каждого из трёх лет.',
    result: '≈ 9,7%', resultLabel: 'внутренняя норма доходности', formula: '−5 000 000; +2 000 000; +2 000 000; +2 000 000',
    detail: 'IRR — ставка, при которой NPV проекта равна нулю. Её сравнивают с требуемой доходностью: при 15% проект принимать не стоит, потому что IRR ниже. NPV при 15% ≈ −434 тыс. ₸.', caption: 'IRR ниже барьера 15%',
    stats: [['IRR проекта', '≈ 9,7%'], ['Порог инвестора', '15%'], ['NPV при 15%', '−434 тыс.']],
  },
  {
    kind: 'payback', section: 'ЗАДАЧА 09 · PAYBACK PERIOD', title: 'Когда вернутся<br><em>инвестиции?</em>',
    lead: 'Ресторан потребовал 12 000 000 ₸. Чистая прибыль по годам: 3 млн, 3 млн, 4 млн и 4 млн ₸.',
    result: '3,5 года', resultLabel: 'простой срок окупаемости', formula: '3 млн + 3 млн + 4 млн = 10 млн за 3 года',
    detail: 'За первые три года накопится 10 000 000 ₸. Оставшиеся 2 млн принесёт половина четвёртого года. По простому сроку окупаемости проект выглядит приемлемо; показатель не учитывает стоимость денег во времени.', caption: 'Окупаемость · 3,5 года',
    stats: [['После 3 лет', '10 млн'], ['Осталось вернуть', '2 млн'], ['4-й год', '4 млн / год']],
  },
];

const slidesRoot = document.querySelector('#slides');
const rail = document.querySelector('#slide-rail');
slidesRoot.innerHTML = slides.map((slide, index) => `
  <section class="slide slide--${slide.kind}" id="slide-${index}" data-step="${index}" aria-labelledby="slide-title-${index}" style="--slide-accent: ${index % 3 === 1 ? '#df6948' : index % 3 === 2 ? '#337b70' : '#446ee5'}">
    <div class="slide-content">
      <div class="slide-meta"><span>${slide.section}</span><span>${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}</span></div>
      <h1 id="slide-title-${index}">${slide.title}</h1>
      <p class="slide-lead">${slide.lead}</p>
      <div class="slide-result"><strong>${slide.result}</strong><span>${slide.resultLabel}</span></div>
      ${slide.formula ? `<div class="slide-formula"><span>РАСЧЁТ</span><code>${slide.formula}</code></div>` : ''}
      ${slide.stats ? `<div class="slide-stats">${slide.stats.map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`).join('')}</div>` : ''}
      <p class="slide-detail">${slide.detail}</p>
      ${index === 0 ? '<a class="start-link" href="#slide-1"><span aria-hidden="true">↓</span> Начать разбор</a>' : ''}
    </div>
  </section>`).join('');
rail.innerHTML = slides.map((slide, index) => `<button type="button" data-go-to="${index}" aria-label="Слайд ${index + 1}: ${slide.section}" title="${slide.section}"${index === 0 ? ' aria-current="step"' : ''}></button>`).join('');

const canvas = document.querySelector('#scene-canvas');
const loading = document.querySelector('#scene-loading');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
camera.position.set(5.1, 4.5, 8.7);
camera.lookAt(1.35, 0.45, 0);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment();
scene.environment = pmrem.fromScene(room, 0.04).texture;
room.dispose();
pmrem.dispose();

scene.add(new THREE.HemisphereLight('#f5fff9', '#697267', 2.2));
const keyLight = new THREE.DirectionalLight('#fff0d3', 4.2);
keyLight.position.set(-4, 8, 6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight('#9bb5ff', 2.4);
rimLight.position.set(5, 3, -5);
scene.add(rimLight);

const material = {
  graphite: new THREE.MeshStandardMaterial({ color: '#28332f', roughness: 0.35, metalness: 0.62 }),
  paper: new THREE.MeshStandardMaterial({ color: '#f5f2e8', roughness: 0.75 }),
  ivory: new THREE.MeshStandardMaterial({ color: '#fffdf6', roughness: 0.45 }),
  gold: new THREE.MeshStandardMaterial({ color: '#c99a45', roughness: 0.24, metalness: 0.86 }),
  blue: new THREE.MeshStandardMaterial({ color: '#416be0', roughness: 0.29, metalness: 0.28 }),
  red: new THREE.MeshStandardMaterial({ color: '#e26748', roughness: 0.38, metalness: 0.18 }),
  green: new THREE.MeshStandardMaterial({ color: '#378477', roughness: 0.34, metalness: 0.36 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#a9c5c6', roughness: 0.13, metalness: 0.25, transparent: true, opacity: 0.84, clearcoat: 0.9 }),
  darkGlass: new THREE.MeshPhysicalMaterial({ color: '#506d7c', roughness: 0.18, metalness: 0.35, clearcoat: 0.8 }),
};

const world = new THREE.Group();
scene.add(world);
const stage = new THREE.Group();
world.add(stage);
function addMesh(parent, geometry, mat, position = [0, 0, 0], rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
addMesh(stage, new THREE.CylinderGeometry(2.12, 2.2, 0.18, 96), material.graphite, [0, -0.08, 0]);
addMesh(stage, new THREE.CylinderGeometry(2.03, 2.08, 0.1, 96), material.paper, [0, 0.04, 0]);
addMesh(stage, new THREE.TorusGeometry(2.07, 0.018, 8, 96), material.gold, [0, 0.1, 0], [Math.PI / 2, 0, 0]);

function coinStack(parent, x, z, count, mat = material.gold, scale = 1) {
  for (let index = 0; index < count; index += 1) {
    addMesh(parent, new THREE.CylinderGeometry(0.19 * scale, 0.19 * scale, 0.075 * scale, 32), mat, [x, 0.15 + index * 0.078 * scale, z]);
  }
  addMesh(parent, new THREE.TorusGeometry(0.14 * scale, 0.012 * scale, 6, 32), material.ivory, [x, 0.19 + count * 0.078 * scale, z], [Math.PI / 2, 0, 0]);
}

function makeTagTexture(title, note, accent) {
  const tag = document.createElement('canvas');
  tag.width = 512;
  tag.height = 256;
  const context = tag.getContext('2d');
  context.fillStyle = '#f5f2e8';
  context.fillRect(0, 0, 512, 256);
  context.fillStyle = accent;
  context.fillRect(28, 28, 54, 7);
  context.fillStyle = '#26302c';
  context.font = '700 42px Manrope, sans-serif';
  context.fillText(title, 28, 111);
  context.fillStyle = '#777c72';
  context.font = '500 22px monospace';
  context.fillText(note, 28, 159);
  const texture = new THREE.CanvasTexture(tag);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeLabel(parent, text, note, accent, position, rotation = [0, 0, 0]) {
  const texture = makeTagTexture(text, note, accent);
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.39), new THREE.MeshStandardMaterial({ map: texture, roughness: 0.7, side: THREE.DoubleSide }));
  label.position.set(...position);
  label.rotation.set(...rotation);
  parent.add(label);
  return label;
}

function makeBar(parent, x, z, height, mat, label, amount) {
  addMesh(parent, new RoundedBoxGeometry(0.42, height, 0.48, 4, 0.035), mat, [x, 0.12 + height / 2, z]);
  addMesh(parent, new THREE.BoxGeometry(0.44, 0.055, 0.5), material.gold, [x, 0.15 + height, z]);
  if (label) makeLabel(parent, label, amount, '#416be0', [x, 0.18 + height, z + 0.26], [-0.32, 0, 0]);
}

const models = [];
function createModel() {
  const group = new THREE.Group();
  stage.add(group);
  models.push(group);
  return group;
}

const introModel = createModel();
for (let index = 0; index < 5; index += 1) makeBar(introModel, -1.05 + index * 0.52, -0.18, 0.36 + index * 0.28, [material.blue, material.green, material.gold, material.red, material.blue][index]);
const introCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.6, 0.6, 0.45), new THREE.Vector3(-0.7, 1, 0.45), new THREE.Vector3(0, 1.3, 0.45), new THREE.Vector3(1.35, 2.3, 0.45)]);
addMesh(introModel, new THREE.TubeGeometry(introCurve, 36, 0.025, 8, false), material.red);
addMesh(introModel, new THREE.ConeGeometry(0.12, 0.28, 20), material.red, [1.35, 2.3, 0.45], [0, 0, -0.65]);

const revenueModel = createModel();
const garmentColors = [material.blue, material.red, material.green];
for (let index = 0; index < 3; index += 1) {
  const x = -1.15 + index * 1.12;
  addMesh(revenueModel, new THREE.CylinderGeometry(0.42, 0.47, 0.12, 48), material.graphite, [x, 0.18, 0.1]);
  addMesh(revenueModel, new RoundedBoxGeometry(0.58, 0.72, 0.45, 6, 0.07), garmentColors[index], [x, 0.58, 0.1], [0.05, index * 0.22, -0.08]);
  addMesh(revenueModel, new THREE.BoxGeometry(0.2, 0.22, 0.06), material.paper, [x + 0.14, 0.7, 0.34], [0, 0, -0.12]);
  coinStack(revenueModel, x, 0.92, index + 2, material.gold, 0.72);
}

const expensesModel = createModel();
addMesh(expensesModel, new RoundedBoxGeometry(1.08, 1.32, 0.14, 6, 0.04), material.paper, [-0.82, 0.83, -0.1], [0, -0.17, 0]);
for (let row = 0; row < 5; row += 1) {
  addMesh(expensesModel, new THREE.BoxGeometry(0.55 - row * 0.035, 0.032, 0.025), row === 0 ? material.red : material.graphite, [-0.82, 1.28 - row * 0.19, 0.0]);
}
const expenseHeights = [1.25, 0.92, 0.72, 0.48, 0.36, 0.28];
expenseHeights.forEach((height, index) => makeBar(expensesModel, 0.05 + index * 0.37, 0.55, height, index === 0 ? material.red : index === 1 ? material.blue : material.green));

const profitModel = createModel();
makeBar(profitModel, -0.95, 0.1, 1.55, material.blue);
makeBar(profitModel, 0, 0.1, 1.12, material.red);
makeBar(profitModel, 0.95, 0.1, 0.48, material.green);
makeLabel(profitModel, 'ВЫРУЧКА', '5,0 МЛН', '#416be0', [-0.95, 1.92, 0.38]);
makeLabel(profitModel, 'РАСХОДЫ', '3,7 МЛН', '#e26748', [0, 1.5, 0.38]);
coinStack(profitModel, 1.25, 0.9, 5, material.gold, 0.8);

const ebitdaModel = createModel();
addMesh(ebitdaModel, new THREE.BoxGeometry(1.14, 1.8, 0.86), material.graphite, [-0.55, 1.04, -0.12]);
for (let floor = 0; floor < 5; floor += 1) {
  for (let pane = 0; pane < 2; pane += 1) addMesh(ebitdaModel, new RoundedBoxGeometry(0.32, 0.22, 0.035, 3, 0.015), floor % 2 ? material.glass : material.darkGlass, [-0.83 + pane * 0.56, 0.39 + floor * 0.3, 0.33]);
}
addMesh(ebitdaModel, new THREE.BoxGeometry(1.28, 0.12, 0.98), material.paper, [-0.55, 1.99, -0.12]);
makeBar(ebitdaModel, 0.77, 0.5, 1.35, material.green);
coinStack(ebitdaModel, 1.25, 0.94, 7, material.gold, 0.74);
makeLabel(ebitdaModel, 'EBITDA', '8 МЛН ₸', '#378477', [0.77, 1.63, 0.77], [-0.3, 0, 0]);

const cashflowModel = createModel();
addMesh(cashflowModel, new RoundedBoxGeometry(0.95, 1.05, 0.72, 6, 0.08), material.blue, [0, 0.68, 0]);
addMesh(cashflowModel, new RoundedBoxGeometry(0.7, 0.42, 0.06, 4, 0.03), material.graphite, [0, 0.79, 0.38]);
addMesh(cashflowModel, new THREE.CylinderGeometry(0.09, 0.09, 0.1, 20), material.gold, [0, 0.8, 0.44], [Math.PI / 2, 0, 0]);
const inflow = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.5, 1.7, 0.4), new THREE.Vector3(-0.9, 1.5, 0.4), new THREE.Vector3(-0.65, 1, 0.4), new THREE.Vector3(-0.42, 0.8, 0.4)]);
const outflow = new THREE.CatmullRomCurve3([new THREE.Vector3(0.42, 0.8, 0.4), new THREE.Vector3(0.7, 0.62, 0.4), new THREE.Vector3(1, 0.4, 0.4), new THREE.Vector3(1.5, 0.36, 0.4)]);
addMesh(cashflowModel, new THREE.TubeGeometry(inflow, 30, 0.045, 10, false), material.green);
addMesh(cashflowModel, new THREE.TubeGeometry(outflow, 30, 0.045, 10, false), material.red);
addMesh(cashflowModel, new THREE.ConeGeometry(0.11, 0.24, 20), material.green, [-0.42, 0.8, 0.4], [0, 0, -Math.PI / 2]);
addMesh(cashflowModel, new THREE.ConeGeometry(0.11, 0.24, 20), material.red, [1.5, 0.36, 0.4], [0, 0, -Math.PI / 2]);
coinStack(cashflowModel, 0.17, 0.8, 5, material.gold, 0.66);

const roiModel = createModel();
coinStack(roiModel, -0.7, 0.2, 4, material.graphite, 1.05);
coinStack(roiModel, 0.8, 0.3, 8, material.gold, 1.05);
addMesh(roiModel, new THREE.TorusGeometry(0.94, 0.045, 14, 80, Math.PI * 1.55), material.blue, [0.08, 0.95, -0.12], [Math.PI / 2, 0, -0.4]);
addMesh(roiModel, new THREE.ConeGeometry(0.16, 0.34, 24), material.blue, [0.95, 1.65, -0.12], [0, 0, -0.7]);
makeLabel(roiModel, 'ROI', '+30%', '#416be0', [0.2, 1.8, 0.35]);

const irrModel = createModel();
addMesh(irrModel, new THREE.CylinderGeometry(0.035, 0.035, 2.9, 16), material.graphite, [0, 0.3, 0], [0, 0, Math.PI / 2]);
for (let year = 0; year < 4; year += 1) {
  const x = -1.32 + year * 0.88;
  addMesh(irrModel, new THREE.CylinderGeometry(0.045, 0.045, 1.35, 16), material.blue, [x, 0.85, 0]);
  coinStack(irrModel, x, 0.18, year === 0 ? 2 : 4, year === 0 ? material.red : material.gold, 0.68);
  makeLabel(irrModel, `ГОД ${year}`, year === 0 ? '−5 МЛН' : '+2 МЛН', year === 0 ? '#e26748' : '#378477', [x, 1.65, 0.22]);
}
const irrCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.45, 1.2, 0.6), new THREE.Vector3(-0.6, 1.5, 0.6), new THREE.Vector3(0.25, 1.72, 0.6), new THREE.Vector3(1.35, 1.82, 0.6)]);
addMesh(irrModel, new THREE.TubeGeometry(irrCurve, 40, 0.025, 8, false), material.green);

const paybackModel = createModel();
addMesh(paybackModel, new RoundedBoxGeometry(1.02, 1.5, 0.16, 5, 0.04), material.paper, [-0.8, 0.92, -0.12], [0, 0.12, 0]);
addMesh(paybackModel, new THREE.BoxGeometry(1.08, 0.26, 0.2), material.red, [-0.8, 1.56, -0.02], [0, 0.12, 0]);
for (let day = 0; day < 8; day += 1) addMesh(paybackModel, new THREE.BoxGeometry(0.1, 0.1, 0.035), day === 5 ? material.green : material.blue, [-1.12 + (day % 4) * 0.21, 1.15 - Math.floor(day / 4) * 0.3, 0.0]);
for (let year = 0; year < 4; year += 1) {
  const x = 0.18 + year * 0.45;
  makeBar(paybackModel, x, 0.64, [0.56, 0.56, 0.76, 0.76][year], year === 3 ? material.green : material.gold);
}
makeLabel(paybackModel, '3,5 ГОДА', 'ОКУПАЕМОСТЬ', '#378477', [0.83, 1.8, 0.95]);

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
let desiredPosition = new THREE.Vector3();
let desiredTarget = new THREE.Vector3();

const cameraPositions = sections.map((_, index) => new THREE.Vector3(4.5 + Math.sin(index * 0.8) * 1.45, 4.1 + (index % 3) * 0.42, 8.8));
const cameraTargets = sections.map((_, index) => new THREE.Vector3(1.25 + Math.sin(index * 0.56) * 0.25, 0.45, 0));
const mobileCameraPositions = sections.map((_, index) => new THREE.Vector3(2.7 + Math.sin(index * 0.8) * 0.45, 4.6, 9.4));
const mobileCameraTargets = sections.map(() => new THREE.Vector3(0, 0.55, 0));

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
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.fov = width < 680 ? 43 : 34;
  camera.updateProjectionMatrix();
  world.position.set(width < 680 ? 0 : 2.45, width < 680 ? 0.7 : 0, 0);
  world.scale.setScalar(width < 680 ? 0.72 : 0.88);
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
  animationFrame = requestAnimationFrame(animate);
  const elapsed = performance.now() * 0.001;
  const progress = THREE.MathUtils.clamp(scrollProgress, 0, sections.length - 1);
  const mobileViewport = window.innerWidth < 680;
  samplePath(mobileViewport ? mobileCameraPositions : cameraPositions, progress, desiredPosition);
  samplePath(mobileViewport ? mobileCameraTargets : cameraTargets, progress, desiredTarget);
  camera.position.lerp(desiredPosition, reducedMotion ? 1 : 0.07);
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
    model.position.y = (1 - scale) * 0.28 + (reducedMotion ? 0 : Math.sin(elapsed + index) * 0.035);
    model.rotation.y = (index % 2 ? -0.08 : 0.08) + progress * 0.11;
  });
  world.rotation.y = progress * 0.13 + userRotationY + (reducedMotion ? 0 : Math.sin(elapsed * 0.2) * 0.025);
  world.rotation.x = userRotationX + Math.sin(progress * 0.35) * 0.018;
  stage.rotation.y = progress * 0.22 + (reducedMotion ? 0 : Math.sin(elapsed * 0.4) * 0.025);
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
animate();
window.addEventListener('pagehide', () => cancelAnimationFrame(animationFrame), { once: true });
window.setTimeout(() => loading.classList.add('is-hidden'), 400);