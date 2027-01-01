/**
 * Crisp monochrome inline SVG diagrams for Chapter 06 — Alcohols, Phenols & Ethers.
 * Extends window.ChemSVG so revision.js / test-engine.js / analytics.js resolve Ch 01–06 SVGs seamlessly.
 */
(function () {
  const S = (w, h, inner, label) =>
    `<svg class="chem-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

  const txt = (x, y, s, opts = {}) => {
    const size = opts.size || 11;
    const anchor = opts.anchor || 'middle';
    const weight = opts.weight || 500;
    const opacity = opts.opacity != null ? ` opacity="${opts.opacity}"` : '';
    const fill = opts.fill || 'currentColor';
    const style = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" text-anchor="${anchor}" dominant-baseline="central" fill="${fill}" stroke="none"${opacity}${style}>${s}</text>`;
  };

  const line = (x1, y1, x2, y2, w = 1.6) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${w}"/>`;

  const arrow = (x1, y1, x2, y2, w = 1.5) => {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const px = -uy * 3.8, py = ux * 3.8;
    const bx = x2 - ux * 6.5, by = y2 - uy * 6.5;
    return line(x1, y1, x2, y2, w) +
      `<polyline points="${(bx + px).toFixed(1)},${(by + py).toFixed(1)} ${x2},${y2} ${(bx - px).toFixed(1)},${(by - py).toFixed(1)}" stroke-width="${w}"/>`;
  };

  const pillBox = (x, y, w, h, label, sub = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--surface)" stroke="currentColor" stroke-width="1.2"/>` +
    txt(x + w / 2, sub ? y + h * 0.36 : y + h / 2, label, { size: 9.6, weight: 700 }) +
    (sub ? txt(x + w / 2, y + h * 0.72, sub, { size: 7.9, opacity: 0.76 }) : '');

  const card = (x, y, w, h, title) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.2"/>` +
    (title ? txt(x + w / 2, y + 15, title, { size: 9.5, weight: 700 }) : '');

  const ALC_DIAGRAMS = {
    /* 1. Classification of Alcohols, Phenols & Ethers (PDF p. 1) */
    alc_classification: () => S(500, 174,
      card(8, 8, 154, 72, 'Alcohols (R–OH, sp³ C)') +
      txt(85, 41, '1° R–CH₂OH · 2° R₂CHOH', { size: 8.8, weight: 600 }) +
      txt(85, 61, '3° R₃COH (carbon degree)', { size: 8.1, opacity: 0.74 }) +

      card(173, 8, 154, 72, 'Special Types') +
      txt(250, 39, 'Allyl: CH₂=CH–CH₂OH', { size: 8.7, weight: 600 }) +
      txt(250, 56, 'Vinyl: CH₂=CH–OH (enol)', { size: 8.4, opacity: 0.8 }) +
      txt(250, 71, 'Benzyl: Ph–CH₂OH (arom. alc.)', { size: 8.1, opacity: 0.74 }) +

      card(338, 8, 154, 72, 'Phenols (Ar–OH, sp² C)') +
      txt(415, 40, '–OH directly on ring', { size: 8.7, weight: 600 }) +
      txt(415, 59, 'Catechol · Resorcinol · Quinol', { size: 7.9, opacity: 0.74 }) +

      card(8, 92, 236, 74, 'Symmetrical vs Unsymmetrical Ethers') +
      txt(126, 124, 'Simple: R–O–R   (e.g., Et–O–Et)', { size: 9.2, weight: 600 }) +
      txt(126, 145, 'Mixed: R–O–R′   (e.g., Ph–O–CH₃, anisole)', { size: 8.8, opacity: 0.78 }) +

      card(256, 92, 236, 74, 'Dihydric Phenols (1,2 / 1,3 / 1,4)') +
      txt(374, 124, '1,2 = Catechol  ·  1,3 = Resorcinol', { size: 9.0, weight: 600 }) +
      txt(374, 145, '1,4 = Quinol (Hydroquinone)  ·  Carbolic = PhOH', { size: 8.2, opacity: 0.76 }),
      'Classification of alcohols, phenols, and ethers'
    ),

    /* 2. Alkene -> Alcohol 3-Way Comparison (PDF pp. 1–3) */
    alc_hydration_compare: () => S(500, 148,
      card(8, 8, 154, 132, '1. Acid Hydration') +
      pillBox(20, 32, 130, 26, 'H₂O / H⁺ (dil. H₂SO₄)') +
      txt(85, 72, 'Rule: Markovnikov', { size: 8.9, weight: 700 }) +
      txt(85, 91, 'Int.: Carbocation (R⁺)', { size: 8.4 }) +
      txt(85, 108, 'Rearrangement: YES', { size: 8.4, weight: 700 }) +
      txt(85, 126, 'Stereo: Syn + Anti', { size: 8.1, opacity: 0.76 }) +

      card(173, 8, 154, 132, '2. HBO (Hydroboration)') +
      pillBox(185, 32, 130, 26, '1. B₂H₆/THF  2. H₂O₂/OH⁻') +
      txt(250, 72, 'Rule: Anti-Markovnikov', { size: 8.9, weight: 700 }) +
      txt(250, 91, 'Int.: 4-MCTS (no R⁺)', { size: 8.4 }) +
      txt(250, 108, 'Rearrangement: NO', { size: 8.4, weight: 700 }) +
      txt(250, 126, 'Stereo: SYN addition', { size: 8.1, opacity: 0.76 }) +

      card(338, 8, 154, 132, '3. OMDM (Oxymercuration)') +
      pillBox(350, 32, 130, 26, '1. Hg(OAc)₂,H₂O 2. NaBH₄') +
      txt(415, 72, 'Rule: Markovnikov', { size: 8.9, weight: 700 }) +
      txt(415, 91, 'Int.: Cyclic Hg²⁺ ion', { size: 8.4 }) +
      txt(415, 108, 'Rearrangement: NO', { size: 8.4, weight: 700 }) +
      txt(415, 126, 'Stereo: ANTI (oxymerc.)', { size: 8.1, opacity: 0.76 }),
      'Comparison of acid hydration, hydroboration-oxidation, and oxymercuration-demercuration'
    ),

    /* 3. Grignard Preparation of Alcohols (PDF p. 4) */
    alc_grignard_prep: () => S(500, 122,
      card(8, 8, 484, 106, 'Alcohols via Grignard Reagent (R′MgX / dry ether, then H₃O⁺)') +
      pillBox(20, 36, 108, 62, 'HCHO (1C)', '→ 1° Alcohol (R′CH₂OH)') +
      pillBox(137, 36, 108, 62, 'RCHO', '→ 2° Alcohol (RCH(OH)R′)') +
      pillBox(254, 36, 108, 62, 'RCOR (Ketone)', '→ 3° Alcohol (R₂R′COH)') +
      pillBox(371, 36, 109, 62, 'RCOCl / Ester (2 eq)', '→ 3° Alcohol (RC(R′)₂OH)'),
      'Grignard reagent reactions giving primary, secondary, and tertiary alcohols'
    ),

    /* 4. Oxidation & Cu/573 K Dehydrogenation Ladder (PDF pp. 7–8) */
    alc_oxidation_ladder: () => S(500, 146,
      card(8, 8, 484, 130, 'Oxidation & Catalytic Dehydrogenation of Alcohols') +
      pillBox(22, 34, 92, 34, '1° Alcohol', 'R–CH₂OH') +
      arrow(114, 51, 188, 51, 1.5) + txt(151, 39, 'PCC · PDC · Cu/573K', { size: 7.4, weight: 700 }) +
      pillBox(190, 34, 92, 34, 'Aldehyde', 'R–CHO') +
      arrow(282, 51, 358, 51, 1.5) + txt(320, 39, 'KMnO₄ / K₂Cr₂O₇', { size: 7.4, weight: 700 }) +
      pillBox(360, 34, 118, 34, 'Carboxylic Acid', 'R–COOH (Jones/H⁺)') +

      pillBox(22, 86, 116, 36, '2° Alcohol (R₂CHOH)') +
      arrow(138, 104, 198, 104, 1.4) + txt(168, 92, 'CrO₃ / Cu', { size: 7.6, weight: 700 }) +
      pillBox(200, 86, 94, 36, 'Ketone', 'R–CO–R') +

      pillBox(308, 86, 76, 36, '3° Alcohol', 'no α-H') +
      arrow(384, 104, 414, 104, 1.4) + txt(399, 92, 'Cu/573K', { size: 7.2, weight: 700 }) +
      pillBox(416, 86, 62, 36, 'Alkene', 'dehydr.'),
      'Oxidation and copper dehydrogenation pathways for 1°, 2°, and 3° alcohols'
    ),

    /* 5. Distinction Tests for Alcohols (PDF pp. 6, 8, 22) */
    alc_tests_summary: () => S(500, 128,
      card(8, 8, 154, 112, 'Lucas Test (HCl/ZnCl₂)') +
      txt(85, 44, '3° → Immediate turbidity', { size: 8.6, weight: 700 }) +
      txt(85, 65, '2° → Turbidity in ~5 min', { size: 8.4 }) +
      txt(85, 86, '1° → No turbidity (RT)', { size: 8.3, opacity: 0.78 }) +
      txt(85, 104, 'Bridgehead ROH → No rxn', { size: 7.6, opacity: 0.7 }) +

      card(173, 8, 154, 112, 'Victor Meyer (RBC)') +
      txt(250, 44, '1° → Nitrolic → RED', { size: 8.6, weight: 700 }) +
      txt(250, 65, '2° → Pseudonitrol → BLUE', { size: 8.4 }) +
      txt(250, 86, '3° → No rxn → COLORLESS', { size: 8.3, opacity: 0.78 }) +
      txt(250, 104, 'P+I₂ → AgNO₂ → HNO₂ → NaOH', { size: 7.3, opacity: 0.7 }) +

      card(338, 8, 154, 112, 'CAN & Neutral FeCl₃') +
      txt(415, 44, 'Alcohol + CAN → RED', { size: 8.5, weight: 700 }) +
      txt(415, 63, '([Ce(NH₄)₂(NO₃)₆])', { size: 7.5, opacity: 0.74 }) +
      txt(415, 85, 'Phenol + FeCl₃ → VIOLET', { size: 8.5, weight: 700 }) +
      txt(415, 104, 'Distinguishes ArOH vs ROH', { size: 7.5, opacity: 0.74 }),
      'Lucas, Victor Meyer, CAN, and neutral FeCl3 tests'
    ),

    /* 6. Four Industrial/Lab Preparations of Phenol (PDF pp. 9–10) */
    phenol_prep_routes: () => S(500, 134,
      card(8, 8, 484, 118, 'Four Key Methods of Preparation of Phenol (C₆H₅OH)') +
      card(18, 30, 112, 86, '1. Dow’s Process') +
      txt(74, 62, 'PhCl + NaOH', { size: 8.4 }) +
      txt(74, 79, '623 K · 300 atm', { size: 8.2, weight: 700 }) +
      txt(74, 96, 'then HCl → PhOH', { size: 8.0, opacity: 0.8 }) +

      card(136, 30, 112, 86, '2. Sulphonic Acid') +
      txt(192, 62, 'PhH → Oleum', { size: 8.4 }) +
      txt(192, 79, '→ NaOH (fused)', { size: 8.2, weight: 700 }) +
      txt(192, 96, 'then H⁺ → PhOH', { size: 8.0, opacity: 0.8 }) +

      card(254, 30, 112, 86, '3. Diazonium Salt') +
      txt(310, 62, 'PhNH₂ → BDC', { size: 8.4 }) +
      txt(310, 79, '→ Warm H₂O', { size: 8.2, weight: 700 }) +
      txt(310, 96, '→ PhOH + N₂↑', { size: 8.0, opacity: 0.8 }) +

      card(372, 30, 110, 86, '4. Cumene Route') +
      txt(427, 62, 'O₂ → Hydroperoxide', { size: 7.7 }) +
      txt(427, 79, '→ H₃O⁺ / Δ', { size: 8.2, weight: 700 }) +
      txt(427, 96, '→ PhOH + Acetone', { size: 7.9, opacity: 0.8 }),
      'Four preparations of phenol: Dow process, sulphonic acid, diazonium salt, and cumene'
    ),

    /* 7. Phenol EAS & Named Reactions Hub (PDF pp. 11–16) */
    phenol_eas_named: () => S(500, 156,
      card(8, 8, 484, 140, 'Chemical Reactions of Phenol — Directing Effect (+M) & Named Reactions') +
      pillBox(20, 34, 148, 44, 'Nitration', 'dil. HNO₃ → o/p-NP | conc. → Picric acid') +
      pillBox(176, 34, 148, 44, 'Bromination', 'Br₂/CS₂ → p-Br | Br₂/H₂O → 2,4,6-triBr') +
      pillBox(332, 34, 148, 44, 'Zn Dust / Oxidation', 'Zn, Δ → PhH | Na₂Cr₂O₇ → Benzoquinone') +
      pillBox(20, 88, 224, 46, 'Kolbe’s Reaction (Salicylic Acid)', 'PhOH + NaOH → PhONa → CO₂/140°C → H⁺') +
      pillBox(256, 88, 224, 46, 'Reimer–Tiemann (Salicylaldehyde)', 'PhOH + CHCl₃/NaOH (:CCl₂) → H⁺ → o-CHO (major)'),
      'Summary of phenol nitration, bromination, Kolbe, Reimer-Tiemann, zinc dust, and oxidation'
    ),

    /* 8. Williamson Ether Synthesis & HX Cleavage Rules (PDF pp. 16–20) */
    ether_williamson_hx: () => S(500, 152,
      card(8, 8, 236, 136, 'Williamson Ether Synthesis (SN2)') +
      pillBox(22, 34, 208, 30, 'R–ONa  +  R′–X (1°)  →  R–O–R′') +
      txt(126, 80, '• R′–X MUST be unhindered (Me / 1°)', { size: 8.3, weight: 600 }) +
      txt(126, 98, '• 3° R–X + R′ONa → Alkene (E2!)', { size: 8.3, weight: 700 }) +
      txt(126, 116, '• To make t-Bu–O–Me: use t-BuONa + MeCl', { size: 7.9, opacity: 0.78 }) +
      txt(126, 132, '• Aryl–X (PhBr) does NOT react (sp²)', { size: 7.9, opacity: 0.78 }) +

      card(256, 8, 236, 136, 'Cleavage of Ethers with HX (HI/HBr)') +
      pillBox(270, 34, 208, 30, 'R–O–R′ + HI → R–OH + R′–I') +
      txt(374, 80, '• Both 1°/2° → SN2 at smaller C (I⁻)', { size: 8.3, weight: 600 }) +
      txt(374, 98, '• Any 3°/benzyl/allyl → SN1 (R⁺ takes I⁻)', { size: 8.3, weight: 700 }) +
      txt(374, 116, '• Ph–O–R + HI → PhOH + R–I (sp² safe!)', { size: 7.9, opacity: 0.78 }) +
      txt(374, 132, '• Excess HI / Δ → gives 2 alkyl iodides', { size: 7.9, opacity: 0.78 }),
      'Williamson ether synthesis constraints and HX cleavage rules'
    )
  };

  const prev = window.ChemSVG || { get: () => '', has: () => false };
  window.ChemSVG = {
    get(key) {
      if (ALC_DIAGRAMS[key]) return ALC_DIAGRAMS[key]();
      return prev.get(key);
    },
    has(key) {
      return Boolean(ALC_DIAGRAMS[key]) || prev.has(key);
    }
  };
})();
