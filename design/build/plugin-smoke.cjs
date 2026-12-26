// Smoke-тест code.js в минимальной имитации Figma API (без запуска Figma).
const fs = require('fs');
const path = require('path');
class Node {
  constructor(type) {
    this.type = type; this.children = []; this.name = ''; this.x = 0; this.y = 0;
    this.width = 100; this.height = 100; this.fills = []; this.strokes = []; this.effects = [];
    this.opacity = 1; this._parent = null; this._pluginData = {};
  }
  getPluginData(key) { return this._pluginData[key] || ''; }
  setPluginData(key, value) { this._pluginData[key] = value; }
  appendChild(child) { if (child._parent) child._parent.children = child._parent.children.filter(x => x !== child); this.children.push(child); child._parent = this; return child; }
  insertChild(i, child) { if (child._parent) child._parent.children = child._parent.children.filter(x => x !== child); this.children.splice(i, 0, child); child._parent = this; }
  remove() { if (this._parent) this._parent.children = this._parent.children.filter(x => x !== this); this._parent = null; }
  resize(w, h) { this.width = w; this.height = h; }
  rescale(s) { this.width *= s; this.height *= s; }
}
const root = new Node('DOCUMENT');
const initial = new Node('PAGE'); initial.name = '00 · Концепция'; root.appendChild(initial);
for (const name of ['01 · Экраны', '02 · Гипотеза']) { const p = new Node('PAGE'); p.name = name; root.appendChild(p); }
let createPageCalls = 0;
let finish; const closed = new Promise(res => { finish = res; }); let closeMessage = null;
const figma = {
  root, currentPage: initial,
  loadFontAsync: async () => {},
  base64Decode: s => Buffer.from(s, 'base64'),
  createImage: bytes => ({ hash: 'mock-' + (bytes.length || 0) }),
  createPage() { createPageCalls += 1; const p = new Node('PAGE'); root.appendChild(p); return p; },
  createFrame() { return new Node('FRAME'); },
  createComponent() { return new Node('COMPONENT'); },
  createRectangle() { return new Node('RECTANGLE'); },
  createEllipse() { return new Node('ELLIPSE'); },
  createText() { return new Node('TEXT'); },
  createNodeFromSvg(svg) { const n = new Node('FRAME'); const m = /width="(\d+(?:\.\d+)?)"\s+height="(\d+(?:\.\d+)?)"/.exec(svg); if (m) { n.width = +m[1]; n.height = +m[2]; } n._svg = svg; return n; },
  setCurrentPageAsync: async p => { figma.currentPage = p; },
  viewport: { scrollAndZoomIntoView() {} },
  closePlugin(message) { closeMessage = message; finish(); }
};
const code = fs.readFileSync(path.join(__dirname, '../figma-plugin/code.js'), 'utf8');
new Function('figma', code)(figma);
Promise.race([closed, new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 5000))]).then(() => {
  const names = ['Концепция', 'Компоненты', 'Экраны'];
  const pages = root.children.filter(p => names.includes(p.name));
  if (pages.length !== names.length) throw new Error('Не все страницы собраны: ' + pages.map(p => p.name).join(', '));
  if (createPageCalls !== 0) throw new Error('Плагин вызвал createPage ' + createPageCalls + ' раз при лимите 3 страницы');
  if (root.children.length !== 3) throw new Error('Ожидается ровно 3 страницы, получено ' + root.children.length);
  console.log('PLUGIN_SMOKE_OK:', closeMessage);
  console.log('PAGES:', root.children.map(p => p.name + ' [' + p.children.length + ']').join(' | '));
  console.log('createPage calls:', createPageCalls);
  process.exit(0);
}).catch(err => { console.error('PLUGIN_SMOKE_FAILED:', err.message); process.exit(1); });
