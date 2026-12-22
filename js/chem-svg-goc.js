/**
 * Crisp monochrome inline SVG diagrams for Chapter 02 — General Organic Chemistry (GOC).
 * Extends window.ChemSVG so revision.js / test-engine.js / analytics.js resolve both Ch 01 and Ch 02 SVGs seamlessly.
 */
(function () {
  const S = (w, h, inner, label) =>
    `<svg class="chem-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

  const txt = (x, y, s, opts = {}) => {
    const size = opts.size || 12;
    const anchor = opts.anchor || 'middle';
    const weight = opts.weight || 500;
    const opacity = opts.opacity != null ? ` opacity="${opts.opacity}"` : '';
    const fill = opts.fill || 'currentColor';
    const style = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" text-anchor="${anchor}" dominant-baseline="central" fill="${fill}" stroke="none"${opacity}${style}>${s}</text>`;
  };

  const line = (x1, y1, x2, y2, w = 1.7) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${w}"/>`;

  const dblLine = (x1, y1, x2, y2, offset = 2.4, w = 1.5) => {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * offset, ny = (dx / len) * offset;
    return line(x1 + nx, y1 + ny, x2 + nx, y2 + ny, w) + line(x1 - nx, y1 - ny, x2 - nx, y2 - ny, w);
  };

  const hexRing = (cx, cy, r = 22, aromatic = true, kekule = false) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (i * 60 - 90);
      pts.push([+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)]);
    }
    const poly = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ') + ' Z';
    let inner = '';
    if (aromatic && !kekule) {
      inner = `<circle cx="${cx}" cy="${cy}" r="${(r * 0.56).toFixed(1)}" stroke-width="1.35"/>`;
    } else if (kekule) {
      inner = [0, 2, 4].map((i) => {
        const a = pts[i], b = pts[(i + 1) % 6];
        const mx1 = a[0] + (cx - a[0]) * 0.22, my1 = a[1] + (cy - a[1]) * 0.22;
        const mx2 = b[0] + (cx - b[0]) * 0.22, my2 = b[1] + (cy - b[1]) * 0.22;
        return line(mx1.toFixed(1), my1.toFixed(1), mx2.toFixed(1), my2.toFixed(1), 1.4);
      }).join('');
    }
    return `<path d="${poly}" stroke-width="1.7"/>${inner}`;
  };

  const hexFlat = (cx, cy, r = 22, aromatic = true) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (i * 60);
      pts.push([+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)]);
    }
    const poly = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ') + ' Z';
    const inner = aromatic
      ? `<circle cx="${cx}" cy="${cy}" r="${(r * 0.56).toFixed(1)}" stroke-width="1.35"/>`
      : '';
    return `<path d="${poly}" stroke-width="1.7"/>${inner}`;
  };

  const pillBox = (x, y, w, h, label, sub = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--surface)" stroke="currentColor" stroke-width="1.25"/>` +
    txt(x + w / 2, sub ? y + h * 0.37 : y + h / 2, label, { size: 10.5, weight: 700 }) +
    (sub ? txt(x + w / 2, y + h * 0.72, sub, { size: 8.6, opacity: 0.72 }) : '');

  const charge = (x, y, sym) =>
    `<circle cx="${x}" cy="${y}" r="6.2" fill="var(--surface)" stroke="currentColor" stroke-width="1.2"/>` +
    txt(x, y + 0.3, sym, { size: 9.5, weight: 700 });

  const GOC_DIAGRAMS = {
    /* 1. Homolytic vs Heterolytic Bond Cleavage (PDF p. 1) */
    goc_bond_cleavage: () => S(480, 148,
      `<rect x="10" y="10" width="224" height="128" rx="10" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>` +
      txt(122, 27, 'HOMOLYTIC FISSION (Symmetrical)', { size: 10, weight: 700 }) +
      txt(48, 66, 'A', { size: 15, weight: 700 }) + line(59, 66, 91, 66, 2) + txt(102, 66, 'B', { size: 15, weight: 700 }) +
      `<path d="M72,63 Q64,46 50,51" stroke-width="1.25"/><polyline points="55,47 50,51 55,53" stroke-width="1.2"/>` +
      `<path d="M78,63 Q86,46 100,51" stroke-width="1.25"/><polyline points="95,47 100,51 95,53" stroke-width="1.2"/>` +
      line(118, 66, 146, 66, 1.4) + `<polyline points="141,62 146,66 141,70" stroke-width="1.4"/>` +
      txt(167, 66, 'A•', { size: 15, weight: 700 }) + txt(186, 66, '+', { size: 12 }) + txt(207, 66, '•B', { size: 15, weight: 700 }) +
      txt(122, 95, 'Fish-hook (half) arrows · 1 e⁻ each', { size: 9.2, opacity: 0.78 }) +
      txt(122, 112, 'Gives Free Radicals · Favoured by hν, Δ, peroxide', { size: 8.6, opacity: 0.65 }) +
      txt(122, 125, 'Non-polar solvent / gas phase · Low ΔEN', { size: 8.6, opacity: 0.65 }) +

      `<rect x="246" y="10" width="224" height="128" rx="10" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>` +
      txt(358, 27, 'HETEROLYTIC FISSION (Unsymmetrical)', { size: 10, weight: 700 }) +
      txt(280, 66, 'A', { size: 15, weight: 700 }) + line(291, 66, 323, 66, 2) + txt(334, 66, 'B', { size: 15, weight: 700 }) +
      `<path d="M307,62 Q321,42 335,51" stroke-width="1.35"/><polyline points="329,46 335,51 328,53" stroke-width="1.25"/>` +
      line(349, 66, 377, 66, 1.4) + `<polyline points="372,62 377,66 372,70" stroke-width="1.4"/>` +
      txt(400, 66, 'A', { size: 15, weight: 700 }) + charge(412, 54, '+') +
      txt(428, 66, '+', { size: 12 }) +
      txt(445, 66, 'B', { size: 15, weight: 700 }) + charge(456, 54, '−') +
      txt(358, 95, 'Full curved arrow · Both e⁻ to more EN atom', { size: 9.2, opacity: 0.78 }) +
      txt(358, 112, 'Gives Cation + Anion · Polar protic solvent', { size: 8.6, opacity: 0.65 }) +
      txt(358, 125, 'High ΔEN (e.g., R–Cl, R–OH, H₂O)', { size: 8.6, opacity: 0.65 }),
      'Homolytic versus heterolytic bond cleavage diagram'
    ),

    /* 2. Electronic Displacement Effects Tree (PDF p. 3) */
    goc_effects_tree: () => S(480, 146,
      pillBox(145, 8, 190, 28, 'Electronic Displacement Effects') +
      line(240, 36, 240, 50, 1.3) +
      line(140, 50, 395, 50, 1.3) +
      line(140, 50, 140, 62, 1.3) +
      line(395, 50, 395, 62, 1.3) +
      pillBox(48, 62, 184, 28, 'Permanent Effects', 'Always active in ground state') +
      pillBox(314, 62, 160, 28, 'Temporary Effect', 'Only near attacking reagent') +
      line(140, 90, 140, 100, 1.2) +
      line(55, 100, 232, 100, 1.2) +
      line(55, 100, 55, 110, 1.2) +
      line(142, 100, 142, 110, 1.2) +
      line(232, 100, 232, 110, 1.2) +
      pillBox(8, 110, 94, 29, 'Inductive (I)', 'σ e⁻ · dist. dep.') +
      pillBox(106, 110, 82, 29, 'Resonance (R)', 'π / lp e⁻') +
      pillBox(192, 110, 94, 29, 'Hyperconj. (H)', 'σ(C–H)–p / π') +
      line(395, 90, 395, 110, 1.2) +
      pillBox(322, 110, 146, 29, 'Electromeric (E)', 'π shift · +E / −E'),
      'Classification tree of electronic displacement effects'
    ),

    /* 3. Inductive Effect Distance Decay (PDF p. 3) */
    goc_inductive_dir: () => S(440, 96,
      txt(44, 38, 'C₄', { size: 13.5, weight: 700 }) +
      txt(122, 38, 'C₃', { size: 13.5, weight: 700 }) +
      txt(200, 38, 'C₂', { size: 13.5, weight: 700 }) +
      txt(278, 38, 'C₁', { size: 13.5, weight: 700 }) +
      txt(356, 38, 'X (–I)', { size: 13.5, weight: 700 }) +
      line(59, 38, 106, 38, 1.8) + `<polyline points="82,34 89,38 82,42" stroke-width="1.4"/>` +
      line(137, 38, 184, 38, 1.8) + `<polyline points="157,34 164,38 157,42" stroke-width="1.4"/><polyline points="163,34 170,38 163,42" stroke-width="1.4"/>` +
      line(215, 38, 262, 38, 1.8) + `<polyline points="232,34 239,38 232,42" stroke-width="1.4"/><polyline points="238,34 245,38 238,42" stroke-width="1.4"/><polyline points="244,34 251,38 244,42" stroke-width="1.4"/>` +
      line(293, 38, 332, 38, 1.8) + `<polyline points="309,34 316,38 309,42" stroke-width="1.4"/>` +
      txt(44, 17, '≈ 0', { size: 9.5, opacity: 0.55 }) +
      txt(122, 17, 'δδδ+', { size: 9.5, opacity: 0.7 }) +
      txt(200, 17, 'δδ+', { size: 10, opacity: 0.85 }) +
      txt(278, 17, 'δ+', { size: 10.5, weight: 700 }) +
      txt(356, 17, 'δ−', { size: 10.5, weight: 700 }) +
      txt(220, 74, 'Partial σ-bond polarization · Decreases rapidly with distance (negligible after C₃/C₄)', { size: 9.5, opacity: 0.72 }),
      'Distance-dependent inductive effect along a sigma chain'
    ),

    /* 4. 5 Types of Conjugation (PDF p. 4) */
    goc_conjugation_types: () => S(480, 108,
      pillBox(8, 12, 86, 42, 'π – σ – π', 'C=C–C=C') +
      pillBox(102, 12, 86, 42, 'lp – σ – π', 'NH₂–CH=CH₂') +
      pillBox(196, 12, 86, 42, '+ – σ – π', 'CH₂=CH–CH₂⁺') +
      pillBox(290, 12, 86, 42, '− – σ – π', 'CH₂=CH–CH₂⁻') +
      pillBox(384, 12, 88, 42, '• – σ – π', 'CH₂=CH–CH₂•') +
      pillBox(8, 62, 228, 36, 'lp – σ – empty orbital (+)', 'CH₃–O–CH₂⁺  (back-bonding, octet complete!)') +
      pillBox(244, 62, 228, 36, 'π – σ – vacant d-orbital / π–σ–lp', 'CH₂=CH–Cl · CH₃–S–CH₂⁺'),
      'All conjugation types allowing resonance delocalization'
    ),

    /* 5. Localized vs Delocalized Lone Pairs: Pyridine vs Pyrrole (PDF p. 6) */
    goc_pyridine_pyrrole: () => S(440, 126,
      // Pyridine
      hexRing(102, 54, 28, true, true) +
      `<rect x="92" y="74" width="20" height="16" fill="var(--surface)" stroke="none"/>` +
      txt(102, 82, 'N', { size: 13.5, weight: 700 }) +
      `<circle cx="98" cy="96" r="1.7" fill="currentColor"/><circle cx="106" cy="96" r="1.7" fill="currentColor"/>` +
      txt(102, 16, 'Pyridine (Localized LP)', { size: 10.5, weight: 700 }) +
      txt(102, 112, 'LP in sp² orbital · Not in 6π · Basic', { size: 9, opacity: 0.72 }) +

      line(220, 12, 220, 116, 1) +

      // Pyrrole
      `<path d="M338,24 L366,44 L355,76 L321,76 L310,44 Z" stroke-width="1.7"/>` +
      line(317, 46, 325, 70, 1.35) + line(359, 46, 351, 70, 1.35) +
      `<rect x="328" y="68" width="20" height="22" fill="var(--surface)" stroke="none"/>` +
      txt(338, 76, 'N', { size: 13.5, weight: 700 }) + txt(338, 91, 'H', { size: 11, weight: 700 }) +
      `<circle cx="338" cy="54" r="1.8" fill="currentColor" opacity="0.65"/>` +
      txt(338, 16, 'Pyrrole (Delocalized LP)', { size: 10.5, weight: 700 }) +
      txt(338, 112, 'LP in p-orbital · Part of 6π · Very weak base', { size: 9, opacity: 0.72 }),
      'Pyridine localized lone pair versus pyrrole delocalized lone pair'
    ),

    /* 6. Equivalent vs Non-Equivalent RS (PDF p. 7) */
    goc_equiv_rs: () => S(460, 114,
      txt(116, 15, 'Equivalent RS (Carboxylate Ion)', { size: 10.2, weight: 700 }) +
      txt(36, 52, 'R', { size: 13, weight: 600 }) + line(45, 52, 66, 52, 1.7) + txt(74, 52, 'C', { size: 13, weight: 700 }) +
      dblLine(80, 44, 96, 30, 2, 1.45) + txt(104, 24, 'O', { size: 12.5, weight: 700 }) +
      line(80, 58, 96, 72, 1.65) + txt(104, 78, 'O⁻', { size: 12.5, weight: 700 }) +
      txt(128, 52, '↔', { size: 15, weight: 700 }) +
      txt(150, 52, 'R', { size: 13, weight: 600 }) + line(159, 52, 180, 52, 1.7) + txt(188, 52, 'C', { size: 13, weight: 700 }) +
      line(194, 44, 210, 30, 1.65) + txt(218, 24, 'O⁻', { size: 12.5, weight: 700 }) +
      dblLine(194, 58, 210, 72, 2, 1.45) + txt(218, 78, 'O', { size: 12.5, weight: 700 }) +
      txt(122, 99, 'Identical energy · Equal C–O bonds (BO = 1.5)', { size: 8.8, opacity: 0.72 }) +

      line(242, 12, 242, 102, 1) +

      txt(352, 15, 'Non-Equivalent RS (Phenol)', { size: 10.2, weight: 700 }) +
      hexRing(295, 58, 20, false, true) + line(295, 38, 295, 29, 1.5) + txt(308, 27, 'OH', { size: 10, weight: 700 }) +
      txt(348, 54, '↔', { size: 15, weight: 700 }) +
      hexRing(400, 58, 20, false, false) +
      line(388, 48, 388, 68, 1.4) + line(412, 48, 412, 68, 1.4) +
      dblLine(400, 38, 400, 29, 1.9, 1.4) + txt(418, 27, 'O⁺H', { size: 9.5, weight: 700 }) +
      charge(400, 82, '−') +
      txt(352, 99, 'Unequal energy · Neutral RS dominates', { size: 8.8, opacity: 0.72 }),
      'Equivalent versus non-equivalent resonating structures'
    ),

    /* 7. Extended vs Cross Conjugation (PDF p. 7) */
    goc_ext_vs_cross: () => S(450, 96,
      txt(106, 15, 'Extended (Linear) Conjugation', { size: 10.2, weight: 700 }) +
      `<polyline points="26,56 54,38 82,56 110,38 138,56 166,38" stroke-width="1.8"/>` +
      dblLine(28, 51, 52, 35, 0.1, 1.45) + dblLine(84, 51, 108, 35, 0.1, 1.45) + dblLine(140, 51, 164, 35, 0.1, 1.45) +
      txt(98, 78, 'Continuous overlap · Higher stability & RE', { size: 8.9, opacity: 0.72 }) +

      line(224, 12, 224, 84, 1) +

      txt(338, 15, 'Cross Conjugation', { size: 10.2, weight: 700 }) +
      txt(272, 52, 'Ph', { size: 13, weight: 700 }) + line(286, 52, 326, 52, 1.7) +
      txt(338, 52, 'C', { size: 13, weight: 700 }) +
      line(350, 52, 388, 52, 1.7) + txt(402, 52, 'Ph', { size: 13, weight: 700 }) +
      dblLine(338, 43, 338, 28, 2.2, 1.45) + txt(338, 21, 'O', { size: 11.5, weight: 700 }) +
      txt(338, 78, 'Two paths compete via central C=O', { size: 8.9, opacity: 0.72 }),
      'Extended versus cross conjugation comparison'
    ),

    /* 8. Hyperconjugation Orbital Overlap (PDF p. 10) */
    goc_hyperconj_orb: () => S(420, 128,
      txt(138, 15, 'σ(C–H) → Empty p-orbital Overlap', { size: 10.2, weight: 700 }) +
      // H-C-C+ skeleton
      txt(70, 32, 'H', { size: 13, weight: 700 }) + line(70, 41, 70, 62, 2) +
      txt(70, 72, 'C', { size: 14, weight: 700 }) +
      line(81, 72, 152, 72, 2) +
      txt(166, 72, 'C', { size: 14, weight: 700 }) + charge(178, 60, '+') +
      // Lobes
      `<ellipse cx="70" cy="48" rx="9" ry="18" stroke-width="1.3" stroke-dasharray="3 2" opacity="0.8"/>` +
      `<ellipse cx="166" cy="46" rx="9" ry="19" stroke-width="1.4"/>` +
      `<ellipse cx="166" cy="98" rx="9" ry="19" stroke-width="1.4" opacity="0.7"/>` +
      `<path d="M80,38 Q118,22 155,38" stroke-width="1.2" stroke-dasharray="3 2"/>` +
      txt(118, 24, 'σ–p overlap', { size: 8.6, opacity: 0.75 }) +
      line(212, 72, 244, 72, 1.4) + `<polyline points="239,68 244,72 239,76" stroke-width="1.3"/>` +
      txt(275, 42, 'H⁺', { size: 12.5, weight: 700 }) +
      txt(275, 72, 'C', { size: 14, weight: 700 }) +
      dblLine(285, 72, 336, 72, 2.3, 1.7) +
      txt(348, 72, 'C', { size: 14, weight: 700 }) +
      txt(312, 98, 'No-bond RS (× α-H)', { size: 9, opacity: 0.78 }) +
      txt(210, 118, 'Stability ∝ α-H count · Total RS = (α-H + 1) · Involves C–H bond breaking = α-H', { size: 8.8, opacity: 0.7 }),
      'Hyperconjugation sigma to empty p-orbital overlap in ethyl carbocation'
    ),

    /* 9. Anti-aromatic Dimerization of Cyclobutadiene (PDF p. 12) */
    goc_antiarom_dimer: () => S(420, 96,
      txt(52, 46, '2', { size: 15, weight: 700 }) +
      `<rect x="66" y="26" width="38" height="38" stroke-width="1.8"/>` +
      line(72, 32, 72, 58, 1.45) + line(98, 32, 98, 58, 1.45) +
      txt(85, 78, '4π Anti-aromatic', { size: 8.8, opacity: 0.75 }) +
      line(124, 45, 212, 45, 1.45) + `<polyline points="207,41 212,45 207,49" stroke-width="1.4"/>` +
      txt(168, 32, 'Room Temp.', { size: 9.2, weight: 600 }) +
      txt(168, 58, 'Dimerizes!', { size: 8.8, opacity: 0.72 }) +
      // Dicyclobutadiene
      `<rect x="234" y="26" width="36" height="38" stroke-width="1.8"/>` +
      `<rect x="270" y="26" width="36" height="38" stroke-width="1.8"/>` +
      line(240, 32, 240, 58, 1.45) + line(300, 32, 300, 58, 1.45) +
      txt(270, 78, 'Dimer (Non-aromatic, more stable)', { size: 8.8, opacity: 0.75 }),
      'Room-temperature dimerization of anti-aromatic cyclobutadiene'
    ),

    /* 10. Kissa Cyclopropane ka / Dancing Resonance (PDF p. 13) */
    goc_dancing_res: () => S(450, 122,
      txt(128, 15, 'Cyclopropylmethyl Carbocation (Bent Bonds)', { size: 10, weight: 700 }) +
      // Cyclopropane triangle
      `<polygon points="40,86 90,86 90,34" stroke-width="1.8"/>` +
      line(90, 34, 146, 56, 1.8) +
      txt(160, 58, 'CH₂', { size: 13.5, weight: 700 }) + charge(178, 44, '+') +
      // Curved bent bond halo
      `<path d="M90,34 Q68,52 90,86" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.75"/>` +
      `<path d="M90,34 Q122,22 154,46" stroke-width="1.2" stroke-dasharray="3 2"/>` +
      txt(66, 102, '60° strained ring (sp⁵ bent bonds)', { size: 8.6, opacity: 0.72 }) +
      line(208, 14, 208, 108, 1) +
      txt(329, 20, 'Stability Order (Dancing Resonance)', { size: 10, weight: 700 }) +
      txt(329, 44, '(c-Pr)₃C⁺  >  (c-Pr)₂CH⁺  >  Ph₃C⁺', { size: 11.2, weight: 700 }) +
      txt(329, 64, '>  c-Pr–CH₂⁺  >  Ph₂CH⁺  >  Ph–CH₂⁺', { size: 11.2, weight: 600 }) +
      txt(329, 92, 'Exceptional σ-delocalization relieves angle strain', { size: 8.8, opacity: 0.72 }) +
      txt(329, 106, 'and approaches coplanar bisected overlap', { size: 8.8, opacity: 0.72 }),
      'Cyclopropylmethyl carbocation dancing resonance diagram'
    ),

    /* 11. SIR Effect (PDF pp. 18 & 22) */
    goc_sir_effect: () => S(450, 118,
      txt(106, 14, 'No SIR (Planar — Resonance ON)', { size: 9.8, weight: 700 }) +
      hexRing(106, 62, 24, true) +
      line(106, 38, 106, 28, 1.6) + txt(106, 23, 'COOH / NMe₂', { size: 9.2, weight: 700 }) +
      txt(106, 104, 'Coplanar with benzene ring', { size: 8.7, opacity: 0.72 }) +

      line(225, 10, 225, 108, 1) +

      txt(342, 14, 'SIR Active (Twisted — Resonance OFF)', { size: 9.8, weight: 700 }) +
      hexRing(342, 62, 24, true) +
      line(342, 38, 342, 28, 1.6) + txt(342, 22, '⊥ COOH / NMe₂', { size: 9.2, weight: 700 }) +
      line(321, 50, 304, 42, 1.6) + txt(294, 40, 'G', { size: 10.5, weight: 700 }) +
      line(363, 50, 380, 42, 1.6) + txt(390, 40, 'G', { size: 10.5, weight: 700 }) +
      txt(342, 104, 'Bulky o-groups twist bulky G out of plane', { size: 8.7, opacity: 0.72 }),
      'Steric inhibition of resonance twisting bulky group out of plane'
    ),

    /* 12. Robinhood Halogen Effect (PDF p. 8) */
    goc_robinhood: () => S(420, 92,
      hexRing(64, 46, 22, true) +
      line(64, 24, 64, 15, 1.6) + txt(84, 14, '–X (F, Cl, Br, I)', { size: 9.8, weight: 700 }) +
      txt(136, 30, '1. Reactivity:  −I  >  +R', { size: 10.5, weight: 700, anchor: 'start' }) +
      txt(136, 46, 'Ring is net DEACTIVATED toward E⁺', { size: 9.2, opacity: 0.75, anchor: 'start' }) +
      txt(136, 65, '2. Orientation:  +R wins at o / p', { size: 10.5, weight: 700, anchor: 'start' }) +
      txt(136, 80, 'Halogens are ortho / para directing!', { size: 9.2, opacity: 0.75, anchor: 'start' }),
      'Robinhood halogen effect: deactivating via -I, o/p directing via +R'
    ),

    /* 13. C.Q. 8 Naphthoxide RS summary (PDF p. 8) */
    goc_sol_cq8_naphthoxide: () => S(400, 102,
      hexRing(74, 52, 24, false, true) +
      hexRing(115, 52, 24, false, false) +
      line(136, 40, 154, 30, 1.5) + txt(164, 26, 'O⁻', { size: 12, weight: 700 }) +
      txt(94, 90, '2-Naphthoxide (N)', { size: 9, opacity: 0.75 }) +
      txt(196, 28, 'Negative charge resides on:', { size: 10, weight: 700, anchor: 'start' }) +
      txt(196, 47, '• Oxygen (O⁻):  3 Kekulé RS', { size: 9.5, anchor: 'start' }) +
      txt(196, 63, '• Ring 1 (C1: 2, C3: 1, C4a: 1):  4 RS', { size: 9.5, anchor: 'start' }) +
      txt(196, 79, '• Ring 2 (C6: 1, C8: 1):  2 RS  ⇒  Total = 9 RS', { size: 9.5, weight: 700, anchor: 'start' }),
      'Count of nine resonating structures of 2-naphthoxide ion'
    ),

    /* 14. Crisp C.Q. 19 Statement I (PDF p. 15) */
    goc_cq19_st1: () => S(320, 72,
      txt(28, 38, 'O₂N', { size: 12, weight: 700 }) +
      line(46, 38, 66, 38, 1.7) +
      hexFlat(90, 38, 22, true) +
      line(112, 38, 140, 38, 1.7) +
      txt(156, 38, 'CH', { size: 13.5, weight: 700 }) + charge(156, 18, '+') +
      line(172, 38, 200, 38, 1.7) +
      hexFlat(224, 38, 22, true) +
      line(246, 38, 266, 38, 1.7) +
      txt(289, 38, 'OCH₃', { size: 12, weight: 700 }),
      'p-nitrophenyl p-methoxyphenyl methyl carbocation'
    ),

    /* 15. Crisp C.Q. 19 Statement II (PDF p. 15) */
    goc_cq19_st2: () => S(320, 72,
      txt(28, 38, 'O₂N', { size: 12, weight: 700 }) +
      line(46, 38, 66, 38, 1.7) +
      hexFlat(90, 38, 22, true) +
      line(112, 38, 140, 38, 1.7) +
      txt(156, 38, 'CH', { size: 13.5, weight: 700 }) + charge(156, 18, '−') +
      line(172, 38, 200, 38, 1.7) +
      hexFlat(224, 38, 22, true) +
      line(246, 38, 266, 38, 1.7) +
      txt(289, 38, 'OCH₃', { size: 12, weight: 700 }),
      'p-nitrophenyl p-methoxyphenyl methyl carbanion'
    ),

    /* 16. Crisp C.Q. 33 Least Acidic 2x2 (PDF p. 19) */
    goc_cq33_least_acid: () => S(380, 146,
      // A: m-ethoxyphenol
      txt(22, 42, 'A.', { size: 11, weight: 700 }) +
      hexRing(84, 42, 20, true) +
      line(67, 32, 56, 26, 1.5) + txt(44, 24, 'EtO', { size: 9.5, weight: 700 }) +
      line(101, 32, 112, 26, 1.5) + txt(125, 24, 'OH', { size: 9.5, weight: 700 }) +
      txt(84, 72, 'm-Ethoxyphenol', { size: 8.6, opacity: 0.72 }) +

      // B: benzenesulfonic acid
      txt(206, 42, 'B.', { size: 11, weight: 700 }) +
      hexRing(266, 42, 20, true) +
      line(283, 32, 294, 26, 1.5) + txt(314, 24, 'SO₃H', { size: 9.8, weight: 700 }) +
      txt(272, 72, 'Benzenesulfonic acid', { size: 8.6, opacity: 0.72 }) +

      // C: butanoic acid
      txt(22, 112, 'C.', { size: 11, weight: 700 }) +
      `<polyline points="54,122 54,100 76,90 96,100" stroke-width="1.8"/>` +
      txt(116, 102, 'COOH', { size: 10.5, weight: 700 }) +
      txt(86, 134, 'Butanoic acid', { size: 8.6, opacity: 0.72 }) +

      // D: ethyl propiolate
      txt(206, 112, 'D.', { size: 11, weight: 700 }) +
      txt(252, 106, 'EtO₂C', { size: 10.5, weight: 700 }) +
      line(276, 106, 292, 106, 1.7) +
      `<line x1="292" y1="103" x2="318" y2="103" stroke-width="1.45"/><line x1="292" y1="106" x2="318" y2="106" stroke-width="1.45"/><line x1="292" y1="109" x2="318" y2="109" stroke-width="1.45"/>` +
      line(318, 106, 330, 106, 1.7) +
      txt(339, 106, 'H', { size: 11.5, weight: 700 }) +
      txt(286, 134, 'Ethyl propiolate (sp C–H)', { size: 8.6, opacity: 0.72 }),
      'Structures A, B, C, and D for least acidic compound comparison'
    )
  };

  const prev = window.ChemSVG || { get: () => '', has: () => false };
  window.ChemSVG = {
    get(key) {
      if (GOC_DIAGRAMS[key]) return GOC_DIAGRAMS[key]();
      return prev.get(key);
    },
    has(key) {
      return Boolean(GOC_DIAGRAMS[key]) || prev.has(key);
    }
  };
})();
