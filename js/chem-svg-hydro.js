/**
 * Crisp monochrome inline SVG diagrams for Chapter 04 — Hydrocarbons.
 * Chains onto window.ChemSVG so revision.js / test-engine.js / analytics.js resolve Ch 01–04 SVGs seamlessly.
 */
(function () {
  const S = (w, h, inner, label) =>
    `<svg class="chem-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

  const txt = (x, y, s, opts = {}) => {
    const size = opts.size || 11.2;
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

  const pillBox = (x, y, w, h, label, sub = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--surface)" stroke="currentColor" stroke-width="1.25"/>` +
    txt(x + w / 2, sub ? y + h * 0.36 : y + h / 2, label, { size: 10.1, weight: 700 }) +
    (sub ? txt(x + w / 2, y + h * 0.72, sub, { size: 8.2, opacity: 0.74 }) : '');

  const card = (x, y, w, h, title) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.2"/>` +
    (title ? txt(x + w / 2, y + 16, title, { size: 9.8, weight: 700 }) : '');

  const HYDRO_DIAGRAMS = {
    /* 1. Alkane Preparation Summary Tree */
    hc_alkane_prep: () => S(480, 152,
      pillBox(160, 8, 160, 28, 'ALKANE (R–H / R–R)', 'CₙH₂ₙ₊₂ · sp³ C · σ-bonds') +
      line(240, 36, 240, 48, 1.3) +
      line(66, 48, 414, 48, 1.3) +
      [66, 182, 298, 414].map(x => line(x, 48, x, 62, 1.3)).join('') +
      pillBox(8, 62, 116, 40, 'Hydrogenation', 'H₂ / Ni, Pd, Pt · Syn') +
      pillBox(130, 62, 104, 40, 'Zn / dil. HCl', 'R–X → R–H (1°/2°)') +
      pillBox(242, 62, 112, 40, 'Wurtz / Kolbe', '2 R–X → R–R (even C)') +
      pillBox(362, 62, 110, 40, 'Decarboxylation', 'NaOH/CaO (−1 C)') +
      txt(240, 122, 'Wurtz (Na/dry ether): R–I > R–Br > R–Cl · 3° R–X gives disproportionation (alkene + alkane)!', { size: 8.6, opacity: 0.78 }) +
      txt(240, 138, 'Kolbe electrolysis: Alkane + CO₂ at ANODE · H₂ + OH⁻ at CATHODE (solution becomes basic)', { size: 8.6, opacity: 0.78 }),
      'Summary of alkane preparation methods'
    ),

    /* 2. Alkene Preparation & Reduction of Alkynes */
    hc_alkyne_to_alkene: () => S(480, 132,
      pillBox(182, 10, 116, 28, 'R–C≡C–R′', 'Internal Alkyne') +
      line(208, 38, 124, 62, 1.4) + `<polyline points="129,57 124,62 131,64" stroke-width="1.3"/>` +
      line(272, 38, 356, 62, 1.4) + `<polyline points="349,64 356,62 351,57" stroke-width="1.3"/>` +
      txt(138, 44, 'H₂ / Lindlar (Pd-BaSO₄)', { size: 8.5, weight: 700 }) +
      txt(342, 44, 'Na / liq. NH₃ (Birch)', { size: 8.5, weight: 700 }) +
      pillBox(18, 66, 200, 48, 'CIS-ALKENE (Syn Addition)', 'Pd/CaCO₃ + quinoline (or P-2 Ni)') +
      pillBox(262, 66, 200, 48, 'TRANS-ALKENE (Anti Addition)', 'Single-e⁻ transfer radical anion') +
      txt(240, 124, 'Note: Terminal alkynes (R–C≡CH) are deprotonated by NaNH₂, NOT reduced cleanly by Birch.', { size: 8.2, opacity: 0.72 }),
      'Stereoselective reduction of internal alkynes to cis and trans alkenes'
    ),

    /* 3. Stereochemistry of Electrophilic Addition (TAM/CAT) */
    hc_br2_stereo: () => S(480, 130,
      card(8, 8, 226, 114, 'Br₂ / CCl₄ (ANTI Addition — Cyclic Br⁺)') +
      txt(121, 44, 'CIS-Alkene + ANTI  ⇒  Racemic (±) Pair', { size: 9.2, weight: 700 }) +
      txt(121, 62, '(C + A = R · d,l mixture, opt. active pair)', { size: 8.4, opacity: 0.76 }) +
      line(24, 76, 218, 76, 1) +
      txt(121, 93, 'TRANS-Alkene + ANTI  ⇒  MESO Compound', { size: 9.2, weight: 700 }) +
      txt(121, 110, '(T + A = M · optically inactive single comp.)', { size: 8.4, opacity: 0.76 }) +

      card(246, 8, 226, 114, 'Baeyer’s (dil. KMnO₄) / H₂-Ni (SYN Addn)') +
      txt(359, 44, 'CIS-Alkene + SYN  ⇒  MESO Compound', { size: 9.2, weight: 700 }) +
      txt(359, 62, '(C + S = M · cis-2-butene → meso-diol)', { size: 8.4, opacity: 0.76 }) +
      line(262, 76, 456, 76, 1) +
      txt(359, 93, 'TRANS-Alkene + SYN  ⇒  Racemic (±) Pair', { size: 9.2, weight: 700 }) +
      txt(359, 110, '(T + S = R · trans-2-butene → d,l-diol)', { size: 8.4, opacity: 0.76 }),
      'Stereochemistry mnemonic CAR, TAM, CSM, TSR for alkene addition reactions'
    ),

    /* 4. Ozonolysis vs Acidic KMnO4 */
    hc_ozonolysis: () => S(480, 128,
      card(8, 8, 226, 112, 'Reductive Ozonolysis (O₃, Zn/H₂O)') +
      txt(121, 44, 'R₁R₂C=CHR₃  →  R₁R₂C=O  +  R₃CHO', { size: 9.2, weight: 700 }) +
      txt(121, 66, 'Cut C=C & put “=O” on BOTH carbons!', { size: 8.6, opacity: 0.8 }) +
      txt(121, 86, 'Terminal =CH₂ → HCHO (methanal)', { size: 8.4, opacity: 0.74 }) +
      txt(121, 104, 'Stops at aldehyde (Zn prevents oxidation)', { size: 8.2, opacity: 0.7 }) +

      card(246, 8, 226, 112, 'Hot Acidic KMnO₄/H⁺ (Oxidative)') +
      txt(359, 44, '=CH₂ → CO₂ + H₂O  ·  =CHR → RCOOH', { size: 9.0, weight: 700 }) +
      txt(359, 66, '=CR₂ → R₂C=O (ketone, stays unoxidized)', { size: 8.6, opacity: 0.8 }) +
      txt(359, 86, 'Alkynes: R–C≡C–R′ → RCOOH + R′COOH', { size: 8.4, opacity: 0.74 }) +
      txt(359, 104, 'Terminal ≡CH → CO₂ + H₂O', { size: 8.2, opacity: 0.7 }),
      'Comparison of reductive ozonolysis and hot acidic KMnO4 oxidative cleavage'
    ),

    /* 5. EAS Energy Profile Diagram (PDF p. 20) */
    hc_eas_energy: () => S(480, 152,
      line(46, 16, 46, 124, 1.4) + line(46, 124, 456, 124, 1.4) +
      txt(22, 70, 'E', { size: 11, weight: 700 }) +
      txt(250, 142, 'Reaction Coordinate (Benzene + E⁺ → Ph–E + H⁺)', { size: 9, weight: 600 }) +
      // curve: reactants (102) -> TS1 high (26) -> sigma complex valley (74) -> TS2 low (52) -> products (112)
      `<path d="M58,102 C94,102 126,26 170,26 C210,26 218,74 252,74 C286,74 294,52 328,52 C366,52 382,112 438,112" stroke-width="2.2"/>` +
      dline(46, 102, 438, 102, 1.1, '3 3') +
      txt(88, 92, 'PhH + E⁺', { size: 8.3, weight: 600 }) +
      txt(170, 16, 'TS-1 (RDS: Eₐ₁ max)', { size: 8.4, weight: 700 }) +
      txt(252, 86, 'σ-Complex', { size: 8.3, weight: 700 }) +
      txt(252, 97, '(Wheland ion)', { size: 7.5, opacity: 0.72 }) +
      txt(328, 42, 'TS-2 (fast)', { size: 8.2, weight: 600 }) +
      txt(412, 102, 'Ph–E + H⁺', { size: 8.3, weight: 600 }) +
      txt(412, 118, '(ΔH < 0)', { size: 7.6, opacity: 0.7 }),
      'Energy profile diagram of electrophilic aromatic substitution on benzene'
    ),

    /* 6. Ortho/Para vs Meta Directors Summary */
    hc_eas_directors: () => S(480, 134,
      card(8, 8, 226, 118, 'o/p-Directors (Activators except –X)') +
      txt(121, 42, 'Strong +R: –O⁻, –NR₂, –NHR, –NH₂, –OH, –OR', { size: 8.4, weight: 600 }) +
      txt(121, 60, 'Moderate: –NHCOR, –OCOR · Weak: –R (+H/+I)', { size: 8.3, opacity: 0.82 }) +
      line(24, 74, 218, 74, 1) +
      txt(121, 90, 'Exception — Halogens (–F, –Cl, –Br, –I):', { size: 8.5, weight: 700 }) +
      txt(121, 106, 'DEACTIVATING (−I > +R) yet o/p-DIRECTING (+R)', { size: 8.1, opacity: 0.8 }) +

      card(246, 8, 226, 118, 'm-Directors (Strong Deactivators)') +
      txt(359, 44, '–NR₃⁺ > –NO₂ > –CF₃ > –CN > –SO₃H', { size: 8.6, weight: 700 }) +
      txt(359, 64, '–CHO > –COR > –COOH > –COOR > –CONH₂', { size: 8.4, opacity: 0.82 }) +
      line(262, 78, 456, 78, 1) +
      txt(359, 94, 'Withdraw e⁻ via −R & −I; slow down ESR!', { size: 8.3, opacity: 0.8 }) +
      txt(359, 110, 'Fail Friedel–Crafts alkylation/acylation!', { size: 8.3, weight: 700 }),
      'Directive influence and activating versus deactivating groups on benzene'
    )
  };

  const prev = window.ChemSVG || { get: () => '', has: () => false };
  window.ChemSVG = {
    get(key) {
      if (HYDRO_DIAGRAMS[key]) return HYDRO_DIAGRAMS[key]();
      return prev.get(key);
    },
    has(key) {
      return Boolean(HYDRO_DIAGRAMS[key]) || prev.has(key);
    }
  };
})();
