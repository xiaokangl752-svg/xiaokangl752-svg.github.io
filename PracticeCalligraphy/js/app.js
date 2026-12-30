/* 渲染与导航 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* 田字格例字（hint = 描红浅色） */
  function charCell(ch, note, hint) {
    const wrap = el('div', 'cell-wrap');
    const cell = el('div', 'cell' + (hint ? ' hint' : ''));
    const span = el('span', null, ch);
    cell.appendChild(span);
    wrap.appendChild(cell);
    if (note) wrap.appendChild(el('div', 'cell-label', note));
    return wrap;
  }

  /* 笔画演示 SVG：浅格线 + 起笔点 + 循环书写的笔画路径 */
  function strokeSVG(s) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 120 120');

    const gridX = document.createElementNS(NS, 'line');
    gridX.setAttribute('x1', '0'); gridX.setAttribute('y1', '60');
    gridX.setAttribute('x2', '120'); gridX.setAttribute('y2', '60');
    gridX.setAttribute('stroke', '#ece5d2'); gridX.setAttribute('stroke-width', '1');
    svg.appendChild(gridX);

    const gridY = document.createElementNS(NS, 'line');
    gridY.setAttribute('x1', '60'); gridY.setAttribute('y1', '0');
    gridY.setAttribute('x2', '60'); gridY.setAttribute('y2', '120');
    gridY.setAttribute('stroke', '#ece5d2'); gridY.setAttribute('stroke-width', '1');
    svg.appendChild(gridY);

    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('cx', String(s.start[0]));
    dot.setAttribute('cy', String(s.start[1]));
    dot.setAttribute('r', '4');
    dot.setAttribute('class', 'stroke-start');
    svg.appendChild(dot);

    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', s.path);
    path.setAttribute('pathLength', '1');
    path.setAttribute('class', 'stroke-path');
    svg.appendChild(path);

    return svg;
  }

  function renderStrokes() {
    const wrap = document.getElementById('strokeList');
    wrap.innerHTML = '';
    let lastTag = '';
    CONTENT.strokes.forEach(s => {
      if (s.tag !== lastTag) {
        lastTag = s.tag;
        wrap.appendChild(el('div', 'group-divider', s.tag));
      }
      const card = el('div', 'card');
      const head = el('div', 'item-head');
      head.appendChild(el('div', 'item-name', s.name));
      head.appendChild(el('div', 'item-tag', s.tag));
      card.appendChild(head);

      const demoRow = el('div', 'demo-row');
      const box = el('div', 'demo-box');
      box.appendChild(el('div', 'demo-label', '循环演示'));
      box.appendChild(strokeSVG(s));
      demoRow.appendChild(box);
      demoRow.appendChild(el('div', 'demo-dir', '运笔：' + s.dir));
      card.appendChild(demoRow);

      const charsRow = el('div', 'chars-row');
      s.examples.forEach((ex, i) => charsRow.appendChild(charCell(ex.ch, ex.note, i === 0)));
      card.appendChild(charsRow);

      const tips = el('ul', 'tips');
      s.tips.forEach(t => tips.appendChild(el('li', null, t)));
      card.appendChild(tips);

      wrap.appendChild(card);
    });
  }

  function renderRules() {
    const wrap = document.getElementById('ruleList');
    wrap.innerHTML = '';
    CONTENT.rules.forEach(r => {
      const card = el('div', 'card');
      const head = el('div', 'item-head');
      head.appendChild(el('div', 'item-name', r.name));
      head.appendChild(el('div', 'item-tag', r.tag));
      card.appendChild(head);

      if (r.ratio) {
        const bar = el('div', 'ratio-bar');
        const a = el('div', 'r-part a', r.ratio.aLabel);
        const b = el('div', 'r-part b', r.ratio.bLabel);
        a.style.width = r.ratio.aPct + '%';
        b.style.width = r.ratio.bPct + '%';
        bar.appendChild(a); bar.appendChild(b);
        card.appendChild(bar);
        card.appendChild(el('div', 'ratio-cap', '宽度参考：随具体字调整，比例只是示意'));
      }

      const charsRow = el('div', 'chars-row');
      r.examples.forEach((ex, i) => charsRow.appendChild(charCell(ex.ch, ex.note, i === 0)));
      card.appendChild(charsRow);

      const tips = el('ul', 'tips');
      r.tips.forEach(t => tips.appendChild(el('li', null, t)));
      card.appendChild(tips);

      wrap.appendChild(card);
    });
  }

  function renderPassages() {
    const wrap = document.getElementById('passageList');
    wrap.innerHTML = '';
    CONTENT.passages.forEach(p => {
      const card = el('div', 'card');
      const head = el('div', 'item-head');
      head.appendChild(el('div', 'item-name', p.title));
      card.appendChild(head);
      card.appendChild(el('div', 'passage-meta', p.meta));

      const grid = el('div', 'passage-grid');
      p.chars.split('').forEach((ch, i) =>
        grid.appendChild(charCell(ch, null, i < p.hintFirst)));
      card.appendChild(grid);

      const tips = el('ul', 'tips');
      tips.style.marginTop = '12px';
      p.tips.forEach(t => tips.appendChild(el('li', null, t)));
      card.appendChild(tips);

      card.appendChild(el('div', 'signature-note', p.signature));
      wrap.appendChild(card);
    });
  }

  function showView(name) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + name).classList.add('active');
    document.querySelectorAll('.tab').forEach(t =>
      t.classList.toggle('active', t.dataset.view === name));
    window.scrollTo({ top: 0 });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tab').forEach(t => {
      t.addEventListener('click', () => showView(t.dataset.view));
    });
    renderStrokes();
    renderRules();
    renderPassages();
  });
})();
