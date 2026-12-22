/**
 * Crisp monochrome inline SVG chemical structure library.
 * Uses `currentColor` so every diagram adapts automatically to light and dark mode.
 */
(function () {
  const S = (w, h, inner, label) =>
    `<svg class="chem-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

  const txt = (x, y, s, opts = {}) => {
    const size = opts.size || 13;
    const anchor = opts.anchor || 'middle';
    const weight = opts.weight || 500;
    const opacity = opts.opacity != null ? ` opacity="${opts.opacity}"` : '';
    const fill = opts.fill || 'currentColor';
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" text-anchor="${anchor}" dominant-baseline="central" fill="${fill}" stroke="none"${opacity}>${s}</text>`;
  };

  const badge = (x, y, label, opts = {}) => {
    const rx = opts.w || 18;
    const ry = opts.h || 16;
    const fill = opts.solid ? 'currentColor' : 'var(--surface)';
    const textFill = opts.solid ? 'var(--bg-elevated, var(--surface))' : 'currentColor';
    return `<rect x="${x - rx / 2}" y="${y - ry / 2}" width="${rx}" height="${ry}" rx="${ry / 2}" fill="${fill}" stroke="currentColor" stroke-width="1.2"/>` +
      txt(x, y + 0.5, label, { size: 9.5, weight: 700, fill: textFill });
  };

  const line = (x1, y1, x2, y2, w = 1.8) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${w}"/>`;

  const dblLine = (x1, y1, x2, y2, offset = 2.4, w = 1.6) => {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * offset, ny = (dx / len) * offset;
    return line(x1 + nx, y1 + ny, x2 + nx, y2 + ny, w) + line(x1 - nx, y1 - ny, x2 - nx, y2 - ny, w);
  };

  const triLine = (x1, y1, x2, y2, offset = 3.6, w = 1.5) => {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * offset, ny = (dx / len) * offset;
    return line(x1, y1, x2, y2, w) +
      line(x1 + nx, y1 + ny, x2 + nx, y2 + ny, w) +
      line(x1 - nx, y1 - ny, x2 - nx, y2 - ny, w);
  };

  const hexRing = (cx, cy, r = 24, aromatic = true) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (i * 60 - 90);
      pts.push([+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)]);
    }
    const poly = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ') + ' Z';
    const inner = aromatic
      ? `<circle cx="${cx}" cy="${cy}" r="${(r * 0.56).toFixed(1)}" stroke-width="1.45"/>`
      : '';
    return `<path d="${poly}" stroke-width="1.8"/>${inner}`;
  };

  const DIAGRAMS = {
    /* ── SECTION 1: Wöhler Synthesis ── */
    wohler_rxn: () => S(420, 76,
      txt(84, 28, 'NH₄CNO', { size: 15, weight: 600 }) +
      txt(84, 54, 'Ammonium cyanate (inorg.)', { size: 10, opacity: 0.65 }) +
      line(146, 28, 240, 28, 1.5) +
      `<polyline points="234,23 242,28 234,33" stroke-width="1.5"/>` +
      txt(193, 15, 'Δ (Heat)', { size: 11, weight: 600, opacity: 0.8 }) +
      txt(324, 28, 'NH₂–CO–NH₂', { size: 15, weight: 600 }) +
      txt(324, 54, 'Urea (organic)', { size: 10, opacity: 0.65 }),
      'Wöhler synthesis of urea from ammonium cyanate'
    ),

    /* ── SECTION 2: 5 Bond-Line Examples (PDF Page 1) ── */
    bl_pentane: () => S(188, 66,
      `<polyline points="24,42 58,20 92,42 126,20 160,42" stroke-width="2"/>` +
      txt(24, 56, '1', { size: 9.5, opacity: 0.55 }) +
      txt(58, 10, '2', { size: 9.5, opacity: 0.55 }) +
      txt(92, 56, '3', { size: 9.5, opacity: 0.55 }) +
      txt(126, 10, '4', { size: 9.5, opacity: 0.55 }) +
      txt(160, 56, '5', { size: 9.5, opacity: 0.55 }),
      'Bond-line structure of pentane'
    ),
    bl_propanol: () => S(168, 66,
      `<polyline points="24,42 58,20 92,42 122,23" stroke-width="2"/>` +
      txt(138, 19, 'OH', { size: 13, weight: 600 }) +
      txt(24, 56, '3', { size: 9.5, opacity: 0.55 }) +
      txt(58, 10, '2', { size: 9.5, opacity: 0.55 }) +
      txt(92, 56, '1', { size: 9.5, opacity: 0.55 }),
      'Bond-line structure of propan-1-ol'
    ),
    bl_pentanal: () => S(218, 80,
      `<polyline points="22,56 54,34 86,56 118,34 150,56" stroke-width="2"/>` +
      dblLine(150, 56, 150, 26, 2.3, 1.65) +
      txt(150, 14, 'O', { size: 13, weight: 600 }) +
      line(150, 56, 178, 40, 1.6) +
      txt(190, 36, 'H', { size: 13, weight: 600 }) +
      txt(22, 70, '5', { size: 9.5, opacity: 0.55 }) +
      txt(54, 24, '4', { size: 9.5, opacity: 0.55 }) +
      txt(86, 70, '3', { size: 9.5, opacity: 0.55 }) +
      txt(118, 24, '2', { size: 9.5, opacity: 0.55 }) +
      txt(150, 70, '1', { size: 9.5, opacity: 0.55 }),
      'Bond-line structure of pentanal'
    ),
    bl_diethylamine: () => S(196, 68,
      `<polyline points="24,44 58,22 86,39" stroke-width="2"/>` +
      txt(98, 44, 'NH', { size: 13, weight: 600 }) +
      `<polyline points="112,38 138,22 172,44" stroke-width="2"/>` +
      txt(58, 12, 'CH₂', { size: 8.5, opacity: 0.55 }) +
      txt(138, 12, 'CH₂', { size: 8.5, opacity: 0.55 }),
      'Bond-line structure of N-ethylethanamine'
    ),
    bl_pentanoic: () => S(218, 82,
      `<polyline points="22,56 54,34 86,56 118,34 150,56" stroke-width="2"/>` +
      dblLine(150, 56, 150, 26, 2.3, 1.65) +
      txt(150, 14, 'O', { size: 13, weight: 600 }) +
      line(150, 56, 178, 40, 1.8) +
      txt(194, 37, 'OH', { size: 13, weight: 600 }) +
      txt(22, 70, '5', { size: 9.5, opacity: 0.55 }) +
      txt(54, 24, '4', { size: 9.5, opacity: 0.55 }) +
      txt(86, 70, '3', { size: 9.5, opacity: 0.55 }) +
      txt(118, 24, '2', { size: 9.5, opacity: 0.55 }) +
      txt(150, 70, '1', { size: 9.5, opacity: 0.55 }),
      'Bond-line structure of pentanoic acid'
    ),

    /* ── SECTION 3: Shapes & Hybridization (PDF Page 2) ── */
    shapes_hybrid: () => S(420, 118,
      /* CH4 tetrahedral */
      txt(66, 56, 'C', { size: 14, weight: 700 }) +
      line(66, 46, 66, 22, 1.7) + txt(66, 13, 'H', { size: 12 }) +
      line(57, 60, 34, 72, 1.7) + txt(24, 76, 'H', { size: 12 }) +
      `<polygon points="73,62 94,76 87,82" fill="currentColor" stroke="none"/>` +
      txt(100, 84, 'H', { size: 12 }) +
      line(74, 52, 82, 48, 1.2) + line(84, 46, 90, 43, 1.6) + line(92, 41, 96, 39, 2.0) +
      txt(105, 36, 'H', { size: 12 }) +
      txt(66, 98, 'CH₄ · sp³', { size: 11, weight: 700 }) +
      txt(66, 111, 'Tetrahedral · 109.5°', { size: 9.5, opacity: 0.65 }) +
      /* Divider */
      `<line x1="138" y1="16" x2="138" y2="108" stroke="currentColor" opacity="0.14" stroke-width="1"/>` +
      /* C2H4 trigonal planar */
      txt(192, 54, 'C', { size: 14, weight: 700 }) +
      txt(234, 54, 'C', { size: 14, weight: 700 }) +
      dblLine(201, 54, 225, 54, 2.5, 1.7) +
      line(186, 46, 170, 26, 1.6) + txt(163, 19, 'H', { size: 12 }) +
      line(186, 62, 170, 82, 1.6) + txt(163, 88, 'H', { size: 12 }) +
      line(240, 46, 256, 26, 1.6) + txt(263, 19, 'H', { size: 12 }) +
      line(240, 62, 256, 82, 1.6) + txt(263, 88, 'H', { size: 12 }) +
      txt(213, 98, 'C₂H₄ · sp²', { size: 11, weight: 700 }) +
      txt(213, 111, 'Trigonal planar · 120°', { size: 9.5, opacity: 0.65 }) +
      /* Divider */
      `<line x1="286" y1="16" x2="286" y2="108" stroke="currentColor" opacity="0.14" stroke-width="1"/>` +
      /* C2H2 linear */
      txt(312, 54, 'H', { size: 12 }) +
      line(320, 54, 336, 54, 1.6) +
      txt(344, 54, 'C', { size: 14, weight: 700 }) +
      triLine(353, 54, 377, 54, 3.6, 1.55) +
      txt(386, 54, 'C', { size: 14, weight: 700 }) +
      line(395, 54, 405, 54, 1.6) +
      txt(412, 54, 'H', { size: 12 }) +
      txt(356, 98, 'C₂H₂ · sp', { size: 11, weight: 700 }) +
      txt(356, 111, 'Linear · 180°', { size: 9.5, opacity: 0.65 }),
      'Hybridization shapes of methane, ethene, and ethyne'
    ),

    hyb_ex_a: () => S(260, 62,
      txt(42, 22, 'CH₃', { size: 14, weight: 600 }) +
      line(62, 22, 82, 22, 1.7) +
      txt(100, 22, 'CH', { size: 14, weight: 600 }) +
      dblLine(116, 22, 140, 22, 2.5, 1.6) +
      txt(158, 22, 'CH', { size: 14, weight: 600 }) +
      line(174, 22, 194, 22, 1.7) +
      txt(214, 22, 'CH₃', { size: 14, weight: 600 }) +
      badge(42, 46, 'sp³', { w: 28 }) +
      badge(100, 46, 'sp²', { w: 28, solid: true }) +
      badge(158, 46, 'sp²', { w: 28, solid: true }) +
      badge(214, 46, 'sp³', { w: 28 }),
      'Hybridization of but-2-ene: sp3, sp2, sp2, sp3'
    ),

    hyb_ex_b: () => S(210, 62,
      txt(40, 22, 'CH₃', { size: 14, weight: 600 }) +
      line(60, 22, 84, 22, 1.7) +
      txt(104, 22, 'CH₂', { size: 14, weight: 600 }) +
      line(124, 22, 148, 22, 1.7) +
      txt(168, 22, 'CH₃', { size: 14, weight: 600 }) +
      badge(40, 46, 'sp³', { w: 28 }) +
      badge(104, 46, 'sp³', { w: 28 }) +
      badge(168, 46, 'sp³', { w: 28 }),
      'Hybridization of propane: sp3, sp3, sp3'
    ),

    /* ── SECTION 5: Degrees (PDF Pages 3–5) ── */
    deg_c_ex_a: () => S(290, 124,
      txt(42, 58, 'CH₃', { size: 13, weight: 600 }) +
      line(60, 58, 78, 58, 1.6) +
      txt(94, 58, 'CH', { size: 13, weight: 600 }) +
      line(94, 68, 94, 84, 1.6) + txt(94, 96, 'CH₃', { size: 12 }) +
      line(109, 58, 128, 58, 1.6) +
      txt(146, 58, 'CH₂', { size: 13, weight: 600 }) +
      line(164, 58, 184, 58, 1.6) +
      txt(196, 58, 'C', { size: 13, weight: 700 }) +
      line(196, 48, 196, 32, 1.6) + txt(196, 19, 'CH₃', { size: 12 }) +
      line(196, 68, 196, 84, 1.6) + txt(196, 96, 'CH₃', { size: 12 }) +
      line(206, 58, 226, 58, 1.6) + txt(246, 58, 'CH₃', { size: 13, weight: 600 }) +
      /* All 5 primary + one 2° + one 3° + one 4° badges */
      badge(42, 36, '1°', { w: 20 }) +
      badge(94, 36, '3°', { w: 20 }) +
      badge(146, 36, '2°', { w: 20 }) +
      badge(224, 19, '1°', { w: 20 }) +
      badge(221, 41, '4°', { w: 20, solid: true }) +
      badge(246, 79, '1°', { w: 20 }) +
      badge(196, 113, '1°', { w: 20 }) +
      badge(94, 113, '1°', { w: 20 }),
      '2,2,4-trimethylpentane showing five 1°, one 2°, one 3°, and one 4° carbon'
    ),

    deg_c_ex_b: () => S(180, 116,
      hexRing(78, 60, 30, false) +
      line(104, 45, 130, 30, 2) +
      badge(78, 22, '2°', { w: 20 }) +
      badge(42, 42, '2°', { w: 20 }) +
      badge(42, 78, '2°', { w: 20 }) +
      badge(78, 98, '2°', { w: 20 }) +
      badge(114, 78, '2°', { w: 20 }) +
      badge(115, 52, '3°', { w: 20, solid: true }) +
      badge(144, 24, '1°', { w: 20 }),
      'Methylcyclohexane degrees of carbon'
    ),

    super_primary: () => S(400, 82,
      txt(98, 24, 'H–COOH', { size: 14, weight: 600 }) +
      txt(98, 48, '0 other C bonded to carbon', { size: 10, opacity: 0.65 }) +
      txt(98, 64, '→ 0° (super primary)', { size: 10, weight: 600 }) +
      `<line x1="200" y1="12" x2="200" y2="72" stroke="currentColor" opacity="0.16" stroke-width="1"/>` +
      txt(302, 24, 'CH₃–O–CH₃', { size: 14, weight: 600 }) +
      txt(302, 48, 'Both C bonded to 0 other C', { size: 10, opacity: 0.65 }) +
      txt(302, 64, '→ 0° (super primary)', { size: 10, weight: 600 }),
      'Super primary carbon examples'
    ),

    deg_amine_a: () => S(270, 92,
      txt(40, 30, 'CH₃', { size: 13, weight: 600 }) +
      line(58, 30, 82, 30, 1.7) +
      txt(94, 30, 'N', { size: 14, weight: 700 }) +
      line(106, 30, 130, 30, 1.7) +
      txt(180, 30, 'CH₂–CH₂–CH₃', { size: 13, weight: 600 }) +
      line(94, 40, 94, 58, 1.7) +
      txt(94, 72, 'CH₂–CH₃', { size: 13, weight: 600 }) +
      badge(94, 12, '3° N', { w: 32, solid: true }),
      'Tertiary amine: nitrogen attached to 3 carbons'
    ),

    /* ── SECTION 6: DU & Sigma/Pi (PDF Pages 6–7) ── */
    du_case1: () => S(360, 74,
      `<polyline points="24,42 54,26 84,42" stroke-width="2"/>` +
      dblLine(54, 26, 84, 42, 2.3, 1.55) +
      txt(106, 34, '+  H₂', { size: 13, weight: 600 }) +
      line(134, 34, 174, 34, 1.5) +
      `<polyline points="168,29 175,34 168,39" stroke-width="1.5"/>` +
      `<polyline points="190,42 220,26 250,42" stroke-width="2"/>` +
      txt(302, 34, 'DU = 1  (1 H₂)', { size: 12, weight: 700 }) +
      txt(180, 62, 'Each ring or π bond consumes 1 mol H₂ upon full saturation', { size: 9.8, opacity: 0.65 }),
      'DU chemical definition using hydrogenation of propene'
    ),

    sp_propene: () => S(240, 66,
      txt(34, 32, 'CH₃', { size: 13, weight: 600 }) +
      line(54, 32, 80, 32, 1.7) +
      txt(98, 32, 'CH', { size: 13, weight: 600 }) +
      dblLine(114, 32, 142, 32, 2.4, 1.6) +
      txt(164, 32, 'CH₂', { size: 13, weight: 600 }) +
      txt(67, 17, 'σ', { size: 10, opacity: 0.7 }) +
      txt(128, 17, 'σ+π', { size: 10, weight: 700 }) +
      txt(120, 54, '2 C–C σ + 6 C–H σ = 8 σ, 1 π', { size: 10, opacity: 0.7 }),
      'Sigma and pi bonds in propene'
    ),

    sp_buta12diene: () => S(260, 66,
      txt(28, 32, 'CH₂', { size: 13, weight: 600 }) +
      dblLine(48, 32, 74, 32, 2.3, 1.55) +
      txt(86, 32, 'C', { size: 13, weight: 700 }) +
      dblLine(96, 32, 122, 32, 2.3, 1.55) +
      txt(138, 32, 'CH', { size: 13, weight: 600 }) +
      line(154, 32, 178, 32, 1.7) +
      txt(198, 32, 'CH₃', { size: 13, weight: 600 }) +
      txt(61, 16, 'π', { size: 10, weight: 700 }) +
      txt(109, 16, 'π', { size: 10, weight: 700 }) +
      txt(130, 54, '3 C–C σ + 6 C–H σ = 9 σ, 2 π', { size: 10, opacity: 0.7 }),
      'Sigma and pi bonds in buta-1,2-diene'
    ),

    sp_pentenyne: () => S(280, 66,
      txt(28, 32, 'HC', { size: 13, weight: 600 }) +
      triLine(44, 32, 70, 32, 3.2, 1.4) +
      txt(82, 32, 'C', { size: 13, weight: 700 }) +
      line(92, 32, 114, 32, 1.7) +
      txt(130, 32, 'CH', { size: 13, weight: 600 }) +
      dblLine(146, 32, 172, 32, 2.3, 1.55) +
      txt(188, 32, 'CH', { size: 13, weight: 600 }) +
      line(204, 32, 224, 32, 1.7) +
      txt(244, 32, 'CH₃', { size: 13, weight: 600 }) +
      txt(57, 15, '2π', { size: 9.5, weight: 700 }) +
      txt(159, 15, '1π', { size: 9.5, weight: 700 }) +
      txt(140, 54, '4 C–C σ + 6 C–H σ = 10 σ, 3 π', { size: 10, opacity: 0.7 }),
      'Sigma and pi bonds in pent-3-en-1-yne'
    ),

    sp_but2yne: () => S(240, 66,
      txt(36, 32, 'CH₃', { size: 13, weight: 600 }) +
      line(56, 32, 82, 32, 1.7) +
      txt(94, 32, 'C', { size: 13, weight: 700 }) +
      triLine(104, 32, 134, 32, 3.2, 1.4) +
      txt(146, 32, 'C', { size: 13, weight: 700 }) +
      line(156, 32, 182, 32, 1.7) +
      txt(202, 32, 'CH₃', { size: 13, weight: 600 }) +
      txt(119, 15, 'σ+2π', { size: 9.5, weight: 700 }) +
      txt(120, 54, '3 C–C σ + 6 C–H σ = 9 σ, 2 π', { size: 10, opacity: 0.7 }),
      'Sigma and pi bonds in but-2-yne'
    ),

    /* ── SECTION 7: Functional Groups ── */
    fg_strip: () => S(410, 66,
      dblLine(18, 28, 52, 28, 2.5, 1.7) + txt(35, 50, 'Alkene', { size: 10, opacity: 0.75 }) +
      triLine(86, 28, 120, 28, 3.3, 1.5) + txt(103, 50, 'Alkyne', { size: 10, opacity: 0.75 }) +
      txt(166, 28, '–OH', { size: 14, weight: 600 }) + txt(166, 50, 'Alcohol', { size: 10, opacity: 0.75 }) +
      txt(236, 28, '–CHO', { size: 14, weight: 600 }) + txt(236, 50, 'Aldehyde', { size: 10, opacity: 0.75 }) +
      txt(312, 28, '–COOH', { size: 14, weight: 600 }) + txt(312, 50, 'Acid', { size: 10, opacity: 0.75 }) +
      txt(380, 28, '–SO₃H', { size: 14, weight: 600 }) + txt(380, 50, 'Sulphonic', { size: 10, opacity: 0.75 }),
      'Common functional groups'
    ),

    /* ── SECTION 8: Numbered IUPAC Rules 1–5 (PDF Pages 8–9) ── */
    rule1_numbered: () => S(290, 96,
      `<polyline points="20,66 48,46 76,66 104,46 132,66 160,46 188,66 216,46 244,66" stroke-width="2.1"/>` +
      line(48, 46, 48, 22, 1.6) +
      `<polyline points="160,46 160,24 182,12" stroke-width="1.6"/>` +
      txt(20, 80, '1', { size: 10, weight: 700 }) +
      txt(48, 60, '2', { size: 10, weight: 700 }) +
      txt(76, 80, '3', { size: 10, weight: 700 }) +
      txt(104, 60, '4', { size: 10, weight: 700 }) +
      txt(132, 80, '5', { size: 10, weight: 700 }) +
      txt(160, 60, '6', { size: 10, weight: 700 }) +
      txt(188, 80, '7', { size: 10, weight: 700 }) +
      txt(216, 60, '8', { size: 10, weight: 700 }) +
      txt(244, 80, '9', { size: 10, weight: 700 }) +
      txt(145, 90, '9-C parent chain · 6-ethyl-2-methylnonane', { size: 9.5, opacity: 0.65 }),
      'Rule 1 longest continuous 9-carbon chain numbered'
    ),

    rule2_numbered: () => S(290, 102,
      `<polyline points="20,62 48,42 76,62 104,42 132,62 160,42 188,62 216,42 244,62" stroke-width="2.1"/>` +
      line(48, 42, 48, 18, 1.6) +
      `<polyline points="160,42 160,20 182,10" stroke-width="1.6"/>` +
      badge(48, 57, '2', { w: 16, solid: true }) +
      badge(160, 57, '6', { w: 16, solid: true }) +
      txt(20, 76, '1', { size: 9, opacity: 0.55 }) +
      txt(244, 76, '9', { size: 9, opacity: 0.55 }) +
      txt(145, 90, 'L→R: (2, 6) beats R→L: (4, 8)', { size: 9.8, weight: 600 }),
      'Rule 2 lowest locant set (2,6) beats (4,8)'
    ),

    rule3_numbered: () => S(300, 108,
      `<polyline points="20,66 48,46 76,66 104,46 132,66 160,46 188,66 216,46 244,66" stroke-width="2.1"/>` +
      line(48, 46, 48, 22, 1.6) +
      `<polyline points="160,46 160,24 182,14" stroke-width="1.6"/>` +
      badge(48, 12, 'm', { w: 16 }) +
      txt(61, 12, '2-methyl', { size: 9, anchor: 'start', opacity: 0.72 }) +
      badge(194, 14, 'e', { w: 16, solid: true }) +
      txt(207, 14, '6-ethyl', { size: 9, weight: 700, anchor: 'start' }) +
      txt(150, 92, '6-Ethyl-2-methylnonane (e before m)', { size: 9.8, weight: 600 }),
      'Rule 3 alphabetical ordering: ethyl before methyl'
    ),

    rule4_numbered: () => S(290, 86,
      /* 2,4-dimethylpentane */
      `<polyline points="18,54 42,34 66,54 90,34 114,54" stroke-width="2"/>` +
      line(42, 34, 42, 14, 1.6) + line(90, 34, 90, 14, 1.6) +
      txt(66, 72, '2,4-Dimethylpentane', { size: 9.5, weight: 600 }) +
      /* 2,2,4-trimethylpentane */
      `<polyline points="162,54 186,34 210,54 234,34 258,54" stroke-width="2"/>` +
      line(186, 34, 174, 14, 1.6) + line(186, 34, 198, 14, 1.6) + line(234, 34, 234, 14, 1.6) +
      txt(210, 72, '2,2,4-Trimethylpentane', { size: 9.5, weight: 600 }),
      'Rule 4 di and tri prefixes for identical substituents'
    ),

    rule5_numbered: () => S(270, 96,
      `<polyline points="20,58 50,38 80,58 110,38 140,58 170,38 200,58 230,38" stroke-width="2.1"/>` +
      `<polyline points="80,58 80,78 98,88" stroke-width="1.6"/>` +
      line(170, 38, 170, 16, 1.6) +
      txt(20, 70, '1', { size: 9.5, weight: 700 }) +
      txt(50, 50, '2', { size: 9.5, weight: 700 }) +
      txt(80, 44, '3', { size: 9.5, weight: 700 }) +
      txt(110, 50, '4', { size: 9.5, weight: 700 }) +
      txt(140, 70, '5', { size: 9.5, weight: 700 }) +
      txt(170, 52, '6', { size: 9.5, weight: 700 }) +
      txt(200, 70, '7', { size: 9.5, weight: 700 }) +
      txt(230, 50, '8', { size: 9.5, weight: 700 }) +
      txt(145, 92, '3-Ethyl-6-methyloctane (e before m at tie 3,6)', { size: 9.5, opacity: 0.65 }),
      'Rule 5 alphabetical tie-break numbering'
    ),

    /* ── SECTION 10: Benzene Rules 1–6 Examples (PDF Page 12) ── */
    bz_rule_examples: () => S(420, 114,
      /* Toluene */
      hexRing(48, 56, 22, true) + line(48, 34, 48, 18, 1.7) + txt(48, 11, 'CH₃', { size: 10.5, weight: 600 }) +
      txt(48, 92, 'Toluene', { size: 10, weight: 700 }) + txt(48, 105, 'Rule 1: retained', { size: 8.5, opacity: 0.6 }) +
      /* 1-phenylpropane */
      hexRing(142, 56, 20, true) + `<polyline points="160,46 178,36 196,46 214,36" stroke-width="1.8"/>` +
      txt(176, 92, '1-Phenylpropane', { size: 10, weight: 700 }) + txt(176, 105, 'Rule 3: 3-C chain > ring', { size: 8.5, opacity: 0.6 }) +
      /* 2-phenylethanol */
      hexRing(276, 56, 20, true) + `<polyline points="294,46 312,36 330,46" stroke-width="1.8"/>` +
      txt(344, 42, 'OH', { size: 11, weight: 600 }) +
      txt(312, 92, '2-Phenylethanol', { size: 10, weight: 700 }) + txt(312, 105, 'Rule 4: FG on chain', { size: 8.5, opacity: 0.6 }) +
      /* 4-methylbenzoic acid */
      hexRing(386, 56, 18, true) + line(386, 38, 386, 24, 1.5) + txt(386, 14, 'COOH', { size: 9.5, weight: 600 }) +
      line(386, 74, 386, 82, 1.5) + txt(386, 93, '4-Methylbenzoic', { size: 8.5, weight: 700 }) + txt(386, 105, 'Rule 5: PFG = 1', { size: 8.5, opacity: 0.6 }),
      'Benzene derivative nomenclature rule examples'
    ),

    /* ── SECTION 11: All 15 Common Names (PDF Pages 13–14) ── */
    cn_iso: () => S(160, 72,
      txt(44, 20, 'CH₃', { size: 11.5 }) +
      line(58, 25, 76, 35, 1.6) +
      txt(90, 38, 'CH', { size: 12, weight: 600 }) +
      line(76, 41, 58, 51, 1.6) +
      txt(44, 56, 'CH₃', { size: 11.5 }) +
      line(104, 38, 134, 38, 1.8),
      'Iso group: (CH3)2CH-'
    ),
    cn_neo: () => S(170, 84,
      txt(48, 16, 'CH₃', { size: 11 }) + line(48, 25, 48, 35, 1.5) +
      txt(16, 42, 'CH₃', { size: 11 }) + line(30, 42, 42, 42, 1.5) +
      txt(48, 42, 'C', { size: 12, weight: 700 }) +
      txt(48, 68, 'CH₃', { size: 11 }) + line(48, 49, 48, 59, 1.5) +
      line(56, 42, 82, 42, 1.6) +
      txt(98, 42, 'CH₂', { size: 12, weight: 600 }) +
      line(114, 42, 140, 42, 1.8),
      'Neo group: (CH3)3C-CH2-'
    ),
    cn_vinyl: () => S(160, 56,
      txt(42, 28, 'CH₂', { size: 12.5, weight: 600 }) +
      dblLine(60, 28, 86, 28, 2.4, 1.55) +
      txt(102, 28, 'CH', { size: 12.5, weight: 600 }) +
      line(116, 28, 140, 28, 1.8),
      'Vinyl group: CH2=CH-'
    ),
    cn_allyl: () => S(190, 56,
      txt(30, 28, 'CH₂', { size: 12, weight: 600 }) +
      dblLine(48, 28, 72, 28, 2.3, 1.5) +
      txt(86, 28, 'CH', { size: 12, weight: 600 }) +
      line(100, 28, 120, 28, 1.6) +
      txt(138, 28, 'CH₂', { size: 12, weight: 600 }) +
      line(156, 28, 178, 28, 1.8),
      'Allyl group: CH2=CH-CH2-'
    ),
    cn_propargyl: () => S(190, 56,
      txt(30, 28, 'HC', { size: 12, weight: 600 }) +
      triLine(44, 28, 70, 28, 3.0, 1.35) +
      txt(82, 28, 'C', { size: 12, weight: 700 }) +
      line(90, 28, 114, 28, 1.6) +
      txt(132, 28, 'CH₂', { size: 12, weight: 600 }) +
      line(150, 28, 176, 28, 1.8),
      'Propargyl group: HC≡C-CH2-'
    ),
    cn_n: () => S(186, 56,
      `<polyline points="20,36 48,20 76,36 104,20 132,36 158,22" stroke-width="1.9"/>` +
      txt(166, 19, '—', { size: 13, weight: 700 }) +
      txt(88, 48, 'Straight unbranched chain', { size: 9, opacity: 0.6 }),
      'Normal (n-) straight alkyl chain'
    ),
    cn_sec: () => S(180, 74,
      txt(36, 24, 'CH₃–CH₂', { size: 11.5 }) +
      line(66, 24, 84, 24, 1.6) +
      txt(100, 24, 'CH', { size: 12, weight: 600 }) +
      line(114, 24, 138, 24, 1.8) +
      line(100, 34, 100, 48, 1.6) +
      txt(100, 60, 'CH₃', { size: 11.5 }),
      'sec-butyl group: free valency on 2° carbon'
    ),
    cn_tert: () => S(160, 84,
      txt(66, 16, 'CH₃', { size: 11 }) + line(66, 25, 66, 35, 1.5) +
      txt(34, 42, 'CH₃', { size: 11 }) + line(48, 42, 60, 42, 1.5) +
      txt(66, 42, 'C', { size: 12.5, weight: 700 }) +
      txt(66, 68, 'CH₃', { size: 11 }) + line(66, 49, 66, 59, 1.5) +
      line(74, 42, 108, 42, 1.8),
      'tert-butyl group: free valency on 3° carbon'
    ),
    cn_gem: () => S(160, 80,
      txt(34, 42, 'R', { size: 12.5, weight: 600 }) +
      line(44, 42, 68, 42, 1.6) +
      txt(84, 42, 'CH', { size: 12.5, weight: 600 }) +
      line(84, 32, 84, 20, 1.6) + txt(84, 12, 'X', { size: 12, weight: 700 }) +
      line(84, 52, 84, 64, 1.6) + txt(84, 72, 'X', { size: 12, weight: 700 }) +
      txt(124, 42, 'same C', { size: 9.5, opacity: 0.6 }),
      'Geminal dihalide: two X on same carbon'
    ),
    cn_vic: () => S(170, 74,
      txt(36, 44, 'CH₂', { size: 12, weight: 600 }) +
      line(54, 44, 80, 44, 1.6) +
      txt(98, 44, 'CH₂', { size: 12, weight: 600 }) +
      line(36, 34, 36, 22, 1.6) + txt(36, 13, 'X', { size: 12, weight: 700 }) +
      line(98, 34, 98, 22, 1.6) + txt(98, 13, 'X', { size: 12, weight: 700 }) +
      txt(138, 44, 'adj. C', { size: 9.5, opacity: 0.6 }),
      'Vicinal dihalide: two X on adjacent carbons'
    ),
    cn_alkylidene: () => S(160, 56,
      txt(38, 28, 'R', { size: 13, weight: 600 }) +
      line(49, 28, 74, 28, 1.7) +
      txt(90, 28, 'CH', { size: 13, weight: 600 }) +
      dblLine(104, 28, 132, 28, 2.5, 1.65),
      'Alkylidene divalent group: R-CH='
    ),
    cn_alkylene: () => S(170, 56,
      line(18, 28, 38, 28, 1.8) +
      txt(56, 28, 'CH₂', { size: 12, weight: 600 }) +
      line(74, 28, 96, 28, 1.6) +
      txt(114, 28, 'CH₂', { size: 12, weight: 600 }) +
      line(132, 28, 152, 28, 1.8),
      'Alkylene divalent group'
    ),
    cn_benzyl: () => S(150, 74,
      hexRing(42, 38, 22, true) +
      line(64, 38, 86, 38, 1.7) +
      txt(104, 38, 'CH₂–', { size: 12, weight: 600 }),
      'Benzyl group: C6H5-CH2-'
    ),
    cn_benzal: () => S(150, 74,
      hexRing(42, 38, 22, true) +
      line(64, 38, 86, 38, 1.7) +
      txt(106, 38, 'CH=', { size: 12, weight: 600 }),
      'Benzal group: C6H5-CH='
    ),
    cn_benzo: () => S(150, 74,
      hexRing(42, 38, 22, true) +
      line(64, 38, 86, 38, 1.7) +
      txt(106, 38, 'C≡', { size: 12, weight: 700 }),
      'Benzo group: C6H5-C≡'
    ),

    /* ── CONCEPT QUESTION SOLUTION FIGURES ── */
    sol_cq2: () => S(268, 102,
      line(94, 52, 94, 22, 1.9) + txt(94, 11, 'OH', { size: 12, weight: 700 }) +
      line(94, 52, 63, 72, 1.9) + txt(49, 79, 'CN', { size: 12, weight: 700 }) +
      line(94, 52, 125, 72, 1.9) + txt(139, 79, 'CN', { size: 12, weight: 700 }) +
      `<circle cx="94" cy="52" r="3.5" fill="currentColor" stroke="none"/>` +
      txt(106, 52, '← hidden CH vertex', { size: 10, opacity: 0.72, anchor: 'start' }),
      'Bond-line formula of HOCH(CN)2 showing hidden central CH vertex'
    ),

    sol_cq4: () => S(250, 62,
      txt(34, 22, 'CH₂', { size: 13, weight: 600 }) +
      dblLine(54, 22, 78, 22, 2.3, 1.55) +
      txt(94, 22, 'CH', { size: 13, weight: 600 }) +
      line(110, 22, 134, 22, 1.65) +
      txt(144, 22, 'C', { size: 13, weight: 700 }) +
      triLine(154, 22, 180, 22, 3.0, 1.4) +
      txt(198, 22, 'CH', { size: 13, weight: 600 }) +
      badge(34, 46, 'sp²', { w: 28 }) +
      badge(94, 46, 'sp²', { w: 28 }) +
      badge(144, 46, 'sp', { w: 24, solid: true }) +
      badge(198, 46, 'sp', { w: 24, solid: true }),
      'Hybridization of CH2=CH-C≡CH: sp2, sp2, sp, sp'
    ),

    sol_cq5: () => S(290, 62,
      txt(30, 22, 'CH₃', { size: 13, weight: 600 }) +
      line(50, 22, 70, 22, 1.65) +
      txt(86, 22, 'CH', { size: 13, weight: 600 }) +
      dblLine(102, 22, 126, 22, 2.3, 1.55) +
      txt(142, 22, 'CH', { size: 13, weight: 600 }) +
      line(158, 22, 178, 22, 1.65) +
      txt(188, 22, 'C', { size: 13, weight: 700 }) +
      triLine(198, 22, 224, 22, 3.0, 1.4) +
      txt(236, 22, 'N', { size: 13, weight: 700 }) +
      badge(30, 46, 'sp³', { w: 28 }) +
      badge(86, 46, 'sp²', { w: 28 }) +
      badge(142, 46, 'sp²', { w: 28 }) +
      badge(188, 46, 'sp', { w: 24, solid: true }) +
      badge(236, 46, 'sp', { w: 24, solid: true }),
      'Hybridization sequence in CH3-CH=CH-C≡N'
    ),

    q_cq7: () => S(296, 98,
      txt(34, 46, 'CH₃', { size: 13, weight: 600 }) +
      line(54, 46, 76, 46, 1.6) +
      txt(88, 46, 'C', { size: 13, weight: 700 }) +
      line(88, 36, 88, 22, 1.5) + txt(88, 12, 'CH₃', { size: 11 }) +
      line(88, 56, 88, 70, 1.5) + txt(88, 82, 'H', { size: 11.5 }) +
      line(98, 46, 126, 46, 1.6) +
      txt(144, 46, 'CH', { size: 13, weight: 600 }) +
      line(144, 56, 144, 70, 1.5) + txt(144, 82, 'H', { size: 11.5 }) +
      line(160, 46, 188, 46, 1.6) +
      txt(200, 46, 'C', { size: 13, weight: 700 }) +
      line(200, 36, 200, 22, 1.5) + txt(200, 12, 'CH₃', { size: 11 }) +
      line(200, 56, 200, 70, 1.5) + txt(200, 82, 'H', { size: 11.5 }) +
      line(210, 46, 232, 46, 1.6) +
      txt(252, 46, 'CH₃', { size: 13, weight: 600 }),
      'Structure of 2,4-dimethylpentane for C.Q. 7'
    ),

    sol_cq7: () => S(280, 86,
      txt(32, 42, 'CH₃', { size: 13, weight: 600 }) +
      line(50, 42, 70, 42, 1.6) +
      txt(86, 42, 'CH', { size: 13, weight: 600 }) +
      line(86, 52, 86, 66, 1.5) + txt(86, 76, 'CH₃', { size: 10.5 }) +
      line(102, 42, 122, 42, 1.6) +
      txt(140, 42, 'CH₂', { size: 13, weight: 700 }) +
      line(158, 42, 178, 42, 1.6) +
      txt(194, 42, 'CH', { size: 13, weight: 600 }) +
      line(194, 52, 194, 66, 1.5) + txt(194, 76, 'CH₃', { size: 10.5 }) +
      line(210, 42, 230, 42, 1.6) +
      txt(248, 42, 'CH₃', { size: 13, weight: 600 }) +
      badge(32, 20, '1°', { w: 20 }) +
      badge(86, 20, '3°', { w: 20 }) +
      badge(140, 20, '2°', { w: 22, solid: true }) +
      badge(194, 20, '3°', { w: 20 }) +
      badge(248, 20, '1°', { w: 20 }),
      'Only C3 (CH2) is a 2° carbon'
    ),

    sol_cq8: () => S(278, 102,
      txt(44, 52, '(CH₃)₃C', { size: 13, weight: 600 }) +
      line(76, 52, 96, 52, 1.6) +
      txt(126, 52, 'C(CH₃)₂', { size: 13, weight: 600 }) +
      line(156, 52, 176, 52, 1.6) +
      txt(196, 52, 'CH₂', { size: 13, weight: 700 }) +
      line(214, 52, 232, 52, 1.6) +
      txt(250, 52, 'CH₃', { size: 13, weight: 600 }) +
      badge(44, 26, '4° / 1°', { w: 42 }) +
      badge(126, 26, '4° / 1°', { w: 42 }) +
      badge(196, 26, '2° (2 H)', { w: 48, solid: true }) +
      badge(250, 26, '1°', { w: 22 }) +
      txt(139, 84, 'Only C4 carries 2 secondary hydrogens', { size: 9.8, opacity: 0.7 }),
      '2,2,3,3-tetramethylpentane has exactly two 2° hydrogens'
    ),

    opt_tert_butylamine: () => S(118, 72,
      txt(54, 14, 'CH₃', { size: 10.5 }) + line(54, 22, 54, 29, 1.4) +
      txt(24, 36, 'CH₃', { size: 10.5 }) + line(38, 36, 47, 36, 1.4) +
      txt(54, 36, 'C', { size: 11.5, weight: 700 }) +
      txt(54, 58, 'CH₃', { size: 10.5 }) + line(54, 43, 54, 50, 1.4) +
      line(61, 36, 78, 36, 1.5) +
      txt(94, 36, 'NH₂', { size: 11.5, weight: 600 }),
      'Structure of tert-butylamine (1° amine)'
    ),

    opt_sulphinic: () => S(106, 62,
      txt(18, 22, '–', { size: 14, weight: 600 }) +
      txt(34, 22, 'S', { size: 13, weight: 700 }) +
      dblLine(34, 32, 34, 46, 2.2, 1.4) +
      txt(34, 54, 'O', { size: 12, weight: 600 }) +
      line(44, 22, 62, 22, 1.5) +
      txt(78, 22, 'OH', { size: 12.5, weight: 600 }),
      'Structure of -S(=O)-OH'
    ),

    sol_cq18: () => S(250, 86,
      txt(38, 34, 'CH₃', { size: 13, weight: 600 }) +
      line(56, 34, 78, 34, 1.65) +
      txt(94, 34, 'CH', { size: 13, weight: 600 }) +
      line(94, 44, 94, 60, 1.6) + txt(94, 72, 'NH₂', { size: 12, weight: 600 }) +
      line(110, 34, 132, 34, 1.65) +
      txt(150, 34, 'CH₂', { size: 13, weight: 600 }) +
      line(168, 34, 190, 34, 1.65) +
      txt(206, 34, 'CN', { size: 13, weight: 700 }) +
      badge(38, 14, '4', { w: 18 }) +
      badge(94, 14, '3', { w: 18 }) +
      badge(150, 14, '2', { w: 18 }) +
      badge(206, 14, '1', { w: 18, solid: true }),
      '3-aminobutanenitrile numbered from nitrile carbon'
    ),

    sol_cq23: () => S(320, 124,
      txt(118, 16, '–C(CH₃)₃', { size: 11, opacity: 0.7 }) +
      line(118, 26, 118, 46, 1.5) +
      /* Highlighted 8-C path */
      `<polyline points="26,56 118,56 118,90 218,90" stroke="currentColor" stroke-width="8" opacity="0.12" stroke-linecap="round" stroke-linejoin="round"/>` +
      txt(54, 56, 'C₁–C₂–C₃', { size: 11.5, weight: 700 }) +
      line(86, 56, 104, 56, 1.9) +
      txt(118, 56, 'C₄', { size: 12, weight: 700 }) +
      line(132, 56, 152, 56, 1.3) +
      txt(196, 56, '–CH₂CH₂CH₃', { size: 10.5, opacity: 0.55 }) +
      line(118, 66, 118, 80, 2.0) +
      txt(118, 90, 'C₅', { size: 12, weight: 700 }) +
      line(132, 90, 152, 90, 1.9) +
      txt(186, 90, 'C₆–C₇–C₈', { size: 11.5, weight: 700 }) +
      line(104, 90, 84, 90, 1.3) +
      txt(66, 90, 'C₂H₅', { size: 10.5, opacity: 0.55 }) +
      line(118, 99, 118, 107, 1.3) +
      txt(118, 115, 'CH₃', { size: 10, opacity: 0.55 }) +
      txt(262, 73, '8 C', { size: 13, weight: 700 }) +
      txt(262, 87, 'longest chain', { size: 9, opacity: 0.6 }),
      '8-carbon longest continuous chain for C.Q. 23'
    ),

    sol_cq19: () => S(332, 98,
      `<polyline points="26,52 62,32 98,52 134,32 170,52 206,32 242,52" stroke-width="2"/>` +
      dblLine(98, 52, 134, 32, 2.4, 1.6) +
      line(62, 32, 46, 18, 1.5) + txt(32, 13, 'O₂N', { size: 10.5, weight: 600 }) +
      line(134, 32, 134, 12, 1.5) + txt(134, 6, 'CH₃', { size: 9.5, opacity: 0.7 }) +
      dblLine(170, 52, 170, 72, 2.2, 1.5) + txt(170, 82, 'O', { size: 11, weight: 600 }) +
      dblLine(242, 52, 242, 72, 2.2, 1.5) + txt(242, 82, 'O', { size: 11, weight: 600 }) +
      line(242, 52, 266, 38, 1.6) + txt(276, 34, 'H', { size: 11, weight: 600 }) +
      badge(26, 67, '7', { w: 16 }) + badge(62, 47, '6', { w: 16 }) +
      badge(98, 67, '5', { w: 16 }) + badge(134, 47, '4', { w: 16 }) +
      badge(170, 36, '3', { w: 16 }) + badge(206, 17, '2', { w: 16 }) +
      badge(242, 36, '1', { w: 16, solid: true }),
      'Numbered hept-4-enal backbone for C.Q. 19'
    ),

    sol_cq21: () => S(240, 114,
      `<polygon points="108,22 146,50 132,94 84,94 70,50" stroke-width="1.9"/>` +
      line(146, 50, 174, 42, 1.7) + txt(198, 40, 'COOH', { size: 11.5, weight: 700 }) +
      line(108, 22, 108, 10, 1.6) + txt(124, 9, 'CH₃', { size: 10, weight: 600 }) +
      line(84, 94, 62, 102, 1.6) + txt(48, 104, 'Br', { size: 11, weight: 600 }) +
      badge(132, 52, '1', { w: 16, solid: true }) +
      badge(108, 36, '2', { w: 16 }) +
      badge(84, 52, '3', { w: 16 }) +
      badge(92, 82, '4', { w: 16 }) +
      badge(124, 82, '5', { w: 16 }),
      '4-bromo-2-methylcyclopentanecarboxylic acid numbered counter-clockwise'
    ),

    sol_cq22: () => S(210, 114,
      hexRing(104, 58, 28, true) +
      line(104, 30, 104, 15, 1.6) + txt(104, 8, 'NO₂', { size: 11, weight: 600 }) +
      line(128, 72, 146, 80, 1.6) + txt(158, 84, 'Cl', { size: 11, weight: 600 }) +
      line(104, 86, 104, 100, 1.6) + txt(104, 107, 'CH₃', { size: 11, weight: 600 }) +
      badge(104, 73, '1', { w: 16, solid: true }) +
      badge(119, 66, '2', { w: 16 }) +
      badge(119, 49, '3', { w: 16 }) +
      badge(104, 42, '4', { w: 16 }) +
      txt(44, 58, '(1,2,4)', { size: 10.5, weight: 700, opacity: 0.7 }),
      '2-chloro-1-methyl-4-nitrobenzene numbered for lowest locant set'
    ),

    sol_cq24: () => S(400, 104,
      hexRing(48, 44, 22, true) + line(48, 22, 48, 12, 1.4) + txt(61, 10, 'OH', { size: 9 }) +
      line(67, 33, 76, 28, 1.4) + txt(88, 26, 'OH', { size: 9 }) +
      txt(48, 84, 'Catechol', { size: 10, weight: 700 }) + txt(48, 96, '1,2-diol', { size: 8.5, opacity: 0.65 }) +

      hexRing(148, 44, 22, true) + line(148, 22, 148, 12, 1.4) + txt(161, 10, 'OH', { size: 9 }) +
      line(167, 55, 176, 60, 1.4) + txt(188, 62, 'OH', { size: 9 }) +
      txt(148, 84, 'Resorcinol', { size: 10, weight: 700 }) + txt(148, 96, '1,3-diol', { size: 8.5, opacity: 0.65 }) +

      hexRing(248, 44, 22, true) + line(248, 22, 248, 12, 1.4) + txt(261, 10, 'OH', { size: 9 }) +
      line(248, 66, 248, 72, 1.4) + txt(266, 72, 'OH', { size: 9 }) +
      txt(248, 86, 'Quinol', { size: 10, weight: 700 }) + txt(248, 98, '1,4-diol', { size: 8.5, opacity: 0.65 }) +

      hexRing(348, 44, 22, true) + line(348, 22, 348, 12, 1.4) + txt(361, 10, 'OH', { size: 9 }) +
      line(367, 33, 376, 28, 1.4) + txt(388, 26, 'CH₃', { size: 9 }) +
      txt(348, 84, 'o-Cresol', { size: 10, weight: 700 }) + txt(348, 96, '2-methylphenol', { size: 8.5, opacity: 0.65 }),
      'Benzenediols and o-cresol structures'
    )
  };

  window.ChemSVG = {
    get(key) {
      return DIAGRAMS[key] ? DIAGRAMS[key]() : '';
    },
    has(key) {
      return Boolean(DIAGRAMS[key]);
    }
  };
})();
