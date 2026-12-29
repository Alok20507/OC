window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA['05-haloalkanes'] = {
  id: '05-haloalkanes',
  number: '05',
  title: 'Haloalkanes & Haloarenes',
  subtitle: 'Class 12 · Organic Chemistry',
  markingScheme: { correct: 4, incorrect: -1, skipped: 0 },
  sections: [
    {
      id: 'sec-halo-intro',
      pdfPage: 'PDF p. 1',
      title: 'General Introduction & Classification',
      shortTitle: 'Intro & Classification',
      blocks: [
        {
          type: 'bullets',
          title: 'Alkyl Halides, Aryl Halides & Degree (PDF p. 1 Filled)',
          items: [
            '<b>Alkyl halides (Haloalkanes, R–X):</b> Halogen attached to an <b><i>sp</i><sup>3</sup> hybridized carbon</b> of an aliphatic chain (general formula <b>C<sub><i>n</i></sub>H<sub>2<i>n</i>+1</sub>X</b>).',
            '<b>Aryl halides (Haloarenes, Ar–X):</b> Halogen attached directly to an <b><i>sp</i><sup>2</sup> hybridized carbon</b> of an aromatic ring.',
            '<b>Degree of alkyl halide:</b> Determined by the degree of the carbon bonded to –X: <b>1° (primary)</b> R–CH<sub>2</sub>X, <b>2° (secondary)</b> R<sub>2</sub>CHX, and <b>3° (tertiary)</b> R<sub>3</sub>CX.'
          ]
        },
        {
          type: 'bullets',
          title: 'Allyl, Vinyl, Benzylic, Gem, Vic, Alkylidene & Alkylene',
          items: [
            '<b>Allylic halide:</b> –X on an <b><i>sp</i><sup>3</sup> carbon adjacent to a C=C double bond</b> (e.g., CH<sub>2</sub>=CH–CH<sub>2</sub>X).',
            '<b>Vinylic halide:</b> –X bonded <b>directly to an <i>sp</i><sup>2</sup> carbon of C=C</b> (e.g., CH<sub>2</sub>=CH–X).',
            '<b>Benzylic halide:</b> –X on an <b><i>sp</i><sup>3</sup> carbon attached directly to a benzene ring</b> (e.g., Ph–CH<sub>2</sub>X).',
            '<b>Gem-dihalide (Alkylidene halide):</b> Both halogens on the <b>same carbon</b> (e.g., ethylidene chloride CH<sub>3</sub>CHCl<sub>2</sub>).',
            '<b>Vic-dihalide (Alkylene halide):</b> Two halogens on <b>adjacent carbons</b> (e.g., ethylene dichloride ClCH<sub>2</sub>CH<sub>2</sub>Cl).'
          ]
        },
        { type: 'formula', label: 'Visual Classification Guide (PDF p. 1 Filled)', svg: 'halo_classification' },
        { type: 'cq', id: 1 },
        { type: 'cq', id: 2 },
        { type: 'cq', id: 3 },
        { type: 'cq', id: 4 }
      ]
    },
    {
      id: 'sec-sn-mech',
      pdfPage: 'PDF pp. 2–4',
      title: 'SN1 vs SN2 Nucleophilic Substitution',
      shortTitle: 'SN1 vs SN2 Mechanisms',
      blocks: [
        {
          type: 'images',
          title: 'Train Seat Analogy — SN1 vs SN2 (PDF p. 2)',
          items: [
            { src: 'assets/ch05/p03_02.jpeg', caption: 'SN1 waits for the seat to vacate (2 steps); SN2 pushes out from the back simultaneously (1 step).' }
          ]
        },
        {
          type: 'bullets',
          title: 'Unimolecular Substitution — SN1 (BTS Points)',
          items: [
            'Two-step mechanism via a planar <b>carbocation intermediate</b>; <b>Step 1 (ionization) is the RDS</b>.',
            '<b>Rate = k[R–X]</b> &rArr; First-order kinetics, Molecularity = 1 (pseudo-first-order in solvolysis).',
            '<b>Rate &prop; stability of 1st carbocation</b> &amp; <b>leaving ability of LG</b> (R–I &gt; R–Br &gt; R–Cl &gt; R–F) &amp; branching (release of steric strain on ionization).',
            'Favored by <b>polar protic solvents (PPS)</b> (H<sub>2</sub>O, EtOH, AcOH) that solvate ions, and weak/neutral nucleophiles.',
            '<b>Stereochemistry:</b> <b>Incomplete racemization</b> (inversion slightly &gt; retention due to ion-pair shielding by departing X<sup>&minus;</sup>).'
          ]
        },
        {
          type: 'bullets',
          title: 'Bimolecular Substitution — SN2 (BTS Points)',
          items: [
            'Single-step concerted mechanism via a pentacoordinate <b>transition state [Nu&middot;&middot;&middot;C&middot;&middot;&middot;X]<sup>&ddagger;</sup></b> (RDS = Step 1).',
            '<b>Rate = k[R–X][Nu<sup>&minus;</sup>]</b> &rArr; Order = 2, Molecularity = 2.',
            '<b>Rate &prop; 1 / steric hindrance:</b> CH<sub>3</sub>X &gt; 1° &gt; 2° &gt;&gt; 3° (3° practically inert). Leaving group order: <b>R–I &gt; R–Br &gt; R–Cl &gt; R–F</b>.',
            'Favored by <b>polar aprotic solvents (PAS)</b> (DMF, DMSO, acetone, MeCN) and <b>strong, unhindered nucleophiles</b>.',
            '<b>Stereochemistry:</b> <b>100% Walden Inversion</b> (umbrella flip via backside attack).'
          ]
        },
        { type: 'formula', label: 'Energy Profile Graphs — SN1 vs SN2 (PDF p. 2 Filled)', svg: 'halo_sn1_sn2_graphs' },
        { type: 'formula', label: 'Halides That Resist SN1 / SN2 (PDF p. 2 Filled)', svg: 'halo_no_sn' },
        {
          type: 'table',
          title: 'Common Nucleophilic Substitution Reagents Table (PDF p. 3 Filled)',
          headers: ['Reagent', 'Nucleophile (Nu⁻)', 'Product (R–Nu)', 'Class of Main Product'],
          rows: [
            ['NaOH / KOH (aq)', 'OH⁻', 'R–OH', 'Alcohol'],
            ['H₂O', 'H₂O', 'R–OH', 'Alcohol'],
            ['NaOR′', 'R′O⁻', 'R–O–R′', 'Ether (Williamson)'],
            ['NaI (dry acetone)', 'I⁻', 'R–I', 'Alkyl iodide (Finkelstein)'],
            ['NH₃', 'NH₃', 'R–NH₂', '1° Amine'],
            ['R′NH₂', 'R′NH₂', 'R–NHR′', '2° Amine'],
            ['R′R″NH', 'R′R″NH', 'R–NR′R″', '3° Amine'],
            ['KCN (ionic)', 'CN⁻ (C-attack)', 'R–CN', 'Alkyl cyanide (nitrile)'],
            ['AgCN (covalent)', 'Ag–C≡N (N-attack)', 'R–NC', 'Alkyl isocyanide'],
            ['KNO₂ (ionic)', 'O=N–O⁻ (O-attack)', 'R–O–N=O', 'Alkyl nitrite'],
            ['AgNO₂ (covalent)', 'Ag–O–N=O (N-attack)', 'R–NO₂', 'Nitroalkane'],
            ['R′COOAg', 'R′COO⁻', 'R′COOR', 'Ester'],
            ['LiAlH₄', 'H⁻', 'R–H', 'Alkane'],
            ['R′⁻M⁺', 'R′⁻', 'R–R′', 'Higher alkane']
          ]
        },
        { type: 'cq', id: 5 },
        { type: 'cq', id: 6 },
        { type: 'cq', id: 7 },
        { type: 'cq', id: 8 },
        { type: 'cq', id: 9 },
        { type: 'cq', id: 10 },
        { type: 'cq', id: 11 },
        { type: 'cq', id: 12 },
        { type: 'cq', id: 13 },
        { type: 'cq', id: 14 },
        { type: 'cq', id: 15 }
      ]
    },
    {
      id: 'sec-prep-alcohols',
      pdfPage: 'PDF pp. 5–6',
      title: 'Preparation of Haloalkanes from Alcohols',
      shortTitle: 'From Alcohols (HX, SOCl₂, PX)',
      blocks: [
        {
          type: 'bullets',
          title: 'A. Reaction with HX & Lucas Test (Rearrangement Possible)',
          items: [
            '<b>R–OH + HX &rarr; R–X + H<sub>2</sub>O</b> via carbocation intermediate (Step 1 is RDS; <b>rearrangement occurs</b> if a more stable R<sup>+</sup> is possible).',
            'Reactivity of HX: <b>HI &gt; HBr &gt; HCl &gt; HF</b>. Reactivity of alcohols: <b>3° &gt; 2° &gt; 1°</b> (benzyl/allyl fastest).',
            '<b>In-situ reagents:</b> HBr = NaBr + H<sub>2</sub>SO<sub>4</sub> or H<sub>3</sub>PO<sub>4</sub>; HI = NaI + <b>H<sub>3</sub>PO<sub>4</sub></b> (<i>NOT H<sub>2</sub>SO<sub>4</sub></i> because H<sub>2</sub>SO<sub>4</sub> oxidizes HI to I<sub>2</sub>!).',
            '<b>Lucas Test (conc. HCl + anhyd. ZnCl<sub>2</sub>):</b> <b>3° alcohol</b> &rarr; immediate turbidity · <b>2° alcohol</b> &rarr; turbidity in ~5 min · <b>1° alcohol</b> &rarr; no turbidity at room temp.'
          ]
        },
        { type: 'cq', id: 16 },
        { type: 'cq', id: 17 },
        {
          type: 'bullets',
          title: 'B. Without Rearrangement — SOCl₂ (Darzen’s), PCl₅, PCl₃ & Red P/X₂',
          items: [
            '<b>Darzen’s reaction (R–OH + SOCl<sub>2</sub> &rarr; R–Cl + SO<sub>2</sub>&uarr; + HCl&uarr;):</b> Best industrial method because both byproducts escape as gases, leaving <b>pure alkyl chloride</b>.',
            '<b>With PCl<sub>5</sub>:</b> R–OH + PCl<sub>5</sub> &rarr; R–Cl + <b>POCl<sub>3</sub></b> + HCl (1:1 stoichiometry).',
            '<b>With PCl<sub>3</sub> / Red P + X<sub>2</sub>:</b> 3 R–OH + PCl<sub>3</sub> &rarr; 3 R–Cl + <b>H<sub>3</sub>PO<sub>3</sub></b> (Red P + Br<sub>2</sub>/I<sub>2</sub> generates PBr<sub>3</sub>/PI<sub>3</sub> in situ).'
          ]
        },
        { type: 'formula', label: 'Darzen’s Stereochemistry — SNi vs Pyridine SN2 (PDF p. 5 Filled)', svg: 'halo_darzen_sni' },
        { type: 'cq', id: 18 },
        { type: 'cq', id: 19 },
        { type: 'cq', id: 20 }
      ]
    },
    {
      id: 'sec-prep-alkenes',
      pdfPage: 'PDF pp. 6–7',
      title: 'Photohalogenation & Addition to Alkenes',
      shortTitle: 'Halogenation & Alkenes',
      blocks: [
        {
          type: 'bullets',
          title: 'Free Radical Halogenation & Electrophilic Addition (PDF p. 6 Filled)',
          items: [
            '<b>Photohalogenation (Alkane + X<sub>2</sub> / h&nu;):</b> Free radical substitution. Bromination (Br<sub>2</sub>/h&nu;) is highly <b>selective (3° &gt; 2° &gt; 1°)</b>; chlorination is faster and less selective.',
            '<b>HX Addition to Alkenes:</b> Follows <b>Markovnikov’s rule</b> via carbocation (rearrangements possible). With <b>HBr + peroxide</b> (Kharasch effect), gives <b>anti-Markovnikov</b> product via free radical mechanism.',
            '<b>X<sub>2</sub> Addition (Br<sub>2</sub>/CCl<sub>4</sub>):</b> Anti-addition via cyclic halonium ion giving <b><i>trans</i>-vic-dihalide</b>. In H<sub>2</sub>O (Br<sub>2</sub>/H<sub>2</sub>O), gives a <b>halohydrin</b> (–OH on more substituted C).'
          ]
        },
        { type: 'cq', id: 21 },
        { type: 'cq', id: 22 },
        { type: 'cq', id: 23 }
      ]
    },
    {
      id: 'sec-exchange-ag',
      pdfPage: 'PDF pp. 7–8',
      title: 'Halogen Exchange & Ambident Nucleophiles',
      shortTitle: 'Finkelstein, Swarts & Ag⁺',
      blocks: [
        { type: 'formula', label: 'Finkelstein & Swarts Reactions (PDF pp. 7–8 Filled)', svg: 'halo_halogen_exchange' },
        { type: 'cq', id: 24 },
        { type: 'cq', id: 25 },
        { type: 'cq', id: 26 },
        { type: 'cq', id: 27 },
        { type: 'formula', label: 'Ambident Nucleophiles — Ionic (K⁺) vs Covalent (Ag⁺) (PDF p. 8 Filled)', svg: 'halo_ambident_ag' },
        { type: 'cq', id: 28 },
        { type: 'cq', id: 29 },
        { type: 'cq', id: 30 },
        { type: 'cq', id: 31 }
      ]
    },
    {
      id: 'sec-elim-metals',
      pdfPage: 'PDF pp. 9–10',
      title: 'Allylic Bromination, Elimination & Metals',
      shortTitle: 'NBS, Elimination & Metals',
      blocks: [
        {
          type: 'bullets',
          title: 'Elimination Reactions (Dehydrohalogenation — PDF p. 9 Filled)',
          items: [
            '<b>Reagents:</b> Alcoholic KOH (&Delta;) or NaOEt/EtOH promotes <b>E2 β-elimination</b> (anti-periplanar geometry) to give alkenes.',
            '<b>Zaitsev (Saytzeff) rule:</b> More substituted (or <b>conjugated</b>) alkene is the major product.',
            '<b>Bulky base</b> (<i>t</i>-BuOK) or poor LG (–F) shifts major product to the less-hindered <b>Hofmann alkene</b>.',
            '<b>Allylic substitution:</b> <b>NBS</b> (<i>N</i>-bromosuccinimide) or Cl<sub>2</sub>/high T / h&nu; selectively halogenates the <b>allylic / benzylic C–H</b> via radical resonance.'
          ]
        },
        { type: 'cq', id: 32 },
        { type: 'cq', id: 33 },
        { type: 'cq', id: 34 },
        { type: 'cq', id: 35 },
        { type: 'cq', id: 36 },
        { type: 'formula', label: 'Reactions with Metals — Wurtz Family & Grignard (PDF p. 9 Filled)', svg: 'halo_metals_summary' }
      ]
    },
    {
      id: 'sec-haloarene-prep',
      pdfPage: 'PDF pp. 10–13',
      title: 'Preparation of Haloarenes & Diazonium Salts',
      shortTitle: 'Haloarene Prep & BDC',
      blocks: [
        {
          type: 'bullets',
          title: 'Electrophilic Substitution & Diazonium Routes (PDF pp. 10–12 Filled)',
          items: [
            '<b>EAS Halogenation (X<sub>2</sub> / Fe or FeX<sub>3</sub>, dark):</b> Gives <i>o</i>- and <i>p</i>-halotoluenes cleanly. Iodination is <b>reversible</b> &rarr; requires oxidizing agent (<b>HNO<sub>3</sub> or HIO<sub>4</sub></b>) to destroy HI.',
            '<b>Sandmeyer reaction:</b> BDC (Ar–N<sub>2</sub><sup>+</sup>Cl<sup>&minus;</sup>) + <b>Cu<sub>2</sub>Cl<sub>2</sub>/HCl</b> &rarr; Ar–Cl · <b>Cu<sub>2</sub>Br<sub>2</sub>/HBr</b> &rarr; Ar–Br · <b>CuCN/KCN</b> &rarr; Ar–CN.',
            '<b>Gattermann reaction:</b> BDC + <b>Cu powder + HCl/HBr</b> &rarr; Ar–Cl / Ar–Br (lower yield than Sandmeyer).',
            '<b>Balz–Schiemann reaction:</b> BDC + <b>HBF<sub>4</sub></b> &rarr; Ar–N<sub>2</sub><sup>+</sup>BF<sub>4</sub><sup>&minus;</sup> &rarr; (&Delta;) <b>Ar–F</b> + BF<sub>3</sub> + N<sub>2</sub>&uarr;.',
            '<b>With KI:</b> BDC + <b>KI</b> (warm) &rarr; <b>Ar–I</b> + N<sub>2</sub>&uarr; + KCl (no copper catalyst needed!).'
          ]
        },
        {
          type: 'op',
          title: 'Diazotization Rule (273–278 K)',
          html: 'Aniline + NaNO<sub>2</sub> + HCl at <b>0–5 °C (273–278 K)</b> forms Benzene Diazonium Chloride (<b>BDC</b>). Above 5 °C / boiling with H<sub>2</sub>O it hydrolyzes to <b>phenol</b>; with <b>H<sub>3</sub>PO<sub>2</sub>/H<sub>2</sub>O</b> or EtOH it deaminates cleanly to <b>benzene</b>.'
        },
        { type: 'cq', id: 37 },
        { type: 'cq', id: 38 },
        { type: 'cq', id: 39 },
        { type: 'cq', id: 40 },
        { type: 'cq', id: 41 },
        { type: 'cq', id: 42 },
        { type: 'cq', id: 43 },
        { type: 'cq', id: 44 },
        { type: 'cq', id: 45 },
        { type: 'cq', id: 46 },
        { type: 'cq', id: 47 },
        { type: 'cq', id: 48 },
        { type: 'cq', id: 49 },
        { type: 'cq', id: 50 },
        { type: 'cq', id: 51 },
        { type: 'cq', id: 52 },
        { type: 'cq', id: 53 }
      ]
    },
    {
      id: 'sec-haloarene-eas',
      pdfPage: 'PDF pp. 14–17',
      title: 'Haloarenes: EAS & Why They Resist SN',
      shortTitle: 'Haloarene EAS & C–X',
      blocks: [
        { type: 'formula', label: 'Resonance in Chlorobenzene (PDF pp. 14 & 16 Filled)', svg: 'halo_aryl_res' },
        {
          type: 'bullets',
          title: 'Electrophilic Aromatic Substitution on Haloarenes (o, p-Directing but Deactivating!)',
          items: [
            '<b>Halogens are unique:</b> Strongly electron-withdrawing by <b>&minus;I</b> (deactivates ring overall), yet donate lone pair by <b>+M/+R</b> to direct electrophiles to <b><i>ortho</i> and <i>para</i></b> positions (<i>para</i> is major!).',
            '<b>Halogenation:</b> Cl<sub>2</sub> / anhyd. FeCl<sub>3</sub> &rarr; 1,4-dichlorobenzene (major) + 1,2-dichlorobenzene.',
            '<b>Nitration:</b> Conc. HNO<sub>3</sub> + conc. H<sub>2</sub>SO<sub>4</sub> &rarr; 1-chloro-4-nitrobenzene (major).',
            '<b>Sulphonation:</b> Conc. H<sub>2</sub>SO<sub>4</sub> / &Delta; &rarr; 4-chlorobenzenesulphonic acid (major).',
            '<b>Friedel–Crafts Alkylation / Acylation:</b> CH<sub>3</sub>Cl / anhyd. AlCl<sub>3</sub> &rarr; 4-chlorotoluene; CH<sub>3</sub>COCl / anhyd. AlCl<sub>3</sub> &rarr; 4-chloroacetophenone.'
          ]
        },
        {
          type: 'bullets',
          title: '4 Reasons Aryl Halides Do NOT Undergo Normal SN (PDF p. 16 Filled)',
          items: [
            '<b>1. Partial double bond character:</b> Resonance donates Cl lone pair into ring &rArr; shorter, stronger C–Cl bond (169 pm vs 178 pm in CH<sub>3</sub>Cl).',
            '<b>2. Instability of phenyl cation:</b> Self-ionization would give a highly unstable, non-resonance-stabilized phenyl cation (no SN1).',
            '<b>3. Hybridization:</b> <b><i>sp</i><sup>2</sup> carbon</b> is more electronegative (33% <i>s</i>-character) and holds the C–X bond tighter than <i>sp</i><sup>3</sup> carbon (25% <i>s</i>).',
            '<b>4. Electronic repulsion:</b> Approaching electron-rich nucleophile (Nu<sup>&minus;</sup>) is repelled by the π-electron cloud of the benzene ring.'
          ]
        },
        { type: 'cq', id: 54 },
        { type: 'cq', id: 55 },
        { type: 'cq', id: 56 },
        { type: 'cq', id: 57 },
        { type: 'cq', id: 58 },
        { type: 'cq', id: 59 },
        { type: 'cq', id: 60 },
        { type: 'cq', id: 61 }
      ]
    },
    {
      id: 'sec-arsn2',
      pdfPage: 'PDF pp. 17–18',
      title: 'Aromatic Nucleophilic Substitution (ArSN2)',
      shortTitle: 'Dow’s Process & ArSN2',
      blocks: [
        { type: 'formula', label: 'Dow’s Process & Nitrohalobenzene Conditions (PDF p. 17 Filled)', svg: 'halo_arsn2_order' },
        {
          type: 'bullets',
          title: 'BTS Points — Nitrohalobenzenes (ArSN2 / Meisenheimer Complex)',
          items: [
            '<b>2-step addition–elimination</b> via resonance-stabilized <b>carbanion (Meisenheimer complex)</b>; Step 1 (Nu<sup>&minus;</sup> attack) is the RDS.',
            '<b>Rate = k[nitrohalobenzene][OH<sup>&minus;</sup>]</b> &rArr; Order = 2, Molecularity = 2.',
            '<b>Effect of –NO<sub>2</sub>:</b> Only <b><i>o</i>- and <i>p</i>-NO<sub>2</sub></b> stabilize the negative charge by resonance (3-NO<sub>2</sub> &gt; 2-NO<sub>2</sub> &gt; 1-NO<sub>2</sub>; <b><i>m</i>-NO<sub>2</sub> is much slower</b>!).',
            '<b>Halogen order in ArSN2 (OP Exception!):</b> <b>Ar–F &gt;&gt; Ar–Cl &gt; Ar–Br &gt; Ar–I</b>! Because Step 1 (nucleophilic attack) is RDS — most electronegative <b>–F</b> creates the largest δ+ on ipso carbon and stabilizes the carbanion best.'
          ]
        },
        { type: 'cq', id: 62 },
        { type: 'cq', id: 63 }
      ]
    },
    {
      id: 'sec-polyhalogen',
      pdfPage: 'PDF pp. 18–19',
      title: 'Polyhalogen Compounds & Uses',
      shortTitle: 'Polyhalogen Compounds',
      blocks: [
        {
          type: 'table',
          title: 'Important Polyhalogen Compounds — NCERT & JEE Mains (PDF p. 18)',
          headers: ['Compound', 'Formula', 'Key Uses', 'Hazards / Key Fact'],
          rows: [
            ['Dichloromethane', 'CH₂Cl₂', 'Paint removers, aerosols, drug manufacturing', 'CNS damage, dizziness, burns cornea'],
            ['Chloroform', 'CHCl₃', 'Solvent, Freon R-22, surgical anaesthetic', 'Oxidizes in air/light → toxic Phosgene (COCl₂); stored in dark sealed bottles'],
            ['Iodoform', 'CHI₃', 'Antiseptic', 'Antiseptic action due to liberated free I₂'],
            ['Carbon tetrachloride', 'CCl₄', 'Refrigerants, CFCs, degreasing, fire extinguisher', 'Liver cancer, ozone depletion'],
            ['Freons (CFCs)', 'CCl₂F₂ (F-12)', 'Aerosol propellants, AC & refrigeration', 'Stratospheric Cl• radicals destroy O₃'],
            ['DDT', 'p,p′-dichlorodiphenyltrichloroethane', 'First chlorinated organic insecticide (malaria/typhus)', 'Non-biodegradable, bioaccumulates'],
            ['Gammaxene (BHC)', 'C₆H₆Cl₆', 'Pesticide', '6 Cl atoms (Chloral & Chloropicrin have 3 Cl)']
          ]
        },
        { type: 'cq', id: 64 },
        { type: 'cq', id: 65 }
      ]
    },
    {
      id: 'sec-physical',
      pdfPage: 'PDF pp. 19–21',
      title: 'Physical Properties & Bond Parameters',
      shortTitle: 'Physical Properties',
      blocks: [
        {
          type: 'bullets',
          title: 'Boiling Point, Melting Point, Density & Solubility (PDF p. 19 Filled)',
          items: [
            '<b>Boiling Point:</b> Increases with molecular mass (<b>R–I &gt; R–Br &gt; R–Cl &gt; R–F</b>) and chain length; <b>decreases with branching</b> (smaller surface area &rarr; weaker van der Waals).',
            '<b>Melting Point (Dihalobenzenes):</b> <b><i>para</i> &gt;&gt; <i>ortho</i> &gt; <i>meta</i></b> due to tight crystal packing of the symmetrical <i>para</i> isomer. (Boiling point order: <i>o</i> &gt; <i>p</i> &gt; <i>m</i>.)',
            '<b>Density:</b> Increases with number &amp; atomic mass of halogens (CHCl<sub>3</sub>, CCl<sub>4</sub>, RI, RBr are denser than water).',
            '<b>Solubility:</b> Polar yet <b>almost insoluble in water</b> (cannot form strong H-bonds with water to break water–water H-bonds). Soluble in organic solvents.'
          ]
        },
        {
          type: 'table',
          title: 'C–X Bond Parameters for CH₃–X (PDF p. 19)',
          headers: ['Bond', 'Bond Length (pm)', 'Bond Enthalpy (kJ/mol)', 'Dipole Moment (Debye)'],
          rows: [
            ['CH₃–F', '139', '452', '1.847'],
            ['CH₃–Cl', '178', '351', '1.860  (HIGHEST!)'],
            ['CH₃–Br', '193', '293', '1.830'],
            ['CH₃–I', '214', '234', '1.636']
          ]
        },
        {
          type: 'op',
          title: 'OP Dipole Moment Exception',
          html: '<b>CH<sub>3</sub>Cl &gt; CH<sub>3</sub>F &gt; CH<sub>3</sub>Br &gt; CH<sub>3</sub>I</b> — even though F is more electronegative, the much <b>shorter C–F bond length (139 pm vs 178 pm)</b> makes <i>q &times; d</i> slightly smaller than CH<sub>3</sub>Cl (1.847 D vs 1.860 D)!'
        },
        { type: 'cq', id: 66 },
        { type: 'cq', id: 67 },
        { type: 'cq', id: 68 },
        { type: 'cq', id: 69 },
        { type: 'cq', id: 70 },
        { type: 'cq', id: 71 },
        { type: 'cq', id: 72 },
        { type: 'cq', id: 73 },
        { type: 'cq', id: 74 },
        { type: 'cq', id: 75 },
        { type: 'cq', id: 76 }
      ]
    },
    {
      id: 'sec-self-assessment',
      pdfPage: 'PDF pp. 22–24',
      title: 'Self Assessment — 45 Fill-the-Box Drills',
      shortTitle: '45 Reaction Drills',
      blocks: [
        {
          type: 'images',
          title: 'Fill the Box — Reactions 1 to 22 (PDF p. 22)',
          items: [
            { src: 'assets/ch05/v_p23_sa_left.png', caption: 'Drills 1–12: Alcohols, Alkenes & Free Radical Halogenation' },
            { src: 'assets/ch05/v_p23_sa_right.png', caption: 'Drills 13–22: Finkelstein, Swarts, NBS & Hydrolysis' }
          ]
        },
        {
          type: 'images',
          title: 'Fill the Box — Reactions 23 to 45 (PDF p. 23)',
          items: [
            { src: 'assets/ch05/v_p24_sa_left.png', caption: 'Drills 23–35: Ambident Nu, Elimination, Wurtz, Grignard & Dow' },
            { src: 'assets/ch05/v_p24_sa_right.png', caption: 'Drills 36–45: Sandmeyer, KI, Balz–Schiemann, EAS & Ullmann' }
          ]
        },
        {
          type: 'drills',
          title: 'Answer Key — Hints & Solutions for Drills 1–45 (PDF p. 24)',
          items: [
            {
              prompt: 'Reveal the complete PDF answer sheet for all 45 reaction boxes:',
              answer: 'Compare your filled reactions against the official key below:',
              img: null
            }
          ]
        },
        {
          type: 'images',
          items: [
            { src: 'assets/ch05/v_p25_sa_sol.png', caption: 'Official Hints & Solutions (Drills 1–45, PDF p. 24)' }
          ]
        }
      ]
    }
  ],
  conceptQuestions: [
    {
      id: 1, tag: 'JEE Mains 2026',
      question: 'Given below are four compounds:<br>(a) <i>n</i>-propyl chloride &nbsp; (b) <i>iso</i>-propyl chloride &nbsp; (c) <i>sec</i>-butyl chloride &nbsp; (d) <i>neo</i>-pentyl chloride.<br>Percentage of carbon in the one which exhibits <b>optical isomerism</b> is:',
      options: [{ text: '56' }, { text: '52' }, { text: '40' }, { text: '46' }],
      answer: 1,
      explanation: 'Only <b>(c) <i>sec</i>-butyl chloride</b> (CH<sub>3</sub>–CH(Cl)–CH<sub>2</sub>CH<sub>3</sub>, C<sub>4</sub>H<sub>9</sub>Cl) has a chiral carbon! Molar mass = 48 + 9 + 35.5 = 92.5 g/mol &rArr; %C = (48 / 92.5) &times; 100 &approx; <b>51.9% &approx; 52%</b>.'
    },
    {
      id: 2, tag: 'JEE Mains 2026',
      question: 'Match List-I with List-II:<table class="mini-table"><tr><th>List-I (Chloro derivative)</th><th>List-II (Example)</th></tr><tr><td>A. Vinyl chloride</td><td>I. CH<sub>2</sub>=CH–CH<sub>2</sub>Cl</td></tr><tr><td>B. Benzyl chloride</td><td>II. CH<sub>3</sub>–CH(Cl)CH<sub>3</sub></td></tr><tr><td>C. Alkyl chloride</td><td>III. CH<sub>2</sub>=CHCl</td></tr><tr><td>D. Allyl chloride</td><td>IV. C<sub>6</sub>H<sub>5</sub>–CH<sub>2</sub>Cl</td></tr></table>',
      options: [{ text: 'A-III, B-IV, C-II, D-I' }, { text: 'A-IV, B-I, C-III, D-II' }, { text: 'A-III, B-IV, C-I, D-II' }, { text: 'A-I, B-II, C-IV, D-III' }],
      answer: 0,
      explanation: 'Vinyl = CH<sub>2</sub>=CHCl (<b>III</b>) · Benzyl = PhCH<sub>2</sub>Cl (<b>IV</b>) · Alkyl = CH<sub>3</sub>CH(Cl)CH<sub>3</sub> (<b>II</b>) · Allyl = CH<sub>2</sub>=CHCH<sub>2</sub>Cl (<b>I</b>).'
    },
    {
      id: 3, tag: 'JEE Mains 2024',
      question: 'Example of a <b>vinylic halide</b> is:',
      options: [
        { img: 'assets/ch05/p02_02.png' },
        { img: 'assets/ch05/p02_03.png' },
        { img: 'assets/ch05/p02_04.png' },
        { img: 'assets/ch05/p02_05.png' }
      ],
      answer: 0,
      explanation: 'In <b>(1)</b>, halogen X is bonded <b>directly to an <i>sp</i><sup>2</sup> carbon</b> of an alkene double bond = vinylic halide! (2) and (4) are allylic; (3) is aryl.'
    },
    {
      id: 4, tag: 'NEET 2023',
      question: 'The given compound is an example of:',
      img: 'assets/ch05/p02_06.png',
      options: [{ text: 'Vinylic halide' }, { text: 'Benzylic halide' }, { text: 'Aryl halide' }, { text: 'Allylic halide' }],
      answer: 3,
      explanation: 'Halogen X is attached to an <b><i>sp</i><sup>3</sup> carbon immediately adjacent to a C=C bond</b> &rarr; <b>allylic halide</b>.'
    },
    {
      id: 5, tag: 'JEE Mains 2026',
      question: '<b>Statement (I):</b> Benzyl chloride reacts faster in S<sub>N</sub>1 mechanism than ethyl chloride.<br><b>Statement (II):</b> Ethyl carbocation intermediate is less stabilized by hyperconjugation than benzyl carbocation by resonance.',
      lockOptionOrder: true,
      options: [
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Statement I is false, but Statement II is true.' }
      ],
      answer: 0,
      explanation: 'Benzyl carbocation (PhCH<sub>2</sub><sup>+</sup>) is resonance-stabilized across the ring, far more stable than ethyl cation (only 3 α-H hyperconjugation) &rArr; faster S<sub>N</sub>1!'
    },
    {
      id: 6, tag: 'JEE Mains 2025',
      question: 'Which among the following halides will generate the <b>most stable carbocation</b> in nucleophilic substitution?',
      options: [
        { img: 'assets/ch05/p04_02.png' },
        { img: 'assets/ch05/p04_03.png' },
        { img: 'assets/ch05/p04_04.png' },
        { img: 'assets/ch05/p04_05.png' }
      ],
      answer: 0,
      explanation: '<b>Triphenylmethyl bromide (Ph<sub>3</sub>C–Br)</b> generates the trityl carbocation (Ph<sub>3</sub>C<sup>+</sup>), stabilized by resonance over <b>three benzene rings</b>!'
    },
    {
      id: 7, tag: 'JEE Mains 2024',
      question: 'Which among the following compounds will undergo <b>fastest S<sub>N</sub>2 reaction</b>?',
      options: [
        { img: 'assets/ch05/p04_06.png' },
        { img: 'assets/ch05/p04_07.png' },
        { img: 'assets/ch05/p04_08.png' },
        { img: 'assets/ch05/p04_09.png' }
      ],
      answer: 2,
      explanation: '<b>(3) (Bromomethyl)cyclobutane</b> is a <b>1° halide</b> with minimal steric hindrance around the α-carbon. (1) and (2) are 3°, (4) is 2°.'
    },
    {
      id: 8, tag: 'NEET 2016',
      question: 'Consider the reaction: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br + NaCN &rarr; CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CN + NaBr. This reaction will be the <b>fastest in</b>:',
      options: [{ text: 'DMF' }, { text: 'Water' }, { text: 'Ethanol' }, { text: 'Methanol' }],
      answer: 0,
      explanation: 'It is an <b>S<sub>N</sub>2</b> reaction &rArr; fastest in a <b>polar aprotic solvent (PAS)</b> like <b>DMF</b>, which leaves CN<sup>&minus;</sup> naked and unsolvated.'
    },
    {
      id: 9, tag: 'JEE Mains 2025',
      question: 'The ascending order of relative rate of <b>solvolysis</b> of the following compounds is:',
      img: 'assets/ch05/p04_10.png',
      options: [
        { text: '(C) < (D) < (B) < (A)' },
        { text: '(D) < (A) < (B) < (C)' },
        { text: '(D) < (B) < (A) < (C)' },
        { text: '(C) < (B) < (A) < (D)' }
      ],
      answer: 1,
      explanation: 'Carbocation stability order: <b>D</b> (2° alkyl) &lt; <b>A</b> (3° alkyl) &lt; <b>B</b> (2° benzylic, resonance) &lt; <b>C</b> (dibenzylic Ph<sub>2</sub>CH<sup>+</sup>, 2 rings resonance).'
    },
    {
      id: 10, tag: 'JEE Mains 2026',
      question: 'The correct order of rate for CH<sub>3</sub>Br + Nu<sup>&minus;</sup> &rarr; CH<sub>3</sub>Nu + Br<sup>&minus;</sup> with respect to nucleophiles is:',
      options: [
        { text: 'CH₃COO⁻ > PhO⁻ > ⁻OH > ClO₄⁻' },
        { text: 'ClO₄⁻ > CH₃COO⁻ > ⁻OH > PhO⁻' },
        { text: 'PhO⁻ > ⁻OH > CH₃COO⁻ > ClO₄⁻' },
        { text: '⁻OH > PhO⁻ > CH₃COO⁻ > ClO₄⁻' }
      ],
      answer: 3,
      explanation: 'All are O-donor nucleophiles &rArr; nucleophilicity parallels basicity (less resonance delocalization = stronger Nu): <b><sup>&minus;</sup>OH &gt; PhO<sup>&minus;</sup> &gt; CH<sub>3</sub>COO<sup>&minus;</sup> &gt; ClO<sub>4</sub><sup>&minus;</sup></b>.'
    },
    {
      id: 11, tag: 'JEE Mains 2026',
      question: 'The correct order of reactivity of the following benzyl halides towards reaction with KCN is:',
      img: 'assets/ch05/v_p05_benzyl_kcn.png',
      options: [
        { text: 'a > b > c > d' },
        { text: 'a > b > d > c' },
        { text: 'b > a > d > c' },
        { text: 'b > a > c > d' }
      ],
      answer: 2,
      explanation: 'Benzylic C–Br cleavage builds δ+ at the benzylic carbon. Electron-donating groups accelerate (<b>b: p-NH<sub>2</sub> &gt; a: p-OH</b>); withdrawing groups decelerate (<b>d: m-NO<sub>2</sub> [only &minus;I] &gt; c: p-NO<sub>2</sub> [&minus;M &amp; &minus;I]</b>) &rArr; <b>b &gt; a &gt; d &gt; c</b>.'
    },
    {
      id: 12, tag: 'JEE Mains 2026',
      question: 'The correct order of rate of reaction of the following reactants by <b>S<sub>N</sub>1</b> mechanism is (Structures I and II are rigid):',
      img: 'assets/ch05/v_p05_sn1_rigid.png',
      options: [
        { text: 'III < I < II < IV' },
        { text: 'IV < III < II < I' },
        { text: 'I < II < III < IV' },
        { text: 'II < I < III < IV' }
      ],
      answer: 3,
      explanation: 'Rigid bridgehead carbocations cannot flatten (Bredt’s rule). Smaller bicyclo[2.2.1] (<b>II</b>) is more strained/slower than bicyclo[2.2.2] (<b>I</b>). Planar <b>III</b> (<i>t</i>-Bu) &lt; trityl <b>IV</b> (3-ring resonance) &rArr; <b>II &lt; I &lt; III &lt; IV</b>.'
    },
    {
      id: 13, tag: 'JEE Mains 2026',
      question: '<b>Statement I:</b> ‘C–Cl’ bond is stronger in CH<sub>2</sub>=CH–Cl than CH<sub>3</sub>–CH<sub>2</sub>–Cl.<br><b>Statement II:</b> The given optically active molecule on hydrolysis gives a solution that can rotate plane polarized light.',
      img: 'assets/ch05/v_p05_chiral_cl.png',
      lockOptionOrder: true,
      options: [
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Statement I is false, but Statement II is true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is true, but Statement II is false.' }
      ],
      answer: 0,
      explanation: '<b>I is true:</b> Partial double bond + <i>sp</i><sup>2</sup> C strengthens C–Cl in vinyl chloride.<br><b>II is true:</b> S<sub>N</sub>1 hydrolysis gives <b>incomplete racemization</b> (inversion slightly &gt; retention), so the mixture remains optically active!'
    },
    {
      id: 14, tag: 'NEET 2025',
      question: '<b>Reason (R):</b> Iodine is a better leaving group because of its large size. Read Assertion (A) below:',
      img: 'assets/ch05/v_p05_assert_ic.png',
      lockOptionOrder: true,
      options: [
        { text: 'Both A and R are true, and R is the correct explanation of A.' },
        { text: 'Both A and R are true, but R is not the correct explanation of A.' },
        { text: 'A is true but R is false.' },
        { text: 'A is false but R is true.' }
      ],
      answer: 0,
      explanation: '1-Iodopentane reacts faster than 1-chloropentane in S<sub>N</sub>2 because the larger iodine atom gives a weaker C–I bond and more stable I<sup>&minus;</sup> leaving group.'
    },
    {
      id: 15, tag: 'JEE Mains 2025',
      question: '<b>Statement I:</b> CH<sub>3</sub>OCH<sub>2</sub>Cl will undergo S<sub>N</sub>1 reaction though it is a primary halide.<br><b>Statement II:</b> Neopentyl chloride (shown below) will not undergo S<sub>N</sub>2 reaction very easily though it is a primary halide.',
      img: 'assets/ch05/p06_04.png',
      lockOptionOrder: true,
      options: [
        { text: 'Both Statement I and Statement II are correct.' },
        { text: 'Both Statement I and Statement II are incorrect.' },
        { text: 'Statement I is correct but Statement II is incorrect.' },
        { text: 'Statement I is incorrect but Statement II is correct.' }
      ],
      answer: 0,
      explanation: '<b>I is correct:</b> CH<sub>3</sub>OCH<sub>2</sub><sup>+</sup> is powerfully stabilized by oxygen lone-pair back-bonding (CH<sub>3</sub>O<sup>+</sup>=CH<sub>2</sub>).<br><b>II is correct:</b> β-<i>tert</i>-butyl branching blocks backside S<sub>N</sub>2 attack.'
    },
    {
      id: 16, tag: 'NCERT Exemplar',
      question: 'Order of reactivity of alcohols with halogen acids (HX):<br>(A) CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH &nbsp; (B) <i>sec</i>-butyl alcohol &nbsp; (C) <i>tert</i>-pentyl alcohol',
      img: 'assets/ch05/p06_03.png',
      options: [
        { text: '(A) > (B) > (C)' },
        { text: '(C) > (B) > (A)' },
        { text: '(B) > (A) > (C)' },
        { text: '(A) > (C) > (B)' }
      ],
      answer: 1,
      explanation: 'Carbocation stability controls reactivity with HX: <b>3° (C) &gt; 2° (B) &gt; 1° (A)</b>.'
    },
    {
      id: 17, tag: 'NEET 2024',
      question: 'Which one of the following alcohols reacts <b>instantaneously with Lucas’s reagent</b>?',
      options: [
        { img: 'assets/ch05/p06_05.png' },
        { text: 'CH₃–CH₂–CH₂–CH₂OH' },
        { img: 'assets/ch05/p06_06.png' },
        { img: 'assets/ch05/p06_07.png' }
      ],
      answer: 2,
      explanation: '<b><i>tert</i>-Butyl alcohol (3°)</b> reacts instantaneously with conc. HCl + anhyd. ZnCl<sub>2</sub> to form insoluble <i>t</i>-butyl chloride turbidity.'
    },
    {
      id: 18, tag: 'AIIMS 2002',
      question: 'The reaction shown below is known as:',
      img: 'assets/ch05/p07_02.png',
      options: [
        { text: 'Kharasch effect' },
        { text: 'Williamson’s synthesis' },
        { text: 'Darzen’s procedure' },
        { text: 'None of these' }
      ],
      answer: 2,
      explanation: 'R–OH + SOCl<sub>2</sub> &rarr; R–Cl + SO<sub>2</sub>&uarr; + HCl&uarr; (in pyridine) is <b>Darzen’s procedure</b>.'
    },
    {
      id: 19, tag: 'NEET 2024',
      question: 'Products A and B in the reactions below are respectively:<br>3ROH + PCl<sub>3</sub> &rarr; 3RCl + A<br>ROH + PCl<sub>5</sub> &rarr; RCl + HCl + B',
      options: [
        { text: 'H₃PO₄ and POCl₃' },
        { text: 'H₃PO₃ and POCl₃' },
        { text: 'POCl₃ and H₃PO₃' },
        { text: 'POCl₃ and H₃PO₄' }
      ],
      answer: 1,
      explanation: 'With PCl<sub>3</sub>, the byproduct is phosphorous acid (<b>H<sub>3</sub>PO<sub>3</sub></b>). With PCl<sub>5</sub>, it is phosphoryl chloride (<b>POCl<sub>3</sub></b>).'
    },
    {
      id: 20, tag: 'NCERT Exemplar',
      question: '<b>Assertion:</b> Phosphorus chlorides (tri and penta) are preferred over thionyl chloride for preparing alkyl chlorides from alcohols.<br><b>Reason:</b> Phosphorus chlorides give pure alkyl halides.',
      lockOptionOrder: true,
      options: [
        { text: 'Both A and R are correct and R explains A.' },
        { text: 'Both A and R are wrong statements.' },
        { text: 'A is correct, but R is wrong.' },
        { text: 'A is wrong, but R is correct.' }
      ],
      answer: 1,
      explanation: '<b>Thionyl chloride (SOCl<sub>2</sub>)</b> is preferred because SO<sub>2</sub> and HCl are gases that escape, yielding pure R–Cl (unlike liquid/solid POCl<sub>3</sub> or H<sub>3</sub>PO<sub>3</sub>).'
    },
    {
      id: 21, tag: 'JEE Mains 2025',
      question: 'When <b><i>sec</i>-butyl cyclohexane</b> reacts with Br<sub>2</sub> in sunlight, the major product is:',
      options: [
        { img: 'assets/ch05/p08_02.png' },
        { img: 'assets/ch05/p08_06.png' },
        { img: 'assets/ch05/p08_07.png' },
        { img: 'assets/ch05/p08_08.png' }
      ],
      answer: 1,
      explanation: 'Free radical bromination is highly selective for the <b>most stable 3° radical</b>. The side-chain 3° radical (<b>2</b>) has <b>6 α-H</b> (more hyperconjugation!) vs 5 α-H for the ring 3° radical (1).'
    },
    {
      id: 22, tag: 'JEE Mains 2025',
      question: 'Which one among the four molecules P, Q, R, and S reacts with <b>HBr(aq.) at the fastest rate</b>?',
      img: 'assets/ch05/p08_09.png',
      options: [{ text: 'P' }, { text: 'R' }, { text: 'S' }, { text: 'Q' }],
      answer: 3,
      explanation: '<b>Q</b> is a cyclic <b>enol ether</b>! Protonating its double bond creates a carbocation right next to oxygen — powerfully resonance-stabilized as an <b>oxonium ion</b> (octet complete!).'
    },
    {
      id: 23, tag: 'NCERT Exemplar',
      question: 'What is ‘A’ in the following reaction?',
      img: 'assets/ch05/p08_10.png',
      options: [
        { img: 'assets/ch05/p08_11.png' },
        { img: 'assets/ch05/p08_12.png' },
        { img: 'assets/ch05/p08_13.png' },
        { img: 'assets/ch05/p08_03.png' }
      ],
      answer: 2,
      explanation: 'Direct HCl addition obeys <b>Markovnikov’s rule</b> giving the 2° carbocation (PhCH<sub>2</sub>–CH<sup>+</sup>–CH<sub>3</sub>) &rarr; <b>1-phenyl-2-chloropropane</b> (3). (No 1,2-hydride shift here in the NCERT Exemplar key; wait: in pure theory rearrangement gives benzylic (4), so note NCERT Exemplar accepts (3)!)'
    },
    {
      id: 24, tag: 'NCERT Exemplar',
      question: 'Which of the following is a <b>halogen exchange reaction</b>?',
      options: [
        { text: 'R–X + NaI → R–I + NaX' },
        { img: 'assets/ch05/p08_04.png' },
        { text: 'R–OH + HX (ZnCl₂) → R–X + H₂O' },
        { img: 'assets/ch05/p08_05.png' }
      ],
      answer: 0,
      explanation: '<b>R–X + NaI &rarr; R–I + NaX</b> (Finkelstein reaction) directly swaps one halogen for another.'
    },
    {
      id: 25, tag: 'Practice',
      question: 'Which reagent is used in the <b>Finkelstein reaction</b>?',
      options: [{ text: 'NaI in dry acetone' }, { text: 'CCl₄' }, { text: 'HCl, ZnCl₂' }, { text: 'HBr' }],
      answer: 0,
      explanation: '<b>NaI in dry acetone</b> drives the equilibrium forward because NaCl/NaBr precipitate out of acetone while NaI remains soluble.'
    },
    {
      id: 26, tag: 'AIIMS 2017',
      question: 'The synthesis of <b>alkyl fluorides</b> is best accomplished by:',
      options: [
        { text: 'Finkelstein reaction' },
        { text: 'Swarts reaction' },
        { text: 'Free radical fluorination' },
        { text: 'Sandmeyer’s reaction' }
      ],
      answer: 1,
      explanation: '<b>Swarts reaction</b> (R–Cl/Br + AgF / Hg<sub>2</sub>F<sub>2</sub> / CoF<sub>2</sub> / SbF<sub>3</sub> &rarr; R–F) safely and cleanly makes alkyl fluorides.'
    },
    {
      id: 27, tag: 'NCERT Exemplar',
      question: 'Alkyl fluorides are synthesized by heating an alkyl chloride/bromide in the presence of ______ or ______.',
      options: [{ text: 'CaF₂' }, { text: 'CoF₂' }, { text: 'Hg₂F₂' }, { text: 'Both (2) & (3)' }],
      answer: 3,
      explanation: 'Swarts reagents include metallic fluorides such as <b>AgF, Hg<sub>2</sub>F<sub>2</sub>, CoF<sub>2</sub>, and SbF<sub>3</sub></b>.'
    },
    {
      id: 28, tag: 'JEE Mains 2025',
      question: 'The major product formed in the following reaction is:',
      img: 'assets/ch05/p09_02.png',
      options: [
        { img: 'assets/ch05/p09_05.png' },
        { img: 'assets/ch05/p09_06.png' },
        { img: 'assets/ch05/p09_07.png' },
        { img: 'assets/ch05/p09_08.png' }
      ],
      answer: 2,
      explanation: 'Aryl –Br and –I are completely inert to substitution. Only benzylic –Cl reacts with covalent <b>AgCN</b> to yield the <b>isocyanide (–NC)</b>!'
    },
    {
      id: 29, tag: 'JEE Mains 2025',
      question: 'Identify the final major product [B] in the following sequence:',
      img: 'assets/ch05/p09_09.png',
      options: [
        { img: 'assets/ch05/p09_10.png' },
        { img: 'assets/ch05/p09_11.png' },
        { img: 'assets/ch05/p09_12.png' },
        { img: 'assets/ch05/p09_03.png' }
      ],
      answer: 1,
      explanation: 'HCl adds across the alkene to form the stable <b>benzylic chloride (A)</b>. Subsequent reaction with covalent <b>AgCN</b> gives the <b>benzylic isocyanide (–NC)</b> in (2).'
    },
    {
      id: 30, tag: 'JEE Mains 2025',
      question: 'The products A and B in the reactions below are respectively:',
      img: 'assets/ch05/p09_04.png',
      options: [
        { text: 'CH₃CH₂CH₂NO₂, CH₃CH₂CH₂CN' },
        { text: 'CH₃CH₂CH₂ONO, CH₃CH₂CH₂CN' },
        { text: 'CH₃CH₂CH₂ONO, CH₃CH₂CH₂NC' },
        { text: 'CH₃CH₂CH₂NO₂, CH₃CH₂CH₂NC' }
      ],
      answer: 3,
      explanation: 'Covalent <b>AgNO<sub>2</sub></b> attacks via nitrogen &rarr; <b>R–NO<sub>2</sub> (A)</b>; covalent <b>AgCN</b> attacks via nitrogen &rarr; <b>R–NC (B)</b>.'
    },
    {
      id: 31, tag: 'JEE Mains 2024',
      question: '<b>Statement I:</b> High concentration of strong nucleophilic reagent with secondary alkyl halides (non-bulky) follows S<sub>N</sub>2.<br><b>Statement II:</b> A secondary alkyl halide treated with a large excess of ethanol follows S<sub>N</sub>1.',
      lockOptionOrder: true,
      options: [
        { text: 'Statement I is true but Statement II is false.' },
        { text: 'Statement I is false but Statement II is true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Both Statement I and Statement II are true.' }
      ],
      answer: 3,
      explanation: '2° halides sit on the borderline: strong Nu<sup>&minus;</sup> drives <b>S<sub>N</sub>2</b>; weak nucleophile / polar protic solvolysis (excess EtOH) drives <b>S<sub>N</sub>1</b>!'
    },
    {
      id: 32, tag: 'JEE Mains 2024',
      question: 'Identify Product A (with Cl<sub>2</sub> / h&nu;) and Product B (with Cl<sub>2</sub> / CCl<sub>4</sub>) for cyclohexene:',
      options: [
        { img: 'assets/ch05/p10_02.png' },
        { img: 'assets/ch05/p10_03.png' },
        { img: 'assets/ch05/p10_04.png' },
        { img: 'assets/ch05/p10_05.png' }
      ],
      answer: 3,
      explanation: 'Cl<sub>2</sub>/<b>h&nu;</b> gives allylic free-radical substitution (<b>A</b>); Cl<sub>2</sub>/<b>CCl<sub>4</sub></b> gives electrophilic anti-addition to 1,2-dichlorocyclohexane (<b>B</b>)!'
    },
    {
      id: 33, tag: 'Practice',
      question: '3-Methylcyclohex-1-ene reacts with <b>NBS</b>. Which option corresponds to the expected allylic bromination product?',
      img: 'assets/ch05/p10_06.png',
      options: [
        { img: 'assets/ch05/p10_07.png' },
        { img: 'assets/ch05/p10_08.png' },
        { img: 'assets/ch05/p10_09.png' },
        { text: 'All of these' }
      ],
      answer: 2,
      explanation: 'NBS targets the <b>3° allylic radical</b>, which resonates to the terminal allylic carbon yielding the more substituted alkene (1-methylcyclohexene skeleton — <i>PDF key picks (3); note true allylic major product is 3-bromo-1-methylcyclohex-1-ene</i>).'
    },
    {
      id: 34, tag: 'JEE Mains 2025',
      question: 'The major product of the following double elimination reaction is:',
      img: 'assets/ch05/p10_10.png',
      options: [
        { text: '6-Phenylhepta-2,4-diene' },
        { text: '2-Phenylhepta-2,5-diene' },
        { text: '6-Phenylhepta-3,5-diene' },
        { text: '2-Phenylhepta-2,4-diene' }
      ],
      answer: 3,
      explanation: 'Excess alc. KOH eliminates 2 HBr to give the <b>most conjugated diene</b> extending into the benzene ring: <b>2-phenylhepta-2,4-diene</b>.'
    },
    {
      id: 35, tag: 'JEE Mains 2024',
      question: 'What is product (C)?<br>CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–Br &rarr; [KOH(alc), &Delta;] A &rarr; [HBr] B &rarr; [KOH(aq), &Delta;] C',
      options: [{ text: 'Propan-1-ol' }, { text: 'Propene' }, { text: 'Propyne' }, { text: 'Propan-2-ol' }],
      answer: 3,
      explanation: 'A = Propene &rarr; B = 2-bromopropane (Markovnikov) &rarr; C = <b>propan-2-ol</b> (aq. KOH substitution).'
    },
    {
      id: 36, tag: 'NEET 2024',
      question: 'Major products A and B formed in the sequence below are:',
      img: 'assets/ch05/p11_02.png',
      options: [
        { img: 'assets/ch05/p11_03.png' },
        { img: 'assets/ch05/p11_04.png' },
        { img: 'assets/ch05/p11_05.png' },
        { img: 'assets/ch05/p11_06.png' }
      ],
      answer: 2,
      explanation: 'PBr<sub>3</sub> converts –OH &rarr; –Br (no rearrangement: <b>A</b>). Alc. KOH / &Delta; gives the more-substituted Saytzeff alkene <b>1-methylcyclohexene (B)</b>.'
    },
    {
      id: 37, tag: 'Practice',
      question: 'On treatment of toluene with Cl<sub>2</sub> in the presence of Fe (dark), the product formed is:',
      options: [
        { text: 'o- and p-chlorotoluene' },
        { text: 'Benzyl chloride' },
        { text: 'm-chlorotoluene' },
        { text: 'Only p-chlorotoluene' }
      ],
      answer: 0,
      explanation: 'Dark + Lewis acid (Fe/FeCl<sub>3</sub>) triggers electrophilic ring substitution directed <i>o/p</i> by –CH<sub>3</sub>.'
    },
    {
      id: 38, tag: 'JEE Mains 2026',
      question: 'Which of the following reactions is <b>NOT correctly represented</b>?<br>(1) Toluene + Br<sub>2</sub>/h&nu; &rarr; Benzyl bromide<br>(2) 3-Methylcyclohexene + Br<sub>2</sub>/h&nu; &rarr; side-chain –CH<sub>2</sub>Br<br>(3) BDC + Cu<sub>2</sub>Br<sub>2</sub>/HBr &rarr; Bromobenzene<br>(4) Toluene + Br<sub>2</sub>/Fe, dark &rarr; o- &amp; p-bromotoluenes',
      options: [{ text: '(1)' }, { text: '(2)' }, { text: '(3)' }, { text: '(4)' }],
      answer: 1,
      explanation: '<b>(2) is incorrect:</b> Free-radical bromination of an alkene-ring methyl requires NBS at the allylic ring site (not direct methyl substitution with Br<sub>2</sub>/h&nu;, which adds across C=C).'
    },
    {
      id: 39, tag: 'JEE Mains 2024',
      question: 'Product A formed in the following Sandmeyer reaction is:',
      img: 'assets/ch05/p12_07.png',
      options: [
        { img: 'assets/ch05/p12_08.png' },
        { img: 'assets/ch05/p12_09.png' },
        { img: 'assets/ch05/p12_10.png' },
        { img: 'assets/ch05/p12_11.png' }
      ],
      answer: 2,
      explanation: 'Aniline &rarr; BDC &rarr; Cu<sub>2</sub>Cl<sub>2</sub> gives <b>chlorobenzene (3)</b>.'
    },
    {
      id: 40, tag: 'JEE Mains 2025',
      question: 'Consider the reaction sequence below. What is the <b>molar mass of product (A)</b> in g mol<sup>&minus;1</sup>?',
      img: 'assets/ch05/p12_02.png',
      options: [{ text: '112.5' }, { text: '154' }, { text: '78' }, { text: '168' }],
      answer: 1,
      explanation: 'Nitrobenzene &rarr; aniline (Sn/HCl) &rarr; BDC &rarr; chlorobenzene (Cu<sub>2</sub>Cl<sub>2</sub>) &rarr; <b>biphenyl (C<sub>12</sub>H<sub>10</sub>)</b> via Fittig (Na/ether). Molar mass = 12(12) + 10(1) = <b>154 g/mol</b>!'
    },
    {
      id: 41, tag: 'NEET 2023',
      question: 'Identify the final product in the following reaction sequence:',
      img: 'assets/ch05/p12_12.png',
      options: [
        { img: 'assets/ch05/p12_13.png' },
        { img: 'assets/ch05/p12_03.png' },
        { img: 'assets/ch05/p12_04.png' },
        { img: 'assets/ch05/p12_05.png' }
      ],
      answer: 2,
      explanation: 'BDC &rarr; bromobenzene &rarr; PhMgBr (Grignard) &rarr; protonated by H<sub>2</sub>O &rarr; <b>benzene (3)</b>!'
    },
    {
      id: 42, tag: 'JEE Mains 2024',
      question: 'How many halobenzenes from the given five can be prepared by <b>Sandmeyer’s reaction</b>?',
      img: 'assets/ch05/p12_06.png',
      options: [{ text: '1' }, { text: '2' }, { text: '3' }, { text: '4' }],
      answer: 1,
      explanation: 'Only <b>chlorobenzene (II)</b> and <b>bromobenzene (III)</b> = <b>2</b>. (Ar–F needs Balz–Schiemann; Ar–I needs KI.)'
    },
    {
      id: 43, tag: 'JEE Mains 2026',
      question: '<b>Statement I:</b> 3-Phenylpropene reacts with HBr to give a secondary alkyl bromide having a chiral carbon as the major product.<br><b>Statement II:</b> Aryl chlorides and aryl cyanides can be prepared by Sandmeyer reaction as well as Gattermann reaction.',
      lockOptionOrder: true,
      options: [
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Statement I is false, but Statement II is true.' }
      ],
      answer: 2,
      explanation: '<b>I is true:</b> Ph–CH<sub>2</sub>–CH(Br)–CH<sub>3</sub> has a chiral C2 carbon. <b>II is false:</b> Gattermann reaction prepares aryl chlorides/bromides (Cu/HX), not aryl cyanides.'
    },
    {
      id: 44, tag: 'Practice',
      question: 'Aryl fluoride may be prepared from arene diazonium chloride using:',
      options: [
        { text: 'HBF₄ / Δ' },
        { text: 'HBF₄ / NaNO₂, Cu, Δ' },
        { text: 'CuF / HF' },
        { text: 'Cu / HF' }
      ],
      answer: 0,
      explanation: '<b>Balz–Schiemann reaction:</b> ArN<sub>2</sub><sup>+</sup>Cl<sup>&minus;</sup> + HBF<sub>4</sub> &rarr; ArN<sub>2</sub><sup>+</sup>BF<sub>4</sub><sup>&minus;</sup> &rarr; (&Delta;) Ar–F + BF<sub>3</sub> + N<sub>2</sub>&uarr;.'
    },
    {
      id: 45, tag: 'NEET 2025',
      question: '<b>Statement I:</b> BDC is prepared from aniline and nitrous acid at 273–278 K and decomposes easily in the dry state.<br><b>Statement II:</b> Direct iodination of benzene is difficult, hence iodobenzene is prepared from BDC + KI.',
      lockOptionOrder: true,
      options: [
        { text: 'Both Statement I and Statement II are correct.' },
        { text: 'Both Statement I and Statement II are incorrect.' },
        { text: 'Statement I is correct, but Statement II is incorrect.' },
        { text: 'Statement I is incorrect, but Statement II is correct.' }
      ],
      answer: 0,
      explanation: 'Both statements are exact NCERT textbook facts!'
    },
    {
      id: 46, tag: 'JEE Mains 2025',
      question: 'The maximum number of structural isomers of <b>RBr</b> producing <b>2-methylbutane</b> is:',
      img: 'assets/ch05/p13_02.png',
      options: [{ text: '1' }, { text: '5' }, { text: '3' }, { text: '4' }],
      answer: 3,
      explanation: '2-Methylbutane (isopentane) has <b>4 distinct types of H atoms</b> &rArr; <b>4 structural isomers of RBr</b>!'
    },
    {
      id: 47, tag: 'JEE Mains 2022',
      question: 'The correct structure and chirality of compound ‘B’ are:',
      img: 'assets/ch05/p13_03.png',
      options: [
        { img: 'assets/ch05/p13_04.png' },
        { img: 'assets/ch05/p13_05.png' },
        { img: 'assets/ch05/p13_06.png' },
        { img: 'assets/ch05/p13_07.png' }
      ],
      answer: 2,
      explanation: 'R–MgBr + D<sub>2</sub>O replaces Br with <b>D</b> giving (CH<sub>3</sub>)<sub>2</sub>CH–CHD–CH<sub>3</sub>. C2 carries 4 different groups (H, D, CH<sub>3</sub>, <i>i</i>-Pr) &rArr; <b>Chiral (3)</b>!'
    },
    {
      id: 48, tag: 'JEE Mains 2025',
      question: 'What is the <b>molar mass (g/mol)</b> of final major product (A)? (C:12, H:1, Br:80)',
      img: 'assets/ch05/p13_08.png',
      options: [{ text: '171' }, { text: '185' }, { text: '157' }, { text: '250' }],
      answer: 0,
      explanation: 'Br<sub>2</sub>/Fe enters ortho to CH<sub>3</sub> &amp; meta to NO<sub>2</sub> (2-bromo-5-nitrotoluene) &rarr; NO<sub>2</sub> reduced to NH<sub>2</sub> &rarr; diazotized &rarr; removed by H<sub>3</sub>PO<sub>2</sub> &rArr; <b><i>o</i>-bromotoluene (C<sub>7</sub>H<sub>7</sub>Br)</b> = 84 + 7 + 80 = <b>171 g/mol</b>!'
    },
    {
      id: 49, tag: 'JEE Mains 2026',
      question: 'Match List-I with List-II:<table class="mini-table"><tr><th>List-I (Name)</th><th>List-II (Reagent)</th></tr><tr><td>A. Finkelstein</td><td>I. SbF₃</td></tr><tr><td>B. Swarts</td><td>II. Na, dry ether</td></tr><tr><td>C. Sandmeyer’s</td><td>III. NaI</td></tr><tr><td>D. Fittig</td><td>IV. Cu₂Cl₂</td></tr></table>',
      options: [{ text: 'A-I, B-IV, C-III, D-II' }, { text: 'A-III, B-I, C-IV, D-II' }, { text: 'A-IV, B-II, C-I, D-III' }, { text: 'A-I, B-III, C-II, D-IV' }],
      answer: 1,
      explanation: 'A-III (NaI) · B-I (SbF<sub>3</sub>) · C-IV (Cu<sub>2</sub>Cl<sub>2</sub>) · D-II (Na/dry ether).'
    },
    {
      id: 50, tag: 'JEE Mains 2025',
      question: 'Match List-I with List-II:<table class="mini-table"><tr><th>List-I (Reaction)</th><th>List-II (Product)</th></tr><tr><td>A. Swarts</td><td>I. Ethyl benzene</td></tr><tr><td>B. Sandmeyer’s</td><td>II. Ethyl iodide</td></tr><tr><td>C. Wurtz–Fittig</td><td>III. Cyanobenzene</td></tr><tr><td>D. Finkelstein</td><td>IV. Ethyl fluoride</td></tr></table>',
      options: [{ text: 'A-II, B-III, C-I, D-IV' }, { text: 'A-IV, B-III, C-I, D-II' }, { text: 'A-II, B-I, C-III, D-IV' }, { text: 'A-IV, B-I, C-III, D-II' }],
      answer: 1,
      explanation: 'A-IV (EtF) · B-III (PhCN) · C-I (Et–Ph) · D-II (EtI).'
    },
    {
      id: 51, tag: 'JEE Mains 2023',
      question: 'Match List-I with List-II:',
      img: 'assets/ch05/p14_03.png',
      options: [
        { text: '(A)-(II), (B)-(I), (C)-(III), (D)-(IV)' },
        { text: '(A)-(III), (B)-(II), (C)-(IV), (D)-(I)' },
        { text: '(A)-(IV), (B)-(II), (C)-(III), (D)-(I)' },
        { text: '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)' }
      ],
      answer: 3,
      explanation: 'A = Wurtz–Fittig (II) · B = Fittig (I) · C = Sandmeyer (IV) · D = Finkelstein (III).'
    },
    {
      id: 52, tag: 'JEE Mains 2026',
      question: '<b>Statement I:</b> Methane can be prepared by decarboxylation of sodium ethanoate, Kolbe’s electrolysis of sodium acetate, and reaction of CH<sub>3</sub>MgBr with water.<br><b>Statement II:</b> Methane cannot be prepared from unsaturated hydrocarbons and by Wurtz reaction.',
      lockOptionOrder: true,
      options: [
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Statement I is false, but Statement II is true.' }
      ],
      answer: 3,
      explanation: '<b>I is false:</b> Kolbe’s electrolysis of sodium acetate yields <b>ethane (C<sub>2</sub>H<sub>6</sub>)</b>, NOT methane! <b>II is true.</b>'
    },
    {
      id: 53, tag: 'JEE Mains 2024',
      question: 'Product Q formed in the reaction sequence below is:',
      img: 'assets/ch05/p15_02.png',
      options: [
        { img: 'assets/ch05/p15_03.png' },
        { img: 'assets/ch05/p15_04.png' },
        { img: 'assets/ch05/p15_05.png' },
        { img: 'assets/ch05/p15_06.png' }
      ],
      answer: 1,
      explanation: 'Aniline &rarr; BDC (P) &rarr; boiling H<sub>2</sub>O hydrolyzes BDC to <b>phenol (2)</b>!'
    },
    {
      id: 54, tag: 'NCERT Exemplar',
      question: '<b>Assertion:</b> Nitration of chlorobenzene leads to the formation of <i>m</i>-nitrochlorobenzene.<br><b>Reason:</b> –NO<sub>2</sub> group is a <i>m</i>-directing group.',
      lockOptionOrder: true,
      options: [
        { text: 'Both A and R are correct and R explains A.' },
        { text: 'Both A and R are wrong statements.' },
        { text: 'A is correct, but R is wrong.' },
        { text: 'A is wrong, but R is correct.' }
      ],
      answer: 3,
      explanation: '<b>A is wrong:</b> –Cl is <b><i>o/p</i>-directing</b>, so nitration gives <i>o</i>- &amp; <i>p</i>-nitrochlorobenzene. <b>R is correct:</b> –NO<sub>2</sub> itself is <i>m</i>-directing.'
    },
    {
      id: 55, tag: 'JEE Mains 2025',
      question: 'Bromobenzene &rarr; [SO<sub>3</sub>/H<sub>2</sub>SO<sub>4</sub>] A (major) &rarr; [Br<sub>2</sub>/Fe] B (major). Identify A and B:',
      options: [
        { text: 'A = o-Br-Ar-SO₃H, B = 2,5-diBr-Ar-SO₃H' },
        { text: 'A = p-Br-Ar-SO₃H, B = 3,4-diBr-Ar-SO₃H' },
        { text: 'A = o-Br-Ar-SO₃H, B = 2,4-diBr-Ar-SO₃H' },
        { text: 'A = p-Br-Ar-SO₃H, B = 2,4-diBr-Ar-SO₃H' }
      ],
      answer: 1,
      explanation: 'Sulphonation gives <b><i>p</i>-bromobenzenesulphonic acid (A)</b>. On bromination, both –Br (<i>o</i>-directing) and –SO<sub>3</sub>H (<i>m</i>-directing) direct cleanly to the <b>position ortho to –Br (C3)</b> &rarr; <b>3,4-dibromobenzenesulphonic acid (B)</b>.'
    },
    {
      id: 56, tag: 'AIPMT 2009',
      question: 'Benzene reacts with CH<sub>3</sub>Cl in the presence of anhydrous AlCl<sub>3</sub> to form:',
      options: [{ text: 'Chlorobenzene' }, { text: 'Benzyl chloride' }, { text: 'Xylene' }, { text: 'Toluene' }],
      answer: 3,
      explanation: 'Classic Friedel–Crafts alkylation: C<sub>6</sub>H<sub>6</sub> + CH<sub>3</sub>Cl &rarr; <b>toluene</b>.'
    },
    {
      id: 57, tag: 'AIIMS 2018',
      question: 'Benzene reacts with (i) CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Cl / AlCl<sub>3</sub> and (ii) Cl<sub>2</sub> / h&nu; to form:',
      options: [
        { img: 'assets/ch05/p16_03.png' },
        { img: 'assets/ch05/p16_04.png' },
        { img: 'assets/ch05/p16_05.png' },
        { img: 'assets/ch05/p16_06.png' }
      ],
      answer: 0,
      explanation: 'Step (i) rearranges the 1° propyl cation to 2° isopropyl cation &rarr; <b>cumene</b>. Step (ii) free-radical chlorination attacks the <b>3° benzylic C–H</b> &rarr; <b>(1)</b>!'
    },
    {
      id: 58, tag: 'JEE Mains 2023',
      question: 'The major product formed in the <b>Friedel–Crafts acylation of chlorobenzene</b> is:',
      options: [
        { img: 'assets/ch05/p17_02.png' },
        { img: 'assets/ch05/p17_03.png' },
        { img: 'assets/ch05/p17_04.png' },
        { img: 'assets/ch05/p17_05.png' }
      ],
      answer: 0,
      explanation: '–Cl is <i>o/p</i>-directing &rArr; mono-acylation gives <b>4-chloroacetophenone (1)</b> as major.'
    },
    {
      id: 59, tag: 'AIIMS 2018',
      question: 'Major product of <i>m</i>-chlorotoluene + Br<sub>2</sub> / FeBr<sub>3</sub> is:',
      img: 'assets/ch05/p17_06.png',
      options: [
        { img: 'assets/ch05/p17_07.png' },
        { img: 'assets/ch05/p17_08.png' },
        { img: 'assets/ch05/p17_09.png' },
        { img: 'assets/ch05/p17_10.png' }
      ],
      answer: 1,
      explanation: 'Both –CH<sub>3</sub> and –Cl reinforce the positions ortho/para to both, but the carbon <b>para to –Cl &amp; ortho to –CH<sub>3</sub> (2)</b> has far less steric crowding than between Cl and CH<sub>3</sub>!'
    },
    {
      id: 60, tag: 'Practice',
      question: 'The sulphonation of chlorobenzene gives:',
      options: [
        { text: 'An o-product exclusively' },
        { text: 'A p-product exclusively' },
        { text: 'An m-product exclusively' },
        { text: 'An o-, p-disubstituted product' }
      ],
      answer: 3,
      explanation: '–Cl directs electrophiles to <b><i>ortho</i> and <i>para</i></b> positions (<i>para</i> major).'
    },
    {
      id: 61, tag: 'JEE Mains 2026',
      question: 'Compared with chlorocyclohexane, which statements correctly apply to <b>chlorobenzene</b>?<br>A. More negative charge on Cl &nbsp; B. C–Cl has partial double bond character &nbsp; C. C–Cl is less polar &nbsp; D. C–Cl is longer &nbsp; E. C–Cl uses <i>sp</i><sup>2</sup> carbon orbital',
      options: [
        { text: 'B, C and E only' },
        { text: 'B, C and D only' },
        { text: 'A, D and E only' },
        { text: 'A, C and E only' }
      ],
      answer: 0,
      explanation: 'Resonance makes C–Cl <b>shorter, less polar, with partial double bond character (B, C)</b> on an <b><i>sp</i><sup>2</sup> carbon (E)</b>.'
    },
    {
      id: 62, tag: 'JEE Mains 2025',
      question: 'Match List-I (Conversion) with List-II (Conditions):',
      img: 'assets/ch05/v_p18_arsn2_match.png',
      options: [
        { text: '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)' },
        { text: '(A)-(III), (B)-(IV), (C)-(II), (D)-(I)' },
        { text: '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)' },
        { text: '(A)-(IV), (B)-(III), (C)-(I), (D)-(II)' }
      ],
      answer: 2,
      explanation: 'More –NO<sub>2</sub> groups = milder conditions! 0 NO<sub>2</sub>: 623 K (IV) · 1 NO<sub>2</sub>: 443 K (III) · 2 NO<sub>2</sub>: 368 K (II) · 3 NO<sub>2</sub>: Warm H<sub>2</sub>O (I).'
    },
    {
      id: 63, tag: 'JEE Mains 2023',
      question: 'Which compound has the <b>lowest rate</b> towards nucleophilic aromatic substitution (ArS<sub>N</sub>2) with OH<sup>&minus;</sup>?',
      options: [
        { img: 'assets/ch05/p19_02.png' },
        { img: 'assets/ch05/p19_03.png' },
        { img: 'assets/ch05/p19_04.png' },
        { img: 'assets/ch05/p19_05.png' }
      ],
      answer: 3,
      explanation: 'In <b><i>m</i>-nitrochlorobenzene (4)</b>, the –NO<sub>2</sub> group cannot stabilize the Meisenheimer negative charge by resonance (only <i>o/p</i> positions delocalize it!).'
    },
    {
      id: 64, tag: 'JEE Mains 2024',
      question: 'Match List-I with List-II:<table class="mini-table"><tr><th>Compound</th><th>Use</th></tr><tr><td>(A) Carbon tetrachloride</td><td>(I) Paint remover</td></tr><tr><td>(B) Methylene chloride</td><td>(II) Refrigerators &amp; AC</td></tr><tr><td>(C) DDT</td><td>(III) Fire extinguisher</td></tr><tr><td>(D) Freons</td><td>(IV) Non-biodegradable insecticide</td></tr></table>',
      options: [
        { text: '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)' },
        { text: '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)' },
        { text: '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)' },
        { text: '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)' }
      ],
      answer: 1,
      explanation: 'A-III (CCl<sub>4</sub>) · B-I (CH<sub>2</sub>Cl<sub>2</sub>) · C-IV (DDT) · D-II (Freons).'
    },
    {
      id: 65, tag: 'JEE Mains 2024',
      question: 'Match List-I with List-II:<table class="mini-table"><tr><th>Compound</th><th>Use</th></tr><tr><td>(A) Iodoform</td><td>(I) Fire extinguisher</td></tr><tr><td>(B) Carbon tetrachloride</td><td>(II) Insecticide</td></tr><tr><td>(C) CFC</td><td>(III) Antiseptic</td></tr><tr><td>(D) DDT</td><td>(IV) Refrigerants</td></tr></table>',
      options: [
        { text: 'A-I, B-II, C-III, D-IV' },
        { text: 'A-III, B-II, C-IV, D-I' },
        { text: 'A-III, B-I, C-IV, D-II' },
        { text: 'A-II, B-IV, C-I, D-III' }
      ],
      answer: 2,
      explanation: 'A-III (CHI<sub>3</sub> antiseptic) · B-I (CCl<sub>4</sub> fire extinguisher) · C-IV (CFC refrigerants) · D-II (DDT insecticide).'
    },
    {
      id: 66, tag: 'AIIMS 2006',
      question: 'Which of the following compounds has the <b>highest boiling point</b>?',
      options: [
        { text: 'CH₃CH₂CH₂Cl' },
        { text: 'CH₃CH₂CH₂CH₂Cl' },
        { text: 'CH₃CH(CH₃)CH₂Cl' },
        { text: '(CH₃)₃CCl' }
      ],
      answer: 1,
      explanation: '<b>1-Chlorobutane</b> has the highest mass &amp; largest linear surface area among the isomers (branching lowers BP!).'
    },
    {
      id: 67, tag: 'NCERT Exemplar',
      question: 'Arrange the following compounds in increasing order of their <b>densities</b>:',
      img: 'assets/ch05/p21_02.png',
      options: [
        { text: '(a) < (b) < (c) < (d)' },
        { text: '(a) < (c) < (d) < (b)' },
        { text: '(d) < (c) < (b) < (a)' },
        { text: '(b) < (d) < (c) < (a)' }
      ],
      answer: 0,
      explanation: 'Density increases with molar mass and mass of halogen atoms: benzene &lt; PhCl &lt; <i>m</i>-DCB &lt; 1-bromo-3-chlorobenzene.'
    },
    {
      id: 68, tag: 'JEE Mains 2025',
      question: 'Evaluate Statements (I) and (II) shown below:',
      img: 'assets/ch05/v_p21_dipole_stmts.png',
      lockOptionOrder: true,
      options: [
        { text: 'Statement I is correct, but Statement II is incorrect.' },
        { text: 'Statement I is incorrect, but Statement II is correct.' },
        { text: 'Both statements are incorrect.' },
        { text: 'Both statements are correct.' }
      ],
      answer: 0,
      explanation: '<b>I is correct:</b> <i>cis</i>-1,2-dichloroethene is more polar than <i>cis</i>-1,2-dibromoethene (higher electronegativity of Cl). <b>II is incorrect:</b> <i>trans</i>-1,2-dibromoethene has μ = 0 (<b>less polar</b> than <i>cis</i>, NOT more!).'
    },
    {
      id: 69, tag: 'JEE Mains 2026',
      question: '<b>Statement I:</b> Due to increase in van der Waals forces, boiling point order is CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>I &gt; CH<sub>3</sub>CH<sub>2</sub>I &gt; CH<sub>3</sub>I.<br><b>Statement II:</b>',
      img: 'assets/ch05/v_p21_dcb_stmts.png',
      lockOptionOrder: true,
      options: [
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Statement I is false, but Statement II is true.' }
      ],
      answer: 0,
      explanation: 'Both statements are true: BP increases with molar mass (I), and symmetric <i>p</i>-DCB packs tighter in solid lattice (higher MP) while polar <i>o</i>-DCB has higher BP (II).'
    },
    {
      id: 70, tag: 'NCERT Exemplar',
      question: 'Correct increasing order of boiling points of 1-bromoethane, 1-bromopropane, 1-bromobutane, and bromobenzene:',
      options: [
        { text: 'Bromobenzene < 1-Bromobutane < 1-Bromopropane < 1-Bromoethane' },
        { text: 'Bromobenzene < 1-Bromoethane < 1-Bromopropane < 1-Bromobutane' },
        { text: '1-Bromopropane < 1-Bromobutane < 1-Bromoethane < Bromobenzene' },
        { text: '1-Bromoethane < 1-Bromopropane < 1-Bromobutane < Bromobenzene' }
      ],
      answer: 3,
      explanation: 'Boiling point rises steadily with increasing molecular mass and van der Waals forces!'
    },
    {
      id: 71, tag: 'JEE Mains 2023',
      question: 'Which halogenated organic compound has the <b>maximum number of chlorine atoms</b>?',
      options: [{ text: 'Chloral' }, { text: 'Gammaxene' }, { text: 'Chloropicrin' }, { text: 'Freon-12' }],
      answer: 1,
      explanation: '<b>Gammaxene (C<sub>6</sub>H<sub>6</sub>Cl<sub>6</sub>) has 6 Cl atoms!</b> (Chloral CCl<sub>3</sub>CHO = 3; Chloropicrin CCl<sub>3</sub>NO<sub>2</sub> = 3; Freon-12 CCl<sub>2</sub>F<sub>2</sub> = 2.)'
    },
    {
      id: 72, tag: 'Practice',
      question: 'Which C–X bond has the <b>highest bond dissociation energy</b>?',
      options: [{ text: 'C–I' }, { text: 'C–Br' }, { text: 'C–Cl' }, { text: 'C–F' }],
      answer: 3,
      explanation: '<b>C–F (452 kJ/mol)</b> is the shortest and strongest carbon–halogen bond.'
    },
    {
      id: 73, tag: 'JEE Advanced 2025',
      question: 'For the sequence below (P = C<sub>6</sub>H<sub>11</sub>Br, Q = C<sub>6</sub>H<sub>11</sub>I, R = C<sub>6</sub>H<sub>11</sub>F), the <b>correct statement</b> is:',
      img: 'assets/ch05/v_p22_adv2025.png',
      options: [
        { text: 'C–X bond length follows Q > R > P.' },
        { text: 'C–X bond enthalpy follows R > P > Q.' },
        { text: 'Relative SN2 reactivity follows P > R > Q.' },
        { text: 'pKa of conjugate acid of leaving group follows R > Q > P.' }
      ],
      answer: 1,
      explanation: 'P = Br, Q = I, R = F. <b>Bond enthalpy:</b> C–F (R) &gt; C–Br (P) &gt; C–I (Q) &rArr; <b>(2) is exact!</b> (Bond length: Q &gt; P &gt; R; S<sub>N</sub>2: Q &gt; P &gt; R; pK<sub>a</sub>: HF &gt; HBr &gt; HI &rArr; R &gt; P &gt; Q.)'
    },
    {
      id: 74, tag: 'JEE Mains 2023',
      question: 'Which of the following is true about <b>freons</b>?',
      options: [
        { text: 'These are chlorofluorocarbon compounds.' },
        { text: 'These are chemicals causing skin cancer.' },
        { text: 'These are radicals of chlorine and chlorine monoxide.' },
        { text: 'All radicals are called freons.' }
      ],
      answer: 0,
      explanation: 'Freons are <b>chlorofluorocarbons (CFCs)</b> used as refrigerants and propellants.'
    },
    {
      id: 75, tag: 'JEE Mains 2025',
      question: 'Product ‘P’ formed in the substitution reaction below is:',
      img: 'assets/ch05/p22_02.png',
      options: [
        { img: 'assets/ch05/p22_04.png' },
        { img: 'assets/ch05/p22_05.png' },
        { img: 'assets/ch05/p22_06.png' },
        { img: 'assets/ch05/p22_07.png' }
      ],
      answer: 1,
      explanation: 'Only the Br <b><i>para</i> to –NO<sub>2</sub></b> is activated for ArS<sub>N</sub>2! The <i>meta</i>-Br stays untouched &rArr; <b>(2)</b>.'
    },
    {
      id: 76, tag: 'JEE Mains 2024',
      question: 'Identify final product (A) in the following sequence:',
      img: 'assets/ch05/p22_08.jpeg',
      options: [
        { img: 'assets/ch05/p22_09.png' },
        { img: 'assets/ch05/p22_10.png' },
        { img: 'assets/ch05/p22_11.png' },
        { img: 'assets/ch05/p22_03.png' }
      ],
      answer: 1,
      explanation: 'Aniline &rarr; BDC &rarr; chlorobenzene (Sandmeyer) &rarr; <b>phenol (2)</b> (Dow’s process: 623 K, 300 atm, then H<sup>+</sup>).'
    }
  ],
  mockQuestions: [
    { id: 1, topic: 'SN1 Mechanism', type: 'Single Choice', question: 'For the following halides, the order of rate of reaction with AgNO<sub>3</sub> (or rate of S<sub>N</sub>1) is:', img: 'assets/ch05/p26_01.png', options: [{ text: 'I > III > II' }, { text: 'II > III > I' }, { text: 'I > II > III' }, { text: 'III > I > II' }], answer: 2, explanation: '(I) forms an <b>aromatic cyclopropenyl cation</b> (2π e<sup>&minus;</sup>, super fast!). (II) forms cyclopropyl cation. (III) forms an <b>antiaromatic cyclopentadienyl cation</b> (4π e<sup>&minus;</sup>, slowest!).' },
    { id: 2, topic: 'Grignard Reagent', type: 'Single Choice', question: 'In the reaction C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>Br &rarr; [1. Mg, Ether; 2. H<sub>3</sub>O<sup>+</sup>] X, product ‘X’ is:', options: [{ text: 'C₆H₅CH₂OH' }, { text: 'C₆H₅CH₃' }, { text: 'C₆H₅CH₂CH₂C₆H₅' }, { text: 'C₆H₅CH₂OCH₂C₆H₅' }], answer: 1, explanation: 'Benzyl bromide forms benzylmagnesium bromide (PhCH<sub>2</sub>MgBr), which gets protonated by H<sub>3</sub>O<sup>+</sup> to give <b>toluene (C<sub>6</sub>H<sub>5</sub>CH<sub>3</sub>)</b>.' },
    { id: 3, topic: 'Ambident Nucleophiles', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> Haloalkanes react with KCN to form alkyl cyanides as main product.<br><b>Statement II:</b> Haloalkanes react with AgCN to form alkyl isocyanides as the chief product.', options: [{ text: 'Statement I is correct, but Statement II is incorrect.' }, { text: 'Statement I is incorrect, but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 2, explanation: 'Ionic KCN favors C-attack (<b>R–CN</b>); covalent AgCN favors N-attack (<b>R–NC</b>).' },
    { id: 4, topic: 'SN2 Mechanism', type: 'Single Choice', question: 'In the following pairs of halogen compounds, which pair would undergo <b>S<sub>N</sub>2 reaction faster</b>?', img: 'assets/ch05/p26_02.png', options: [{ img: 'assets/ch05/p26_03.png' }, { img: 'assets/ch05/p26_04.png' }, { img: 'assets/ch05/p26_05.png' }, { img: 'assets/ch05/p26_06.png' }], answer: 0, explanation: '1° halide (cyclohexyl-CH<sub>2</sub>Cl) has less steric hindrance than 2° (cyclohexyl-Cl), and 1-iodobutane has a better leaving group (I<sup>&minus;</sup>) than 1-chlorobutane!' },
    { id: 5, topic: 'Properties & Reactions', type: 'Statement', lockOptionOrder: true, question: 'Among the given statements:<br>1. Haloalkanes are very slightly soluble in water.<br>2. An alkyl halide + aryl halide with Na in dry ether gives an alkylarene (Wurtz–Fittig).<br>3. Aryl halides are extremely less reactive towards nucleophilic substitution.', options: [{ text: '1, 2 and 3' }, { text: '1 only' }, { text: '3 only' }, { text: '2 only' }], answer: 0, explanation: 'All three statements (1, 2, and 3) are completely true!' },
    { id: 6, topic: 'Classification', type: 'Single Choice', question: 'Which one of the following is <b>NOT an allylic halide</b>?', options: [{ text: '4-Bromopent-2-ene' }, { text: '3-Bromo-2-methylbut-1-ene' }, { text: '1-Bromobut-2-ene' }, { text: '4-Bromobut-1-ene' }], answer: 3, explanation: 'In <b>4-bromobut-1-ene</b> (CH<sub>2</sub>=CH–CH<sub>2</sub>–CH<sub>2</sub>Br), Br is two carbons away from the C=C bond (homoallylic, NOT allylic!).' },
    { id: 7, topic: 'Classification', type: 'Match List', question: 'Match List-I with List-II:<div class="img-gallery pair" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p26_07.png" alt="A" /><figcaption>(A)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p27_01.png" alt="B" /><figcaption>(B)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p27_02.png" alt="C" /><figcaption>(C)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p27_03.png" alt="D" /><figcaption>(D)</figcaption></figure></div><table class="mini-table" style="margin-top:0.5rem;"><tr><th>List-II</th></tr><tr><td>(I) Tertiary alkyl halide &nbsp;·&nbsp; (II) Aryl halide &nbsp;·&nbsp; (III) Vinylic halide &nbsp;·&nbsp; (IV) Benzylic halide</td></tr></table>', options: [{ text: 'A-III, B-I, C-IV, D-II' }, { text: 'A-III, B-II, C-IV, D-I' }, { text: 'A-II, B-I, C-III, D-IV' }, { text: 'A-II, B-III, C-IV, D-I' }], answer: 0, explanation: 'A = Vinylic (III) · B = Tertiary alkyl (I) · C = Benzylic (IV) · D = Aryl (II).' },
    { id: 8, topic: 'Haloarene EAS', type: 'Single Choice', question: 'Chlorobenzene reacts with CH<sub>3</sub>Cl in the presence of anhydrous AlCl<sub>3</sub> to form:', options: [{ text: 'benzene' }, { text: 'benzyl chloride' }, { text: 'xylene' }, { text: '1-Chloro-4-methylbenzene' }], answer: 3, explanation: '–Cl is <i>o/p</i>-directing &rArr; Friedel–Crafts methylation gives <b>1-chloro-4-methylbenzene</b> (major).' },
    { id: 9, topic: 'SN1 Mechanism', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion (A):</b> Rate of reaction depends only on the concentration of nucleophile in S<sub>N</sub>1 reactions.<br><b>Reason (R):</b> Polar solvent favours S<sub>N</sub>1 reactions.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R explains A.' }, { text: 'Both A and R are true but R does NOT explain A.' }], answer: 1, explanation: '<b>A is false:</b> S<sub>N</sub>1 rate depends only on <b>[substrate]</b>, NOT [Nu<sup>&minus;</sup>]! <b>R is true:</b> polar protic solvents stabilize carbocation &amp; LG.' },
    { id: 10, topic: 'Haloarene EAS', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> Nitration of chlorobenzene forms 1-chloro-4-nitrobenzene as the major product.<br><b>Statement II:</b> Chlorine is electron-withdrawing and directs electrophiles to the <i>meta</i> position.', options: [{ text: 'Statement I is correct but Statement II is incorrect.' }, { text: 'Statement I is incorrect but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 0, explanation: 'Chlorine deactivates via &minus;I but directs <b><i>ortho/para</i> via +M</b> resonance!' },
    { id: 11, topic: 'Physical Properties', type: 'Single Choice', question: 'Correct order of boiling points for the given alkyl halides is:', options: [{ text: 'C₂H₅Cl > C₂H₅Br > C₂H₅I' }, { text: 'C₂H₅I > C₂H₅Br > C₂H₅Cl' }, { text: 'C₂H₅I > C₂H₅Cl > C₂H₅Br' }, { text: 'C₂H₅Br > C₂H₅I > C₂H₅Cl' }], answer: 1, explanation: 'For the same alkyl group, BP increases with halogen mass and polarizability: <b>RI &gt; RBr &gt; RCl</b>.' },
    { id: 12, topic: 'Physical Properties', type: 'Single Choice', question: 'Correct dipole moment order of CH<sub>3</sub>F, CH<sub>3</sub>Cl, CH<sub>3</sub>Br, CH<sub>3</sub>I is:', options: [{ text: 'CH₃F > CH₃Cl > CH₃Br > CH₃I' }, { text: 'CH₃F < CH₃Cl < CH₃Br < CH₃I' }, { text: 'CH₃F > CH₃Cl > CH₃I > CH₃Br' }, { text: 'CH₃Cl > CH₃F > CH₃Br > CH₃I' }], answer: 3, explanation: '<b>CH<sub>3</sub>Cl (1.860 D) &gt; CH<sub>3</sub>F (1.847 D) &gt; CH<sub>3</sub>Br (1.830 D) &gt; CH<sub>3</sub>I (1.636 D)</b> due to the shorter C–F bond length.' },
    { id: 13, topic: 'ArSN2', type: 'Single Choice', question: 'Which compound undergoes replacement of –Cl by –OH merely by <b>warming with aqueous NaOH</b>?', options: [{ img: 'assets/ch05/p27_04.png' }, { img: 'assets/ch05/p27_05.png' }, { img: 'assets/ch05/p27_06.png' }, { img: 'assets/ch05/p27_07.png' }], answer: 3, explanation: '<b>2,4,6-Trinitrochlorobenzene (picryl chloride, D)</b> has 3 strongly withdrawing –NO<sub>2</sub> groups at both <i>o</i>- and <i>p</i>-positions!' },
    { id: 14, topic: 'Halogen Exchange', type: 'Single Choice', question: 'Synthesis of methyl fluoride by heating methyl chloride with AgF is known as:', options: [{ text: 'Fittig reaction' }, { text: 'Sandmeyer’s reaction' }, { text: 'Swarts reaction' }, { text: 'Finkelstein reaction' }], answer: 2, explanation: 'Swarts reaction converts R–Cl/Br to <b>R–F</b> using AgF, Hg<sub>2</sub>F<sub>2</sub>, CoF<sub>2</sub>, or SbF<sub>3</sub>.' },
    { id: 15, topic: 'SN1 Mechanism', type: 'Single Choice', question: 'Consider the bromides below. The correct order of <b>S<sub>N</sub>1 reaction</b> is:', img: 'assets/ch05/p28_01.png', options: [{ text: 'C > B > A' }, { text: 'A > B > C' }, { text: 'B > C > A' }, { text: 'B > A > C' }], answer: 2, explanation: '<b>B</b> (2° allylic, resonance) &gt; <b>C</b> (2° alkyl) &gt; <b>A</b> (1° alkyl).' },
    { id: 16, topic: 'SN1 / SN2 Basics', type: 'Single Choice', question: 'C<sub>2</sub>H<sub>5</sub>Br + KCN(aq) &rarr; C<sub>2</sub>H<sub>5</sub>CN + KBr is an example of:', options: [{ text: 'Elimination reaction' }, { text: 'Nucleophilic substitution' }, { text: 'Electrophilic substitution' }, { text: 'Redox change' }], answer: 1, explanation: 'Nucleophile CN<sup>&minus;</sup> displaces leaving group Br<sup>&minus;</sup>.' },
    { id: 17, topic: 'SN2 Mechanism', type: 'Single Choice', question: 'Which compound most readily undergoes substitution by <b>S<sub>N</sub>2 mechanism</b>?', options: [{ img: 'assets/ch05/p28_02.png' }, { img: 'assets/ch05/p28_10.png' }, { img: 'assets/ch05/p28_11.png' }, { img: 'assets/ch05/p28_12.png' }], answer: 1, explanation: '<b>Ethyl chloride (B)</b> is a 1° halide with the least steric hindrance! (A and C are 2°, D is 3°.)' },
    { id: 18, topic: 'Named Reactions', type: 'Single Choice', question: 'The product obtained in the given Fittig reaction is:', img: 'assets/ch05/p28_13.png', options: [{ img: 'assets/ch05/p28_14.png' }, { img: 'assets/ch05/p28_15.png' }, { img: 'assets/ch05/p28_16.png' }, { img: 'assets/ch05/p28_17.png' }], answer: 3, explanation: '2 Ph–X + 2 Na (dry ether) &rarr; <b>biphenyl (D)</b> (Fittig reaction).' },
    { id: 19, topic: 'SN1 / SN2 Basics', type: 'Single Choice', question: 'Which is the <b>most reactive</b> towards nucleophilic substitution reactions?', options: [{ text: 'C₆H₅Cl' }, { text: 'CH₂=CH–Cl' }, { text: 'ClCH₂–CH=CH₂' }, { text: 'CH₃–CH=CH–Cl' }], answer: 2, explanation: '<b>Allyl chloride (ClCH<sub>2</sub>–CH=CH<sub>2</sub>)</b> forms a resonance-stabilized allyl carbocation; all others have partial double bond C–Cl character!' },
    { id: 20, topic: 'Classification', type: 'Single Choice', question: 'Consider:<br>(A) CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br + KOH(alc.) &rarr; CH<sub>3</sub>CH=CH<sub>2</sub><br>(B) CH<sub>3</sub>CH<sub>2</sub>Br + KOH(aq.) &rarr; CH<sub>3</sub>CH<sub>2</sub>OH<br>(C) shown below:', img: 'assets/ch05/p28_03.png', options: [{ text: '(A) and (B) are elimination, (C) is addition.' }, { text: '(A) is elimination, (B) is substitution, (C) is addition.' }, { text: '(A) is elimination, (B) and (C) are substitution.' }, { text: '(A) is substitution, (B) and (C) are addition.' }], answer: 1, explanation: 'Alc. KOH = <b>elimination (A)</b> · aq. KOH = <b>substitution (B)</b> · Br<sub>2</sub> across C=C = <b>addition (C)</b>.' },
    { id: 21, topic: 'Alkene Addition', type: 'Single Choice', question: 'The major product obtained in the reaction below is:', img: 'assets/ch05/p28_04.png', options: [{ img: 'assets/ch05/p28_05.png' }, { img: 'assets/ch05/p28_06.png' }, { img: 'assets/ch05/p28_07.png' }, { img: 'assets/ch05/p28_08.png' }], answer: 0, explanation: 'HBr + Peroxide obeys the <b>anti-Markovnikov (Kharasch) rule</b> &rarr; Ph–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–Br (<b>A</b>).' },
    { id: 22, topic: 'Named Reactions', type: 'Match List', question: 'Match List-I (Reaction) with List-II (Type):<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>(A) C₂H₆ + Cl₂/UV → C₂H₅Cl</td><td>(I) Dehydrohalogenation</td></tr><tr><td>(B) PhNH₂ + NaNO₂/HCl/Cu₂Cl₂ → PhCl</td><td>(II) Free radical halogenation</td></tr><tr><td>(C) EtCl + KOH(alc.) → CH₂=CH₂</td><td>(III) Friedel–Crafts reaction</td></tr><tr><td>(D) PhCl + CH₃Cl/AlCl₃ → p-chlorotoluene</td><td>(IV) Sandmeyer’s reaction</td></tr></table>', options: [{ text: 'A-II, B-IV, C-I, D-III' }, { text: 'A-III, B-II, C-IV, D-I' }, { text: 'A-II, B-I, C-III, D-IV' }, { text: 'A-II, B-III, C-IV, D-I' }], answer: 0, explanation: 'A-II · B-IV · C-I · D-III.' },
    { id: 23, topic: 'Physical Properties', type: 'Single Choice', question: 'Which of the following possesses the <b>highest melting point</b>?', options: [{ text: 'Chlorobenzene' }, { text: 'm-dichlorobenzene' }, { text: 'o-dichlorobenzene' }, { text: 'p-dichlorobenzene' }], answer: 3, explanation: '<b><i>p</i>-Dichlorobenzene</b> fits symmetrically and tightly into the crystal lattice.' },
    { id: 24, topic: 'Haloarene EAS', type: 'Single Choice', question: 'C–Cl bond of chlorobenzene in comparison to methyl chloride is:', options: [{ text: 'Longer and weaker' }, { text: 'Shorter and weaker' }, { text: 'Shorter and stronger' }, { text: 'Longer and stronger' }], answer: 2, explanation: 'Partial double bond character + <i>sp</i><sup>2</sup> carbon make C–Cl in chlorobenzene <b>shorter and stronger</b>.' },
    { id: 25, topic: 'Classification', type: 'Single Choice', question: '<b>Gem-dibromide</b> is:', options: [{ text: 'CH₃CH(Br)CH₂(Br)' }, { text: 'CH₃CBr₂CH₃' }, { text: 'CH₂(Br)CH₂CH₃' }, { text: 'CH₂BrCH₂Br' }], answer: 1, explanation: 'Both Br atoms sit on the <b>same carbon</b> (C2) in CH<sub>3</sub>CBr<sub>2</sub>CH<sub>3</sub>.' },
    { id: 26, topic: 'SN2 Mechanism', type: 'Single Choice', question: 'The order of reactivities of alkyl halides for an <b>S<sub>N</sub>2 reaction</b> is:', options: [{ text: 'RF > RCl > RBr > RI' }, { text: 'RF > RBr > RCl > RI' }, { text: 'RCl > RBr > RF > RI' }, { text: 'RI > RBr > RCl > RF' }], answer: 3, explanation: 'Better leaving group (weaker C–X bond) = faster S<sub>N</sub>2: <b>RI &gt; RBr &gt; RCl &gt; RF</b>.' },
    { id: 27, topic: 'SN1 Mechanism', type: 'Single Choice', question: 'Rate of <b>S<sub>N</sub>1 reaction</b> is:', img: 'assets/ch05/p29_02.png', options: [{ text: 'S > Q > R > P' }, { text: 'S > R > P > Q' }, { text: 'P > Q > R > S' }, { text: 'S > R > Q > P' }], answer: 0, explanation: '<b>S</b> (2° benzylic) &gt; <b>Q</b> (1° benzylic) &gt; <b>R</b> (1° alkyl) &gt; <b>P</b> (aryl, inert!).' },
    { id: 28, topic: 'Alkene Addition', type: 'Single Choice', question: 'A (predominantly) in the reaction below is:', img: 'assets/ch05/p29_03.png', options: [{ img: 'assets/ch05/p29_04.png' }, { img: 'assets/ch05/p29_05.png' }, { text: 'CH₃–CH₂–CH₂–CH₂–CH₂–Br' }, { img: 'assets/ch05/p29_06.png' }], answer: 1, explanation: '2° carbocation undergoes a <b>1,2-hydride shift</b> to the more stable <b>3° carbocation</b> &rarr; 2-bromo-2-methylbutane (<b>B</b>)!' },
    { id: 29, topic: 'Preparation from Alcohols', type: 'Single Choice', question: '<b>Lucas reagent</b> used to prepare an alkyl chloride from alcohol is:', options: [{ text: 'aqueous KOH' }, { text: 'Na + dry ether' }, { text: 'HCl + anhydrous ZnCl₂' }, { text: 'HBr + H₂SO₄' }], answer: 2, explanation: 'Lucas reagent = <b>conc. HCl + anhydrous ZnCl<sub>2</sub></b>.' },
    { id: 30, topic: 'Preparation from Alcohols', type: 'Statement', lockOptionOrder: true, question: 'Among the reactions:<br>1. EtOH + PCl<sub>5</sub> &rarr; EtCl + POCl<sub>3</sub> + HCl<br>2. EtOH + SOCl<sub>2</sub> &rarr; EtCl + SO<sub>2</sub> + HCl<br>3. (CH<sub>3</sub>)<sub>3</sub>COH + conc. HCl / anhyd. ZnCl<sub>2</sub> &rarr; (CH<sub>3</sub>)<sub>3</sub>CH<br>The correct reactions is/are:', options: [{ text: '1, 2 and 3' }, { text: 'Only 1' }, { text: 'Only 2' }, { text: 'Only 1 and 2' }], answer: 3, explanation: 'Reaction 3 gives <b>(CH<sub>3</sub>)<sub>3</sub>CCl</b>, NOT isobutane (CH)!' },
    { id: 31, topic: 'Named Reactions', type: 'Single Choice', question: 'An organic compound A (C<sub>4</sub>H<sub>9</sub>Cl) on reaction with Na/diethyl ether gives a hydrocarbon which on monochlorination gives only <b>one chloro derivative</b>. Then A is:', options: [{ text: 't-butyl chloride' }, { text: 'n-pentyl chloride' }, { text: 'iso-butyl chloride' }, { text: 'n-butyl chloride' }], answer: 0, explanation: 'Wurtz coupling of <b><i>t</i>-butyl chloride</b> yields hexamethylethane ((CH<sub>3</sub>)<sub>3</sub>C–C(CH<sub>3</sub>)<sub>3</sub>), where all 18 H atoms are identical!' },
    { id: 32, topic: 'SN1 Mechanism', type: 'Single Choice', question: 'In an S<sub>N</sub>1 reaction on chiral centres, there is:', options: [{ text: '100% retention.' }, { text: '100% inversion.' }, { text: '100% racemization.' }, { text: 'Inversion more than retention leading to partial racemization.' }], answer: 3, explanation: 'Departing X<sup>&minus;</sup> slightly shields the front face, giving <b>inversion &gt; retention (incomplete racemization)</b>.' },
    { id: 33, topic: 'Classification', type: 'Single Choice', question: '<b>Ethylidene chloride</b> (CH<sub>3</sub>CHCl<sub>2</sub>) is a/an:', options: [{ text: 'vic-dihalide' }, { text: 'gem-dihalide' }, { text: 'allylic halide' }, { text: 'vinylic halide' }], answer: 1, explanation: 'Both Cl atoms are on the <b>same carbon</b> = <b>gem-dihalide</b>.' },
    { id: 34, topic: 'Ambident Nucleophiles', type: 'Single Choice', question: 'CH<sub>3</sub>–CH<sub>2</sub>–Cl + AgCN &rarr; Major product is:', options: [{ text: 'CH₃CH₂CN' }, { text: 'CH₃CH₂NC' }, { text: 'CH₃–CH₃' }, { text: 'CH₂=CH₂' }], answer: 1, explanation: 'Covalent <b>AgCN</b> attacks via N to produce <b>ethyl isocyanide (CH<sub>3</sub>CH<sub>2</sub>NC)</b>.' },
    { id: 35, topic: 'SN2 Mechanism', type: 'Single Choice', question: 'The product obtained from the reaction below is:', img: 'assets/ch05/p30_01.png', options: [{ img: 'assets/ch05/p30_02.png' }, { img: 'assets/ch05/p30_08.png' }, { img: 'assets/ch05/p30_09.png' }, { img: 'assets/ch05/p30_10.png' }], answer: 0, explanation: 'Only the benzylic –Cl is substituted by CN<sup>&minus;</sup>; aryl –Br remains completely intact!' },
    { id: 36, topic: 'Elimination', type: 'Single Choice', question: 'What is the major product of the following reaction?', img: 'assets/ch05/p30_11.png', options: [{ img: 'assets/ch05/p30_12.png' }, { img: 'assets/ch05/p30_13.png' }, { img: 'assets/ch05/p30_14.png' }, { img: 'assets/ch05/p30_15.png' }], answer: 2, explanation: 'Dehydrohalogenation forms the <b>conjugated, Saytzeff alkene</b> Ph–CH=C(CH<sub>3</sub>)<sub>2</sub> (<b>C</b>).' },
    { id: 37, topic: 'Elimination', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion (A):</b> 2-Bromobutane with sodium ethoxide in ethanol gives but-2-ene as major product.<br><b>Reason (R):</b> But-2-ene is more stable than but-1-ene.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R explains A.' }, { text: 'Both A and R are true but R does NOT explain A.' }], answer: 2, explanation: 'Saytzeff elimination prefers more stable, more substituted <b>but-2-ene</b> (6 α-H vs 2 α-H).' },
    { id: 38, topic: 'Alkene Addition', type: 'Single Choice', question: 'The major product obtained in the photobromination below is:', img: 'assets/ch05/p30_03.png', options: [{ img: 'assets/ch05/p30_04.png' }, { img: 'assets/ch05/p30_05.png' }, { img: 'assets/ch05/p30_06.png' }, { img: 'assets/ch05/p31_01.png' }], answer: 2, explanation: 'Br<sub>2</sub>/h&nu; selectively abstracts the <b>3° hydrogen</b> &rarr; 1-bromo-1-methylcyclopentane (<b>C</b>).' },
    { id: 39, topic: 'Properties & Reactions', type: 'Single Choice', question: '(A) &rarr; [Cl<sub>2</sub>/h&nu;] (B) &rarr; [aq.KOH] (C) &rarr; [O] CH<sub>3</sub>CHO. Identify A, B &amp; C:', options: [{ text: 'Ethyl alcohol, Ethyl chloride & Ethane' }, { text: 'Ethane, Ethyl chloride and CH₃–CH₂–OH' }, { text: 'Propane, Propyl chloride and propan-1-ol' }, { text: 'Ethane, Ethyl chloride and CH₃–OH' }], answer: 1, explanation: 'Oxidation yields 2-carbon ethanal (CH<sub>3</sub>CHO) &rArr; C = ethanol, B = ethyl chloride, A = <b>ethane</b>.' },
    { id: 40, topic: 'Halogen Exchange', type: 'Single Choice', question: 'Final compound (C) in the sequence below is:', img: 'assets/ch05/p31_02.png', options: [{ text: 'CH₃–CH₂CH₂I' }, { img: 'assets/ch05/p31_06.png' }, { img: 'assets/ch05/p31_07.png' }, { text: 'CH₃–CH=CHI' }], answer: 0, explanation: 'A = propene &rarr; B = 1-bromopropane (anti-Markovnikov) &rarr; C = <b>1-iodopropane</b> (Finkelstein).' },
    { id: 41, topic: 'Alkene Addition', type: 'Single Choice', question: '<i>tert</i>-Alkyl halide is obtained as major product in:<div class="img-gallery single" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p31_08.png" alt="Rxn 1" /><figcaption>(1)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p31_09.png" alt="Rxn 2" /><figcaption>(2)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p31_10.png" alt="Rxn 3" /><figcaption>(3)</figcaption></figure></div>', options: [{ text: '1 and 3' }, { text: '2 and 3' }, { text: '1, 2 and 3' }, { text: 'only 1' }], answer: 0, explanation: '<b>(1)</b> gives <i>t</i>-butyl bromide (3° radical). <b>(3)</b> rearranges 2° &rarr; 3° carbocation! (2) is anti-Markovnikov (1° halide).' },
    { id: 42, topic: 'SN1 Mechanism', type: 'Single Choice', question: 'Arrange the following in decreasing order of reactivity towards <b>S<sub>N</sub>1 reaction</b>:<div class="img-gallery pair" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p31_11.png" alt="P" /><figcaption>(P)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p31_12.png" alt="Q" /><figcaption>(Q)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p31_13.png" alt="R" /><figcaption>(R)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch05/p31_03.png" alt="S" /><figcaption>(S)</figcaption></figure></div>', options: [{ text: 'S > P > Q > R' }, { text: 'R > Q > P > S' }, { text: 'Q > R > P > S' }, { text: 'S > Q > P > R' }], answer: 1, explanation: 'Substituent effect on benzylic S<sub>N</sub>1 carbocation stability (<i>note: PDF graphics omit the CH<sub>2</sub> label on benzylic Cl</i>): <b>–OH (R, +M) &gt; –CH<sub>3</sub> (Q, +H) &gt; –H (P) &gt; –NO<sub>2</sub> (S, &minus;M)</b>!' },
    { id: 43, topic: 'Classification', type: 'Single Choice', question: 'Which of the following is a <b>2° alkyl halide</b>?', options: [{ text: 'isopropyl chloride' }, { text: 'isobutyl chloride' }, { text: 'n-propyl chloride' }, { text: 'n-butyl chloride' }], answer: 0, explanation: '<b>Isopropyl chloride</b> (CH<sub>3</sub>–CH(Cl)–CH<sub>3</sub>) has –Cl on a secondary (2°) carbon.' },
    { id: 44, topic: 'SN2 Mechanism', type: 'Single Choice', question: 'Which of the following statements is <b>INCORRECT</b>?', options: [{ text: 'SN2 proceeds with stereochemical retention.' }, { text: 'SN2 proceeds with stereochemical inversion.' }, { text: 'SN2 follows second order kinetics.' }, { text: 'SN1 rate: 3° > 2° > 1° >> methyl.' }], answer: 0, explanation: 'S<sub>N</sub>2 always proceeds with <b>Walden inversion</b>, NEVER retention!' },
    { id: 45, topic: 'SN2 Mechanism', type: 'Single Choice', question: 'S<sub>N</sub>2 reaction proceeds through the formation of:', options: [{ text: 'carbocation' }, { text: 'transition state' }, { text: 'free radical' }, { text: 'carbanion' }], answer: 1, explanation: 'Concerted single-step S<sub>N</sub>2 passes through a pentacoordinate <b>transition state</b> (no intermediate).' },
    { id: 46, topic: 'Elimination', type: 'Single Choice', question: 'Among the compounds below, which is <b>most easily dehydrohalogenated</b>?', img: 'assets/ch05/p31_04.png', options: [{ text: 'I' }, { text: 'II' }, { text: 'III' }, { text: 'all with same rate' }], answer: 0, explanation: '<b>(I) chlorocyclohexane</b> has an <i>sp</i><sup>3</sup> C–Cl bond that readily eliminates HCl to cyclohexene; (II) and (III) are vinylic/aryl C(<i>sp</i><sup>2</sup>)–Cl bonds.' },
    { id: 47, topic: 'Properties & Reactions', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> Aryl chlorides and bromides can be easily prepared by EAS of arenes with Cl<sub>2</sub>/Br<sub>2</sub> in the presence of Fe or FeCl<sub>3</sub>.<br><b>Statement II:</b> Retention of configuration is the preservation of spatial arrangement of bonds to an asymmetric centre.', options: [{ text: 'Statement I is correct, but Statement II is incorrect.' }, { text: 'Statement I is incorrect, but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 2, explanation: 'Both statements are exact NCERT definitions and facts.' },
    { id: 48, topic: 'Named Reactions', type: 'Single Choice', question: 'In the preparation of chlorobenzene from aniline, the most suitable reagent is:', options: [{ text: 'Cl₂ / UV light' }, { text: 'Cl₂ / AlCl₃' }, { text: 'NaNO₂ + HCl (273–278 K), then Cu₂Cl₂' }, { text: 'HCl and Cu₂Cl₂' }], answer: 2, explanation: 'Diazotization at 0–5 °C followed by <b>Sandmeyer reaction (Cu<sub>2</sub>Cl<sub>2</sub>)</b> cleanly yields chlorobenzene.' },
    { id: 49, topic: 'SN2 Mechanism', type: 'Single Choice', question: 'Tertiary alkyl halides are practically inert to S<sub>N</sub>2 substitution because of:', options: [{ text: 'steric hindrance' }, { text: 'inductive effect' }, { text: 'instability' }, { text: 'insolubility' }], answer: 0, explanation: 'Three alkyl groups completely shield the backside carbon from nucleophilic attack (<b>steric hindrance</b>).' },
    { id: 50, topic: 'Preparation from Alcohols', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> Reactivity of alcohols with Lucas reagent is 3° &gt; 2° &gt; 1°.<br><b>Statement II:</b> Direct iodination of arenes is reversible and requires an oxidizing agent (HNO<sub>3</sub>, HIO<sub>4</sub>) to oxidize HI.', options: [{ text: 'Statement I is correct, but Statement II is incorrect.' }, { text: 'Statement I is incorrect, but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 2, explanation: 'Both statements are exact NCERT facts!' }
  ]
};
