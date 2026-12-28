// Wright kit doc-page builder (10 Dec 2026). Paste into a use_figma call with the target page already current.
// Clones the doc chrome from the Dialogs page (2422:3684) so new pages match: Cover, Changelog, Components,
// Overview, Configuration, Color, Structure, Accessibility, Guidelines, Explorations (x -3200, -1760, 0, 1760 …).
// Usage: const P = await docKit(); await P.scaffold(tag) ; P.section(frameName, {...}) etc. See build calls in the thread.
async function docKit() {
  const T = {}; for (const s of await figma.getLocalTextStylesAsync()) T[s.name.replace(/ \(.*$/, '')] = s;
  const fontKeys = new Set(); for (const s of Object.values(T)) { const k = JSON.stringify(s.fontName); if (!fontKeys.has(k)) { fontKeys.add(k); await figma.loadFontAsync(s.fontName); } }
  const VV = {}; const gv = async id => VV[id] || (VV[id] = await figma.variables.getVariableByIdAsync('VariableID:' + id));
  const solid = async id => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', await gv(id));
  const N = async id => await figma.getNodeByIdAsync(id);
  const src = await N('2422:3684'); await src.loadAsync();
  const page = figma.currentPage;
  // text fills by role, read from the Dialogs page tables
  const F = { head: (await N('2422:4122')).fills, label: (await N('2422:4127')).fills, para: (await N('2422:4128')).fills, mono: (await N('2422:4129')).fills };
  const STY = { head: '3. Label/X Small', label: '3. Label/Small', para: '4. Paragraph/X Small', mono: '8. Mono Paragraph/X Small' };
  async function loadNodeFonts(n) { const ts = n.type === 'TEXT' ? [n] : n.findAllWithCriteria({ types: ['TEXT'] }); for (const t of ts) { if (t.characters.length) for (const f of t.getRangeAllFontNames(0, t.characters.length)) await figma.loadFontAsync(f); } }
  async function txt(chars, role, w) { const t = figma.createText(); await t.setTextStyleIdAsync(T[STY[role] || role].id); t.characters = chars; t.fills = F[role] || F.label; t.name = chars.slice(0, 40); if (w) { t.textAutoResize = 'HEIGHT'; t.resize(w, t.height); } return t; }
  const frames = {};
  async function scaffold(tag, cover) {
    const order = ['Components', 'Overview', 'Configuration', 'Color', 'Structure', 'Accessibility', 'Guidelines', 'Explorations'];
    const cv = (await N('2422:3685')).clone(); page.appendChild(cv); cv.x = -3200; cv.y = 960;
    const cp = cv.componentProperties; const set = {};
    for (const k of Object.keys(cp)) { if (k.startsWith('Title#')) set[k] = cover.title; if (k.startsWith('Subtitle#')) set[k] = 'Component spec'; }
    // cover.docs / cover.shadcn: page URLs. The clone carries Dialog's links, so both are always set or turned off here.
    // cover.source may be the full line ("SOURCE  →  shadcn/ui (base-vega)  ·  …"): the label and "shadcn/ui" are their own layers.
    let src = cover.source.replace(/^SOURCE\s+→\s+/, ''); if (cover.shadcn) src = src.replace(/^shadcn\/ui\s*/, '');
    for (const k of Object.keys(cp)) {
      if (k.startsWith('Source#')) set[k] = src; if (k.startsWith('Source label#')) set[k] = 'SOURCE  →';
      if (k.startsWith('Show docs link#')) set[k] = !!cover.docs; if (k.startsWith('Show shadcn link#')) set[k] = !!cover.shadcn;
    }
    await loadNodeFonts(cv); cv.setProperties(set); frames.Cover = cv;
    for (const [name, url] of [['View docs', cover.docs], ['shadcn/ui', cover.shadcn]]) {
      if (url) cv.findOne(x => x.type === 'TEXT' && x.name === name).hyperlink = { type: 'URL', value: url };
    }
    const cl = (await N('2422:3697')).clone(); page.appendChild(cl); cl.x = -1760; cl.y = 960; await loadNodeFonts(cl);
    for (const c of [...cl.children[1].children]) c.remove(); frames.Changelog = cl;
    const hp = cl.children[0]; const hk = Object.keys(hp.componentProperties).find(k => k.startsWith('Tag#')); hp.setProperties({ [hk]: tag });
    let x = 0;
    for (const name of order) {
      const f = (await N('2422:4114')).clone(); page.appendChild(f); f.x = x; f.y = 960; x += 1760; f.name = name; await loadNodeFonts(f);
      for (const c of [...f.children[1].children]) c.remove();
      const h = f.children[0]; const props = h.componentProperties; const s = {};
      for (const k of Object.keys(props)) { if (k.startsWith('Title#')) s[k] = name; if (k.startsWith('Tag#')) s[k] = tag; }
      h.setProperties(s); frames[name] = f;
    }
    return Object.fromEntries(Object.entries(frames).map(([k, v]) => [k, v.id]));
  }
  function body(frameName) { return frames[frameName].children[1]; }
  async function section(parent, title, cat, desc) {
    const s = (await N('2422:4117')).clone(); parent.appendChild(s); s.layoutSizingHorizontal = 'FILL'; s.name = title;
    s.children[1].remove(); // drop the spec table, keep Heading
    const lab = s.children[0].children[0]; await loadNodeFonts(lab);
    const p = lab.componentProperties; const set = {}; for (const k of Object.keys(p)) { if (k.startsWith('Title#')) set[k] = title; if (k.startsWith('Category#')) set[k] = cat; }
    lab.setProperties(set);
    if (desc) { const d = (await N('2422:3795')).clone(); s.children[0].appendChild(d); await loadNodeFonts(d); d.characters = desc; d.name = 'Description'; }
    return s;
  }
  async function table(parent, cols, rows) {
    // cols: [[header, width(0 = fill), role]]
    const t = (await N('2422:4120')).clone(); parent.appendChild(t); t.layoutSizingHorizontal = 'FILL'; t.name = 'Spec';
    const hdrT = t.children[0], rowT = t.children[1];
    for (const c of [...t.children]) if (c !== hdrT && c !== rowT) c.remove();
    async function fill(fr, vals, header) {
      for (const c of [...fr.children]) c.remove();
      for (let i = 0; i < cols.length; i++) {
        const [, w, role] = cols[i]; const n = await txt(String(vals[i] ?? ''), header ? 'head' : role);
        fr.appendChild(n); if (w) { n.textAutoResize = 'HEIGHT'; n.resize(w, n.height); n.layoutSizingHorizontal = 'FIXED'; } else { n.textAutoResize = 'HEIGHT'; n.layoutSizingHorizontal = 'FILL'; }
      }
    }
    await fill(hdrT, cols.map(c => c[0]), true); hdrT.name = 'Header';
    let last = null;
    rows.forEach(() => {});
    for (let i = 0; i < rows.length; i++) { const r = i === 0 ? rowT : rowT.clone(); if (i) t.appendChild(r); await fill(r, rows[i], false); r.name = String(rows[i][0]).slice(0, 40) || '–'; r.strokeBottomWeight = 1; last = r; }
    if (last) last.strokeBottomWeight = 0;
    return t;
  }
  async function bullets(parent, items) { for (const it of items) { const b = (await N('2422:4357')).clone(); parent.appendChild(b); await loadNodeFonts(b); b.characters = '•  ' + it; b.name = it.slice(0, 40); } }
  async function stage(parent, nodes, opts = {}) {
    const s = (await N('2422:3796')).clone(); parent.appendChild(s); s.layoutSizingHorizontal = 'FILL';
    const ex = s.children[0]; for (const c of [...ex.children]) c.remove();
    ex.layoutWrap = 'WRAP'; ex.counterAxisSpacing = opts.rowGap ?? 48; ex.itemSpacing = opts.gap ?? 64; ex.layoutSizingHorizontal = 'FILL'; ex.primaryAxisSizingMode; ex.counterAxisAlignItems = opts.align || 'MIN';
    for (const n of nodes) ex.appendChild(n);
    return s;
  }
  async function lightDark(parent, make) {
    const ld = (await N('2422:3839')).clone(); parent.appendChild(ld); ld.layoutSizingHorizontal = 'FILL';
    for (const st of ld.children) { for (const c of [...st.children]) c.remove(); const n = await make(); st.appendChild(n); }
    return ld;
  }
  async function doDont(parent, dO, dont) {
    const dd = (await N('2422:4302')).clone(); parent.appendChild(dd); dd.layoutSizingHorizontal = 'FILL';
    for (const [col, spec] of [[dd.children[0], dO], [dd.children[1], dont]]) {
      const st = col.children[0]; for (const c of [...st.children]) c.remove(); const n = await spec.make(); st.appendChild(n);
      const t = col.children[col.children.length - 1]; await loadNodeFonts(t); t.characters = spec.text; t.name = spec.text.slice(0, 40);
    }
    // stages are a fixed 306 tall: grow both to fit the taller example
    const sts = dd.children.map(c => c.children[0]); const need = Math.max(306, ...sts.map(s => s.children[0].height + 80));
    for (const s of sts) { s.counterAxisSizingMode = 'FIXED'; s.resize(s.width, need); }
    return dd;
  }
  async function code(parent, text) { const c = (await N('2422:4105')).clone(); parent.appendChild(c); c.layoutSizingHorizontal = 'FILL'; const t = c.children[0]; await loadNodeFonts(t); t.characters = text; return c; }
  async function anatomy(parent, inst, marks) {
    // marks: [{node, side:'left'|'right', at?:'top', cy?: offset from node top}] numbered in order
    const a = (await N('2422:3807')).clone(); parent.appendChild(a); a.layoutSizingHorizontal = 'FILL';
    for (const c of [...a.children]) c.remove();
    a.appendChild(inst); const H = Math.max(426, inst.height + 96); a.resize(1440, H);
    inst.x = Math.round((1440 - inst.width) / 2); inst.y = Math.round((H - inst.height) / 2);
    const mT = await N('2431:2319'), pT = await N('2431:2321');
    const ab = a.absoluteTransform; const ax = ab[0][2], ay = ab[1][2];
    for (let i = 0; i < marks.length; i++) {
      const { node, side } = marks[i]; const bb = node.absoluteBoundingBox; const cy = Math.round(bb.y - ay + bb.height / 2);
      const m = mT.clone(); a.appendChild(m); await loadNodeFonts(m); const nk = Object.keys(m.componentProperties)[0]; m.setProperties({ [nk]: String(i + 1) }); m.name = 'Marker ' + (i + 1);
      const p = pT.clone(); a.appendChild(p); p.name = 'Pointer ' + (i + 1);
      if (side === 'left') { p.x = inst.x - 40; m.x = inst.x - 64; } else { p.x = inst.x + inst.width; m.x = inst.x + inst.width + 40; }
      const yy = marks[i].cy !== undefined ? Math.round(bb.y - ay + marks[i].cy) : (marks[i].at === 'top' ? Math.round(bb.y - ay + 12) : cy);
      m.y = yy - 12; p.y = yy;
    }
    return a;
  }
  async function compSection(parent, { title, cat, desc, summary }) {
    const s = await section(parent, title, cat, desc);
    const sm = (await N('2427:2030')).clone(); s.appendChild(sm); await loadNodeFonts(sm); sm.characters = summary; sm.name = summary;
    const g = figma.createFrame(); g.name = title + ' · grid'; g.fills = []; s.appendChild(g);
    return { s, g };
  }
  async function changelog(entries) {
    const b = body('Changelog');
    for (const e of entries) {
      const tpl = await N(e.type === 'Fixed' ? '2440:2378' : '2422:3701');
      const c = tpl.clone(); b.appendChild(c); await loadNodeFonts(c);
      const p = c.componentProperties; const set = {};
      for (const k of Object.keys(p)) { const n = k.split('#')[0]; if (e[n.toLowerCase()] !== undefined) set[k] = e[n.toLowerCase()]; }
      c.setProperties(set);
      // e.prs: up to four pull requests, [{ n: 100, status: 'Open' | 'Merged' | 'Closed' }]. Always set, because the template entry may have its own.
      const prs = e.prs || []; const key = (n) => Object.keys(p).find(k => k.split('#')[0] === n);
      c.setProperties(Object.fromEntries(['Pull request', 'Second pull request', 'Third pull request', 'Fourth pull request'].map((n, i) => [key(n), i < prs.length])));
      for (const [i, pr] of prs.entries()) {
        const row = c.findOne(n => n.type === 'INSTANCE' && n.name === `Pull request ${i + 1}`);
        const label = Object.keys(row.componentProperties).find(k => k.startsWith('Label#'));
        row.setProperties({ Status: pr.status || 'Merged', [label]: `PR #${pr.n}` });
        const tt = row.findOne(n => n.type === 'TEXT'); await loadNodeFonts(row);
        tt.setRangeHyperlink(0, tt.characters.length, { type: 'URL', value: `https://github.com/kaungu/Wright/pull/${pr.n}` }); tt.setRangeTextDecoration(0, tt.characters.length, 'UNDERLINE');
      }
      if (e.link) { const tt = c.findOne(n => n.type === 'TEXT' && n.characters === e.title); if (tt) tt.setRangeHyperlink(0, e.title.length, { type: 'NODE', value: e.link }); }
    }
  }
  return { T, gv, solid, N, txt, frames, scaffold, body, section, table, bullets, stage, lightDark, doDont, code, anatomy, compSection, changelog, loadNodeFonts };
}

// Buttons-style labelled variant grid (relabel v2, from relabel-variant-grid.js)
async function gridKit(T, gv, solid) {
  async function dashed(n) { n.fills = [await solid('33:2')]; n.strokes = [{ type: 'SOLID', color: { r: 151 / 255, g: 71 / 255, b: 1 } }]; n.strokeWeight = 1; n.strokeAlign = 'INSIDE'; n.dashPattern = [10, 5]; for (const k of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) n.setBoundVariable(k, await gv('33:93')); }
  async function lbl(grid, t, st, c, x, y, w) { const n = figma.createText(); await n.setTextStyleIdAsync(T[st].id); n.characters = t; n.fills = [await solid(c)]; n.name = 'Label · ' + t; grid.appendChild(n); if (w) { n.textAutoResize = 'HEIGHT'; n.resize(w, n.height); n.textAlignHorizontal = 'RIGHT'; } n.x = x; n.y = y; return n; }
  async function relabel(set, colProp, rowProps, groupProp, maxW = 1440) {
    const grid = set.parent; const vs = set.children.map(v => ({ v, p: v.variantProperties })); const uniq = a => [...new Set(a)];
    const cols = uniq(vs.map(x => x.p[colProp])); const groups = groupProp ? uniq(vs.map(x => x.p[groupProp])) : [null];
    const rowKey = x => rowProps.map(r => x.p[r]).join(' · '); const PAD = 32, LW = 136, LX = rowProps.length ? LW + 24 : 0, ROWGAP = 40;
    const vw = Math.max(...vs.map(x => x.v.width)); let gap = [64, 48, 40, 32, 24].find(g => LX + PAD * 2 + cols.length * vw + (cols.length - 1) * g <= maxW); if (gap === undefined) gap = 24; const colW = vw + gap;
    for (const c of [...grid.children]) if (c.type === 'TEXT' && c.name.startsWith('Label · ')) c.remove();
    if (grid.layoutMode !== 'NONE') grid.layoutMode = 'NONE'; set.layoutMode = 'NONE'; set.x = LX; set.y = 0;
    let y = PAD; const L = [];
    for (const g of groups) {
      L.push([g ? `${groupProp}: ${g}` : colProp, '3. Label/Medium', '33:12', LX + PAD, y]); y += 36;
      cols.forEach((c, i) => L.push([c, '7. Mono Label/X Small', '33:13', LX + PAD + i * colW, y]));
      if (rowProps.length) L.push([rowProps.join(' · '), '7. Mono Label/X Small', '33:12', 0, y, LW]); y += 32;
      const inG = vs.filter(x => !groupProp || x.p[groupProp] === g);
      for (const r of uniq(inG.map(rowKey))) { const inRow = inG.filter(x => rowKey(x) === r); const h = Math.max(...inRow.map(x => x.v.height)); for (const x of inRow) { x.v.x = PAD + cols.indexOf(x.p[colProp]) * colW; x.v.y = y; } if (rowProps.length) L.push([r, '7. Mono Label/X Small', '33:13', 0, y + Math.max(0, Math.min(Math.round(h / 2) - 8, 8)), LW]); y += h + ROWGAP; }
      y += 24;
    }
    y = y - ROWGAP - 24 + PAD; set.resize(PAD * 2 + cols.length * colW - gap, y); await dashed(set);
    grid.fills = []; grid.strokes = []; grid.resize(LX + set.width, set.height); for (const l of L) await lbl(grid, ...l);
    return { set: set.id, size: [Math.round(set.width), Math.round(set.height)] };
  }
  async function frameSingle(c) { const g = c.parent; g.layoutMode = 'HORIZONTAL'; g.primaryAxisSizingMode = 'AUTO'; g.counterAxisSizingMode = 'AUTO'; for (const k of ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']) g.setBoundVariable(k, await gv('33:81')); await dashed(g); return g.id; }
  return { dashed, relabel, frameSingle };
}
