window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA['02-goc'] = {
  id: '02-goc',
  number: '02',
  title: 'General Organic Chemistry (GOC)',
  subtitle: 'Class 11 · Organic Chemistry',
  markingScheme: { correct: 4, incorrect: -1, skipped: 0 },
  sections: [
    {
      id: 'sec-cleavage',
      pdfPage: 'PDF p. 1',
      title: 'Bond Cleavage & Intermediates Introduction',
      shortTitle: 'Bond Cleavage & Types',
      blocks: [
        { type: 'formula', label: 'Types of Bond Cleavage (PDF Blank Filled)', svg: 'goc_bond_cleavage' },
        {
          type: 'bullets',
          title: 'Factors Favouring Homolytic Fission (HELPR)',
          items: [
            '<b>H</b>eat (high temperature, Δ) &amp; <b>E</b>lectrolysis (e.g., Kolbe electrolysis).',
            '<b>L</b>ight (UV / <i>h</i>ν) &amp; <b>P</b>eroxides (RO–OR) / radical initiators.',
            '<b>R</b>adicals already present or alkali metals (e.g., Na in Wurtz reaction) · Non-polar solvent / gas phase · Low ΔEN.'
          ]
        },
        {
          type: 'drills',
          title: 'PDF Drill — Which reaction(s) involve homolytic fission?',
          items: [
            { prompt: '(a) <i>tert</i>-Butyl chloride + H<sub>2</sub>O', img: 'assets/ch02/v_p01_homolysis.png', answer: '<b>Heterolytic fission (a):</b> Polar protic solvent (H<sub>2</sub>O) + polar C–Cl bond cleaves unsymmetrically to give <i>tert</i>-butyl carbocation + Cl<sup>&minus;</sup>.<br><b>Homolytic fission (b), (c), (d):</b> (b) CH<sub>4</sub> + Cl<sub>2</sub>/<i>h</i>ν (photochemical), (c) CH<sub>3</sub>COONa electrolysis (Kolbe free-radical path), and (d) R–X + Na (single-electron transfer, Wurtz radical path).' }
          ]
        },
        {
          type: 'bullets',
          title: 'Reaction Intermediates (Short-lived, High-energy Species)',
          items: [
            '<b>Carbocation (R<sup>+</sup>):</b> Carbon with + charge, 6 e<sup>&minus;</sup>, incomplete octet, electrophile / Lewis acid.',
            '<b>Carbanion (R<sup>&minus;</sup>):</b> Carbon with &minus; charge &amp; 1 lone pair, 8 e<sup>&minus;</sup>, nucleophile / Lewis base.',
            '<b>Carbon Free Radical (R<sup>&bull;</sup>):</b> Neutral carbon with 1 unpaired e<sup>&minus;</sup> (7 e<sup>&minus;</sup>), paramagnetic, electron-deficient.',
            '<b>Other Intermediates:</b> Carbene (:CR<sub>2</sub>, 6 e<sup>&minus;</sup>, neutral), Nitrene (:NR, 6 e<sup>&minus;</sup>, neutral), Benzyne (strained triple bond in benzene ring).'
          ]
        },
        { type: 'cq', id: 1 }
      ]
    },
    {
      id: 'sec-intermediates-table',
      pdfPage: 'PDF p. 2',
      title: 'Comparison of CH₃⁺, CH₃⁻ & CH₃•',
      shortTitle: 'CH₃⁺ / CH₃⁻ / CH₃• Table',
      blocks: [
        {
          type: 'table',
          title: 'Complete Properties Table (PDF p. 2 Filled)',
          headers: ['Property', 'CH₃⁺ (Carbocation)', 'CH₃⁻ (Carbanion)', 'CH₃• (Free Radical)'],
          rows: [
            ['<b>Hybridization / Config</b>', '<i>sp</i><sup>2</sup> (empty <i>p</i> orbital) · 6 e<sup>&minus;</sup> (sextet)', '<i>sp</i><sup>3</sup> (LP in <i>sp</i><sup>3</sup>) · 8 e<sup>&minus;</sup> (octet)', '<i>sp</i><sup>2</sup> (1 e<sup>&minus;</sup> in <i>p</i>) · 7 e<sup>&minus;</sup> (<i>sp</i><sup>3</sup> with &minus;I groups like CF<sub>3</sub><sup>&bull;</sup>)'],
            ['<b>LA / LB</b>', '<b>Lewis Acid</b> (e<sup>&minus;</sup> acceptor)', '<b>Lewis Base</b> (e<sup>&minus;</sup> donor)', '<b>Neutral</b> (acts as e<sup>&minus;</sup>-deficient / electrophilic)'],
            ['<b>Unpaired e<sup>&minus;</sup> (n)</b>', '<b>0</b>', '<b>0</b>', '<b>1</b>'],
            ['<b>Lone Pair (LP)</b>', '<b>0</b>', '<b>1</b>', '<b>0</b>'],
            ['<b>Magnetic Moment</b> (&mu; = &radic;n(n+2) BM)', '<b>0 BM</b>', '<b>0 BM</b>', '<b>&radic;3 &approx; 1.73 BM</b>'],
            ['<b>Spin Multiplicity</b> |2S| + 1', '<b>1</b> (Singlet, S = 0)', '<b>1</b> (Singlet, S = 0)', '<b>2</b> (Doublet, S = &frac12;)'],
            ['<b>Dia / Paramagnetic</b>', '<b>Diamagnetic</b>', '<b>Diamagnetic</b>', '<b>Paramagnetic</b>'],
            ['<b>Geometry (e<sup>&minus;</sup> domains)</b>', 'Trigonal planar (120&deg;)', 'Tetrahedral (&approx;107&deg;)', 'Trigonal planar (120&deg;)'],
            ['<b>Molecular Shape</b>', '<b>Trigonal planar</b>', '<b>Trigonal pyramidal</b>', '<b>Trigonal planar</b> (CH<sub>3</sub><sup>&bull;</sup>; CF<sub>3</sub><sup>&bull;</sup> is pyramidal)']
          ]
        },
        {
          type: 'op',
          title: 'JEE Mains Trap Note',
          html: 'A <b>free radical</b> is electrically neutral yet paramagnetic (1 unpaired e<sup>&minus;</sup>). Alkyl radicals like <b>CH<sub>3</sub><sup>&bull;</sup></b> are planar (<i>sp</i><sup>2</sup>), while strongly electron-withdrawing radicals like <b>CF<sub>3</sub><sup>&bull;</sup></b> become pyramidal (<i>sp</i><sup>3</sup>).'
        }
      ]
    },
    {
      id: 'sec-inductive',
      pdfPage: 'PDF pp. 3–4',
      title: 'Electronic Displacement & Inductive Effect',
      shortTitle: 'Inductive Effect (+I / −I)',
      blocks: [
        { type: 'formula', label: 'Electronic Displacement Effects (PDF p. 3 Filled)', svg: 'goc_effects_tree' },
        {
          type: 'bullets',
          title: 'Inductive Effect (I) — Definition & Characteristics',
          items: [
            '<b>Definition:</b> Permanent partial displacement of shared <b>σ-electrons</b> along a carbon chain toward the more electronegative atom or group.',
            'Operates strictly through <b>σ-bonds</b> · Develops only <b>partial charges</b> (δ+, δ&minus;).',
            '<b>Distance-dependent</b> (decreases rapidly; practically <b>negligible after 3<sup>rd</sup>/4<sup>th</sup> carbon</b>).',
            '<b>Reference:</b> Hydrogen (<b>–H</b>) is taken as zero inductive effect.'
          ]
        },
        { type: 'formula', label: 'Inductive Polarization Along σ-Chain', svg: 'goc_inductive_dir' },
        {
          type: 'op',
          title: 'Order of +I Effect & Isotopic Effect (PDF p. 3 Filled)',
          html: '<b>–CH<sub>2</sub><sup>&minus;</sup> &gt; –NH<sup>&minus;</sup> &gt; –O<sup>&minus;</sup> &gt; –COO<sup>&minus;</sup> &gt; –C(CH<sub>3</sub>)<sub>3</sub> &gt; –CH(CH<sub>3</sub>)<sub>2</sub> &gt; –CH<sub>2</sub>CH<sub>3</sub> &gt; –CH<sub>3</sub> &gt; –T &gt; –D &gt; –H</b><br><small><b>Isotopic Effect:</b> Heavier isotope has shorter, stronger C–X bond with smaller vibrational amplitude and slightly higher electron density near C &rarr; <b>+I: T &gt; D &gt; H</b> (so <b>CD<sub>3</sub> &gt; CH<sub>3</sub></b> in +I).</small>'
        },
        {
          type: 'op',
          title: 'Standard JEE Order of −I Effect (PDF p. 3 Filled)',
          html: '<b>–NF<sub>3</sub><sup>+</sup> &gt; –NR<sub>3</sub><sup>+</sup> &gt; –NH<sub>3</sub><sup>+</sup> &gt; –NO<sub>2</sub> &gt; –SO<sub>2</sub>R &gt; –CN &gt; –SO<sub>3</sub>H &gt; –CHO &gt; –COR &gt; –COOH &gt; –F &gt; –Cl &gt; –Br &gt; –I &gt; –OR &gt; –OH &gt; –C&equiv;CH &gt; –NH<sub>2</sub> &gt; –Ph &gt; –CH=CH<sub>2</sub> &gt; –H</b><br><small><i>Mnemonic hint:</i> Positive ions &gt; NO<sub>2</sub> &gt; CN &gt; COOH &gt; Halogens (F&gt;Cl&gt;Br&gt;I) &gt; OR &gt; OH &gt; sp C &gt; NH<sub>2</sub> &gt; Ph &gt; sp<sup>2</sup> C.</small>'
        },
        { type: 'cq', id: 2 },
        { type: 'cq', id: 3 }
      ]
    },
    {
      id: 'sec-resonance-intro',
      pdfPage: 'PDF pp. 4–5',
      title: 'Resonance, Conjugation & BTS Points',
      shortTitle: 'Resonance & Conjugation',
      blocks: [
        {
          type: 'bullets',
          title: 'Definitions (PDF p. 4)',
          items: [
            '<b>Old definition:</b> When one Lewis structure cannot explain all properties, multiple hypothetical <b>Resonating Structures (canonical forms)</b> are drawn; the real molecule is the <b>Resonance Hybrid (RH)</b>.',
            '<b>Modern definition:</b> Complete intramolecular <b>delocalization of π-electrons</b> (and/or lone pairs / vacant orbitals) in a conjugated planar system.'
          ]
        },
        { type: 'formula', label: 'Types of Conjugation (PDF p. 4 Filled)', svg: 'goc_conjugation_types' },
        {
          type: 'bullets',
          title: 'Conditions for Resonance (PDF p. 5 Filled)',
          items: [
            '<b>Conjugation:</b> Continuous alternating system (π–σ–π, lp–σ–π, +–σ–π, &minus;–σ–π, &bull;–σ–π, or lp–σ–empty orbital).',
            '<b>Planarity:</b> All atoms involved must lie in the <b>same plane</b> so parallel <i>p</i>-orbitals overlap laterally (<i>sp</i><sup>3</sup> atoms break conjugation!).',
            '<b>Same nuclear skeleton:</b> Only electrons move; atoms remain fixed at identical positions.',
            '<b>Same number of paired &amp; unpaired electrons</b> (e.g., same net charge &amp; spin multiplicity) in all RS.',
            '<b>Octet rule:</b> 2<sup>nd</sup>-period elements (C, N, O, F) can <b>never exceed 8 valence e<sup>&minus;</sup></b>.'
          ]
        },
        { type: 'cq', id: 4 },
        {
          type: 'bullets',
          title: 'BTS Points (PDF p. 5)',
          items: [
            'Hypothetical, intramolecular concept · RS are imaginary, <b>Resonance Hybrid (RH) is real</b>.',
            'Atoms never move · Total e<sup>&minus;</sup>, paired e<sup>&minus;</sup>, and unpaired e<sup>&minus;</sup> stay constant across all RS.',
            'Any structure violating the octet rule for C/N/O/F (e.g., pentavalent C or N with 10 e<sup>&minus;</sup>) is <b>NOT an RS</b>.',
            '<b>Key Cases:</b> Allyl cation/anion/radical (2 RS), 1,3-butadiene (1 neutral + 2 minor charged RS), Phenol (5 RS: neutral + 3 <i>o/p</i>&minus; + neutral Kekulé), Aniline (5 RS), Benzoate/Carboxylate (2 equivalent RS).'
          ]
        }
      ]
    },
    {
      id: 'sec-rs-stability',
      pdfPage: 'PDF pp. 6–7',
      title: 'Stability of Resonating Structures & Lone Pairs',
      shortTitle: 'RS Stability & Lone Pairs',
      blocks: [
        {
          type: 'table',
          title: 'Priority Rules to Compare Stability of RS (Apply in Exact Order!)',
          headers: ['Priority', 'Rule', 'Crisp Explanation'],
          rows: [
            ['<b>1</b>', '<b>Octet Complete &gt; Incomplete</b>', 'Even if an EN atom (O<sup>+</sup>, N<sup>+</sup>) bears + charge, complete octet wins (e.g., CH<sub>3</sub>–O<sup>+</sup>=CH<sub>2</sub> &gt; CH<sub>3</sub>–O–CH<sub>2</sub><sup>+</sup>).'],
            ['<b>2</b>', '<b>More π-bonds / Neutral &gt; Charged</b>', 'Uncharged RS with maximum covalent bonds is always more stable than charge-separated RS.'],
            ['<b>3</b>', '<b>Stability of Charge (EN Rule)</b>', 'Among equally charged RS: <b>&minus;</b> on more EN atom (O<sup>&minus;</sup> &gt; N<sup>&minus;</sup> &gt; C<sup>&minus;</sup>) and <b>+</b> on less EN atom (C<sup>+</sup> &gt; N<sup>+</sup> &gt; O<sup>+</sup>).'],
            ['<b>4</b>', '<b>Charge Separation Rule</b>', '<b>Opposite charges closer</b> &rarr; more stable. <b>Like charges closer</b> &rarr; strongly unstable (repulsion)!'],
            ['<b>5</b>', '<b>Fries Rule (Polycyclics)</b>', 'For fused aromatic systems, the RS with the <b>maximum number of intact benzenoid (6π) rings</b> is most stable (e.g., symmetric naphthalene RS).']
          ]
        },
        { type: 'cq', id: 5 },
        { type: 'cq', id: 6 },
        { type: 'formula', label: 'Localized vs Delocalized Lone Pairs (PDF p. 6 Filled)', svg: 'goc_pyridine_pyrrole' },
        { type: 'formula', label: 'Equivalent vs Non-Equivalent RS (PDF p. 7 Filled)', svg: 'goc_equiv_rs' },
        { type: 'formula', label: 'Extended vs Cross Conjugation (PDF p. 7 Filled)', svg: 'goc_ext_vs_cross' },
        { type: 'cq', id: 7 }
      ]
    },
    {
      id: 'sec-m-effect',
      pdfPage: 'PDF pp. 7–9',
      title: 'Counting RS & Resonance / Mesomeric (M) Effect',
      shortTitle: 'Counting RS & M-Effect',
      blocks: [
        {
          type: 'bullets',
          title: 'How to Count Resonating Structures (PDF p. 7)',
          items: [
            'Push electrons systematically around the conjugated path without breaking any σ-bond or exceeding octets.',
            '<b>Common benchmarks:</b> Benzene = <b>2</b> (Kekulé) · Allyl<sup>+/&minus;/&bull;</sup> = <b>2</b> · Benzyl<sup>+/&minus;/&bull;</sup> = <b>5</b> · Phenoxide = <b>5</b> · Phenol = <b>5</b> · Aniline = <b>5</b> · Anilinium (Ph–NH<sub>3</sub><sup>+</sup>) = <b>2</b> · Naphthalene = <b>3</b> · 1-Naphthoxide = <b>7</b> · <b>2-Naphthoxide = 9</b> · Anthracene = <b>4</b>.'
          ]
        },
        { type: 'cq', id: 8 },
        { type: 'cq', id: 9 },
        {
          type: 'op',
          title: '+R (+M) vs −R (−M) Orders (PDF p. 8 Filled)',
          html: '<b>+R / +M (e<sup>&minus;</sup> donors):</b> –O<sup>&minus;</sup> &gt; –NH<sup>&minus;</sup> &gt; –NR<sub>2</sub> &gt; –NHR &gt; –NH<sub>2</sub> &gt; –OH &gt; –OR &gt; –NHCOR &gt; –OCOR &gt; –Ph &gt; –F &gt; –Cl &gt; –Br &gt; –I<br><b>−R / −M (e<sup>&minus;</sup> withdrawers):</b> –NO<sub>2</sub> &gt; –CN &gt; –SO<sub>3</sub>H &gt; –CHO &gt; –COR &gt; –COCl &gt; –COOH &gt; –COOR &gt; –CONH<sub>2</sub><br><small><b>Key properties:</b> Permanent effect · Operates via π-bonds · <b>Distance-independent</b> · Actual (full) charges appear at <i>ortho</i> &amp; <i>para</i> positions in RS.</small>'
        },
        { type: 'formula', label: 'The “Robinhood” Halogen Exception (PDF p. 8 Filled)', svg: 'goc_robinhood' },
        {
          type: 'table',
          title: 'BTS Points — Activating / Deactivating & Directing Nature (PDF p. 9)',
          headers: ['Category', 'Effect on Ring', 'Orientation', 'Key Groups'],
          rows: [
            ['<b>Strong / Mod. Activating</b>', 'Increases e<sup>&minus;</sup> density (+R &gt; &minus;I)', '<b><i>ortho / para</i></b>', '–O<sup>&minus;</sup>, –NH<sub>2</sub>, –NHR, –NR<sub>2</sub>, –OH, –OR, –NHCOCH<sub>3</sub>, –OCOR'],
            ['<b>Weakly Activating</b>', 'Increases e<sup>&minus;</sup> density (+H / +I)', '<b><i>ortho / para</i></b>', '–CH<sub>3</sub>, –R (alkyl groups), –Ph'],
            ['<b>Weakly Deactivating (Halogens)</b>', 'Decreases e<sup>&minus;</sup> density (<b>&minus;I &gt; +R</b>)', '<b><i>ortho / para</i></b> (+R wins orientation!)', '–F, –Cl, –Br, –I'],
            ['<b>Deactivating</b>', 'Decreases e<sup>&minus;</sup> density (&minus;R, &minus;I)', '<b><i>meta</i></b>', '–NO<sub>2</sub>, –CN, –SO<sub>3</sub>H, –CHO, –COR, –COOH, –COOR, –NH<sub>3</sub><sup>+</sup>']
          ]
        },
        {
          type: 'bullets',
          items: [
            '<b>Rule #1:</b> The <b>M-effect (R-effect) does NOT operate at the <i>meta</i> position</b> — only the inductive effect (±I) acts at <i>meta</i>.'
          ]
        },
        { type: 'cq', id: 10 }
      ]
    },
    {
      id: 'sec-hyperconj',
      pdfPage: 'PDF pp. 9–11',
      title: 'Hyperconjugation (No-Bond Resonance)',
      shortTitle: 'Hyperconjugation',
      blocks: [
        {
          type: 'bullets',
          title: 'Definition & Core Facts (Baker–Nathan Effect)',
          items: [
            'Delocalization of <b>σ-electrons of an α-(C–H) bond</b> adjacent to an empty <i>p</i>-orbital (C<sup>+</sup>), half-filled <i>p</i>-orbital (C<sup>&bull;</sup>), or π-bond (alkene / benzene).',
            'Permanent effect · Also called <b>No-Bond Resonance</b> or <b>σ–p / σ–π conjugation</b>.',
            '<b>Directing nature on benzene:</b> Alkyl groups (–CH<sub>3</sub>, –CH<sub>2</sub>R, –CHR<sub>2</sub>) push e<sup>&minus;</sup> density onto <i>o/p</i> positions &rarr; <b><i>ortho / para</i> directing</b> (+H order: <b>–CH<sub>3</sub> &gt; –CD<sub>3</sub> &gt; –CT<sub>3</sub></b>, since C–H breaks easiest!).',
            '<b>Does NOT operate in carbanions (C<sup>&minus;</sup>)</b> (filled orbital cannot accept σ-electrons from C–H).'
          ]
        },
        { type: 'formula', label: 'Orbital Overlap & No-Bond Resonance (PDF p. 10 Filled)', svg: 'goc_hyperconj_orb' },
        {
          type: 'table',
          title: 'Cases 01–03 & BTS Counting Formulas (PDF p. 10 Filled)',
          headers: ['Case', 'System', 'Stability / Strength Relation', 'Example'],
          rows: [
            ['<b>Case 01</b>', '<b>Carbocations (R<sup>+</sup>)</b>', 'Stability &prop; <b># of α-H</b>', '(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> (9) &gt; (CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup> (6) &gt; CH<sub>3</sub>CH<sub>2</sub><sup>+</sup> (3) &gt; CH<sub>3</sub><sup>+</sup> (0)'],
            ['<b>Case 02</b>', '<b>Free Radicals (R<sup>&bull;</sup>)</b>', 'Stability &prop; <b># of α-H</b>', '(CH<sub>3</sub>)<sub>3</sub>C<sup>&bull;</sup> (9) &gt; (CH<sub>3</sub>)<sub>2</sub>CH<sup>&bull;</sup> (6) &gt; CH<sub>3</sub>CH<sub>2</sub><sup>&bull;</sup> (3) &gt; CH<sub>3</sub><sup>&bull;</sup> (0)'],
            ['<b>Case 03</b>', '<b>Alkenes &amp; Alkylbenzenes</b>', 'Stability &prop; <b># of α-H</b> (trans &gt; cis if equal α-H)', 'Me<sub>2</sub>C=CMe<sub>2</sub> (12) &gt; Me<sub>2</sub>C=CHMe (9) &gt; <i>trans</i>-2-butene (6) &gt; <i>cis</i>-2-butene (6) &gt; propene (3)']
          ]
        },
        {
          type: 'op',
          title: 'Two Essential Formulas (PDF p. 10 BTS Box)',
          html: '1. <b>Hyperconjugative structures involving C–H bond breaking</b> = <b>Number of α-H</b><br>2. <b>Total hyperconjugative structures</b> = <b>(Number of α-H) + 1</b>'
        },
        { type: 'cq', id: 11 },
        { type: 'cq', id: 12 },
        { type: 'cq', id: 13 },
        { type: 'cq', id: 14 }
      ]
    },
    {
      id: 'sec-aromaticity',
      pdfPage: 'PDF p. 12',
      title: 'Aromaticity, Anti-Aromaticity & Hückel’s Rule',
      shortTitle: 'Aromaticity & Hückel Rule',
      blocks: [
        {
          type: 'table',
          title: 'Aromatic vs Anti-Aromatic vs Non-Aromatic (PDF p. 12 Filled)',
          headers: ['Feature', 'Aromatic', 'Anti-Aromatic', 'Non-Aromatic'],
          rows: [
            ['<b>Conditions</b>', 'Cyclic · Planar · Completely conjugated (continuous <i>p</i>-overlap)', 'Cyclic · Planar · Completely conjugated', 'Fails ANY condition (acyclic, <i>sp</i><sup>3</sup> C, or non-planar)'],
            ['<b>π-Electron Count</b>', '<b>(4n + 2)π</b> (n = 0, 1, 2… &rarr; <b>2, 6, 10, 14…</b>)', '<b>4n π</b> (n = 1, 2, 3… &rarr; <b>4, 8, 12…</b>)', 'Any π count'],
            ['<b>Stability Order</b>', '<b>Most stable</b> (positive RE)', '<b>Least stable</b> (extremely reactive)', 'Intermediate (between A and AA)'],
            ['<b>Examples</b>', 'Benzene (6π), Cp<sup>&minus;</sup> (6π), Tropylium<sup>+</sup> (6π), c-Pr<sup>+</sup> (2π), Pyridine/Pyrrole/Furan (6π)', 'Cyclobutadiene (4π), Cp<sup>+</sup> (4π), c-Pr<sup>&minus;</sup> (4π), Planar C<sub>4</sub>H<sub>4</sub>', 'Cyclooctatetraene (COT, tub-shaped!), cyclohexadiene, cyclopentene']
          ]
        },
        { type: 'formula', label: 'Anti-Aromatic Dimerization at Room Temperature (PDF p. 12 Filled)', svg: 'goc_antiarom_dimer' },
        {
          type: 'op',
          title: 'Key Stability & Quasi-Aromatic Traps',
          html: '<b>Stability Order:</b> Aromatic &gt; Non-Aromatic &gt; Anti-Aromatic<br><small><b>Exception 1 (COT):</b> Cyclooctatetraene (8π) bends into a <b>tub shape</b> to avoid anti-aromaticity &rarr; <b>Non-aromatic</b>!<br><b>Exception 2 (Bicyclic):</b> 1,2-Dihydronaphthalene has one intact 6π benzene ring &rarr; counts as <b>Aromatic</b> in JEE.</small>'
        },
        { type: 'cq', id: 15 },
        { type: 'cq', id: 16 }
      ]
    },
    {
      id: 'sec-cyclopropane',
      pdfPage: 'PDF p. 13',
      title: 'Kissa Cyclopropane ka & Bond Parameters',
      shortTitle: 'Dancing Resonance & Bonds',
      blocks: [
        { type: 'formula', label: 'Kissa Cyclopropane ka — Dancing Resonance (PDF p. 13 Filled)', svg: 'goc_dancing_res' },
        {
          type: 'table',
          title: 'Effect of Resonance & Hyperconjugation on Bond Length, Strength & Energy (PDF p. 13 Filled)',
          headers: ['Concept', 'Trend / Rule', 'Classic JEE Example'],
          rows: [
            ['<b>Bond Order (BO)</b>', '<b>BO = 1 + (π-bonds in RS / σ-bonds in RS)</b>', 'Benzene C–C: BO = 1.5 (1.39 &Aring;). Carbonate CO<sub>3</sub><sup>2&minus;</sup>: BO = 4/3 &approx; 1.33.'],
            ['<b>Bond Length (BL)</b>', '<b>BL &prop; 1 / Bond Order &prop; 1 / Bond Strength</b>', 'C–C (1.54 &Aring;) &gt; Benzene (1.39 &Aring;) &gt; C=C (1.34 &Aring;) &gt; C&equiv;C (1.20 &Aring;).'],
            ['<b>Resonance on C=O / C=C</b>', 'Conjugation lowers double-bond character &rarr; <b>longer C=O / C=C</b>, shorter C–C single bond.', 'Cyclohexa-2,4-dien-1-one (extended) has longer C=O than cyclohex-2-en-1-one &gt; cyclohexanone!'],
            ['<b>Hyperconjugation on C=C / C–C</b>', 'More α-H &rarr; slightly longer C=C and shorter C–C<sup>+</sup> bond.', 'Propene C=C &gt; Ethene C=C; Propene C–C (&lt; 1.54 &Aring;).'],
            ['<b>Bond Dissociation Energy (BDE)</b>', '<b>BDE &prop; 1 / stability of radical formed</b>', 'CH<sub>3</sub>–H (105) &gt; 1&deg; (98) &gt; 2&deg; (95) &gt; 3&deg; (91) &gt; Allylic/Benzylic (~87 kcal/mol).']
          ]
        }
      ]
    },
    {
      id: 'sec-intermediates-stab',
      pdfPage: 'PDF pp. 14–16',
      title: 'Stability of Carbocations, Carbanions & Free Radicals',
      shortTitle: 'Stability of R⁺, R⁻ & R•',
      blocks: [
        {
          type: 'op',
          title: 'Master Stability Order of Carbocations (R⁺) — PDF p. 14 Filled',
          html: '<b>1. Dancing Resonance:</b> (c-Pr)<sub>3</sub>C<sup>+</sup> &gt; (c-Pr)<sub>2</sub>CH<sup>+</sup> &gt; Ph<sub>3</sub>C<sup>+</sup> &gt; c-Pr–CH<sub>2</sub><sup>+</sup><br><b>2. Aromaticity:</b> c-Pr<sup>+</sup> (2π) &amp; Tropylium<sup>+</sup> (6π) &nbsp;|&nbsp; <b>Anti-aromatic</b> (Cp<sup>+</sup>, 4π) is least stable!<br><b>3. Complete-octet Back-bonding (+R):</b> R–O–CH<sub>2</sub><sup>+</sup>, R–NH–CH<sub>2</sub><sup>+</sup> &gt; pure resonance cations.<br><b>4. Substituted Benzylic:</b> +R &gt; +H &gt; +I &gt; none &gt; &minus;I &gt; &minus;R.<br><b>5. Alkyl (Hyperconj. + I):</b> 3&deg; (9 α-H) &gt; 2&deg; (6) &gt; 1&deg; (3) &gt; CH<sub>3</sub><sup>+</sup> (0) &gt; vinyl<sup>+</sup> (<i>sp</i>) &gt; phenyl<sup>+</sup>.'
        },
        { type: 'cq', id: 17 },
        { type: 'cq', id: 18 },
        {
          type: 'op',
          title: 'Master Stability Order of Carbanions (R⁻) — PDF p. 14 Filled',
          html: '<b>1. Aromaticity:</b> Cp<sup>&minus;</sup> (6π) &gt; Anti-aromatic (c-Pr<sup>&minus;</sup>, 4π)<br><b>2. Resonance (&minus;R):</b> Ph<sub>3</sub>C<sup>&minus;</sup> &gt; Ph<sub>2</sub>CH<sup>&minus;</sup> &gt; PhCH<sub>2</sub><sup>&minus;</sup> &gt; Allyl<sup>&minus;</sup>; strongly stabilized by <b>–NO<sub>2</sub>, –CN, –CHO, –COR</b> (e.g., enolate).<br><b>3. Hybridization (% <i>s</i>-character / EN):</b> <b><i>sp</i> (HC&equiv;C<sup>&minus;</sup>) &gt; <i>sp</i><sup>2</sup> (CH<sub>2</sub>=CH<sup>&minus;</sup>) &gt; <i>sp</i><sup>3</sup> (CH<sub>3</sub>CH<sub>2</sub><sup>&minus;</sup>)</b>.<br><b>4. Alkyl (+I destabilizes):</b> <b>CH<sub>3</sub><sup>&minus;</sup> &gt; 1&deg; &gt; 2&deg; &gt; 3&deg;</b> (<i>NO hyperconjugation in carbanions!</i>).'
        },
        { type: 'cq', id: 19 },
        { type: 'cq', id: 20 },
        { type: 'cq', id: 21 },
        { type: 'cq', id: 22 },
        {
          type: 'bullets',
          title: 'Master Stability Order of Free Radicals (R•) — PDF p. 16 Filled',
          items: [
            '<b>Resonance &gt; Hyperconjugation &gt; Inductive:</b> <b>Ph<sub>3</sub>C<sup>&bull;</sup> &gt; Ph<sub>2</sub>CH<sup>&bull;</sup> &gt; PhCH<sub>2</sub><sup>&bull;</sup> &gt; Allyl<sup>&bull;</sup> &gt; 3&deg; (9 α-H) &gt; 2&deg; (6 α-H) &gt; 1&deg; (3 α-H) &gt; CH<sub>3</sub><sup>&bull;</sup> &gt; Vinyl<sup>&bull;</sup> &gt; Phenyl<sup>&bull;</sup></b>.',
            'Both electron-donating and electron-withdrawing substituents at <i>para</i> of benzyl radical stabilize R<sup>&bull;</sup> slightly via spin delocalization (captodative effect even stronger!).'
          ]
        },
        { type: 'cq', id: 23 }
      ]
    },
    {
      id: 'sec-hoc-re-hoh',
      pdfPage: 'PDF pp. 16–17',
      title: 'Heat of Combustion (HOC), Resonance Energy & HOH',
      shortTitle: 'HOC, RE & HOH',
      blocks: [
        {
          type: 'table',
          title: 'Thermodynamic Stability Measures (PDF pp. 16–17 Filled)',
          headers: ['Quantity', 'Definition', 'Master Formula / Rule'],
          rows: [
            ['<b>Heat of Combustion (HOC)</b>', 'Energy released on complete combustion of 1 mole to CO<sub>2</sub> + H<sub>2</sub>O.', '<b>1.</b> More carbons (<b>#CH<sub>2</sub></b>) &rarr; higher HOC.<br><b>2.</b> For isomers: <b>HOC &prop; 1 / Stability</b> (more branched / less strained &rarr; lower HOC!).'],
            ['<b>Resonance Energy (RE)</b>', 'PE difference between <b>Resonance Hybrid</b> and the <b>most stable RS</b>.', '<b>RE &prop; # of equivalent RS &prop; stability</b> (extended conjugation &gt; cross conjugation).<br>Benzene RE &approx; <b>36 kcal/mol</b> (150 kJ/mol).'],
            ['<b>Heat of Hydrogenation (HOH)</b>', 'Energy released when 1 mole of unsaturated compound undergoes catalytic hydrogenation (H<sub>2</sub>/Pd).', '<b>1.</b> <b>HOH &prop; # of π-bonds</b>.<br><b>2.</b> For equal π-bonds: <b>HOH &prop; 1 / Stability</b> (isolated &gt; conjugated; less α-H &gt; more α-H; cis &gt; trans).']
          ]
        },
        { type: 'cq', id: 24 },
        { type: 'cq', id: 25 },
        { type: 'cq', id: 26 },
        { type: 'cq', id: 27 },
        { type: 'cq', id: 28 }
      ]
    },
    {
      id: 'sec-acidity',
      pdfPage: 'PDF pp. 17–20',
      title: 'Acidic Strength, SIR Effect & Master pKₐ Ladder',
      shortTitle: 'Acidic Strength & pKₐ',
      blocks: [
        {
          type: 'op',
          title: 'Golden Law of Acidic Strength',
          html: '<b>Acidic Strength (K<sub>a</sub>) &prop; Stability of Conjugate Base (A<sup>&minus;</sup>) &prop; 1 / pK<sub>a</sub></b><br><b>Electron-withdrawing groups (−R, −I) &uarr; Acidity</b> &nbsp;|&nbsp; <b>Electron-donating groups (+R, +H, +I) &darr; Acidity</b><br><small><b>pK<sub>a</sub> = −log<sub>10</sub> K<sub>a</sub></b> (Lower pK<sub>a</sub> = Stronger acid!)</small>'
        },
        { type: 'formula', label: 'SIR Effect & Ortho Effect in Benzoic Acid (PDF p. 18 Filled)', svg: 'goc_sir_effect' },
        {
          type: 'bullets',
          title: 'Special Effects in Phenols & Benzoic Acids (PDF p. 18)',
          items: [
            '<b>Ortho Effect in Benzoic Acid:</b> Almost <b>ALL <i>ortho</i>-substituted benzoic acids</b> (whether EWG or EDG like –CH<sub>3</sub>, –OCH<sub>3</sub>, –NO<sub>2</sub>, –Cl) are <b>stronger than benzoic acid</b> because bulky <i>o</i>-group twists –COOH out of plane (inhibits cross-resonance of benzene into –COOH; carboxylate becomes more stabilized &amp; better solvated!).',
            '<b>H-bonding in <i>o</i>-Nitrophenol:</b> Intramolecular H-bonding slightly reduces acidity compared to <i>p</i>-nitrophenol: <b>Picric &gt; 2,4-DNP &gt; <i>p</i>-Nitrophenol &gt; <i>o</i>-Nitrophenol &gt; <i>m</i>-Nitrophenol &gt; Phenol</b>.',
            '<b>Aliphatic Acids:</b> HCOOH &gt; CH<sub>3</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>COOH &gt; (CH<sub>3</sub>)<sub>2</sub>CHCOOH &gt; (CH<sub>3</sub>)<sub>3</sub>CCOOH (increasing +I destabilizes RCOO<sup>&minus;</sup>).'
          ]
        },
        {
          type: 'op',
          title: 'Master pKₐ Order (Must Memorize for JEE Mains!)',
          html: '<b>RSO<sub>3</sub>H (&minus;6) &gt; Picric acid (0.3) &gt; Squaric acid &gt; H<sub>3</sub>PO<sub>4</sub> (2.1) &gt; HCOOH (3.7) &gt; Benzoic acid (4.2) &gt; CH<sub>3</sub>COOH (4.8) &gt; H<sub>2</sub>CO<sub>3</sub> (6.4) &gt; <i>p</i>-Nitrophenol (7.2) &gt; Phenol (10.0) &gt; HCO<sub>3</sub><sup>&minus;</sup> (10.3) &gt; H<sub>2</sub>O (15.7) &gt; ROH (16–18) &gt; RC&equiv;CH (25) &gt; NH<sub>3</sub> (38) &gt; Alkene (44) &gt; Alkane (50)</b>'
        },
        { type: 'cq', id: 29 },
        { type: 'cq', id: 30 },
        { type: 'cq', id: 31 },
        { type: 'cq', id: 32 },
        { type: 'cq', id: 33 },
        { type: 'cq', id: 34 }
      ]
    },
    {
      id: 'sec-acidity-apps',
      pdfPage: 'PDF pp. 20–21',
      title: 'Acid–Base Feasibility, Reagents & Solubility Table',
      shortTitle: 'Reagents & Solubility',
      blocks: [
        {
          type: 'op',
          title: 'Feasibility Rule of Acid–Base Reactions (PDF p. 20 Filled)',
          html: '<b>Stronger Acid + Stronger Base &rarr; Weaker Acid + Weaker Base</b> (equilibrium shifts toward the weaker acid / higher pK<sub>a</sub>!).<br><small>Example: RCOOH (pK<sub>a</sub> 4.8) + NaHCO<sub>3</sub> &rarr; RCOONa + <b>H<sub>2</sub>CO<sub>3</sub> (pK<sub>a</sub> 6.4)</b> &rarr; CO<sub>2</sub>&uarr; (<b>FEASIBLE</b>). Phenol (10.0) + NaHCO<sub>3</sub> does <b>NOT</b> liberate CO<sub>2</sub> (10.0 &gt; 6.4)!</small>'
        },
        {
          type: 'table',
          title: 'Master Reactivity & Solubility Table (PDF pp. 20–21 Filled)',
          headers: ['Acidic Substrate (pKₐ)', 'Na (→ H₂↑)', 'NaH (→ H₂↑)', 'NaNH₂ (→ NH₃↑)', 'aq. NaOH', 'aq. NaHCO₃ (→ CO₂↑)'],
          rows: [
            ['<b>R–SO<sub>3</sub>H</b> (&lt; 0)', '✓', '✓', '✓', '✓ Soluble', '✓ <b>Yes (CO<sub>2</sub>↑)</b>'],
            ['<b>R–COOH / PhCOOH</b> (4–5)', '✓', '✓', '✓', '✓ Soluble', '✓ <b>Yes (CO<sub>2</sub>↑)</b>'],
            ['<b>Picric Acid</b> (0.3)', '✓', '✓', '✓', '✓ Soluble', '✓ <b>Yes (CO<sub>2</sub>↑)</b>'],
            ['<b>Phenol / <i>p</i>-NO<sub>2</sub>-Phenol</b> (7–10)', '✓', '✓', '✓', '✓ <b>Soluble</b>', '✗ No (except 2,4-DNP/Picric)'],
            ['<b>Alcohols (ROH)</b> (16–18)', '✓', '✓', '✓', '✗ Insoluble*', '✗ No'],
            ['<b>Terminal Alkyne (RC&equiv;CH)</b> (25)', '✓', '✓', '✓', '✗ Insoluble', '✗ No'],
            ['<b>Alkanes / Ethers / Amines</b>', '✗', '✗', '✗', '✗ Insoluble*', '✗ No']
          ]
        },
        {
          type: 'bullets',
          title: 'Quick Solubility Rule (Room Temp.)',
          items: [
            '<b>aq. NaHCO<sub>3</sub>:</b> Dissolves carboxylic acids (RCOOH), sulfonic acids (RSO<sub>3</sub>H), and di/trinitrophenols (CO<sub>2</sub> effervescence!).',
            '<b>aq. NaOH:</b> Dissolves all NaHCO<sub>3</sub>-soluble acids <b>PLUS all phenols</b> (Ar–OH). Does NOT dissolve alcohols (except low-MW water-miscible alcohols), amines, ethers, aldehydes, ketones, or hydrocarbons.',
            '<b>aq. HCl:</b> Dissolves organic <b>bases (amines)</b> as R–NH<sub>3</sub><sup>+</sup>Cl<sup>&minus;</sup> salts.'
          ]
        },
        { type: 'cq', id: 35 },
        { type: 'cq', id: 36 }
      ]
    },
    {
      id: 'sec-basicity',
      pdfPage: 'PDF pp. 21–23',
      title: 'Basic Strength, SIR, SIP & Amines in Water',
      shortTitle: 'Basic Strength & Amines',
      blocks: [
        {
          type: 'bullets',
          title: 'BTS Rules for Basic Strength (PDF pp. 21–22)',
          items: [
            '<b>Basicity (K<sub>b</sub>) &prop; Availability of lone pair (LP) on N &prop; 1 / pK<sub>b</sub></b>.',
            '<b>Localized LP &gt; Delocalized LP:</b> Piperidine &gt; Pyridine (<i>sp</i><sup>2</sup> LP, localized) &gg; Pyrrole (LP in 6π aromatic ring); Cyclohexylamine &gt; Aniline.',
            '<b>Electron Density:</b> EDG (+R, +H, +I) increases basicity; EWG (&minus;R, &minus;I) decreases basicity. <b>Guanidine</b> (equivalent RS conjugate acid!) is one of the strongest neutral organic bases.',
            '<b>SIR Effect (Basicity):</b> In <i>N,N</i>-dimethyl-2,4,6-trinitroaniline, bulky <i>o</i>-NO<sub>2</sub> groups twist –NMe<sub>2</sub> out of plane &rarr; LP stays <b>localized on N</b> &rarr; <b>much more basic</b> than 2,4,6-trinitroaniline!',
            '<b>SIP Effect (Ortho Effect in Anilines):</b> Almost ALL <b><i>ortho</i>-substituted anilines</b> (even –CH<sub>3</sub>, –OCH<sub>3</sub>!) are <b>weaker bases than aniline</b> because bulky <i>o</i>-group hinders protonation &amp; solvation of –NH<sub>3</sub><sup>+</sup>!'
          ]
        },
        {
          type: 'table',
          title: '1°, 2° & 3° Aliphatic Amines — Gas Phase vs Aqueous Solution (PDF p. 22 Filled)',
          headers: ['Medium / Group', 'Decreasing Basicity Order', 'Governing Factor'],
          rows: [
            ['<b>Gas Phase (All R)</b>', '<b>3&deg; &gt; 2&deg; &gt; 1&deg; &gt; NH<sub>3</sub></b>', 'Only <b>+I effect</b> operates (no solvation).'],
            ['<b>Water · R = –CH<sub>3</sub></b>', '<b>2&deg; &gt; 1&deg; &gt; 3&deg; &gt; NH<sub>3</sub></b>', '<b>2-1-3:</b> Solvation (1&deg;&gt;2&deg;&gt;3&deg;) dominates over +I for small Me.'],
            ['<b>Water · R = –C<sub>2</sub>H<sub>5</sub></b>', '<b>2&deg; &gt; 3&deg; &gt; 1&deg; &gt; NH<sub>3</sub></b>', '<b>2-3-1:</b> Larger +I of Et overcomes solvation loss in 3&deg;.'],
            ['<b>Aryl vs Alkyl (Water)</b>', '<b>R<sub>2</sub>NH &gt; RNH<sub>2</sub> &gt; NH<sub>3</sub> &gt; Ph–NHMe &gt; Ph–NH<sub>2</sub></b>', 'Delocalization of LP into benzene ring makes aryl amines vastly weaker.']
          ]
        },
        { type: 'cq', id: 37 },
        { type: 'cq', id: 38 },
        { type: 'cq', id: 39 }
      ]
    }
  ],
  conceptQuestions: [
    {
      id: 1, tag: 'JEE Mains 2025, 8 Apr S2',
      question: 'Match List-I with List-II:<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. Carbocation</td><td>I. Species that can supply a pair of electrons.</td></tr><tr><td>B. C-Free radical</td><td>II. Species that can receive a pair of electrons.</td></tr><tr><td>C. Nucleophile</td><td>III. <i>sp</i><sup>2</sup> hybridized carbon with empty <i>p</i>-orbital.</td></tr><tr><td>D. Electrophile</td><td>IV. <i>sp</i><sup>2</sup>/<i>sp</i><sup>3</sup> hybridized carbon with one unpaired electron.</td></tr></table>',
      options: [
        { text: 'A-IV, B-II, C-III, D-I' },
        { text: 'A-II, B-III, C-I, D-IV' },
        { text: 'A-III, B-IV, C-II, D-I' },
        { text: 'A-III, B-IV, C-I, D-II' }
      ],
      answer: 3,
      explanation: 'Carbocation = <i>sp</i><sup>2</sup>, empty <i>p</i> (<b>A-III</b>) · C-Free radical = 1 unpaired e<sup>&minus;</sup> (<b>B-IV</b>) · Nucleophile = e<sup>&minus;</sup> pair donor (<b>C-I</b>) · Electrophile = e<sup>&minus;</sup> pair acceptor (<b>D-II</b>).'
    },
    {
      id: 2, tag: 'JEE Mains 04 Apr 2026 M',
      question: 'Increasing order of electron withdrawing power (–I) of the following functional groups is:<br><b>a.</b> –CN &nbsp;&nbsp; <b>b.</b> –COOH &nbsp;&nbsp; <b>c.</b> –NO<sub>2</sub> &nbsp;&nbsp; <b>d.</b> –I',
      options: [
        { text: 'c &lt; b &lt; d &lt; a' },
        { text: 'c &lt; a &lt; b &lt; d' },
        { text: 'd &lt; b &lt; a &lt; c' },
        { text: 'a &lt; b &lt; c &lt; d' }
      ],
      answer: 2,
      explanation: 'Standard –I series: <b>–NO<sub>2</sub> (c) &gt; –CN (a) &gt; –COOH (b) &gt; –I (d)</b> &rarr; increasing order: <b>d &lt; b &lt; a &lt; c</b>.'
    },
    {
      id: 3, tag: 'NEET 2018',
      question: 'Which of the following is correct with respect to –I effect of the substituents? (R = alkyl)',
      options: [
        { text: '–NH<sub>2</sub> &lt; –OR &gt; –F' },
        { text: '–NR<sub>2</sub> &lt; –OR &lt; –F' },
        { text: '–NR<sub>2</sub> &gt; –OR &gt; –F' },
        { text: '–NH<sub>2</sub> &gt; –OR &gt; –F' }
      ],
      answer: 1,
      explanation: 'Electronegativity increases across Period 2: <b>N (3.04) &lt; O (3.44) &lt; F (3.98)</b> &rarr; –I order is <b>–NR<sub>2</sub> &lt; –OR &lt; –F</b>.'
    },
    {
      id: 4, tag: 'Resonance Basics',
      question: 'Which of the following compounds does <b>NOT</b> have delocalized electrons?',
      options: [
        { text: 'CH<sub>2</sub>=CH–C&equiv;CH' },
        { text: 'CH<sub>2</sub>=C=CH<sub>2</sub>' },
        { img: 'assets/ch02/p05_01.png', text: 'Cyclopentadienyl radical' },
        { text: 'CH<sub>3</sub>COOH' }
      ],
      answer: 1,
      explanation: 'In <b>allene (CH<sub>2</sub>=C=CH<sub>2</sub>)</b>, the two cumulated π-bonds lie in <b>perpendicular (orthogonal) planes</b>, so they cannot overlap or delocalize.'
    },
    {
      id: 5, tag: 'JEE Mains 21 Jan 2026 M',
      question: 'From the following, the <b>least stable</b> resonating structure is:',
      options: [
        { img: 'assets/ch02/v_p06_n_1.png' },
        { img: 'assets/ch02/v_p06_n_2.png' },
        { img: 'assets/ch02/v_p06_n_3.png' },
        { img: 'assets/ch02/v_p06_n_4.png' }
      ],
      answer: 0,
      explanation: 'In <b>(1)</b>, a <b>positive charge on carbon sits directly adjacent to N<sup>+</sup></b> (strong like-charge electrostatic repulsion) and nitrogen lacks stabilization — making it the least stable RS.'
    },
    {
      id: 6, tag: 'JEE Mains 9 Apr 2024 E',
      question: 'The correct stability order of the following resonance structures of CH<sub>3</sub>–CH=CH–CHO is:',
      img: 'assets/ch02/p06_01.png',
      options: [
        { text: 'II &gt; III &gt; I' },
        { text: 'III &gt; II &gt; I' },
        { text: 'I &gt; II &gt; III' },
        { text: 'II &gt; I &gt; III' }
      ],
      answer: 1,
      explanation: '<b>III</b> is neutral with complete octets (most stable). <b>II</b> has &minus; charge on O and + on C (favorable charge placement). <b>I</b> has + on O and &minus; on C (worst) &rarr; <b>III &gt; II &gt; I</b>.'
    },
    {
      id: 7, tag: 'Conjugation Types',
      question: 'The compound which has <b>cross conjugation</b> is:',
      options: [
        { img: 'assets/ch02/v_p07_cc_1.png' },
        { img: 'assets/ch02/v_p07_cc_2.png' },
        { img: 'assets/ch02/v_p07_cc_3.png' },
        { text: 'Ph–C(=O)–Ph (Benzophenone)' }
      ],
      answer: 3,
      explanation: 'In <b>benzophenone (Ph–C(=O)–Ph)</b>, both phenyl rings conjugate with the central C=O independently, never directly with each other through a linear π chain — classic <b>cross conjugation</b>. (3) has an <i>sp</i><sup>3</sup> CH<sub>2</sub> breaking conjugation.'
    },
    {
      id: 8, tag: 'JEE Adv 2015 P1',
      question: 'The total number of resonance structures for the major anion <b>N</b> (2-naphthoxide) is:',
      img: 'assets/ch02/v_p08_naphthol.png',
      options: [
        { text: '7' },
        { text: '8' },
        { text: '9' },
        { text: '10' }
      ],
      answer: 2,
      explanation: '2-Naphthol + NaOH gives <b>2-naphthoxide (N)</b> with <b>9 RS</b>: 3 with &minus; on O<sup>&minus;</sup> (Kekulé forms of naphthalene) + 6 with &minus; delocalized onto ring carbons (C1: 2, C3: 1, C4a: 1, C6: 1, C8: 1).',
      solutionSvg: 'goc_sol_cq8_naphthoxide'
    },
    {
      id: 9, tag: 'Counting RS',
      question: 'If anilinium ion (Ph–NH<sub>3</sub><sup>+</sup>) has <b>X</b> resonating structures and phenoxide ion (Ph–O<sup>&minus;</sup>) has <b>Y</b> resonating structures, the sum <b>X + Y</b> is:',
      img: 'assets/ch02/v_p08_anilinium.png',
      options: [
        { text: '5' },
        { text: '6' },
        { text: '7' },
        { text: '8' }
      ],
      answer: 2,
      explanation: 'Anilinium ion (Ph–NH<sub>3</sub><sup>+</sup>) has no lone pair on N &rarr; only <b>2</b> Kekulé RS (X = 2). Phenoxide ion (Ph–O<sup>&minus;</sup>) has <b>5</b> RS (Y = 5). <b>X + Y = 2 + 5 = 7</b>.'
    },
    {
      id: 10, tag: 'JEE Mains 24 Jan 2025 E',
      question: 'Identify the <b>correct</b> statement(s):<br>(A) –OCH<sub>3</sub> and –NHCOCH<sub>3</sub> are activating groups.<br>(B) –CN and –OH are <i>meta</i>-directing groups.<br>(C) –CN and –SO<sub>3</sub>H are <i>meta</i>-directing groups.<br>(D) Activating groups act as <i>ortho</i> and <i>para</i> directing groups.<br>(E) Halides are activating groups.',
      options: [
        { text: '(A), (C) and (D) only' },
        { text: '(A) and (C) only' },
        { text: '(A) only' },
        { text: '(A), (B) and (E) only' }
      ],
      answer: 0,
      explanation: '<b>(A), (C), (D) are TRUE.</b> (B) is false because –OH is strongly <i>o/p</i> directing. (E) is false because halogens are weakly <b>deactivating</b> (&minus;I &gt; +R) though <i>o/p</i> directing.'
    },
    {
      id: 11, tag: 'JEE Mains 23 Jan 2026 E',
      question: '<b>Statement I:</b> (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> is more stable than CH<sub>3</sub><sup>+</sup> as nine hyperconjugation interactions are possible in (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>.<br><b>Statement II:</b> CH<sub>3</sub><sup>+</sup> is less stable than (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> as only three hyperconjugation interactions are possible in CH<sub>3</sub><sup>+</sup>.',
      options: [
        { text: 'Statement I is false, but Statement II is true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Both Statement I and Statement II are true.' }
      ],
      answer: 2,
      explanation: '(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> has <b>9 α-H</b> (Statement I true). <b>CH<sub>3</sub><sup>+</sup> has 0 α-H</b> (no adjacent C–H bond to hyperconjugate — Statement II false!).'
    },
    {
      id: 12, tag: 'JEE Mains 24 Jan 2026 M',
      question: 'Arrange the following alkenes in <b>decreasing order of stability</b>:',
      img: 'assets/ch02/v_p11_alkenes.png',
      options: [
        { text: 'I &gt; III &gt; IV &gt; II' },
        { text: 'I &gt; III &gt; II &gt; IV' },
        { text: 'III &gt; II &gt; I &gt; IV' },
        { text: 'III &gt; I &gt; II &gt; IV' }
      ],
      answer: 1,
      explanation: 'Count α-H: <b>I</b> = 12 α-H &gt; <b>III</b> = 9 α-H &gt; <b>II</b> (<i>trans</i>-2-butene, 6 α-H, less steric clash) &gt; <b>IV</b> (<i>cis</i>-2-butene, 6 α-H) &rarr; <b>I &gt; III &gt; II &gt; IV</b>.'
    },
    {
      id: 13, tag: 'JEE Mains 28 Jan 2026 E',
      question: 'The cyclic carbocations having the <b>same number of hyperconjugative (α-H) interactions</b> are:',
      img: 'assets/ch02/v_p11_cations.png',
      options: [
        { text: 'A, C and D only' },
        { text: 'A and B only' },
        { text: 'A and C only' },
        { text: 'B and C only' }
      ],
      answer: 2,
      explanation: 'Count α-H directly adjacent to C<sup>+</sup>:<br>• <b>A:</b> 3 (Me) + 2 (CH<sub>2</sub>) + 1 (CH–Et) = <b>6 α-H</b><br>• <b>B:</b> 3 (Me) + 2 + 2 = <b>7 α-H</b><br>• <b>C:</b> 2 (CH<sub>2</sub> of Et) + 2 + 2 = <b>6 α-H</b><br>• <b>D:</b> 2 (Et) + 2 + 1 (CH–Et) = <b>5 α-H</b><br>So <b>A and C</b> both have 6 α-H.'
    },
    {
      id: 14, tag: 'JEE Mains 05 Apr 2026 E',
      question: 'Find out the correct stability order of the following alkenes:<br><b>A.</b> 2-Methylbut-2-ene &nbsp; <b>B.</b> <i>cis</i>-But-2-ene &nbsp; <b>C.</b> 2,3-Dimethylbut-2-ene &nbsp; <b>D.</b> Prop-1-ene',
      options: [
        { text: 'C &gt; A &gt; B &gt; D' },
        { text: 'C &gt; A &gt; D &gt; B' },
        { text: 'B &gt; D &gt; A &gt; C' },
        { text: 'A &gt; B &gt; C &gt; D' }
      ],
      answer: 0,
      explanation: 'α-H count: <b>C</b> (12) &gt; <b>A</b> (9) &gt; <b>B</b> (6) &gt; <b>D</b> (3) &rarr; <b>C &gt; A &gt; B &gt; D</b>.'
    },
    {
      id: 15, tag: 'JEE Adv 2017 P1',
      question: 'Among the following 9 cyclic species, the number of <b>aromatic</b> compound(s) is:',
      img: 'assets/ch02/v_p12_adv2017.png',
      options: [
        { text: '4' },
        { text: '5' },
        { text: '6' },
        { text: '3' }
      ],
      answer: 1,
      explanation: '<b>Aromatic (5):</b> Cyclopropenyl<sup>+</sup> (2π), Tropylium<sup>+</sup> (6π), Cyclopentadienyl<sup>&minus;</sup> (6π), 1,2-Dihydronaphthalene (6π ring), and Phenanthrene (14π).<br><b>Non-aromatic (2):</b> COT (tub-shaped), cyclohexa-1,3-diene. <b>Anti-aromatic (2):</b> c-Pr<sup>&minus;</sup> (4π), Cp<sup>+</sup> (4π).'
    },
    {
      id: 16, tag: 'JEE Mains 08 Apr 2026 E',
      question: 'The total number of <b>aromatic</b> compounds/species from the following is:',
      img: 'assets/ch02/v_p12_mains2026.png',
      options: [
        { text: '6' },
        { text: '4' },
        { text: '3' },
        { text: '5' }
      ],
      answer: 1,
      explanation: '<b>Aromatic (4):</b> Tropylium<sup>+</sup> (6π), Phenanthrene (14π), 1,2-Dihydronaphthalene (6π ring), and Cyclobutadiene dication C<sub>4</sub>H<sub>4</sub><sup>2+</sup> (2π).<br><i>p</i>-Benzoquinone &amp; cyclohexadienyl anion are non-aromatic.'
    },
    {
      id: 17, tag: 'JEE Mains 04 Apr 2025 S2',
      question: 'In which pairs is the <b>first ion more stable than the second</b>?',
      img: 'assets/ch02/v_p14_pairs.png',
      options: [
        { text: '(II) &amp; (IV) only' },
        { text: '(I) &amp; (II) only' },
        { text: '(II) &amp; (III) only' },
        { text: '(I) &amp; (III) only' }
      ],
      answer: 1,
      explanation: '<b>(I) True:</b> +R back-bonding from –OMe (complete octet) beats Me.<br><b>(II) True:</b> –NO<sub>2</sub> stabilizes carbanion (&minus;R/&minus;I) vs destabilizing carbocation.<br><b>(III) False:</b> Allylic cation (2nd) beats 1&deg; cation (1st).<br><b>(IV) False:</b> –OMe back-bonding cation (2nd) beats <i>t</i>-Bu<sup>+</sup> (1st).'
    },
    {
      id: 18, tag: 'JEE Mains 22 Jan 2025 E',
      question: 'The <b>most stable carbocation</b> among the following is:',
      options: [
        { img: 'assets/ch02/p14_01.png' },
        { img: 'assets/ch02/p14_02.png' },
        { img: 'assets/ch02/p14_04.png' },
        { img: 'assets/ch02/p14_03.png' }
      ],
      answer: 2,
      explanation: '<b>(3) <i>p</i>-Methoxybenzyl carbocation</b> is stabilized by strong <b>+R effect of –OCH<sub>3</sub></b> (gives an extra complete-octet oxonium RS!). At <i>meta</i> (1), –OCH<sub>3</sub> only exerts –I (destabilizing).'
    },
    {
      id: 19, tag: 'JEE Mains 02 Apr 2026 E',
      question: '<b>Statement I:</b> In the carbocation below, it is stabilized by +R effect of –OCH<sub>3</sub> group.<div class="chem-frame" style="margin:0.45rem 0;">' + (window.ChemSVG ? window.ChemSVG.get('goc_cq19_st1') : '') + '</div><b>Statement II:</b> In the carbanion below, it is stabilized by –R effect of –NO<sub>2</sub> group.<div class="chem-frame" style="margin:0.45rem 0;">' + (window.ChemSVG ? window.ChemSVG.get('goc_cq19_st2') : '') + '</div>',
      options: [
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Statement I is false, but Statement II is true.' }
      ],
      answer: 0,
      explanation: 'Both groups are at the <i>para</i> position: <b>+R of –OCH<sub>3</sub></b> donates π-e<sup>&minus;</sup> to stabilize the carbocation, while <b>–R of –NO<sub>2</sub></b> withdraws π-e<sup>&minus;</sup> to stabilize the carbanion.'
    },
    {
      id: 20, tag: 'JEE Mains 05 Apr 2026 M',
      question: '<b>Statement I:</b> On the basis of inductive effect, the stability order of alkyl carbanions is CH<sub>3</sub><sup>&minus;</sup> &gt; CH<sub>3</sub>CH<sub>2</sub><sup>&minus;</sup> &gt; (CH<sub>3</sub>)<sub>2</sub>CH<sup>&minus;</sup> &gt; (CH<sub>3</sub>)<sub>3</sub>C<sup>&minus;</sup>.<br><b>Statement II:</b> Allyl and benzyl carbanions are more stabilized by inductive effect and not by resonance effect.',
      options: [
        { text: 'Both Statement I and Statement II are correct.' },
        { text: 'Both Statement I and Statement II are incorrect.' },
        { text: 'Statement I is correct, but Statement II is incorrect.' },
        { text: 'Statement I is incorrect, but Statement II is correct.' }
      ],
      answer: 2,
      explanation: 'Increasing +I destabilizes carbanions (<b>Statement I true</b>). Allyl and benzyl carbanions are powerfully stabilized by <b>resonance</b>, NOT inductive effect (<b>Statement II false</b>).'
    },
    {
      id: 21, tag: 'JEE Mains 24 Jan 2026 M',
      question: 'Arrange the following benzyl carbanions in <b>decreasing order of stability</b>:<br><b>I.</b> <i>p</i>-Br–C<sub>6</sub>H<sub>4</sub>–CH<sub>2</sub><sup>&minus;</sup> &nbsp; <b>II.</b> C<sub>6</sub>H<sub>5</sub>–CH<sub>2</sub><sup>&minus;</sup> &nbsp; <b>III.</b> <i>p</i>-CH<sub>3</sub>O–C<sub>6</sub>H<sub>4</sub>–CH<sub>2</sub><sup>&minus;</sup> &nbsp; <b>IV.</b> <i>p</i>-CHO–C<sub>6</sub>H<sub>4</sub>–CH<sub>2</sub><sup>&minus;</sup> &nbsp; <b>V.</b> <i>p</i>-CH<sub>3</sub>–C<sub>6</sub>H<sub>4</sub>–CH<sub>2</sub><sup>&minus;</sup>',
      options: [
        { text: 'IV &gt; I &gt; II &gt; V &gt; III' },
        { text: 'I &gt; IV &gt; II &gt; V &gt; III' },
        { text: 'I &gt; II &gt; IV &gt; V &gt; III' },
        { text: 'IV &gt; II &gt; I &gt; III &gt; V' }
      ],
      answer: 0,
      explanation: 'Carbanion stability &uarr; with EWG: <b>–CHO (&minus;R, IV) &gt; –Br (&minus;I &gt; +R, I) &gt; –H (II) &gt; –CH<sub>3</sub> (+H/+I, V) &gt; –OCH<sub>3</sub> (+R, III)</b>.'
    },
    {
      id: 22, tag: 'JEE Mains 28 Jan 2026 M',
      question: 'CORRECT order of stability for the following carbanions is: CH<sub>2</sub>=CH<sup>&minus;</sup>, CH<sub>3</sub>–CH<sub>2</sub><sup>&minus;</sup>, CH&equiv;C<sup>&minus;</sup>',
      options: [
        { text: 'CH&equiv;C<sup>&minus;</sup> &gt; CH<sub>2</sub>=CH<sup>&minus;</sup> &gt; CH<sub>3</sub>–CH<sub>2</sub><sup>&minus;</sup>' },
        { text: 'CH<sub>3</sub>–CH<sub>2</sub><sup>&minus;</sup> &gt; CH<sub>2</sub>=CH<sup>&minus;</sup> &gt; CH&equiv;C<sup>&minus;</sup>' },
        { text: 'CH<sub>2</sub>=CH<sup>&minus;</sup> &gt; CH&equiv;C<sup>&minus;</sup> &gt; CH<sub>3</sub>–CH<sub>2</sub><sup>&minus;</sup>' },
        { text: 'CH&equiv;C<sup>&minus;</sup> &gt; CH<sub>3</sub>–CH<sub>2</sub><sup>&minus;</sup> &gt; CH<sub>2</sub>=CH<sup>&minus;</sup>' }
      ],
      answer: 0,
      explanation: 'Higher <b>% <i>s</i>-character &rArr; higher EN</b> &rArr; holds negative charge better: <b><i>sp</i> (50%) &gt; <i>sp</i><sup>2</sup> (33.3%) &gt; <i>sp</i><sup>3</sup> (25%)</b>.'
    },
    {
      id: 23, tag: 'AIIMS 2017',
      question: 'The <b>increasing order of stability</b> of the following free radicals is:',
      options: [
        { text: '(C<sub>6</sub>H<sub>5</sub>)<sub>2</sub>CH<sup>&bull;</sup> &lt; (C<sub>6</sub>H<sub>5</sub>)<sub>3</sub>C<sup>&bull;</sup> &lt; (CH<sub>3</sub>)<sub>3</sub>C<sup>&bull;</sup> &lt; (CH<sub>3</sub>)<sub>2</sub>CH<sup>&bull;</sup>' },
        { text: '(CH<sub>3</sub>)<sub>2</sub>CH<sup>&bull;</sup> &lt; (CH<sub>3</sub>)<sub>3</sub>C<sup>&bull;</sup> &lt; (C<sub>6</sub>H<sub>5</sub>)<sub>2</sub>CH<sup>&bull;</sup> &lt; (C<sub>6</sub>H<sub>5</sub>)<sub>3</sub>C<sup>&bull;</sup>' },
        { text: '(CH<sub>3</sub>)<sub>3</sub>C<sup>&bull;</sup> &lt; (CH<sub>3</sub>)<sub>2</sub>CH<sup>&bull;</sup> &lt; (C<sub>6</sub>H<sub>5</sub>)<sub>2</sub>CH<sup>&bull;</sup> &lt; (C<sub>6</sub>H<sub>5</sub>)<sub>3</sub>C<sup>&bull;</sup>' },
        { text: '(C<sub>6</sub>H<sub>5</sub>)<sub>3</sub>C<sup>&bull;</sup> &lt; (C<sub>6</sub>H<sub>5</sub>)<sub>2</sub>CH<sup>&bull;</sup> &lt; (CH<sub>3</sub>)<sub>3</sub>C<sup>&bull;</sup> &lt; (CH<sub>3</sub>)<sub>2</sub>CH<sup>&bull;</sup>' }
      ],
      answer: 1,
      explanation: '<b>2&deg; (6 α-H) &lt; 3&deg; (9 α-H) &lt; diphenylmethyl (resonance, 7 RS) &lt; triphenylmethyl (resonance, 10 RS).</b>'
    },
    {
      id: 24, tag: 'Heat of Combustion',
      question: 'The correct order of total <b>heats of combustion (HOC)</b> of cyclopropane (i), cyclobutane (ii), and cyclopentane (iii) is:',
      img: 'assets/ch02/p16_01.png',
      options: [
        { text: '(i) &gt; (ii) &gt; (iii)' },
        { text: '(ii) &gt; (i) &gt; (iii)' },
        { text: '(iii) &gt; (ii) &gt; (i)' },
        { text: '(iii) &gt; (i) &gt; (ii)' }
      ],
      answer: 2,
      explanation: 'Total molar HOC is dominated by the <b>number of CH<sub>2</sub> groups</b>: cyclopentane (5 CH<sub>2</sub>) &gt; cyclobutane (4 CH<sub>2</sub>) &gt; cyclopropane (3 CH<sub>2</sub>). <i>(Note: HOC <b>per CH<sub>2</sub></b> reverses: i &gt; ii &gt; iii due to angle strain!)</i>'
    },
    {
      id: 25, tag: 'HOC (Isomers)',
      question: 'Choose the correct order for <b>heat of combustion (HOC)</b> of these three C<sub>10</sub>H<sub>12</sub> isomers:',
      img: 'assets/ch02/v_p16_decalins.png',
      options: [
        { text: '(i) &gt; (ii) &gt; (iii)' },
        { text: '(i) &gt; (iii) &gt; (ii)' },
        { text: '(ii) &gt; (iii) &gt; (i)' },
        { text: '(iii) &gt; (ii) &gt; (i)' }
      ],
      answer: 3,
      explanation: 'Isomers &rArr; <b>HOC &prop; 1/Stability</b>. <b>(i)</b> tetralin is aromatic (most stable &rarr; lowest HOC). <b>(ii)</b> has a tetrasubstituted central C=C (more stable than <b>(iii)</b>, which has only disubstituted C=Cs). So HOC: <b>(iii) &gt; (ii) &gt; (i)</b>.'
    },
    {
      id: 26, tag: 'Resonance Energy',
      question: 'Which of the following has the <b>highest resonance energy</b>?',
      options: [
        { img: 'assets/ch02/p17_01.png' },
        { img: 'assets/ch02/p17_02.png' },
        { img: 'assets/ch02/p17_03.png' },
        { img: 'assets/ch02/p17_04.png' }
      ],
      answer: 1,
      explanation: '<b>(2) Cyclohexa-2,4-dien-1-one</b> has <b>linear (extended) conjugation</b> (C=O–C=C–C=C), giving higher RE than cross-conjugated (3), shorter conjugated (4), or unconjugated (1).'
    },
    {
      id: 27, tag: 'Heat of Hydrogenation',
      question: 'The correct order of <b>heat of hydrogenation (HOH)</b> for compounds (I)–(IV) is:<br><small><i>Note: PDF prints option (2) as III &lt; IV &lt; II &lt; I — corrected below to exact chemical stability order.</i></small>',
      img: 'assets/ch02/p17_05.png',
      options: [
        { text: 'I &lt; II &lt; IV &lt; III' },
        { text: 'III &lt; II &lt; I &lt; IV' },
        { text: 'II &lt; III &lt; I &lt; IV' },
        { text: 'II &lt; IV &lt; I &lt; III' }
      ],
      answer: 1,
      explanation: 'All are conjugated 1,3-cyclohexadienes (2 π-bonds each). More substituted double bonds = higher stability = lower HOH: <b>(III)</b> 1,4-diMe on <i>sp</i><sup>2</sup> C (2 trisub., most stable) &gt; <b>(II)</b> 2-Me on <i>sp</i><sup>2</sup> C (1 trisub.) &gt; <b>(I)</b> 5-Me on <i>sp</i><sup>3</sup> C (2 disub.) &gt; <b>(IV)</b> 5,6-diMe on <i>sp</i><sup>3</sup> C (steric clash, least stable).<br>Therefore HOH: <b>III &lt; II &lt; I &lt; IV</b>.'
    },
    {
      id: 28, tag: 'Heat of Hydrogenation',
      question: '<b>Highest heat of hydrogenation</b> is shown by which of the following compounds?',
      options: [
        { img: 'assets/ch02/v_p17_hoh_1.png' },
        { img: 'assets/ch02/v_p17_hoh_2.png' },
        { img: 'assets/ch02/v_p17_hoh_3.png' },
        { img: 'assets/ch02/v_p17_hoh_4.png' }
      ],
      answer: 0,
      explanation: 'All four have 3 π-bonds. <b>(1)</b> has <b>three isolated terminal (monosubstituted) alkenes</b> — zero conjugation, minimum stability &rarr; <b>highest HOH</b>! (4) is aromatic (lowest HOH).'
    },
    {
      id: 29, tag: 'JEE Mains 27 Jan 2024 M',
      question: 'The <b>ascending order of acidity</b> of the –OH group is:<br><b>(A)</b> BuOH &nbsp; <b>(B)</b> <i>p</i>-Nitrophenol &nbsp; <b>(C)</b> <i>p</i>-Methoxyphenol &nbsp; <b>(D)</b> Phenol &nbsp; <b>(E)</b> 2,4-Dinitrophenol',
      img: 'assets/ch02/p18_03.png',
      options: [
        { text: '(A) &lt; (D) &lt; (C) &lt; (B) &lt; (E)' },
        { text: '(C) &lt; (A) &lt; (D) &lt; (B) &lt; (E)' },
        { text: '(C) &lt; (D) &lt; (B) &lt; (A) &lt; (E)' },
        { text: '(A) &lt; (C) &lt; (D) &lt; (B) &lt; (E)' }
      ],
      answer: 3,
      explanation: 'Alcohol <b>BuOH (A, pK<sub>a</sub>≈16)</b> &lt; <i>p</i>-methoxyphenol <b>(C, +R)</b> &lt; phenol <b>(D, 10.0)</b> &lt; <i>p</i>-nitrophenol <b>(B, 7.2)</b> &lt; 2,4-dinitrophenol <b>(E, 4.1)</b>.'
    },
    {
      id: 30, tag: 'JEE Mains 04 Apr 2026 E',
      question: 'The <b>descending order of acidity</b> among compounds A–E is:<br><small><i>Note: PDF option (4) prints D &gt; E &gt; B &gt; A &gt; C (swaps D &amp; E); corrected below to true pK<sub>a</sub> order.</i></small>',
      img: 'assets/ch02/v_p19_acid_ae.png',
      options: [
        { text: 'B &gt; D &gt; E &gt; A &gt; C' },
        { text: 'D &gt; B &gt; E &gt; A &gt; C' },
        { text: 'C &gt; A &gt; B &gt; D &gt; E' },
        { text: 'E &gt; D &gt; B &gt; A &gt; C' }
      ],
      answer: 3,
      explanation: 'True pK<sub>a</sub> values: <b>E</b> Benzoic acid (<b>4.20</b>) &gt; <b>D</b> <i>p</i>-Methoxybenzoic acid (<b>4.47</b>; +R of –OMe weakens acid!) &gt; <b>B</b> <i>p</i>-Nitrophenol (<b>7.15</b>) &gt; <b>A</b> Phenol (<b>9.95</b>) &gt; <b>C</b> <i>p</i>-Methoxyphenol (<b>10.21</b>).'
    },
    {
      id: 31, tag: 'NEET 2025',
      question: 'The correct order of <b>decreasing acidity</b> of the following aliphatic acids is:',
      options: [
        { text: '(CH<sub>3</sub>)<sub>3</sub>CCOOH &gt; (CH<sub>3</sub>)<sub>2</sub>CHCOOH &gt; CH<sub>3</sub>COOH &gt; HCOOH' },
        { text: 'CH<sub>3</sub>COOH &gt; (CH<sub>3</sub>)<sub>2</sub>CHCOOH &gt; (CH<sub>3</sub>)<sub>3</sub>CCOOH &gt; HCOOH' },
        { text: 'HCOOH &gt; CH<sub>3</sub>COOH &gt; (CH<sub>3</sub>)<sub>2</sub>CHCOOH &gt; (CH<sub>3</sub>)<sub>3</sub>CCOOH' },
        { text: 'HCOOH &gt; (CH<sub>3</sub>)<sub>3</sub>CCOOH &gt; (CH<sub>3</sub>)<sub>2</sub>CHCOOH &gt; CH<sub>3</sub>COOH' }
      ],
      answer: 2,
      explanation: 'More alkyl groups = stronger <b>+I effect</b> = destabilizes carboxylate anion = weaker acid &rarr; <b>HCOOH &gt; CH<sub>3</sub>COOH &gt; <i>i</i>-Pr–COOH &gt; <i>t</i>-Bu–COOH</b>.'
    },
    {
      id: 32, tag: 'JEE Mains 2024, 8 Apr S1',
      question: 'The correct sequence of acidic strength of CH<sub>3</sub>CH<sub>2</sub>COOH, CH<sub>3</sub>COOH, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH, HCOOH in <b>decreasing order</b> is:',
      options: [
        { text: 'HCOOH &gt; CH<sub>3</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH' },
        { text: 'HCOOH &gt; CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>COOH &gt; CH<sub>3</sub>COOH' },
        { text: 'CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>COOH &gt; CH<sub>3</sub>COOH &gt; HCOOH' },
        { text: 'CH<sub>3</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH &gt; HCOOH' }
      ],
      answer: 0,
      explanation: 'Chain length increases +I effect step by step: <b>HCOOH &gt; CH<sub>3</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>COOH &gt; CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH</b>.'
    },
    {
      id: 33, tag: 'JEE Mains 2025, 3 Apr S1',
      question: 'The <b>least acidic compound</b> among the following is:',
      svg: 'goc_cq33_least_acid',
      options: [
        { text: 'D (Ethyl propiolate)' },
        { text: 'A (<i>m</i>-Ethoxyphenol)' },
        { text: 'B (Benzenesulfonic acid)' },
        { text: 'C (Butanoic acid)' }
      ],
      answer: 0,
      explanation: 'Sulfonic acid <b>B</b> (&lt; 0) &gt; carboxylic acid <b>C</b> (~4.8) &gt; phenol <b>A</b> (~9.6, –I of <i>m</i>-OEt) &gt; terminal alkyne C–H <b>D</b> (~20–25) &rarr; <b>D is least acidic</b>.'
    },
    {
      id: 34, tag: 'JEE Adv 2025 P1',
      question: 'Consider the depicted hydrogen (H) in the hydrocarbons given below. The <b>most acidic hydrogen (H)</b> is:',
      img: 'assets/ch02/v_p20_adv2025.png',
      options: [
        { text: '(1)' },
        { text: '(2)' },
        { text: '(3)' },
        { text: '(4)' }
      ],
      answer: 1,
      explanation: 'Removing H in <b>(2)</b> gives a <b>primary exocyclic carbanion</b> directly conjugated into the fulvene ring, creating an <b>aromatic 6π cyclopentadienyl anion (Cp<sup>&minus;</sup>)</b> without any destabilizing +I alkyl groups at the anionic carbon (unlike 3&deg; in (1)/(3)). (4) is isolated by an <i>sp</i><sup>3</sup> CH<sub>2</sub>.'
    },
    {
      id: 35, tag: 'JEE Mains 04 Apr 2026 M',
      question: 'Amongst the following 9 compounds, the total number of compounds <b>soluble in aqueous NaOH</b> at room temperature is:',
      img: 'assets/ch02/v_p21_naoh.png',
      options: [
        { text: '5' },
        { text: '4' },
        { text: '6' },
        { text: '3' }
      ],
      answer: 0,
      explanation: '<b>Soluble (5):</b> <b>(II)</b> 1-naphthol, <b>(III)</b> 4-(dimethylamino)phenol, <b>(IV)</b> <i>p</i>-cresol, <b>(V)</b> benzoic acid, <b>(VII)</b> 1-naphthoic acid.<br><i>Not soluble:</i> (I) aldehyde, (VI) amine, (VIII) hydrocarbon, (IX) benzylic alcohol.'
    },
    {
      id: 36, tag: 'JEE Mains 24 Jan 2026 M',
      question: 'Consider the two reactions below. The numerical value of <b>[molar mass of gas (x) + molar mass of gas (y)]</b> is:',
      img: 'assets/ch02/v_p21_rxns.png',
      options: [
        { text: '88' },
        { text: '46' },
        { text: '160' },
        { text: '4' }
      ],
      answer: 1,
      explanation: 'Phenol + Na &rarr; PhONa + &frac12;<b>H<sub>2</sub> (x, M = 2)</b>.<br>Benzoic acid + NaHCO<sub>3</sub> &rarr; PhCOONa + H<sub>2</sub>O + <b>CO<sub>2</sub> (y, M = 44)</b>.<br>Sum = 2 + 44 = <b>46</b>.'
    },
    {
      id: 37, tag: 'JEE Adv 2020 P2 (Multi-Correct)',
      question: 'Consider compounds I–IV:<br>(1) Basicity order is II &gt; I &gt; III &gt; IV.<br>(2) |ΔpK<sub>b</sub>(I, II)| &gt; |ΔpK<sub>b</sub>(III, IV)|.<br>(3) Resonance effect is more in III than in IV.<br>(4) Steric effect makes IV more basic than III.<br>Which statement(s) are <b>correct</b>?',
      img: 'assets/ch02/v_p22_adv2020.png',
      options: [
        { text: '(1) and (2) only' },
        { text: '(1) and (3) only' },
        { text: '(3) and (4) only' },
        { text: '(2) and (4) only' }
      ],
      answer: 2,
      explanation: '<b>(3) &amp; (4) are TRUE:</b> In <b>IV</b>, bulky <i>o</i>-NO<sub>2</sub> groups twist –NMe<sub>2</sub> out of plane (<b>SIR effect</b>), inhibiting resonance donation of the lone pair into the ring — making IV drastically <b>more basic than III</b> (so true order is II &gt; I &gt; IV &gt; III, and |ΔpK<sub>b</sub>(III, IV)| &gg; |ΔpK<sub>b</sub>(I, II)|).'
    },
    {
      id: 38, tag: 'JEE Mains 04 Apr 2026 E',
      question: 'The <b>strongest conjugate acid</b> will result from:',
      options: [
        { text: 'Aniline' },
        { text: '<i>p</i>-Methoxyaniline' },
        { text: '<i>p</i>-Nitroaniline' },
        { text: '<i>p</i>-Methylaniline' }
      ],
      answer: 2,
      explanation: '<b>Weakest base &rArr; strongest conjugate acid!</b> –NO<sub>2</sub> withdraws e<sup>&minus;</sup> density via strong <b>–R &amp; –I</b>, making <b><i>p</i>-nitroaniline</b> the weakest base.'
    },
    {
      id: 39, tag: 'NEET 2025',
      question: 'The correct order of <b>decreasing basic strength</b> of the given amines is:',
      options: [
        { text: '<i>N</i>-methylaniline &gt; benzenamine &gt; ethanamine &gt; <i>N</i>-ethylethanamine' },
        { text: '<i>N</i>-ethylethanamine &gt; ethanamine &gt; benzenamine &gt; <i>N</i>-methylaniline' },
        { text: '<i>N</i>-ethylethanamine &gt; ethanamine &gt; <i>N</i>-methylaniline &gt; benzenamine' },
        { text: 'benzenamine &gt; ethanamine &gt; <i>N</i>-methylaniline &gt; <i>N</i>-ethylethanamine' }
      ],
      answer: 2,
      explanation: 'Aliphatic amines (localized LP) &gt; aromatic amines (delocalized LP). Among aliphatic: <b>Et<sub>2</sub>NH (2&deg;) &gt; EtNH<sub>2</sub> (1&deg;)</b>. Among aromatic: <b><i>N</i>-methylaniline (+I) &gt; aniline</b>.'
    }
  ],
  mockQuestions: [
    { id: 1, topic: 'Basic Strength', type: 'Single Choice', question: 'Why is <i>o</i>-toluidine less basic than aniline?', img: 'assets/ch02/p24_01.png', options: [{ text: '+I effect of –CH<sub>3</sub> group' }, { text: '–I effect of –CH<sub>3</sub> group' }, { text: 'Hyperconjugation effect of –CH<sub>3</sub> group' }, { text: 'Steric inhibition of protonation by –CH<sub>3</sub> group' }], answer: 3, explanation: '<b>Ortho effect (SIP):</b> The bulky <i>o</i>-CH<sub>3</sub> sterically hinders protonation and solvation of the –NH<sub>3</sub><sup>+</sup> conjugate acid, making <i>o</i>-toluidine less basic than aniline.' },
    { id: 2, topic: 'Acidic Strength', type: 'Single Choice', lockOptionOrder: true, question: 'Arrange in the correct decreasing order of acidic strength:<br>(I) 2,4,6-Trinitrophenol &nbsp; (II) 2,4-Dinitrophenol &nbsp; (III) <i>o</i>-Nitrophenol &nbsp; (IV) <i>p</i>-Nitrophenol', options: [{ text: 'I &gt; II &gt; III = IV' }, { text: 'IV &gt; III &gt; II &gt; I' }, { text: 'I &gt; II &gt; IV &gt; III' }, { text: 'III &gt; II &gt; I &gt; IV' }], answer: 2, explanation: 'More –NO<sub>2</sub> groups = stronger acid. <i>p</i>-Nitrophenol (IV) &gt; <i>o</i>-nitrophenol (III) slightly due to intramolecular H-bonding in III &rarr; <b>I &gt; II &gt; IV &gt; III</b>.' },
    { id: 3, topic: 'Acidic Strength', type: 'Single Choice', question: 'Which of the following has the <b>lowest pK<sub>a</sub> value</b>?', options: [{ text: 'Cl–CH<sub>2</sub>–CO<sub>2</sub>H' }, { img: 'assets/ch02/p24_05.png' }, { text: 'Cl<sub>3</sub>C–CO<sub>2</sub>H' }, { text: 'CH<sub>3</sub>–CO<sub>2</sub>H' }], answer: 2, explanation: 'Three –Cl groups exert the strongest <b>–I effect</b>, stabilizing the carboxylate anion most &rarr; <b>Cl<sub>3</sub>C–CO<sub>2</sub>H</b> is strongest acid (lowest pK<sub>a</sub>).' },
    { id: 4, topic: 'Aromaticity', type: 'Single Choice', question: 'Which of the following hydrocarbons is <b>most acidic</b>?', options: [{ img: 'assets/ch02/p24_06.png' }, { img: 'assets/ch02/p24_02.png' }, { img: 'assets/ch02/p24_03.png' }, { img: 'assets/ch02/p24_04.png' }], answer: 0, explanation: 'Deprotonating <b>cyclopentadiene (A)</b> forms the <b>6π aromatic cyclopentadienyl anion (Cp<sup>&minus;</sup>)</b> (pK<sub>a</sub> ≈ 16) — vastly more acidic than any other hydrocarbon here!' },
    { id: 5, topic: 'Intermediates Stability', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion A:</b> Tertiary butyl carbanion is less stable than methyl carbanion.<br><b>Reason R:</b> +I effect of the three methyl groups in <i>tert</i>-butyl carbanion tends to make it less stable than methyl carbanion.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R is the correct explanation of A.' }, { text: 'Both A and R are true but R is NOT the correct explanation of A.' }], answer: 2, explanation: 'Three –CH<sub>3</sub> groups intensify negative charge via +I, destabilizing (CH<sub>3</sub>)<sub>3</sub>C<sup>&minus;</sup> relative to CH<sub>3</sub><sup>&minus;</sup>.' },
    { id: 6, topic: 'Cleavage & Intermediates', type: 'Single Choice', question: 'The reaction intermediate produced by <b>homolytic cleavage</b> of a bond is called:', options: [{ text: 'carbocations.' }, { text: 'carbanions.' }, { text: 'free radicals.' }, { text: 'carbenes.' }], answer: 2, explanation: 'Symmetrical (homolytic) bond fission gives one electron to each atom, generating <b>free radicals</b>.' },
    { id: 7, topic: 'Intermediates Stability', type: 'Single Choice', lockOptionOrder: true, question: 'Decreasing order of stability of the given carbocations is:<br><b>II.</b> CH<sub>3</sub>–CH<sub>2</sub><sup>+</sup> &nbsp; <b>III.</b> C<sub>6</sub>H<sub>5</sub>–CH<sub>2</sub><sup>+</sup> &nbsp; <b>IV.</b> CH<sub>3</sub><sup>+</sup>', img: 'assets/ch02/p25_01.png', options: [{ text: 'III &gt; II &gt; IV &gt; I' }, { text: 'I &gt; III &gt; IV &gt; II' }, { text: 'I &gt; III &gt; II &gt; IV' }, { text: 'III &gt; II &gt; I &gt; IV' }], answer: 2, explanation: '<b>Tropylium<sup>+</sup> (I, 6π aromatic)</b> &gt; Benzyl<sup>+</sup> (III, resonance) &gt; Ethyl<sup>+</sup> (II, 3 α-H) &gt; Methyl<sup>+</sup> (IV, 0 α-H).' },
    { id: 8, topic: 'Intermediates Stability', type: 'Single Choice', question: 'Which one of the following carbanions is <b>least stable</b>?', options: [{ text: 'CH<sub>3</sub>CH<sub>2</sub><sup>&minus;</sup>' }, { text: 'HC&equiv;C<sup>&minus;</sup>' }, { text: '(C<sub>6</sub>H<sub>5</sub>)<sub>3</sub>C<sup>&minus;</sup>' }, { text: '(CH<sub>3</sub>)<sub>3</sub>C<sup>&minus;</sup>' }], answer: 3, explanation: '<b>(CH<sub>3</sub>)<sub>3</sub>C<sup>&minus;</sup></b> suffers maximum +I destabilization from three methyl groups and has no resonance or high <i>s</i>-character.' },
    { id: 9, topic: 'Intermediates Stability', type: 'Single Choice', question: 'Which of the following is the <b>most stable carbocation</b>?', options: [{ img: 'assets/ch02/p25_02.png' }, { img: 'assets/ch02/p25_03.png' }, { img: 'assets/ch02/p25_04.png' }, { img: 'assets/ch02/p25_05.png' }], answer: 2, explanation: 'Bridgehead carbocations (A, B) cannot become planar (Bredt’s rule — very unstable). <b>(C)</b> is a non-bridgehead 2&deg; norbornyl cation capable of resonance/non-classical stabilization (more stable than A, B; and per PDF key, (C) is the chosen answer).' },
    { id: 10, topic: 'Intermediates Stability', type: 'Single Choice', question: 'Which of the following is the <b>most stable carbanion</b>?', options: [{ text: '<sup>&minus;</sup>CH<sub>2</sub>–CH<sub>2</sub>–NO<sub>2</sub>' }, { text: '<sup>&minus;</sup>CH<sub>2</sub>–CH<sub>2</sub>–CN' }, { text: '<sup>&minus;</sup>CH<sub>2</sub>–CH<sub>2</sub>–Br' }, { text: '<sup>&minus;</sup>CH<sub>2</sub>–CH<sub>3</sub>' }], answer: 0, explanation: 'Among these β-substituted carbanions, <b>–NO<sub>2</sub></b> exerts the strongest <b>–I effect</b> (&minus;NO<sub>2</sub> &gt; –CN &gt; –Br &gt; –H).' },
    { id: 11, topic: 'Intermediates Stability', type: 'Single Choice', lockOptionOrder: true, question: 'In which pairs is the <b>first carbocation more stable than the second</b>?<br>(i) CH<sub>2</sub>=CH–CH<sub>2</sub><sup>+</sup> &amp; CH<sub>2</sub>=CH–CH<sub>2</sub>–CH<sub>2</sub><sup>+</sup><br>(ii) CH<sub>3</sub>–NH–CH<sub>2</sub><sup>+</sup> &amp; CH<sub>2</sub><sup>+</sup>–OH<br>(iii) CH<sub>3</sub>–O–CH<sub>2</sub>–CH<sub>2</sub><sup>+</sup> &amp; CH<sub>3</sub>–O–CH<sub>2</sub><sup>+</sup><br>(iv) CH<sub>3</sub>–CH<sup>+</sup>–CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> &amp; CH<sub>3</sub>CH<sub>2</sub>–CH<sup>+</sup>–CH<sub>2</sub>CH<sub>3</sub>', options: [{ text: '(i), (ii) and (iii)' }, { text: '(i), (ii) and (iv)' }, { text: '(ii) and (iii)' }, { text: '(iii) and (iv)' }], answer: 1, explanation: '(i) Allylic &gt; homoallylic ✓ · (ii) +R of N &gt; O (less EN) ✓ · (iii) –I &lt; +R back-bonding ✗ · (iv) 5 α-H &gt; 4 α-H ✓.' },
    { id: 12, topic: 'Intermediates Stability', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion (A):</b> Tertiary carbocations are generally formed more easily than primary carbocations.<br><b>Reason (R):</b> Hyperconjugation as well as inductive effect due to additional alkyl groups stabilize tertiary carbocations.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R is the correct explanation of A.' }, { text: 'Both A and R are true but R is NOT the correct explanation of A.' }], answer: 2, explanation: '3&deg; carbocations have 9 α-H (+H) and three alkyl (+I) groups, stabilizing them far better than 1&deg; cations.' },
    { id: 13, topic: 'Cleavage & Intermediates', type: 'Single Choice', question: 'Which of the following is <b>NOT an electrophile</b>?', options: [{ text: 'CN<sup>&minus;</sup>' }, { text: 'BF<sub>3</sub>' }, { text: 'NO<sub>2</sub><sup>+</sup>' }, { text: 'AlCl<sub>3</sub>' }], answer: 0, explanation: '<b>CN<sup>&minus;</sup></b> is electron-rich (negatively charged nucleophile), whereas BF<sub>3</sub>, NO<sub>2</sub><sup>+</sup>, and AlCl<sub>3</sub> are electron-deficient electrophiles.' },
    { id: 14, topic: 'Intermediates Stability', type: 'Single Choice', lockOptionOrder: true, question: 'The decreasing order of stability of the given substituted benzyl cations is:', img: 'assets/ch02/p26_01.png', options: [{ text: 'P &gt; Q &gt; R &gt; S' }, { text: 'Q &gt; S &gt; R &gt; P' }, { text: 'Q &gt; P &gt; S &gt; R' }, { text: 'Q &gt; P &gt; R &gt; S' }], answer: 3, explanation: 'At <i>para</i>: <b>–NH<sub>2</sub> (Q, strongest +R) &gt; –OH (P, +R) &gt; –CH<sub>3</sub> (R, +H/+I) &gt; –Cl (S, &minus;I &gt; +R)</b>.' },
    { id: 15, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', question: 'Which of the following has <b>all resonating structures identical (equivalent)</b>?', options: [{ img: 'assets/ch02/p26_04.png' }, { img: 'assets/ch02/p26_05.png' }, { img: 'assets/ch02/p26_07.png' }, { img: 'assets/ch02/p26_08.png' }], answer: 1, explanation: 'In the <b>cyclopentadienyl cation (B)</b> (note: symmetrical 5-ring), by symmetry all 5 canonical structures are equivalent.' },
    { id: 16, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', question: 'The <b>most stable canonical structure</b> among I, II, and III is:', img: 'assets/ch02/p26_10.png', options: [{ text: 'III' }, { text: 'II' }, { text: 'I' }, { text: 'all are equally stable' }], answer: 0, explanation: 'In <b>III</b>, oxygen shares a lone pair to form a C=O<sup>+</sup> double bond, giving <b>every atom a complete octet</b>!' },
    { id: 17, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', lockOptionOrder: true, question: 'Which of the following species can show <b>conjugation</b>?', options: [{ img: 'assets/ch02/p26_02.png' }, { text: 'CH<sub>2</sub>=CH–Cl' }, { img: 'assets/ch02/p26_03.png' }, { text: 'All of these' }], answer: 3, explanation: '(A) has π–σ–π conjugation; (B) and (C) both have lone-pair–σ–π conjugation &rarr; <b>All of these</b>.' },
    { id: 18, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', question: 'Which compound will show the <b>maximum “enol” content</b>?', options: [{ text: 'CH<sub>3</sub>COCH<sub>3</sub>' }, { text: 'CH<sub>3</sub>COCH<sub>2</sub>COCH<sub>3</sub>' }, { text: 'CH<sub>3</sub>COCH<sub>2</sub>COOC<sub>2</sub>H<sub>5</sub>' }, { text: 'CH<sub>3</sub>COCH<sub>2</sub>CONH<sub>2</sub>' }], answer: 1, explanation: '<b>Acetylacetone (CH<sub>3</sub>COCH<sub>2</sub>COCH<sub>3</sub>)</b> has active CH<sub>2</sub> flanked by two strong ketone C=O groups without cross-conjugating –OR/–NH<sub>2</sub>, giving ~76% enol (stabilized by conjugation + 6-membered H-bond ring).' },
    { id: 19, topic: 'Aromaticity', type: 'Single Choice', question: 'How many <b>π-electrons</b> are there in the cyclopentadienyl anion?', img: 'assets/ch02/p26_06.png', options: [{ text: '2' }, { text: '4' }, { text: '6' }, { text: '8' }], answer: 2, explanation: 'Two C=C bonds (4π e<sup>&minus;</sup>) + one delocalized negative charge lone pair (2π e<sup>&minus;</sup>) = <b>6π electrons</b> (aromatic!).' },
    { id: 20, topic: 'Aromaticity', type: 'Single Choice', question: 'Among the following, the <b>aromatic compound</b> is:', options: [{ img: 'assets/ch02/p26_09.png' }, { img: 'assets/ch02/p26_11.png' }, { img: 'assets/ch02/p26_12.png' }, { img: 'assets/ch02/p27_01.png' }], answer: 2, explanation: '<b>Naphthalene (C)</b> has 10π electrons (4n+2, n=2), planar &amp; cyclic &rarr; <b>aromatic</b>. (A), (B), (D) are all 4π anti-aromatic.' },
    { id: 21, topic: 'Aromaticity', type: 'Single Choice', question: 'Which of the following compounds is <b>non-aromatic</b>?', options: [{ img: 'assets/ch02/p27_03.png' }, { img: 'assets/ch02/p27_05.png' }, { img: 'assets/ch02/p27_06.png' }, { img: 'assets/ch02/p27_08.png' }], answer: 3, explanation: '<b>[10]-Annulene (D)</b> cannot adopt a planar geometry due to severe internal H–H steric clash &rarr; <b>non-aromatic</b>. (A, B, C are quasi-aromatic dipolar ions!)' },
    { id: 22, topic: 'Aromaticity', type: 'Single Choice', question: 'The number of compounds/species that obey <b>Hückel’s (4n+2)π aromaticity rule</b> is:', img: 'assets/ch02/p27_11.png', options: [{ text: '6' }, { text: '2' }, { text: '5' }, { text: '4' }], answer: 3, explanation: '<b>Aromatic (4):</b> (i) naphthalene (10π), (ii) Cp<sup>&minus;</sup> (6π), (v) c-Pr<sup>+</sup> (2π), and (vii) anthracene (14π). Cyclobutadiene &amp; c-Pr<sup>&minus;</sup> are 4π anti-aromatic; COT is non-aromatic.' },
    { id: 23, topic: 'Hyperconjugation & Alkenes', type: 'Single Choice', lockOptionOrder: true, question: 'The correct order for the <b>stability of the given alkenes</b> is:<br>(III) CH<sub>3</sub>–CH=CH<sub>2</sub>', options: [{ text: 'III &gt; II &gt; I' }, { text: 'II &gt; III &gt; I' }, { text: 'I &gt; II &gt; III' }, { text: 'I &gt; III &gt; II' }], answer: 2, img: 'assets/ch02/p27_02.png', explanation: 'Count α-H: <b>(I)</b> 2-methylbut-2-ene (9 α-H) &gt; <b>(II)</b> <i>trans</i>-but-2-ene (6 α-H) &gt; <b>(III)</b> propene (3 α-H).' },
    { id: 24, topic: 'Hyperconjugation & Alkenes', type: 'Single Choice', question: 'Which of the following <b>cannot show hyperconjugation</b>?', options: [{ img: 'assets/ch02/p27_07.png' }, { img: 'assets/ch02/p27_09.png' }, { img: 'assets/ch02/p27_10.png' }, { img: 'assets/ch02/p27_12.png' }], answer: 3, explanation: '<b><i>tert</i>-Butylbenzene (D)</b> has <b>0 α-H</b> on the benzylic carbon — cannot hyperconjugate!' },
    { id: 25, topic: 'Acidic Strength', type: 'Single Choice', lockOptionOrder: true, question: 'Which order represents acidic strength of:<br>(I) benzoic acid &nbsp; (II) 4-nitrobenzoic acid &nbsp; (III) 3,4-dinitrobenzoic acid &nbsp; (IV) 4-methoxybenzoic acid?', options: [{ text: 'I &lt; II &lt; III &lt; IV' }, { text: 'IV &lt; I &lt; II &lt; III' }, { text: 'II &lt; III &lt; I &lt; IV' }, { text: 'IV &lt; II &lt; III &lt; I' }], answer: 1, explanation: '+R (–OMe) weakens acid &lt; unsubstituted &lt; one –NO<sub>2</sub> &lt; two –NO<sub>2</sub> &rarr; <b>IV &lt; I &lt; II &lt; III</b>.' },
    { id: 26, topic: 'Hyperconjugation & Alkenes', type: 'Match List', question: 'Match List-I (Carbocation) with List-II (Number of hyperconjugating structures):', img: 'assets/ch02/p28_02.png', options: [{ text: 'A-I, B-III, C-II, D-IV' }, { text: 'A-IV, B-III, C-II, D-I' }, { text: 'A-II, B-III, C-IV, D-I' }, { text: 'A-II, B-I, C-III, D-IV' }], answer: 0, explanation: '<i>t</i>-Bu<sup>+</sup> = 9 (<b>A-I</b>) · <i>i</i>-Pr<sup>+</sup> = 6 (<b>B-III</b>) · Et<sup>+</sup> = 3 (<b>C-II</b>) · Me<sup>+</sup> = 0 (<b>D-IV</b>).' },
    { id: 27, topic: 'HOC, RE & HOH', type: 'Single Choice', lockOptionOrder: true, question: 'Compare the <b>heat of hydrogenation (HOH)</b> of the following alkenes:', options: [{ text: 'i &gt; ii &gt; iii' }, { text: 'iii &gt; ii &gt; i' }, { text: 'ii &gt; i &gt; iii' }, { text: 'ii &gt; iii &gt; i' }], answer: 1, img: 'assets/ch02/p28_06.png', explanation: 'All have 1 C=C. Stability follows α-H count: <b>(i)</b> 1-methylcyclohexene (7 α-H) &gt; <b>(ii)</b> methylenecyclohexane (4 α-H) &gt; <b>(iii)</b> 3-methylcyclohexene (3 α-H). Since HOH &prop; 1/Stability &rarr; <b>iii &gt; ii &gt; i</b>.' },
    { id: 28, topic: 'Hyperconjugation & Alkenes', type: 'Single Choice', question: 'Which of the following <b>cannot exhibit hyperconjugation</b>?', options: [{ text: 'CH<sub>3</sub>CH<sub>2</sub><sup>&bull;</sup>' }, { img: 'assets/ch02/p28_01.png' }, { text: 'CH<sub>3</sub>CH=CH<sub>2</sub>' }, { text: '(CH<sub>3</sub>)<sub>3</sub>C–CH<sub>2</sub><sup>+</sup>' }], answer: 3, explanation: '<b>Neopentyl carbocation (CH<sub>3</sub>)<sub>3</sub>C–CH<sub>2</sub><sup>+</sup></b> has <b>0 α-H</b> on the quaternary carbon attached to C<sup>+</sup>!' },
    { id: 29, topic: 'Inductive Effect', type: 'Single Choice', question: 'Inductive effect involves:', options: [{ text: 'displacement of σ-electrons.' }, { text: 'delocalization of σ-electrons.' }, { text: 'delocalization of π-electrons.' }, { text: 'displacement of π-electrons.' }], answer: 0, explanation: 'Inductive effect is permanent <b>partial displacement of σ-electrons</b> (not full delocalization).' },
    { id: 30, topic: 'Aromaticity', type: 'Single Choice', question: 'Which of the following is the <b>most stable</b> (among the cyclic ions)?', options: [{ img: 'assets/ch02/p28_03.png' }, { img: 'assets/ch02/p28_04.png' }, { img: 'assets/ch02/p28_05.png' }, { text: 'Cyclohexa-1,3-diene (neutral)' }], answer: 0, explanation: '<b>Cyclopropenyl cation (A)</b> is <b>2π aromatic</b> (per official p. 32 answer key). (B) and (C) are 4π anti-aromatic and highly unstable.' },
    { id: 31, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', question: 'At a resonating (<i>o/p</i>) position, the <b>–NO<sub>2</sub></b> group imparts:', options: [{ text: '+R, +I' }, { text: '–R, –I' }, { text: '+R, –I' }, { text: '–R, +I' }], answer: 1, explanation: '–NO<sub>2</sub> is one of the strongest electron-withdrawing groups via both <b>–R</b> and <b>–I</b> effects.' },
    { id: 32, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', question: 'The bond order of individual carbon–carbon bonds in benzene is:', options: [{ text: 'one.' }, { text: 'one and two alternately.' }, { text: 'between one and two.' }, { text: 'two.' }], answer: 2, explanation: 'Due to equal Kekulé resonance, every C–C bond in benzene is identical with <b>BO = 1.5</b> (between 1 and 2).' },
    { id: 33, topic: 'Inductive Effect', type: 'Single Choice', question: 'Which of the following is the <b>incorrect order of –I effect</b>?', options: [{ text: '–NO<sub>2</sub> &gt; –CN &gt; –COOH' }, { text: '–F &gt; –Cl &gt; –Br &gt; –I' }, { text: '–NH<sub>3</sub><sup>+</sup> &gt; –NH<sub>2</sub>Me<sup>+</sup> &gt; –NHMe<sub>2</sub><sup>+</sup>' }, { text: '–C&equiv;CH &gt; –Ph &gt; –CH=CH<sub>2</sub>' }], answer: 2, explanation: 'In the standard JEE –I series, methyl-substituted ammonium ions show <b>–NR<sub>3</sub><sup>+</sup> &gt; –NH<sub>3</sub><sup>+</sup></b> (not –NH<sub>3</sub><sup>+</sup> &gt; –NH<sub>2</sub>Me<sup>+</sup> &gt; –NHMe<sub>2</sub><sup>+</sup>), so <b>(C)</b> is marked incorrect.' },
    { id: 34, topic: 'HOC, RE & HOH', type: 'Single Choice', question: 'Which of the following has the <b>longest C–O bond length</b>?', options: [{ img: 'assets/ch02/p29_02.png' }, { img: 'assets/ch02/p29_03.png' }, { img: 'assets/ch02/p29_05.png' }, { img: 'assets/ch02/p29_06.png' }], answer: 1, explanation: '<b>(B) Cyclohexa-2,4-dien-1-one</b> has the longest <b>extended conjugation</b> with C=O, giving it the highest single-bond character &rarr; <b>longest C–O bond</b>.' },
    { id: 35, topic: 'Inductive Effect', type: 'Single Choice', question: 'Which of the following alkyl groups has the <b>maximum +I effect</b>?', options: [{ text: '(CH<sub>3</sub>)<sub>2</sub>CH–' }, { text: '(CH<sub>3</sub>)<sub>3</sub>C–' }, { text: 'CH<sub>3</sub>CH<sub>2</sub>–' }, { text: 'CH<sub>3</sub>–' }], answer: 1, explanation: 'More alkyl branching gives stronger +I: <b>–C(CH<sub>3</sub>)<sub>3</sub> &gt; –CH(CH<sub>3</sub>)<sub>2</sub> &gt; –CH<sub>2</sub>CH<sub>3</sub> &gt; –CH<sub>3</sub></b>.' },
    { id: 36, topic: 'Hyperconjugation & Alkenes', type: 'Single Choice', lockOptionOrder: true, question: 'Arrange the given cyclohexene derivatives in <b>decreasing order of stability</b>:', img: 'assets/ch02/p29_07.png', options: [{ text: 'I &gt; IV &gt; III &gt; II' }, { text: 'II &gt; I &gt; III &gt; IV' }, { text: 'IV &gt; III &gt; II &gt; I' }, { text: 'IV &gt; II &gt; I &gt; III' }], answer: 1, explanation: '<b>(II)</b> has extra methyl hyperconjugation without steric clash. Bulky <i>cis</i> substituents in <b>(III)</b> (<i>i</i>-Pr) and especially <b>(IV)</b> (<i>t</i>-Bu) cause massive steric strain &rarr; <b>II &gt; I &gt; III &gt; IV</b>.' },
    { id: 37, topic: 'Inductive Effect', type: 'Single Choice', question: 'The inductive effects of the groups shown below are respectively:', img: 'assets/ch02/p29_01.png', options: [{ text: '–I, +I, +I, –I' }, { text: '–I, –I, –I, +I' }, { text: '–I, +I, –I, –I' }, { text: '+I, –I, –I, –I' }], answer: 0, explanation: '–NH<sub>3</sub><sup>+</sup> (<b>–I</b>), –D (<b>+I</b>, isotopic effect!), –CO<sub>2</sub><sup>&minus;</sup> (<b>+I</b>, negatively charged), –COOH (<b>–I</b>).' },
    { id: 38, topic: 'Intermediates Stability', type: 'Single Choice', lockOptionOrder: true, question: 'What is the correct stability order of the following carbanions?', img: 'assets/ch02/p29_04.png', options: [{ text: 'A &gt; B &gt; C' }, { text: 'C &gt; B &gt; A' }, { text: 'B &gt; A &gt; C' }, { text: 'A &gt; C &gt; B' }], answer: 0, explanation: 'Inductive effect is <b>distance-dependent</b>: closer –F withdraws more strongly and stabilizes the carbanion better &rarr; <b>A (β) &gt; B (γ) &gt; C (δ)</b>.' },
    { id: 39, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', lockOptionOrder: true, question: 'Resonance involves:', options: [{ text: 'Delocalization of π-electrons along a conjugated system.' }, { text: 'Delocalization of lone pairs along a conjugated system.' }, { text: 'Delocalization of negative charge along a conjugated system.' }, { text: 'All are correct.' }], answer: 3, explanation: 'Resonance covers delocalization of π-electrons, lone pairs, and formal charges/radicals across conjugated systems.' },
    { id: 40, topic: 'Intermediates Stability', type: 'Single Choice', question: 'Which <b>free radical</b> is the most stable?', options: [{ text: 'CH<sub>3</sub>–CH<sub>2</sub><sup>&bull;</sup>' }, { text: 'CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub><sup>&bull;</sup>' }, { text: 'CH<sub>3</sub>–CH<sup>&bull;</sup>–CH<sub>3</sub>' }, { img: 'assets/ch02/p29_08.png' }], answer: 3, explanation: '<b><i>tert</i>-Butyl radical (D)</b> has <b>9 α-H</b> (vs 6, 2, 3), making it the most stable.' },
    { id: 41, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', question: 'The two structures shown below are:<div class="img-gallery pair" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch02/p29_09.png" alt="Structure 1" /></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch02/p29_10.png" alt="Structure 2" /></figure></div>', options: [{ text: 'resonating structures' }, { text: 'tautomers' }, { text: 'geometrical isomers' }, { text: 'optical isomers' }], answer: 0, explanation: 'No atom changed position — only π-electrons and lone pairs shifted &rarr; <b>resonating structures</b> (enolate ion).' },
    { id: 42, topic: 'Intermediates Stability', type: 'Single Choice', lockOptionOrder: true, question: 'The correct order of stability of the given carbocations is:', img: 'assets/ch02/p30_02.png', options: [{ text: 'A &gt; C &gt; B &gt; D' }, { text: 'D &gt; B &gt; C &gt; A' }, { text: 'C &gt; A &gt; D &gt; B' }, { text: 'D &gt; B &gt; A &gt; C' }], answer: 0, explanation: '<b>A</b> benzyl<sup>+</sup> (resonance) &gt; <b>C</b> ethyl<sup>+</sup> (3 α-H) &gt; <b>B</b> vinyl<sup>+</sup> (<i>sp</i><sup>2</sup>/<i>sp</i> EN) &gt; <b>D</b> ethynyl<sup>+</sup> (<i>sp</i>, most unstable).' },
    { id: 43, topic: 'Intermediates Stability', type: 'Single Choice', question: 'Which of the following is the <b>most stable free radical</b>?', options: [{ text: 'CH<sub>3</sub>CH<sub>2</sub><sup>&bull;</sup>' }, { text: 'CH<sub>3</sub>CH<sup>&bull;</sup>CH<sub>3</sub>' }, { text: 'CH<sub>3</sub>CH<sup>&bull;</sup>C<sub>6</sub>H<sub>5</sub>' }, { text: 'C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>CH<sub>2</sub><sup>&bull;</sup>' }], answer: 2, explanation: '<b>CH<sub>3</sub>CH<sup>&bull;</sup>C<sub>6</sub>H<sub>5</sub> (C)</b> is both <b>benzylic (resonance) AND 2&deg; (3 α-H)</b>!' },
    { id: 44, topic: 'Intermediates Stability', type: 'Single Choice', question: 'Most stable free radical among the following is:', options: [{ img: 'assets/ch02/p30_04.png' }, { img: 'assets/ch02/p30_05.png' }, { img: 'assets/ch02/p30_06.png' }, { img: 'assets/ch02/p30_07.png' }], answer: 2, explanation: '<b>(C)</b> is simultaneously <b>allylic AND benzylic</b> — extensive delocalization across the double bond and phenyl ring!' },
    { id: 45, topic: 'Intermediates Stability', type: 'Single Choice', lockOptionOrder: true, question: 'Find the correct stability order of the given carbanions:', img: 'assets/ch02/p30_01.png', options: [{ text: 'Q &gt; R &gt; S &gt; P' }, { text: 'R &gt; Q &gt; P &gt; S' }, { text: 'S &gt; P &gt; R &gt; Q' }, { text: 'P &gt; Q &gt; R &gt; S' }], answer: 0, explanation: '<b>–CHO (Q, –R) &gt; –Cl (R, –I &gt; +R) &gt; –CH<sub>3</sub> (S, +H/+I) &gt; –OCH<sub>3</sub> (P, +R)</b>.' },
    { id: 46, topic: 'Resonance & Mesomeric Effect', type: 'Single Choice', lockOptionOrder: true, question: 'Identify the correct order of <b>electron density / reactivity toward E<sup>+</sup></b> on the benzene ring:', img: 'assets/ch02/p30_03.png', options: [{ text: 'A &gt; B &gt; C &gt; D' }, { text: 'D &gt; C &gt; A &gt; B' }, { text: 'B &gt; A &gt; C &gt; D' }, { text: 'B &gt; C &gt; A &gt; D' }], answer: 2, explanation: 'Toluene (<b>B</b>, +H/+I) &gt; Benzene (<b>A</b>) &gt; Chlorobenzene (<b>C</b>, &minus;I &gt; +R) &gt; Nitrobenzene (<b>D</b>, &minus;R, &minus;I).' },
    { id: 47, topic: 'Cleavage & Intermediates', type: 'Single Choice', question: 'The <b>shape of a carbocation</b> (e.g., CH<sub>3</sub><sup>+</sup>) is:', options: [{ text: 'tetrahedral' }, { text: 'trigonal planar' }, { text: 'trigonal pyramidal' }, { text: 'diagonal' }], answer: 1, explanation: '<i>sp</i><sup>2</sup> hybridized carbon with 3 bond pairs and 0 lone pairs &rarr; <b>trigonal planar (120&deg;)</b>.' },
    { id: 48, topic: 'Acidic Strength', type: 'Single Choice', question: 'Among the following compounds, the <b>strongest acid</b> is:', options: [{ text: 'HC&equiv;CH' }, { text: 'C<sub>6</sub>H<sub>6</sub>' }, { text: 'C<sub>2</sub>H<sub>6</sub>' }, { text: 'CH<sub>3</sub>OH' }], answer: 3, explanation: 'pK<sub>a</sub>: <b>CH<sub>3</sub>OH (~15.5)</b> &lt; HC&equiv;CH (25) &lt; C<sub>6</sub>H<sub>6</sub> (43) &lt; C<sub>2</sub>H<sub>6</sub> (50). Negative charge on O is far more stable than on C!' },
    { id: 49, topic: 'Intermediates Stability', type: 'Single Choice', question: 'The <b>most stable carbanion</b> among the following is:', options: [{ img: 'assets/ch02/p31_01.png' }, { img: 'assets/ch02/p31_02.png' }, { img: 'assets/ch02/p31_03.png' }, { img: 'assets/ch02/p31_04.png' }], answer: 3, explanation: '<b><i>p</i>-Nitrobenzyl carbanion (D)</b> benefits from both benzylic resonance AND strong <b>–R/–I withdrawal by –NO<sub>2</sub></b>!' },
    { id: 50, topic: 'Acidic Strength', type: 'Single Choice', lockOptionOrder: true, question: 'Arrange the following in order of <b>K<sub>a</sub> value (acidic strength)</b>:<br><b>A.</b> C<sub>6</sub>H<sub>5</sub>OH &nbsp; <b>B.</b> CH<sub>3</sub>OH &nbsp; <b>C.</b> CH<sub>3</sub>COOH &nbsp; <b>D.</b> CH<sub>3</sub>SO<sub>3</sub>H', options: [{ text: 'A &gt; C &gt; D &gt; B' }, { text: 'D &gt; C &gt; A &gt; B' }, { text: 'A &gt; C &gt; B &gt; D' }, { text: 'B &gt; A &gt; C &gt; D' }], answer: 1, explanation: 'Sulfonic acid <b>D</b> (3 equiv. RS) &gt; carboxylic acid <b>C</b> (2 equiv. RS) &gt; phenol <b>A</b> (5 non-equiv. RS) &gt; alcohol <b>B</b> (no resonance).' }
  ]
};
