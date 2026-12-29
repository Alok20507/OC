/**
 * Crisp monochrome inline SVG diagrams for Chapter 05 — Haloalkanes & Haloarenes.
 * Extends window.ChemSVG so revision.js / test-engine.js / analytics.js resolve Ch 01–05 SVGs seamlessly.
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

  const dline = (x1, y1, x2, y2, w = 1.2, dash = '3 3') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;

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
    txt(x + w / 2, sub ? y + h * 0.36 : y + h / 2, label, { size: 9.8, weight: 700 }) +
    (sub ? txt(x + w / 2, y + h * 0.72, sub, { size: 8.1, opacity: 0.76 }) : '');

  const card = (x, y, w, h, title) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.2"/>` +
    (title ? txt(x + w / 2, y + 15, title, { size: 9.6, weight: 700 }) : '');

  const hexRing = (cx, cy, r = 18) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (60 * i - 90);
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" stroke-width="1.5"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${(r * 0.54).toFixed(1)}" stroke-width="1.2"/>`;
  };

  const HALO_DIAGRAMS = {
    /* 1. Classification of Halides (PDF p. 1) */
    halo_classification: () => S(500, 174,
      card(8, 8, 154, 72, 'Allylic Halide (sp³ C)') +
      txt(85, 42, 'CH₂=CH–CH₂–X', { size: 10.5, weight: 600 }) +
      txt(85, 62, 'X on C next to C=C', { size: 8.2, opacity: 0.74 }) +

      card(173, 8, 154, 72, 'Vinylic Halide (sp² C)') +
      txt(250, 42, 'CH₂=CH–X', { size: 10.5, weight: 600 }) +
      txt(250, 62, 'X directly on C=C', { size: 8.2, opacity: 0.74 }) +

      card(338, 8, 154, 72, 'Benzylic vs Aryl') +
      txt(415, 40, 'Ph–CH₂–X  (Benzylic, sp³)', { size: 9.2, weight: 600 }) +
      txt(415, 60, 'Ph–X  (Aryl, sp²)', { size: 9.2, weight: 600, opacity: 0.85 }) +

      card(8, 92, 236, 74, 'Gem-Dihalide (Alkylidene)') +
      txt(126, 126, 'CH₃–CH(Cl)₂   [1,1-dichloro]', { size: 10, weight: 600 }) +
      txt(126, 146, 'Both X atoms on the SAME carbon', { size: 8.3, opacity: 0.74 }) +

      card(256, 92, 236, 74, 'Vic-Dihalide (Alkylene)') +
      txt(374, 126, 'Cl–CH₂–CH₂–Cl   [1,2-dichloro]', { size: 10, weight: 600 }) +
      txt(374, 146, 'X atoms on ADJACENT carbons', { size: 8.3, opacity: 0.74 }),
      'Classification of allyl, vinyl, benzyl, aryl, geminal, and vicinal halides'
    ),

    /* 2. SN1 vs SN2 Energy Profile Graphs (PDF p. 2) */
    halo_sn1_sn2_graphs: () => S(500, 178,
      card(8, 8, 236, 162, 'SN1 Energy Profile (2 Steps, Carbocation)') +
      arrow(32, 148, 32, 34, 1.3) + arrow(32, 148, 224, 148, 1.3) +
      txt(24, 90, 'PE', { size: 8.5, weight: 600 }) + txt(128, 160, 'Reaction Coordinate', { size: 8.2, opacity: 0.76 }) +
      `<path d="M40,126 C56,126 66,46 86,46 C106,46 112,96 128,96 C144,96 150,62 166,62 C182,62 192,134 216,134" stroke-width="2" fill="none"/>` +
      dline(40, 126, 86, 126, 1) + dline(86, 46, 86, 126, 1) +
      txt(86, 36, 'TS₁ (RDS)', { size: 8.2, weight: 700 }) +
      txt(128, 110, 'R⁺ Int.', { size: 8.2, weight: 700 }) +
      txt(166, 52, 'TS₂', { size: 8.1, weight: 600 }) +
      txt(52, 136, 'R–X', { size: 8, opacity: 0.8 }) + txt(204, 142, 'R–Nu', { size: 8, opacity: 0.8 }) +
      txt(74, 86, 'Ea₁', { size: 8.2, weight: 600 }) +

      card(256, 8, 236, 162, 'SN2 Energy Profile (1 Step, Concerted)') +
      arrow(280, 148, 280, 34, 1.3) + arrow(280, 148, 472, 148, 1.3) +
      txt(272, 90, 'PE', { size: 8.5, weight: 600 }) + txt(376, 160, 'Reaction Coordinate', { size: 8.2, opacity: 0.76 }) +
      `<path d="M288,122 C318,122 338,48 376,48 C414,48 430,134 464,134" stroke-width="2" fill="none"/>` +
      dline(288, 122, 376, 122, 1) + dline(376, 48, 376, 122, 1) +
      txt(376, 36, '[Nu···C···X]‡ (TS)', { size: 8.3, weight: 700 }) +
      txt(304, 133, 'R–X + Nu⁻', { size: 7.8, opacity: 0.8 }) + txt(446, 142, 'R–Nu + X⁻', { size: 7.8, opacity: 0.8 }) +
      txt(364, 88, 'Ea', { size: 8.2, weight: 600 }),
      'Energy coordinate graphs for SN1 and SN2 reactions'
    ),

    /* 3. Substrates that resist SN1 / SN2 (PDF p. 2) */
    halo_no_sn: () => S(500, 114,
      card(8, 8, 484, 98, 'Halides That Resist SN1 / SN2 Substitution') +
      pillBox(20, 34, 108, 56, 'Aryl (Ph–X)', 'sp² · partial C=X') +
      pillBox(137, 34, 108, 56, 'Vinyl (C=C–X)', 'sp² · partial C=X') +
      pillBox(254, 34, 112, 56, 'Bridgehead–X', 'Bredt rule · no R⁺') +
      pillBox(375, 34, 106, 56, 'Neopentyl–X', 'β-branching blocks SN2'),
      'Substrates unreactive towards SN1 and SN2 reactions'
    ),

    /* 4. Darzen's Reaction Stereochemistry (PDF p. 5) */
    halo_darzen_sni: () => S(500, 118,
      card(8, 8, 484, 102, 'Darzen’s Reaction — R–OH + SOCl₂ → R–Cl + SO₂↑ + HCl↑ (Purest Alkyl Halide)') +
      pillBox(24, 42, 116, 48, 'R–OH + SOCl₂', 'Chiral alcohol') +
      arrow(140, 56, 232, 46, 1.4) + txt(186, 40, 'Neat (SNi)', { size: 8.5, weight: 700 }) +
      pillBox(234, 30, 120, 32, 'R–Cl (Retention)', 'Same configuration') +
      arrow(140, 76, 232, 86, 1.4) + txt(186, 94, 'Pyridine (SN2)', { size: 8.5, weight: 700 }) +
      pillBox(234, 70, 120, 32, 'R–Cl (Inversion)', 'Inverted config.') +
      pillBox(368, 34, 110, 62, 'Allylic ROH', 'SNi′ (6-MCTS) · double bond shifts'),
      'Darzen reaction stereochemistry: SNi retention vs pyridine SN2 inversion'
    ),

    /* 5. Halogen Exchange (PDF pp. 7–8) */
    halo_halogen_exchange: () => S(500, 114,
      card(8, 8, 236, 98, 'Finkelstein Reaction (R–I)') +
      txt(126, 48, 'R–Cl/Br + NaI', { size: 10.2, weight: 600 }) +
      arrow(56, 68, 196, 68, 1.4) + txt(126, 60, 'Dry Acetone (SN2)', { size: 8.3, weight: 700 }) +
      txt(126, 84, 'R–I  +  NaCl↓ / NaBr↓ (ppt)', { size: 9.6, weight: 600 }) +

      card(256, 8, 236, 98, 'Swarts Reaction (R–F)') +
      txt(374, 48, 'R–Cl/Br + Metallic F', { size: 10.2, weight: 600 }) +
      arrow(304, 68, 444, 68, 1.4) + txt(374, 60, 'AgF · Hg₂F₂ · CoF₂ · SbF₃', { size: 8.1, weight: 700 }) +
      txt(374, 84, 'R–F  (Best method for fluorides)', { size: 9.5, weight: 600 }),
      'Finkelstein and Swarts halogen exchange reactions'
    ),

    /* 6. Ambident Nucleophiles: K+ vs Ag+ (PDF p. 8) */
    halo_ambident_ag: () => S(500, 122,
      card(8, 8, 236, 106, 'Cyanide: KCN (Ionic) vs AgCN (Covalent)') +
      txt(66, 48, 'R–X + KCN', { size: 9.5, weight: 600 }) + arrow(104, 48, 148, 48, 1.3) + txt(190, 48, 'R–CN (Cyanide)', { size: 9.2, weight: 700 }) +
      txt(66, 76, 'R–X + AgCN', { size: 9.5, weight: 600 }) + arrow(106, 76, 148, 76, 1.3) + txt(190, 76, 'R–NC (Isocyanide)', { size: 9.1, weight: 700 }) +
      txt(126, 98, 'C-attack (ionic) · N-attack (covalent)', { size: 8, opacity: 0.75 }) +

      card(256, 8, 236, 106, 'Nitrite: KNO₂ (Ionic) vs AgNO₂ (Covalent)') +
      txt(314, 48, 'R–X + KNO₂', { size: 9.5, weight: 600 }) + arrow(354, 48, 396, 48, 1.3) + txt(440, 48, 'R–ONO (Nitrite)', { size: 9.2, weight: 700 }) +
      txt(314, 76, 'R–X + AgNO₂', { size: 9.5, weight: 600 }) + arrow(356, 76, 396, 76, 1.3) + txt(440, 76, 'R–NO₂ (Nitro)', { size: 9.2, weight: 700 }) +
      txt(374, 98, 'O-attack (ionic) · N-attack (covalent)', { size: 8, opacity: 0.75 }),
      'Ambident nucleophile reactions with KCN, AgCN, KNO2, and AgNO2'
    ),

    /* 7. Reactions with Metals Summary (PDF p. 9) */
    halo_metals_summary: () => S(500, 128,
      card(8, 8, 484, 112, 'Coupling & Organometallic Reactions (Na / Cu / Mg in Dry Ether)') +
      pillBox(20, 34, 110, 34, 'Wurtz', '2 R–X + 2Na → R–R') +
      pillBox(138, 34, 110, 34, 'Fittig', '2 Ar–X + 2Na → Ar–Ar') +
      pillBox(256, 34, 112, 34, 'Wurtz–Fittig', 'R–X + Ar–X → Ar–R') +
      pillBox(376, 34, 104, 34, 'Ullmann', '2 Ar–I + Cu/Δ → Ar–Ar') +
      pillBox(20, 76, 460, 32, 'Grignard:  R–X + Mg (dry ether) → R–MgX   |   + H₂O / ROH / RNH₂ / RC≡CH → R–H   |   + CO₂ → R–COOH'),
      'Wurtz, Fittig, Wurtz-Fittig, Ullmann, and Grignard reactions'
    ),

    /* 8. Chlorobenzene Resonance (PDF pp. 14, 16) */
    halo_aryl_res: () => S(500, 120,
      card(8, 8, 484, 104, 'Resonance in Chlorobenzene (+M/+R directs o/p; Partial C=Cl makes ArSN inert)') +
      hexRing(74, 66, 20) + line(74, 46, 74, 32, 1.5) + txt(74, 24, 'Cl', { size: 9.8, weight: 700 }) +
      txt(136, 66, '↔', { size: 14, weight: 700 }) +
      hexRing(198, 66, 20) + line(196, 46, 196, 32, 1.5) + line(200, 46, 200, 32, 1.5) + txt(198, 24, 'Cl⁺', { size: 9.5, weight: 700 }) + txt(226, 56, '⁻', { size: 12, weight: 700 }) +
      txt(260, 66, '↔', { size: 14, weight: 700 }) +
      hexRing(322, 66, 20) + line(320, 46, 320, 32, 1.5) + line(324, 46, 324, 32, 1.5) + txt(322, 24, 'Cl⁺', { size: 9.5, weight: 700 }) + txt(322, 95, '⁻', { size: 12, weight: 700 }) +
      txt(384, 66, '↔', { size: 14, weight: 700 }) +
      hexRing(442, 66, 20) + line(440, 46, 440, 32, 1.5) + line(444, 46, 444, 32, 1.5) + txt(442, 24, 'Cl⁺', { size: 9.5, weight: 700 }) + txt(414, 56, '⁻', { size: 12, weight: 700 }),
      'Chlorobenzene resonance structures showing partial double bond and ortho-para electron density'
    ),

    /* 9. ArSN2 / Dow's Process Conditions Ladder (PDF p. 17) */
    halo_arsn2_order: () => S(500, 120,
      card(8, 8, 484, 104, 'ArSN2 Reactivity — Adding –NO₂ at o/p Dramatically Lowers Required Temperature') +
      pillBox(20, 36, 106, 62, 'Chlorobenzene', '623 K · 300 atm') +
      arrow(128, 67, 140, 67, 1.3) +
      pillBox(142, 36, 106, 62, 'p-NO₂–Ar–Cl', '443 K (NaOH)') +
      arrow(250, 67, 262, 67, 1.3) +
      pillBox(264, 36, 106, 62, '2,4-diNO₂–Ar–Cl', '368 K (NaOH)') +
      arrow(372, 67, 384, 67, 1.3) +
      pillBox(386, 36, 94, 62, 'Picryl Chloride', 'Warm H₂O (no NaOH!)'),
      'ArSN2 reactivity ladder with increasing ortho and para nitro groups'
    )
  };

  const prev = window.ChemSVG || { get: () => '', has: () => false };
  window.ChemSVG = {
    get(key) {
      if (HALO_DIAGRAMS[key]) return HALO_DIAGRAMS[key]();
      return prev.get(key);
    },
    has(key) {
      return Boolean(HALO_DIAGRAMS[key]) || prev.has(key);
    }
  };
})();
