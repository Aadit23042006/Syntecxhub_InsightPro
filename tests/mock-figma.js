// Minimal in-memory simulation of the Figma Plugin API surface used by code.js.
// It is NOT Figma: it cannot measure text, render, or validate real prototype playback.
const fs = require('fs'), path = require('path'), vm = require('vm');
function run(codePath = path.join(__dirname, '..', 'code.js')) {
  let nextId = 1; const notes = []; let closed = false;
  class Node {
    constructor(type) { this.id = `${nextId++}:1`; this.type = type; this.name = type; this.children = []; this.x = 0; this.y = 0; this.width = 100; this.height = 100; this.parent = null; this.reactions = []; this.characters = ''; }
    resize(w, h) { this.width = w; this.height = h; }
    appendChild(c) { if (c.parent) c.parent.children = c.parent.children.filter(k => k !== c); c.parent = this; this.children.push(c); }
    remove() { if (this.parent) this.parent.children = this.parent.children.filter(k => k !== this); }
    async setReactionsAsync(r) {
      // Mirrors Figma's runtime validation of the Reaction shape.
      const T = ['DISSOLVE', 'SMART_ANIMATE', 'MOVE_IN', 'MOVE_OUT', 'PUSH', 'SLIDE_IN', 'SLIDE_OUT'], E = ['EASE_IN', 'EASE_OUT', 'EASE_IN_AND_OUT', 'LINEAR', 'GENTLE', 'QUICK', 'BOUNCY', 'SLOW'];
      if (!Array.isArray(r)) throw new Error('reactions must be an array');
      r.forEach(x => {
        if (!x.trigger || x.trigger.type !== 'ON_CLICK') throw new Error('invalid trigger');
        if (!Array.isArray(x.actions) || !x.actions.length) throw new Error('actions must be a non-empty array');
        x.actions.forEach(a => {
          if (a.type !== 'NODE' || a.navigation !== 'NAVIGATE') throw new Error('invalid action');
          const d = page.children.find(n => n.id === a.destinationId); if (!d || d.type !== 'FRAME') throw new Error('destination must be a top-level frame');
          if (a.transition != null) { const t = a.transition; if (!T.includes(t.type)) throw new Error('invalid transition type'); if (!t.easing || typeof t.easing !== 'object' || !E.includes(t.easing.type)) throw new Error('easing must be an object like {type:"EASE_OUT"}'); if (typeof t.duration !== 'number') throw new Error('duration must be a number'); }
        });
      });
      this.reactions = r;
    }
  }
  const page = new Node('PAGE');
  const figma = {
    currentPage: page, viewport: { scrollAndZoomIntoView() {} },
    createFrame: () => new Node('FRAME'), createRectangle: () => new Node('RECTANGLE'),
    createText: () => new Node('TEXT'), createLine: () => new Node('LINE'), createEllipse: () => new Node('ELLIPSE'),
    loadFontAsync: async () => {}, notify: m => notes.push(m), closePlugin: () => { closed = true; }
  };
  const ctx = { figma, console, Math, Set, Object, Promise, parseInt, String, Array, Error };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(codePath, 'utf8') + '\n;globalThis.__DATA_MODEL = DATA_MODEL;', ctx);
  return new Promise(res => setTimeout(() => res({ page, notes, closed: () => closed, frames: page.children.filter(n => n.type === 'FRAME'), model: ctx.__DATA_MODEL }), 300));
}
module.exports = { run };
