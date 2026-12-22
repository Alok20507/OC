window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA['01-iupac'] = {
  id: '01-iupac',
  number: '01',
  title: 'IUPAC Nomenclature',
  subtitle: 'Class 11 · Organic Chemistry',
  markingScheme: { correct: 4, incorrect: -1, skipped: 0 },
  sections: [
    {
      id: 'sec-intro',
      pdfPage: 'PDF p. 1',
      title: 'General Introduction & Vital Force Theory',
      shortTitle: 'Introduction & Vital Force',
      blocks: [
        {
          type: 'bullets',
          items: [
            'Organic compounds sustain life and include <b>DNA</b>, <b>proteins</b>, carbohydrates, and lipids.',
            '<b>Vital Force Theory (Berzelius):</b> Claimed organic compounds required a mysterious vital force inside living organisms.',
            '<b>Wöhler (1828):</b> Disproved Vital Force Theory by heating inorganic <b>ammonium cyanate</b> to synthesize organic <b>urea</b>.',
            '<b>Kolbe (1845)</b> synthesized <b>acetic acid</b> and <b>Berthelot (1856)</b> synthesized <b>methane</b>, proving lab synthesis from inorganic sources.'
          ]
        },
        { type: 'formula', label: 'Wöhler’s Historic Synthesis (1828)', svg: 'wohler_rxn' },
        { type: 'cq', id: 1 }
      ]
    },
    {
      id: 'sec-bondline',
      pdfPage: 'PDF p. 1',
      title: 'Bond-Line Structural Representation',
      shortTitle: 'Bond-Line Representation',
      blocks: [
        {
          type: 'bullets',
          title: 'Core Rules',
          items: [
            'Only <b>C–C bonds</b> are drawn as zig-zag lines; carbon and carbon-bound hydrogen atoms are omitted.',
            '<b>Heteroatoms</b> (O, N, S, Cl, Br…) and H atoms directly bonded to them (–OH, –NH<sub>2</sub>, –SH) are written explicitly.',
            'Every <b>vertex</b> and <b>terminal end</b> represents a carbon atom (fill remaining valencies with H up to 4).',
            'Double bonds use <b>two parallel lines</b> (=) and triple bonds use <b>three parallel lines</b> (&equiv;).'
          ]
        },
        {
          type: 'drills',
          title: 'PDF Examples 1–5 — Condensed Formula to Bond-Line & Name',
          items: [
            { prompt: '1. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>', answer: '<b>Pentane</b> — 5-carbon zig-zag chain (4 segments).', answerSvg: 'bl_pentane' },
            { prompt: '2. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–OH', answer: '<b>Propan-1-ol</b> — 3 carbons terminating at –OH.', answerSvg: 'bl_propanol' },
            { prompt: '3. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CHO', answer: '<b>Pentanal</b> — 5-carbon chain with terminal =O and –H on C1.', answerSvg: 'bl_pentanal' },
            { prompt: '4. CH<sub>3</sub>–CH<sub>2</sub>–NH–CH<sub>2</sub>–CH<sub>3</sub>', answer: '<b>N-Ethylethanamine</b> (Diethylamine) — two ethyl chains linked via –NH–.', answerSvg: 'bl_diethylamine' },
            { prompt: '5. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–COOH', answer: '<b>Pentanoic acid</b> — 5-carbon chain ending in –COOH.', answerSvg: 'bl_pentanoic' }
          ]
        },
        { type: 'cq', id: 2 }
      ]
    },
    {
      id: 'sec-hybridization',
      pdfPage: 'PDF pp. 2–3',
      title: 'Tetravalence & Hybridization of Carbon',
      shortTitle: 'Hybridization of Carbon',
      blocks: [
        {
          type: 'bullets',
          title: 'Tetravalence of Carbon (PDF p. 2)',
          items: [
            '<b>Electronic config of C (Z = 6):</b> Ground state 1<i>s</i><sup>2</sup> 2<i>s</i><sup>2</sup> 2<i>p</i><sup>2</sup>; excited state 1<i>s</i><sup>2</sup> 2<i>s</i><sup>1</sup> 2<i>p</i><sub>x</sub><sup>1</sup> 2<i>p</i><sub>y</sub><sup>1</sup> 2<i>p</i><sub>z</sub><sup>1</sup> (4 unpaired e<sup>&minus;</sup> &rarr; tetravalence).',
            '<b>Steric number = σ bonds + lone pairs:</b> 4 &rarr; <i>sp</i><sup>3</sup>, 3 &rarr; <i>sp</i><sup>2</sup>, 2 &rarr; <i>sp</i>.',
            '<b>% <i>s</i>-character:</b> <i>sp</i> (50%) &gt; <i>sp</i><sup>2</sup> (33.3%) &gt; <i>sp</i><sup>3</sup> (25%). Higher <i>s</i>-character pulls bonding electrons closer to the nucleus.'
          ]
        },
        { type: 'formula', label: 'Shapes of CH₄, C₂H₄ & C₂H₂ (PDF Blank Filled)', svg: 'shapes_hybrid' },
        {
          type: 'table',
          title: 'Bond Length, Strength & Electronegativity',
          headers: ['Hybridization', '% s-character', 'Bond Angle', 'C–C Length', 'Strength / EN'],
          rows: [
            ['<b>sp</b> (e.g., C&equiv;C)', '50%', '180&deg; (linear)', '1.20 &Aring; (shortest)', 'Strongest · EN &approx; 3.29'],
            ['<b>sp<sup>2</sup></b> (e.g., C=C)', '33.3%', '120&deg; (trigonal planar)', '1.34 &Aring;', 'Medium · EN &approx; 2.75'],
            ['<b>sp<sup>3</sup></b> (e.g., C–C)', '25%', '109.5&deg; (tetrahedral)', '1.54 &Aring; (longest)', 'Weakest · EN &approx; 2.48']
          ]
        },
        { type: 'cq', id: 3 },
        {
          type: 'drills',
          title: 'Hybridization Examples A & B (PDF p. 2)',
          items: [
            { prompt: 'A. CH<sub>3</sub>–CH=CH–CH<sub>3</sub>', answer: '<b>sp<sup>3</sup>, sp<sup>2</sup>, sp<sup>2</sup>, sp<sup>3</sup></b> (left to right).', answerSvg: 'hyb_ex_a' },
            { prompt: 'B. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>', answer: '<b>sp<sup>3</sup>, sp<sup>3</sup>, sp<sup>3</sup></b> (all single bonds).', answerSvg: 'hyb_ex_b' }
          ]
        },
        { type: 'cq', id: 4 },
        { type: 'cq', id: 5 },
        {
          type: 'op',
          title: 'E.N. of Hybrid Orbitals & OP Point (PDF p. 3)',
          html: '<b>sp &gt; sp<sup>2</sup> &gt; sp<sup>3</sup></b><br><b>F (3.98) &gt; O (3.44) &gt; C<sub>sp</sub> (&approx;3.29) &gt; N (3.04) &gt; C<sub>sp<sup>2</sup></sub> (&approx;2.75) &gt; C<sub>sp<sup>3</sup></sub> (&approx;2.48)</b><br><small>An <i>sp</i> carbon is more electronegative than nitrogen.</small>'
        }
      ]
    },
    {
      id: 'sec-3d',
      pdfPage: 'PDF p. 3',
      title: '3D Wedge–Dash Representation',
      shortTitle: '3D Wedge–Dash',
      blocks: [
        {
          type: 'bullets',
          items: [
            '<b>Solid wedge (&#9650;):</b> Bond coming <i>out of the plane</i>, toward the observer.',
            '<b>Dashed wedge (&#8286;):</b> Bond going <i>behind the plane</i>, away from the observer.',
            '<b>Solid line (—):</b> Bond lying <i>in the plane</i> of the paper.',
            'Used for <b>3D tetrahedral (<i>sp</i><sup>3</sup>)</b> molecules like CH<sub>4</sub> and C<sub>2</sub>H<sub>6</sub>. Not required for linear molecules like CO<sub>2</sub>.'
          ]
        },
        {
          type: 'images',
          items: [{ src: 'assets/ch01/p03_02_Im2.png', caption: '3D Wedge–Dash Representation of Methane (CH₄)' }]
        },
        { type: 'cq', id: 6 }
      ]
    },
    {
      id: 'sec-degrees',
      pdfPage: 'PDF pp. 3–6',
      title: 'Degree of Carbon, Hydrogen, Alcohols, Halogens & Amines',
      shortTitle: 'Degrees (C, H, OH, X, N)',
      blocks: [
        {
          type: 'op',
          title: 'Degree of Carbon (PDF p. 3)',
          html: '<b>Number of carbon atoms directly attached to that carbon</b> (1&deg;, 2&deg;, 3&deg;, 4&deg;).'
        },
        {
          type: 'drills',
          title: 'Degree of Carbon — A & B',
          items: [
            { prompt: 'A. CH<sub>3</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–C(CH<sub>3</sub>)<sub>3</sub>', answer: 'Five 1&deg;, one 2&deg;, one 3&deg;, one 4&deg; carbon.', answerSvg: 'deg_c_ex_a' },
            { prompt: 'B. Methylcyclohexane', img: 'assets/ch01/v_p03_degC_B.png', answer: 'One 1&deg; (–CH<sub>3</sub>), five 2&deg; (ring –CH<sub>2</sub>–), one 3&deg; (branch C).', answerSvg: 'deg_c_ex_b' }
          ]
        },
        { type: 'formula', label: 'OP Point: Super Primary (0°) Carbon (PDF p. 3)', svg: 'super_primary' },
        { type: 'cq', id: 7 },
        {
          type: 'op',
          title: 'Degree of Hydrogen (PDF p. 4)',
          html: 'Same as the degree of the carbon atom to which the H is bonded. <b>Only 1&deg;, 2&deg;, and 3&deg; H exist</b> (no 4&deg; H, because a 4&deg; C already has 4 C–C bonds).'
        },
        { type: 'cq', id: 8 },
        {
          type: 'op',
          title: 'Degree of Alcohols (PDF p. 4)',
          html: 'Degree of the carbon atom bearing the <b>–OH</b> group. <b>OP Point — Phenol (Ph–OH):</b> phenolic –OH sits directly on a benzene ring carbon and is classified as aromatic/phenolic (distinct from aliphatic alcohols).'
        },
        {
          type: 'images',
          title: 'Alcohol Examples A, B & Phenol',
          items: [
            { src: 'assets/ch01/v_p04_alc_A.png', caption: 'A. Pentan-3-ol · 2° Alcohol' },
            { src: 'assets/ch01/v_p04_alc_B.png', caption: 'B. 3-Methylpentan-3-ol · 3° Alcohol' },
            { src: 'assets/ch01/v_p04_phenol.png', caption: 'OP. Phenol · Aromatic OH' }
          ]
        },
        { type: 'cq', id: 9 },
        {
          type: 'op',
          title: 'Degree of Halogens (PDF p. 5)',
          html: 'Degree of the carbon atom bearing the <b>–X</b> (F, Cl, Br, I) group.'
        },
        {
          type: 'images',
          title: 'Halogen Examples A & B',
          items: [
            { src: 'assets/ch01/v_p05_hal_A.png', caption: 'A. 3-Chloropentane · 2° Halide' },
            { src: 'assets/ch01/v_p05_hal_B.png', caption: 'B. 1-Bromohexane · 1° Halide' }
          ]
        },
        { type: 'cq', id: 10 },
        {
          type: 'op',
          title: 'Degree of Amines (PDF p. 5)',
          html: 'Number of carbon atoms directly attached to the <b>Nitrogen (N)</b> atom (NOT the degree of the attached carbon). <b>OP Point — Aniline (Ph–NH<sub>2</sub>):</b> N attaches to 1 C &rarr; <b>1&deg; Amine</b>.'
        },
        {
          type: 'drills',
          title: 'Amine Example A (PDF p. 5)',
          items: [
            { prompt: 'A. CH<sub>3</sub>–N(C<sub>2</sub>H<sub>5</sub>)–CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>', answer: '<b>3&deg; (Tertiary) Amine</b> — N-ethyl-N-methylpropan-1-amine.', answerSvg: 'deg_amine_a' }
          ]
        },
        {
          type: 'images',
          title: 'Amine Examples B, C, D & Aniline',
          items: [
            { src: 'assets/ch01/v_p05_am_B.png', caption: 'B. N-Methylpropan-1-amine · 2°' },
            { src: 'assets/ch01/v_p05_am_C.png', caption: 'C. Butan-1-amine · 1° Amine' },
            { src: 'assets/ch01/v_p05_am_D.png', caption: 'D. Cyclohexanamine · 1° Amine' },
            { src: 'assets/ch01/v_p05_aniline.png', caption: 'OP. Aniline · 1° Amine' }
          ]
        },
        { type: 'cq', id: 11 }
      ]
    },
    {
      id: 'sec-du',
      pdfPage: 'PDF pp. 6–7',
      title: 'Degree of Unsaturation (DU / DBE) & σ / π Bonds',
      shortTitle: 'DU / DBE & σ, π Bonds',
      blocks: [
        {
          type: 'bullets',
          title: 'Degree of Unsaturation (PDF p. 6)',
          items: [
            '<b>DU = IHD = UI = DBE</b> (all denote the same quantity).',
            '<b>Case 01 (Chemical):</b> Moles of H<sub>2</sub> required to fully saturate the molecule into an open-chain alkane.',
            '<b>Case 02 (Structural):</b> <code>DU = Rings + π bonds</code> (double bond = 1 π, triple bond = 2 π, ring = 1).',
            '<b>Formula:</b> <code>DBE = (C + 1) &minus; (H + X &minus; N) / 2</code> (O &amp; S do not affect DBE).'
          ]
        },
        { type: 'formula', label: 'Case 01 — Hydrogenation Definition', svg: 'du_case1' },
        { type: 'cq', id: 12 },
        {
          type: 'op',
          title: 'Calculation of σ and π Bonds — Shortcut (PDF p. 6)',
          html: 'Acyclic: <code>σ = Total atoms &minus; 1</code> &nbsp;·&nbsp; Cyclic: <code>σ = (Total atoms &minus; 1) + Rings</code>'
        },
        {
          type: 'drills',
          title: 'σ and π Bond Drills — A, B & Q(1)–(4) (PDF pp. 6–7)',
          items: [
            { prompt: 'A. CH<sub>3</sub>–CH=CH<sub>2</sub> (Propene)', answer: '<b>8 σ, 1 π</b>', answerSvg: 'sp_propene' },
            { prompt: 'B. CH<sub>2</sub>=C=CH–CH<sub>3</sub> (Buta-1,2-diene)', answer: '<b>9 σ, 2 π</b>', answerSvg: 'sp_buta12diene' },
            { prompt: '(1) HC&equiv;C–CH=CH–CH<sub>3</sub> (Pent-3-en-1-yne)', answer: '<b>10 σ, 3 π</b>', answerSvg: 'sp_pentenyne' },
            { prompt: '(2) CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub> (Butane)', answer: '<b>13 σ, 0 π</b> — (14 atoms &minus; 1 = 13 σ).' },
            { prompt: '(3) CH<sub>3</sub>–C&equiv;C–CH<sub>3</sub> (But-2-yne)', answer: '<b>9 σ, 2 π</b>', answerSvg: 'sp_but2yne' },
            { prompt: '(4) Benzene (C<sub>6</sub>H<sub>6</sub>)', img: 'assets/ch01/p07_01_Im1.png', answer: '<b>12 σ, 3 π</b> — (6 C–C + 6 C–H = 12 σ; 3 double bonds = 3 π).' }
          ]
        },
        { type: 'cq', id: 13 }
      ]
    },
    {
      id: 'sec-fg-homologous',
      pdfPage: 'PDF pp. 7–8',
      title: 'Functional Groups, Classification & Homologous Series',
      shortTitle: 'Functional Groups & Series',
      blocks: [
        {
          type: 'bullets',
          title: 'Identification of Functional Groups (PDF p. 7)',
          items: [
            '<b>Functional Group:</b> An atom or group of atoms responsible for the characteristic chemical properties of the compound.',
            'Examples include alkene (&gt;C=C&lt;), alkyne (–C&equiv;C–), hydroxyl (–OH), aldehyde (–CHO), carboxylic acid (–COOH), and sulphonic acid (–SO<sub>3</sub>H).'
          ]
        },
        { type: 'formula', label: 'Common Functional Groups (PDF Blank Filled)', svg: 'fg_strip' },
        { type: 'cq', id: 14 },
        {
          type: 'images',
          title: 'Classification of Organic Compounds (PDF p. 7)',
          items: [{ src: 'assets/ch01/p07_02_Im2.png', caption: 'Classification Flowchart' }]
        },
        { type: 'cq', id: 15 },
        {
          type: 'bullets',
          title: 'Homologous Series (PDF p. 8)',
          items: [
            'Compounds sharing the <b>same functional group</b> and general formula, where consecutive members differ by <b>–CH<sub>2</sub>– (14 u)</b>.',
            'Same chemical properties; different molecular formula, mass, and smoothly varying physical properties.'
          ]
        },
        {
          type: 'table',
          title: 'Homologous Series Examples (PDF p. 8 Blank Filled)',
          headers: ['Series', 'General Formula', 'First 3 Members'],
          rows: [
            ['Alkanes', 'C<sub>n</sub>H<sub>2n+2</sub>', 'CH<sub>4</sub>, C<sub>2</sub>H<sub>6</sub>, C<sub>3</sub>H<sub>8</sub>'],
            ['Alcohols', 'C<sub>n</sub>H<sub>2n+2</sub>O', 'CH<sub>3</sub>OH, C<sub>2</sub>H<sub>5</sub>OH, C<sub>3</sub>H<sub>7</sub>OH'],
            ['Aldehydes', 'C<sub>n</sub>H<sub>2n</sub>O', 'HCHO, CH<sub>3</sub>CHO, C<sub>2</sub>H<sub>5</sub>CHO'],
            ['Carboxylic acids', 'C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub>', 'HCOOH, CH<sub>3</sub>COOH, C<sub>2</sub>H<sub>5</sub>COOH']
          ]
        },
        { type: 'cq', id: 16 }
      ]
    },
    {
      id: 'sec-iupac-rules',
      pdfPage: 'PDF pp. 8–10',
      title: 'IUPAC Naming Rules & Functional Group Priority',
      shortTitle: 'IUPAC Rules & Priority',
      blocks: [
        {
          type: 'formula',
          label: 'Master Name Formula (PDF p. 8)',
          html: '<b>Prefix-2</b> (Substituents) + <b>Prefix-1</b> (Cyclo) + <b>Word Root</b> (C count) + <b>Suffix-1</b> (ane / ene / yne) + <b>Suffix-2</b> (PFG)'
        },
        {
          type: 'drills',
          title: '5 Core IUPAC Rules — Filled Diagrams (PDF pp. 8–9)',
          items: [
            { prompt: '<b>Rule 1:</b> Longest continuous carbon chain', img: 'assets/ch01/p08_01_Im1.png', answer: '<b>6-Ethyl-2-methylnonane</b> (9-C chain; Me at 2, Et at 6).', answerSvg: 'rule1_numbered' },
            { prompt: '<b>Rule 2:</b> Lowest possible locant set', img: 'assets/ch01/p08_02_Im2.png', answer: '<b>6-Ethyl-2-methylnonane</b> — (2, 6) from left beats (4, 8) from right.', answerSvg: 'rule2_numbered' },
            { prompt: '<b>Rule 3:</b> Alphabetical listing (ignore di/tri/sec/tert; keep iso/neo)', img: 'assets/ch01/p08_03_Im3.png', answer: '<b>6-Ethyl-2-methylnonane</b> — list ethyl before methyl alphabetically.', answerSvg: 'rule3_numbered' },
            { prompt: '<b>Rule 4:</b> Identical substituents grouped with di, tri, tetra…', answer: '<b>2,4-Dimethylpentane</b> &amp; <b>2,2,4-Trimethylpentane</b>.', answerSvg: 'rule4_numbered' },
            { prompt: '<b>Rule 5:</b> Alphabetical tie-break for equivalent ends', img: 'assets/ch01/p09_01_Im1.png', answer: '<b>3-Ethyl-6-methyloctane</b> — (3,6) either way, so ethyl gets 3.', answerSvg: 'rule5_numbered' }
          ]
        },
        {
          type: 'op',
          title: 'Chain Selection Priority Ladder (PDF p. 9)',
          html: '<b>PFG &gt; Multiple bonds &gt; Max C atoms &gt; Max substituents &gt; Lowest locant &gt; Alphabetical order</b>'
        },
        {
          type: 'table',
          title: 'Principal Functional Groups — Decreasing Priority (PDF p. 9)',
          headers: ['Rank', 'Functional Group', 'Suffix-2', 'Prefix', 'Special Suffix-2'],
          rows: [
            ['1', 'Carboxylic acid (–COOH)', '-oic acid', 'carboxy', 'carboxylic acid'],
            ['2', 'Sulphonic acid (–SO<sub>3</sub>H)', 'sulphonic acid', 'sulpho', 'sulphonic acid'],
            ['3', 'Acid anhydride', '-oic anhydride', '—', '—'],
            ['4', 'Ester (–COOR)', '-oate', 'alkoxycarbonyl', 'carboxylate'],
            ['5', 'Acid chloride (–COCl)', '-oyl chloride', 'chlorocarbonyl', 'carbonyl chloride'],
            ['6', 'Acid amide (–CONH<sub>2</sub>)', '-amide', 'carbamoyl', 'carboxamide'],
            ['7', 'Cyanide / Nitrile (–CN)', '-nitrile', 'cyano', 'carbonitrile'],
            ['8', 'Isocyanide (–NC)', '-isonitrile', 'isocyano', '—'],
            ['9', 'Aldehyde (–CHO)', '-al', 'formyl / aldo', 'carbaldehyde'],
            ['10', 'Ketone (&gt;C=O)', '-one', 'oxo / keto', 'one'],
            ['11', 'Alcohol (–OH)', '-ol', 'hydroxy', 'ol'],
            ['12', 'Thiol (–SH)', '-thiol', 'mercapto', 'thiol'],
            ['13', 'Amine (–NH<sub>2</sub>)', '-amine', 'amino', 'amine']
          ]
        },
        { type: 'cq', id: 17 },
        { type: 'cq', id: 18 },
        { type: 'cq', id: 19 },
        { type: 'cq', id: 20 }
      ]
    },
    {
      id: 'sec-cyclo',
      pdfPage: 'PDF pp. 10–11',
      title: 'IUPAC Naming of Cyclo Compounds',
      shortTitle: 'Cyclo Compounds',
      blocks: [
        {
          type: 'bullets',
          items: [
            '<b>Parent selection:</b> <code>PFG &gt; Multiple bonds &gt; Number of C atoms &gt; Ring</code>.',
            'If a carbon-containing PFG (–COOH, –CHO, –CN, –COCl, –CONH<sub>2</sub>, –COOR) sits <b>directly on the ring</b>, use its <b>Special Suffix-2</b>.',
            'When ring and open chain tie on carbons (no differing FG or multiple bond): <b>Ring &gt; Chain</b>.'
          ]
        },
        {
          type: 'drills',
          title: 'Cyclo Naming Drills (PDF pp. 10–11 — 100% Verified)',
          items: [
            { prompt: 'P10 · 1A', img: 'assets/ch01/v_p10_cyclo1_A.png', answer: '<b>Chlorocyclopropane</b>' },
            { prompt: 'P10 · 1B', img: 'assets/ch01/p10_02_Im2.png', answer: '<b>Cyclobutane</b>' },
            { prompt: 'P10 · 2A', img: 'assets/ch01/p10_04_Im3.png', answer: '<b>Cyclopentane</b>' },
            { prompt: 'P10 · 2B', img: 'assets/ch01/p10_03_Im4.png', answer: '<b>Cyclohexane</b>' },
            { prompt: 'P11 · 1A', img: 'assets/ch01/p11_01_Im1.png', answer: '<b>1,2-Dimethylcyclopentane</b>' },
            { prompt: 'P11 · 1B', img: 'assets/ch01/p11_02_Im2.png', answer: '<b>1-Ethyl-3-methylcyclohexane</b> (e before m tie-break)' },
            { prompt: 'P11 · 2A', img: 'assets/ch01/p11_03_Im3.png', answer: '<b>2-Ethyl-1,4-dimethylcyclohexane</b> (1,2,4 &lt; 1,3,4)' },
            { prompt: 'P11 · 2B', img: 'assets/ch01/p11_04_Im4.png', answer: '<b>3-Ethyl-1,1-dimethylcyclohexane</b> (1,1,3 &lt; 1,3,3)' },
            { prompt: 'P11 · 3A', img: 'assets/ch01/p11_05_Im5.png', answer: '<b>Propylcyclopropane</b> — 3-C ring vs 3-C chain, tie goes to <b>Ring &gt; Chain</b>.' },
            { prompt: 'P11 · 3B', img: 'assets/ch01/p11_06_Im6.png', answer: '<b>1-Cyclopropylprop-1-ene</b> — open 3-C chain carries C=C (multiple bond &gt; ring), numbered from cyclopropyl end.' },
            { prompt: 'P11 · 3C', img: 'assets/ch01/p11_07_Im7.png', answer: '<b>2-Propylcyclopropanecarboxylic acid</b> — –COOH on ring (C1) + 3-C propyl at C2 (special suffix-2).' },
            { prompt: 'P11 · 4A', img: 'assets/ch01/p11_08_Im8.png', answer: '<b>2-Cyclopropylethanoic acid</b> — open 2-C chain carries –COOH.' },
            { prompt: 'P11 · 4B', img: 'assets/ch01/p11_09_Im9.png', answer: '<b>4-Ethyl-1,1-dimethylcyclohexane</b> (1,1,4 &lt; 1,4,4)' },
            { prompt: 'P11 · 4C', img: 'assets/ch01/p11_10_Im10.png', answer: '<b>1-Ethyl-4-methoxycyclohexane</b> (e before m)' }
          ]
        },
        { type: 'cq', id: 21 }
      ]
    },
    {
      id: 'sec-benzene',
      pdfPage: 'PDF pp. 12–13',
      title: 'IUPAC Naming of Benzene Derivatives',
      shortTitle: 'Benzene Derivatives',
      blocks: [
        {
          type: 'bullets',
          title: '6 Rules (PDF p. 12 Blanks Filled)',
          items: [
            '<b>Rule 1:</b> Monosubstituted benzene with standard FG retains its common name (Toluene, Phenol, Aniline, Benzaldehyde, Benzoic acid).',
            '<b>Rule 2:</b> For multiple substituents, assign PFG as 1 and follow lowest locant set, then alphabetical order.',
            '<b>Rule 3:</b> Combined hydrocarbon (except Toluene &amp; Ethylbenzene): prefer the open chain when longer/branched (e.g., 1-phenylpropane).',
            '<b>Rule 4:</b> If only one part contains a FG (or multiple bond), that part is the parent.',
            '<b>Rule 5:</b> If both parts have FGs, the part with the <b>PFG</b> wins.',
            '<b>Rule 6:</b> On a complete tie, prefer the open chain.'
          ]
        },
        { type: 'formula', label: 'Benzene Rule Examples', svg: 'bz_rule_examples' },
        {
          type: 'drills',
          title: 'Benzene Derivative Drills (PDF p. 12)',
          items: [
            { prompt: 'Set 1 (left to right)', img: 'assets/ch01/p12_01_Im1.png', answer: '<b>Toluene</b> (Methylbenzene) · <b>Ethylbenzene</b> · <b>Chlorobenzene</b> · <b>Nitrobenzene</b>' },
            { prompt: 'Set 2 (left to right)', img: 'assets/ch01/p12_02_Im2.png', answer: '<b>Aniline</b> (Benzenamine) · <b>Phenol</b> · <b>Benzaldehyde</b> · <b>Benzoic acid</b>' }
          ]
        },
        { type: 'cq', id: 22 }
      ]
    },
    {
      id: 'sec-complex-common',
      pdfPage: 'PDF pp. 13–15',
      title: 'Complex Substituents & Essential Common Names',
      shortTitle: 'Substituents & Common Names',
      blocks: [
        {
          type: 'images',
          title: 'Complex Substituents (PDF p. 13)',
          items: [{
            src: 'assets/ch01/v_p13_complex_sub.png',
            caption: 'Left: 1-methylethyl (isopropyl) · 1,1-dimethylethyl (tert-butyl) · 1-methylpropyl (sec-butyl)  |  Right: 2-ethylbutyl · 2,2-dimethylpropyl (neopentyl)'
          }]
        },
        { type: 'cq', id: 23 },
        {
          type: 'svgGrid',
          title: 'All 15 Common Names with Structures (PDF pp. 13–14 Filled)',
          items: [
            { name: 'Iso', formula: '(CH₃)₂CH–', rule: 'One methyl branch on 2nd-last C.', svg: 'cn_iso' },
            { name: 'Neo', formula: '(CH₃)₃C–CH₂–', rule: 'Two methyl branches on 2nd-last C (min 5 C).', svg: 'cn_neo' },
            { name: 'Vinyl', formula: 'CH₂=CH–', rule: 'Free valency on sp² alkene C (ethenyl).', svg: 'cn_vinyl' },
            { name: 'Allyl', formula: 'CH₂=CH–CH₂–', rule: 'Free valency on sp³ C next to C=C.', svg: 'cn_allyl' },
            { name: 'Propargyl', formula: 'HC≡C–CH₂–', rule: 'Free valency on sp³ C next to C≡C.', svg: 'cn_propargyl' },
            { name: 'n- (normal)', formula: 'CH₃(CH₂)ₙ–', rule: 'Straight unbranched chain, terminal attach.', svg: 'cn_n' },
            { name: 'sec-', formula: 'CH₃CH₂CH(CH₃)–', rule: 'Free valency on a 2° carbon.', svg: 'cn_sec' },
            { name: 'tert-', formula: '(CH₃)₃C–', rule: 'Free valency on a 3° carbon.', svg: 'cn_tert' },
            { name: 'Gem (geminal)', formula: 'R–CHX₂', rule: 'Two identical groups on the SAME carbon.', svg: 'cn_gem' },
            { name: 'Vic (vicinal)', formula: 'X–CH₂CH₂–X', rule: 'Two identical groups on ADJACENT carbons.', svg: 'cn_vic' },
            { name: 'Alkylidene', formula: 'R–CH=', rule: 'Divalent — both bonds on same carbon.', svg: 'cn_alkylidene' },
            { name: 'Alkylene', formula: '–CH₂–CH₂–', rule: 'Divalent — bonds on adjacent carbons.', svg: 'cn_alkylene' },
            { name: 'Benzyl', formula: 'C₆H₅–CH₂–', rule: 'Toluene minus 1 H from –CH₃.', svg: 'cn_benzyl' },
            { name: 'Benzal', formula: 'C₆H₅–CH=', rule: 'Toluene minus 2 H from –CH₃.', svg: 'cn_benzal' },
            { name: 'Benzo', formula: 'C₆H₅–C≡', rule: 'Toluene minus 3 H from –CH₃.', svg: 'cn_benzo' }
          ]
        },
        { type: 'cq', id: 24 }
      ]
    }
  ],
  conceptQuestions: [
    {
      id: 1, tag: 'NCERT Class 11',
      question: 'What was the major significance of Kolbe’s synthesis of acetic acid?',
      options: [
        { text: 'It demonstrated that organic compounds could be synthesized from inorganic sources.' },
        { text: 'It proved that all acids are organic in nature.' },
        { text: 'It introduced the concept of polymers.' },
        { text: 'It was the first discovery of an organic molecule.' }
      ],
      answer: 0,
      explanation: '<b>Key takeaway:</b> Kolbe (1845) made acetic acid from inorganic starting materials, reinforcing Wöhler (1828) and disproving Berzelius’s Vital Force Theory.'
    },
    {
      id: 2, tag: 'JEE Mains 2024',
      question: 'Bond-line formula of HOCH(CN)<sub>2</sub> is:',
      options: [
        { img: 'assets/ch01/p01_01_Im1.png' },
        { img: 'assets/ch01/p01_02_Im2.png' },
        { img: 'assets/ch01/p01_03_Im3.png' },
        { img: 'assets/ch01/p01_04_Im4.png' }
      ],
      answer: 3,
      explanation: '<b>Rule:</b> Omit C and C–H labels; show only bonds to heteroatoms/groups (–OH, –CN). Only <b>(4)</b> hides the central CH vertex correctly.',
      solutionSvg: 'sol_cq2'
    },
    {
      id: 3, tag: 'Hybridization',
      question: 'The order of bond strength among <i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>, and <i>sp</i> hybridized bonds is:',
      options: [
        { text: 'sp<sup>3</sup> &gt; sp<sup>2</sup> &gt; sp' },
        { text: 'sp<sup>2</sup> &gt; sp<sup>3</sup> &gt; sp' },
        { text: 'sp &gt; sp<sup>2</sup> &gt; sp<sup>3</sup>' },
        { text: 'sp<sup>3</sup> = sp<sup>2</sup> = sp' }
      ],
      answer: 2,
      explanation: 'Higher % <i>s</i>-character &rarr; shorter bond &rarr; stronger overlap. <b>sp (50%) &gt; sp<sup>2</sup> (33.3%) &gt; sp<sup>3</sup> (25%)</b>.'
    },
    {
      id: 4, tag: 'NEET 2018',
      question: 'Which molecule shows the hybridization order <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>, <i>sp</i>, <i>sp</i> from left to right?',
      options: [
        { text: 'HC&equiv;C–C&equiv;CH' },
        { text: 'CH<sub>2</sub>=CH–C&equiv;CH' },
        { text: 'CH<sub>3</sub>–CH=CH–CH<sub>3</sub>' },
        { text: 'CH<sub>2</sub>=CH–CH=CH<sub>2</sub>' }
      ],
      answer: 1,
      explanation: 'Count σ bonds on each carbon left to right: <b>CH<sub>2</sub>=CH</b> (3 σ each &rarr; sp<sup>2</sup>, sp<sup>2</sup>) then <b>–C&equiv;CH</b> (2 σ each &rarr; sp, sp).',
      solutionSvg: 'sol_cq4'
    },
    {
      id: 5, tag: 'Hybridization',
      question: 'Sequence of hybridization in CH<sub>3</sub>–CH=CH–CN (including N):',
      options: [
        { text: 'sp<sup>3</sup>, sp<sup>2</sup>, sp, sp<sup>2</sup>, sp<sup>2</sup>' },
        { text: 'sp<sup>3</sup>, sp<sup>2</sup>, sp<sup>2</sup>, sp<sup>2</sup>, sp<sup>2</sup>' },
        { text: 'sp<sup>3</sup>, sp<sup>2</sup>, sp<sup>2</sup>, sp, sp' },
        { text: 'sp<sup>3</sup>, sp<sup>2</sup>, sp<sup>2</sup>, sp, sp<sup>2</sup>' }
      ],
      answer: 2,
      explanation: 'C1(4σ) = sp<sup>3</sup> · C2(3σ) = sp<sup>2</sup> · C3(3σ) = sp<sup>2</sup> · C4(2σ) = sp · N(1σ + 1 lp) = sp.',
      solutionSvg: 'sol_cq5'
    },
    {
      id: 6, tag: '3D Representation',
      question: 'Which molecule does NOT require a wedge–dash representation for its structure?',
      options: [
        { text: 'Ethane (C<sub>2</sub>H<sub>6</sub>)' },
        { text: 'Methane (CH<sub>4</sub>)' },
        { text: 'Water (H<sub>2</sub>O)' },
        { text: 'Carbon dioxide (CO<sub>2</sub>)' }
      ],
      answer: 3,
      explanation: '<b>CO<sub>2</sub></b> (O=C=O) is strictly linear (sp, 180&deg;) — every atom lies along one straight line. Methane and ethane are 3D tetrahedral and require wedge–dash.'
    },
    {
      id: 7, tag: 'JEE Mains 2024',
      question: 'In the given compound, the number of 2&deg; carbon atom(s) is:',
      svg: 'q_cq7',
      options: [{ text: 'Three' }, { text: 'One' }, { text: 'Two' }, { text: 'Four' }],
      answer: 1,
      explanation: 'In 2,4-dimethylpentane, four ends are 1&deg;, C2 &amp; C4 are 3&deg;, and only <b>C3 (–CH<sub>2</sub>–)</b> is bonded to two carbons &rarr; <b>One</b> 2&deg; carbon.',
      solutionSvg: 'sol_cq7'
    },
    {
      id: 8, tag: 'JEE Mains 2025',
      question: 'Which of the following has “two secondary hydrogens”?',
      options: [
        { text: '2,2,3,3-Tetramethylpentane' },
        { text: '2,2,4,4-Tetramethylheptane' },
        { text: '4-Ethyl-2,2-dimethylhexane' },
        { text: 'None of these' }
      ],
      answer: 0,
      explanation: '<b>2,2,3,3-Tetramethylpentane</b> has only one –CH<sub>2</sub>– group (C4), giving exactly <b>2 secondary H</b>. Options (2) and (3) each have three –CH<sub>2</sub>– groups (six 2&deg; H).',
      solutionSvg: 'sol_cq8'
    },
    {
      id: 9, tag: 'Degree of Alcohol',
      question: 'Which of the following compounds is a secondary (2&deg;) alcohol?',
      options: [
        { img: 'assets/ch01/v_p04_cq9_1.png' },
        { img: 'assets/ch01/v_p04_cq9_2.png' },
        { img: 'assets/ch01/v_p04_cq9_3.png' },
        { img: 'assets/ch01/v_p04_cq9_4.png' }
      ],
      answer: 2,
      explanation: '(1) Benzyl alcohol = 1&deg; · (2) 2-Phenylpropan-2-ol = 3&deg; · <b>(3) 1-Phenylethanol = 2&deg;</b> (–OH carbon hits Ph &amp; CH<sub>3</sub>) · (4) Phenol = aromatic.'
    },
    {
      id: 10, tag: 'Degree of Halogen',
      question: 'Correct classification for neopentyl chloride (CH<sub>3</sub>)<sub>3</sub>C–CH<sub>2</sub>Cl is:',
      options: [{ text: 'Primary (1&deg;)' }, { text: 'Secondary (2&deg;)' }, { text: 'Tertiary (3&deg;)' }, { text: 'Quaternary (4&deg;)' }],
      answer: 0,
      explanation: '–Cl sits on the –CH<sub>2</sub>– carbon, which is attached to only <b>one</b> other carbon &rarr; <b>Primary (1&deg;)</b> halide (ignore the adjacent 4&deg; carbon).'
    },
    {
      id: 11, tag: 'Degree of Amine',
      question: 'Which of the following is a 1&deg; amine?',
      options: [
        { img: 'assets/ch01/v_p06_cq11_1.png' },
        { svg: 'opt_tert_butylamine' },
        { text: 'CH<sub>3</sub>NH<sub>2</sub>' },
        { text: 'All of these' }
      ],
      answer: 3,
      explanation: 'Amine degree = number of carbons attached directly to <b>N</b>. In (1) aniline, (2) <i>tert</i>-butylamine, and (3) methylamine, N hits only 1 C &rarr; <b>All of these</b>.'
    },
    {
      id: 12, tag: 'Degree of Unsaturation',
      question: 'D.B.E (Double Bond Equivalent) of the given compound is:',
      img: 'assets/ch01/v_p06_cq12.png',
      options: [{ text: '12' }, { text: '13' }, { text: '14' }, { text: '15' }],
      answer: 2,
      explanation: '<b>Rings (4)</b> + <b>aromatic π (3 + 3)</b> + <b>vinyl π (1)</b> + <b>ethynyl π (2)</b> + <b>C=O π (1)</b> = 4 + 6 + 1 + 2 + 1 = <b>14</b>.'
    },
    {
      id: 13, tag: 'NEET 2024',
      question: 'Match List-I (Molecule) with List-II (Bonds between two C atoms):<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. Ethane</td><td>I. One σ and two π</td></tr><tr><td>B. Ethene</td><td>II. Two π-bonds</td></tr><tr><td>C. C<sub>2</sub> molecule</td><td>III. One σ-bond</td></tr><tr><td>D. Ethyne</td><td>IV. One σ and one π</td></tr></table>',
      options: [
        { text: 'A-III, B-IV, C-II, D-I' },
        { text: 'A-III, B-IV, C-I, D-II' },
        { text: 'A-I, B-IV, C-II, D-III' },
        { text: 'A-IV, B-III, C-II, D-I' }
      ],
      answer: 0,
      explanation: 'Ethane: 1σ (<b>A-III</b>) · Ethene: 1σ+1π (<b>B-IV</b>) · C<sub>2</sub> (MOT): 2π only (<b>C-II</b>) · Ethyne: 1σ+2π (<b>D-I</b>).'
    },
    {
      id: 14, tag: 'JEE Mains 2024',
      question: 'Functional group present in Sulphonic acid is:',
      options: [
        { text: '–SO<sub>4</sub>H' },
        { text: '–SO<sub>3</sub>H' },
        { svg: 'opt_sulphinic' },
        { text: '–SO<sub>2</sub>' }
      ],
      answer: 1,
      explanation: 'Sulphonic acid is <b>–SO<sub>3</sub>H</b> (–S(=O)<sub>2</sub>–OH). Option (3) is a sulphinic acid (–S(=O)–OH).'
    },
    {
      id: 15, tag: 'Hydrocarbons',
      question: 'Which statement is TRUE about saturated hydrocarbons?',
      options: [
        { text: 'They contain at least one double or triple bond.' },
        { text: 'They follow the general formula C<sub>n</sub>H<sub>2n+2</sub>.' },
        { text: 'They are always aromatic.' },
        { text: 'They include alkynes.' }
      ],
      answer: 1,
      explanation: 'Acyclic saturated hydrocarbons (alkanes) have only single bonds and follow <b>C<sub>n</sub>H<sub>2n+2</sub></b>.'
    },
    {
      id: 16, tag: 'JEE Mains 2024',
      question: 'Molecular formula of the second homologue of monocarboxylic acids is:',
      options: [
        { text: 'C<sub>3</sub>H<sub>6</sub>O<sub>2</sub>' },
        { text: 'C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>' },
        { text: 'CH<sub>2</sub>O' },
        { text: 'C<sub>2</sub>H<sub>2</sub>O<sub>2</sub>' }
      ],
      answer: 1,
      explanation: '1st member: HCOOH (CH<sub>2</sub>O<sub>2</sub>). Add one –CH<sub>2</sub>– &rarr; 2nd member: <b>CH<sub>3</sub>COOH (C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>)</b>.'
    },
    {
      id: 17, tag: 'JEE Mains 2022',
      question: 'Correct decreasing priority order of functional groups in IUPAC naming:',
      options: [
        { text: '–COOH &gt; –CONH<sub>2</sub> &gt; –COCl &gt; –CHO' },
        { text: '–SO<sub>3</sub>H &gt; –COCl &gt; –CONH<sub>2</sub> &gt; –CN' },
        { text: '–COOR &gt; –COCl &gt; –NH<sub>2</sub> &gt; &gt;C=O' },
        { text: '–COOH &gt; –COOR &gt; –CONH<sub>2</sub> &gt; –COCl' }
      ],
      answer: 1,
      explanation: '–COCl outranks –CONH<sub>2</sub> (eliminates 1 &amp; 4) and &gt;C=O outranks –NH<sub>2</sub> (eliminates 3). Only <b>(2)</b> holds strictly.'
    },
    {
      id: 18, tag: 'JEE Mains 2024',
      question: 'IUPAC name of CH<sub>3</sub>–CH(NH<sub>2</sub>)–CH<sub>2</sub>–CN is:',
      options: [
        { text: '2-Aminopentanenitrile' },
        { text: '2-Aminobutanenitrile' },
        { text: '3-Aminobutanenitrile' },
        { text: '3-Aminopropanenitrile' }
      ],
      answer: 2,
      explanation: '–CN outranks –NH<sub>2</sub> and counts as C1. 4-carbon chain with –NH<sub>2</sub> at C3 &rarr; <b>3-Aminobutanenitrile</b>.',
      solutionSvg: 'sol_cq18'
    },
    {
      id: 19, tag: 'JEE Mains 2022',
      question: 'Correct IUPAC name of the following compound is:',
      img: 'assets/ch01/p10_01_Im1.png',
      options: [
        { text: '4-methyl-2-nitro-5-oxohept-3-enal' },
        { text: '4-methyl-5-oxo-2-nitrohept-3-enal' },
        { text: '4-methyl-6-nitro-3-oxohept-4-enal' },
        { text: '6-formyl-4-methyl-2-nitrohex-3-enal' }
      ],
      answer: 2,
      explanation: '–CHO is PFG (C1). Numbering right to left puts oxo at C3, methyl &amp; C=C at C4, nitro at C6 &rarr; <b>4-methyl-6-nitro-3-oxohept-4-enal</b>.',
      solutionSvg: 'sol_cq19'
    },
    {
      id: 20, tag: 'JEE Mains 2024',
      question: '<b>Statement I:</b> IUPAC name of HO–CH<sub>2</sub>–(CH<sub>2</sub>)<sub>3</sub>–CH<sub>2</sub>–COCH<sub>3</sub> is 7-hydroxyheptan-2-one.<br><b>Statement II:</b> 2-oxoheptan-7-ol is the correct IUPAC name.',
      options: [
        { text: 'Statement I is correct, Statement II is incorrect.' },
        { text: 'Both Statement I and II are incorrect.' },
        { text: 'Both Statement I and II are correct.' },
        { text: 'Statement I is incorrect, Statement II is correct.' }
      ],
      answer: 0,
      explanation: 'Ketone (&gt;C=O) beats alcohol (–OH). Number from right so ketone = 2 and –OH = 7-hydroxy &rarr; <b>7-hydroxyheptan-2-one</b>.'
    },
    {
      id: 21, tag: 'JEE Mains 2020',
      question: 'IUPAC name of the following compound is:',
      img: 'assets/ch01/p11_11_Im11.png',
      options: [
        { text: '3-bromo-5-methylcyclopentanoic acid' },
        { text: '4-bromo-2-methylcyclopentane carboxylic acid' },
        { text: '3-bromo-5-methylcyclopentane carboxylic acid' },
        { text: '5-bromo-3-methylcyclopentanoic acid' }
      ],
      answer: 1,
      explanation: 'Ring bears –COOH directly &rarr; special suffix <i>cyclopentanecarboxylic acid</i> (C1). Counter-clockwise gives (2, 4) vs (3, 5) &rarr; <b>4-bromo-2-methylcyclopentane carboxylic acid</b>.',
      solutionSvg: 'sol_cq21'
    },
    {
      id: 22, tag: 'JEE Mains 2019',
      question: 'Correct IUPAC name of the following compound is:',
      img: 'assets/ch01/p13_01_Im1.png',
      options: [
        { text: '5-chloro-4-methyl-1-nitrobenzene' },
        { text: '2-methyl-5-nitro-1-chlorobenzene' },
        { text: '3-chloro-4-methyl-1-nitrobenzene' },
        { text: '2-chloro-1-methyl-4-nitrobenzene' }
      ],
      answer: 3,
      explanation: 'Lowest locant set is <b>(1, 2, 4)</b>: C1(Me), C2(Cl), C4(NO<sub>2</sub>). Alphabetical order &rarr; <b>2-chloro-1-methyl-4-nitrobenzene</b>.',
      solutionSvg: 'sol_cq22'
    },
    {
      id: 23, tag: 'Parent Chain',
      question: 'Total number of carbon atoms in the parent chain is:',
      img: 'assets/ch01/v_p13_cq23.png',
      options: [{ text: '5' }, { text: '6' }, { text: '7' }, { text: 'None of these' }],
      answer: 3,
      explanation: 'Trace left propyl (3 C) &rarr; central C4 (1 C) &rarr; lower C5 (1 C) &rarr; right propyl (3 C) = <b>8 carbons</b> &rarr; <b>None of these</b>.',
      solutionSvg: 'sol_cq23'
    },
    {
      id: 24, tag: 'JEE Mains 2024',
      question: 'Common name of Benzene-1,2-diol is:',
      options: [{ text: 'quinol' }, { text: 'resorcinol' }, { text: 'catechol' }, { text: 'o-cresol' }],
      answer: 2,
      explanation: '1,2-diol = <b>Catechol</b> · 1,3-diol = Resorcinol · 1,4-diol = Quinol · 2-methylphenol = o-Cresol.',
      solutionSvg: 'sol_cq24'
    }
  ],
  mockQuestions: [
    { id: 1, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The IUPAC name of the given compound is:', img: 'assets/ch01/p16_01_Im0.png', options: [{ text: '4-Methylpent-3-en-2-ol' }, { text: '3-Methylpent-3-en-2-ol' }, { text: '4-Methylpent-2-en-2-ol' }, { text: '4-Methylpent-3-en-1-ol' }], answer: 0, explanation: '5-C chain; –OH (PFG) gets C2, C=C at C3, methyl at C4 &rarr; <b>4-Methylpent-3-en-2-ol</b>.' },
    { id: 2, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct IUPAC name of the given compound is:', img: 'assets/ch01/p16_02_Im1.png', options: [{ text: '2-methyl-5-hydroxy-hex-3-enoic acid' }, { text: '5-Hydroxy-2-methylpent-3-enoic acid' }, { text: '5-Hydroxy-2-methylhex-2-enoic acid' }, { text: '5-Hydroxy-2-methylhex-3-enoic acid' }], answer: 3, explanation: '6-C chain from –COOH (C1). Methyl at C2, C=C at C3, hydroxy at C5; alphabetical (h before m) &rarr; <b>5-Hydroxy-2-methylhex-3-enoic acid</b>.' },
    { id: 3, topic: 'IUPAC Rules & Priority', type: 'Statement I & II', lockOptionOrder: true, question: '<b>Statement I:</b> IUPAC name of the given compound is 2,5,6-Trimethyloctane.<br><b>Statement II:</b> Numbering gives branched carbons the lowest possible numbers.', img: 'assets/ch01/p16_03_Im2.png', options: [{ text: 'Statement I is incorrect, Statement II is correct.' }, { text: 'Statement I is correct, Statement II is incorrect.' }, { text: 'Both Statement I and II are correct.' }, { text: 'Both Statement I and II are incorrect.' }], answer: 2, explanation: '8-C chain; locant set (2,5,6) beats (3,4,7) at first difference (2 &lt; 3). Both statements are correct.' },
    { id: 4, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct IUPAC name of the given compound is:', img: 'assets/ch01/p16_04_Im3.png', options: [{ text: '3-bromo-4-chlorohex-3-ene' }, { text: '4-bromo-3-chlorohex-3-ene' }, { text: '3-bromo-4-chlorohex-2-ene' }, { text: '3-chloro-4-bromohex-3-ene' }], answer: 0, explanation: 'Symmetrical hex-3-ene (locants 3,4 either way). Alphabetical tie-break gives bromo = 3, chloro = 4.' },
    { id: 5, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct IUPAC name of the given compound is:', img: 'assets/ch01/p16_05_Im4.png', options: [{ text: '4-Formyl-3-oxobutanoic acid' }, { text: '3-Formyl-4-oxobutanoic acid' }, { text: '3-Oxo-4-formylbutanoic acid' }, { text: '3-Formyl-4-oxopentanoic acid' }], answer: 1, explanation: '4-C chain from –COOH (C1) includes one –CHO as C4 (4-oxo); side –CHO at C3 is 3-formyl &rarr; <b>3-Formyl-4-oxobutanoic acid</b>.' },
    { id: 6, topic: 'Substituents & Common Names', type: 'Single Choice', question: 'The structure of <i>tert</i>-butyl group is:', options: [{ img: 'assets/ch01/p16_06_Im5.png' }, { img: 'assets/ch01/p17_01_Im0.png' }, { img: 'assets/ch01/p17_02_Im1.png' }, { img: 'assets/ch01/p17_03_Im2.png' }], answer: 0, explanation: '<b>(1)</b> is (CH<sub>3</sub>)<sub>3</sub>C– (<i>tert</i>-butyl, 3&deg; C). (2) sec-butyl · (3) isobutyl · (4) n-butyl.' },
    { id: 7, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'Which nomenclature is <b>NOT</b> according to the IUPAC system?', options: [{ img: 'assets/ch01/p17_04_Im3.png' }, { img: 'assets/ch01/p17_05_Im4.png' }, { img: 'assets/ch01/p17_06_Im5.png' }, { img: 'assets/ch01/p17_07_Im6.png' }], answer: 2, explanation: '<b>(3)</b> is numbered from the wrong end: double bonds take priority here &rarr; correct name is <b>Hexa-1,3-dien-5-yne</b>.' },
    { id: 8, topic: 'Degrees (C, H, OH, X, N)', type: 'Single Choice', question: 'The given compound contains:', img: 'assets/ch01/p17_08_Im7.png', options: [{ text: 'Twelve 1&deg; H atoms only' }, { text: 'Two 2&deg; and twelve 1&deg; H atoms' }, { text: 'Two 3&deg; H atoms only' }, { text: 'Twelve 1&deg; and two 3&deg; H atoms' }], answer: 3, explanation: '2,3-Dimethylbutane has four –CH<sub>3</sub> (<b>12 × 1&deg; H</b>) and two –CH– (<b>2 × 3&deg; H</b>).' },
    { id: 9, topic: 'Benzene Derivatives', type: 'Single Choice', question: 'The correct IUPAC name of the given compound is:', img: 'assets/ch01/p17_09_Im8.png', options: [{ text: '2,3-Dibromo-1-phenylpentane' }, { text: '2,4-Dibromo-1-phenylpentane' }, { text: '2,3-Dibromo-1-pentylbenzene' }, { text: '1,3-Dibromo-2-phenylpentane' }], answer: 0, explanation: 'Open 5-C chain carries two –Br groups, so it is the parent &rarr; <b>2,3-Dibromo-1-phenylpentane</b>.' },
    { id: 10, topic: 'Benzene Derivatives', type: 'Single Choice', question: 'The correct IUPAC name of the given compound is:', img: 'assets/ch01/p17_10_Im9.png', options: [{ text: '1-Hydroxy-3,4-dimethylbenzene' }, { text: '3,4-Dimethyl-1-hydroxybenzene' }, { text: '3,4-methylphenol' }, { text: '3,4-Dimethylphenol' }], answer: 3, explanation: 'Phenol is a retained parent (–OH = C1). Methyls at C3 &amp; C4 &rarr; <b>3,4-Dimethylphenol</b>.' },
    { id: 11, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct structure of <b>2-methyl-4-propylheptane</b> is:', options: [{ img: 'assets/ch01/p17_11_Im10.png' }, { img: 'assets/ch01/p17_12_Im11.png' }, { img: 'assets/ch01/p17_13_Im12.png' }, { img: 'assets/ch01/p17_14_Im13.png' }], answer: 0, explanation: '<b>(1)</b> has a 7-C chain with methyl at C2 (from right) and propyl at C4.' },
    { id: 12, topic: 'Degrees (C, H, OH, X, N)', type: 'Single Choice', question: 'Which compound contains all four 1&deg;, 2&deg;, 3&deg; and 4&deg; carbon atoms?', options: [{ text: '2,3-dimethylpentane' }, { text: '2,3,3-trimethylpentane' }, { text: '2,3,4-trichloromethylpentane' }, { text: '3,3-dimethylpentane' }], answer: 1, explanation: 'In <b>2,3,3-trimethylpentane</b>: methyls = 1&deg;, C4(CH<sub>2</sub>) = 2&deg;, C2(CH) = 3&deg;, C3(C) = 4&deg;.' },
    { id: 13, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct IUPAC name of the given compound is:', img: 'assets/ch01/p17_15_Im14.png', options: [{ text: '4-methylpent-2-ene' }, { text: '2-methylpent-3-yne' }, { text: '4-methylpent-2-yne' }, { text: '4-methylbut-2-yne' }], answer: 2, explanation: '5-C chain; triple bond gets lowest locant (C2 from right) &rarr; <b>4-methylpent-2-yne</b>.' },
    { id: 14, topic: 'IUPAC Rules & Priority', type: 'Match List', question: 'Match List-I (Group) with List-II (IUPAC prefix):<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. –Br</td><td>I. Hydroxy</td></tr><tr><td>B. –OH</td><td>II. Formyl</td></tr><tr><td>C. –CHO</td><td>III. Bromo</td></tr><tr><td>D. –NH<sub>2</sub></td><td>IV. Amino</td></tr></table>', options: [{ text: 'A-III, B-I, C-II, D-IV' }, { text: 'A-III, B-II, C-IV, D-I' }, { text: 'A-III, B-IV, C-I, D-II' }, { text: 'A-II, B-III, C-IV, D-I' }], answer: 0, explanation: '–Br: Bromo (III) · –OH: Hydroxy (I) · –CHO: Formyl (II) · –NH<sub>2</sub>: Amino (IV).' },
    { id: 15, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p18_01_Im0.png', options: [{ text: '4-methylhex-3-en-2-one' }, { text: '3-methylhex-3-en-2-one' }, { text: '4-methylhex-4-en-2-one' }, { text: '3-methylhex-3-en-5-one' }], answer: 0, explanation: '6-C chain from right: ketone at C2, C=C at C3, methyl at C4 &rarr; <b>4-methylhex-3-en-2-one</b>.' },
    { id: 16, topic: 'DU / DBE & σ, π Bonds', type: 'Single Choice', question: 'Number of σ and π bonds in acetophenone respectively:', img: 'assets/ch01/p18_02_Im1.png', options: [{ text: '6, 4' }, { text: '9, 3' }, { text: '12, 4' }, { text: '17, 4' }], answer: 3, explanation: 'C<sub>8</sub>H<sub>8</sub>O (17 atoms, 1 ring): σ = (17 &minus; 1) + 1 = <b>17</b>. π = 3 (ring) + 1 (C=O) = <b>4</b>.' },
    { id: 17, topic: 'IUPAC Rules & Priority', type: 'Statement I & II', lockOptionOrder: true, question: '<b>Statement I:</b> CH<sub>3</sub>CH(NH<sub>2</sub>)CH<sub>2</sub>CH<sub>3</sub> is butan-2-amine.<br><b>Statement II:</b> CH<sub>3</sub>(CH<sub>2</sub>)<sub>2</sub>CONH<sub>2</sub> is butanamide.', options: [{ text: 'Statement I is incorrect, Statement II is correct.' }, { text: 'Statement I is correct, Statement II is incorrect.' }, { text: 'Both Statement I and II are correct.' }, { text: 'Both Statement I and II are incorrect.' }], answer: 2, explanation: 'Both names accurately count the 4-C chain and give the PFG its lowest locant.' },
    { id: 18, topic: 'Benzene Derivatives', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p18_03_Im2.png', options: [{ text: '3-phenylhexanal' }, { text: '2-phenylhexanal' }, { text: '3-phenylhexanol' }, { text: '3-phenylpentanal' }], answer: 0, explanation: '6-C chain with –CHO (C1) and phenyl at C3 &rarr; <b>3-phenylhexanal</b>.' },
    { id: 19, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p18_04_Im3.png', options: [{ text: '2-chlorobut-1-yne' }, { text: '3-chlorobut-2-yne' }, { text: '3-chlorobut-1-yne' }, { text: '1-chlorobut-3-yne' }], answer: 2, explanation: 'Triple bond outranks –Cl. Number from alkyne end &rarr; <b>3-chlorobut-1-yne</b>.' },
    { id: 20, topic: 'Functional Groups & Series', type: 'Match List', question: 'Match List-I (Name) with List-II (Functional group):<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. Ethoxyethane</td><td>I. –NO<sub>2</sub></td></tr><tr><td>B. Pentanenitrile</td><td>II. –O–</td></tr><tr><td>C. 1-Nitrobutane</td><td>III. –C&equiv;N</td></tr><tr><td>D. Benzoic acid</td><td>IV. –COOH</td></tr></table>', options: [{ text: 'A-II, B-III, C-IV, D-I' }, { text: 'A-III, B-II, C-IV, D-I' }, { text: 'A-II, B-I, C-III, D-IV' }, { text: 'A-II, B-III, C-I, D-IV' }], answer: 3, explanation: 'Ether (II) · Nitrile (III) · Nitro (I) · Carboxylic acid (IV) &rarr; <b>A-II, B-III, C-I, D-IV</b>.' },
    { id: 21, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct structure of <b>7-methyl-4-propyloct-3-ene</b> is:', options: [{ img: 'assets/ch01/p19_01_Im0.png' }, { img: 'assets/ch01/p19_02_Im1.png' }, { img: 'assets/ch01/p19_03_Im2.png' }, { img: 'assets/ch01/p19_04_Im3.png' }], answer: 0, explanation: '<b>(1)</b> has an 8-C chain with C3=C4, propyl at C4, and methyl at C7.' },
    { id: 22, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p19_05_Im4.png', options: [{ text: '1-iodohex-2-ene' }, { text: '2-iodo-1-methylpent-1-ene' }, { text: '2-iodohex-2-ene' }, { text: '2-iodohex-1-ene' }], answer: 3, explanation: '6-C chain starting at =CH<sub>2</sub> (C1), with –I on C2 &rarr; <b>2-iodohex-1-ene</b>.' },
    { id: 23, topic: 'IUPAC Rules & Priority', type: 'Assertion–Reason', lockOptionOrder: true, question: '<b>Assertion (A):</b> HOCH<sub>2</sub>(CH<sub>2</sub>)<sub>3</sub>CH<sub>2</sub>COCH<sub>3</sub> is named 7-hydroxyheptan-2-one, not 2-oxoheptan-7-ol.<br><b>Reason (R):</b> Priority of alcohols is higher than ketones.', options: [{ text: 'A is true, R is false.' }, { text: 'A is false, R is true.' }, { text: 'Both A &amp; R are true and R explains A.' }, { text: 'Both A &amp; R are true but R does not explain A.' }], answer: 0, explanation: 'A is true. R is <b>false</b> because ketones (&gt;C=O) outrank alcohols (–OH).' },
    { id: 24, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p19_06_Im5.png', options: [{ text: '2,3,4,5-tetramethylhexane' }, { text: '2,3,4-trimethylhexane' }, { text: '2,3,4-tetramethylheptane' }, { text: '2,3,4,5-tetramethylheptane' }], answer: 0, explanation: '6-C parent chain with methyls at 2, 3, 4, and 5 &rarr; <b>2,3,4,5-tetramethylhexane</b>.' },
    { id: 25, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p19_07_Im6.png', options: [{ text: '3-bromo-2-chloropropan-1-ol' }, { text: '2-bromo-3-chloropropan-1-ol' }, { text: '2-bromo-3-chloropropan-2-ol' }, { text: '2-bromo-4-chloropropan-1-ol' }], answer: 1, explanation: '–OH = C1, –Br = C2, –Cl = C3 on 3-C chain &rarr; <b>2-bromo-3-chloropropan-1-ol</b>.' },
    { id: 26, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct IUPAC name among the following is:', options: [{ img: 'assets/ch01/p19_08_Im7.png', text: '2-methylhex-2-ene' }, { img: 'assets/ch01/p20_01_Im0.png', text: '1-chlorobut-2-yne' }, { img: 'assets/ch01/p20_02_Im1.png', text: '2-iodopentanal' }, { img: 'assets/ch01/p20_03_Im2.png', text: 'pent-2-ynoic acid' }], answer: 0, explanation: '<b>(1)</b> is right. (2) is 1-chlorobut-1-yne · (3) is 5-iodo-3-methylpentanal · (4) is pent-2-enoic acid.' },
    { id: 27, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p20_04_Im3.png', options: [{ text: '3,7-dimethyldecane' }, { text: '3,6-dimethylnonane' }, { text: '3,7-dimethylnonane' }, { text: '2,7-dimethylnonane' }], answer: 2, explanation: '9-C zig-zag chain with symmetrical methyls at C3 &amp; C7 &rarr; <b>3,7-dimethylnonane</b>.' },
    { id: 28, topic: 'Functional Groups & Series', type: 'Single Choice', question: 'The third member of the aliphatic aldehyde homologous series is:', options: [{ text: 'CH<sub>3</sub>CH<sub>2</sub>CHO' }, { text: 'CH<sub>3</sub>(CH<sub>2</sub>)<sub>2</sub>CHO' }, { text: 'CH<sub>3</sub>COCH<sub>2</sub>CH<sub>3</sub>' }, { text: 'CH<sub>3</sub>COCH<sub>3</sub>' }], answer: 0, explanation: '1st: HCHO · 2nd: CH<sub>3</sub>CHO · 3rd: <b>CH<sub>3</sub>CH<sub>2</sub>CHO</b> (propanal).' },
    { id: 29, topic: 'Cyclo Compounds', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p20_05_Im4.png', options: [{ text: '2-hydroxycyclopent-3-en-1-one' }, { text: '2-hydroxycyclopent-1-en-2-one' }, { text: '2-hydroxycyclopent-2-en-1-one' }, { text: '2-hydroxycyclopent-2-yn-1-one' }], answer: 2, explanation: 'Ketone = C1; number through C2=C3 &amp; –OH on C2 &rarr; <b>2-hydroxycyclopent-2-en-1-one</b>.' },
    { id: 30, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p20_06_Im5.png', options: [{ text: 'Ethyl propanoate' }, { text: 'Methyl propanoate' }, { text: 'Methyl butanoate' }, { text: 'Ethyl butanoate' }], answer: 2, explanation: 'Alkyl on –O– is Methyl (1 C); acyl chain with C=O is butanoate (4 C) &rarr; <b>Methyl butanoate</b>.' },
    { id: 31, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p20_07_Im6.png', options: [{ text: '4-Amino-2-methylbutan-1-ol' }, { text: '2-Amino-4-methylbutan-1-ol' }, { text: '4-Amino-2-methylbutan-2-ol' }, { text: '4-Hydroxy-2-methylbutan-1-amine' }], answer: 0, explanation: '–OH beats –NH<sub>2</sub> (C1 on –OH). Methyl at C2, amino at C4 &rarr; <b>4-Amino-2-methylbutan-1-ol</b>.' },
    { id: 32, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p20_08_Im7.png', options: [{ text: '1-fluorohex-2-en-3-ol' }, { text: '6-fluorohex-3-en-5-ol' }, { text: '3-fluorohex-1-en-2-ol' }, { text: '1-fluorohex-3-en-2-ol' }], answer: 3, explanation: 'Number from F end so –OH gets C2: C1(F), C2(OH), C3=C4 &rarr; <b>1-fluorohex-3-en-2-ol</b>.' },
    { id: 33, topic: 'Hybridization of Carbon', type: 'Single Choice', question: 'In <b>CH<sub>3</sub>(6)–CH(5)=CH(4)–CH<sub>2</sub>(3)–C(2)&equiv;CH(1)</b>, hybridization of C1, C3, C5 is:', options: [{ text: 'sp, sp<sup>2</sup>, sp<sup>3</sup>' }, { text: 'sp<sup>3</sup>, sp<sup>2</sup>, sp' }, { text: 'sp<sup>2</sup>, sp, sp<sup>3</sup>' }, { text: 'sp, sp<sup>3</sup>, sp<sup>2</sup>' }], answer: 3, explanation: 'C1(&equiv;) = sp · C3(single) = sp<sup>3</sup> · C5(=) = sp<sup>2</sup> &rarr; <b>sp, sp<sup>3</sup>, sp<sup>2</sup></b>.' },
    { id: 34, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p21_01_Im0.png', options: [{ text: '5-methyl-3-propylnonane' }, { text: '3-methyl-5-propylnonane' }, { text: '7-methyl-5-propylnonane' }, { text: '5-methyl-7-propylnonane' }], answer: 1, explanation: '9-C chain; numbering from right gives (3,5) vs (5,7) &rarr; <b>3-methyl-5-propylnonane</b>.' },
    { id: 35, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'Correct decreasing priority order of functional groups:', options: [{ text: '–SO<sub>3</sub>H, –OH, –COCl, &gt;C=C&lt;' }, { text: '–COOH, –SO<sub>3</sub>H, –COOR, –OH' }, { text: '–C=C, –NH<sub>2</sub>, –OH, &gt;C=O' }, { text: '–CN, –CONH<sub>2</sub>, –OH, &gt;C=O' }], answer: 1, explanation: 'Strict priority order: <b>–COOH &gt; –SO<sub>3</sub>H &gt; –COOR &gt; –OH</b>.' },
    { id: 36, topic: 'Cyclo Compounds', type: 'Statement I & II', lockOptionOrder: true, question: '<b>Statement I:</b> Compound I is 2-methylcyclohexanol.<br><b>Statement II:</b> Compound II is 1-phenyl nitromethane.', imgs: [{ src: 'assets/ch01/p21_02_Im1.png', caption: 'Compound I' }, { src: 'assets/ch01/p21_03_Im2.png', caption: 'Compound II' }], options: [{ text: 'Statement I is correct, Statement II is incorrect.' }, { text: 'Statement I is incorrect, Statement II is correct.' }, { text: 'Both Statement I and II are correct.' }, { text: 'Both Statement I and II are incorrect.' }], answer: 0, explanation: 'I is 2-methylcyclohexanol (true). II has –NO<sub>2</sub> directly on benzene = <b>nitrobenzene</b> (false).' },
    { id: 37, topic: 'Functional Groups & Series', type: 'Single Choice', question: 'General molecular formula of the homologous series of alkanols is:', options: [{ text: 'C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub>' }, { text: 'C<sub>n</sub>H<sub>2n</sub>O' }, { text: 'C<sub>n</sub>H<sub>2n+1</sub>O' }, { text: 'C<sub>n</sub>H<sub>2n+2</sub>O' }], answer: 3, explanation: 'Alkanols (C<sub>n</sub>H<sub>2n+1</sub>OH) simplify to <b>C<sub>n</sub>H<sub>2n+2</sub>O</b>.' },
    { id: 38, topic: 'DU / DBE & σ, π Bonds', type: 'Single Choice', question: 'The compound having <b>2 degrees of unsaturation</b> is:', options: [{ img: 'assets/ch01/p21_04_Im3.png' }, { img: 'assets/ch01/p21_05_Im4.png' }, { img: 'assets/ch01/p21_06_Im5.png' }, { img: 'assets/ch01/p21_07_Im6.png' }], answer: 0, explanation: '<b>(1)</b> has 2 rings + 0 π = <b>2 DU</b>. (2) = 3 DU · (3) naphthalene = 7 DU · (4) = 3 DU.' },
    { id: 39, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'Which selected principal carbon chain is <b>correct</b>?', options: [{ img: 'assets/ch01/p21_08_Im7.png' }, { img: 'assets/ch01/p21_09_Im8.png' }, { img: 'assets/ch01/p21_10_Im9.png' }, { img: 'assets/ch01/p21_11_Im10.png' }], answer: 3, explanation: 'Only <b>(4)</b> includes BOTH the PFG (–OH carbon) and the C=C double bond.' },
    { id: 40, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p21_12_Im11.png', options: [{ text: '1,1,7,7-tetramethyl-2,5-octadiene' }, { text: '2,8-dimethyl-3,6-decadiene' }, { text: '1,5-di-iso-propyl-1,4-hexadiene' }, { text: '2,8-dimethyl-4,6-decadiene' }], answer: 3, explanation: 'Expand –C<sub>2</sub>H<sub>5</sub> to get a 10-C chain. Double bonds sit at (4,6) from either end; numbering from <b>left</b> gives methyls at <b>(2,8)</b> vs (3,9) from right &rarr; <b>2,8-dimethyl-4,6-decadiene</b>.' },
    { id: 41, topic: 'Benzene Derivatives', type: 'Statement I & II', lockOptionOrder: true, question: '<b>Statement I:</b> Given compound is 2-Chloro-6-methyl-5-nitrobenzene.<br><b>Statement II:</b> Trisubstituted benzenes follow the lowest locant rule.', img: 'assets/ch01/p22_01_Im0.png', options: [{ text: 'Statement I is correct, Statement II is incorrect.' }, { text: 'Statement I is incorrect, Statement II is correct.' }, { text: 'Both Statement I and II are correct.' }, { text: 'Both Statement I and II are incorrect.' }], answer: 1, explanation: 'Correct name uses locants (1,2,3): <b>1-chloro-2-methyl-3-nitrobenzene</b> (I false, II true).' },
    { id: 42, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct IUPAC name(s) is/are: A. But-2-ene &nbsp; B. But-1-ene &nbsp; C. But-3-ene', options: [{ text: 'A and B only' }, { text: 'A only' }, { text: 'B and C only' }, { text: 'A, B and C' }], answer: 0, explanation: 'But-3-ene violates lowest locant (it is But-1-ene). Only <b>A and B</b> are valid.' },
    { id: 43, topic: 'Degrees (C, H, OH, X, N)', type: 'Single Choice', question: 'Examine structures (A) and (B). Which statement is correct?', imgs: [{ src: 'assets/ch01/p22_02_Im1.png', caption: '(A)' }, { src: 'assets/ch01/p22_03_Im2.png', caption: '(B)' }], options: [{ text: 'A is 3° alcohol, B is 3° amine' }, { text: 'A is 1° alcohol, B is 1° amine' }, { text: 'A is 3° alcohol, B is 1° amine' }, { text: 'A is 1° alcohol, B is 3° amine' }], answer: 2, explanation: 'In (A), –OH sits on a 3&deg; C &rarr; <b>3&deg; alcohol</b>. In (B), –NH<sub>2</sub> hits only 1 C &rarr; <b>1&deg; amine</b>.' },
    { id: 44, topic: 'IUPAC Rules & Priority', type: 'Statement I & II', lockOptionOrder: true, question: '<b>Statement I:</b> Shown structure is 2-Ethyl-4-methylhexa-1,4-diene.<br><b>Statement II:</b> Equivalent substituents break ties alphabetically.', img: 'assets/ch01/p22_04_Im3.png', options: [{ text: 'Statement I is correct, Statement II is incorrect.' }, { text: 'Statement I is incorrect, Statement II is correct.' }, { text: 'Both Statement I and II are correct.' }, { text: 'Both Statement I and II are incorrect.' }], answer: 2, explanation: '6-C chain from left =CH<sub>2</sub>: C2(Et), C4(Me), dienes at 1,4. Both statements are correct.' },
    { id: 45, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'Carbons in the principal chain of the given compound:', img: 'assets/ch01/p22_05_Im4.png', options: [{ text: '4' }, { text: '3' }, { text: '2' }, { text: '5' }], answer: 1, explanation: 'Must include both –COOH and C=C: CH<sub>2</sub>=C(C<sub>2</sub>H<sub>5</sub>)–COOH &rarr; <b>3 carbons</b>.' },
    { id: 46, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'Correct IUPAC name of “2-chloro-3-butanol” is:', options: [{ text: '3-Chloro-2-hydroxybutane' }, { text: '3-Chlorobutan-2-ol' }, { text: '3-Hydroxy-2-chlorobutane' }, { text: '2-Chloro-3-hydroxybutane' }], answer: 1, explanation: 'Re-number to give –OH (PFG) the lower locant (C2) &rarr; <b>3-Chlorobutan-2-ol</b>.' },
    { id: 47, topic: 'Cyclo Compounds', type: 'Single Choice', question: 'IUPAC name of the given compound is:', img: 'assets/ch01/p22_06_Im5.png', options: [{ text: '3-Methylcyclohex-2-en-1-one' }, { text: '2-Methyl-3-cyclohexenone' }, { text: '1-Oxo-3-methylcyclohexene' }, { text: '2-Oxo-6-methylcyclohexene' }], answer: 0, explanation: 'Ketone = C1; number clockwise across C2=C3 toward methyl at C3 &rarr; <b>3-Methylcyclohex-2-en-1-one</b>.' },
    { id: 48, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'Which compound is named correctly?', options: [{ text: '(CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>CH<sub>2</sub>CHO (5-Methylhexan-1-al)' }, { text: '(CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>CH=CH–COOH (5-Methylhex-2-yn-1-oic acid)' }, { text: 'CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>CH(CH<sub>3</sub>)COOH (2-Methylhexanoic acid)' }, { text: 'CH<sub>3</sub>CH<sub>2</sub>CH=CHCOCH<sub>3</sub> (Hex-3-en-5-one)' }], answer: 2, explanation: '<b>(3)</b> is exact. (1) 4-methylpentanal · (2) -en- not -yn- · (4) Hex-3-en-2-one.' },
    { id: 49, topic: 'IUPAC Rules & Priority', type: 'Single Choice', question: 'The correct IUPAC name among the following is:', options: [{ text: 'Pent-3-ene' }, { text: 'Prop-1-en-2-yne' }, { text: '1-Methylpropane' }, { text: 'Pent-2-ene' }], answer: 3, explanation: '<b>Pent-2-ene</b> is valid. Others break lowest locant, carbon valency, or longest chain.' },
    { id: 50, topic: 'DU / DBE & σ, π Bonds', type: 'Single Choice', question: 'Degree of unsaturation in the following compound is:', img: 'assets/ch01/p23_01_Im0.png', options: [{ text: '3' }, { text: '4' }, { text: '2' }, { text: '5' }], answer: 0, explanation: '0 rings + 1 π (C=O) + 2 π (C&equiv;N) = <b>3</b>.' }
  ]
};
