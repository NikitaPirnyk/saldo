// Figma-плагин «Сальдо - макеты». Собирает файл дизайна из локальной спецификации.
// Запуск: Figma → Plugins → Development → Import plugin from manifest… → manifest.json.
// Повторный запуск пересобирает только страницы с именами из PAGES.

const PAGES = __SALDO_PAGES__;
const SHADOWS = __SALDO_SHADOWS__;
const ICON_PATHS = __SALDO_ICON_PATHS__;
const IMAGES = __SALDO_IMAGES__;
const FONT_STYLES = { 400: 'Regular', 500: 'Medium', 600: 'Semi Bold', 700: 'Bold' };

function rgb(hex) {
  const h = String(hex).replace('#', '');
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
}
function paint(hex) { return { type: 'SOLID', color: rgb(hex) }; }
function fillOrNone(hex) { return hex ? [paint(hex)] : []; }
function shadowEffect(s) {
  const c = rgb(s.color); c.a = s.alpha;
  return { type: 'DROP_SHADOW', color: c, offset: { x: s.x, y: s.y }, radius: s.blur, spread: 0, visible: true, blendMode: 'NORMAL' };
}

function applyBox(node, n) {
  node.name = n.name || node.name;
  node.opacity = n.opacity === undefined ? 1 : n.opacity;
  node.fills = fillOrNone(n.fill);
  if (n.border) { node.strokes = [paint(n.border)]; node.strokeWeight = n.borderWidth || 1; node.strokeAlign = 'INSIDE'; }
  else node.strokes = [];
  if (n.shadow && SHADOWS[n.shadow]) node.effects = [shadowEffect(SHADOWS[n.shadow])];
  else node.effects = [];
}

function createText(parent, n) {
  const t = figma.createText();
  t.fontName = { family: 'Inter', style: FONT_STYLES[n.weight] || 'Regular' };
  t.fontSize = n.size;
  t.lineHeight = { unit: 'PIXELS', value: n.lh };
  t.letterSpacing = { unit: 'PIXELS', value: n.ls || 0 };
  t.textAlignHorizontal = String(n.align || 'left').toUpperCase();
  t.textAlignVertical = 'TOP';
  t.textAutoResize = 'NONE';
  t.opacity = n.opacity === undefined ? 1 : n.opacity;
  t.fills = [paint(n.color)];
  t.characters = n.text;
  t.name = n.name || n.text.slice(0, 48);
  parent.appendChild(t);
  t.resize(n.w, n.h);
  t.x = n.x; t.y = n.y;
  return t;
}

function createFrame(parent, n) {
  const f = figma.createFrame();
  parent.appendChild(f);
  f.resize(n.w, n.h);
  f.x = n.x; f.y = n.y;
  f.name = n.name || 'Frame';
  f.clipsContent = !!n.clip;
  f.cornerRadius = n.radius || 0;
  applyBox(f, n);
  for (let i = 0; i < n.children.length; i += 1) createNode(f, n.children[i]);
  return f;
}

function createComponent(parent, n) {
  const f = figma.createComponent();
  parent.appendChild(f);
  f.resize(n.w, n.h);
  f.x = n.x; f.y = n.y;
  f.name = n.name || 'Component';
  f.clipsContent = !!n.clip;
  f.cornerRadius = n.radius || 0;
  applyBox(f, n);
  for (let i = 0; i < n.children.length; i += 1) createNode(f, n.children[i]);
  return f;
}

function createRect(parent, n) {
  const r = figma.createRectangle();
  parent.appendChild(r);
  r.resize(n.w, n.h); r.x = n.x; r.y = n.y;
  r.cornerRadius = n.radius || 0;
  applyBox(r, n);
  return r;
}

function createEllipse(parent, n) {
  const e = figma.createEllipse();
  parent.appendChild(e);
  e.resize(n.w, n.h); e.x = n.x; e.y = n.y;
  applyBox(e, n);
  return e;
}

function createFromSvg(parent, markup, x, y, name, w, h) {
  const node = figma.createNodeFromSvg(markup);
  parent.appendChild(node);
  node.name = name;
  node.x = x; node.y = y;
  if (w && h) {
    const cw = node.width, ch = node.height;
    if (cw && Math.abs(cw - w) > 0.5) node.rescale(w / cw);
  }
  node.clipsContent = false;
  return node;
}

function createImageNode(parent, n) {
  const bytes = figma.base64Decode(IMAGES[n.src] || IMAGES.logo);
  const image = figma.createImage(bytes);
  const r = figma.createRectangle();
  parent.appendChild(r);
  r.resize(n.w, n.h); r.x = n.x; r.y = n.y;
  r.name = n.name || 'Изображение';
  r.cornerRadius = n.radius || 0;
  r.fills = [{ type: 'IMAGE', imageHash: image.hash, scaleMode: 'FIT' }];
  r.strokes = []; r.effects = [];
  r.opacity = n.opacity === undefined ? 1 : n.opacity;
  return r;
}

function iconMarkup(name, color, size, stroke) {
  const body = ICON_PATHS[name] || ICON_PATHS.info;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke || 1.8}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

function createNode(parent, n) {
  if (n.type === 'FRAME') return createFrame(parent, n);
  if (n.type === 'COMPONENT') return createComponent(parent, n);
  if (n.type === 'TEXT') return createText(parent, n);
  if (n.type === 'RECT') return createRect(parent, n);
  if (n.type === 'ELLIPSE') return createEllipse(parent, n);
  if (n.type === 'ICON') return createFromSvg(parent, iconMarkup(n.icon, n.color, n.w || 20, n.stroke), n.x, n.y, n.name, n.w, n.h);
  if (n.type === 'SVG') return createFromSvg(parent, n.svg, n.x, n.y, n.name, n.w, n.h);
  if (n.type === 'IMAGE') return createImageNode(parent, n);
  throw new Error('Неизвестный тип слоя: ' + n.type);
}

async function main() {
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });

  // Figma Starter разрешает только 3 страницы. Переиспользуем уже существующие страницы
  // и никогда не вызываем createPage, пока в файле есть три слота.
  const allPages = figma.root.children.filter(p => p.type === 'PAGE');
  // Сопоставляем по именам, а не по порядку: в файле могли остаться страницы
  // с прежними названиями «Гипотеза и концепция», «Компоненты», «Экраны».
  const aliases = [
    ['Концепция', 'Гипотеза и концепция', '00 · Концепция'],
    ['Компоненты', '03 · Система'],
    ['Экраны', '01 · Экраны']
  ];
  const slots = new Array(PAGES.length).fill(null);
  for (let i = 0; i < PAGES.length; i += 1) {
    for (let a = 0; a < aliases[i].length; a += 1) {
      const p = allPages.find(x => x.name === aliases[i][a] && slots.indexOf(x) === -1);
      if (p) { slots[i] = p; break; }
    }
  }
  for (let i = 0; i < allPages.length; i += 1) {
    if (slots.indexOf(allPages[i]) !== -1) continue;
    for (let s = 0; s < PAGES.length; s += 1) if (!slots[s]) { slots[s] = allPages[i]; break; }
  }
  for (let i = 0; i < PAGES.length; i += 1) if (!slots[i]) slots[i] = figma.createPage();

  // Лишние старые страницы нашего дизайна удаляем, чтобы осталось ровно три.
  const oldNames = new Set(['00 · Концепция', '01 · Экраны', '02 · Гипотеза', '03 · Система', '04 · Состояния', '05 · UI-кит', 'Гипотеза и концепция']);
  const extra = allPages.filter(p => slots.indexOf(p) === -1 && oldNames.has(p.name || ''));
  if (extra.length) { try { await figma.setCurrentPageAsync(slots[0]); } catch (e) {} for (let i = 0; i < extra.length; i += 1) { try { extra[i].remove(); } catch (e) {} } }
  for (let i = 0; i < PAGES.length; i += 1) slots[i].name = PAGES[i].name;

  // Сначала Компоненты, затем Экраны, затем Гипотеза и концепция.
  const buildOrder = [1, 2, 0];
  for (let bi = 0; bi < buildOrder.length; bi += 1) {
    const i = buildOrder[bi];
    const spec = PAGES[i];
    const page = slots[i];
    let stored = '';
    try { stored = page.getPluginData('saldo.hash'); } catch (e) { stored = ''; }
    // Страница с тем же содержимым уже собрана - не тратим время на пересборку.
    if (spec.hash && stored === spec.hash) continue;
    let currentLayer = '?';
    try {
      await figma.setCurrentPageAsync(page);
      const old = page.children.slice();
      for (let k = 0; k < old.length; k += 1) old[k].remove();
      page.backgrounds = [paint(spec.background || '#F4F6FB')];
      for (let ni = 0; ni < spec.children.length; ni += 1) { currentLayer = spec.children[ni].name || '?'; createNode(page, spec.children[ni]); }
      try { page.setPluginData('saldo.hash', spec.hash || ''); } catch (e) { /* без хэша просто пересоберётся */ }
    } catch (e) {
      throw new Error('Страница «' + spec.name + '», слой «' + currentLayer + '»: ' + (e && e.message ? e.message : String(e)));
    }
  }

  for (let i = 0; i < PAGES.length; i += 1) {
    try { figma.root.insertChild(i, slots[i]); } catch (e) { /* порядок не критичен */ }
  }

  await figma.setCurrentPageAsync(slots[2]);
  const first = slots[2].children.find(n => n.type === 'FRAME' && n.name.indexOf('01 · Обзор') === 0);
  if (first) figma.viewport.scrollAndZoomIntoView([first]);
  figma.closePlugin('Готово: 3 страницы - «Концепция», «Компоненты», «Экраны».');
}

main().catch(function (e) {
  figma.closePlugin('Ошибка сборки макетов: ' + (e && e.message ? e.message : String(e)));
});
