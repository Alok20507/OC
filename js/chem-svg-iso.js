/**
 * Crisp monochrome inline SVG diagrams for Chapter 03 — Isomerism.
 * Extends window.ChemSVG so revision.js / test-engine.js / analytics.js resolve Ch 01, Ch 02 & Ch 03 SVGs seamlessly.
 */
(function () {
  const S = (w, h, inner, label) =>
    `<svg class="chem-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

  const txt = (x, y, s, opts = {}) => {
    const size = opts.size || 11.5;
    const anchor = opts.anchor || 'middle';
    const weight = opts.weight || 500;
    const opacity = opts.opacity != null ? ` opacity="${opts.opacity}"` : '';
    const fill = opts.fill || 'currentColor';
    const style = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" text-anchor="${anchor}" dominant-baseline="central" fill="${fill}" stroke="none"${opacity}${style}>${s}</text>`;
  };

  const line = (x1, y1, x2, y2, w = 1.6) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${w}"/>`;

  const dline = (x1, y1, x2, y2, w = 1.3, dash = '3 3') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;

  const dblLine = (x1, y1, x2, y2, offset = 2.3, w = 1.5) => {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * offset, ny = (dx / len) * offset;
    return line(x1 + nx, y1 + ny, x2 + nx, y2 + ny, w) + line(x1 - nx, y1 - ny, x2 - nx, y2 - ny, w);
  };

  const pillBox = (x, y, w, h, label, sub = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--surface)" stroke="currentColor" stroke-width="1.25"/>` +
    txt(x + w / 2, sub ? y + h * 0.36 : y + h / 2, label, { size: 10.2, weight: 700 }) +
    (sub ? txt(x + w / 2, y + h * 0.72, sub, { size: 8.3, opacity: 0.74 }) : '');

  const card = (x, y, w, h, title) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.2"/>` +
    (title ? txt(x + w / 2, y + 16, title, { size: 9.8, weight: 700 }) : '');

  const ISO_DIAGRAMS = {
    /* 1. Types of Isomerism Tree (PDF p. 1) */
    iso_tree: () => S(480, 178,
      pillBox(170, 8, 140, 28, 'ISOMERISM', 'Same MF, Same DU') +
      line(240, 36, 240, 48, 1.3) +
      line(80, 48, 412, 48, 1.3) +
      line(80, 48, 80, 60, 1.3) +
      line(276, 48, 276, 60, 1.3) +
      line(412, 48, 412, 60, 1.3) +
      pillBox(8, 60, 144, 32, 'Structural Isomers', 'Diff. connectivity') +
      pillBox(194, 60, 164, 32, 'Stereoisomers (Config.)', 'Diff. 3D space (separable)') +
      pillBox(366, 60, 106, 32, 'Conformers', 'σ-rotamers (not true)') +
      line(80, 92, 80, 106, 1.2) +
      pillBox(8, 106, 144, 62, '6 Types (CI→PI→MI→FI)', '') +
      txt(80, 128, '1. Chain   2. Position', { size: 8.6, opacity: 0.8 }) +
      txt(80, 142, '3. Metamerism   4. Functional', { size: 8.6, opacity: 0.8 }) +
      txt(80, 156, '5. Tautomerism   6. Ring-Chain', { size: 8.6, opacity: 0.8 }) +
      line(276, 92, 276, 106, 1.2) +
      line(222, 106, 328, 106, 1.2) +
      line(222, 106, 222, 118, 1.2) +
      line(328, 106, 328, 118, 1.2) +
      pillBox(164, 118, 104, 48, 'Geometrical', 'Cis/Trans · E/Z') +
      pillBox(276, 118, 104, 48, 'Optical', 'Enant. · Diast. · Meso') +
      line(412, 92, 412, 118, 1.2) +
      pillBox(388, 118, 84, 48, 'Low Barrier', 'Free rotation'),
      'Classification tree of isomerism'
    ),

    /* 2. Chain Isomerism Examples (PDF p. 1) */
    iso_ci_examples: () => S(480, 108,
      card(8, 8, 464, 92, 'C₅H₁₂ — Same Molecular Formula, Different Parent Chain Length') +
      // n-pentane
      `<polyline points="30,66 56,48 82,66 108,48 134,66" stroke-width="1.8"/>` +
      txt(82, 84, 'n-Pentane (5 C chain)', { size: 9.2, weight: 600 }) +
      // isopentane
      `<polyline points="196,66 222,48 248,66 274,48" stroke-width="1.8"/>` +
      line(222, 48, 222, 30, 1.8) +
      txt(235, 84, 'Isopentane (4 C chain)', { size: 9.2, weight: 600 }) +
      // neopentane
      line(372, 54, 372, 30, 1.8) + line(372, 54, 372, 74, 1.8) +
      line(372, 54, 348, 54, 1.8) + line(372, 54, 396, 54, 1.8) +
      txt(372, 88, 'Neopentane (3 C chain)', { size: 9.2, weight: 600 }) +
      txt(436, 54, 'Priority:\nRTFMCP', { size: 8.6, opacity: 0.72 }),
      'Chain isomers of pentane'
    ),

    /* 3. Keto-Enol Tautomerism (PDF p. 4) */
    iso_tautomerism: () => S(480, 146,
      card(8, 8, 226, 130, 'Keto ⇌ Enol (Requires α-H)') +
      txt(42, 66, 'CH₃', { size: 11, weight: 600 }) +
      line(56, 66, 76, 66, 1.6) +
      txt(84, 66, 'C', { size: 12, weight: 700 }) +
      dblLine(84, 57, 84, 38, 2, 1.4) + txt(84, 30, 'O', { size: 11, weight: 700 }) +
      line(92, 66, 112, 66, 1.6) +
      txt(126, 66, 'CH₃', { size: 11, weight: 600 }) +
      txt(84, 92, 'Keto (~99.9%)', { size: 9, opacity: 0.75 }) +
      // eq arrows
      line(146, 62, 166, 62, 1.3) + `<polyline points="162,59 166,62" stroke-width="1.3"/>` +
      line(146, 70, 166, 70, 1.3) + `<polyline points="150,73 146,70" stroke-width="1.3"/>` +
      txt(196, 66, 'H₂C=C–CH₃', { size: 9.5, weight: 600 }) +
      line(195, 58, 195, 42, 1.4) + txt(195, 34, 'OH', { size: 10, weight: 700 }) +
      txt(195, 92, 'Enol (<0.1%)', { size: 9, opacity: 0.75 }) +
      txt(121, 116, 'Dynamic equilibrium · Acid / Base catalyzed', { size: 8.5, opacity: 0.72 }) +

      card(246, 8, 226, 130, 'High Enol Content — Intramol. H-Bond') +
      txt(306, 62, 'O', { size: 11.5, weight: 700 }) +
      dline(316, 62, 348, 62, 1.4, '3 2.5') +
      txt(356, 62, 'H', { size: 11, weight: 700 }) +
      line(364, 62, 378, 62, 1.4) + txt(387, 62, 'O', { size: 11.5, weight: 700 }) +
      line(306, 71, 306, 89, 1.6) + line(309, 71, 309, 89, 1.4) +
      line(387, 71, 387, 89, 1.6) +
      `<polyline points="306,89 346,104 387,89" stroke-width="1.6"/>` +
      line(346, 100, 383, 86, 1.3) +
      txt(346, 42, '6-membered chelate ring (~76% enol)', { size: 8.8, weight: 600 }) +
      txt(359, 120, 'Acetylacetone: conjugated + H-bonded', { size: 8.5, opacity: 0.72 }),
      'Keto-enol tautomerism and intramolecular H-bonding in acetylacetone'
    ),

    /* 4. Conditions for GI (PDF p. 7) */
    iso_gi_conditions: () => S(480, 140,
      card(8, 8, 148, 124, 'Alkene (C=C)') +
      txt(38, 44, 'a', { size: 12, weight: 700 }) + line(45, 48, 64, 62, 1.5) +
      txt(38, 80, 'b', { size: 12, weight: 700 }) + line(45, 76, 64, 62, 1.5) +
      dblLine(64, 62, 98, 62, 2.4, 1.5) +
      line(98, 62, 117, 48, 1.5) + txt(124, 44, 'c', { size: 12, weight: 700 }) +
      line(98, 62, 117, 76, 1.5) + txt(124, 80, 'd', { size: 12, weight: 700 }) +
      txt(82, 104, 'Condition: a ≠ b AND c ≠ d', { size: 9, weight: 700 }) +
      txt(82, 119, 'Propene / 1-butene: NO GI', { size: 8.3, opacity: 0.7 }) +

      card(166, 8, 148, 124, 'Oxime (C=N) & Azo (N=N)') +
      txt(190, 46, 'R', { size: 11, weight: 700 }) + line(198, 49, 214, 62, 1.5) +
      txt(190, 78, 'H', { size: 11, weight: 700 }) + line(198, 75, 214, 62, 1.5) +
      dblLine(214, 62, 250, 62, 2.4, 1.5) + txt(258, 62, 'N', { size: 11.5, weight: 700 }) +
      line(266, 56, 282, 46, 1.5) + txt(293, 44, 'OH', { size: 10.5, weight: 700 }) +
      `<circle cx="268" cy="72" r="1.4" fill="currentColor"/><circle cx="274" cy="75" r="1.4" fill="currentColor"/>` +
      txt(240, 104, 'Syn / Anti (LP acts as group)', { size: 8.9, weight: 700 }) +
      txt(240, 119, 'Ph–N=N–Ph shows GI', { size: 8.3, opacity: 0.7 }) +

      card(324, 8, 148, 124, 'Cumulenes (C=C=…=C)') +
      txt(398, 44, 'Odd # of π bonds → PLANAR', { size: 8.7, weight: 700 }) +
      txt(398, 60, 'abC=C=C=Cab  ⇒  Shows GI', { size: 8.8, opacity: 0.82 }) +
      line(342, 74, 454, 74, 1) +
      txt(398, 92, 'Even # of π bonds → PERP.', { size: 8.7, weight: 700 }) +
      txt(398, 108, 'abC=C=Cab  ⇒  NO GI', { size: 8.8, opacity: 0.82 }) +
      txt(398, 121, '(Can show Optical if a≠b!)', { size: 8.1, opacity: 0.7 }),
      'Conditions for geometrical isomerism in alkenes, oximes, azo compounds, and cumulenes'
    ),

    /* 5. Special G.I. Cases: Cycloalkane, Spiro, Polyphenyl, Cycloalkene (PDF p. 9) */
    iso_gi_cases: () => S(480, 152,
      card(8, 8, 112, 136, 'Cycloalkanes') +
      `<polygon points="64,38 36,84 92,84" stroke-width="1.6"/>` +
      txt(30, 94, 'Me', { size: 8.5, weight: 700 }) + txt(98, 94, 'Me', { size: 8.5, weight: 700 }) +
      txt(64, 112, '≥2 sp³ C with', { size: 8.5 }) +
      txt(64, 124, 'diff. groups', { size: 8.5 }) +
      txt(64, 136, 'Shows Cis/Trans', { size: 8.3, weight: 700 }) +

      card(126, 8, 112, 136, 'Spiro Systems') +
      `<polygon points="148,66 165,48 182,66 165,84" stroke-width="1.5"/>` +
      `<polygon points="182,66 199,48 216,66 199,84" stroke-width="1.5"/>` +
      txt(182, 108, 'Even # rings:', { size: 8.5 }) +
      txt(182, 120, 'Perp. → NO GI', { size: 8.5, weight: 700 }) +
      txt(182, 134, 'Odd # rings → GI', { size: 8.3, opacity: 0.78 }) +

      card(244, 8, 112, 136, 'Cycloalkenes') +
      txt(300, 56, 'C₃ to C₇ rings:', { size: 8.8, weight: 600 }) +
      txt(300, 70, 'Only CIS exists', { size: 8.6, opacity: 0.8 }) +
      txt(300, 84, '(NO GI)', { size: 8.6, weight: 700 }) +
      line(262, 98, 338, 98, 1) +
      txt(300, 114, '≥ C₈ (cyclooctene)', { size: 8.6, weight: 700 }) +
      txt(300, 128, 'Both cis & trans!', { size: 8.4, opacity: 0.8 }) +

      card(362, 8, 110, 136, 'Polyphenyl / Bicyclo') +
      txt(417, 50, 'Biphenyls:', { size: 8.8, weight: 700 }) +
      txt(417, 64, 'Bulky o-groups →', { size: 8.3 }) +
      txt(417, 76, 'Atropisomerism', { size: 8.3, weight: 600 }) +
      line(376, 90, 458, 90, 1) +
      txt(417, 106, 'Decalin (fused)', { size: 8.6, weight: 700 }) +
      txt(417, 120, 'cis & trans forms', { size: 8.3, opacity: 0.8 }) +
      txt(417, 134, 'Bridgehead ≥C₈', { size: 8, opacity: 0.7 }),
      'Geometrical isomerism in cycloalkanes, spiro compounds, cycloalkenes, and fused/biphenyl rings'
    ),

    /* 6. Formulas for No. of G.I. (PDF p. 10) */
    iso_gi_formulas: () => S(480, 112,
      card(8, 8, 150, 96, '1. Unsymmetrical Ends') +
      txt(83, 48, 'R₁ ≠ R₂', { size: 10.5, weight: 700 }) +
      txt(83, 72, 'Total GI = 2ⁿ', { size: 13.5, weight: 700 }) +
      txt(83, 92, 'n = # of GI-showing sites', { size: 8.2, opacity: 0.72 }) +

      card(166, 8, 150, 96, '2. Symmetrical (n even)') +
      txt(241, 45, 'R₁ = R₂ ,  n = 2, 4, 6…', { size: 9.6, weight: 600 }) +
      txt(241, 70, '2ⁿ⁻¹ + 2⁽ⁿ/²⁾⁻¹', { size: 12.2, weight: 700 }) +
      txt(241, 92, 'Ex: n=2 → 2+1 = 3 GI', { size: 8.3, opacity: 0.74 }) +

      card(324, 8, 148, 96, '3. Symmetrical (n odd)') +
      txt(398, 45, 'R₁ = R₂ ,  n = 1, 3, 5…', { size: 9.6, weight: 600 }) +
      txt(398, 70, '2ⁿ⁻¹ + 2⁽ⁿ⁻¹⁾/²', { size: 12.2, weight: 700 }) +
      txt(398, 92, 'Ex: n=3 → 4+2 = 6 GI', { size: 8.3, opacity: 0.74 }),
      'Formulas for counting geometrical isomers'
    ),

    /* 7. Optical Activity & Symmetry Elements (PDF pp. 13-14) */
    iso_optical_elements: () => S(480, 146,
      pillBox(140, 8, 200, 28, 'Condition for Optical Activity', 'Non-superimposable mirror image (Chiral)') +
      line(240, 36, 240, 50, 1.3) +
      line(84, 50, 396, 50, 1.3) +
      line(84, 50, 84, 62, 1.3) +
      line(240, 50, 240, 62, 1.3) +
      line(396, 50, 396, 62, 1.3) +
      pillBox(12, 62, 144, 46, 'POS (σ-Plane)', 'Divides into equal halves') +
      pillBox(168, 62, 144, 46, 'COS (i-Center)', 'Opposite rays = same group') +
      pillBox(324, 62, 144, 46, 'AAOS (Sₙ Axis)', 'Rotate 360°/n + Reflect') +
      txt(240, 124, 'If ANY of POS, COS, or AAOS is present  ⇒  ACHIRAL (Optically Inactive)', { size: 9.4, weight: 700 }) +
      txt(240, 138, 'Note: Axis of Symmetry (AOS, Cₙ) alone does NOT destroy chirality (e.g., trans-1,2-Me₂-c-Pr)', { size: 8.2, opacity: 0.72 }),
      'Symmetry elements determining optical activity'
    ),

    /* 8. R/S Rules (PDF p. 15) */
    iso_rs_rules: () => S(480, 142,
      card(8, 8, 226, 126, 'Fischer Projection (CIP 1 → 2 → 3)') +
      line(76, 40, 76, 100, 1.6) + line(46, 70, 106, 70, 1.6) +
      txt(76, 33, '1', { size: 10, weight: 700 }) +
      txt(114, 70, '2', { size: 10, weight: 700 }) +
      txt(76, 109, '3', { size: 10, weight: 700 }) +
      txt(36, 70, '4', { size: 10, weight: 700 }) +
      txt(174, 52, 'Group 4 on VERTICAL:', { size: 9.1, weight: 700 }) +
      txt(174, 66, 'CW = R  ·  ACW = S', { size: 9, opacity: 0.84 }) +
      txt(174, 90, 'Group 4 on HORIZONTAL:', { size: 9.1, weight: 700 }) +
      txt(174, 104, 'CW = S  ·  ACW = R (flip!)', { size: 9, opacity: 0.84 }) +
      txt(121, 124, '1 exchange flips R↔S · 2 exchanges keep same!', { size: 8.3, opacity: 0.74 }) +

      card(246, 8, 226, 126, 'Solid–Dash–Wedge Formula') +
      txt(359, 44, 'Group 4 on DASH (away):', { size: 9.2, weight: 700 }) +
      txt(359, 58, '1→2→3 CW = R  ·  ACW = S', { size: 9, opacity: 0.84 }) +
      line(266, 72, 452, 72, 1) +
      txt(359, 86, 'Group 4 on WEDGE (toward):', { size: 9.2, weight: 700 }) +
      txt(359, 100, '1→2→3 CW = S  ·  ACW = R (flip!)', { size: 9, opacity: 0.84 }) +
      txt(359, 120, 'Group 4 in plane? Swap with dash group once & flip!', { size: 8.2, opacity: 0.74 }),
      'Cahn-Ingold-Prelog R/S assignment rules for Fischer and wedge-dash formulas'
    ),

    /* 9. Calculation of Stereoisomers (PDF pp. 19-20) */
    iso_si_formulas: () => S(480, 126,
      card(8, 8, 150, 110, 'Unsymmetrical') +
      txt(83, 44, 'Total = 2ⁿ', { size: 12.5, weight: 700 }) +
      txt(83, 66, 'Opt. Active (a) = 2ⁿ', { size: 9.2 }) +
      txt(83, 82, 'Meso (m) = 0', { size: 9.2 }) +
      txt(83, 98, 'Racemic pairs = 2ⁿ⁻¹', { size: 8.8, opacity: 0.76 }) +

      card(166, 8, 150, 110, 'Symmetrical (n even)') +
      txt(241, 44, 'a = 2ⁿ⁻¹', { size: 11.2, weight: 700 }) +
      txt(241, 64, 'm = 2⁽ⁿ/²⁾⁻¹', { size: 11.2, weight: 700 }) +
      txt(241, 86, 'Total = a + m', { size: 9.2 }) +
      txt(241, 102, 'Ex: Tartaric (n=2): 2+1 = 3', { size: 8.3, opacity: 0.75 }) +

      card(324, 8, 148, 110, 'Symmetrical (n odd)') +
      txt(398, 44, 'a = 2ⁿ⁻¹ − 2⁽ⁿ⁻¹⁾/²', { size: 10.2, weight: 700 }) +
      txt(398, 64, 'm = 2⁽ⁿ⁻¹⁾/²', { size: 11.2, weight: 700 }) +
      txt(398, 86, 'Total = a + m = 2ⁿ⁻¹', { size: 9.2 }) +
      txt(398, 102, 'Ex: n=3: a=2, m=2 (Total 4)', { size: 8.3, opacity: 0.75 }),
      'Formulas to calculate optical isomers, meso forms, and total stereoisomers'
    ),

    /* 10. Butane Conformational Energy Curve (PDF p. 23) */
    iso_butane_energy: () => S(480, 158,
      // axes
      line(46, 22, 46, 126, 1.4) + line(46, 126, 456, 126, 1.4) +
      txt(20, 74, 'E', { size: 11, weight: 700 }) +
      txt(250, 148, 'Dihedral Angle (θ) — n-Butane C₂–C₃ Rotation', { size: 9.2, weight: 600 }) +
      // curve: 0=max(32), 60=min(104), 120=midmax(48), 180=globalmin(118), 240=midmax(48), 300=min(104), 360=max(32)
      `<path d="M56,32 C84,32 90,104 118,104 C146,104 152,48 184,48 C216,48 220,118 250,118 C280,118 284,48 316,48 C348,48 354,104 382,104 C410,104 416,32 444,32" stroke-width="2.2"/>` +
      // labels
      txt(66, 22, 'Fully Eclipsed (19)', { size: 7.9, weight: 700 }) +
      txt(118, 93, 'Gauche (3.8)', { size: 7.8, weight: 600 }) +
      txt(184, 37, 'Part. Eclipsed (16)', { size: 7.8, weight: 600 }) +
      txt(250, 106, 'ANTI (0 kJ/mol)', { size: 8.2, weight: 700 }) +
      txt(316, 37, 'Part. Eclipsed (16)', { size: 7.8, weight: 600 }) +
      txt(382, 93, 'Gauche (3.8)', { size: 7.8, weight: 600 }) +
      txt(430, 22, 'Fully Ecl. (19)', { size: 7.9, weight: 700 }) +
      // ticks
      txt(56, 134, '0°', { size: 8.2 }) + txt(118, 134, '60°', { size: 8.2 }) +
      txt(184, 134, '120°', { size: 8.2 }) + txt(250, 134, '180°', { size: 8.2 }) +
      txt(316, 134, '240°', { size: 8.2 }) + txt(382, 134, '300°', { size: 8.2 }) +
      txt(444, 134, '360°', { size: 8.2 }),
      'Potential energy diagram for conformational rotation of n-butane'
    ),

    /* 11. Cyclohexane Chair Stability & Ring Flip (PDF p. 25) */
    iso_cyclohexane_chair: () => S(480, 136,
      card(8, 8, 228, 120, 'Chair ⇌ Chair Flip (Axial ↔ Equatorial)') +
      `<polyline points="28,74 52,58 76,68 100,52 76,82 52,72 28,74" stroke-width="1.6"/>` +
      txt(64, 96, 'ax → eq · eq → ax', { size: 8.4, opacity: 0.8 }) +
      line(110, 66, 130, 66, 1.4) + `<polyline points="126,63 130,66" stroke-width="1.3"/>` +
      line(110, 72, 130, 72, 1.4) + `<polyline points="114,75 110,72" stroke-width="1.3"/>` +
      `<polyline points="142,54 166,70 190,60 214,76 190,46 166,56 142,54" stroke-width="1.6"/>` +
      txt(178, 96, 'Bulky group prefers', { size: 8.4, opacity: 0.8 }) +
      txt(178, 108, 'EQUATORIAL (less 1,3-diaxial)', { size: 8, weight: 700 }) +

      card(246, 8, 226, 120, 'Stability Order of Cyclohexane') +
      pillBox(262, 34, 194, 24, 'Chair (0 kcal/mol — Most Stable)') +
      txt(359, 64, '▼', { size: 8, opacity: 0.65 }) +
      pillBox(262, 70, 194, 22, 'Twist-Boat (+5.5 kcal/mol)') +
      txt(359, 97, '▼', { size: 8, opacity: 0.65 }) +
      txt(359, 112, 'Boat (+6.9)  >  Half-Chair (+10.8 kcal/mol)', { size: 9, weight: 700 }),
      'Cyclohexane chair flip and conformational stability order'
    )
  };

  const prev = window.ChemSVG || { get: () => '', has: () => false };
  window.ChemSVG = {
    get(key) {
      if (ISO_DIAGRAMS[key]) return ISO_DIAGRAMS[key]();
      return prev.get(key);
    },
    has(key) {
      return Boolean(ISO_DIAGRAMS[key]) || prev.has(key);
    }
  };
})();
