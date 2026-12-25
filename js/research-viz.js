/**
 * Research & Interests illustrations.
 * The gallery controls playback of the conceptual slides independently of the hero.
 *
 * Every canvas is drawn in a shared 400 x 300 design space, so line widths, node
 * sizes and type match across areas. An illustration is set up when it nears the
 * viewport, runs only while visible, and keeps its own clock so it never jumps.
 */
(function () {
  "use strict";

  const W = 400;
  const H = 300;
  const TAU = Math.PI * 2;
  const LINE = 1.4;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let REDUCED = motion.matches;
  const COARSE = window.matchMedia("(pointer: coarse)").matches;

  /* ---------- shared helpers ---------- */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const ease = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
  /** 0 outside [a, d], 1 inside [b, c], eased between. */
  const span = (t, a, b, c, d) => ease((t - a) / (b - a)) * (1 - ease((t - c) / (d - c)));

  function seeded(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let pal = {};
  function readPalette() {
    const css = getComputedStyle(document.documentElement);
    const v = (n) => css.getPropertyValue(n).trim();
    pal = {
      teal: v("--accent"), sky: v("--accent-2"), violet: v("--accent-3"), amber: v("--accent-amber"),
      text: v("--text"), soft: v("--text-secondary"), muted: v("--text-muted"), bg: v("--bg-tinted")
    };
  }

  /** Mix two #rrggbb colours. */
  function mix(c1, c2, u) {
    const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const a = p(c1);
    const b = p(c2);
    return `rgb(${a.map((x, i) => Math.round(lerp(x, b[i], u))).join(",")})`;
  }

  function dot(c, x, y, r, color, alpha = 1) {
    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), 0, TAU);
    c.fill();
    c.globalAlpha = 1;
  }

  function line(c, x1, y1, x2, y2, color, alpha = 1, width = LINE) {
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
    c.globalAlpha = 1;
  }

  function stroke(c, color, alpha = 1, width = LINE) {
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
    c.globalAlpha = 1;
  }

  function fill(c, color, alpha = 1) {
    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.fill();
    c.globalAlpha = 1;
  }

  /** Text with a background-coloured halo so it stays legible over artwork. */
  function label(c, text, x, y, alpha = 1, align = "center", color = pal.text, size = 11.5) {
    if (alpha < 0.02) return;
    c.globalAlpha = alpha;
    c.font = `500 ${size}px "Space Grotesk", sans-serif`;
    c.textAlign = align;
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.strokeStyle = pal.bg;
    c.lineWidth = 4;
    c.strokeText(text, x, y);
    c.fillStyle = color;
    c.fillText(text, x, y);
    c.globalAlpha = 1;
  }

  const bez = (p, u) => {
    const m = 1 - u;
    const k = [m * m * m, 3 * m * m * u, 3 * m * u * u, u * u * u];
    return [0, 1].map((d) => p.reduce((s, q, i) => s + q[d] * k[i], 0));
  };
  const bezAngle = (p, u) => {
    const a = bez(p, clamp(u - 0.01));
    const b = bez(p, clamp(u + 0.01));
    return Math.atan2(b[1] - a[1], b[0] - a[0]);
  };
  const near = (ptr, x, y, r) => ptr.on && Math.hypot(ptr.x - x, ptr.y - y) < r;

  /* ==================================================================
     1. Genome -> interactome -> communities -> single cells -> expression
     ================================================================== */
  function systems() {
    const rand = seeded(20);
    const gauss = () => Math.sqrt(-2 * Math.log(Math.max(1e-4, rand()))) * Math.cos(TAU * rand());
    const K = 5;
    const PROT = 60;
    const centers = [[92, 82], [212, 62], [318, 112], [262, 218], [118, 212]];
    const umap = [[86, 104], [188, 72], [316, 86], [286, 212], [146, 216]];
    const names = ["Community 1", "Community 2", "Community 3", "Community 4", "Community 5"];
    const nodes = [];
    for (let i = 0; i < PROT; i++) {
      nodes.push({ k: i % K, x: 200 + gauss() * 75, y: 150 + gauss() * 50, deg: 0, ph: rand() * TAU });
    }
    const edges = [];
    for (let i = 0; i < PROT; i++) {
      for (let j = i + 1; j < PROT; j++) {
        const same = nodes[i].k === nodes[j].k;
        if (rand() < (same ? 0.36 : 0.014)) {
          edges.push([i, j, same]);
          nodes[i].deg++;
          nodes[j].deg++;
        }
      }
    }
    const layout = (key, iter, anchor) => {
      const p = nodes.map((n) => (anchor ? [centers[n.k][0] + gauss() * 14, centers[n.k][1] + gauss() * 12] : [n.x, n.y]));
      for (let s = 0; s < iter; s++) {
        const f = p.map(() => [0, 0]);
        for (let i = 0; i < PROT; i++) {
          for (let j = i + 1; j < PROT; j++) {
            const dx = p[i][0] - p[j][0];
            const dy = p[i][1] - p[j][1];
            const d2 = dx * dx + dy * dy + 6;
            if (anchor && nodes[i].k !== nodes[j].k) continue;
            const r = (anchor ? 26 : 34) / d2;
            f[i][0] += dx * r; f[i][1] += dy * r; f[j][0] -= dx * r; f[j][1] -= dy * r;
          }
          const c = anchor ? centers[nodes[i].k] : [200, 148];
          const g = anchor ? 0.09 : 0.075;
          f[i][0] += (c[0] - p[i][0]) * g * (anchor ? 1 : 0.7);
          f[i][1] += (c[1] - p[i][1]) * g * (anchor ? 1 : 1.5);
        }
        edges.forEach(([a, b, same]) => {
          const w = anchor ? (same ? 0.02 : 0) : 0.012;
          const dx = p[b][0] - p[a][0];
          const dy = p[b][1] - p[a][1];
          f[a][0] += dx * w; f[a][1] += dy * w; f[b][0] -= dx * w; f[b][1] -= dy * w;
        });
        p.forEach((q, i) => {
          q[0] = clamp(q[0] + clamp(f[i][0], -6, 6), 14, W - 14);
          q[1] = clamp(q[1] + clamp(f[i][1], -6, 6), 14, H - 32);
        });
      }
      if (anchor) {
        // Recentre each community on its anchor
        centers.forEach((ce, k) => {
          const own = p.filter((_, i) => nodes[i].k === k);
          const m = [0, 1].map((d) => own.reduce((sum, q) => sum + q[d], 0) / own.length - ce[d]);
          own.forEach((q) => { q[0] -= m[0]; q[1] -= m[1]; });
        });
      }
      nodes.forEach((n, i) => { n[key] = p[i]; });
    };
    layout("net", 160, false);
    layout("com", 110, true);
    // Each protein node seeds several cells in the embedding of its community
    const cells = [];
    nodes.forEach((n, i) => {
      for (let q = 0; q < 6; q++) {
        const c = umap[n.k];
        const bend = gauss();
        const x = c[0] + bend * 21;
        const y = c[1] + gauss() * 12 + bend * [6, -5, 9, -7, 5][n.k];
        const e = Math.exp(-(((x - 262) / 78) ** 2 + ((y - 190) / 62) ** 2));
        cells.push({ i, k: n.k, x, y, e: clamp(e + gauss() * 0.09), r: q ? 2.2 : 2.7, d: rand() });
      }
    });
    // The loop opens on a double helix whose 30 base pairs become the 60 network nodes
    const HELIX = 6.5;
    const CYCLE = 26 + HELIX;
    const stages = ["Genome sequence", "Interaction network", "Molecular communities", "Single-cell clusters", "Gene expression"];
    const cellTypes = ["Neurons", "Astrocytes", "Microglia", "Oligodendrocytes", "Endothelial"];
    const byX = nodes.map((_, i) => i).sort((a, b) => nodes[a].net[0] - nodes[b].net[0]);
    const slot = []; // node index -> [base pair, strand]
    byX.forEach((n, i) => { slot[n] = [i >> 1, i & 1]; });
    const helixAt = (n, t) => {
      const [pair, strand] = slot[n];
      const ph = pair * 0.37 - t * 0.9 + strand * Math.PI;
      return [26 + pair * 12, 144 + Math.sin(ph) * 58, Math.cos(ph)];
    };

    return {
      still: 9.5 + 6.5,
      draw(c, t, h, ptr) {
        const cols = [pal.teal, pal.sky, pal.violet, pal.amber, pal.soft];
        const u = (t % CYCLE) - HELIX;
        const helix = Math.max(1 - ease((u + 2.2) / 2.2), ease((u - 24.6) / 1.4));
        // back: 0..1 returns from cells to the start of the loop
        const back = ease((u - 23.2) / 2.8);
        const toCom = ease((u - 5) / 3) * (1 - back);
        const colour = ease((u - 6) / 2) * (1 - back);
        const toCell = ease((u - 11.5) / 3) * (1 - back);
        const expr = ease((u - 17.5) / 2) * (1 - ease((u - 22.4) / 1.4));
        const hx = nodes.map((_, i) => helixAt(i, t));
        const pos = nodes.map((n, i) => [
          lerp(lerp(n.net[0], n.com[0], toCom) + Math.cos(t * 0.5 + n.ph) * 1.6, hx[i][0], helix),
          lerp(lerp(n.net[1], n.com[1], toCom) + Math.sin(t * 0.45 + n.ph) * 1.6, hx[i][1], helix)
        ]);

        const hullA = toCom * (1 - toCell);
        if (hullA > 0.01) {
          centers.forEach((ce, k) => {
            c.beginPath();
            c.ellipse(ce[0], ce[1], 46, 40, 0, 0, TAU);
            fill(c, cols[k], 0.08 * hullA);
          });
        }

        let hot = -1;
        if (ptr.on && toCell < 0.4 && helix < 0.1) {
          let best = 26;
          pos.forEach((p, i) => {
            const d = Math.hypot(p[0] - ptr.x, p[1] - ptr.y);
            if (d < best) { best = d; hot = i; }
          });
        }
        const nb = new Set([hot]);
        edges.forEach(([a, b]) => { if (a === hot) nb.add(b); if (b === hot) nb.add(a); });

        if (helix > 0.01) {
          const scan = 26 + ((t * 0.16) % 1) * 348;
          c.globalAlpha = helix * 0.16;
          c.fillStyle = pal.teal;
          c.fillRect(scan - 15, 72, 30, 144);
          c.globalAlpha = 1;
          for (let q = 0; q < PROT; q += 2) {
            const a = pos[byX[q]];
            const b = pos[byX[q + 1]];
            const mx = (a[0] + b[0]) / 2;
            const my = (a[1] + b[1]) / 2;
            const lit = Math.abs(mx - scan) < 15;
            const pair = (q >> 1) % 2 ? [pal.violet, pal.amber] : [pal.teal, pal.sky];
            line(c, a[0], a[1], mx, my, pair[0], helix * (lit ? 1 : 0.5), lit ? 2 : LINE);
            line(c, mx, my, b[0], b[1], pair[1], helix * (lit ? 1 : 0.5), lit ? 2 : LINE);
          }
          [0, 1].forEach((s) => {
            c.beginPath();
            for (let q = s; q < PROT; q += 2) c[q > 1 ? "lineTo" : "moveTo"](...pos[byX[q]].slice(0, 2));
            stroke(c, s ? pal.sky : pal.teal, helix ** 4 * 0.9, 1.8);
          });
          label(c, "Motif scan", clamp(scan, 40, 360), 60, helix * h);
        }

        const netA = 1 - toCell;
        if (netA > 0.01) {
          edges.forEach(([a, b, same], i) => {
            const lit = a === hot || b === hot;
            const base = same ? 0.34 : lerp(0.34, 0.14, toCom);
            const col = lit ? pal.text : same ? mix(toHex(pal.muted), toHex(cols[nodes[a].k]), colour) : pal.muted;
            line(c, pos[a][0], pos[a][1], pos[b][0], pos[b][1], col, (lit ? 0.85 : base) * netA * (1 - helix), lit ? LINE : 1);
            if (i % 9 === 0 && !REDUCED) {
              const p = (t * 0.22 + i * 0.137) % 1;
              dot(c, lerp(pos[a][0], pos[b][0], p), lerp(pos[a][1], pos[b][1], p), 1.4, pal.text, 0.7 * netA * (1 - helix) * Math.sin(p * Math.PI));
            }
          });
          nodes.forEach((n, i) => {
            const dim = hot >= 0 && !nb.has(i) ? 0.35 : 1;
            dot(c, pos[i][0], pos[i][1], lerp(2.6 + Math.min(4, n.deg * 0.38), 3.1 + hx[i][2] * 1.2, helix), mix(toHex(pal.teal), toHex(cols[n.k]), colour), 0.95 * netA * dim);
          });
        }
        if (toCell > 0.01) {
          cells.forEach((q) => {
            const m = ease(toCell * 1.5 - q.d * 0.5);
            const x = lerp(pos[q.i][0], q.x, m);
            const y = lerp(pos[q.i][1], q.y, m);
            const e = mix(toHex(pal.muted), toHex(pal.amber), q.e);
            const col = expr > 0.98 ? e : expr < 0.02 ? cols[q.k] : mix(toHex(cols[q.k]), rgbHex(e), expr);
            dot(c, x, y, q.r, col, toCell * lerp(0.85, 0.45 + 0.5 * q.e, expr));
          });
          // Pseudotime path through the clusters
          const path = [umap[0], umap[1], umap[2], umap[3]];
          const pt = toCell * (1 - expr);
          c.beginPath();
          c.moveTo(...path[0]);
          c.bezierCurveTo(...path[1], ...path[2], ...path[3]);
          c.setLineDash([4, 5]);
          c.lineDashOffset = -t * 6;
          stroke(c, pal.soft, 0.4 * pt, 1.2);
          c.setLineDash([]);
          dot(c, ...bez(path, (t * 0.12) % 1), 3, pal.text, 0.9 * pt);
          umap.forEach((q, k) => label(c, cellTypes[k], q[0], q[1] - 30, h * pt));
          const ax = toCell * 0.7;
          line(c, 20, 262, 20, 236, pal.muted, ax, 1);
          line(c, 20, 262, 46, 262, pal.muted, ax, 1);
          if (expr > 0.02) {
            const g = c.createLinearGradient(330, 0, 384, 0);
            g.addColorStop(0, pal.muted);
            g.addColorStop(1, pal.amber);
            c.globalAlpha = expr;
            c.fillStyle = g;
            c.fillRect(330, 258, 54, 4);
            c.globalAlpha = 1;
            label(c, "low", 330, 248, expr * h, "left", pal.soft, 10.5);
            label(c, "high", 384, 248, expr * h, "right", pal.soft, 10.5);
          }
        }
        if (hot >= 0) label(c, `${nb.size - 1} interaction partners`, clamp(pos[hot][0], 66, 334), pos[hot][1] - 15, h);
        else if (hullA > 0.5) names.forEach((n, k) => { if (near(ptr, ...centers[k], 46)) label(c, n, centers[k][0], centers[k][1], h); });
        const s = helix > 0.5 ? 0 : back > 0.5 || u < 6 ? 1 : u < 12.5 ? 2 : u < 18 ? 3 : 4;
        label(c, stages[s], 200, 288, h, "center", pal.soft);
      }
    };
  }

  const probe = document.createElement("canvas").getContext("2d");
  const hexCache = {};
  /** Normalise any CSS colour to #rrggbb through the canvas parser. */
  function toHex(col) {
    if (!hexCache[col]) {
      probe.fillStyle = col;
      hexCache[col] = probe.fillStyle;
    }
    return hexCache[col];
  }
  const rgbHex = (rgb) => "#" + rgb.match(/\d+/g).map((n) => (+n).toString(16).padStart(2, "0")).join("");

  /* ==================================================================
     2. Neuron with axonal transport, and mitochondrial ultrastructure
     ================================================================== */
  function mito() {
    const soma = [74, 82];
    const axon = [[96, 88], [170, 118], [262, 34], [352, 74]];
    const dendrites = [
      [[60, 66], [44, 44], [40, 34], [28, 14], 5], [[42, 38], [52, 28], [60, 22], [64, 8], 2.6],
      [[54, 80], [36, 76], [24, 72], [8, 62], 4.6], [[30, 74], [24, 84], [16, 90], [8, 96], 2.4],
      [[62, 98], [52, 114], [44, 122], [32, 140], 4.8], [[46, 120], [40, 120], [26, 120], [14, 126], 2.4],
      [[82, 64], [90, 46], [96, 36], [112, 18], 4.8], [[96, 38], [92, 26], [88, 18], [90, 6], 2.4],
      [[78, 102], [84, 118], [88, 126], [92, 146], 4]
    ];
    const terminals = [
      [[352, 74], [364, 78], [372, 60], [386, 48]], [[352, 74], [366, 78], [376, 80], [390, 82]], [[352, 74], [362, 82], [368, 98], [382, 110]]
    ];
    const cargo = [
      { o: 0.02, v: 0.034, lane: -2.6 }, { o: 0.36, v: 0.029, lane: -2.6 }, { o: 0.7, v: 0.031, lane: -2.6 },
      { o: 0.18, v: -0.026, lane: 2.8 }, { o: 0.62, v: -0.03, lane: 2.8 }
    ];
    const M = { x: 212, y: 214, rx: 122, ry: 50, rot: -0.06 };
    // Half-height of a rounded-capsule profile at x
    const prof = (x, rx, ry) => ry * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / rx, 3.2)), 1 / 2.4);
    const cristae = [-88, -66, -44, -22, 0, 22, 44, 66, 88].map((x, i) => ({ x, top: i % 2 === 0, len: [0.96, 1.3, 1.36, 1.24, 1.42, 1.2, 1.38, 1.28, 0.98][i], ph: i * 1.7 }));

    function taper(c, p, w0, w1, color, alpha) {
      const L = [];
      const R = [];
      for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        const [x, y] = bez(p, u);
        const a = bezAngle(p, u) + Math.PI / 2;
        const w = lerp(w0, w1, u) / 2;
        L.push([x + Math.cos(a) * w, y + Math.sin(a) * w]);
        R.unshift([x - Math.cos(a) * w, y - Math.sin(a) * w]);
      }
      c.beginPath();
      L.concat(R).forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
      c.closePath();
      fill(c, color, alpha);
    }

    function innerPath(c, t) {
      const rx = M.rx - 6;
      const ry = M.ry - 6;
      const N = 160;
      const half = 3.4; // half-width of a crista
      const side = (dir) => {
        const pts = [];
        const list = cristae.filter((k) => k.top === (dir > 0));
        let i = 0;
        while (i <= N) {
          const x = lerp(-rx, rx, i / N) * dir;
          const y = -prof(x, rx, ry) * dir;
          const k = list.find((q) => Math.abs(q.x - x) <= half);
          if (k) {
            const edge = -prof(k.x, rx, ry) * dir;
            const len = ry * k.len * (1 + Math.sin(t * 0.7 + k.ph) * 0.05);
            const tip = edge + len * dir;
            const lean = Math.sin(t * 0.5 + k.ph) * 2.4;
            // narrow junction, wider lamella, rounded tip
            pts.push(["L", k.x - 1.5 * dir, edge]);
            pts.push(["C", k.x - half * dir, edge + 6 * dir, k.x + (lean - half) * dir, tip - 8 * dir, k.x + (lean - half) * dir, tip - 3 * dir]);
            pts.push(["C", k.x + (lean - half) * dir, tip + 1.6 * dir, k.x + (lean + half) * dir, tip + 1.6 * dir, k.x + (lean + half) * dir, tip - 3 * dir]);
            pts.push(["C", k.x + (lean + half) * dir, tip - 8 * dir, k.x + half * dir, edge + 6 * dir, k.x + 1.5 * dir, edge]);
            k.tip = [k.x + lean * dir, tip];
            k.edge = edge;
            while (i <= N && Math.abs(lerp(-rx, rx, i / N) * dir - k.x) <= half) i++;
          } else {
            pts.push(["L", x, y]);
            i++;
          }
        }
        return pts;
      };
      c.beginPath();
      side(1).concat(side(-1)).forEach((p, i) => {
        if (i === 0) c.moveTo(p[1], p[2]);
        else if (p[0] === "L") c.lineTo(p[1], p[2]);
        else c.bezierCurveTo(p[1], p[2], p[3], p[4], p[5], p[6]);
      });
      c.closePath();
    }

    function outer(c, grow = 0) {
      c.beginPath();
      for (let i = 0; i <= 120; i++) {
        const a = (i / 120) * TAU;
        const x = -Math.cos(a) * (M.rx + grow);
        const y = -Math.sign(Math.sin(a)) * prof(x, M.rx + grow, M.ry + grow);
        if (i) c.lineTo(x, y);
        else c.moveTo(x, y);
      }
      c.closePath();
    }

    return {
      still: 6,
      draw(c, t, h, ptr) {
        // Neuron
        dendrites.forEach((d) => taper(c, d.slice(0, 4), d[4], 1, pal.sky, 0.55));
        terminals.forEach((p) => {
          taper(c, p, 4, 2, pal.sky, 0.5);
          dot(c, p[3][0], p[3][1], 4.4, pal.sky, 0.75);
        });
        taper(c, axon, 17, 12, pal.sky, 0.2);
        c.beginPath();
        for (let i = 0; i <= 30; i++) {
          const a = (i / 30) * TAU;
          const r = 24 + Math.cos(a * 3 + 0.6) * 2.2 + Math.cos(a * 5) * 1.2;
          c[i ? "lineTo" : "moveTo"](soma[0] + Math.cos(a) * r * 1.06, soma[1] + Math.sin(a) * r * 0.94);
        }
        fill(c, pal.sky, 0.5);
        dot(c, soma[0] - 2, soma[1], 10, pal.bg, 0.55);
        dot(c, soma[0] + 1, soma[1] - 2, 3, pal.sky, 0.9);
        // Microtubule tracks
        [-2.6, 2.8].forEach((o) => {
          c.beginPath();
          for (let i = 0; i <= 40; i++) {
            const [x, y] = bez(axon, i / 40);
            const a = bezAngle(axon, i / 40) + Math.PI / 2;
            c[i ? "lineTo" : "moveTo"](x + Math.cos(a) * o, y + Math.sin(a) * o);
          }
          c.setLineDash([5, 3]);
          stroke(c, pal.muted, 0.45, 0.8);
          c.setLineDash([]);
        });
        cargo.forEach((m) => {
          const u = (((m.o + m.v * t) % 1) + 1) % 1;
          const [x, y] = bez(axon, u);
          const a = bezAngle(axon, u);
          const fade = Math.min(1, u * 12, (1 - u) * 12);
          c.save();
          c.translate(x - Math.sin(a) * m.lane, y + Math.cos(a) * m.lane);
          c.rotate(a);
          c.beginPath();
          c.roundRect(-9, -3.4, 18, 6.8, 3.4);
          fill(c, pal.bg, fade);
          fill(c, m.v > 0 ? pal.teal : pal.amber, 0.55 * fade);
          stroke(c, m.v > 0 ? pal.teal : pal.amber, fade, 1.1);
          c.beginPath();
          for (let i = 0; i < 7; i++) c[i ? "lineTo" : "moveTo"](-6 + i * 2, i % 2 ? 1.8 : -1.8);
          stroke(c, pal.bg, 0.75 * fade, 0.9);
          c.restore();
        });

        // Magnification guides
        const [gx, gy] = bez(axon, 0.5);
        c.setLineDash([2, 4]);
        line(c, gx - 11, gy + 8, 108, 180, pal.muted, 0.5, 1);
        line(c, gx + 11, gy + 8, 316, 172, pal.muted, 0.5, 1);
        c.setLineDash([]);

        // Ultrastructure
        c.save();
        c.translate(M.x, M.y);
        c.rotate(M.rot);
        outer(c);
        fill(c, pal.teal, 0.1);
        stroke(c, pal.teal, 0.95, 1.8);
        innerPath(c, t);
        fill(c, pal.teal, 0.2);
        stroke(c, pal.teal, 0.85, LINE);
        // ATP synthase along cristae tips, revealed on interaction
        cristae.forEach((k) => {
          const d = k.top ? 1 : -1;
          for (let i = 0; i < 4; i++) {
            const y = k.tip[1] - (4 + i * 8) * d;
            [-1, 1].forEach((s) => dot(c, k.tip[0] + s * 4.8, y, 1.5, pal.amber, 0.3 + 0.7 * h));
          }
        });
        c.restore();
        // ER tubule at a contact site
        const er = [[250, 154], [292, 148], [330, 160], [372, 206]];
        [-3, 3].forEach((o) => {
          c.beginPath();
          for (let i = 0; i <= 30; i++) {
            const [x, y] = bez(er, i / 30);
            const wob = Math.sin(i * 0.55 + t * 0.6) * 1.2;
            const a = bezAngle(er, i / 30) + Math.PI / 2;
            c[i ? "lineTo" : "moveTo"](x + Math.cos(a) * (o + wob), y + Math.sin(a) * (o + wob));
          }
          stroke(c, pal.violet, 0.75);
        });
        [0.3, 0.38, 0.46, 0.54].forEach((u) => {
          const [x, y] = bez(er, u);
          const a = bezAngle(er, u) + Math.PI / 2;
          line(c, x + Math.cos(a) * 4, y + Math.sin(a) * 4, x + Math.cos(a) * 9, y + Math.sin(a) * 9, pal.violet, 0.8, 1.1);
        });

        label(c, "Mitochondrial transport", 236, 26, h);
        label(c, "Neuron", 142, 66, h, "center");
        label(c, "Cristae", 188, 214, h * (near(ptr, 212, 214, 60) || !ptr.on ? 1 : 0.8));
        label(c, "Matrix", 266, 226, h);
        label(c, "Outer membrane", 100, 276, h);
        label(c, "ER contact site", 340, 142, h);
        label(c, "ATP synthase", 296, 276, h, "center", pal.amber);
      }
    };
  }

  /* ==================================================================
     4. Screen -> molecular graph -> analogues -> evaluation
        Molecules are aspirin and other long-known salicylates.
     ================================================================== */
  function drug() {
    const s3 = Math.sqrt(3) / 2;
    const ring = [[0, -1], [s3, -0.5], [s3, 0.5], [0, 1], [-s3, 0.5], [-s3, -0.5]].map(([x, y]) => ({ x, y, e: "" }));
    const ringB = [[0, 1, 2], [1, 2, 1], [2, 3, 2], [3, 4, 1], [4, 5, 2], [5, 0, 1]];
    const at = (x, y, e = "", hot = false) => ({ x, y, e, hot });
    // Atoms 6-8: carbonyl carbon, =O, and the acid/amide/ester group
    const mols = [
      { name: "Aspirin", a: [...ring, at(0, -2), at(-s3, -2.5, "O"), at(s3, -2.5, "OH"), at(2 * s3, -1, "O"), at(3 * s3, -0.5), at(3 * s3, 0.5, "O"), at(4 * s3, -1)],
        b: [...ringB, [0, 6, 1], [6, 7, 2], [6, 8, 1], [1, 9, 1], [9, 10, 1], [10, 11, 2], [10, 12, 1]] },
      { name: "Salicylic acid", a: [...ring, at(0, -2), at(-s3, -2.5, "O"), at(s3, -2.5, "OH"), at(2 * s3, -1, "OH", true)], b: [...ringB, [0, 6, 1], [6, 7, 2], [6, 8, 1], [1, 9, 1]] },
      { name: "Salicylamide", a: [...ring, at(0, -2), at(-s3, -2.5, "O"), at(s3, -2.5, "NH₂", true), at(2 * s3, -1, "OH")], b: [...ringB, [0, 6, 1], [6, 7, 2], [6, 8, 1], [1, 9, 1]] },
      { name: "Methyl salicylate", a: [...ring, at(0, -2), at(-s3, -2.5, "O"), at(s3, -2.5, "O"), at(2 * s3, -1, "OH"), at(s3, -3.5, "", true)], b: [...ringB, [0, 6, 1], [6, 7, 2], [6, 8, 1], [1, 9, 1], [8, 10, 1]] }
    ];

    /** graph: 0 = skeletal formula, 1 = atom/bond graph. grow: 0..1 build-up. */
    function molecule(c, m, cx, cy, s, graph, grow, alpha, t) {
      const P = m.a.map((q) => [cx + q.x * s, cy + q.y * s]);
      m.b.forEach(([i, j, o], bi) => {
        const g = clamp(grow * m.b.length - bi);
        if (g <= 0) return;
        let [x1, y1] = P[i];
        let [x2, y2] = P[j];
        const L = Math.hypot(x2 - x1, y2 - y1);
        const ux = (x2 - x1) / L;
        const uy = (y2 - y1) / L;
        // Leave room for heteroatom letters
        const gap = Math.max(0, 6.2 * (1 - graph));
        if (m.a[i].e) { x1 += ux * gap; y1 += uy * gap; }
        if (m.a[j].e) { x2 -= ux * gap; y2 -= uy * gap; }
        x2 = lerp(x1, x2, g);
        y2 = lerp(y1, y2, g);
        const col = m.a[j].hot ? pal.amber : pal.text;
        line(c, x1, y1, x2, y2, col, alpha);
        if (o === 2 && graph < 1) {
          const inward = i < 6 && j < 6;
          let nx = -uy;
          let ny = ux;
          if (inward && (cx - (x1 + x2) / 2) * nx + (cy - (y1 + y2) / 2) * ny < 0) { nx = -nx; ny = -ny; }
          const k = inward ? s * 0.14 : 0;
          line(c, x1 + nx * 2.8 + ux * k, y1 + ny * 2.8 + uy * k, x2 + nx * 2.8 - ux * k, y2 + ny * 2.8 - uy * k, col, alpha * (1 - graph));
        }
        if (graph > 0.05) {
          const p = (t * 0.45 + bi * 0.21) % 1;
          dot(c, lerp(x1, x2, p), lerp(y1, y2, p), 1.5, pal.text, alpha * graph * Math.sin(p * Math.PI));
        }
      });
      m.a.forEach((q, i) => {
        const seen = i < 1 || m.b.some((b, bi) => b[1] === i && grow * m.b.length - bi > 0.8);
        if (!seen) return;
        const col = q.hot ? pal.amber : q.e.startsWith("O") ? pal.violet : q.e ? pal.sky : pal.teal;
        if (graph > 0.02) {
          dot(c, P[i][0], P[i][1], 4.2 * graph, pal.bg, alpha);
          dot(c, P[i][0], P[i][1], 4.2 * graph, col, alpha);
        }
        if (q.e && graph < 0.98) {
          c.globalAlpha = alpha * (1 - graph);
          c.fillStyle = q.hot ? pal.amber : pal.violet;
          c.font = `600 ${Math.max(9.6, s * 0.56)}px "Space Grotesk", sans-serif`;
          c.textBaseline = "middle";
          c.textAlign = q.e.length > 1 ? "left" : "center";
          c.fillText(q.e, P[i][0] - (q.e.length > 1 ? s * 0.2 : 0), P[i][1] + 0.5);
          c.globalAlpha = 1;
        }
      });
    }

    const rand = seeded(8);
    const wells = [];
    for (let r = 0; r < 8; r++) for (let q = 0; q < 12; q++) wells.push({ r, q, v: rand() < 0.1 ? 0.75 + rand() * 0.25 : rand() * 0.3 });
    const cand = Array.from({ length: 26 }, (_, i) => {
      const g = i / 25;
      return { x: clamp(0.12 + g * 0.66 + (rand() - 0.5) * 0.24, 0.05, 0.95), y: clamp(0.1 + g * 0.66 + (rand() - 0.5) * 0.3, 0.05, 0.93), g };
    });
    const best = cand.reduce((a, b) => (a.x + a.y > b.x + b.y ? a : b));
    const kg = [[0, 0, "c"], [-22, -13, "s"], [21, -15, "s"], [25, 12, "d"], [-3, 25, "s"], [-25, 13, "d"]];
    const kgE = [[0, 1], [0, 2], [0, 4], [2, 3], [4, 3], [1, 5], [4, 5]];
    const quad = [[84, 74], [316, 82], [316, 224], [84, 224]];
    const arrows = [
      [[158, 46], [190, 34], [214, 34], [246, 46]], [[374, 136], [382, 146], [382, 156], [374, 166]],
      [[246, 262], [214, 272], [190, 272], [158, 262]], [[20, 164], [12, 154], [12, 144], [20, 132]]
    ];
    const names = ["Experimental screen", "Molecular graph", "Structural analogues", "Computational evaluation"];
    const nameAt = [[84, 14], [316, 14], [316, 290], [84, 290]];
    const CYCLE = 24;

    return {
      still: 15,
      draw(c, t, h, ptr) {
        const u = (t % CYCLE) / 6; // one unit per stage
        const hover = ptr.on ? (ptr.y < 150 ? 0 : 3) + (ptr.x < 200 ? 0 : ptr.y < 150 ? 1 : -1) : -1;
        const on = [0, 1, 2, 3].map((i) => {
          const d = Math.min(Math.abs(u - i - 0.5), 4 - Math.abs(u - i - 0.5));
          return lerp(0.72, 1, Math.max(1 - ease((d - 0.4) / 0.4), hover === i ? h : 0));
        });

        // Plate
        c.beginPath();
        c.roundRect(24, 34, 122, 84, 5);
        stroke(c, pal.muted, 0.8 * on[0]);
        const scan = ((t * 0.14) % 1.3) * 13;
        wells.forEach((w) => {
          const x = 34 + w.q * 9.3;
          const y = 43.5 + w.r * 9.4;
          const d = scan - w.q;
          const lit = d > 0 ? Math.exp(-d * 0.1) : 0.25;
          c.beginPath();
          c.arc(x, y, 3.3, 0, TAU);
          stroke(c, pal.muted, 0.45 * on[0], 0.8);
          dot(c, x, y, 3, w.v > 0.5 ? pal.amber : pal.teal, on[0] * w.v * lit);
        });
        line(c, 34 + Math.min(scan, 11.4) * 9.3, 37, 34 + Math.min(scan, 11.4) * 9.3, 115, pal.teal, 0.6 * on[0] * (1 - ease((scan - 11.4) / 1)), 1);

        // Molecule <-> graph
        const g = hover === 1 ? h : span(u, 1.2, 1.5, 2.1, 2.5);
        molecule(c, mols[0], 294, 98, 19, g, 1, on[1], t);

        // Analogues, built one after another from the shared scaffold
        [[252, 0], [308, 1], [364, 2]].forEach(([x, i]) => {
          const start = 2.05 + i * 0.22;
          const grow = u >= start ? clamp((u - start) / 0.45) : u < 1.8 ? 1 : 1;
          const fade = u >= 1.8 && u < start ? 1 - ease((u - 1.8) / 0.22) : 1;
          molecule(c, mols[i + 1], x - 4, 238, 12.8, 0, grow, on[2] * fade, t);
        });

        // Evaluation landscape
        const ox = 34;
        const oy = 262;
        line(c, ox, oy, ox, 178, pal.muted, 0.8 * on[3]);
        line(c, ox, oy, 146, oy, pal.muted, 0.8 * on[3]);
        const prog = u >= 2.9 ? clamp((u - 2.9) / 0.8) : 1 ;
        const px = (q) => [ox + q.x * 108, oy - q.y * 80];
        cand.forEach((q) => {
          const a = u < 2.9 && u > 2.55 ? 1 - ease((u - 2.55) / 0.35) : ease((prog - q.g * 0.85) / 0.12);
          dot(c, ...px(q), 2.6, mix(toHex(pal.sky), toHex(pal.teal), q.g), a * on[3] * 0.9);
        });
        const [bx, by] = px(best);
        const ba = u < 2.9 && u > 2.55 ? 1 - ease((u - 2.55) / 0.35) : ease((prog - 0.9) / 0.1);
        dot(c, bx, by, 3.4, pal.amber, ba * on[3]);
        c.beginPath();
        c.arc(bx, by, 6.6 + Math.sin(t * 1.6) * 0.6, 0, TAU);
        stroke(c, pal.amber, ba * on[3], 1.1);

        // Loop
        arrows.forEach((p, i) => {
          c.beginPath();
          c.moveTo(...p[0]);
          c.bezierCurveTo(...p[1], ...p[2], ...p[3]);
          stroke(c, pal.muted, 0.6);
          const a = bezAngle(p, 1);
          c.beginPath();
          c.moveTo(p[3][0] - Math.cos(a - 0.5) * 7, p[3][1] - Math.sin(a - 0.5) * 7);
          c.lineTo(...p[3]);
          c.lineTo(p[3][0] - Math.cos(a + 0.5) * 7, p[3][1] - Math.sin(a + 0.5) * 7);
          stroke(c, pal.muted, 0.6);
          const f = (u - i - 0.72) / 0.28;
          if (f > 0 && f < 1) dot(c, ...bez(p, ease(f)), 2.6, pal.teal);
        });

        // Knowledge graph: circle = compound, square = protein, diamond = disease
        const K = kg.map(([x, y], i) => [196 + x + Math.cos(t * 0.5 + i) * 1.2, 150 + y + Math.sin(t * 0.6 + i * 2) * 1.2]);
        kgE.forEach(([a, b], i) => {
          line(c, ...K[a], ...K[b], pal.muted, 0.6, 1);
          const p = (t * 0.25 + i * 0.3) % 1;
          dot(c, lerp(K[a][0], K[b][0], p), lerp(K[a][1], K[b][1], p), 1.3, pal.text, 0.7 * Math.sin(p * Math.PI));
        });
        K.forEach(([x, y], i) => {
          const k = kg[i][2];
          if (k === "c") dot(c, x, y, 5, pal.teal);
          else {
            c.save();
            c.translate(x, y);
            if (k === "d") c.rotate(Math.PI / 4);
            c.beginPath();
            c.rect(-3.6, -3.6, 7.2, 7.2);
            fill(c, k === "d" ? pal.amber : pal.violet);
            c.restore();
          }
        });

        nameAt.forEach(([x, y], i) => label(c, names[i], x, y, h));
        label(c, "Knowledge graph", 196, 192, h, "center", pal.soft);
      }
    };
  }

  /* ==================================================================
     5. MRI segmentation with EEG and ECG traces
     ================================================================== */
  function medical() {
    const SLICES = 8;
    const TW = 360;
    const TH = 428;
    const box = { x: 4, y: 24, w: 212, h: 252 };
    const load = (src) => { const i = new Image(); i.src = src; return i; };
    const t1 = load("assets/research/mri-t1.webp");
    const seg = load("assets/research/mri-seg.webp");
    [t1, seg].forEach((i) => { i.onload = () => redrawStill(); });
    const rand = seeded(5);
    const phases = Array.from({ length: 24 }, () => rand() * TAU);

    // Simulated signals
    const eeg = (ch, x) => {
      const p = phases.slice(ch * 5);
      const alpha = Math.sin(x * TAU * 9.6 + p[0]) * (0.55 + 0.45 * Math.sin(x * TAU * 0.45 + p[1]));
      return alpha * [0.35, 0.6, 1][ch] + 0.45 * Math.sin(x * TAU * 5.1 + p[2]) + 0.24 * Math.sin(x * TAU * 17.3 + p[3]) + 0.35 * Math.sin(x * TAU * 1.7 + p[4]);
    };
    // P, Q, R, S and T waves as Gaussians: [centre s, width s, amplitude]
    const waves = [[0.18, 0.025, 0.13], [0.268, 0.009, -0.12], [0.3, 0.011, 1], [0.334, 0.011, -0.26], [0.53, 0.045, 0.28]];
    const ecg = (x) => { const b = x % 0.86; return waves.reduce((s, [m, w, a]) => s + a * Math.exp(-(((b - m) / w) ** 2) / 2), 0); };
    const names = ["White matter", "Grey matter", "CSF"];

    return {
      still: 5.6,
      draw(c, t, h, ptr) {
        const overImg = ptr.on && ptr.x < box.x + box.w;
        const CY = 9;
        const n = Math.floor(t / CY);
        const u = t % CY;
        const order = [3, 4, 2, 5, 1, 6];
        let slice = order[n % order.length];
        let prev = order[(n + order.length - 1) % order.length];
        let sweep = ease((u - 1.2) / 4);
        let segA = 1 - ease((u - 8) / 0.9);
        let swap = n ? ease(u / 0.9) : 1;
        if (overImg) {
          slice = prev = clamp(Math.floor(((ptr.y - box.y) / box.h) * SLICES), 0, SLICES - 1);
          sweep = segA = swap = 1;
        }
        const img = (im, s, a) => {
          if (!im.complete || !im.naturalWidth || a <= 0) return;
          c.globalAlpha = a;
          c.drawImage(im, s * TW, 0, TW, TH, box.x, box.y, box.w, box.h);
          c.globalAlpha = 1;
        };
        if (swap < 1) img(t1, prev, 1 - swap);
        img(t1, slice, swap);
        const y = box.y + 8 + sweep * (box.h - 16);
        c.save();
        c.beginPath();
        c.rect(box.x, box.y, box.w, y - box.y);
        c.clip();
        img(seg, slice, segA);
        c.restore();
        if (sweep > 0 && sweep < 1) line(c, box.x + 14, y, box.x + box.w - 14, y, pal.teal, 0.9 * Math.min(1, sweep * 8, (1 - sweep) * 8));

        // Traces scroll left at a constant paper speed
        const X0 = 232;
        const X1 = 392;
        const trace = (y0, amp, f, color, width) => {
          c.beginPath();
          for (let x = X0; x <= X1; x += 0.75) c[x > X0 ? "lineTo" : "moveTo"](x, y0 - f(t * 0.5 + (x - X0) / 82) * amp);
          stroke(c, color, 0.95, width);
          dot(c, X1, y0 - f(t * 0.5 + (X1 - X0) / 82) * amp, 2.4, color);
        };
        [0, 1, 2].forEach((ch) => trace(58 + ch * 42, 10.5, (x) => eeg(ch, x), [pal.teal, pal.sky, pal.violet][ch], 1.1));
        line(c, X0, 184, X1, 184, pal.muted, 0.25, 1);
        trace(246, 42, ecg, pal.amber, LINE);
        label(c, "EEG", X0, 28, h, "left", pal.soft);
        label(c, "ECG", X0, 196, h, "left", pal.soft);
        label(c, overImg ? `Axial slice ${slice + 1} of ${SLICES}` : "MRI segmentation", 110, 12, h, "center", pal.soft);
        const fixed = ["#2dd4bf", "#38bdf8", "#fbbf24"]; // matches the baked overlay
        [10, 96, 176].forEach((x, i) => {
          dot(c, x, 288, 3, fixed[i], h);
          label(c, names[i], x + 7, 288, h, "left", pal.soft, 10.5);
        });
      }
    };
  }

  /* ==================================================================
     6. Agents, databases, workflow and a laboratory robot
     ================================================================== */
  function agents() {
    const A = [
      { x: 200, y: 122, r: 15, n: "Orchestrator" }, { x: 138, y: 78, r: 11, n: "Literature" }, { x: 262, y: 78, r: 11, n: "Analysis" },
      { x: 138, y: 172, r: 11, n: "Hypothesis" }, { x: 262, y: 172, r: 11, n: "Experiment" }
    ];
    const DB = [[48, 50], [48, 104]];
    const dag = [[322, 36], [350, 20], [350, 52], [378, 36]];
    const dagE = [[0, 1], [0, 2], [1, 3], [2, 3]];
    const base = [322, 262];
    const plates = [[270, 262], [374, 262]];
    // Message route for one full cycle: [from, to, start, end] in seconds
    const P = { db0: DB[0], db1: DB[1], dag: dag[0], dagOut: dag[3], arm: [322, 226], chart: [84, 236] };
    const ax = (i) => [A[i].x, A[i].y];
    const route = [
      [ax(0), ax(1), 0, 1.2], [ax(1), P.db0, 1.2, 2.4], [ax(1), P.db1, 1.4, 2.6], [P.db0, ax(1), 2.8, 4], [P.db1, ax(1), 3, 4.2],
      [ax(1), ax(3), 4.3, 5.5], [ax(1), ax(0), 4.3, 5.3], [ax(3), ax(0), 5.6, 6.7], [ax(0), ax(2), 6.8, 7.9], [ax(2), P.dag, 7.9, 9],
      [P.dagOut, ax(2), 12, 13.2], [ax(2), ax(0), 13.2, 14.2], [ax(0), ax(4), 14.2, 15.3], [ax(4), P.arm, 15.3, 16.3],
      [P.arm, ax(4), 21, 22], [ax(4), ax(3), 22, 23.2], [ax(3), P.chart, 23.2, 24.4]
    ];
    const links = [[ax(0), ax(1)], [ax(0), ax(2)], [ax(0), ax(3)], [ax(0), ax(4)], [ax(1), ax(3)], [ax(2), ax(4)], [ax(3), ax(4)], [ax(1), P.db0], [ax(1), P.db1], [ax(2), P.dag], [ax(4), P.arm], [ax(3), P.chart]];
    const CYCLE = 26;
    const bars = [0.35, 0.6, 0.45, 0.85, 0.7];
    // Tip of the robot arm over time: pick from the left plate, dispense on the right
    // Passing over the base at full reach lets the elbow change sides smoothly.
    const HOME = [358, 192];
    const TOP = [322, 166];
    const keys = [[0, ...HOME], [16, ...HOME], [16.8, ...TOP], [17.6, 270, 214], [18.1, 270, 238], [18.6, 270, 214], [19.3, ...TOP], [20, 374, 214], [20.5, 374, 238], [21, 374, 214], [21.8, ...HOME], [CYCLE, ...HOME]];
    function tipAt(u) {
      let i = 0;
      while (i < keys.length - 2 && u > keys[i + 1][0]) i++;
      const k = ease((u - keys[i][0]) / (keys[i + 1][0] - keys[i][0]));
      return [lerp(keys[i][1], keys[i + 1][1], k), lerp(keys[i][2], keys[i + 1][2], k)];
    }

    return {
      still: 20.5,
      draw(c, t, h, ptr) {
        const u = t % CYCLE;
        let hot = -1;
        A.forEach((a, i) => { if (near(ptr, a.x, a.y, 24)) hot = i; });
        const isHot = (l) => hot >= 0 && l.some((p) => p[0] === A[hot].x && p[1] === A[hot].y);
        links.forEach((l) => line(c, ...l[0], ...l[1], isHot(l) ? pal.teal : pal.muted, isHot(l) ? 0.9 : 0.38, isHot(l) ? LINE : 1.1));

        // Lab-in-the-loop cycle: literature, analysis, experiment, hypothesis
        const orbit = [200, 125, 88, 66.5];
        c.beginPath();
        c.ellipse(...orbit, 0, 0, TAU);
        c.setLineDash([6, 7]);
        c.lineDashOffset = -t * 9;
        stroke(c, pal.teal, 0.55, 1.2);
        c.setLineDash([]);
        for (let k = 0; k < 3; k++) {
          const a = t * 0.32 + (k * TAU) / 3;
          dot(c, orbit[0] + Math.cos(a) * orbit[2], orbit[1] + Math.sin(a) * orbit[3], 2.6, [pal.teal, pal.sky, pal.violet][k]);
        }

        // Messages
        const act = A.map(() => 0);
        route.forEach(([a, b, s, e]) => {
          A.forEach((g, i) => { if (b[0] === g.x && b[1] === g.y) act[i] = Math.max(act[i], span(u, e - 0.2, e, e + 0.3, e + 1.2)); });
          const f = (u - s) / (e - s);
          if (f <= 0 || f >= 1) return;
          for (let k = 0; k < 3; k++) {
            const q = ease(f - k * 0.035);
            dot(c, lerp(a[0], b[0], q), lerp(a[1], b[1], q), 3 - k * 0.7, pal.teal, (1 - k * 0.3) * Math.min(1, f * 6, (1 - f) * 6));
          }
        });

        // Agents
        A.forEach((a, i) => {
          const col = i === 0 ? pal.teal : [pal.sky, pal.violet, pal.sky, pal.violet][i - 1];
          c.beginPath();
          for (let k = 0; k < 6; k++) {
            const g = (k / 6) * TAU + Math.PI / 6;
            c[k ? "lineTo" : "moveTo"](a.x + Math.cos(g) * a.r, a.y + Math.sin(g) * a.r);
          }
          c.closePath();
          fill(c, pal.bg);
          fill(c, col, 0.16 + 0.34 * act[i]);
          stroke(c, col, 1, LINE);
          // inner "reasoning" network
          const r = a.r * 0.4;
          const spin = REDUCED ? 0 : t * 0.35 * (i % 2 ? -1 : 1);
          const pts = [0, 1, 2].map((k) => [a.x + Math.cos(spin + (k * TAU) / 3) * r, a.y + Math.sin(spin + (k * TAU) / 3) * r]);
          pts.forEach((p, k) => { line(c, ...p, ...pts[(k + 1) % 3], col, 0.8, 1); });
          pts.forEach((p) => dot(c, ...p, a.r * 0.13, col));
        });

        // Databases
        DB.forEach(([x, y], i) => {
          const q = span(u, 2.3 + i * 0.2, 2.5 + i * 0.2, 3 + i * 0.2, 3.6 + i * 0.2);
          c.beginPath();
          c.moveTo(x - 16, y - 13);
          c.lineTo(x - 16, y + 13);
          c.ellipse(x, y + 13, 16, 5, 0, Math.PI, 0, true);
          c.lineTo(x + 16, y - 13);
          c.ellipse(x, y - 13, 16, 5, 0, 0, Math.PI, true);
          fill(c, pal.bg);
          fill(c, pal.sky, 0.14 + 0.3 * q);
          [-13, -4, 5, 13].forEach((o, k) => {
            c.beginPath();
            c.ellipse(x, y + o, 16, 5, 0, 0, k ? Math.PI : TAU);
            stroke(c, pal.sky, k === 0 || k === 3 ? 1 : 0.55, k === 0 || k === 3 ? LINE : 1);
          });
          line(c, x - 16, y - 13, x - 16, y + 13, pal.sky);
          line(c, x + 16, y - 13, x + 16, y + 13, pal.sky);
        });

        // Analysis workflow: steps complete in order
        const step = [9, 9.8, 10.2, 11.2];
        dagE.forEach(([a, b]) => line(c, ...dag[a], ...dag[b], pal.muted, 0.7, 1.1));
        dag.forEach(([x, y], i) => {
          const done = span(u, step[i], step[i] + 0.5, 15, 16.5);
          c.beginPath();
          c.roundRect(x - 8, y - 6, 16, 12, 3);
          fill(c, pal.bg);
          fill(c, pal.violet, 0.12 + 0.75 * done);
          stroke(c, pal.violet);
        });

        // Results chart
        line(c, 50, 262, 50, 214, pal.muted, 0.8);
        line(c, 50, 262, 118, 262, pal.muted, 0.8);
        const grow = u >= 24.2 ? ease((u - 24.2) / 1.6) : 1;
        const clear = u >= 23 && u < 24.2 ? 1 - ease((u - 23) / 1) : 1;
        bars.forEach((b, i) => {
          c.beginPath();
          c.rect(56 + i * 12, 262 - b * 44 * grow, 8, b * 44 * grow);
          fill(c, i === 3 ? pal.amber : pal.teal, 0.75 * clear);
        });

        // Robot arm: two-link inverse kinematics, elbow up
        line(c, 250, 270, 394, 270, pal.muted, 0.7);
        plates.forEach(([x, y], i) => {
          c.beginPath();
          c.roundRect(x - 17, y - 7, 34, 14, 2);
          fill(c, pal.bg);
          stroke(c, pal.muted, 0.9, 1.1);
          for (let k = 0; k < 5; k++) dot(c, x - 11 + k * 5.5, y - 1, 1.7, i ? pal.amber : pal.sky, i ? (k === 2 ? 0.25 + 0.75 * span(u, 20.3, 20.7, 24.5, 26) : 0.35) : 0.75);
        });
        const [tx, ty0] = tipAt(u);
        const wx = tx;
        const wy = ty0 - 14; // wrist sits above the pipette tip
        const sh = [base[0], base[1] - 18];
        const L1 = 46;
        const L2 = 46;
        const dx = wx - sh[0];
        const dy = wy - sh[1];
        const D = clamp(Math.hypot(dx, dy), 8, L1 + L2 - 0.5);
        const bend = Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1));
        const ang = Math.atan2(dy, dx) + bend * lerp(1, -1, ease((dx + 7) / 14)); // elbow stays above the bench
        const el = [sh[0] + Math.cos(ang) * L1, sh[1] + Math.sin(ang) * L1];
        const la = Math.atan2(wy - el[1], wx - el[0]);
        const wr = [el[0] + Math.cos(la) * L2, el[1] + Math.sin(la) * L2];
        c.beginPath();
        c.roundRect(base[0] - 12, base[1] - 10, 24, 18, 3);
        fill(c, pal.bg);
        fill(c, pal.soft, 0.25);
        stroke(c, pal.soft);
        line(c, base[0], base[1] - 10, ...sh, pal.soft, 1, 7);
        c.lineCap = "round";
        line(c, ...sh, ...el, pal.soft, 1, 6);
        line(c, ...el, ...wr, pal.soft, 1, 4.6);
        c.lineCap = "butt";
        [sh, el, wr].forEach((p, i) => { dot(c, ...p, 5 - i * 0.7, pal.bg); dot(c, ...p, 3 - i * 0.5, pal.teal); });
        line(c, wr[0], wr[1] + 3, wr[0], wr[1] + 9, pal.soft, 1, 4);
        line(c, wr[0], wr[1] + 9, wr[0], wr[1] + 15, pal.teal, 1, 1.6);

        A.forEach((a, i) => label(c, a.n, a.x, i === 0 ? a.y + 25 : a.y < 122 ? a.y - 20 : a.y + 20, hot >= 0 && hot !== i ? h * 0.45 : h));
        label(c, "Lab-in-the-loop", 200, 207, h, "center", pal.teal);
        label(c, "Databases", 48, 136, h, "center", pal.soft);
        label(c, "Workflow", 350, 72, h, "center", pal.soft);
        label(c, "Robotic experiment", 322, 286, h, "center", pal.soft);
        label(c, "Results", 84, 278, h, "center", pal.soft);
      }
    };
  }

  /* ==================================================================
     3. Protein complex (3Dmol.js): barnase-barstar, PDB 1BRS
     ================================================================== */
  // Polar contacts under 3.3 A between the two chains, measured from 1BRS
  const HBONDS = [
    [[28.301, 44.689, 7.816], [30.954, 43.568, 7.184]], [[23.408, 38.395, -0.829], [24.482, 38.139, 1.828]],
    [[28.694, 41.561, -1.484], [29.816, 44.208, -2.21]], [[28.285, 43.099, 0.095], [29.816, 44.208, -2.21]],
    [[26.527, 32.135, -0.455], [28.315, 33.593, 1.194]], [[30.061, 37.158, 17.526], [30.039, 36.261, 15.03]],
    [[29.675, 41.631, 12.473], [28.063, 40.822, 10.213]], [[29.675, 41.631, 12.473], [32.616, 41.465, 13.323]],
    [[27.438, 41.88, 12.387], [28.063, 40.822, 10.213]], [[27.04, 38.765, 13.203], [28.628, 38.758, 10.746]],
    [[25.531, 32.855, 8.116], [25.993, 31.547, 5.209]], [[28.369, 35.969, 10.589], [28.628, 38.758, 10.746]]
  ];
  const CONTACTS = { A: [27, 59, 60, 83, 87, 102], D: [29, 33, 34, 35, 39, 42, 76] };

  let molLib = null;
  function load3Dmol() {
    if (!molLib) {
      molLib = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "js/vendor/3Dmol-min.js";
        s.onload = () => resolve(window.$3Dmol);
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return molLib;
  }

  /** False without WebGL or when it is software-rendered, which would slow the whole page. */
  function hasWebGL() {
    try {
      const c = document.createElement("canvas");
      const opts = { failIfMajorPerformanceCaveat: true };
      const gl = c.getContext("webgl2", opts) || c.getContext("webgl", opts);
      if (!gl) return false;
      const lose = gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
      return true;
    } catch (_) {
      return false;
    }
  }

  async function structure(host) {
    if (!hasWebGL()) return null; // the static poster stays in place
    const [lib, pdb] = await Promise.all([
      load3Dmol(),
      fetch("assets/research/1brs-ad.pdb").then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
    ]);
    const stage = document.createElement("div");
    stage.className = "ri-stage";
    host.prepend(stage);
    const viewer = lib.createViewer(stage, { backgroundAlpha: 0, nomouse: true, antialias: true, disableFog: true });
    viewer.addModel(pdb, "pdb");

    let labelsOn = false;
    function style() {
      // Shading darkens the ribbons, so lighten the darker light-theme accents
      const lift = document.documentElement.getAttribute("data-theme") === "light" ? 0.3 : 0;
      const cA = rgbHex(mix(toHex(pal.teal), "#ffffff", lift));
      const cD = rgbHex(mix(toHex(pal.violet), "#ffffff", lift));
      viewer.setStyle({ chain: "A" }, { cartoon: { color: cA, arrows: true } });
      viewer.setStyle({ chain: "D" }, { cartoon: { color: cD, arrows: true } });
      Object.entries(CONTACTS).forEach(([chain, resi]) => {
        const col = mix(chain === "A" ? cA : cD, toHex(pal.text), 0.35);
        viewer.addStyle({ chain, resi, not: { atom: ["N", "C", "O"] } }, { stick: { radius: 0.24, color: rgbHex(col) } });
      });
      viewer.removeAllShapes();
      HBONDS.forEach(([a, b]) => {
        const v = (p) => ({ x: p[0], y: p[1], z: p[2] });
        viewer.addCylinder({ start: v(a), end: v(b), radius: 0.19, dashed: true, dashLength: 0.34, gapLength: 0.24, color: toHex(pal.amber), fromCap: 1, toCap: 1 });
      });
      setLabels(labelsOn, true);
    }
    function setLabels(on, force) {
      if (on === labelsOn && !force) return;
      labelsOn = on;
      viewer.removeAllLabels();
      if (on) {
        const opts = { font: "Space Grotesk", fontSize: 11, fontColor: toHex(pal.text), backgroundColor: toHex(pal.bg), backgroundOpacity: 0.8, borderThickness: 0, inFront: true, alignment: "center" };
        [["A", 59, "Arg59"], ["A", 102, "His102"], ["D", 39, "Asp39"], ["D", 76, "Glu76"]].forEach(([chain, resi, txt]) => {
          viewer.addLabel(txt, opts, { chain, resi, atom: "CA" });
        });
        viewer.addLabel("Barnase", { ...opts, fontColor: toHex(pal.teal), fontSize: 12 }, { chain: "A", resi: 19, atom: "CA" });
        viewer.addLabel("Barstar", { ...opts, fontColor: toHex(pal.violet), fontSize: 12 }, { chain: "D", resi: 56, atom: "CA" });
      }
      viewer.render();
    }
    style();
    viewer.zoomTo();
    viewer.rotate(90, "x");
    viewer.zoom(1.3);
    viewer.render();
    stage.classList.add("is-ready");

    let drag = null;
    host.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; });
    window.addEventListener("pointerup", () => { drag = null; });
    window.addEventListener("pointercancel", () => { drag = null; });
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      viewer.rotate((e.clientX - drag[0]) * 0.6, "vy");
      if (e.pointerType === "mouse") viewer.rotate((e.clientY - drag[1]) * 0.6, "vx");
      drag = [e.clientX, e.clientY];
    });
    host.addEventListener("keydown", (e) => {
      const k = { ArrowLeft: [-12, "vy"], ArrowRight: [12, "vy"], ArrowUp: [-12, "vx"], ArrowDown: [12, "vx"] }[e.key];
      if (!k) return;
      e.preventDefault();
      viewer.rotate(...k);
    });

    let spin = 1;
    let slow = 0; // consecutive expensive frames; a slow device keeps the model still
    return {
      viewer,
      tick(dt, h) {
        setLabels(h > 0.5);
        spin = lerp(spin, drag || h > 0.5 ? 0 : 1, 0.08);
        if (REDUCED || drag || spin <= 0.02 || slow > 5) return;
        const began = performance.now();
        viewer.rotate(dt * 11 * spin, "vy");
        slow = performance.now() - began > 45 ? slow + 1 : 0;
      },
      theme() { style(); },
      resize() { viewer.resize(); viewer.render(); }
    };
  }

  /* ==================================================================
     Runtime
     ================================================================== */
  const FACTORY = { systems, mito, drug, medical, agents };
  const items = Array.from(document.querySelectorAll(".ri-viz")).map((host) => ({
    host, kind: host.dataset.viz, visible: false, active: false, h: 0, t: 0, ptr: { on: false, x: 0, y: 0 }, impl: null, state: "idle"
  }));
  if (!items.length || !("IntersectionObserver" in window)) return;

  readPalette();

  function fit(it) {
    const r = it.host.getBoundingClientRect();
    if (it.canvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      it.canvas.width = Math.round(r.width * dpr);
      it.canvas.height = Math.round(r.height * dpr);
      it.scale = it.canvas.width / W;
    } else if (it.impl) it.impl.resize();
  }

  function paint(it) {
    const c = it.ctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, it.canvas.width, it.canvas.height);
    c.setTransform(it.scale, 0, 0, it.scale, 0, 0);
    it.impl.draw(c, REDUCED ? it.impl.still : it.t, ease(it.h), it.ptr);
  }

  async function setup(it) {
    if (it.state !== "idle") return;
    it.state = "loading";
    if (it.kind === "structure") {
      try {
        it.impl = await structure(it.host);
      } catch (err) {
        console.warn("Protein viewer unavailable; showing the static image.", err);
      }
      it.state = it.impl ? "ready" : "failed";
      if (it.impl) wake();
      return;
    }
    it.impl = FACTORY[it.kind]();
    if (it.kind === "systems") it.t = 6.5; // Begin the slide on the interaction network.
    it.canvas = document.createElement("canvas");
    it.canvas.setAttribute("aria-hidden", "true");
    it.ctx = it.canvas.getContext("2d");
    it.host.appendChild(it.canvas);
    fit(it);
    it.state = "ready";
    paint(it);
  }

  let raf = 0;
  let last = 0;
  const minStep = COARSE ? 1000 / 34 : 0; // about 30 fps on phones and tablets

  function frame(now) {
    raf = 0;
    if (now - last < minStep) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    let busy = false;
    items.forEach((it) => {
      if (!it.visible || it.state !== "ready") return;
      if (it.host.closest(".ri-gallery") && !it.host.hasAttribute("data-playing")) return;
      const goal = it.active ? 1 : 0;
      const settled = Math.abs(goal - it.h) < 0.01;
      it.h = settled || REDUCED ? goal : lerp(it.h, goal, 1 - Math.exp(-dt * 9));
      it.t += dt;
      if (it.kind === "structure") it.impl.tick(dt, it.h);
      else paint(it);
      if (!REDUCED) busy = true;
    });
    if (busy && !document.hidden) raf = requestAnimationFrame(frame);
  }

  function wake() {
    if (raf || document.hidden) return;
    last = performance.now() - 16;
    raf = requestAnimationFrame(frame);
  }
  /** With reduced motion the loop is idle, so late assets need one repaint. */
  function redrawStill() { wake(); }

  const loader = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const it = items.find((q) => q.host === e.target);
      loader.unobserve(e.target);
      setup(it);
    });
  }, { rootMargin: "250px 0px" });
  const viewer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const it = items.find((q) => q.host === e.target);
      it.visible = e.isIntersecting;
      // The 3D viewer is the heavy one: its poster shows until it is actually on screen
      if (it.visible && it.kind === "structure") setup(it);
    });
    wake();
  }, { threshold: 0.05 });

  items.forEach((it) => {
    const { host, ptr } = it;
    host.addEventListener("ri-playback", wake);
    if (it.kind !== "structure") loader.observe(host);
    viewer.observe(host);
    const place = (e) => {
      const r = host.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * W;
      ptr.y = ((e.clientY - r.top) / r.height) * H;
      ptr.on = true;
    };
    const set = (on) => {
      it.active = on;
      if (!on) ptr.on = false;
      wake();
    };
    host.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      place(e);
      set(true);
    });
    host.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") set(false); });
    // Touch: a tap turns the details on, a second tap turns them off
    host.addEventListener("click", (e) => {
      if (e.pointerType === "mouse" || e.pointerType === undefined) return;
      if (it.active) { set(false); return; }
      items.forEach((o) => { if (o !== it) { o.active = false; o.ptr.on = false; } });
      place(e);
      set(true);
    });
    host.addEventListener("focus", () => { if (host.matches(":focus-visible")) set(true); });
    host.addEventListener("blur", () => set(false));
  });

  new MutationObserver(() => {
    readPalette();
    items.forEach((it) => {
      if (it.state !== "ready") return;
      if (it.kind === "structure") it.impl.theme();
      else paint(it);
    });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  let timer;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => items.forEach((it) => {
      if (it.state !== "ready") return;
      fit(it);
      if (it.canvas) paint(it);
    }), 120);
  });
  document.addEventListener("visibilitychange", wake);
  motion.addEventListener("change", () => {
    REDUCED = motion.matches;
    items.forEach(it => { if (it.canvas) paint(it); });
    wake();
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(wake);
})();
