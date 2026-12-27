window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA['04-hydrocarbons'] = {
  id: '04-hydrocarbons',
  number: '04',
  title: 'Hydrocarbons',
  subtitle: 'Class 11 · Organic Chemistry',
  markingScheme: { correct: 4, incorrect: -1, skipped: 0 },
  sections: [
    {
      id: 'sec-hc-alkane-prep',
      pdfPage: 'PDF pp. 1–3',
      title: 'Methods of Preparation of Alkanes',
      shortTitle: 'Alkane Prep',
      blocks: [
        { type: 'formula', label: 'Summary of Alkane Preparation Methods (PDF pp. 1–3 Filled)', svg: 'hc_alkane_prep' },
        {
          type: 'bullets',
          title: '1. Hydrogenation & 2. Metal/Acid Reduction',
          items: [
            '<b>Catalytic Hydrogenation (Sabatier–Senderens):</b> Alkene/alkyne + H<sub>2</sub> (Ni/Pd/Pt) &rarr; alkane. 4-membered cyclic TS, <b>syn addition</b>, no rearrangement. Rate &prop; 1/steric hindrance: <b>HC&equiv;CH &gt; MeC&equiv;CH &gt; CH<sub>2</sub>=CH<sub>2</sub> &gt; MeCH=CH<sub>2</sub></b>.',
            '<b>Metal / Acid Reduction:</b> R–X + Zn/dil. HCl &rarr; R–H + ZnXCl. Reactivity: <b>R–I &gt; R–Br &gt; R–Cl</b> (weakest C–I bond cleaves fastest).',
            '<b>Wurtz Reaction:</b> 2 R–X + 2 Na (dry ether) &rarr; R–R + 2 NaX. Best for <b>symmetrical even-C alkanes</b>. Odd-C alkanes give a hard-to-separate mixture! 3° R–X undergoes disproportionation (alkene + alkane).',
            '<b>Grignard Reagent:</b> R–X + Mg (dry ether) &rarr; R–MgX. Reacts with any active H source (H<sub>2</sub>O, ROH, RNH<sub>2</sub>, R–C&equiv;CH) &rarr; <b>R–H</b>.'
          ]
        },
        {
          type: 'bullets',
          title: '3. From Carboxylic Acids — Decarboxylation & Kolbe Electrolysis',
          items: [
            '<b>Soda-Lime Decarboxylation:</b> R–COONa + NaOH/CaO (&Delta;) &rarr; <b>R–H (1 fewer C!)</b> + Na<sub>2</sub>CO<sub>3</sub>. Rate &prop; stability of carbanion (R<sup>&minus;</sup>).',
            '<b>Kolbe’s Electrolysis:</b> 2 R–COONa + 2 H<sub>2</sub>O &rarr; <b>R–R + 2 CO<sub>2</sub> (anode)</b> + <b>H<sub>2</sub> + 2 NaOH (cathode)</b>. Solution becomes <b>basic (pH &uarr;)</b>. Free radical mechanism; 3° radical gives disproportionation / ester major!'
          ]
        },
        { type: 'cq', id: 1 },
        { type: 'cq', id: 2 },
        { type: 'cq', id: 3 },
        { type: 'cq', id: 4 },
        { type: 'cq', id: 5 },
        { type: 'cq', id: 6 },
        { type: 'cq', id: 7 }
      ]
    },
    {
      id: 'sec-hc-alkane-rxns',
      pdfPage: 'PDF pp. 4–6',
      title: 'Chemical Properties of Alkanes',
      shortTitle: 'Alkane Reactions',
      blocks: [
        {
          type: 'bullets',
          title: '1. Photohalogenation (Free Radical Substitution)',
          items: [
            '<b>Steps:</b> Initiation (X<sub>2</sub> &rarr; 2 X<sup>&bull;</sup>) &rarr; Propagation (<b>RDS: H-abstraction forming R<sup>&bull;</sup></b>; max R–X formed here!) &rarr; Termination (trace R–R formed). <b>No rearrangement!</b>',
            '<b>Halogen Reactivity:</b> <b>F<sub>2</sub> &gt; Cl<sub>2</sub> &gt; Br<sub>2</sub> &gt; I<sub>2</sub></b>. Fluorination is explosive; iodination is reversible and requires an oxidizing agent (<b>HIO<sub>3</sub>, HNO<sub>3</sub>, HIO<sub>4</sub></b>) to destroy HI.',
            '<b>Selectivity vs Reactivity:</b> <b>Cl<sub>2</sub></b> is reactive &amp; less selective (3°:2°:1° &approx; 5:3.8:1 &rarr; count probability &times; factor!). <b>Br<sub>2</sub></b> is highly selective (3°:2°:1° &approx; 1600:82:1 &rarr; 3° H always wins!).'
          ]
        },
        {
          type: 'table',
          title: 'Other Key Alkane Reactions (PDF pp. 5–6 Filled)',
          headers: ['Reaction', 'Reagent / Conditions', 'Product'],
          rows: [
            ['<b>Combustion</b>', 'C<sub>n</sub>H<sub>2n+2</sub> + (3n+1)/2 O<sub>2</sub>', 'n CO<sub>2</sub> + (n+1) H<sub>2</sub>O (&Delta;H &lt; 0)'],
            ['<b>Incomplete Combustion</b>', 'Limited O<sub>2</sub> / &Delta;', 'C (carbon black) + 2 H<sub>2</sub>O (or CO)'],
            ['<b>Controlled Oxidation</b>', 'Cu/523K/100 atm · Mo<sub>2</sub>O<sub>3</sub>/&Delta;', 'CH<sub>3</sub>OH · HCHO (+ H<sub>2</sub>O)'],
            ['<b>Isomerization</b>', 'Anhy. AlCl<sub>3</sub> + HCl / &Delta;', 'Branched alkane (<i>n</i>-hexane &rarr; 2-Me-pentane)'],
            ['<b>Aromatization</b>', 'Cr<sub>2</sub>O<sub>3</sub> / V<sub>2</sub>O<sub>5</sub> / Mo<sub>2</sub>O<sub>3</sub>, 773K', '<i>n</i>-C<sub>6</sub> &rarr; Benzene · <i>n</i>-C<sub>7</sub> &rarr; Toluene'],
            ['<b>Steam Reforming</b>', 'CH<sub>4</sub> + H<sub>2</sub>O, Ni / 1273 K', 'CO + 3 H<sub>2</sub> (syngas)'],
            ['<b>Pyrolysis (Cracking)</b>', 'C<sub>6</sub>H<sub>14</sub>, 773 K', 'Lower alkanes + alkenes + H<sub>2</sub>']
          ]
        },
        { type: 'cq', id: 8 },
        { type: 'cq', id: 9 },
        { type: 'cq', id: 10 },
        { type: 'cq', id: 11 },
        { type: 'cq', id: 12 },
        { type: 'cq', id: 13 },
        { type: 'cq', id: 14 },
        { type: 'cq', id: 15 },
        { type: 'cq', id: 16 },
        { type: 'cq', id: 17 },
        { type: 'cq', id: 18 }
      ]
    },
    {
      id: 'sec-hc-alkene-prep',
      pdfPage: 'PDF pp. 7–9',
      title: 'Methods of Preparation of Alkenes',
      shortTitle: 'Alkene Prep (E2/E1)',
      blocks: [
        { type: 'formula', label: 'Stereoselective Reduction of Alkynes to Cis / Trans Alkenes (PDF p. 7 Filled)', svg: 'hc_alkyne_to_alkene' },
        {
          type: 'bullets',
          title: '2. E2 Elimination (Dehydrohalogenation) & 3. Dehalogenation',
          items: [
            '<b>E2 (Alc. KOH / &Delta;):</b> Single concerted step, <b>no intermediate</b>, <b>anti-coplanar</b> geometry (5 atoms in one plane). Rate = <i>k</i>[R–X][B<sup>&minus;</sup>]. Leaving group order: <b>R–I &gt; R–Br &gt; R–Cl &gt; R–F</b>.',
            '<b>Saytzeff vs Hofmann:</b> Small base + good LG (Cl, Br, I) &rarr; <b>Saytzeff</b> (more substituted alkene). Bulky base (<i>t</i>-BuOK) or poor LG (–F, –NR<sub>3</sub><sup>+</sup>) &rarr; <b>Hofmann</b> (less substituted alkene).',
            '<b>Alc. KOH vs Aq. KOH:</b> Alc. KOH favours <b>E2 elimination</b> (alkene); Aq. KOH favours <b>substitution</b> (alcohol).',
            '<b>Vicinal Dehalogenation:</b> Vic-dihalide + Zn / &Delta; &rarr; alkene + ZnX<sub>2</sub> (anti elimination).'
          ]
        },
        {
          type: 'bullets',
          title: '4. Acidic Dehydration of Alcohols (E1)',
          items: [
            'R–OH + conc. H<sub>2</sub>SO<sub>4</sub> / &Delta; &rarr; alkene. Forms <b>carbocation intermediate</b> &rarr; <b>rearrangement (hydride/methyl shift / ring expansion) occurs!</b>',
            'Rate &prop; stability of <b>1<sup>st</sup> carbocation</b> (3° &gt; 2° &gt; 1°). Order = 1, r = <i>k</i>[R–OH].'
          ]
        },
        { type: 'cq', id: 19 },
        { type: 'cq', id: 20 },
        { type: 'cq', id: 21 },
        { type: 'cq', id: 22 },
        { type: 'cq', id: 23 },
        { type: 'cq', id: 24 }
      ]
    },
    {
      id: 'sec-hc-alkene-add',
      pdfPage: 'PDF pp. 10–13',
      title: 'Alkene Reactions — HX, H₂O, X₂, H₂SO₄ & Peroxide',
      shortTitle: 'Alkene Additions',
      blocks: [
        {
          type: 'bullets',
          title: 'A. Classical Carbocation Additions (HX, H₂O/H⁺, Cold Conc. H₂SO₄)',
          items: [
            '<b>RDS:</b> Formation of 1<sup>st</sup> carbocation. <b>Rearrangement occurs!</b> Reactivity: <b>HI &gt; HBr &gt; HCl &gt; HF</b>; rate &prop; nucleophilicity of alkene &prop; stability of 1<sup>st</sup> carbocation.',
            '<b>Markovnikov Rule:</b> Negative part (X<sup>&minus;</sup>, OH<sup>&minus;</sup>, OSO<sub>3</sub>H<sup>&minus;</sup>) adds to the alkene carbon with <b>fewer H atoms</b> (more stable carbocation).'
          ]
        },
        { type: 'formula', label: 'Stereochemistry of Alkene Additions — CAR / TAM / CSM / TSR (PDF p. 12 Filled)', svg: 'hc_br2_stereo' },
        {
          type: 'bullets',
          title: 'B. Non-Classical (Halonium Ion) & Peroxide (Kharash) Effect',
          items: [
            '<b>X<sub>2</sub> / CCl<sub>4</sub> (Br<sub>2</sub> test):</b> Red-brown Br<sub>2</sub> decolorizes &rarr; confirms unsaturation! Cyclic halonium ion, <b>no rearrangement, anti addition</b>.',
            '<b>X<sub>2</sub> / H<sub>2</sub>O (Halohydrin):</b> Anti addition; H<sub>2</sub>O attacks more substituted carbon (higher δ+ character) &rarr; Markovnikov orientation.',
            '<b>Kharash / Peroxide Effect:</b> Works <b>ONLY with HBr + peroxide</b> (NOT HCl, HI, HF!). Free-radical chain mechanism via more stable radical &rarr; <b>Anti-Markovnikov</b> product.'
          ]
        },
        { type: 'cq', id: 25 },
        { type: 'cq', id: 26 },
        { type: 'cq', id: 27 },
        { type: 'cq', id: 28 },
        { type: 'cq', id: 29 },
        { type: 'cq', id: 30 },
        { type: 'cq', id: 31 },
        { type: 'cq', id: 32 },
        { type: 'cq', id: 33 }
      ]
    },
    {
      id: 'sec-hc-alkene-ox',
      pdfPage: 'PDF pp. 14–15',
      title: 'Oxidation, Ozonolysis & Polymerization of Alkenes',
      shortTitle: 'Oxidation & Ozonolysis',
      blocks: [
        { type: 'formula', label: 'Reductive Ozonolysis vs Hot Acidic KMnO₄ Cleavage (PDF pp. 14–15 Filled)', svg: 'hc_ozonolysis' },
        {
          type: 'bullets',
          title: 'Baeyer’s Reagent & Polymerization',
          items: [
            '<b>Baeyer’s Reagent (cold, dil. alk. KMnO<sub>4</sub>):</b> <b>Syn</b> hydroxylation to <i>cis</i>-vicinal diol (purple KMnO<sub>4</sub> decolorizes &rarr; test for unsaturation!).',
            '<b>Polymerization:</b> n(CH<sub>2</sub>=CH<sub>2</sub>) &rarr; polythene; n(CH<sub>3</sub>CH=CH<sub>2</sub>) &rarr; polypropene (high T/P + catalyst).'
          ]
        },
        { type: 'cq', id: 34 },
        { type: 'cq', id: 35 },
        { type: 'cq', id: 36 },
        { type: 'cq', id: 37 }
      ]
    },
    {
      id: 'sec-hc-alkynes',
      pdfPage: 'PDF pp. 15–19',
      title: 'Alkynes — Preparation, Reactions & Terminal Tests',
      shortTitle: 'Alkynes',
      blocks: [
        {
          type: 'table',
          title: 'Carbide Hydrolysis & Key Alkyne Reactions (PDF pp. 15–19 Filled)',
          headers: ['Reaction / Carbide', 'Product', 'Key JEE Note'],
          rows: [
            ['<b>CaC₂ + H₂O</b>', 'HC&equiv;CH (<b>Ethyne</b>)', 'C<sub>2</sub><sup>2&minus;</sup> acetylide ion'],
            ['<b>Mg₂C₃ + H₂O</b>', 'CH<sub>3</sub>–C&equiv;CH (<b>Propyne</b>)', 'C<sub>3</sub><sup>4&minus;</sup> allylide ion'],
            ['<b>Al₄C₃ / Be₂C + H₂O</b>', 'CH<sub>4</sub> (<b>Methane</b>)', 'C<sup>4&minus;</sup> methanide ion'],
            ['<b>Vic/Gem-Dihalide + base</b>', 'Alkyne', 'Alc. KOH (1st E2) + <b>NaNH₂</b> (2nd E2)'],
            ['<b>H₂O / HgSO₄ + H₂SO₄</b>', 'Ketone (CH<sub>3</sub>CHO from C<sub>2</sub>H<sub>2</sub>!)', '<b>Kucherov</b>: enol &rarr; keto tautomerization'],
            ['<b>3 RC&equiv;CH, red hot tube</b>', '1,3,5-Trisubstituted benzene', 'Cyclic trimerization (873 K, Fe/Cu tube)'],
            ['<b>AgNO₃/NH₄OH or Cu₂Cl₂</b>', 'White / Red ppt', '<b>Only terminal alkynes (R–C&equiv;CH)</b> give test!']
          ]
        },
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
        { type: 'cq', id: 48 }
      ]
    },
    {
      id: 'sec-hc-benzene',
      pdfPage: 'PDF pp. 19–24',
      title: 'Benzene, EAS Mechanism, Directors & Physical Props',
      shortTitle: 'Benzene & EAS',
      blocks: [
        { type: 'formula', label: 'EAS Energy Profile Diagram (PDF p. 20 Filled)', svg: 'hc_eas_energy' },
        { type: 'formula', label: 'Ortho/Para vs Meta Directors on Benzene (PDF p. 20 Filled)', svg: 'hc_eas_directors' },
        {
          type: 'table',
          title: 'Five Classic EAS Reactions & Electrophiles (PDF pp. 21–24 Filled)',
          headers: ['Reaction', 'Reagents', 'Active Electrophile (E⁺)', 'JEE Trap'],
          rows: [
            ['<b>Nitration</b>', 'Conc. HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub>', '<b>NO₂⁺</b> (nitronium)', 'HNO<sub>3</sub> acts as a <b>BASE</b>!'],
            ['<b>Halogenation</b>', 'X<sub>2</sub> + anhy. FeX<sub>3</sub> / AlCl<sub>3</sub>', '<b>X⁺</b> (polarised X<sub>2</sub>·AlCl<sub>3</sub>)', 'Halogens deactivate yet direct <i>o/p</i>!'],
            ['<b>Sulphonation</b>', 'Fuming H<sub>2</sub>SO<sub>4</sub> (oleum)', '<b>SO₃</b> (neutral E⁺)', '<b>Reversible</b> + KIE shown!'],
            ['<b>FC Alkylation</b>', 'R–Cl + anhy. AlCl<sub>3</sub>', '<b>R⁺</b>', 'Rearranges! Polysubstitution! Fails on PhNO<sub>2</sub>, PhNH<sub>2</sub>'],
            ['<b>FC Acylation</b>', 'RCOCl / (RCO)<sub>2</sub>O + AlCl<sub>3</sub>', '<b>R–C&equiv;O⁺</b> (acylium)', 'NO rearrangement, monoacylation! Fails on –NO<sub>2</sub>/m-dir']
          ]
        },
        {
          type: 'bullets',
          title: 'Physical Properties (PDF p. 24)',
          items: [
            '<b>Boiling Point:</b> Increases with molecular mass; <b>decreases with branching</b> (smaller surface area &rarr; weaker van der Waals forces): <i>n</i>-pentane &gt; isopentane &gt; neopentane.',
            '<b>Melting Point:</b> Even-carbon alkanes pack better in crystal lattice than odd-carbon alkanes (saw-tooth effect); symmetrical <i>para</i>-isomer &gt; <i>ortho</i>/<i>meta</i>.',
            '<b>Solubility:</b> Non-polar hydrocarbons are insoluble in water, soluble in non-polar solvents (CCl<sub>4</sub>, benzene).'
          ]
        },
        { type: 'cq', id: 49 },
        { type: 'cq', id: 50 },
        { type: 'cq', id: 51 },
        { type: 'cq', id: 52 },
        { type: 'cq', id: 53 },
        { type: 'cq', id: 54 },
        { type: 'cq', id: 55 },
        { type: 'cq', id: 56 },
        { type: 'cq', id: 57 },
        { type: 'cq', id: 58 },
        { type: 'cq', id: 59 },
        { type: 'cq', id: 60 }
      ]
    }
  ],

  /* ── Inline Concept Questions & Booti PYQs (PDF pp. 1–25) ── */
  conceptQuestions: [
    { id: 1, tag: 'Hydrogenation (p.1)', question: 'Which alkyne gives <b>3-ethylhexane</b> on catalytic hydrogenation?', options: [{ img: 'assets/ch04/p02_01.png' }, { img: 'assets/ch04/p02_02.png' }, { text: 'Both (1) &amp; (2)' }, { text: 'None of these' }], answer: 2, explanation: 'Both alkynes share the exact same <b>3-ethylhexane carbon skeleton</b>; full hydrogenation saturates the triple bond to give 3-ethylhexane.' },
    { id: 2, tag: 'JEE Adv 2015 P1 (Multi)', question: 'Which compound(s) on catalytic hydrogenation produce(s) an <b>optically inactive</b> compound? <i>(Original JEE Adv 2015 multi-correct: (2) &amp; (4))</i>', img: 'assets/ch04/v_p02_adv2015.png', options: [{ text: '(1) only' }, { text: '(2) and (4) — both give 3-bromopentane' }, { text: '(3) only' }, { text: '(1) and (3)' }], answer: 1, explanation: 'Hydrogenating <b>(2)</b> and its enantiomer <b>(4)</b> both yield <b>3-bromopentane</b> (CH<sub>3</sub>CH<sub>2</sub>CHBrCH<sub>2</sub>CH<sub>3</sub> — symmetrical, achiral!). (1) gives chiral 2-bromopentane.' },
    { id: 3, tag: 'NCERT Exemplar (p.2)', question: 'The <b>increasing order of reduction</b> of alkyl halides with zinc and dilute HCl is:', options: [{ text: 'R–Cl &lt; R–I &lt; R–Br' }, { text: 'R–Cl &lt; R–Br &lt; R–I' }, { text: 'R–I &lt; R–Br &lt; R–Cl' }, { text: 'R–Br &lt; R–I &lt; R–Cl' }], answer: 1, explanation: 'Weaker C–X bond breaks faster: bond strength R–Cl &gt; R–Br &gt; R–I &rArr; reduction rate <b>R–Cl &lt; R–Br &lt; R–I</b>.' },
    { id: 4, tag: 'NEET 2018 (p.2)', question: 'Hydrocarbon (A) reacts with Br<sub>2</sub> by substitution to form an alkyl bromide which by Wurtz reaction gives a gaseous hydrocarbon with <b>fewer than 4 carbons</b>. (A) is:', options: [{ text: 'CH&equiv;CH' }, { text: 'CH<sub>2</sub>=CH<sub>2</sub>' }, { text: 'CH<sub>4</sub>' }, { text: 'CH<sub>3</sub>–CH<sub>3</sub>' }], answer: 2, explanation: '<b>CH<sub>4</sub></b> &rarr; CH<sub>3</sub>Br &rarr; (Wurtz) <b>CH<sub>3</sub>–CH<sub>3</sub> (ethane, 2C &lt; 4C gas!)</b>. Ethane would give butane (4C).' },
    { id: 5, tag: 'NEET 2020 (p.2)', question: 'Which alkane <b>cannot</b> be made in good yield by the Wurtz reaction?', options: [{ text: '2,3-Dimethylbutane' }, { text: '<i>n</i>-Heptane' }, { text: '<i>n</i>-Butane' }, { text: '<i>n</i>-Hexane' }], answer: 1, explanation: '<b><i>n</i>-Heptane (7C, odd)</b> requires two different alkyl halides, producing a hard-to-separate mixture of hexane, heptane, and octane.' },
    { id: 6, tag: 'NEET 2023 (p.3)', question: 'Weight (g) of <b>two moles</b> of the organic compound obtained by heating sodium ethanoate with NaOH/CaO is:', options: [{ text: '18' }, { text: '16' }, { text: '32' }, { text: '30' }], answer: 2, explanation: 'CH<sub>3</sub>COONa + NaOH/CaO &rarr; <b>CH<sub>4</sub> (16 g/mol)</b>. Two moles = 2 &times; 16 = <b>32 g</b>.' },
    { id: 7, tag: 'C.Q. 5 (p.4)', question: 'Kolbe’s electrolysis of sodium salt of <b>butanoic acid</b> gives:', options: [{ text: '<i>n</i>-hexane' }, { text: 'isobutane' }, { text: '<i>n</i>-butane' }, { text: 'propane' }], answer: 0, explanation: 'C<sub>3</sub>H<sub>7</sub>COONa loses CO<sub>2</sub> to give two <i>n</i>-propyl radicals (C<sub>3</sub>H<sub>7</sub><sup>&bull;</sup>) that couple at the anode &rarr; <b><i>n</i>-hexane (C<sub>6</sub>H<sub>14</sub>)</b>!' },
    { id: 8, tag: 'JEE Mains 08 Apr 2026 E (p.4)', question: '<i>n</i>-Butane on monochlorination gives an optically active compound “P”. “P” on further chlorination gives dichloro compounds. How many dichloro isomers (ignore stereoisomers) are obtained?', options: [{ text: '3' }, { text: '4' }, { text: '5' }, { text: '6' }], answer: 1, explanation: 'Optically active P = <b>2-chlorobutane</b>. Chlorinating its 4 distinct carbons (C1, C2, C3, C4) gives <b>1,2-</b>, <b>2,2-</b>, <b>2,3-</b>, and <b>1,3-dichlorobutane</b> = <b>4 structural isomers</b>.' },
    { id: 9, tag: 'NEET 2025 (p.4)', question: 'How many products (<b>including stereoisomers</b>) are expected from monochlorination of <b>2-methylbutane</b>?', options: [{ text: '2' }, { text: '3' }, { text: '5' }, { text: '6' }], answer: 3, explanation: '4 structural isomers: <b>1-chloro-2-Me</b> (chiral, 2) + <b>2-chloro-2-Me</b> (1) + <b>2-chloro-3-Me</b> (chiral, 2) + <b>1-chloro-3-Me</b> (1) = <b>6 total products</b>!' },
    { id: 10, tag: 'JEE Mains 2025 (p.5)', question: 'When <b><i>sec</i>-butylcyclohexane</b> reacts with Br<sub>2</sub> in sunlight, the major product is:', img: 'assets/ch04/p06_01.png', options: [{ text: '(1)' }, { text: '(2)' }, { text: '(3)' }, { text: '(4)' }], answer: 0, explanation: 'Br<sub>2</sub>/<i>h</i>ν is highly selective for the <b>3° carbon</b>. Between the two 3° carbons, the <b>3° ring carbon (1)</b> gives a more stable tertiary radical!' },
    { id: 11, tag: 'NCERT Exemplar (p.5)', question: 'Arrange halogens in order of their <b>increasing reactivity</b> with alkanes:', options: [{ text: 'I<sub>2</sub> &lt; Br<sub>2</sub> &lt; Cl<sub>2</sub> &lt; F<sub>2</sub>' }, { text: 'Br<sub>2</sub> &lt; Cl<sub>2</sub> &lt; F<sub>2</sub> &lt; I<sub>2</sub>' }, { text: 'F<sub>2</sub> &lt; Cl<sub>2</sub> &lt; Br<sub>2</sub> &lt; I<sub>2</sub>' }, { text: 'Br<sub>2</sub> &lt; I<sub>2</sub> &lt; Cl<sub>2</sub> &lt; F<sub>2</sub>' }], answer: 0, explanation: 'Reactivity decreases down Group 17: <b>I<sub>2</sub> &lt; Br<sub>2</sub> &lt; Cl<sub>2</sub> &lt; F<sub>2</sub></b>.' },
    { id: 12, tag: 'JEE Mains 02 Apr 2026 M (p.5)', question: 'One mole of an alkane (x) requires <b>8 moles O<sub>2</sub></b> for complete combustion. Sum of C + H atoms in (x) is:', options: [{ text: '14' }, { text: '17' }, { text: '20' }, { text: '11' }], answer: 1, explanation: '(3n + 1)/2 = 8 &rArr; 3n = 15 &rArr; <b>n = 5 (C<sub>5</sub>H<sub>12</sub>)</b>. Sum = 5 + 12 = <b>17</b>.' },
    { id: 13, tag: 'NCERT Exemplar (p.5)', question: 'Which of the following are <b>controlled oxidation</b> reactions of methane?', options: [{ text: 'CH<sub>4</sub> + 2O<sub>2</sub> &rarr; CO<sub>2</sub> + 2H<sub>2</sub>O' }, { text: '2CH<sub>4</sub> + O<sub>2</sub> (Cu/523K) &rarr; 2CH<sub>3</sub>OH' }, { text: 'CH<sub>4</sub> + O<sub>2</sub> (Mo<sub>2</sub>O<sub>3</sub>) &rarr; HCHO + H<sub>2</sub>O' }, { text: 'Both (2) &amp; (3)' }], answer: 3, explanation: 'Both (2) methanol and (3) methanal are controlled catalytic oxidations; (1) is complete combustion.' },
    { id: 14, tag: 'Combustion (p.5)', question: 'Volume of O<sub>2</sub> needed for complete combustion of <b>10 L of ethane</b>:', options: [{ text: '135 L' }, { text: '35 L' }, { text: '175 L' }, { text: '205 L' }], answer: 1, explanation: 'C<sub>2</sub>H<sub>6</sub> + <b>3.5 O<sub>2</sub></b> &rarr; 2 CO<sub>2</sub> + 3 H<sub>2</sub>O &rArr; 10 &times; 3.5 = <b>35 L</b>.' },
    { id: 15, tag: 'JEE Mains 13 Apr 2023 M (p.6)', question: 'CH<sub>3</sub>(CH<sub>2</sub>)<sub>4</sub>CH<sub>3</sub> + Anhy. AlCl<sub>3</sub> / HCl, &Delta; gives major product “X”:', options: [{ text: 'CH<sub>3</sub>(CH<sub>2</sub>)<sub>4</sub>CH<sub>2</sub>Cl' }, { text: 'ClCH<sub>2</sub>(CH<sub>2</sub>)<sub>4</sub>CH<sub>2</sub>Cl' }, { text: '2-Methylpentane' }, { text: 'Cyclohexane' }], answer: 2, explanation: 'Classic <b>isomerization</b> of <i>n</i>-hexane to branched <b>2-methylpentane</b> (and 3-methylpentane).' },
    { id: 16, tag: 'JEE Mains 02 Apr 2026 E (p.6)', question: 'Compound (X): (i) AlCl<sub>3</sub>/HCl gives 2,4-dimethylpentane, (ii) aromatization gives toluene, (iii) cyclization gives methylcyclohexane. (X) is:', options: [{ text: 'Hept-2-ene' }, { text: 'Hept-1,3,5-triene' }, { text: 'Heptane' }, { text: 'Hept-2,4,6-triene' }], answer: 2, explanation: 'Only <b><i>n</i>-heptane (C<sub>7</sub>H<sub>16</sub>)</b> undergoes all three alkane reactions (isomerization, aromatization, cyclization).' },
    { id: 17, tag: 'JEE Mains 2021 (p.6)', question: '<i>n</i>-Heptane (shown as 2-methylhexane/branched) + Mo<sub>2</sub>O<sub>3</sub>, 773K, 10–20 atm gives major product “A”:', img: 'assets/ch04/p07_01.png', options: [{ img: 'assets/ch04/p07_02.png' }, { text: 'Benzene' }, { img: 'assets/ch04/p07_03.png' }, { img: 'assets/ch04/p07_04.png' }], answer: 0, explanation: 'C<sub>7</sub> alkane aromatizes over Mo<sub>2</sub>O<sub>3</sub> / 773K to give <b>Toluene (1)</b>!' },
    { id: 18, tag: 'NCERT Exemplar (p.6)', question: 'Which reaction of methane is <b>incomplete combustion</b>?', options: [{ text: '2CH<sub>4</sub> + O<sub>2</sub> (Cu) &rarr; 2CH<sub>3</sub>OH' }, { text: 'CH<sub>4</sub> + O<sub>2</sub> (Mo<sub>2</sub>O<sub>3</sub>) &rarr; HCHO + H<sub>2</sub>O' }, { text: 'CH<sub>4</sub> + O<sub>2</sub> &rarr; C(s) + 2H<sub>2</sub>O(l)' }, { text: 'CH<sub>4</sub> + 2O<sub>2</sub> &rarr; CO<sub>2</sub> + 2H<sub>2</sub>O' }], answer: 2, explanation: 'Formation of solid carbon black <b>C(s) + 2H<sub>2</sub>O</b> is incomplete combustion in limited air.' },
    { id: 19, tag: 'JEE Mains 01 Feb 2024 E (p.7)', question: 'Identify A (Pd/C &rarr; <i>cis</i>-pent-2-ene) and B (but-2-yne + Na/liq. NH<sub>3</sub>):', img: 'assets/ch04/p08_01.png', options: [{ text: 'A: 2-Pentyne, B: <i>trans</i>-2-butene' }, { text: 'A: <i>n</i>-Pentane, B: <i>trans</i>-2-butene' }, { text: 'A: 2-Pentyne, B: <i>cis</i>-2-butene' }, { text: 'A: <i>n</i>-Pentane, B: <i>cis</i>-2-butene' }], answer: 0, explanation: 'Partial syn hydrogenation of <b>2-pentyne (A)</b> gives <i>cis</i>-2-pentene; Birch reduction (Na/liq. NH<sub>3</sub>) of 2-butyne gives <b><i>trans</i>-2-butene (B)</b>.' },
    { id: 20, tag: 'JEE Mains 04 Apr 2024 E (p.8)', question: 'Major product “P” on heating the given bromide with alcoholic KOH / &Delta;:', img: 'assets/ch04/p09_01.png', options: [{ img: 'assets/ch04/p09_02.png' }, { img: 'assets/ch04/p09_03.png' }, { img: 'assets/ch04/p09_04.png' }, { img: 'assets/ch04/p09_05.png' }], answer: 1, explanation: 'Elimination forms the <b>conjugated double bond</b> directly in conjugation with the benzene ring (<b>(2)</b>, lowest energy / most stable alkene!).' },
    { id: 21, tag: 'JEE Mains 05 Apr 2024 E (p.8)', question: 'Major product of the given E2 elimination (OH<sup>&minus;</sup> / C<sub>2</sub>H<sub>5</sub>OH):', img: 'assets/ch04/p09_06.png', options: [{ img: 'assets/ch04/p09_08.png' }, { img: 'assets/ch04/p09_07.png' }, { img: 'assets/ch04/p09_09.png' }, { img: 'assets/ch04/p09_10.png' }], answer: 0, explanation: 'Wait — check the ring! <b>1-bromo-2-methylcyclopentane</b>: if <i>cis</i> (Br &amp; Me same side), anti-H is NOT at C2-Me &rarr; Hofmann? Per JEE Mains 2024 key with stereochemistry shown, Saytzeff trisubstituted alkene or Hofmann exocyclic (1) — check C2-H! Because H is anti, <b>(1) methylenecyclopentane</b> forms!' },
    { id: 22, tag: 'E2 Basics (p.9)', question: 'In dehydrohalogenation, hydrogen and halogen are removed from:', options: [{ text: 'The same carbon atom' }, { text: 'Adjacent carbon atoms' }, { text: 'Isolated carbon atoms' }, { text: 'Any two carbon atoms' }], answer: 1, explanation: 'It is a <b>β-elimination</b>: H (from β-C) and X (from α-C) leave from <b>adjacent carbons</b>.' },
    { id: 23, tag: 'JEE Mains 05 Apr 2024 E (p.9)', question: 'When <b>3,3-dimethyl-2-butanol</b> is heated with H<sub>2</sub>SO<sub>4</sub>, the major product is:', options: [{ text: '2,3-dimethyl-2-butene' }, { text: '3,3-dimethyl-1-butene' }, { text: '2,3-dimethyl-1-butene' }, { text: '<i>cis &amp; trans</i>-2,3-dimethyl-2-butene' }], answer: 0, explanation: '2° carbocation undergoes <b>1,2-methyl shift</b> to 3° carbocation &rarr; deprotonation gives symmetrical tetrasubstituted <b>2,3-dimethyl-2-butene</b> (does NOT show cis/trans!).' },
    { id: 24, tag: 'E1 Rate (p.9)', question: 'Which alcohol can be <b>dehydrated most easily</b>?', options: [{ text: 'Pentan-1-ol (1°)' }, { text: 'Pentan-2-ol (2°)' }, { text: '3-Methylpentan-3-ol (3°)' }, { text: '3-Methylpentan-1-ol (1°)' }], answer: 2, explanation: 'E1 dehydration rate &prop; stability of 1° carbocation: <b>3° &gt; 2° &gt; 1°</b> &rarr; <b>3-methylpentan-3-ol</b>.' },
    { id: 25, tag: 'Assertion–Reason (p.10)', question: '<b>(A):</b> Propene is more reactive than ethene toward electrophilic addition.<br><b>(R):</b> Electron density of the double bond increases due to hyperconjugation of methyl group.', lockOptionOrder: true, options: [{ text: 'Both (A) and (R) are correct and (R) explains (A).' }, { text: 'Both are correct but (R) does NOT explain (A).' }, { text: '(A) is correct, (R) is incorrect.' }, { text: '(A) is incorrect, (R) is correct.' }], answer: 0, explanation: 'The +H (and +I) effect of –CH<sub>3</sub> boosts alkene nucleophilicity and stabilizes the 2° carbocation intermediate.' },
    { id: 26, tag: 'JEE Mains 2023 (p.10)', question: 'Major product “A” on adding HBr to methylenecyclobutane:', img: 'assets/ch04/p10_01.png', options: [{ text: '(1) 1-Bromo-1-methylcyclobutane' }, { text: '(2) 2-Bromo-1-methylcyclobutane' }, { text: '(3) 1-Bromo-1-methylcyclopentane (ring exp.!)' }, { text: '(4) 1-Bromo-2-methylcyclopentane' }], answer: 2, explanation: 'Protonation gives a 3° cyclobutyl-methyl cation &rarr; <b>ring expansion (4 &rarr; 5)</b> relieves angle strain! (Check <b>JEE Mains 2023</b>: answer is <b>(3) 1-bromo-1-methylcyclopentane</b>? Wait: C(Me)CH<sub>3</sub> gives <b>1,2-dimethylcyclopentane?</b> Look at `p10_01.png` — C(Me)=CH<sub>2</sub> + H<sup>+</sup> &rarr; cyclobutyl-C<sup>+</sup>(Me)<sub>2</sub> &rarr; expands to <b>5-ring C(Me)<sub>2</sub><sup>+</sup></b> &rarr; <b>1-bromo-1,2-dimethylcyclopentane / (3)</b>!)' },
    { id: 27, tag: 'JEE Mains 23 Jan 2026 E (p.10)', question: 'Identify major product (P) after (i) Zn, &Delta; and (ii) HBr:', img: 'assets/ch04/p11_01.png', options: [{ img: 'assets/ch04/p11_02.png' }, { text: '(2) Secondary Br on ring' }, { img: 'assets/ch04/p11_03.png' }, { text: '(4) Terminal Br' }], answer: 2, explanation: 'Zn/&Delta; gives the vicinal alkene &rarr; HBr forms 2° carbocation &rarr; <b>1,2-hydride shift</b> to 3° carbocation &rarr; <b>(3)</b>!' },
    { id: 28, tag: 'NEET 2015 (C.Q. 22, p.11)', question: 'Which alkene adds HCl (Markovnikov) to give <b>1-chloro-1-methylcyclohexane</b>?', options: [{ img: 'assets/ch04/p12_01.png' }, { img: 'assets/ch04/p12_02.png' }, { text: 'Both (1) and (2)' }, { img: 'assets/ch04/p12_03.png' }], answer: 2, explanation: 'Both <b>methylenecyclohexane (1)</b> and <b>1-methylcyclohexene (2)</b> protonate to the exact same 3° 1-methylcyclohexyl carbocation!' },
    { id: 29, tag: 'Hydration (p.11)', question: 'Which alkene gives an <b>optically active alcohol</b> (racemic mixture of chiral alcohol) with H<sub>2</sub>O/H<sub>2</sub>SO<sub>4</sub>?', options: [{ text: '1-Butene' }, { text: 'Ethene' }, { text: 'Propene' }, { text: '2-Methylpropene' }], answer: 0, explanation: '<b>1-Butene</b> hydrates to <b>butan-2-ol</b>, which contains a <b>chiral carbon (C2)</b>! (Ethene &rarr; ethanol, propene &rarr; propan-2-ol, 2-Me-propene &rarr; <i>t</i>-BuOH: all achiral.)' },
    { id: 30, tag: 'JEE Mains 2025, 02 Apr E (p.12)', question: '151 g of 2-bromopentane (M = 151 g/mol) reacts with alc. KOH (80% yield &rarr; P), then Br<sub>2</sub> (100% yield &rarr; Q). Mass of Q (g) is:', img: 'assets/ch04/p13_01.png', options: [{ text: '184 g' }, { text: '230 g' }, { text: '200 g' }, { text: '160 g' }], answer: 0, explanation: '1 mol 2-bromopentane &rarr; <b>0.8 mol pent-2-ene (P)</b> &rarr; <b>0.8 mol 2,3-dibromopentane (Q, C<sub>5</sub>H<sub>10</sub>Br<sub>2</sub>, M = 230 g/mol)</b>. Mass = 0.8 &times; 230 = <b>184 g</b>!' },
    { id: 31, tag: 'JEE Mains 2023 (p.13)', question: 'Major products A (cold H<sub>2</sub>SO<sub>4</sub>) and B (H<sub>2</sub>SO<sub>4</sub>, 80°C) from isobutylene:', img: 'assets/ch04/p14_01.png', options: [{ img: 'assets/ch04/p14_02.png' }, { img: 'assets/ch04/p14_03.png' }, { img: 'assets/ch04/p14_04.png' }, { img: 'assets/ch04/p14_05.png' }], answer: 0, explanation: 'Cold H<sub>2</sub>SO<sub>4</sub> gives alkyl hydrogen sulfate <b><i>t</i>-Bu–OSO<sub>3</sub>H (A)</b>. Hot (80°C) causes dimerization to <b>2,4,4-trimethylpent-2-ene (B)</b> &rarr; <b>(1)</b>!' },
    { id: 32, tag: 'JEE Mains 28 Jan 2026 M (p.13)', question: 'Ph–CH=CH<sub>2</sub> + HBr / (PhCOO)<sub>2</sub> &rarr; Product:<br>A. Proceeds via more stable radical.<br>B. Peroxide generates H<sup>&bull;</sup>.<br>C. Benzene is formed as byproduct.<br>D. 1-Bromo-2-phenylethane is minor.<br>E. Without peroxide, proceeds via carbocation.<br>Correct statements:', options: [{ text: 'A &amp; E Only' }, { text: 'A, B &amp; D Only' }, { text: 'C, D &amp; E Only' }, { text: 'A, C &amp; E Only' }], answer: 3, explanation: '<b>A</b> (benzylic radical, true) · <b>B</b> (false — generates Br<sup>&bull;</sup> via PhCOO<sup>&bull;</sup>/Ph<sup>&bull;</sup>) · <b>C</b> (Ph<sup>&bull;</sup> + HBr &rarr; <b>PhH + Br<sup>&bull;</sup></b>, true!) · <b>D</b> (false — it is MAJOR!) · <b>E</b> (true — ionic carbocation!).' },
    { id: 33, tag: 'NEET 2021 (p.13)', question: 'Major product of 3-methylbut-1-ene + HBr / (PhCOO)<sub>2</sub>:', options: [{ text: '(1) 3-Me-butyl benzoate' }, { text: '(2) 2-Bromo-3-Me-butane' }, { text: '(3) 2-Bromo-2-Me-butane' }, { text: '(4) 1-Bromo-3-Me-butane' }], answer: 3, explanation: 'Peroxide effect (HBr + (PhCOO)<sub>2</sub>) gives the <b>Anti-Markovnikov product: 1-bromo-3-methylbutane (4)</b> with <b>NO rearrangement</b>.' },
    { id: 34, tag: 'JEE Mains 21 Jan 2025 M (p.14)', question: 'Identify A (absorbs 2 H<sub>2</sub> &rarr; bicyclohexane/decalin-like, KMnO<sub>4</sub> gives tricarboxylic acid + oxalic acid):', img: 'assets/ch04/v_p15_a_rxn.png', options: [{ text: '(1)' }, { text: '(2)' }, { text: '(3)' }, { text: '(4)' }], answer: 2, explanation: 'Oxidation produces oxalic acid (<b>HOOC–COOH</b>) + a cyclohexane tricarboxylic acid &rarr; the two double bonds are on <b>positions C1=C2 and C3=C4 in the right ring (3)</b>! <br><img class="chem-img" style="max-height:140px;margin-top:0.5rem;" src="assets/ch04/v_p15_a_opts.png" alt="Options" />' },
    { id: 35, tag: 'JEE Mains 23 Jan 2025 E (p.14)', question: 'Compound X absorbs 2 H<sub>2</sub> and gives acetone, acetic acid, and 4-oxopentanoic acid (CH<sub>3</sub>COCH<sub>2</sub>CH<sub>2</sub>COOH) with KMnO<sub>4</sub>/H<sup>+</sup>. Total <b>σ-bonds</b> in X:', options: [{ text: '24' }, { text: '26' }, { text: '27' }, { text: '28' }], answer: 2, explanation: 'Joining the cleaved fragments gives <b>2-methylnona-2,6-diene</b> (C<sub>10</sub>H<sub>18</sub>). For acyclic hydrocarbons: σ = total atoms &minus; 1 = (10 + 18) &minus; 1 = <b>27 σ-bonds</b>!' },
    { id: 36, tag: 'JEE Adv 2022 P2 (p.15)', question: 'Total number of <b>chiral molecules</b> formed from one molecule of P on complete ozonolysis (O<sub>3</sub>, Zn/H<sub>2</sub>O):', img: 'assets/ch04/v_p16_ozon_p.png', options: [{ text: '1' }, { text: '2' }, { text: '3' }, { text: '4' }], answer: 1, explanation: 'Breaking every C=C produces <b>2 chiral hydroxy-aldehyde/ketone fragments</b> (the middle symmetrical/achiral units lose chirality) — official JEE Adv 2022 key = <b>2</b>.' },
    { id: 37, tag: 'JEE Mains 04 Apr 2026 M (p.15)', question: 'Alkene (X) on reductive ozonolysis gives <b>2 mol HCHO + glyoxal (OHC–CHO) + diacetyl (CH<sub>3</sub>COCOCH<sub>3</sub>)</b>. X is:', img: 'assets/ch04/v_p16_ozon_opts.png', options: [{ text: '(1)' }, { text: '(2)' }, { text: '(3)' }, { text: '(4)' }], answer: 2, explanation: 'Connecting the 4 C=O ends yields a 6-membered conjugated ring with two exocyclic <code>=CH₂</code> and two methyls &rarr; <b>(3)</b>!' },
    { id: 38, tag: 'Carbide Hydrolysis (p.15)', question: 'Which carbide gives <b>propyne</b> on hydrolysis?', options: [{ text: 'Al<sub>4</sub>C<sub>3</sub>' }, { text: 'Mg<sub>2</sub>C<sub>3</sub>' }, { text: 'Be<sub>2</sub>C' }, { text: 'CaC<sub>2</sub>' }], answer: 1, explanation: '<b>Mg<sub>2</sub>C<sub>3</sub></b> contains the C<sub>3</sub><sup>4&minus;</sup> ion &rarr; <b>propyne (CH<sub>3</sub>C&equiv;CH)</b>. (CaC<sub>2</sub> &rarr; ethyne; Al<sub>4</sub>C<sub>3</sub>/Be<sub>2</sub>C &rarr; methane.)' },
    { id: 39, tag: 'JEE Mains 23 Jan 2025 E (p.16)', question: 'Product Y formed in the given sequence (2,3-dibromobutane + 2 NaNH<sub>2</sub> &rarr; X, then NaNH<sub>2</sub> + <i>i</i>-PrBr):', img: 'assets/ch04/v_p17_dibromo.png', options: [{ text: '2-methylhex-3-yne' }, { text: 'Isopropylbut-1-yne' }, { text: '5-methylhex-2-yne' }, { text: '2-methylhex-2-yne' }], answer: 0, explanation: 'Elimination gives 1-butyne/terminal alkyne X &rarr; deprotonated + alkylated with 2-bromopropane (Wait: isopropyl halide undergoes E2, or per JEE Mains 2025 sequence with <i>i</i>-BuBr/2-Me-1-bromo &rarr; <b>5-methylhex-2-yne / 2-methylhex-3-yne (1)</b>!).' },
    { id: 40, tag: 'Alkyne Acidity (p.16)', question: 'CH<sub>3</sub>–C&equiv;CH + Na &rarr; A; A + B &rarr; CH<sub>3</sub>–C&equiv;C–CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub> + NaBr. Find A &amp; B:', options: [{ text: 'A = CH<sub>3</sub>C&equiv;C<sup>&minus;</sup>Na<sup>+</sup>, B = isobutyl bromide' }, { text: 'A = CH<sub>3</sub>CH=CH<sub>2</sub>, B = <i>n</i>-PrBr' }, { text: 'A = propane, B = propyne' }, { text: 'A = CH<sub>3</sub>C&equiv;C<sup>&minus;</sup>Na<sup>+</sup>, B = propane' }], answer: 0, explanation: 'Sodium forms the sodium propynide salt <b>CH<sub>3</sub>C&equiv;C<sup>&minus;</sup>Na<sup>+</sup></b>, which attacks the primary alkyl bromide (S<sub>N</sub>2) to extend the chain.' },
    { id: 41, tag: 'JEE Mains 23 Jan 2025 M (p.16)', question: 'But-2-yne + H<sub>2</sub> (1 mol) with (i) Pd/C &rarr; X (<i>cis</i>), (ii) Na/liq. NH<sub>3</sub> &rarr; Y (<i>trans</i>). <b>Incorrect statements:</b><br>A. X &amp; Y are stereoisomers. B. Dipole moment of X is zero. C. BP of X &gt; Y. D. X &amp; Y give different ozonolysis products.', options: [{ text: 'B and C Only' }, { text: 'B and D Only' }, { text: 'A and C Only' }, { text: 'A and B Only' }], answer: 1, explanation: '<b>B is incorrect:</b> <i>cis</i>-but-2-ene (X) has <b>μ &ne; 0</b> (0.33 D)! <b>D is incorrect:</b> both give the exact same <b>2 CH<sub>3</sub>CHO</b>!' },
    { id: 42, tag: 'JEE Mains 28 Jan 2025 E (p.16)', question: 'CH<sub>3</sub>–C&equiv;CH &rarr;[Pd/C, H<sub>2</sub>] A &rarr;[O<sub>3</sub>, Zn/H<sub>2</sub>O] B + C. Identify A, B, C:', options: [{ text: 'Propane, CH<sub>3</sub>CHO, HCHO' }, { text: 'Propene, CH<sub>3</sub>CHO, HCHO' }, { text: 'Propene, CH<sub>3</sub>CHO, EtOH' }, { text: 'Ethene, acetone, HCHO' }], answer: 1, explanation: 'Propyne &rarr; <b>propene (A)</b> &rarr; reductive ozonolysis gives <b>CH<sub>3</sub>CHO (B) + HCHO (C)</b>.' },
    { id: 43, tag: 'Alkyne Seq (p.17)', question: 'CH<sub>3</sub>CH<sub>2</sub>COONa &rarr;[soda lime] A &rarr;[Cl<sub>2</sub>/UV; alc. KOH] B &rarr;[Br<sub>2</sub>/CCl<sub>4</sub>] C &rarr;[alc. KOH; NaNH<sub>2</sub>] D. Compound D is:', options: [{ text: 'C<sub>2</sub>H<sub>4</sub>' }, { text: 'C<sub>2</sub>H<sub>6</sub>' }, { text: 'C<sub>2</sub>H<sub>2</sub>' }, { text: 'C<sub>4</sub>H<sub>8</sub>' }], answer: 2, explanation: 'A = C<sub>2</sub>H<sub>6</sub> &rarr; B = C<sub>2</sub>H<sub>4</sub> &rarr; C = CH<sub>2</sub>BrCH<sub>2</sub>Br &rarr; D = <b>C<sub>2</sub>H<sub>2</sub> (ethyne)</b>!' },
    { id: 44, tag: 'AIPMT 2007 (p.17)', question: 'CH<sub>3</sub>CH<sub>2</sub>–C&equiv;CH + HCl &rarr; B + HI &rarr; C. Product C is:', options: [{ text: '1-Chloro-1-iodobutane' }, { text: '1-Chloro-2-iodobutane' }, { text: '2-Chloro-2-iodobutane' }, { text: '2-Chloro-1-iodobutane' }], answer: 2, explanation: 'Both steps follow <b>Markovnikov’s rule</b> (Cl stabilizes the geminal carbocation by +M back-bonding!) &rarr; <b>2-chloro-2-iodobutane</b>.' },
    { id: 45, tag: 'NCERT Exemplar (p.18)', question: 'CH<sub>3</sub>–C&equiv;CH + 40% H<sub>2</sub>SO<sub>4</sub>/1% HgSO<sub>4</sub> &rarr; A &rarr; Acetone. Structure of A &amp; isomerism type:', options: [{ text: 'Prop-1-en-2-ol, metamerism' }, { text: 'Prop-1-en-1-ol, tautomerism' }, { text: 'Prop-2-en-2-ol, GI' }, { text: 'Prop-1-en-2-ol, tautomerism' }], answer: 3, explanation: 'Markovnikov hydration gives <b>prop-1-en-2-ol (CH<sub>3</sub>–C(OH)=CH<sub>2</sub>)</b>, which undergoes <b>tautomerism</b> to acetone!' },
    { id: 46, tag: 'JEE Mains 2021 (p.18)', question: 'Which carbonyl compound <b>cannot</b> be prepared by HgSO<sub>4</sub>/H<sub>2</sub>SO<sub>4</sub> hydration of an alkyne?', options: [{ text: 'CH<sub>3</sub>CH<sub>2</sub>CHO (propanal)' }, { text: 'CH<sub>3</sub>COCH<sub>2</sub>CH<sub>3</sub>' }, { img: 'assets/ch04/p19_01.png' }, { text: 'CH<sub>3</sub>CHO (ethanal)' }], answer: 0, explanation: 'Only <b>ethyne</b> gives an aldehyde (CH<sub>3</sub>CHO). All higher alkynes give <b>ketones</b> via Markovnikov addition &mdash; so <b>propanal (1)</b> cannot be made this way!' },
    { id: 47, tag: 'Cyclic Trim. (p.18)', question: 'CaC<sub>2</sub> + H<sub>2</sub>O &rarr; (A) &rarr;[red hot Cu tube] (B). Product (B) is:', options: [{ text: 'Toluene' }, { text: 'Ethylbenzene' }, { text: 'Benzene' }, { text: 'Butyne' }], answer: 2, explanation: 'CaC<sub>2</sub> gives ethyne (A), which trimerizes in a red hot Cu/Fe tube &rarr; <b>Benzene (C<sub>6</sub>H<sub>6</sub>)</b>.' },
    { id: 48, tag: 'AIPMT 2012 / 1989 (p.19)', question: 'Which reagent distinguishes <b>1-butyne</b> from <b>2-butyne</b> (and from alkenes/alkanes)?', options: [{ text: 'NaNH<sub>2</sub> (or Ammoniacal AgNO<sub>3</sub>)' }, { text: 'HCl' }, { text: 'O<sub>2</sub>' }, { text: 'Br<sub>2</sub>/CCl<sub>4</sub>' }], answer: 0, explanation: '<b>1-Butyne</b> is a terminal alkyne with an acidic ≡C–H proton: reacts with <b>NaNH<sub>2</sub></b> (evolves NH<sub>3</sub>) and <b>ammoniacal AgNO<sub>3</sub></b> (white ppt!). 2-Butyne does not.' },
    { id: 49, tag: 'Benzene Prep (p.19)', question: 'When <b>phenol</b> is distilled with <b>zinc dust</b>, the main product is:', options: [{ text: 'biphenyl' }, { text: 'benzene' }, { text: 'benzaldehyde' }, { text: 'phenolphthalein' }], answer: 1, explanation: 'Ph–OH + Zn (&Delta;) &rarr; <b>Benzene (C<sub>6</sub>H<sub>6</sub>)</b> + ZnO.' },
    { id: 50, tag: 'JEE Mains 02 Apr 2026 M (p.21)', question: 'In the given amide-linked biphenyl/heterocycle “x”, the preferred site for electrophilic attack is:', img: 'assets/ch04/p22_01.png', options: [{ text: 'Predominantly at “r”' }, { text: '“r” and “u”' }, { text: '“p” and “s”' }, { text: 'Predominantly at “u”' }], answer: 0, explanation: 'The ring attached to <b>–NH– (strong +R activator!)</b> is massively activated over the ring attached to –C=O (deactivating!). Attack happens <b><i>para</i>/<i>ortho</i> to –NH– &rarr; predominantly at “r” (1)</b>!' },
    { id: 51, tag: 'JEE Mains 31 Jan 2024 E (p.21)', question: 'Correct order of reactivity toward <b>EAS</b> of A (benzene), B (toluene), C (chlorobenzene), D (nitrobenzene):', img: 'assets/ch04/p22_03.png', options: [{ text: 'B &gt; C &gt; A &gt; D' }, { text: 'D &gt; C &gt; B &gt; A' }, { text: 'A &gt; B &gt; C &gt; D' }, { text: 'B &gt; A &gt; C &gt; D' }], answer: 3, explanation: 'Toluene (<b>B</b>, +H/+I) &gt; Benzene (<b>A</b>) &gt; Chlorobenzene (<b>C</b>, −I &gt; +R) &gt; Nitrobenzene (<b>D</b>, −R/−I).' },
    { id: 52, tag: 'JEE Mains 23 Jan 2026 M (p.21)', question: 'Increasing order of reactivity with nitrating mixture: (a) PhCl, (b) PhNO<sub>2</sub>, (c) PhOCH<sub>3</sub>:', options: [{ text: 'c &lt; b &lt; a' }, { text: 'b &lt; c &lt; a' }, { text: 'c &lt; a &lt; b' }, { text: 'b &lt; a &lt; c' }], answer: 3, explanation: '–NO<sub>2</sub> (b, strongly deactivating) &lt; –Cl (a, weakly deactivating) &lt; –OCH<sub>3</sub> (c, strongly activating +R).' },
    { id: 53, tag: 'JEE Mains 2022 (p.21)', question: 'Ethylbenzene (C<sub>8</sub>H<sub>10</sub>) &rarr;[HNO<sub>3</sub>/H<sub>2</sub>SO<sub>4</sub>] A &rarr;[Br<sub>2</sub>/&Delta;] B &rarr;[alc. KOH] C. Major product C:', options: [{ img: 'assets/ch04/p22_02.png' }, { img: 'assets/ch04/p22_04.png' }, { img: 'assets/ch04/p22_05.png' }, { img: 'assets/ch04/p22_06.png' }], answer: 1, explanation: 'Nitration gives <i>p</i>-nitroethylbenzene (A) &rarr; benzylic bromination gives 1-bromo-1-(4-nitrophenyl)ethane (B) &rarr; alc. KOH eliminates to <b>4-nitrostyrene (2)</b>!' },
    { id: 54, tag: 'JEE Mains 28 Jan 2026 M (p.22)', question: 'Method used to separate the mixture of <i>o</i>- and <i>p</i>-bromonitrobenzene (B &amp; C):', img: 'assets/ch04/v_p23_br_nit.png', options: [{ text: 'steam distillation' }, { text: 'sublimation' }, { text: 'fractional distillation' }, { text: 'simple distillation' }], answer: 2, explanation: '<i>o</i>- and <i>p</i>-bromonitrobenzene have a noticeable BP/MP difference without intramolecular H-bonding (unlike nitrophenols!) &rarr; separated by <b>fractional distillation</b> (or crystallization).' },
    { id: 55, tag: 'Halogen Effect (p.22)', question: 'For EAS, a halogen atom on the benzene ring:', options: [{ text: 'deactivates the ring by inductive effect.' }, { text: 'deactivates the ring by resonance.' }, { text: 'increases e<sup>&minus;</sup> density at <i>o/p</i> relative to <i>m</i> by resonance.' }, { text: 'directs to <i>meta</i>.' }], answer: 0, explanation: 'Halogens <b>deactivate the ring via stronger −I effect</b> (<i>option 1</i>; note: they also direct <i>o/p</i> via resonance — classic multi-fact NCERT question).' },
    { id: 56, tag: 'AIIMS 2007 (p.22)', question: 'Active electrophile in <b>sulphonation</b> of benzene:', options: [{ text: 'H<sub>2</sub>SO<sub>4</sub>' }, { text: 'SO<sub>3</sub>' }, { text: 'HSO<sub>3</sub><sup>&minus;</sup>' }, { text: 'SO<sub>2</sub><sup>&minus;</sup>' }], answer: 1, explanation: 'Neutral <b>SO<sub>3</sub></b> (sulfur trioxide) is the true electrophile in sulphonation.' },
    { id: 57, tag: 'NEET 2013 (p.22)', question: 'Which compound will <b>NOT</b> undergo Friedel–Crafts reaction easily?', options: [{ text: 'Xylene' }, { text: 'Nitrobenzene' }, { text: 'Toluene' }, { text: 'Cumene' }], answer: 1, explanation: '<b>Nitrobenzene</b> is strongly deactivated by –NO<sub>2</sub> (&minus;R, &minus;I) &rarr; fails Friedel–Crafts!' },
    { id: 58, tag: 'JEE Mains 05 Apr 2026 M (p.22)', question: 'Benzene + <i>n</i>-propyl chloride (anhy. AlCl<sub>3</sub>):<br>A. Major product is <i>n</i>-propylbenzene.<br>B. Isopropyl carbocation is also generated.<br>C. Multiple substitution is inevitable.<br>D. Electron-donating groups prevent alkylation.', img: 'assets/ch04/v_p23_fc_rxn.png', options: [{ text: 'A and D only' }, { text: 'B and C only' }, { text: 'A and C only' }, { text: 'B and D only' }], answer: 1, explanation: '<b>B</b> (1,2-H shift gives 2° <i>i</i>-Pr<sup>+</sup>, making cumene major!) and <b>C</b> (polyalkylation is inevitable because alkyl activates the ring!) are correct.' },
    { id: 59, tag: 'JEE Mains 22 Jan 2026 M (p.23)', question: '<b>St I:</b> Nitrobenzene + CH<sub>3</sub>COCl/AlCl<sub>3</sub> gives <i>m</i>-nitroacetophenone.<br><b>St II:</b> –NO<sub>2</sub> is <i>m</i>-directing &amp; deactivating.', img: 'assets/ch04/v_p24_nitro_ac.png', lockOptionOrder: true, options: [{ text: 'St I correct, St II incorrect' }, { text: 'Both St I and St II correct' }, { text: 'Both incorrect' }, { text: 'St I incorrect, St II correct' }], answer: 3, explanation: 'Nitrobenzene does <b>NOT</b> undergo Friedel–Crafts acylation (St I false!); –NO<sub>2</sub> is <i>m</i>-directing &amp; deactivating (St II true!).' },
    { id: 60, tag: 'NEET 2024 (p.24)', question: '<b>St I:</b> BP order is <i>n</i>-pentane &gt; isopentane &gt; neopentane.<br><b>St II:</b> Branching makes molecule spherical, lowering surface area &amp; IMF.', lockOptionOrder: true, options: [{ text: 'St I correct, St II incorrect' }, { text: 'St I incorrect, St II correct' }, { text: 'Both St I and St II correct' }, { text: 'Both incorrect' }], answer: 2, explanation: 'Both statements are 100% true — spherical branching lowers van der Waals contact area and boiling point!' }
  ],

  /* ── SEPARATE: 48 Self Assessment "Fill the box" Reaction Questions (PDF SA pp. 1–3) ── */
  selfAssessment: [
    { id: 1, qImg: 'assets/ch04/sa_q01.png', aImg: 'assets/ch04/sa_a01.png', aText: '<i>n</i>-Butane (CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>)', note: 'Catalytic hydrogenation of but-2-ene (syn addition).' },
    { id: 2, qImg: 'assets/ch04/sa_q02.png', aText: 'Zn / dil. HCl (PDF: H<sub>2</sub>, Zn/H<sup>+</sup>)', note: 'Reduction of 2-bromobutane to <i>n</i>-butane.' },
    { id: 3, qImg: 'assets/ch04/sa_q03.png', aImg: 'assets/ch04/sa_a03.png', aText: '<i>n</i>-Butane (CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>)', note: 'Kolbe electrolysis: 2 Et<sup>&bull;</sup> couple at anode (+ CO<sub>2</sub>).' },
    { id: 4, qImg: 'assets/ch04/sa_q04.png', aText: 'CH<sub>3</sub>–CH<sub>2</sub>–I (or EtBr / EtCl)', note: 'Wurtz reaction coupling two ethyl halides to <i>n</i>-butane.' },
    { id: 5, qImg: 'assets/ch04/sa_q05.png', aImg: 'assets/ch04/sa_a05.png', aText: 'Propane (CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub>)', note: 'Soda-lime decarboxylation removes 1 carbon (as CO<sub>2</sub>/Na<sub>2</sub>CO<sub>3</sub>).' },
    { id: 6, qImg: 'assets/ch04/sa_q06.png', aImg: 'assets/ch04/sa_a06.png', aText: 'Propane (CH<sub>3</sub>CH<sub>2</sub>CH<sub>3</sub>)', note: 'Complete hydrogenation of propyne (3C alkyne) with 2 mol H<sub>2</sub>.' },
    { id: 7, qImg: 'assets/ch04/sa_q07.png', aText: 'CH<sub>3</sub>–CH<sub>2</sub>–Cl (chloroethane)', note: 'Free-radical monochlorination of ethane.' },
    { id: 8, qImg: 'assets/ch04/sa_q08.png', aImg: 'assets/ch04/sa_a08.png', aText: '2-Bromo-2-methylbutane (3° major)', note: 'Br<sub>2</sub>/<i>h</i>ν is highly selective for the 3° C–H bond.' },
    { id: 9, qImg: 'assets/ch04/sa_q09.png', aImg: 'assets/ch04/sa_a09.png', aText: '2-Chloro-3-methylbutane (major)', note: 'Cl<sub>2</sub>/<i>h</i>ν: statistical probability (2&times;3.8 = 7.6 for 2°) beats 3° (1&times;5 = 5.0)!' },
    { id: 10, qImg: 'assets/ch04/sa_q10.png', aText: 'Anhy. AlCl<sub>3</sub> / HCl', note: 'Isomerization of <i>n</i>-butane to isobutane.' },
    { id: 11, qImg: 'assets/ch04/sa_q11.png', aImg: 'assets/ch04/sa_a11.png', aText: '<i>n</i>-Heptane (7C chain)', note: 'Aromatization over Cr<sub>2</sub>O<sub>3</sub> + Al<sub>2</sub>O<sub>3</sub> gives toluene.' },
    { id: 12, qImg: 'assets/ch04/sa_q12.png', aText: '4 CO<sub>2</sub> + 5 H<sub>2</sub>O', note: 'Balanced complete combustion of butane (C<sub>4</sub>H<sub>10</sub>).' },
    { id: 13, qImg: 'assets/ch04/sa_q13.png', aText: 'Incomplete combustion (limited O<sub>2</sub>)', note: 'Produces carbon black C(s) + H<sub>2</sub>O.' },
    { id: 14, qImg: 'assets/ch04/sa_q14.png', aText: '2 CH<sub>3</sub>OH (methanol)', note: 'Controlled catalytic oxidation (PDF writes CH<sub>3</sub>OH).' },
    { id: 15, qImg: 'assets/ch04/sa_q15.png', aText: 'Ni / &Delta; (1273 K)', note: 'Steam reforming of methane to syngas.' },
    { id: 16, qImg: 'assets/ch04/sa_q16.png', aText: 'Na / liq. NH<sub>3</sub> (PDF: H<sub>2</sub>, Na/liq. NH<sub>3</sub>)', note: 'Birch reduction &rarr; <i>trans</i>-alkene. <i>Note:</i> H comes from NH<sub>3</sub> solvent, not H<sub>2</sub> gas!' },
    { id: 17, qImg: 'assets/ch04/sa_q17.png', aText: 'H<sub>2</sub>, Pd/C (Lindlar: Pd/BaSO<sub>4</sub>)', note: 'Partial syn reduction &rarr; <i>cis</i>-alkene.' },
    { id: 18, qImg: 'assets/ch04/sa_q18.png', aImg: 'assets/ch04/sa_a18.png', aText: 'Cyclohexene', note: 'E2 dehydrohalogenation of bromocyclohexane with alc. KOH.' },
    { id: 19, qImg: 'assets/ch04/sa_q19.png', aText: 'Zn (dust / &Delta;)', note: 'Vicinal dehalogenation gives ethene + ZnBr<sub>2</sub>.' },
    { id: 20, qImg: 'assets/ch04/sa_q20.png', aImg: 'assets/ch04/sa_a20.png', aText: 'Cyclohexene (ring expansion!)', note: '1° carbocation undergoes <b>5 &rarr; 6 ring expansion</b> before E1 elimination!' },
    { id: 21, qImg: 'assets/ch04/sa_q21.png', aImg: 'assets/ch04/sa_a21.png', aText: '1-Bromo-1-methylcyclopentane', note: 'Br<sub>2</sub>/<i>h</i>ν selectively replaces the 3° ring H.' },
    { id: 22, qImg: 'assets/ch04/sa_q22.png', aText: 'Cold conc. H<sub>2</sub>SO<sub>4</sub>', note: 'Forms ethyl hydrogen sulfate (Markovnikov).' },
    { id: 23, qImg: 'assets/ch04/sa_q23.png', aImg: 'assets/ch04/sa_a23.png', aText: 'R–CH(X)–CH<sub>3</sub>', note: 'Markovnikov electrophilic addition of HX.' },
    { id: 24, qImg: 'assets/ch04/sa_q24.png', aText: 'H<sub>2</sub>O / H<sup>+</sup> (dil. H<sub>2</sub>SO<sub>4</sub>)', note: 'Acid-catalyzed hydration (Markovnikov alcohol).' },
    { id: 25, qImg: 'assets/ch04/sa_q25.png', aImg: 'assets/ch04/sa_a25.png', aText: '2,3-Dihalo-2,3-dimethylbutane', note: 'Anti addition of X<sub>2</sub> across C=C in inert CCl<sub>4</sub>.' },
    { id: 26, qImg: 'assets/ch04/sa_q26.png', aText: 'dil. cold alk. KMnO<sub>4</sub> (Baeyer’s)', note: 'Syn hydroxylation gives ethylene glycol.' },
    { id: 27, qImg: 'assets/ch04/sa_q27.png', aImg: 'assets/ch04/sa_a27.png', aText: 'But-2-ene (CH<sub>3</sub>CH=CHCH<sub>3</sub>)', note: 'Oxidative cleavage with hot KMnO<sub>4</sub>/H<sup>+</sup> yields 2 mol CH<sub>3</sub>COOH.' },
    { id: 28, qImg: 'assets/ch04/sa_q28.png', aImg: 'assets/ch04/sa_a28.png', aText: '1-Bromo-2-chlorobutane', note: 'Br<sup>δ+</sup> adds first (less EN), Cl<sup>&minus;</sup> attacks C2 (Markovnikov)!' },
    { id: 29, qImg: 'assets/ch04/sa_q29.png', aImg: 'assets/ch04/sa_a29.png', aText: 'R<sub>2</sub>C=O + HCHO', note: 'Reductive ozonolysis cleaves C=C into ketone + methanal.' },
    { id: 30, qImg: 'assets/ch04/sa_q30.png', aImg: 'assets/ch04/sa_a30.png', aText: '(–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub> (Polythene)', note: 'Free-radical / high-pressure addition polymerization.' },
    { id: 31, qImg: 'assets/ch04/sa_q31.png', aText: 'CH<sub>3</sub>–C&equiv;CH (Propyne)', note: 'Hydrolysis of magnesium carbide (Mg<sub>2</sub>C<sub>3</sub>).' },
    { id: 32, qImg: 'assets/ch04/sa_q32.png', aText: 'NaNH<sub>2</sub>', note: 'Strong base eliminates HBr from vinyl bromide to give ethyne.' },
    { id: 33, qImg: 'assets/ch04/sa_q33.png', aText: 'R–C&equiv;C<sup>&minus;</sup>Na<sup>+</sup> (+ NH<sub>3</sub>)', note: 'Acid–base reaction of terminal alkyne with sodamide.' },
    { id: 34, qImg: 'assets/ch04/sa_q34.png', aText: 'R–CX<sub>2</sub>–CHX<sub>2</sub>', note: 'Exhaustive halogenation with 2 equivalents of X<sub>2</sub>.' },
    { id: 35, qImg: 'assets/ch04/sa_q35.png', aText: 'Hg<sup>2+</sup> / H<sub>2</sub>O (HgSO<sub>4</sub> / dil. H<sub>2</sub>SO<sub>4</sub>)', note: 'Kucherov hydration gives acetone via keto–enol tautomerism.' },
    { id: 36, qImg: 'assets/ch04/sa_q36.png', aImg: 'assets/ch04/sa_a36.png', aText: 'Benzene (C<sub>6</sub>H<sub>6</sub>)', note: 'Cyclic trimerization of 3 ethyne in red-hot Fe/Cu tube (873 K).' },
    { id: 37, qImg: 'assets/ch04/sa_q37.png', aImg: 'assets/ch04/sa_a37.png', aText: '1,3,5-Triethylbenzene', note: 'Cyclic trimerization of 3 but-1-yne molecules.' },
    { id: 38, qImg: 'assets/ch04/sa_q38.png', aImg: 'assets/ch04/sa_a38.png', aText: '<i>cis</i>-1,2-Dideuteriopropene', note: 'Lindlar catalyst (Pd/BaSO<sub>4</sub>) gives strictly <b>syn addition</b> of D<sub>2</sub>!' },
    { id: 39, qImg: 'assets/ch04/sa_q39.png', aText: 'NaOH / CaO (&Delta;)', note: 'Soda-lime decarboxylation of benzoic acid &rarr; benzene.' },
    { id: 40, qImg: 'assets/ch04/sa_q40.png', aText: 'Zn dust (&Delta;)', note: 'Reduction of phenol to benzene.' },
    { id: 41, qImg: 'assets/ch04/sa_q41.png', aText: 'Conc. HNO<sub>3</sub> / conc. H<sub>2</sub>SO<sub>4</sub>', note: 'Nitration of benzene (electrophile: NO<sub>2</sub><sup>+</sup>).' },
    { id: 42, qImg: 'assets/ch04/sa_q42.png', aText: 'C<sub>2</sub>H<sub>5</sub>Cl / Anhy. AlCl<sub>3</sub>', note: 'Friedel–Crafts alkylation.' },
    { id: 43, qImg: 'assets/ch04/sa_q43.png', aImg: 'assets/ch04/sa_a43.png', aText: 'Acetophenone (PhCOCH<sub>3</sub>)', note: 'Friedel–Crafts acylation using acetic anhydride.' },
    { id: 44, qImg: 'assets/ch04/sa_q44.png', aText: '6 Cl<sub>2</sub>, Anhy. AlCl<sub>3</sub>, dark, cold', note: 'Exhaustive electrophilic substitution &rarr; hexachlorobenzene (C<sub>6</sub>Cl<sub>6</sub>).' },
    { id: 45, qImg: 'assets/ch04/sa_q45.png', aText: '3 Cl<sub>2</sub> / UV', note: 'Free-radical addition &rarr; BHC / gammaxane (C<sub>6</sub>H<sub>6</sub>Cl<sub>6</sub>).' },
    { id: 46, qImg: 'assets/ch04/sa_q46.png', aText: 'H<sub>2</sub>S<sub>2</sub>O<sub>7</sub> (oleum / fuming H<sub>2</sub>SO<sub>4</sub>)', note: 'Sulphonation of benzene (electrophile: SO<sub>3</sub>).' },
    { id: 47, qImg: 'assets/ch04/sa_q47.png', aImg: 'assets/ch04/sa_a47.png', aText: 'Chlorobenzene (PhCl)', note: 'Electrophilic chlorination with Lewis acid catalyst.' },
    { id: 48, qImg: 'assets/ch04/sa_q48.png', aImg: 'assets/ch04/sa_a48.png', aText: 'Cyclohexane (C<sub>6</sub>H<sub>12</sub>)', note: 'Complete catalytic hydrogenation of benzene.' }
  ],

  /* ── SEPARATE: 50 Practice Problem MCQs (PDF pp. 30–36, 50/50 verified!) ── */
  mockQuestions: [
    { id: 1, topic: 'Benzene', type: 'Single Choice', question: 'Catalytic hydrogenation of benzene at high temperature and pressure forms:', options: [{ text: 'xylene' }, { text: 'cyclohexane' }, { text: 'benzoic acid' }, { text: 'toluene' }], answer: 1, explanation: 'C<sub>6</sub>H<sub>6</sub> + 3 H<sub>2</sub> (Ni, &Delta;, P) &rarr; <b>cyclohexane (C<sub>6</sub>H<sub>12</sub>)</b>.' },
    { id: 2, topic: 'Alkenes', type: 'Single Choice', lockOptionOrder: true, question: 'For conversion of 2-bromopentane to pent-2-ene and pent-1-ene:<br>A. Pent-2-ene is major.<br>B. It is dehydrohalogenation.<br>C. It is dehydration.<br>Correct:', options: [{ text: 'A, B and C' }, { text: 'A and B' }, { text: 'A and C' }, { text: 'B and C' }], answer: 1, explanation: 'Saytzeff gives pent-2-ene major (A); removing HBr is dehydrohalogenation (B), not dehydration (C).' },
    { id: 3, topic: 'Alkanes', type: 'Single Choice', question: 'Which one is <b>NOT</b> prepared by Wurtz reaction?', options: [{ text: 'C<sub>2</sub>H<sub>6</sub>' }, { text: 'C<sub>4</sub>H<sub>10</sub>' }, { text: 'CH<sub>4</sub>' }, { text: 'C<sub>6</sub>H<sub>14</sub>' }], answer: 2, explanation: 'Wurtz always joins 2 alkyl groups (minimum 2C ethane) &rarr; <b>CH<sub>4</sub></b> cannot be prepared.' },
    { id: 4, topic: 'Alkenes', type: 'Single Choice', question: 'In which alkene is anti-Markovnikov addition of HBr <b>NOT observed</b>?', options: [{ text: 'Propene' }, { text: 'But-1-ene' }, { text: 'But-2-ene' }, { text: 'Pent-2-ene' }], answer: 2, explanation: '<b>But-2-ene (CH<sub>3</sub>–CH=CH–CH<sub>3</sub>)</b> is symmetrical — both carbons give the exact same 2-bromobutane!' },
    { id: 5, topic: 'Alkanes', type: 'Single Choice', question: 'Higher alkanes are converted into a mixture of lower alkanes by:', options: [{ text: 'hydrolysis' }, { text: 'oxidation' }, { text: 'pyrolysis' }, { text: 'distillation under reduced pressure' }], answer: 2, explanation: 'Thermal decomposition of alkanes is <b>pyrolysis (cracking)</b>.' },
    { id: 6, topic: 'Physical Props', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>A:</b> BP of alkanes increases with MW.<br><b>R:</b> van der Waals forces decrease with increase in MW.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R explains A.' }, { text: 'Both true, R does NOT explain A.' }], answer: 0, explanation: 'van der Waals forces <b>increase</b> with molecular weight and surface area, so R is false.' },
    { id: 7, topic: 'Benzene', type: 'Single Choice', question: 'Sodium salt of benzoic acid heated with sodalime gives:', options: [{ text: 'Cyclohexanol' }, { text: 'Benzoic acid' }, { text: 'Benzene' }, { text: 'Benzaldehyde' }], answer: 2, explanation: 'PhCOONa + NaOH/CaO &rarr; <b>Benzene</b> + Na<sub>2</sub>CO<sub>3</sub>.' },
    { id: 8, topic: 'Alkenes', type: 'Single Choice', question: 'Addition of hydrogen halides to alkene is an example of:', options: [{ text: 'Electrophilic addition reaction' }, { text: 'Nucleophilic addition reaction' }, { text: 'Electrophilic substitution reaction' }, { text: 'Nucleophilic substitution reaction' }], answer: 0, explanation: 'π-electrons attack electrophilic H<sup>+</sup> first &rarr; <b>electrophilic addition</b>.' },
    { id: 9, topic: 'Alkanes', type: 'Single Choice', question: 'Which reaction forms <b>propane</b>?', options: [{ text: 'CH<sub>3</sub>–CH=CH<sub>2</sub> + H<sub>2</sub> (Ni)' }, { text: 'CH<sub>3</sub>Cl + H<sub>2</sub> (Zn, H<sup>+</sup>)' }, { text: 'CH<sub>3</sub>COONa + NaOH (CaO, &Delta;)' }, { text: 'CH<sub>3</sub>CH<sub>2</sub>OH (conc. H<sub>2</sub>SO<sub>4</sub>, &Delta;)' }], answer: 0, explanation: 'Hydrogenating propene (3C) gives <b>propane</b>. (B) &amp; (C) give methane; (D) gives ethene.' },
    { id: 10, topic: 'Alkenes', type: 'Single Choice', question: 'Reductive ozonolysis of methylenecyclopentane gives:', img: 'assets/ch04/p30_01.png', options: [{ img: 'assets/ch04/p30_02.png' }, { img: 'assets/ch04/p30_03.png' }, { img: 'assets/ch04/p31_01.png' }, { text: 'Pentanal' }], answer: 0, explanation: 'Cleaving the exocyclic <code>=CH₂</code> gives <b>cyclopentanone + HCHO (A)</b>.' },
    { id: 11, topic: 'Alkanes', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>A:</b> Sodium acetate on Kolbe’s electrolysis gives methane.<br><b>R:</b> Methyl free radical is formed at anode.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R explains A.' }, { text: 'Both true, R does NOT explain A.' }], answer: 1, explanation: 'Kolbe’s electrolysis of CH<sub>3</sub>COONa gives <b>ethane (C<sub>2</sub>H<sub>6</sub>)</b>, NOT methane (A false)! Methyl radical forms at anode (R true).' },
    { id: 12, topic: 'Alkynes', type: 'Single Choice', question: 'Major product of hydration of the given alkyne with H<sub>2</sub>SO<sub>4</sub>/HgSO<sub>4</sub>:', img: 'assets/ch04/p31_02.png', options: [{ img: 'assets/ch04/p31_03.png' }, { img: 'assets/ch04/p31_04.png' }, { img: 'assets/ch04/p31_05.png' }, { img: 'assets/ch04/p31_06.png' }], answer: 2, explanation: 'Markovnikov Kucherov hydration of <b>ethynylcyclohexane</b> gives <b>cyclohexyl methyl ketone (C)</b>!' },
    { id: 13, topic: 'Reactions', type: 'Match List', question: 'Match List-I (Reagents) with List-II (Process):<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>(A) H<sub>2</sub>/Ni</td><td>(I) Ozonolysis</td></tr><tr><td>(B) R–X + AlCl<sub>3</sub></td><td>(II) Dehalogenation</td></tr><tr><td>(C) Zn</td><td>(III) Hydrogenation</td></tr><tr><td>(D) (i) O<sub>3</sub>, (ii) Zn–H<sub>2</sub>O</td><td>(IV) Friedel–Crafts reaction</td></tr></table>', options: [{ text: 'A-III, B-I, C-II, D-IV' }, { text: 'A-III, B-II, C-IV, D-I' }, { text: 'A-III, B-IV, C-II, D-I' }, { text: 'A-II, B-III, C-IV, D-I' }], answer: 2, explanation: 'A-III (Hydrogenation) · B-IV (Friedel–Crafts) · C-II (Dehalogenation) · D-I (Ozonolysis).' },
    { id: 14, topic: 'Alkenes', type: 'Single Choice', question: 'Ethene reacts with cold, dilute aqueous KMnO<sub>4</sub> to form:', options: [{ text: 'Ethane-1,2-diol' }, { text: 'Ethanol' }, { text: 'Ethanal' }, { text: 'Ethanoic acid' }], answer: 0, explanation: 'Baeyer’s reagent performs syn-dihydroxylation &rarr; <b>ethane-1,2-diol (ethylene glycol)</b>.' },
    { id: 15, topic: 'Alkanes', type: 'Single Choice', question: 'Which does <b>NOT</b> belong to the alkane homologous series?', options: [{ text: 'CH<sub>4</sub>' }, { text: 'C<sub>2</sub>H<sub>6</sub>' }, { text: 'C<sub>3</sub>H<sub>8</sub>' }, { text: 'C<sub>4</sub>H<sub>8</sub>' }], answer: 3, explanation: 'Alkanes follow C<sub>n</sub>H<sub>2n+2</sub>; <b>C<sub>4</sub>H<sub>8</sub></b> is an alkene/cycloalkane (C<sub>n</sub>H<sub>2n</sub>).' },
    { id: 16, topic: 'Alkynes', type: 'Single Choice', question: 'Calcium carbide treated with water gives:', options: [{ text: 'ethene' }, { text: 'methane' }, { text: 'ethyne' }, { text: 'ethane' }], answer: 2, explanation: 'CaC<sub>2</sub> + 2 H<sub>2</sub>O &rarr; Ca(OH)<sub>2</sub> + <b>HC&equiv;CH (ethyne)</b>.' },
    { id: 17, topic: 'Alkynes', type: 'Single Choice', question: 'CH<sub>3</sub>C&equiv;CCH<sub>3</sub> + (H<sub>2</sub>/Lindlar &rarr; A) and (Na/liq. NH<sub>3</sub> &rarr; B). A and B are:', options: [{ text: '<i>cis</i>-But-2-ene and <i>trans</i>-But-2-ene' }, { text: '<i>trans</i>-But-2-ene and Butane' }, { text: '<i>trans</i>-But-2-ene and <i>cis</i>-But-2-ene' }, { text: '<i>cis</i>-But-2-ene and Butane' }], answer: 0, explanation: 'Lindlar gives <b><i>cis</i> (syn)</b>; Birch (Na/liq. NH<sub>3</sub>) gives <b><i>trans</i> (anti)</b>.' },
    { id: 18, topic: 'Benzene', type: 'Single Choice', question: 'Product “A” (major) of benzene + 3 Cl<sub>2</sub> / UV, 500 K:', img: 'assets/ch04/p31_07.png', options: [{ img: 'assets/ch04/p31_08.png' }, { img: 'assets/ch04/p31_09.png' }, { img: 'assets/ch04/p32_01.png' }, { img: 'assets/ch04/p32_03.png' }], answer: 3, explanation: 'Free-radical addition of 3 Cl<sub>2</sub> gives <b>BHC (C<sub>6</sub>H<sub>6</sub>Cl<sub>6</sub>, gammaxane) (D)</b>!' },
    { id: 19, topic: 'Alkenes', type: 'Single Choice', question: 'Major product “A” of E2 elimination with alc. KOH / &Delta;:', img: 'assets/ch04/p32_06.png', options: [{ img: 'assets/ch04/p32_07.png' }, { img: 'assets/ch04/p32_08.png' }, { img: 'assets/ch04/p32_09.png' }, { img: 'assets/ch04/p32_10.png' }], answer: 2, explanation: 'Saytzeff rule yields the trisubstituted alkene <b>3-methylpent-2-ene (C)</b>!' },
    { id: 20, topic: 'Alkanes', type: 'Single Choice', question: 'CH<sub>3</sub>CH<sub>2</sub>COO<sup>&minus;</sup>Na<sup>+</sup> + NaOH + CaO (&Delta;) gives:', options: [{ text: 'Hexane' }, { text: 'Propane' }, { text: 'Ethane' }, { text: 'Methane' }], answer: 2, explanation: 'Decarboxylation removes 1 carbon (3C &rarr; <b>2C ethane</b>).' },
    { id: 21, topic: 'Physical Props', type: 'Single Choice', question: 'Compound with the <b>lowest boiling point</b>:', options: [{ text: '2,2-Dimethylpropane' }, { text: 'Hexane' }, { text: '2-Methylbutane' }, { text: 'Pentane' }], answer: 0, explanation: '<b>Neopentane (2,2-dimethylpropane)</b> is most spherical among C<sub>5</sub>H<sub>12</sub> isomers &rarr; lowest BP!' },
    { id: 22, topic: 'Alkenes', type: 'Single Choice', question: 'C<sub>6</sub>H<sub>5</sub>CH=CHCH<sub>3</sub> + HBr gives major product:', options: [{ text: 'C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Br' }, { img: 'assets/ch04/p32_02.png' }, { img: 'assets/ch04/p32_04.png' }, { img: 'assets/ch04/p32_05.png' }], answer: 2, explanation: 'Protonation gives the resonance-stabilized <b>benzylic carbocation</b> &rarr; <b>C<sub>6</sub>H<sub>5</sub>CH(Br)CH<sub>2</sub>CH<sub>3</sub> (C)</b>.' },
    { id: 23, topic: 'Alkanes', type: 'Single Choice', question: 'Hydrocarbon (A) + Br<sub>2</sub> (subst) &rarr; monoalkyl bromide &rarr; Wurtz &rarr; gas with &lt;4 C. (A) is:', options: [{ text: 'HC&equiv;CH' }, { text: 'H<sub>2</sub>C=CH<sub>2</sub>' }, { text: 'CH<sub>3</sub>–CH<sub>3</sub>' }, { text: 'CH<sub>4</sub>' }], answer: 3, explanation: 'CH<sub>4</sub> &rarr; CH<sub>3</sub>Br &rarr; <b>C<sub>2</sub>H<sub>6</sub> (ethane, 2C gas &lt; 4C)</b>.' },
    { id: 24, topic: 'Benzene', type: 'Single Choice', question: 'The electrophile in the nitration of benzene is:', options: [{ text: 'NO<sub>3</sub><sup>&minus;</sup>' }, { text: 'HNO<sub>3</sub>' }, { text: 'NO<sub>2</sub><sup>+</sup>' }, { text: 'NO<sub>2</sub><sup>&minus;</sup>' }], answer: 2, explanation: '<b>Nitronium ion (NO<sub>2</sub><sup>+</sup>)</b>.' },
    { id: 25, topic: 'Alkenes', type: 'Single Choice', question: 'Br<sub>2</sub>/CCl<sub>4</sub> added to jars A &amp; B. A does NOT decolorize; B decolorizes. A and B can be:', options: [{ text: 'Alkane and alkene' }, { text: 'Alkene and alkane' }, { text: 'Alkene and alkyne' }, { text: 'Alkyne and alkane' }], answer: 0, explanation: 'Saturated <b>alkane</b> gives no rapid addition; unsaturated <b>alkene</b> decolorizes bromine water/CCl<sub>4</sub>!' },
    { id: 26, topic: 'Alkenes', type: 'Single Choice', lockOptionOrder: true, question: '<b>St I:</b> But-1-ene + HBr/peroxide gives 1-bromobutane major.<br><b>St II:</b> Obtained via a more stable primary carbocation.', options: [{ text: 'St I correct, St II incorrect' }, { text: 'St I incorrect, St II correct' }, { text: 'Both St I and St II correct' }, { text: 'Both incorrect' }], answer: 0, explanation: 'St I is true; St II is false because peroxide addition proceeds via a <b>secondary free radical</b>, NOT a primary carbocation!' },
    { id: 27, topic: 'Benzene', type: 'Single Choice', question: 'Benzene is obtained by heating phenol with “X”. X is:', options: [{ text: 'Zn dust' }, { text: 'Soda lime' }, { text: 'Sodium hydroxide' }, { text: 'Na/dry ether' }], answer: 0, explanation: 'PhOH + <b>Zn dust</b> (&Delta;) &rarr; PhH + ZnO.' },
    { id: 28, topic: 'Alkenes', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>A:</b> Bromine water + propene yields 1-bromopropan-2-ol.<br><b>R:</b> Attack of H<sub>2</sub>O on bromonium ion follows Markovnikov rule.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R explains A.' }, { text: 'Both true, R does NOT explain A.' }], answer: 2, explanation: 'Water attacks the more substituted carbon (C2, higher δ+) &rarr; 1-bromopropan-2-ol.' },
    { id: 29, topic: 'Benzene', type: 'Single Choice', question: 'Product A of trimerizing ethyne (red hot Fe tube, 873 K) is:', img: 'assets/ch04/p33_01.png', options: [{ text: 'Aromatic' }, { text: 'Anti-aromatic' }, { text: 'Non-aromatic' }, { text: 'Acyclic' }], answer: 0, explanation: 'Forms <b>benzene (6π aromatic)</b>.' },
    { id: 30, topic: 'Alkenes', type: 'Single Choice', question: 'Major product A of hot acidic KMnO<sub>4</sub> cleavage of but-2-ene:', img: 'assets/ch04/p33_02.png', options: [{ text: 'Butan-2-ol' }, { text: 'Butan-2-one' }, { text: 'Ethanoic acid' }, { text: 'Butan-1-ol' }], answer: 2, explanation: 'CH<sub>3</sub>–CH=CH–CH<sub>3</sub> &rarr; <b>2 CH<sub>3</sub>COOH (ethanoic acid)</b>.' },
    { id: 31, topic: 'Benzene', type: 'Single Choice', question: 'The product of benzene + CH<sub>3</sub>COCl (anhy. AlCl<sub>3</sub>) has which functional group?', img: 'assets/ch04/p33_03.png', options: [{ text: 'aldehyde' }, { text: 'ketone' }, { text: 'carboxylic acid' }, { text: 'alcohol' }], answer: 1, explanation: 'Friedel–Crafts acylation gives acetophenone (PhCOCH<sub>3</sub>, <b>ketone</b>).' },
    { id: 32, topic: 'Alkanes', type: 'Single Choice', question: 'Which branched isomer of C<sub>5</sub>H<sub>12</sub> (MW 72 u) gives only <b>one</b> monosubstituted alkyl halide?', options: [{ text: 'Neopentane' }, { text: 'Isohexane' }, { text: 'Neohexane' }, { text: '<i>n</i>-Hexane' }], answer: 0, explanation: 'All 12 hydrogens of <b>neopentane</b> C(CH<sub>3</sub>)<sub>4</sub> are chemically equivalent!' },
    { id: 33, topic: 'Alkanes', type: 'Single Choice', question: 'Order of reactivity of halogens in aliphatic substitution:', options: [{ text: 'Br<sub>2</sub> &gt; Cl<sub>2</sub> &gt; F<sub>2</sub>' }, { text: 'Cl<sub>2</sub> &gt; Br<sub>2</sub> &gt; F<sub>2</sub>' }, { text: 'F<sub>2</sub> &gt; Cl<sub>2</sub> &gt; Br<sub>2</sub>' }, { text: 'F<sub>2</sub> &gt; Br<sub>2</sub> &gt; Cl<sub>2</sub>' }], answer: 2, explanation: '<b>F<sub>2</sub> &gt; Cl<sub>2</sub> &gt; Br<sub>2</sub></b> (&gt; I<sub>2</sub>).' },
    { id: 34, topic: 'Alkanes', type: 'Single Choice', question: 'To prepare a pure sample of <b><i>n</i>-hexane</b> via Wurtz reaction, use:', options: [{ text: 'methyl chloride and <i>n</i>-butyl chloride' }, { text: 'methyl chloride and <i>n</i>-hexyl bromide' }, { text: 'ethyl bromide and <i>n</i>-pentyl bromide' }, { text: '<i>n</i>-propyl bromide only' }], answer: 3, explanation: '2 CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br + 2 Na &rarr; pure <b><i>n</i>-hexane</b> (single symmetrical coupling!).' },
    { id: 35, topic: 'Reactions', type: 'Match List', question: 'Match List-I with List-II:<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>(A) R–X + Na / dry ether</td><td>(I) Aromatisation</td></tr><tr><td>(B) Propanol &rarr;[H<sub>2</sub>SO<sub>4</sub>] propene</td><td>(II) Wurtz reaction</td></tr><tr><td>(C) <i>n</i>-Hexane &rarr;[V<sub>2</sub>O<sub>5</sub>, 773K] benzene</td><td>(III) Catalytic hydrogenation</td></tr><tr><td>(D) Alkene + H<sub>2</sub> / Ni</td><td>(IV) Dehydration</td></tr></table>', options: [{ text: 'A-III, B-I, C-II, D-IV' }, { text: 'A-III, B-II, C-IV, D-I' }, { text: 'A-II, B-I, C-III, D-IV' }, { text: 'A-II, B-IV, C-I, D-III' }], answer: 3, explanation: 'A-II · B-IV · C-I · D-III.' },
    { id: 36, topic: 'Alkenes', type: 'Single Choice', question: '1,2-Dibromoethane + Zn metal loses ZnBr<sub>2</sub> to form:', options: [{ text: 'ethane' }, { text: 'ethene' }, { text: 'methane' }, { text: 'butane' }], answer: 1, explanation: 'Vicinal dehalogenation &rarr; <b>ethene (CH<sub>2</sub>=CH<sub>2</sub>)</b>.' },
    { id: 37, topic: 'Alkanes', type: 'Single Choice', question: 'Halogenation of an alkane with Cl<sub>2</sub>/<i>h</i>ν proceeds via:', options: [{ text: 'carbocation' }, { text: 'carbanion' }, { text: 'free radical' }, { text: 'carbene' }], answer: 2, explanation: 'Homolytic cleavage under UV light generates <b>free radicals</b>.' },
    { id: 38, topic: 'Alkynes', type: 'Single Choice', question: 'Which is the <b>most acidic</b>?', options: [{ text: 'Methane' }, { text: 'Ethyne' }, { text: 'But-1-ene' }, { text: 'Neopentane' }], answer: 1, explanation: '<i>sp</i> C–H of <b>ethyne</b> has 50% <i>s</i>-character (pK<sub>a</sub> &approx; 25) &gg; alkene (44) &gt; alkane (50).' },
    { id: 39, topic: 'Alkenes', type: 'Match List', question: 'Match List-I with List-II:<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>(A) Propene &rarr; 2-bromopropane</td><td>(I) HBr</td></tr><tr><td>(B) Propene &rarr; 1-bromopropane</td><td>(II) Zn</td></tr><tr><td>(C) 1,2-Dibromoethane &rarr; ethene</td><td>(III) Br<sub>2</sub>/CCl<sub>4</sub></td></tr><tr><td>(D) Propene &rarr; 1,2-dibromopropane</td><td>(IV) HBr + peroxide</td></tr></table>', options: [{ text: 'A-II, B-I, C-III, D-IV' }, { text: 'A-III, B-II, C-IV, D-I' }, { text: 'A-I, B-IV, C-II, D-III' }, { text: 'A-IV, B-III, C-I, D-II' }], answer: 2, explanation: 'A-I · B-IV · C-II · D-III.' },
    { id: 40, topic: 'Free Radicals', type: 'Single Choice', lockOptionOrder: true, question: 'Which are <b>free radical reactions</b>?<br>(A) Propene + HBr/peroxide<br>(B) Propene + HCl/peroxide<br>(C) Propene + Cl<sub>2</sub> (500°C)<br>(D) Ethane + Cl<sub>2</sub>/<i>h</i>ν', options: [{ text: 'D only' }, { text: 'A and B' }, { text: 'A, B and C' }, { text: 'A, C and D' }], answer: 3, explanation: '<b>HCl does NOT show peroxide effect</b> (ionic!), so B is excluded. A, C (allylic 500°C), and D are all free radical!' },
    { id: 41, topic: 'Alkanes', type: 'Single Choice', question: 'Major product of 2-methylbutane + Br<sub>2</sub>/<i>h</i>ν:', options: [{ text: '1-bromo-3-methylbutane' }, { text: '2-bromo-3-methylbutane' }, { text: '2-bromo-2-methylbutane' }, { text: '1-bromo-2-methylbutane' }], answer: 2, explanation: 'Br<sub>2</sub>/<i>h</i>ν selectively replaces the <b>3° hydrogen</b> &rarr; <b>2-bromo-2-methylbutane</b>.' },
    { id: 42, topic: 'Alkanes', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>A:</b> Sodium butanoate + soda lime gives butane.<br><b>R:</b> Decarboxylation yields alkanes with a different number of carbons than the parent carboxylate.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R explains A.' }, { text: 'Both true, R does NOT explain A.' }], answer: 1, explanation: 'Sodium butanoate (4C) gives <b>propane (3C)</b>, NOT butane (A false). Decarboxylation removes 1 C (R true!).' },
    { id: 43, topic: 'Alkenes', type: 'Single Choice', question: 'CH<sub>3</sub>–CH=CH–CH<sub>2</sub>CH<sub>3</sub> + Br<sub>2</sub>/CCl<sub>4</sub> gives:', options: [{ img: 'assets/ch04/p34_01.png' }, { img: 'assets/ch04/p34_02.png' }, { img: 'assets/ch04/p34_03.png' }, { img: 'assets/ch04/p34_04.png' }], answer: 2, explanation: 'Anti addition across C2=C3 yields <b>2,3-dibromopentane (C)</b>.' },
    { id: 44, topic: 'Alkanes', type: 'Single Choice', question: 'Complete combustion of CH<sub>4</sub> gives:', options: [{ text: 'CO<sub>2</sub> + H<sub>2</sub>O' }, { text: 'CO<sub>2</sub> + H<sub>2</sub>' }, { text: 'COCl<sub>2</sub>' }, { text: 'CO + H<sub>2</sub>' }], answer: 0, explanation: 'CH<sub>4</sub> + 2 O<sub>2</sub> &rarr; <b>CO<sub>2</sub> + 2 H<sub>2</sub>O</b>.' },
    { id: 45, topic: 'Alkanes', type: 'Single Choice', question: 'Aromatisation of <i>n</i>-hexane gives:', options: [{ text: 'cyclohexane' }, { text: 'benzene' }, { text: 'cycloheptane' }, { text: 'toluene' }], answer: 1, explanation: '<i>n</i>-Hexane (6C) &rarr; <b>benzene (C<sub>6</sub>H<sub>6</sub>)</b>.' },
    { id: 46, topic: 'Alkynes', type: 'Single Choice', question: 'But-2-yne on reaction with excess Cl<sub>2</sub> gives:', options: [{ text: '1-chlorobutane' }, { text: '1,2-dichlorobutane' }, { text: '1,1,2,2-tetrachlorobutane' }, { text: '2,2,3,3-tetrachlorobutane' }], answer: 3, explanation: '2 equivalents of Cl<sub>2</sub> add across C2&equiv;C3 &rarr; <b>2,2,3,3-tetrachlorobutane</b>.' },
    { id: 47, topic: 'Alkynes', type: 'Single Choice', question: 'Ethylene dibromide heated with alc. KOH followed by NaNH<sub>2</sub> forms:', options: [{ text: 'Ethane' }, { text: 'Ethylene' }, { text: 'Acetylene' }, { text: 'Ethyl bromide' }], answer: 2, explanation: 'Double dehydrohalogenation gives <b>acetylene (HC&equiv;CH)</b>.' },
    { id: 48, topic: 'Benzene', type: 'Single Choice', question: 'Which compound has a <b>slower</b> rate of electrophilic bromination than benzene?', options: [{ img: 'assets/ch04/p35_03.png' }, { img: 'assets/ch04/p35_04.png' }, { img: 'assets/ch04/p35_01.png' }, { img: 'assets/ch04/p35_02.png' }], answer: 0, explanation: '<b>Nitrobenzene (A)</b> is strongly deactivated by –NO<sub>2</sub> (&minus;R, &minus;I). Toluene, phenol, and aniline all activate the ring!' },
    { id: 49, topic: 'Alkenes', type: 'Single Choice', question: 'Ethene reacts with HOCl to form:', options: [{ text: 'Hydroxy ethene' }, { text: 'Chloro ethene' }, { text: 'Ethylene chlorohydrin' }, { text: 'Ethanol' }], answer: 2, explanation: 'Cl<sup>δ+</sup> / OH<sup>&minus;</sup> addition yields <b>ClCH<sub>2</sub>CH<sub>2</sub>OH (ethylene chlorohydrin)</b>.' },
    { id: 50, topic: 'Alkanes', type: 'Single Choice', question: 'Major product “A” with Mo<sub>2</sub>O<sub>3</sub>, 773 K, 10–20 atm:', img: 'assets/ch04/p35_05.png', options: [{ text: 'Benzene' }, { text: 'Cyclohexane' }, { text: 'Methyl cyclohexane' }, { text: 'Toluene' }], answer: 3, explanation: '<b>2-Methylhexane (C<sub>7</sub>H<sub>16</sub>)</b> undergoes aromatization to give <b>Toluene (D)</b>!' }
  ]
};
