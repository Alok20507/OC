window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA['06-alcohols'] = {
  id: '06-alcohols',
  number: '06',
  title: 'Alcohols, Phenols & Ethers',
  subtitle: 'Class 12 · Organic Chemistry',
  markingScheme: { correct: 4, incorrect: -1, skipped: 0 },
  sections: [
    {
      id: 'sec-alc-classification',
      pdfPage: 'PDF p. 2 (p. 1)',
      title: 'Classification of Alcohols, Phenols & Ethers',
      shortTitle: 'Classification',
      blocks: [
        {
          type: 'bullets',
          title: 'Alcohols, Phenols & Ethers (PDF p. 1 Filled)',
          items: [
            '<b>Alcohols (R–OH):</b> Hydroxyl group (–OH) bonded to an <b><i>sp</i><sup>3</sup> hybridized carbon</b> of an aliphatic chain. Classified as <b>1°</b> (R–CH<sub>2</sub>OH), <b>2°</b> (R<sub>2</sub>CHOH), and <b>3°</b> (R<sub>3</sub>COH) based on carbon degree.',
            '<b>Allylic vs Vinylic vs Benzylic:</b> Allylic = –OH on <i>sp</i><sup>3</sup> C next to C=C (CH<sub>2</sub>=CH–CH<sub>2</sub>OH); Vinylic = –OH directly on C=C (CH<sub>2</sub>=CH–OH, enol); Benzylic = –OH on <i>sp</i><sup>3</sup> C attached to benzene ring (Ph–CH<sub>2</sub>OH, an <b>aromatic alcohol</b>).',
            '<b>Phenols (Ar–OH):</b> –OH attached <b>directly to an <i>sp</i><sup>2</sup> ring carbon</b>. Dihydric isomers: <b>Catechol</b> (1,2), <b>Resorcinol</b> (1,3), <b>Quinol / Hydroquinone</b> (1,4). Phenol is also called <b>carbolic acid</b>.',
            '<b>Ethers (R–O–R′):</b> <b>Simple / Symmetrical</b> (R = R′, e.g. C<sub>2</sub>H<sub>5</sub>–O–C<sub>2</sub>H<sub>5</sub>) vs <b>Mixed / Unsymmetrical</b> (R &ne; R′, e.g. Ph–O–CH<sub>3</sub>, anisole).'
          ]
        },
        { type: 'formula', label: 'Visual Classification Guide (PDF p. 1 Filled)', svg: 'alc_classification' },
        { type: 'cq', id: 1 },
        {
          type: 'drills',
          title: 'Classification Drill — Primary, Secondary & Tertiary Alcohols [NCERT Exemplar]',
          items: [
            {
              prompt: 'Classify compounds (i)–(vi) as <b>1° (primary)</b>, <b>2° (secondary)</b>, or <b>3° (tertiary)</b> alcohols:',
              img: 'assets/ch06/cq02_q.png',
              answer: '<b>1° (Primary):</b> (i) neopentyl alcohol, (ii) allyl alcohol, (iii) propan-1-ol.<br><b>2° (Secondary):</b> (iv) 1-phenylethanol (benzylic 2°), (v) 1-phenylpropan-2-ol.<br><b>3° (Tertiary):</b> (vi) 2-methyl-4-phenylbut-3-en-2-ol (allylic 3°).'
            }
          ]
        },
        { type: 'cq', id: 2 },
        { type: 'cq', id: 3 }
      ]
    },
    {
      id: 'sec-alc-prep-alkenes',
      pdfPage: 'PDF pp. 2–4 (pp. 1–3)',
      title: 'Preparation of Alcohols from Alkenes',
      shortTitle: 'From Alkenes',
      blocks: [
        {
          type: 'bullets',
          title: 'A. Acid-Catalyzed Hydration (H₂O / H⁺ — PDF p. 1 Filled)',
          items: [
            'Mechanism: Protonation of alkene &rarr; <b>carbocation intermediate (RDS)</b> &rarr; nucleophilic attack by H<sub>2</sub>O &rarr; deprotonation.',
            'Follows <b>Markovnikov’s rule</b>; <b>rearrangement occurs</b> whenever a more stable carbocation can form (e.g., 1,2-H or 1,2-CH<sub>3</sub> shift or ring expansion).',
            'Rate &prop; stability of carbocation (3° alkene &gt; 2° &gt; 1°).'
          ]
        },
        {
          type: 'bullets',
          title: 'B. Hydroboration–Oxidation (HBO — BTS Points, PDF p. 2)',
          items: [
            'Reagents: <b>(i) B<sub>2</sub>H<sub>6</sub> / THF</b> (or BH<sub>3</sub>&middot;THF), <b>(ii) H<sub>2</sub>O<sub>2</sub> / NaOH(aq)</b>.',
            '<b>4-membered cyclic transition state (4-MCTS)</b> &rarr; <b>no carbocation, no rearrangement</b>.',
            '<b>ROR &prop; nucleophilicity</b> / steric accessibility of alkene. Addition of BH<sub>3</sub> is Markovnikov (B on less hindered C); overall product appears as <b>anti-Markovnikov, SYN addition</b> of H<sub>2</sub>O.'
          ]
        },
        {
          type: 'bullets',
          title: 'C. Oxymercuration–Demercuration (OMDM — PDF p. 3 Filled)',
          items: [
            'Reagents: <b>(i) Hg(OAc)<sub>2</sub>, H<sub>2</sub>O / THF</b> (oxymercuration), <b>(ii) NaBH<sub>4</sub> / OH<sup>&minus;</sup></b> (demercuration).',
            'Forms a bridged <b>cyclic mercurinium ion</b> &rarr; <b>NO rearrangement</b>! Water attacks the more substituted carbon (<b>Markovnikov</b> product).',
            'Oxymercuration step is <b>anti-addition</b>; overall stereochemistry is scrambled during radical demercuration.'
          ]
        },
        { type: 'formula', label: '3-Way Comparison: Acid Hydration vs HBO vs OMDM (PDF pp. 1–3)', svg: 'alc_hydration_compare' },
        { type: 'cq', id: 4 },
        { type: 'cq', id: 5 },
        { type: 'cq', id: 6 },
        { type: 'cq', id: 7 },
        { type: 'cq', id: 8 }
      ]
    },
    {
      id: 'sec-alc-prep-carbonyl',
      pdfPage: 'PDF pp. 4–6 (pp. 3–5)',
      title: 'Reduction of Carbonyls, Acids, Esters & Grignard',
      shortTitle: 'Reduction & Grignard',
      blocks: [
        {
          type: 'table',
          title: 'Selective Reducing Agents Matrix (PDF pp. 3–4 Filled)',
          headers: ['Functional Group', 'NaBH₄ (Mild)', 'LiAlH₄ (Strong)', 'H₂ / Pd, Pt, Ni'],
          rows: [
            ['Aldehyde (R–CHO)', 'R–CH₂OH ✓', 'R–CH₂OH ✓', 'R–CH₂OH ✓'],
            ['Ketone (R–CO–R)', 'R₂CHOH ✓', 'R₂CHOH ✓', 'R₂CHOH ✓'],
            ['Acid Chloride (R–COCl)', 'R–CH₂OH ✓', 'R–CH₂OH ✓', 'R–CH₂OH ✓'],
            ['Carboxylic Acid (R–COOH)', '✗ No reaction', 'R–CH₂OH ✓', '✗ Usually no'],
            ['Ester (R–COOR′)', '✗ No reaction', 'RCH₂OH + R′OH ✓', 'RCH₂OH + R′OH (high T/P)'],
            ['Isolated C=C / C≡C', '✗ Safe', '✗ Safe', 'Reduces to alkane ✓']
          ]
        },
        {
          type: 'op',
          title: 'Industrial Ester Reduction Shortcut',
          html: 'Commercially, carboxylic acids are first converted to esters (R–COOH + R′OH &rarr; R–COOR′) and then reduced by catalytic hydrogenation (<b>H<sub>2</sub> / catalyst</b>) because direct reduction with LiAlH<sub>4</sub> is very expensive.'
        },
        { type: 'formula', label: 'Grignard Reagent Alcohol Synthesis (PDF p. 4 Filled)', svg: 'alc_grignard_prep' },
        { type: 'cq', id: 9 },
        { type: 'cq', id: 10 },
        { type: 'cq', id: 11 },
        { type: 'cq', id: 12 },
        { type: 'cq', id: 13 },
        { type: 'cq', id: 14 }
      ]
    },
    {
      id: 'sec-alc-chem-sub',
      pdfPage: 'PDF pp. 6–7 (pp. 5–6)',
      title: 'Esterification, PCl₃/PCl₅/SOCl₂ & Lucas Test',
      shortTitle: 'Esterification & Lucas',
      blocks: [
        {
          type: 'bullets',
          title: 'Chemical Properties of Alcohols — Esterification & Halide Formation (PDF pp. 5–6)',
          items: [
            '<b>Esterification (Fischer):</b> R–COOH + R′–OH &rlhar; R–COOR′ + H<sub>2</sub>O (conc. H<sub>2</sub>SO<sub>4</sub> or HCl). <b>–OH leaves from the acid</b> and <b>–H leaves from the alcohol</b> (proven by O<sup>18</sup> labelling!). Less hindered (1°) alcohols react faster than 2° or 3°.',
            '<b>With PCl<sub>5</sub> / PCl<sub>3</sub> / SOCl<sub>2</sub>:</b> R–OH + PCl<sub>5</sub> &rarr; R–Cl + POCl<sub>3</sub> + HCl · 3 R–OH + PCl<sub>3</sub> &rarr; 3 R–Cl + H<sub>3</sub>PO<sub>3</sub> · R–OH + SOCl<sub>2</sub> (Darzen’s) &rarr; R–Cl + SO<sub>2</sub>&uarr; + HCl&uarr; (purest alkyl halide). Phenols (Ar–OH) do <b>NOT</b> react with SOCl<sub>2</sub>/HX due to partial C=O double bond character.',
            '<b>Lucas Reagent (conc. HCl + anhyd. ZnCl<sub>2</sub>):</b> Distinguishes 1°, 2°, and 3° alcohols via carbocation rate: <b>3° &rarr; immediate turbidity</b> · <b>2° &rarr; ~5 min</b> · <b>1° &rarr; no turbidity at room temp</b>.'
          ]
        },
        { type: 'cq', id: 15 },
        { type: 'cq', id: 16 },
        { type: 'cq', id: 17 },
        { type: 'cq', id: 18 },
        { type: 'cq', id: 19 }
      ]
    },
    {
      id: 'sec-alc-dehyd-ox',
      pdfPage: 'PDF pp. 8–9 (pp. 7–8)',
      title: 'Dehydration, Oxidation, Acidic Nature & Tests',
      shortTitle: 'Dehydration & Oxidation',
      blocks: [
        {
          type: 'bullets',
          title: 'Dehydration of Alcohols (PDF p. 7 Filled)',
          items: [
            'Reagents: <b>conc. H<sub>2</sub>SO<sub>4</sub> / H<sub>3</sub>PO<sub>4</sub> + &Delta;</b> (or Al<sub>2</sub>O<sub>3</sub> / &Delta;). Order of ease: <b>3° &gt; 2° &gt; 1°</b> (EtOH 443 K, 2° 358–440 K, 3° 358 K with 20% H<sub>3</sub>PO<sub>4</sub>).',
            'Proceeds via <b>E1 carbocation</b> &rarr; <b>rearrangements &amp; ring expansion</b> occur readily (e.g., 4- &rarr; 5-membered or 5- &rarr; 6-membered ring).',
            'Major product follows <b>Zaitsev (Saytzeff) rule</b> (more substituted / conjugated alkene).'
          ]
        },
        { type: 'formula', label: 'Oxidation & Cu/573 K Dehydrogenation Ladder (PDF pp. 7–8 Filled)', svg: 'alc_oxidation_ladder' },
        {
          type: 'bullets',
          title: 'Acidic Nature, Methanol/Ethanol & Alcohol Tests (PDF p. 8 Filled)',
          items: [
            '<b>Acidic strength of alcohols:</b> <b>CH<sub>3</sub>OH &gt; 1° &gt; 2° &gt; 3°</b> (more +I alkyl groups destabilize RO<sup>&minus;</sup>). Electron-withdrawing groups (–Cl, –NO<sub>2</sub>) <b>increase acidity</b> via &minus;I dispersal of charge. Note: <b>H<sub>2</sub>O &gt; R–OH</b> (except MeOH).',
            '<b>CAN Test (Ceric Ammonium Nitrate):</b> Alcohols give a <b>red coloration</b> (distinguishes –OH alcohols from alkanes/ethers).',
            '<b>Methanol (wood spirit):</b> Prepared industrially by <b>CO + 2 H<sub>2</sub> &rarr; (ZnO–Cr<sub>2</sub>O<sub>3</sub>, 200–300 atm, 573–673 K) CH<sub>3</sub>OH</b>. Toxic; causes blindness. <b>Ethanol:</b> Obtained by fermentation of sugars (invertase + zymase); denatured with CuSO<sub>4</sub> + pyridine.'
          ]
        },
        { type: 'cq', id: 20 },
        { type: 'cq', id: 21 },
        { type: 'cq', id: 22 },
        { type: 'cq', id: 23 },
        { type: 'cq', id: 24 },
        { type: 'cq', id: 25 },
        { type: 'cq', id: 26 },
        { type: 'cq', id: 27 }
      ]
    },
    {
      id: 'sec-phenol-prep',
      pdfPage: 'PDF pp. 10–11 (pp. 9–10)',
      title: 'Methods of Preparation of Phenols',
      shortTitle: 'Phenol Preparation',
      blocks: [
        { type: 'formula', label: 'Four Major Methods to Prepare Phenol (PDF pp. 9–10 Filled)', svg: 'phenol_prep_routes' },
        {
          type: 'bullets',
          title: 'Exam Must-Know Details',
          items: [
            '<b>Dow’s Process:</b> Chlorobenzene + NaOH at <b>623 K, 300 atm</b> &rarr; sodium phenoxide &rarr; HCl &rarr; phenol. (No reaction at 298 K / 1 atm!)',
            '<b>From Benzene Sulphonic Acid:</b> Benzene + <b>Oleum</b> &rarr; PhSO<sub>3</sub>H &rarr; fused NaOH (heat) &rarr; PhONa &rarr; H<sup>+</sup> &rarr; phenol.',
            '<b>From Diazonium Salt:</b> Aniline + NaNO<sub>2</sub>/HCl (0–5 °C) &rarr; BDC &rarr; <b>warm H<sub>2</sub>O</b> &rarr; phenol + N<sub>2</sub>&uarr; + HCl.',
            '<b>From Cumene (Commercial #1):</b> Isopropylbenzene + O<sub>2</sub> (air) &rarr; <b>cumene hydroperoxide</b> &rarr; dil. H<sub>2</sub>SO<sub>4</sub> / &Delta; &rarr; <b>phenol + acetone</b>.'
          ]
        },
        { type: 'cq', id: 28 },
        { type: 'cq', id: 29 },
        { type: 'cq', id: 30 },
        { type: 'cq', id: 31 },
        { type: 'cq', id: 32 },
        { type: 'cq', id: 33 }
      ]
    },
    {
      id: 'sec-phenol-acidity',
      pdfPage: 'PDF pp. 11–12 (pp. 10–11)',
      title: 'Acidic Nature & Salt Formation of Phenols',
      shortTitle: 'Phenol Acidity',
      blocks: [
        {
          type: 'bullets',
          title: 'Why Phenol Is More Acidic Than Alcohols (PDF pp. 10–11 Filled)',
          items: [
            'Phenoxide ion (PhO<sup>&minus;</sup>) is strongly stabilized by <b>resonance</b> (negative charge delocalized on C=C carbons of the ring); alkoxide (RO<sup>&minus;</sup>) has localized charge on oxygen.',
            '<b>Substituent effect:</b> <b>–NO<sub>2</sub> (–M, –I)</b> at <i>o/p</i> strongly increases acidity (<b>Picric acid &gt; <i>p</i>-NP &gt; <i>o</i>-NP &gt; <i>m</i>-NP &gt; phenol</b>). <b>+M/+I groups</b> (–OCH<sub>3</sub>, –CH<sub>3</sub>) at <i>p</i> decrease acidity.',
            '<b>Reactions with metals &amp; bases:</b> Phenol reacts with <b>Na, K, Al</b> (gives H<sub>2</sub>&uarr;), <b>NaOH</b> (gives PhONa), and <b>NaNH<sub>2</sub></b> — but <b>NOT with NaHCO<sub>3</sub></b> (exception: picric acid &amp; carboxylic acids DO release CO<sub>2</sub> with NaHCO<sub>3</sub>!).',
            '<b>Esterification of Salicylic Acid:</b> Salicylic acid + acetic anhydride ((CH<sub>3</sub>CO)<sub>2</sub>O) / H<sup>+</sup> &rarr; <b>Aspirin</b> (acetylsalicylic acid).'
          ]
        },
        { type: 'cq', id: 34 },
        { type: 'cq', id: 35 }
      ]
    },
    {
      id: 'sec-phenol-eas',
      pdfPage: 'PDF pp. 12–14 (pp. 11–13)',
      title: 'Phenol EAS — Nitration & Halogenation',
      shortTitle: 'Nitration & Bromination',
      blocks: [
        {
          type: 'bullets',
          title: 'Nitration of Phenol (PDF pp. 11–12 Filled)',
          items: [
            '<b>Dilute HNO<sub>3</sub> (298 K):</b> Gives <b><i>o</i>-nitrophenol + <i>p</i>-nitrophenol</b>. Separated by <b>steam distillation</b>: <i>o</i>-nitrophenol is <b>steam volatile</b> (intramolecular H-bonding); <i>p</i>-nitrophenol is less volatile (intermolecular H-bonding).',
            '<b>Conc. HNO<sub>3</sub>:</b> Gives <b>2,4,6-trinitrophenol (picric acid)</b> in low yield (oxidation destroys part of phenol).',
            '<b>Best way to increase yield of picric acid:</b> Treat phenol first with <b>conc. H<sub>2</sub>SO<sub>4</sub></b> (forms phenol-2,4-disulphonic acid), then treat with <b>conc. HNO<sub>3</sub></b>.'
          ]
        },
        {
          type: 'bullets',
          title: 'Halogenation of Phenol (PDF pp. 12–13 Filled)',
          items: [
            'Usual benzene halogenation requires a Lewis acid (FeBr<sub>3</sub>), but phenol’s strongly activating <b>–OH group polarizes Br<sub>2</sub> directly without any catalyst!</b>',
            '<b>Non-polar solvent (Br<sub>2</sub> in CS<sub>2</sub> or CHCl<sub>3</sub>, 273 K):</b> Monobromination &rarr; <b><i>p</i>-bromophenol (major)</b> + <i>o</i>-bromophenol.',
            '<b>Polar solvent (Br<sub>2</sub> / H<sub>2</sub>O, bromine water):</b> Instant white ppt of <b>2,4,6-tribromophenol</b> (also causes <i>ipso</i> desulfonation of <i>p</i>-hydroxybenzenesulfonic acid!).'
          ]
        },
        { type: 'cq', id: 36 },
        { type: 'cq', id: 37 },
        { type: 'cq', id: 38 },
        { type: 'cq', id: 39 },
        { type: 'cq', id: 40 },
        { type: 'cq', id: 41 },
        { type: 'cq', id: 42 }
      ]
    },
    {
      id: 'sec-phenol-named',
      pdfPage: 'PDF pp. 14–17 (pp. 13–16)',
      title: 'Kolbe, Reimer–Tiemann, Zn Dust & Oxidation',
      shortTitle: 'Named Phenol Rxns',
      blocks: [
        { type: 'formula', label: 'Phenol EAS & Named Reactions Overview (PDF pp. 11–16 Filled)', svg: 'phenol_eas_named' },
        {
          type: 'bullets',
          title: 'Key Mechanisms & Distinctions (BTS Points)',
          items: [
            '<b>Kolbe’s Reaction:</b> Phenol + NaOH &rarr; sodium phenoxide (more reactive towards EAS than phenol!) &rarr; CO<sub>2</sub> (weak electrophile, 140 °C, 4–7 atm) &rarr; H<sup>+</sup> &rarr; <b>salicylic acid (2-hydroxybenzoic acid)</b>.',
            '<b>Reimer–Tiemann Reaction:</b> Phenol + CHCl<sub>3</sub> / aq. NaOH &rarr; <b>dichlorocarbene (:CCl<sub>2</sub>)</b> electrophile &rarr; substituted benzal chloride phenoxide intermediate &rarr; hydrolysis &amp; H<sup>+</sup> &rarr; <b>salicylaldehyde (<i>o</i>-hydroxybenzaldehyde, major!)</b>. (With CCl<sub>4</sub>/NaOH &rarr; salicylic acid.)',
            '<b>With Zn dust (&Delta;):</b> Phenol + Zn &rarr; <b>Benzene</b> + ZnO (deoxygenation!).',
            '<b>Oxidation:</b> Phenol + <b>Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> / H<sub>2</sub>SO<sub>4</sub></b> &rarr; conjugated diketone <b><i>p</i>-benzoquinone</b>.',
            '<b>Neutral FeCl<sub>3</sub> Test:</b> Phenols give <b>violet/purple</b> complex (distinguishes phenol from ethanol!).'
          ]
        },
        { type: 'cq', id: 43 },
        { type: 'cq', id: 44 },
        { type: 'cq', id: 45 },
        { type: 'cq', id: 46 },
        { type: 'cq', id: 47 },
        { type: 'cq', id: 48 },
        { type: 'cq', id: 49 },
        { type: 'cq', id: 50 },
        { type: 'cq', id: 51 },
        { type: 'cq', id: 52 }
      ]
    },
    {
      id: 'sec-ether-prep',
      pdfPage: 'PDF pp. 17–19 (pp. 16–18)',
      title: 'Preparation of Ethers — Dehydration & Williamson',
      shortTitle: 'Ether Preparation',
      blocks: [
        {
          type: 'bullets',
          title: 'Two Core Preparations of Ethers (PDF pp. 16–17 Filled)',
          items: [
            '<b>Acid Dehydration of 1° Alcohols:</b> Excess C<sub>2</sub>H<sub>5</sub>OH + conc. H<sub>2</sub>SO<sub>4</sub> at <b>413 K (140 °C)</b> &rarr; <b>ethoxyethane (C<sub>2</sub>H<sub>5</sub>OC<sub>2</sub>H<sub>5</sub>)</b> (S<sub>N</sub>2). At <b>443 K (170 °C)</b> elimination dominates &rarr; <b>ethene</b>! (2° and 3° alcohols mainly give alkenes.)',
            '<b>Williamson Ether Synthesis (S<sub>N</sub>2):</b> <b>R–ONa + R′–X (1° / Me) &rarr; R–O–R′ + NaX</b>. Best for symmetrical &amp; unsymmetrical ethers.',
            '<b>Critical Rule:</b> If you want a <i>tert</i>-butyl or aryl ether, take the <b>alkoxide/phenoxide</b> on the bulky/aryl side and keep the halide <b>1° or methyl</b> (e.g., <b><i>t</i>-BuONa + CH<sub>3</sub>Cl</b>; <b>PhONa + C<sub>2</sub>H<sub>5</sub>Br</b>). Taking <i>t</i>-BuCl + MeONa gives <b>alkene (E2)!</b>'
          ]
        },
        { type: 'formula', label: 'Williamson Synthesis & HX Cleavage Rules (PDF pp. 16–20)', svg: 'ether_williamson_hx' },
        { type: 'cq', id: 53 },
        { type: 'cq', id: 54 },
        { type: 'cq', id: 55 },
        { type: 'cq', id: 56 },
        { type: 'cq', id: 57 },
        { type: 'cq', id: 58 }
      ]
    },
    {
      id: 'sec-ether-reactions',
      pdfPage: 'PDF pp. 19–21 (pp. 18–20)',
      title: 'Ether Reactions — HX Cleavage & EAS of Anisole',
      shortTitle: 'HX Cleavage & Anisole EAS',
      blocks: [
        {
          type: 'bullets',
          title: 'Cleavage of C–O Bond with HX & EAS (PDF pp. 18–20 Filled)',
          items: [
            '<b>Reactivity of HX:</b> <b>HI &gt; HBr &gt; HCl</b>.',
            '<b>1°/2° unsymmetrical ethers (S<sub>N</sub>2):</b> I<sup>&minus;</sup> attacks the <b>less sterically hindered (smaller) carbon</b> &rarr; CH<sub>3</sub>OC<sub>2</sub>H<sub>5</sub> + HI &rarr; <b>CH<sub>3</sub>I + C<sub>2</sub>H<sub>5</sub>OH</b>.',
            '<b>3° / benzylic / allylic ethers (S<sub>N</sub>1):</b> Cleavage yields the <b>more stable carbocation</b>, so the halide attaches to the <b>3° / benzylic carbon</b>! (e.g., <i>t</i>-Bu–O–Me + HI &rarr; <b><i>t</i>-BuI + MeOH</b>.)',
            '<b>Aryl ethers (Ph–O–R):</b> The C(<i>sp</i><sup>2</sup>)–O bond has partial double bond character and <b>never cleaves</b> &rarr; Ph–O–R + HI &rarr; <b>PhOH + R–I</b>.',
            '<b>Excess HI / &Delta;:</b> Both alkyl groups convert to alkyl iodides (exception: PhOH stays phenol!).',
            '<b>EAS of Anisole (Ph–OCH<sub>3</sub>):</b> –OCH<sub>3</sub> is strongly activating &amp; <b><i>o/p</i>-directing (+M)</b> &rarr; bromination (even in ethanoic acid without FeBr<sub>3</sub>), Friedel–Crafts alkylation/acylation, and nitration give <b><i>para</i> isomer major</b>.'
          ]
        },
        { type: 'cq', id: 59 },
        { type: 'cq', id: 60 },
        { type: 'cq', id: 61 },
        { type: 'cq', id: 62 },
        { type: 'cq', id: 63 },
        { type: 'cq', id: 64 },
        { type: 'cq', id: 65 }
      ]
    },
    {
      id: 'sec-physical-tests',
      pdfPage: 'PDF pp. 22–23 (pp. 21–22)',
      title: 'Physical Properties & Distinction Tests',
      shortTitle: 'Properties & Tests',
      blocks: [
        {
          type: 'bullets',
          title: 'Boiling Point, Melting Point & Solubility (PDF p. 21 Filled)',
          items: [
            '<b>Boiling point:</b> Alcohols &amp; phenols &gt;&gt; ethers &amp; haloalkanes of similar molar mass due to <b>intermolecular H-bonding</b>. BP increases with chain length and <b>decreases with branching</b> (1° &gt; 2° &gt; 3°).',
            '<b>Steam volatility:</b> <b><i>o</i>-Nitrophenol &amp; <i>o</i>-nitroaniline</b> are steam volatile (intramolecular H-bonding, chelation); <i>p</i>-isomers associate via intermolecular H-bonding and have much higher BP.',
            '<b>Solubility in water:</b> Lower alcohols are completely miscible (H-bonding with H<sub>2</sub>O); solubility drops sharply as the <b>hydrophobic alkyl chain grows</b> (e.g., C<sub>10</sub>H<sub>21</sub>OH is practically insoluble).'
          ]
        },
        { type: 'formula', label: 'Distinction Tests Summary: Lucas, Victor Meyer, CAN & FeCl₃ (PDF p. 22)', svg: 'alc_tests_summary' },
        {
          type: 'bullets',
          title: 'Liebermann Nitroso Test & Phthalein Dye Test (PDF p. 22 Filled)',
          items: [
            '<b>Victor Meyer Test (R–B–C):</b> Alcohol &rarr; (P+I<sub>2</sub>) R–I &rarr; (AgNO<sub>2</sub>) R–NO<sub>2</sub> &rarr; (HNO<sub>2</sub>) &rarr; NaOH: <b>1° = Blood RED</b> (nitrolic acid) · <b>2° = BLUE</b> (pseudonitrol) · <b>3° = COLORLESS</b> (no reaction).',
            '<b>Liebermann Nitroso Test (for Phenols):</b> Phenol + NaNO<sub>2</sub> + conc. H<sub>2</sub>SO<sub>4</sub> &rarr; <b>deep green/blue</b> &rarr; dil. with H<sub>2</sub>O &rarr; <b>red</b> &rarr; add NaOH &rarr; <b>deep blue</b> (indophenol).',
            '<b>Phthalein Dye Test:</b> Phenol + phthalic anhydride + conc. H<sub>2</sub>SO<sub>4</sub> (&Delta;) &rarr; pour into dil. NaOH &rarr; <b>pink/red color (phenolphthalein)</b>.'
          ]
        },
        { type: 'cq', id: 66 },
        { type: 'cq', id: 67 },
        { type: 'cq', id: 68 },
        { type: 'cq', id: 69 },
        { type: 'cq', id: 70 },
        { type: 'cq', id: 71 }
      ]
    }
  ],
  conceptQuestions: [
    {
      id: 1, tag: 'JEE Mains 2026',
      question: 'From the following, how many compounds contain at least one <b>secondary (2°) alcohol</b>?',
      img: 'assets/ch06/cq01_q.png',
      options: [{ text: 'Two' }, { text: 'Three' }, { text: 'Five' }, { text: 'Four' }],
      answer: 0,
      explanation: 'Check each –OH carbon: <b>(I)</b> both 1° (plus –COOH) · <b>(II)</b> 1° and 3° · <b>(III)</b> both 3° · <b>(IV)</b> contains 2° –CH(OH)– groups ✓ · <b>(V)</b> has a 2° –CH(OH)CH<sub>3</sub> group ✓ · <b>(VI)</b> 3°, 3°, and 1°. Total = <b>Two</b> (IV and V).'
    },
    {
      id: 2, tag: 'NCERT Exemplar',
      question: 'Which of the following is a <b>benzylic alcohol</b>?',
      options: [
        { text: 'C₆H₅–CH₂–CH₂OH' },
        { text: 'C₆H₅–CH₂OH' },
        { text: 'C₂H₅–CH(OH)–CH₃' },
        { text: 'C₆H₅–CH₂–CH(OH)–CH₃' }
      ],
      answer: 1,
      explanation: 'In a benzylic alcohol, the –OH group sits on an <i>sp</i><sup>3</sup> carbon <b>directly bonded to the benzene ring</b> &rArr; <b>C<sub>6</sub>H<sub>5</sub>–CH<sub>2</sub>OH</b> (benzyl alcohol).'
    },
    {
      id: 3, tag: 'NCERT Exemplar',
      question: 'Which of the following compounds are <b>aromatic alcohols</b>?',
      img: 'assets/ch06/cq04_q.png',
      options: [{ text: 'A, B, C, D' }, { text: 'A, D' }, { text: 'B, C' }, { text: 'A' }],
      answer: 2,
      explanation: '<b>(A)</b> and <b>(D)</b> are <b>phenols</b> (–OH directly on the ring). <b>(B)</b> and <b>(C)</b> have –CH<sub>2</sub>OH on the ring side-chain, so they are <b>aromatic alcohols</b>!'
    },
    {
      id: 4, tag: 'NCERT Exemplar',
      question: '<b>Assertion:</b> Addition reaction of water to but-1-ene in acidic medium yields butan-1-ol.<br><b>Reason:</b> Addition of water in acidic medium proceeds through the formation of primary carbocation.',
      options: [
        { text: 'Assertion and reason both are correct and reason is correct explanation of assertion.' },
        { text: 'Assertion and reason both are wrong statements.' },
        { text: 'Assertion is correct statement, but reason is wrong statement.' },
        { text: 'Assertion is wrong statement, but reason is correct statement.' }
      ],
      answer: 1,
      explanation: 'Acid-catalyzed hydration of but-1-ene proceeds via the more stable <b>2° carbocation</b> to yield <b>butan-2-ol</b> (Markovnikov). Both statements are <b>wrong</b>!'
    },
    {
      id: 5, tag: 'Concept Check',
      question: 'Identify end products <b>A, B and C</b> of the following reactions:',
      img: 'assets/ch06/cq06_q.png',
      options: [
        { text: 'CH₃CH(OH)CH₃ in all cases' },
        { text: 'CH₃CH(OH)CH₂D, CH₃CH(OD)CH₃, CH₃CH(OD)CH₂D' },
        { text: 'CH₃CH(OD)CH₃ in all cases' },
        { text: 'CH₃CH(OD)CH₂D in all cases' }
      ],
      answer: 1,
      explanation: 'Electrophile (H<sup>+</sup>/D<sup>+</sup>) adds to terminal CH<sub>2</sub> first to form the 2° carbocation; nucleophile (H<sub>2</sub>O/D<sub>2</sub>O) then attacks C2 to place –OH/–OD &rArr; <b>(2)</b>.'
    },
    {
      id: 6, tag: 'JEE Mains 2024',
      question: 'Products <b>A</b> and <b>B</b> formed in the following set of reactions are:',
      img: 'assets/ch06/cq07_q.png',
      options: [
        { img: 'assets/ch06/cq07_1.png' },
        { img: 'assets/ch06/cq07_2.png' },
        { img: 'assets/ch06/cq07_3.png' },
        { img: 'assets/ch06/cq07_4.png' }
      ],
      answer: 3,
      explanation: 'Hydration (H<sup>+</sup>/H<sub>2</sub>O) is Markovnikov &rarr; <b>1-methylcyclohexanol</b>; HBO (B<sub>2</sub>H<sub>6</sub>, H<sub>2</sub>O<sub>2</sub>/OH<sup>&minus;</sup>) is anti-Markovnikov &rarr; <b>2-methylcyclohexanol</b>. <i>(Note: The PDF accidentally swapped the A/B labels inside option (4); both exact structures appear in (4).)</i>'
    },
    {
      id: 7, tag: 'JEE Mains 2024',
      question: 'Identify product <b>A</b> and product <b>B</b> in the following set of reactions:',
      img: 'assets/ch06/cq08_q.png',
      options: [
        { text: 'A = CH₃CH₂CH₂–OH, B = CH₃CH₂CH₂–OH' },
        { text: 'A = CH₃CH₂CH₂–OH, B = CH₃CH(OH)CH₃' },
        { text: 'A = CH₃CH(OH)CH₃, B = CH₃CH₂CH₂–OH' },
        { text: 'A = CH₃CH₂CH₃, B = CH₃CH₂CH₃' }
      ],
      answer: 2,
      explanation: 'H<sub>2</sub>O/H<sup>+</sup> = Markovnikov &rarr; <b>A = propan-2-ol</b>. HBO = anti-Markovnikov &rarr; <b>B = propan-1-ol</b>.'
    },
    {
      id: 8, tag: 'JEE Mains 2023',
      question: 'Find out the major products <b>A</b> and <b>B</b> from the following reactions:',
      img: 'assets/ch06/cq09_q.png',
      options: [
        { img: 'assets/ch06/cq09_1.png' },
        { img: 'assets/ch06/cq09_2.png' },
        { img: 'assets/ch06/cq09_3.png' },
        { img: 'assets/ch06/cq09_4.png' }
      ],
      answer: 0,
      explanation: '2-Methylbut-1-ene undergoes <b>HBO</b> (anti-Markovnikov) to give <b>A = 2-methylbutan-1-ol</b> and <b>OMDM</b> (Markovnikov) to give <b>B = 2-methylbutan-2-ol</b> &rArr; <b>(1)</b>.'
    },
    {
      id: 9, tag: 'Concept Check',
      question: 'Which of the following is used to convert <b>RCHO</b> into an alcohol?',
      options: [{ text: 'H₂ / Pd' }, { text: 'LiAlH₄' }, { text: 'NaBH₄' }, { text: 'All of these' }],
      answer: 3,
      explanation: 'Aldehydes are easily reduced to 1° alcohols (RCH<sub>2</sub>OH) by H<sub>2</sub>/Pd, LiAlH<sub>4</sub>, and NaBH<sub>4</sub> &rArr; <b>All of these</b>.'
    },
    {
      id: 10, tag: 'NEET 2021',
      question: 'What is the IUPAC name of the organic compound formed in:<br><code>Acetone &rarr; [(i) C₂H₅MgBr, dry ether; (ii) H₂O, H⁺] Product</code>',
      options: [{ text: 'Pentan-2-ol' }, { text: 'Pentan-3-ol' }, { text: '2-methyl butan-2-ol' }, { text: '2-methyl propan-2-ol' }],
      answer: 2,
      explanation: 'CH<sub>3</sub>–CO–CH<sub>3</sub> + C<sub>2</sub>H<sub>5</sub>MgBr &rarr; (CH<sub>3</sub>)<sub>2</sub>C(OH)CH<sub>2</sub>CH<sub>3</sub> = <b>2-methylbutan-2-ol</b>.'
    },
    {
      id: 11, tag: 'NEET 2021',
      question: 'The product formed in the following chemical reaction is:',
      img: 'assets/ch06/cq12_q.png',
      options: [
        { img: 'assets/ch06/cq12_1.png' },
        { img: 'assets/ch06/cq12_2.png' },
        { img: 'assets/ch06/cq12_3.png' },
        { img: 'assets/ch06/cq12_4.png' }
      ],
      answer: 2,
      explanation: '<b>NaBH<sub>4</sub></b> is a mild reducing agent: it reduces the <b>ketone</b> to a 2° alcohol while leaving the <b>ester</b> completely untouched &rArr; <b>(3)</b>.'
    },
    {
      id: 12, tag: 'Concept Check',
      question: 'Benzoic acid reacts with LiAlH<sub>4</sub> to give product <b>A</b>:',
      img: 'assets/ch06/cq13_q.png',
      options: [
        { img: 'assets/ch06/cq13_1.png' },
        { img: 'assets/ch06/cq13_2.png' },
        { img: 'assets/ch06/cq13_3.png' },
        { img: 'assets/ch06/cq13_4.png' }
      ],
      answer: 1,
      explanation: 'LiAlH<sub>4</sub> strongly reduces carboxylic acids directly to 1° alcohols: C<sub>6</sub>H<sub>5</sub>COOH &rarr; <b>C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>OH (benzyl alcohol, 2)</b>.'
    },
    {
      id: 13, tag: 'JEE Mains 2026',
      question: '<b>3,3-Dimethyl-2-butanol</b> <b>cannot</b> be prepared by:',
      img: 'assets/ch06/cq14_q.png',
      options: [{ text: 'B, C and E Only' }, { text: 'B Only' }, { text: 'B and E Only' }, { text: 'B and C Only' }],
      answer: 2,
      explanation: '<b>A</b> (pivalaldehyde + MeMgBr), <b>C</b> (reductive ozonolysis &rarr; pinacolone, then NaBH<sub>4</sub>), and <b>D</b> (pinacolone + LiAlH<sub>4</sub>) all yield 3,3-dimethyl-2-butanol. <b>B</b> has 7 carbons, and <b>E</b> (hydration of alkyne) stops at the <b>ketone</b> (pinacolone). Answer: <b>B and E Only</b>.'
    },
    {
      id: 14, tag: 'JEE Mains 2024',
      question: 'The final product <b>A</b>, formed in the following reaction sequence is:',
      img: 'assets/ch06/cq15_q.png',
      options: [
        { text: 'Ph–CH₂–CH₂–CH₃' },
        { text: 'Ph–CH(CH₃)–CH₃' },
        { text: 'Ph–CH(CH₃)–CH₂OH' },
        { text: 'Ph–CH₂–CH₂–CH₂–OH' }
      ],
      answer: 3,
      explanation: 'Styrene &rarr; (HBO) PhCH<sub>2</sub>CH<sub>2</sub>OH &rarr; (HBr) PhCH<sub>2</sub>CH<sub>2</sub>Br &rarr; (Mg/ether, then HCHO/H<sub>3</sub>O<sup>+</sup>) <b>Ph–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–OH</b> (+1 carbon, 1° alcohol).'
    },
    {
      id: 15, tag: 'Concept Check',
      question: 'Major product of the above esterification reaction is:',
      img: 'assets/ch06/cq16_q.png',
      options: [
        { img: 'assets/ch06/cq16_1.png' },
        { img: 'assets/ch06/cq16_2.png' },
        { img: 'assets/ch06/cq16_3.png' },
        { img: 'assets/ch06/cq16_4.png' }
      ],
      answer: 1,
      explanation: 'The less sterically hindered <b>1° alcohol (–CH<sub>2</sub>OH)</b> undergoes Fischer esterification faster than the 2° ring –OH &rArr; <b>(2)</b>.'
    },
    {
      id: 16, tag: 'JEE Mains 2026',
      question: 'Correct statements regarding alkyl halides (R–X) among the following are:<br><b>A.</b> Alcohol being less polar solvent than water, alc. KOH favours elimination.<br><b>B.</b> Reactivity towards S<sub>N</sub>1: C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>Cl &gt; C<sub>6</sub>H<sub>5</sub>CHClC<sub>6</sub>H<sub>5</sub>.<br><b>C.</b> Non-substituted aryl halides exhibit properties similar to alkyl halides.<br><b>D.</b> Vinyl chloride is a haloalkene and allyl chloride is a haloalkyne.<br><b>E.</b> R–Cl can be prepared from R–OH + SOCl<sub>2</sub>, but Ar–Cl cannot be prepared from Ar–OH + SOCl<sub>2</sub>.',
      options: [{ text: 'A, B and C Only' }, { text: 'B and D Only' }, { text: 'A and E Only' }, { text: 'D and E Only' }],
      answer: 2,
      explanation: '<b>A</b> is true (less polar alc. KOH favors E2). <b>B</b> is false (Ph<sub>2</sub>CH<sup>+</sup> is more stable than PhCH<sub>2</sub><sup>+</sup>). <b>C</b> is false (Ar–X resists S<sub>N</sub>). <b>D</b> is false (allyl chloride is a haloalkene). <b>E</b> is true (partial C=O bond in phenol prevents SOCl<sub>2</sub> attack). Answer: <b>A and E Only</b>.'
    },
    {
      id: 17, tag: 'Concept Check',
      question: 'When ethyl alcohol (C<sub>2</sub>H<sub>5</sub>OH) reacts with thionyl chloride in the presence of pyridine, the product obtained is:',
      options: [
        { text: 'CH₃CH₂Cl + HBr' },
        { text: 'C₂H₆ + HCl + SO₂' },
        { text: 'CH₃CH₂Cl + H₂O + SO₂' },
        { text: 'CH₃CH₂Cl + HCl + SO₂' }
      ],
      answer: 3,
      explanation: 'Darzen’s reaction: C<sub>2</sub>H<sub>5</sub>OH + SOCl<sub>2</sub> &rarr; <b>CH<sub>3</sub>CH<sub>2</sub>Cl + HCl&uarr; + SO<sub>2</sub>&uarr;</b>.'
    },
    {
      id: 18, tag: 'JEE Mains 2025',
      question: 'Match List I with List II:',
      img: 'assets/ch06/cq19_q.png',
      options: [
        { text: 'A-IV, B-III, C-I, D-II' },
        { text: 'A-III, B-I, C-IV, D-II' },
        { text: 'A-III, B-IV, C-II, D-I' },
        { text: 'A-IV, B-I, C-II, D-III' }
      ],
      answer: 2,
      explanation: '<b>A</b> = Fittig (III) · <b>B</b> = Gattermann (IV) · <b>C</b> = Finkelstein (II) · <b>D</b> = Lucas (I) &rArr; <b>A-III, B-IV, C-II, D-I</b>.'
    },
    {
      id: 19, tag: 'NEET 2022',
      question: '<b>Statement-I:</b> In Lucas test, 1°, 2°, and 3° alcohols are distinguished on the basis of reactivity with conc. HCl + anhy. ZnCl<sub>2</sub> (Lucas Reagent).<br><b>Statement-II:</b> Primary alcohols are most reactive and immediately produce turbidity at room temperature.',
      options: [
        { text: 'Statement I is incorrect, but Statement II is correct.' },
        { text: 'Both Statement I and Statement II are correct.' },
        { text: 'Both Statement I and Statement II are incorrect.' },
        { text: 'Statement I is correct, but Statement II is incorrect.' }
      ],
      answer: 3,
      explanation: '<b>3° alcohols</b> (NOT 1°) are most reactive and produce immediate turbidity via the most stable 3° carbocation.'
    },
    {
      id: 20, tag: 'JEE Mains 2026',
      question: 'The major product of which of the following reactions is <b>NOT</b> obtained by a rearrangement reaction?',
      options: [
        { img: 'assets/ch06/cq21_1.png' },
        { img: 'assets/ch06/cq21_2.png' },
        { img: 'assets/ch06/cq21_3.png' },
        { img: 'assets/ch06/cq21_4.png' }
      ],
      answer: 1,
      explanation: '<b>(1)</b> Friedel–Crafts n-propyl &rarr; isopropyl (1,2-H shift) · <b>(3)</b> alkane isomerization (AlCl<sub>3</sub>/HCl) · <b>(4)</b> neopentyl alcohol &rarr; 2-methylbut-2-ene (1,2-Me shift). In <b>(2)</b>, <i>t</i>-BuOH directly forms a 3° carbocation and eliminates H<sup>+</sup> with <b>no rearrangement</b>!'
    },
    {
      id: 21, tag: 'JEE Mains 2023',
      question: 'Find out the major product for the following dehydration reaction:',
      img: 'assets/ch06/cq22_q.png',
      options: [
        { img: 'assets/ch06/cq22_1.png' },
        { img: 'assets/ch06/cq22_2.png' },
        { img: 'assets/ch06/cq22_3.png' },
        { img: 'assets/ch06/cq22_4.png' }
      ],
      answer: 1,
      explanation: 'Loss of OH gives a 2° cation next to a 5-membered ring &rarr; <b>ring expansion to 6-membered</b> 1,2-dimethylcyclohexyl cation &rarr; loss of H<sup>+</sup> gives tetrasubstituted <b>1,2-dimethylcyclohex-1-ene (2)</b>!'
    },
    {
      id: 22, tag: 'JEE Mains 2026',
      question: 'A = CH<sub>3</sub>(CH<sub>2</sub>)<sub>4</sub>OH · B = CH<sub>2</sub>=CH–CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> · C = HO–CH<sub>2</sub>CH<sub>2</sub>CH(OH)CH<sub>3</sub>.<br>Reagent <b>D</b> to convert A &rarr; B and product <b>E</b> from C + excess D are:',
      options: [
        { text: 'D = Conc. H₂SO₄  |  E = CH₂=CH–CH(OH)CH₃' },
        { text: 'D = PCC  |  E = HO–CH₂CH₂–CH=CH₂' },
        { text: 'D = PCC  |  E = CH₂=CH–CH=CH₂' },
        { text: 'D = Conc. H₂SO₄ or H₃PO₄  |  E = CH₂=CH–CH=CH₂' }
      ],
      answer: 3,
      explanation: 'A &rarr; B is <b>dehydration</b> (requires conc. H<sub>2</sub>SO<sub>4</sub> or H<sub>3</sub>PO<sub>4</sub>). Excess dehydrating acid converts the diol C into conjugated <b>buta-1,3-diene</b>.'
    },
    {
      id: 23, tag: 'NCERT Exemplar',
      question: 'Which of the following reagents <b>cannot</b> be used to oxidize primary alcohols to <b>aldehydes</b>?',
      options: [
        { text: 'CrO₃ in anhydrous medium' },
        { text: 'KMnO₄ in acidic medium' },
        { text: 'Pyridinium chlorochromate (PCC)' },
        { text: 'Heat in the presence of Cu at 573 K' }
      ],
      answer: 1,
      explanation: '<b>Acidic KMnO<sub>4</sub></b> is a strong oxidizing agent that over-oxidizes 1° alcohols all the way to <b>carboxylic acids</b>!'
    },
    {
      id: 24, tag: 'NEET 2024',
      question: 'Identify the correct reagents that would bring about the following transformation:',
      img: 'assets/ch06/cq25_q.png',
      options: [
        { text: '(i) BH₃  (ii) H₂O₂/OH⁻  (iii) alk. KMnO₄  (iv) H₃O⁺' },
        { text: '(i) H₂O/H⁺  (ii) CrO₃' },
        { text: '(i) H₂O/H⁺  (ii) PCC' },
        { text: '(i) BH₃  (ii) H₂O₂/OH⁻  (iii) PCC' }
      ],
      answer: 3,
      explanation: 'Anti-Markovnikov hydration (<b>HBO</b>) produces the terminal 1° alcohol, and mild <b>PCC</b> stops oxidation cleanly at the <b>aldehyde</b>!'
    },
    {
      id: 25, tag: 'AIIMS 2016',
      question: 'ClCH<sub>2</sub>CH<sub>2</sub>OH is a stronger acid than CH<sub>3</sub>CH<sub>2</sub>OH because of:',
      options: [
        { text: '–I effect of Cl increases negative charge on O atom of alcohol.' },
        { text: '–I effect of Cl disperses negative charge on O atom to produce more stable cation.' },
        { text: '–I effect of Cl disperses negative charge on O atom to produce more stable anion.' },
        { text: 'None of these' }
      ],
      answer: 2,
      explanation: 'The electron-withdrawing <b>–I effect of Cl</b> disperses the negative charge on oxygen in the conjugate alkoxide <b>anion</b>, stabilizing it.'
    },
    {
      id: 26, tag: 'Concept Check',
      question: 'The product of the reaction <code>CH₃CH₂OH &rarr; (Cu, 300 °C) ?</code> is:',
      options: [{ text: 'C₂H₆' }, { text: 'CH₃COCH₃' }, { text: 'CH₃COOH' }, { text: 'CH₃CHO' }],
      answer: 3,
      explanation: 'Catalytic dehydrogenation of a 1° alcohol over Cu at 300 °C (573 K) yields the <b>aldehyde (CH<sub>3</sub>CHO)</b>.'
    },
    {
      id: 27, tag: 'NEET 2015',
      question: 'Which of the following is <b>NOT</b> the direct product of dehydration of the given alcohol?',
      img: 'assets/ch06/cq28_q.png',
      options: [
        { img: 'assets/ch06/cq28_1.png' },
        { img: 'assets/ch06/cq28_2.png' },
        { img: 'assets/ch06/cq28_3.png' },
        { img: 'assets/ch06/cq28_4.png' }
      ],
      answer: 1,
      explanation: 'Direct β-elimination from the initial 3° carbocation gives (1), (3), and (4). Structure <b>(2)</b> has the double bond inside the ring and requires a separate rearrangement/shift, so NEET 2015 accepts <b>(2)</b>.'
    },
    {
      id: 28, tag: 'JEE Mains 2021',
      question: 'The above reaction (Dow’s process) requires which of the following reaction conditions?',
      img: 'assets/ch06/cq29_q.png',
      options: [{ text: '573 K, Cu, 300 atm' }, { text: '623 K, Cu, 300 atm' }, { text: '573 K, 300 atm' }, { text: '623 K, 300 atm' }],
      answer: 3,
      explanation: 'NCERT Dow’s process conditions: <b>623 K and 300 atm</b> (no Cu catalyst).'
    },
    {
      id: 29, tag: 'Concept Check',
      question: 'When sodium benzene sulphonate is fused with solid sodium hydroxide (followed by acidification), the product formed is:',
      options: [{ text: 'Benzene' }, { text: 'Phenol' }, { text: 'Benzene triphenol' }, { text: 'None of these' }],
      answer: 1,
      explanation: 'PhSO<sub>3</sub>Na + fused NaOH &rarr; PhONa &rarr; (H<sup>+</sup>) <b>Phenol</b>.'
    },
    {
      id: 30, tag: 'NEET 2025',
      question: 'Which one of the following reactions does <b>NOT</b> give benzene as the product?',
      options: [
        { img: 'assets/ch06/cq31_1.png' },
        { img: 'assets/ch06/cq31_2.png' },
        { img: 'assets/ch06/cq31_3.png' },
        { img: 'assets/ch06/cq31_4.png' }
      ],
      answer: 3,
      explanation: '(1) Soda-lime decarboxylation &rarr; benzene. (2) Aromatization of n-hexane &rarr; benzene. (3) Cyclic trimerization of ethyne &rarr; benzene. <b>(4) Warm aqueous BDC &rarr; phenol!</b>'
    },
    {
      id: 31, tag: 'NCERT Exemplar',
      question: 'Which of the following reactions will <b>NOT</b> yield phenol?',
      options: [
        { img: 'assets/ch06/cq32_1.png' },
        { img: 'assets/ch06/cq32_2.png' },
        { img: 'assets/ch06/cq32_3.png' },
        { img: 'assets/ch06/cq32_4.png' }
      ],
      answer: 3,
      explanation: 'Chlorobenzene is completely unreactive towards aq. NaOH at mild conditions (<b>298 K, 1 atm</b>) because of partial C=Cl double bond character!'
    },
    {
      id: 32, tag: 'JEE Mains 2023',
      question: 'In the cumene to phenol preparation in the presence of air, the intermediate is:',
      options: [
        { img: 'assets/ch06/cq33_1.png' },
        { img: 'assets/ch06/cq33_2.png' },
        { img: 'assets/ch06/cq33_3.png' },
        { img: 'assets/ch06/cq33_4.png' }
      ],
      answer: 3,
      explanation: 'Cumene (isopropylbenzene) undergoes autoxidation with O<sub>2</sub> to give <b>cumene hydroperoxide (4)</b>, which acid-cleaves into phenol + acetone.'
    },
    {
      id: 33, tag: 'NEET 2018',
      question: 'Identify the major products <b>P, Q and R</b> in the following sequence of reactions:',
      img: 'assets/ch06/cq34_q.png',
      options: [
        { img: 'assets/ch06/cq34_1.png' },
        { img: 'assets/ch06/cq34_2.png' },
        { img: 'assets/ch06/cq34_3.png' },
        { img: 'assets/ch06/cq34_4.png' }
      ],
      answer: 2,
      explanation: 'Friedel–Crafts alkylation with n-propyl chloride rearranges to <b>P = cumene</b>; O<sub>2</sub> followed by H<sub>3</sub>O<sup>+</sup>/&Delta; gives <b>Q = phenol</b> and <b>R = acetone (3)</b>.'
    },
    {
      id: 34, tag: 'NCERT Exemplar',
      question: 'Phenol is <b>less acidic</b> than ________.',
      options: [{ text: 'ethanol' }, { text: 'o-nitrophenol' }, { text: 'o-methylphenol' }, { text: 'o-methoxyphenol' }],
      answer: 1,
      explanation: 'The strongly electron-withdrawing –NO<sub>2</sub> group (–M, –I) stabilizes <i>o</i>-nitrophenoxide, making <b><i>o</i>-nitrophenol</b> far more acidic than phenol.'
    },
    {
      id: 35, tag: 'NCERT Exemplar',
      question: 'Mark the correct order of decreasing acidic strength of the following compounds:',
      img: 'assets/ch06/cq36_q.png',
      options: [
        { text: 'e > d > b > a > c' },
        { text: 'b > d > a > c > e' },
        { text: 'd > e > c > b > a' },
        { text: 'e > d > c > b > a' }
      ],
      answer: 1,
      explanation: 'Electron-withdrawing –NO<sub>2</sub> strongly boosts acidity (<i>p</i> &gt; <i>m</i>), while electron-donating <i>p</i>-OCH<sub>3</sub> lowers acidity: <b>b &gt; d &gt; a &gt; c &gt; e</b> (standard NCERT Exemplar key).'
    },
    {
      id: 36, tag: 'JEE Mains 2026',
      question: 'One mole of phenol is treated with dilute HNO<sub>3</sub> at 298 K and separated by steam distillation. The steam-volatile compound (X) is isolated. What is the increase in <b>% oxygen in (X)</b> relative to phenol (in &times;10<sup>&minus;1</sup> %)?',
      options: [{ text: '150' }, { text: '175' }, { text: '192' }, { text: '210' }],
      answer: 1,
      explanation: 'X = <i>o</i>-nitrophenol (C<sub>6</sub>H<sub>5</sub>NO<sub>3</sub>, MW = 139). %O in phenol = 16/94 = <b>17.02%</b>; %O in <i>o</i>-NP = 48/139 = <b>34.53%</b>. Increase = 17.51% = <b>175 &times; 10<sup>&minus;1</sup> %</b>.'
    },
    {
      id: 37, tag: 'JEE Advanced 2022',
      question: 'The weight percentage of <b>hydrogen</b> in <b>Q</b> formed in the reaction sequence below is:',
      img: 'assets/ch06/cq38_q.png',
      options: [{ text: '1.31%' }, { text: '2.18%' }, { text: '3.05%' }, { text: '0.88%' }],
      answer: 0,
      explanation: 'Q = <b>picric acid (C<sub>6</sub>H<sub>3</sub>N<sub>3</sub>O<sub>7</sub>)</b>, MW = 72 + 3 + 42 + 112 = <b>229 g/mol</b>. %H = (3 / 229) &times; 100 = <b>1.31%</b>!'
    },
    {
      id: 38, tag: 'JEE Mains 2024',
      question: 'Identify compound <b>(Z)</b> in the following reaction sequence:',
      img: 'assets/ch06/cq39_q.png',
      options: [
        { img: 'assets/ch06/cq39_1.png' },
        { img: 'assets/ch06/cq39_2.png' },
        { img: 'assets/ch06/cq39_3.png' },
        { img: 'assets/ch06/cq39_4.png' }
      ],
      answer: 2,
      explanation: 'Dow’s process yields phenol (Y); treatment with <b>conc. HNO<sub>3</sub></b> produces <b>2,4,6-trinitrophenol (picric acid, 3)</b>.'
    },
    {
      id: 39, tag: 'NCERT Exemplar',
      question: '<b>Assertion:</b> Phenols give <i>o</i>- and <i>p</i>-nitrophenol on nitration with conc. HNO<sub>3</sub> and H<sub>2</sub>SO<sub>4</sub> mixture.<br><b>Reason:</b> –OH group in phenol is <i>o</i>-, <i>p</i>-directing.',
      options: [
        { text: 'Assertion and reason both are correct and reason is correct explanation of assertion.' },
        { text: 'Assertion and reason both are wrong statements.' },
        { text: 'Assertion is correct statement, but reason is wrong statement.' },
        { text: 'Assertion is wrong statement, but reason is correct statement.' }
      ],
      answer: 3,
      explanation: 'Conc. HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> gives <b>picric acid (2,4,6-trinitrophenol)</b>, NOT <i>o/p</i>-nitrophenol! So Assertion is wrong, Reason is right.'
    },
    {
      id: 40, tag: 'JEE Advanced 2013',
      question: 'The major product of the following reaction (<i>ipso</i> desulfonation with aq. Br<sub>2</sub>) is:',
      img: 'assets/ch06/cq41_q.png',
      options: [{ text: 'P' }, { text: 'Q' }, { text: 'R' }, { text: 'S' }],
      answer: 1,
      explanation: 'Aqueous Br<sub>2</sub> (3 eq) displaces the <i>para</i> –SO<sub>3</sub>H group (<i>ipso</i> substitution) and brominates both <i>ortho</i> positions &rarr; <b>2,4,6-tribromophenol (Q)</b>!'
    },
    {
      id: 41, tag: 'JEE Mains 2025',
      question: 'What amount of bromine will be required to convert <b>2 g of phenol</b> into <b>2,4,6-tribromophenol</b>? (C=12, H=1, O=16, Br=80)',
      options: [{ text: '4.0 g' }, { text: '10.22 g' }, { text: '6.0 g' }, { text: '20.44 g' }],
      answer: 1,
      explanation: '1 mol phenol (94 g) needs 3 mol Br<sub>2</sub> (3 &times; 160 = 480 g). Mass Br<sub>2</sub> = (2/94) &times; 480 = <b>10.21 g &approx; 10.22 g</b>.'
    },
    {
      id: 42, tag: 'JEE Mains 2024',
      question: '<b>Statement-I:</b> Bromination of phenol in low-polarity solvent such as CHCl<sub>3</sub> or CS<sub>2</sub> requires a Lewis acid catalyst.<br><b>Statement-II:</b> The Lewis acid catalyst polarises bromine to generate Br<sup>+</sup>.',
      options: [
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is false, but Statement II is true.' }
      ],
      answer: 3,
      explanation: 'Phenol’s strongly activating –OH group polarizes Br<sub>2</sub> directly <b>without any Lewis acid catalyst</b> (Statement I is false; Statement II is a true general statement).'
    },
    {
      id: 43, tag: 'AIIMS 2017',
      question: 'In the reaction <code>Phenol &rarr; [NaOH] (A) &rarr; [CO₂+HCl, 140 °C] (B)</code>, here <b>B</b> is:',
      options: [{ text: 'benzaldehyde' }, { text: 'chlorobenzene' }, { text: 'benzoic acid' }, { text: 'salicylic acid' }],
      answer: 3,
      explanation: 'Kolbe’s reaction yields <b>salicylic acid</b> (2-hydroxybenzoic acid).'
    },
    {
      id: 44, tag: 'AIIMS 2015',
      question: '<b>Assertion:</b> Phenol undergoes Kolbe reaction, ethanol does not.<br><b>Reason:</b> Phenoxide ion is more basic than ethoxide ion.',
      options: [
        { text: 'Both A and R are correct and R explains A.' },
        { text: 'Both A and R are correct but R does NOT explain A.' },
        { text: 'A is correct but R is incorrect.' },
        { text: 'Both A and R are incorrect.' }
      ],
      answer: 2,
      explanation: 'Phenoxide is stabilized by resonance, making it <b>LESS basic</b> than ethoxide (R is false) — and it reacts via EAS with CO<sub>2</sub>.'
    },
    {
      id: 45, tag: 'JEE Mains 2026',
      question: '<b>Statement I:</b> Phenol with CHCl<sub>3</sub>/aq. KOH under reflux followed by acidification gives <i>p</i>-hydroxybenzaldehyde as major product and <i>o</i>-isomer as minor.<br><b>Statement II:</b> The mixture of <i>o</i>- and <i>p</i>-hydroxybenzaldehyde can be easily separated by steam distillation.',
      options: [
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Statement I is false, but Statement II is true.' },
        { text: 'Both Statement I and Statement II are false.' }
      ],
      answer: 2,
      explanation: 'Reimer–Tiemann produces <b><i>o</i>-hydroxybenzaldehyde (salicylaldehyde) as the major product</b>! Statement I is false, Statement II is true.'
    },
    {
      id: 46, tag: 'JEE Mains 2024',
      question: 'In Reimer–Tiemann reaction, phenol is converted into salicylaldehyde through an intermediate. The structure of this intermediate is:',
      options: [
        { img: 'assets/ch06/cq47_1.png' },
        { img: 'assets/ch06/cq47_2.png' },
        { img: 'assets/ch06/cq47_3.png' },
        { img: 'assets/ch06/cq47_4.png' }
      ],
      answer: 3,
      explanation: 'Attack of dichlorocarbene (:CCl<sub>2</sub>) on phenoxide forms the substituted benzal chloride phenoxide intermediate <b>(4)</b> (–O<sup>&minus;</sup>Na<sup>+</sup> with <i>o</i>-CHCl<sub>2</sub>).'
    },
    {
      id: 47, tag: 'JEE Mains 2024',
      question: 'Phenol treated with chloroform in presence of sodium hydroxide, further hydrolyzed in presence of acid results in:',
      options: [
        { text: 'Salicylic acid' },
        { text: 'Benzene-1,2-diol' },
        { text: 'Benzene-1,3-diol' },
        { text: '2-Hydroxybenzaldehyde' }
      ],
      answer: 3,
      explanation: 'Reimer–Tiemann reaction yields <b>2-hydroxybenzaldehyde (salicylaldehyde)</b>.'
    },
    {
      id: 48, tag: 'JEE Mains 2026',
      question: '<b>4.7 g of phenol</b> is heated with Zn dust to give product X. If the reaction goes to <b>60% completion</b>, how many moles of X are formed (in &times;10<sup>&minus;2</sup> mol)?',
      options: [{ text: '2' }, { text: '3' }, { text: '5' }, { text: '6' }],
      answer: 1,
      explanation: 'Moles of phenol = 4.7 / 94 = 0.05 mol. At 60% yield: 0.05 &times; 0.60 = 0.03 mol = <b>3 &times; 10<sup>&minus;2</sup> mol</b>.'
    },
    {
      id: 49, tag: 'JEE Mains 2024',
      question: 'Match List-I (Reactants) with List-II (Products):<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>(A) Phenol, Zn/&Delta;</td><td>(I) Salicylaldehyde</td></tr><tr><td>(B) Phenol, CHCl<sub>3</sub>, NaOH, HCl</td><td>(II) Salicylic acid</td></tr><tr><td>(C) Phenol, CO<sub>2</sub>, NaOH, HCl</td><td>(III) Benzene</td></tr><tr><td>(D) Phenol, Conc. HNO<sub>3</sub></td><td>(IV) Picric acid</td></tr></table>',
      options: [
        { text: '(A)-(IV), (B)-(II), (C)-(I), (D)-(III)' },
        { text: '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)' },
        { text: '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)' },
        { text: '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)' }
      ],
      answer: 2,
      explanation: 'Zn/&Delta; &rarr; Benzene (III) · RT &rarr; Salicylaldehyde (I) · Kolbe &rarr; Salicylic acid (II) · conc. HNO<sub>3</sub> &rarr; Picric acid (IV).'
    },
    {
      id: 50, tag: 'JEE Mains 2025',
      question: 'Identify products <b>[A]</b> and <b>[B]</b> respectively in the following reaction:',
      img: 'assets/ch06/cq51_q.png',
      options: [
        { img: 'assets/ch06/cq51_1.png' },
        { img: 'assets/ch06/cq51_2.png' },
        { img: 'assets/ch06/cq51_3.png' },
        { img: 'assets/ch06/cq51_4.png' }
      ],
      answer: 3,
      explanation: 'Dow’s process yields <b>[A] = phenol</b>; oxidation with Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>/H<sub>2</sub>SO<sub>4</sub> yields <b>[B] = <i>p</i>-benzoquinone (4)</b>.'
    },
    {
      id: 51, tag: 'JEE Mains 2021',
      question: 'The given conversion (phenol &rarr; <i>p</i>-bromophenol major) can occur in the presence of:<br>(A) Bromine water &nbsp;&middot;&nbsp; (B) Br<sub>2</sub> in CS<sub>2</sub>, 273 K &nbsp;&middot;&nbsp; (C) Br<sub>2</sub>/FeBr<sub>3</sub> &nbsp;&middot;&nbsp; (D) Br<sub>2</sub> in CHCl<sub>3</sub>, 273 K',
      img: 'assets/ch06/cq52_q.png',
      options: [
        { text: '(A) and (C) only' },
        { text: '(B), (C) and (D) only' },
        { text: '(B) and (D) only' },
        { text: '(A), (B) and (D) only' }
      ],
      answer: 2,
      explanation: 'Monobromination at <i>para</i> position occurs cleanly in non-polar solvents: <b>Br<sub>2</sub>/CS<sub>2</sub> (B)</b> and <b>Br<sub>2</sub>/CHCl<sub>3</sub> (D)</b> at 273 K.'
    },
    {
      id: 52, tag: 'NCERT Exemplar',
      question: 'Phenol can be distinguished from ethanol by reaction with ________.',
      options: [{ text: 'Br₂ / water' }, { text: 'Na' }, { text: 'Neutral FeCl₃' }, { text: 'Both (1) & (3)' }],
      answer: 3,
      explanation: 'Both phenol and ethanol react with Na. Only <b>phenol</b> gives white ppt with <b>Br<sub>2</sub>/water</b> and violet color with <b>neutral FeCl<sub>3</sub></b> &rArr; <b>Both (1) &amp; (3)</b>.'
    },
    {
      id: 53, tag: 'Concept Check',
      question: 'When excess ethanol is heated with conc. H<sub>2</sub>SO<sub>4</sub> at <b>140 °C (413 K)</b>, the compound obtained is:',
      options: [{ text: 'ethene' }, { text: 'diethyl sulphate' }, { text: 'ethoxy ethane' }, { text: 'ethyl hydrogen sulphate' }],
      answer: 2,
      explanation: 'At 413 K (140 °C) intermolecular dehydration dominates &rarr; <b>ethoxyethane (C<sub>2</sub>H<sub>5</sub>OC<sub>2</sub>H<sub>5</sub>)</b>.'
    },
    {
      id: 54, tag: 'Concept Check',
      question: 'What reagent and condition are required for <code>CH₃CH₂OH + ? &rarr; C₂H₅OC₂H₅</code>?',
      options: [{ text: 'H₂SO₄, 413 K' }, { text: 'H₂SO₄, 443 K' }, { text: 'HNO₃, 413 K' }, { text: 'HNO₃, 443 K' }],
      answer: 0,
      explanation: '<b>Conc. H<sub>2</sub>SO<sub>4</sub> at 413 K</b> gives diethyl ether (at 443 K it gives ethene).'
    },
    {
      id: 55, tag: 'JEE Mains 2026',
      question: 'Match List-I (Reaction) with List-II (Mechanism):<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. Williamson Synthesis</td><td>I. Electrophilic addition</td></tr><tr><td>B. Friedel–Crafts Reaction</td><td>II. Free radical substitution</td></tr><tr><td>C. Bromination of vinyl benzene</td><td>III. Nucleophilic substitution</td></tr><tr><td>D. Chlorination of toluene in light</td><td>IV. Electrophilic substitution</td></tr></table>',
      options: [
        { text: 'A-III, B-I, C-II, D-IV' },
        { text: 'A-III, B-IV, C-II, D-I' },
        { text: 'A-III, B-IV, C-I, D-II' },
        { text: 'A-I, B-III, C-IV, D-II' }
      ],
      answer: 2,
      explanation: 'Williamson = S<sub>N</sub>2 (III) · Friedel–Crafts = EAS (IV) · Br<sub>2</sub> + alkene = EA (I) · Toluene + Cl<sub>2</sub>/h&nu; = FRS (II).'
    },
    {
      id: 56, tag: 'JEE Mains 2021',
      question: '<b>Assertion (A):</b> Synthesis of ethyl phenyl ether may be achieved by Williamson synthesis.<br><b>Reason (R):</b> Reaction of bromobenzene with sodium ethoxide yields ethyl phenyl ether.',
      options: [
        { text: 'Both (A) and (R) are correct and (R) explains (A).' },
        { text: '(A) is correct but (R) is not correct.' },
        { text: 'Both (A) and (R) are correct but (R) does NOT explain (A).' },
        { text: '(A) is not correct but (R) is correct.' }
      ],
      answer: 1,
      explanation: 'Ethyl phenyl ether IS made by Williamson synthesis — using <b>sodium phenoxide + ethyl bromide</b>! Bromobenzene does NOT undergo S<sub>N</sub>2.'
    },
    {
      id: 57, tag: 'NEET 2016',
      question: 'The reaction shown below can be classified as:',
      img: 'assets/ch06/cq58_q.png',
      options: [
        { text: 'Williamson alcohol synthesis reaction' },
        { text: 'Williamson ether synthesis reaction' },
        { text: 'Alcohol formation reaction' },
        { text: 'Dehydration reaction' }
      ],
      answer: 1,
      explanation: 'Alkoxide ion (generated via NaH) displaces I<sup>&minus;</sup> from MeI via S<sub>N</sub>2 &rarr; <b>Williamson ether synthesis</b>.'
    },
    {
      id: 58, tag: 'NEET 2014',
      question: 'Identify <b>Z</b> in the sequence: <code>CH₃CH₂CH=CH₂ &rarr; [HBr/H₂O₂] Y &rarr; [C₂H₅ONa] Z</code>',
      options: [
        { text: '(CH₃)₂CH–O–CH₂CH₃' },
        { text: 'CH₃(CH₂)₄–O–CH₃' },
        { text: 'CH₃CH₂–CH(CH₃)–O–CH₂CH₃' },
        { text: 'CH₃–(CH₂)₃–O–CH₂CH₃' }
      ],
      answer: 3,
      explanation: 'Anti-Markovnikov addition gives Y = 1-bromobutane. Williamson synthesis with EtONa yields <b>Z = 1-ethoxybutane (4)</b>.'
    },
    {
      id: 59, tag: 'JEE Mains 2026',
      question: '<b>Statement I:</b> In the reaction below, products formed are benzyl alcohol and iodobenzene.<br><b>Statement II:</b> In the above reaction, the O–CH<sub>2</sub>– bond is cleaved.',
      img: 'assets/ch06/cq60_q.png',
      options: [
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Statement I is false, but Statement II is true.' }
      ],
      answer: 3,
      explanation: 'The aryl C(<i>sp</i><sup>2</sup>)–O bond stays intact; the <b>O–CH<sub>2</sub>– (benzylic) bond cleaves</b> to yield <b>phenol + benzyl iodide</b>! Statement I is false, Statement II is true.'
    },
    {
      id: 60, tag: 'JEE Mains 2025',
      question: 'Which one of the following, on reaction with <b>HBr</b>, will give a <b>phenol</b>?',
      options: [
        { img: 'assets/ch06/cq61_1.png' },
        { img: 'assets/ch06/cq61_2.png' },
        { img: 'assets/ch06/cq61_3.png' },
        { img: 'assets/ch06/cq61_4.png' }
      ],
      answer: 0,
      explanation: 'Only <b>anisole (Ph–O–CH<sub>3</sub>, 1)</b> has the oxygen attached directly to the benzene ring, so cleavage gives <b>phenol + CH<sub>3</sub>Br</b>!'
    },
    {
      id: 61, tag: 'JEE Mains 2024',
      question: 'Major product formed in the following reaction is a mixture of:',
      img: 'assets/ch06/cq62_q.png',
      options: [
        { img: 'assets/ch06/cq62_1.png' },
        { img: 'assets/ch06/cq62_2.png' },
        { img: 'assets/ch06/cq62_3.png' },
        { img: 'assets/ch06/cq62_4.png' }
      ],
      answer: 3,
      explanation: 'Because one group is <b>3° (<i>tert</i>-butyl)</b>, cleavage follows S<sub>N</sub>1 via the stable <i>t</i>-Bu<sup>+</sup> cation &rarr; <b>cyclohexanol + <i>t</i>-butyl iodide (4)</b>!'
    },
    {
      id: 62, tag: 'NEET 2019',
      question: 'The major products C and D in <code>H₃C–CH₂–CH₂–O–C(CH₃)₃ &rarr; [excess HI, &Delta;] C + D</code> are:',
      options: [
        { text: 'CH₃CH₂CH₂OH and HO–C(CH₃)₃' },
        { text: 'CH₃CH₂CH₂–I and I–C(CH₃)₃' },
        { text: 'CH₃CH₂CH₂OH and I–C(CH₃)₃' },
        { text: 'CH₃CH₂CH₂–I and HO–C(CH₃)₃' }
      ],
      answer: 1,
      explanation: 'With <b>excess HI and heat</b>, BOTH alkyl groups convert completely to iodides: <b>1-iodopropane + <i>t</i>-butyl iodide</b>!'
    },
    {
      id: 63, tag: 'JEE Mains 2024',
      question: 'Which one of the following reactions is <b>NOT</b> possible?',
      options: [
        { img: 'assets/ch06/cq64_1.png' },
        { img: 'assets/ch06/cq64_2.png' },
        { img: 'assets/ch06/cq64_3.png' },
        { img: 'assets/ch06/cq64_4.png' }
      ],
      answer: 1,
      explanation: '<b>Phenol + HCl &rarr; chlorobenzene (2)</b> does NOT occur because the C–OH bond in phenol has partial double-bond character from resonance.'
    },
    {
      id: 64, tag: 'JEE Mains 2024',
      question: 'The major products <b>A</b> and <b>B</b> formed in the reaction sequence below are:',
      img: 'assets/ch06/cq65_q.png',
      options: [
        { img: 'assets/ch06/cq65_1.png' },
        { img: 'assets/ch06/cq65_2.png' },
        { img: 'assets/ch06/cq65_3.png' },
        { img: 'assets/ch06/cq65_4.png' }
      ],
      answer: 3,
      explanation: 'Nitration gives <b>A = <i>p</i>-nitroanisole</b> (major). Subsequent bromination goes <i>ortho</i> to –OCH<sub>3</sub> (strong +M) and <i>meta</i> to –NO<sub>2</sub> &rarr; <b>2-bromo-4-nitroanisole (4)</b>.'
    },
    {
      id: 65, tag: 'Concept Check',
      question: 'Find the reagent in the following Friedel–Crafts reaction of anisole:',
      img: 'assets/ch06/cq66_q.png',
      options: [
        { text: 'CH₃Cl / anhydrous AlCl₃' },
        { text: 'CH₃Cl / moist AlCl₃' },
        { text: 'CH₃Cl / Δ' },
        { text: 'All of these' }
      ],
      answer: 0,
      explanation: 'Friedel–Crafts alkylation requires <b>CH<sub>3</sub>Cl / anhydrous AlCl<sub>3</sub></b> (moisture destroys AlCl<sub>3</sub>).'
    },
    {
      id: 66, tag: 'JEE Mains 2025',
      question: '<b>Statement-(I):</b> Boiling points of alcohols and phenols increase with increase in number of C-atoms.<br><b>Statement-(II):</b> Boiling points of alcohols and phenols are higher than ethers and haloalkanes.',
      options: [
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Both Statement I and Statement II are false.' },
        { text: 'Statement I is false, but Statement II is true.' }
      ],
      answer: 1,
      explanation: 'Both statements are exact NCERT facts (van der Waals rises with C-atoms; intermolecular H-bonding raises BP above ethers/haloalkanes).'
    },
    {
      id: 67, tag: 'JEE Mains 2025',
      question: 'The <b>steam volatile</b> compounds among the following are:',
      img: 'assets/ch06/cq68_q.png',
      options: [{ text: '(A), (B) and (C) Only' }, { text: '(B) and (D) Only' }, { text: '(A) and (B) Only' }, { text: '(A) and (C) Only' }],
      answer: 2,
      explanation: '<b>(A) <i>o</i>-nitrophenol</b> and <b>(B) <i>o</i>-nitroaniline</b> form <b>intramolecular H-bonds</b> (chelation), making them steam volatile!'
    },
    {
      id: 68, tag: 'NCERT Exemplar',
      question: 'Arrange the following compounds in <b>increasing order of boiling point</b>:<br><code>propan-1-ol, butan-1-ol, butan-2-ol, pentan-1-ol</code>',
      options: [
        { text: 'Propan-1-ol, butan-2-ol, butan-1-ol, pentan-1-ol' },
        { text: 'Propan-1-ol, butan-1-ol, butan-2-ol, pentan-1-ol' },
        { text: 'Pentan-1-ol, butan-2-ol, butan-1-ol, propan-1-ol' },
        { text: 'Pentan-1-ol, butan-1-ol, butan-2-ol, propan-1-ol' }
      ],
      answer: 0,
      explanation: 'BP increases with molar mass (C3 &lt; C4 &lt; C5), and among C4 isomers branching lowers BP (butan-2-ol &lt; butan-1-ol).'
    },
    {
      id: 69, tag: 'NCERT Exemplar',
      question: '<b>Assertion:</b> Boiling points of alcohols and ethers are high.<br><b>Reason:</b> They can form intermolecular hydrogen-bonding.',
      options: [
        { text: 'Both A and R are correct and R explains A.' },
        { text: 'Both A and R are correct but R does NOT explain A.' },
        { text: 'Both A and R are wrong statements.' },
        { text: 'A is wrong but R is correct.' }
      ],
      answer: 2,
      explanation: '<b>Ethers do NOT form intermolecular H-bonds</b> with each other and have low boiling points! Both A and R are wrong.'
    },
    {
      id: 70, tag: 'AIIMS 2019',
      question: 'Identify the major nitration product of 3-chloroanisole:',
      img: 'assets/ch06/cq71_q.png',
      options: [
        { img: 'assets/ch06/cq71_1.png' },
        { img: 'assets/ch06/cq71_2.png' },
        { img: 'assets/ch06/cq71_3.png' },
        { img: 'assets/ch06/cq71_4.png' }
      ],
      answer: 0,
      explanation: 'Both –OCH<sub>3</sub> and –Cl are <i>o/p</i>-directing and reinforce position 4 (<i>para</i> to –OCH<sub>3</sub>, least hindered) &rArr; <b>(1)</b>.'
    },
    {
      id: 71, tag: 'AIIMS 2006',
      question: 'The major product obtained on monobromination (Br<sub>2</sub>/FeBr<sub>3</sub>) of compound A is:',
      img: 'assets/ch06/cq72_q.png',
      options: [
        { img: 'assets/ch06/cq72_1.png' },
        { img: 'assets/ch06/cq72_2.png' },
        { img: 'assets/ch06/cq72_3.png' },
        { img: 'assets/ch06/cq72_4.png' }
      ],
      answer: 1,
      explanation: 'Both –OCH<sub>3</sub> and –CH<sub>3</sub> direct strongly to position 4 (<i>para</i> to –OCH<sub>3</sub>, avoiding steric crowding between –OCH<sub>3</sub> and –CH<sub>3</sub>) &rArr; <b>4-bromo-3-methylanisole (2)</b>.'
    }
  ],
  selfAssessment: [
    { id: 1, qImg: 'assets/ch06/sa_q01.png', aImg: 'assets/ch06/sa_a01.png', aText: 'R–CH(OH)–CH<sub>3</sub>', note: 'Acid-catalyzed hydration follows Markovnikov’s rule.' },
    { id: 2, qImg: 'assets/ch06/sa_q02.png', aText: 'R–CH<sub>2</sub>–CH<sub>2</sub>OH', note: 'Hydroboration–oxidation (HBO): anti-Markovnikov, syn addition.' },
    { id: 3, qImg: 'assets/ch06/sa_q03.png', aImg: 'assets/ch06/sa_a03.png', aText: '3-Methylbutan-2-ol', note: 'OMDM: Markovnikov addition with NO rearrangement!' },
    { id: 4, qImg: 'assets/ch06/sa_q04.png', aText: 'RCH<sub>2</sub>OH', note: 'Catalytic hydrogenation reduces aldehydes to 1° alcohols.' },
    { id: 5, qImg: 'assets/ch06/sa_q05.png', aText: 'RCH<sub>2</sub>OH', note: 'NaBH<sub>4</sub> reduces acid chlorides to 1° alcohols.' },
    { id: 6, qImg: 'assets/ch06/sa_q06.png', aText: 'RCOOH (or RCOOR′ / RCOCl)', note: 'LiAlH<sub>4</sub> reduces carboxylic acids cleanly to 1° alcohols.' },
    { id: 7, qImg: 'assets/ch06/sa_q07.png', aImg: 'assets/ch06/sa_a07.png', aText: 'R–CH(OH)–R′', note: 'Grignard reagent + aldehyde (then H<sub>3</sub>O<sup>+</sup>) &rarr; 2° alcohol.' },
    { id: 8, qImg: 'assets/ch06/sa_q08.png', aText: 'R–CO–R (Ketone)', note: 'Ketone + R′MgX (then H<sub>3</sub>O<sup>+</sup>) &rarr; 3° alcohol.' },
    { id: 9, qImg: 'assets/ch06/sa_q09.png', aText: 'NaOH, 623 K / 300 atm (then HCl)', note: 'Dow’s process converting chlorobenzene into phenol.' },
    { id: 10, qImg: 'assets/ch06/sa_q10.png', aImg: 'assets/ch06/sa_a10.png', aText: 'Phenol (C<sub>6</sub>H<sub>5</sub>OH)', note: 'Sulphonation with oleum followed by fused NaOH &amp; acidification.' },
    { id: 11, qImg: 'assets/ch06/sa_q11.png', aText: 'NaNO<sub>2</sub>/HCl (0–5 °C), then warm H<sub>2</sub>O', note: 'Diazotization of aniline followed by hydrolysis to phenol.' },
    { id: 12, qImg: 'assets/ch06/sa_q12.png', aImg: 'assets/ch06/sa_a12.png', aText: 'Cumene (Isopropylbenzene)', note: 'Cumene process gives phenol + acetone.' },
    { id: 13, qImg: 'assets/ch06/sa_q13.png', aText: 'R–O–Na (+ ½ H<sub>2</sub>&uarr;)', note: 'Active metal reacts with acidic O–H proton.' },
    { id: 14, qImg: 'assets/ch06/sa_q14.png', aImg: 'assets/ch06/sa_a14.png', aText: 'Sodium phenoxide (PhONa)', note: 'Phenol is acidic enough to dissolve in aq. NaOH.' },
    { id: 15, qImg: 'assets/ch06/sa_q15.png', aText: 'RONa', note: 'Strong bases NaNH<sub>2</sub> / NaH deprotonate alcohols completely.' },
    { id: 16, qImg: 'assets/ch06/sa_q16.png', aText: 'CH<sub>3</sub>COOCH<sub>3</sub> + H<sub>2</sub>O<sup>18</sup>', note: 'Isotopic labelling proves –OH leaves from the carboxylic acid!' },
    { id: 17, qImg: 'assets/ch06/sa_q17.png', aImg: 'assets/ch06/sa_a17.png', aText: 'Aspirin (Acetylsalicylic acid)', note: 'Acetylation of salicylic acid with acetic anhydride (+ CH<sub>3</sub>COOH).' },
    { id: 18, qImg: 'assets/ch06/sa_q18.png', aText: 'R–X (+ H<sub>2</sub>O)', note: 'Nucleophilic substitution of –OH by halide.' },
    { id: 19, qImg: 'assets/ch06/sa_q19.png', aImg: 'assets/ch06/sa_a19.png', aText: 'Chlorocyclohexane', note: 'PCl<sub>5</sub> replaces –OH with –Cl (+ POCl<sub>3</sub> + HCl).' },
    { id: 20, qImg: 'assets/ch06/sa_q20.png', aImg: 'assets/ch06/sa_a20.png', aText: 'Chlorocyclohexane (or Bromocyclohexane)', note: 'E2 dehydrohalogenation with alc. KOH yields cyclohexene.' },
    { id: 21, qImg: 'assets/ch06/sa_q21.png', aText: 'CH<sub>2</sub>=CH<sub>2</sub> (Ethene)', note: 'Dehydration at 443 K (170 °C) yields alkene (413 K gives ether!).' },
    { id: 22, qImg: 'assets/ch06/sa_q22.png', aImg: 'assets/ch06/sa_a22.png', aText: 'R–C(=CH<sub>2</sub>)–R', note: 'Dehydration of 3° alcohol with H<sub>3</sub>PO<sub>4</sub> at 358 K (PDF key).' },
    { id: 23, qImg: 'assets/ch06/sa_q23.png', aImg: 'assets/ch06/sa_a23.png', aText: '3-Bromocyclohex-1-ene', note: 'NBS selectively brominates the allylic C–H position.' },
    { id: 24, qImg: 'assets/ch06/sa_q24.png', aImg: 'assets/ch06/sa_a24.png', aText: 'R–CO–R′ (Ketone)', note: 'CrO<sub>3</sub> oxidizes 2° alcohols to ketones.' },
    { id: 25, qImg: 'assets/ch06/sa_q25.png', aImg: 'assets/ch06/sa_a25.png', aText: '2-Methylpropene (Isobutene)', note: '3° alcohols have no α-H so Cu/573 K causes dehydration!' },
    { id: 26, qImg: 'assets/ch06/sa_q26.png', aText: 'CH<sub>3</sub>COOPh + CH<sub>3</sub>COOH', note: 'Acetylation of phenol with acetic anhydride.' },
    { id: 27, qImg: 'assets/ch06/sa_q27.png', aImg: 'assets/ch06/sa_a27.png', aText: '<i>o</i>-Nitrophenol (+ <i>p</i>-nitrophenol)', note: 'Dil. HNO<sub>3</sub> gives a mixture of <i>o</i>- and <i>p</i>-nitrophenol.' },
    { id: 28, qImg: 'assets/ch06/sa_q28.png', aImg: 'assets/ch06/sa_a28.png', aText: '2,4,6-Trinitrophenol (Picric acid)', note: 'Conc. HNO<sub>3</sub> trisubstitutes phenol at both <i>o</i> and <i>p</i> sites.' },
    { id: 29, qImg: 'assets/ch06/sa_q29.png', aText: 'Br<sub>2</sub> + CS<sub>2</sub> (273 K)', note: 'Low-polarity solvent gives monobromination (<i>p</i>-major).' },
    { id: 30, qImg: 'assets/ch06/sa_q30.png', aText: 'Br<sub>2</sub> + H<sub>2</sub>O (excess)', note: 'Aqueous bromine water instantly yields 2,4,6-tribromophenol ppt.' },
    { id: 31, qImg: 'assets/ch06/sa_q31.png', aImg: 'assets/ch06/sa_a31.png', aText: '<i>p</i>-Hydroxybenzenesulphonic acid', note: 'Sulphonation at 373 K gives <i>para</i> isomer major (<i>ortho</i> at 298 K).' },
    { id: 32, qImg: 'assets/ch06/sa_q32.png', aText: 'CHCl<sub>3</sub> + aq. NaOH (then H<sup>+</sup>)', note: 'Reimer–Tiemann reaction forming salicylaldehyde.' },
    { id: 33, qImg: 'assets/ch06/sa_q33.png', aText: 'NaOH, then CO<sub>2</sub> / H<sup>+</sup>', note: 'Kolbe’s reaction forming salicylic acid.' },
    { id: 34, qImg: 'assets/ch06/sa_q34.png', aImg: 'assets/ch06/sa_a34.png', aText: 'Benzene (C<sub>6</sub>H<sub>6</sub>)', note: 'Deoxygenation of phenol on heating with Zn dust (+ ZnO).' },
    { id: 35, qImg: 'assets/ch06/sa_q35.png', aImg: 'assets/ch06/sa_a35.png', aText: '<i>p</i>-Benzoquinone', note: 'Oxidation of phenol by chromic acid (Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>/H<sub>2</sub>SO<sub>4</sub>).' },
    { id: 36, qImg: 'assets/ch06/sa_q36.png', aText: 'CH<sub>3</sub>OH (Methanol)', note: 'Industrial synthesis of wood spirit (methanol).' },
    { id: 37, qImg: 'assets/ch06/sa_q37.png', aText: 'C<sub>2</sub>H<sub>5</sub>OC<sub>2</sub>H<sub>5</sub> (Ethoxyethane)', note: 'At 413 K (140 °C), acid dehydration produces ether.' },
    { id: 38, qImg: 'assets/ch06/sa_q38.png', aText: 'CH<sub>3</sub>OCH<sub>3</sub> (Dimethyl ether)', note: 'Williamson ether synthesis (S<sub>N</sub>2).' },
    { id: 39, qImg: 'assets/ch06/sa_q39.png', aText: '(CH<sub>3</sub>)<sub>3</sub>COCH<sub>3</sub> (MTBE)', note: 'Correct Williamson pairing: 3° alkoxide + 1° methyl halide!' },
    { id: 40, qImg: 'assets/ch06/sa_q40.png', aImg: 'assets/ch06/sa_a40.png', aText: '(CH<sub>3</sub>)<sub>2</sub>C=CH<sub>2</sub> (Isobutene)', note: '3° halide + strong base undergoes E2 elimination, NOT S<sub>N</sub>2!' },
    { id: 41, qImg: 'assets/ch06/sa_q41.png', aText: 'CH<sub>3</sub>Br + C<sub>2</sub>H<sub>5</sub>OH', note: 'S<sub>N</sub>2 cleavage: Br<sup>&minus;</sup> attacks the smaller methyl carbon.' },
    { id: 42, qImg: 'assets/ch06/sa_q42.png', aText: 'CH<sub>3</sub>OH + (CH<sub>3</sub>)<sub>3</sub>C–I', note: 'S<sub>N</sub>1 cleavage: I<sup>&minus;</sup> captures the stable 3° <i>t</i>-Bu<sup>+</sup> cation!' },
    { id: 43, qImg: 'assets/ch06/sa_q43.png', aImg: 'assets/ch06/sa_a43.png', aText: '4-Bromoanisole (<i>p</i>-major)', note: '–OCH<sub>3</sub> strongly directs bromination to the <i>para</i> site.' },
    { id: 44, qImg: 'assets/ch06/sa_q44.png', aText: 'CH<sub>3</sub>COCl / Anhyd. AlCl<sub>3</sub>', note: 'Friedel–Crafts acylation of anisole (<i>p</i>-major).' },
    { id: 45, qImg: 'assets/ch06/sa_q45.png', aText: 'Conc. H<sub>2</sub>SO<sub>4</sub> / Conc. HNO<sub>3</sub>', note: 'Nitration of anisole gives <i>p</i>-nitroanisole major.' },
    { id: 46, qImg: 'assets/ch06/sa_q46.png', aText: 'PhOH + CH<sub>3</sub>I', note: 'Aryl C(<i>sp</i><sup>2</sup>)–O bond stays unbroken; methyl takes I<sup>&minus;</sup>.' },
    { id: 47, qImg: 'assets/ch06/sa_q47.png', aText: 'Warm H<sub>2</sub>O', note: 'Hydrolysis of benzene diazonium chloride yields phenol + N<sub>2</sub>&uarr;.' },
    { id: 48, qImg: 'assets/ch06/sa_q48.png', aText: 'CH<sub>3</sub>COOPh (Phenyl acetate)', note: 'PDF key lists phenyl acetate (normally prepared via Ac<sub>2</sub>O/AcCl).' },
    { id: 49, qImg: 'assets/ch06/sa_q49.png', aText: 'R–CH<sub>2</sub>–I', note: 'Red P + I<sub>2</sub> generates PI<sub>3</sub> in situ to convert 1° alcohol to R–I.' },
    { id: 50, qImg: 'assets/ch06/sa_q50.png', aText: 'PhOCH<sub>3</sub>', note: 'PDF key prints PhOCH<sub>3</sub> (reverse of Williamson: PhONa + CH<sub>3</sub>X &rarr; PhOCH<sub>3</sub> + NaX).' }
  ],
  mockQuestions: [
    { id: 1, topic: 'Phenol EAS', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> The –OH group attached to the benzene ring in phenol activates it towards electrophilic substitution.<br><b>Statement II:</b> The –OH group attached to the benzene ring in phenol directs the electrophiles to <i>meta</i> position in the ring.', options: [{ text: 'Statement I is correct but Statement II is incorrect.' }, { text: 'Statement I is incorrect but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 0, explanation: '–OH is strongly activating (+M) and directs <b><i>ortho / para</i></b>, NEVER <i>meta</i>!' },
    { id: 2, topic: 'Phenol Preparation', type: 'Single Choice', question: 'On heating an aqueous solution of benzene diazonium chloride, which of the following is formed?', options: [{ text: 'benzene' }, { text: 'chlorobenzene' }, { text: 'phenol' }, { text: 'aniline' }], answer: 2, explanation: 'PhN<sub>2</sub><sup>+</sup>Cl<sup>&minus;</sup> + warm H<sub>2</sub>O &rarr; <b>phenol</b> + N<sub>2</sub>&uarr; + HCl.' },
    { id: 3, topic: 'Alcohol Preparation', type: 'Single Choice', question: '<code>C₆H₅CHO &rarr; [LiAlH₄] ?</code>', options: [{ text: 'Benzene' }, { text: 'Benzyl alcohol' }, { text: 'Phenol' }, { text: 'Hexan-1-ol' }], answer: 1, explanation: 'LiAlH<sub>4</sub> reduces benzaldehyde to <b>benzyl alcohol (C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>OH)</b>.' },
    { id: 4, topic: 'Phenol Preparation', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> Phenol can be prepared by reaction (I):<div class="chem-frame" style="margin:0.45rem 0;"><img class="chem-img" src="assets/ch06/m_q04_1.png" alt="Dow process" /></div><b>Statement II:</b> Phenol can be prepared by reaction (II):<div class="chem-frame" style="margin:0.45rem 0;"><img class="chem-img" src="assets/ch06/m_q04_2.png" alt="Sulphonic acid process" /></div>', options: [{ text: 'Statement I is correct but Statement II is incorrect.' }, { text: 'Statement I is incorrect but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 2, explanation: 'Both Dow’s process (I) and the benzene sulphonic acid fusion route (II) are standard NCERT preparations of phenol.' },
    { id: 5, topic: 'Dehydration', type: 'Single Choice', question: 'Identify the major product of the acid-catalyzed dehydration below:', img: 'assets/ch06/m_q05_q.png', options: [{ img: 'assets/ch06/m_q05_a.png' }, { img: 'assets/ch06/m_q05_b.png' }, { img: 'assets/ch06/m_q05_c.png' }, { img: 'assets/ch06/m_q05_d.png' }], answer: 2, explanation: '1,2-Hydride shift produces the 3° ring cation, which eliminates to the tetrasubstituted <b>1,2-dimethylcyclohex-1-ene (C)</b>.' },
    { id: 6, topic: 'Grignard Synthesis', type: 'Single Choice', question: '<code>CH₃CH₂OH &rarr; [P+I₂] A &rarr; [Mg/ether] B &rarr; [HCHO] C &rarr; [H₂O] D</code><br>The compound <b>D</b> is:', options: [{ text: 'Propanal' }, { text: 'Butanal' }, { text: 'n-Butyl alcohol' }, { text: 'n-Propyl alcohol' }], answer: 3, explanation: 'EtOH &rarr; EtI &rarr; EtMgI &rarr; (+HCHO) <b>CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH (<i>n</i>-propyl alcohol)</b>.' },
    { id: 7, topic: 'Oxidation', type: 'Single Choice', question: '<code>CH₃–CH=CH–CH₂–OH &rarr; [PCC] Product</code><br>Product is:', options: [{ text: 'CH₃–CH₂–CH₂–CH₂–OH' }, { text: 'CH₃–CH₂–CH₂–CH₃' }, { text: 'CH₃–CH=CH–CHO' }, { text: 'CH₃–CH=CH–COOH' }], answer: 2, explanation: 'Mild <b>PCC</b> oxidizes the allylic 1° alcohol to the aldehyde while leaving the <b>C=C double bond intact</b>!' },
    { id: 8, topic: 'Physical Properties', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion A:</b> The <i>ortho</i> and <i>para</i> nitrophenols cannot be separated by steam distillation.<br><b>Reason R:</b> <i>o</i>-Nitrophenol is steam volatile due to intramolecular H-bonding while <i>p</i>-nitrophenol is less volatile due to intermolecular H-bonding.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R is the correct explanation of A.' }, { text: 'Both A and R are true but R is NOT the correct explanation of A.' }], answer: 1, explanation: 'They <b>CAN</b> easily be separated by steam distillation (A is false; R is true).' },
    { id: 9, topic: 'Classification', type: 'Single Choice', question: 'Identify the <b>1° alcohol</b> among the given alcohols:', img: 'assets/ch06/m_q09_q.png', options: [{ text: '1 and 2 only' }, { text: '2 and 3 only' }, { text: '1 only' }, { text: '1, 2 and 3' }], answer: 2, explanation: 'Only <b>(1)</b> has –OH attached to a primary (–CH<sub>2</sub>OH) carbon; (2) is 2° and (3) is 3°.' },
    { id: 10, topic: 'Phenol Reactions', type: 'Single Choice', question: 'In the given reaction, the product ‘A’ is:', img: 'assets/ch06/m_q10_q.png', options: [{ img: 'assets/ch06/m_q10_a.png' }, { img: 'assets/ch06/m_q10_b.png' }, { img: 'assets/ch06/m_q10_c.png' }, { img: 'assets/ch06/m_q10_d.png' }], answer: 1, explanation: 'Oxidation of phenol with Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>/H<sub>2</sub>SO<sub>4</sub> produces <b><i>p</i>-benzoquinone (B)</b>.' },
    { id: 11, topic: 'Phenol EAS', type: 'Single Choice', question: 'When phenol is treated with excess <b>bromine water</b>, it gives:', options: [{ text: 'm-Bromophenol' }, { text: 'o- and m-Bromophenol' }, { text: '2,4-Dibromophenol' }, { text: '2,4,6-Tribromophenol' }], answer: 3, explanation: 'Excess Br<sub>2</sub>/H<sub>2</sub>O gives a white precipitate of <b>2,4,6-tribromophenol</b>.' },
    { id: 12, topic: 'Phenol Acidity', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion (A):</b> Phenols react with active metals (Na, K, Al) to yield phenoxides and hydrogen.<div class="chem-frame" style="margin:0.45rem 0;"><img class="chem-img" src="assets/ch06/m_q12_q.png" alt="Phenol plus Na" /></div><b>Reason (R):</b> The above reaction shows that phenols are basic in nature.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R is the correct explanation of A.' }, { text: 'Both A and R are true but R is NOT the correct explanation of A.' }], answer: 0, explanation: 'Liberating H<sub>2</sub> with Na metal proves phenols are <b>ACIDIC</b>, NOT basic!' },
    { id: 13, topic: 'Phenol EAS', type: 'Single Choice', question: 'Nitration of phenol with <b>conc. nitric acid</b> gives:', options: [{ img: 'assets/ch06/m_q13_a.png' }, { img: 'assets/ch06/m_q13_b.png' }, { img: 'assets/ch06/m_q13_c.png' }, { img: 'assets/ch06/m_q13_d.png' }], answer: 3, explanation: 'Conc. HNO<sub>3</sub> gives <b>2,4,6-trinitrophenol (picric acid, D)</b>.' },
    { id: 14, topic: 'Physical Properties', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> Butan-1-ol has higher boiling point than ethoxyethane.<br><b>Statement II:</b> There is hydrogen bonding in butan-1-ol.', options: [{ text: 'Statement I is correct but Statement II is incorrect.' }, { text: 'Statement I is incorrect but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 2, explanation: 'Intermolecular H-bonding in butan-1-ol (isomeric with ethoxyethane) raises its BP far above the ether.' },
    { id: 15, topic: 'Alcohol & Phenol Prep', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> Aldehydes and ketones are reduced to corresponding alcohols by catalytic addition of hydrogen.<br><b>Statement II:</b> Cumene is oxidised in air to cumene hydroperoxide, converted to phenol and acetone with dilute acid.', options: [{ text: 'Statement I is correct, but Statement II is incorrect.' }, { text: 'Statement I is incorrect, but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 2, explanation: 'Both statements are exact NCERT textbook facts.' },
    { id: 16, topic: 'Lucas Test', type: 'Single Choice', question: 'Which alcohol produces turbidity with <b>Lucas reagent</b> most slowly?', options: [{ text: 'Butan-2-ol' }, { text: 't-Butyl alcohol' }, { text: 'Isobutyl alcohol' }, { text: 'Benzyl alcohol' }], answer: 2, explanation: '<b>Isobutyl alcohol</b> is a <b>1° alcohol</b> (unlike 3° <i>t</i>-BuOH, 2° butan-2-ol, and benzylic benzyl alcohol).' },
    { id: 17, topic: 'Esterification', type: 'Single Choice', question: 'When ethyl alcohol reacts with acetic acid, the products formed are:', options: [{ text: 'Sodium ethoxide + hydrogen' }, { text: 'Ethyl ethanoate + water' }, { text: 'Ethanoic acid' }, { text: 'Butanoic acid' }], answer: 1, explanation: 'Fischer esterification: C<sub>2</sub>H<sub>5</sub>OH + CH<sub>3</sub>COOH &rlhar; <b>ethyl ethanoate + H<sub>2</sub>O</b>.' },
    { id: 18, topic: 'Phenol Reactions', type: 'Single Choice', question: 'On distilling phenol with <b>Zn dust</b>, one gets:', options: [{ text: 'Toluene' }, { text: 'Benzaldehyde + ZnO' }, { text: 'ZnO + benzene' }, { text: 'Benzoic acid' }], answer: 2, explanation: 'C<sub>6</sub>H<sub>5</sub>OH + Zn &rarr; <b>benzene + ZnO</b>.' },
    { id: 19, topic: 'Oxidation', type: 'Single Choice', question: 'Which of the following is <b>NOT true</b> in case of reaction with heated copper at 300 °C?', options: [{ text: 'Tertiary alcohol → Ketone' }, { text: 'Secondary alcohol → Ketone' }, { text: 'Primary alcohol → Aldehyde' }, { text: 'Tertiary alcohol → Alkene' }], answer: 0, explanation: '3° alcohols lack an α-hydrogen, so they <b>dehydrate to alkenes</b> (NEVER ketones!).' },
    { id: 20, topic: 'Named Reactions', type: 'Single Choice', question: 'In <b>Reimer–Tiemann reaction</b>, the reagents used are:', options: [{ text: 'CHCl₃ and aq. NaOH' }, { text: 'CH₃Cl and aq. NaOH' }, { text: 'CH₃Cl and POCl₃' }, { text: 'CH₃Br and alc. NaOH' }], answer: 0, explanation: 'Reimer–Tiemann uses <b>CHCl<sub>3</sub> and aq. NaOH</b> (followed by H<sup>+</sup>).' },
    { id: 21, topic: 'Alcohol Preparation', type: 'Single Choice', question: 'Which product is formed on acid-catalyzed hydration of <b>2-phenylpropene</b>?', options: [{ text: '1-Phenylpropan-2-ol' }, { text: '1-Phenylpropan-1-ol' }, { text: '1-Phenylpropan-3-ol' }, { text: '2-Phenylpropan-2-ol' }], answer: 3, explanation: 'Markovnikov addition forms the stable 3° benzylic cation &rarr; <b>2-phenylpropan-2-ol</b>.' },
    { id: 22, topic: 'Named Reactions', type: 'Single Choice', question: '<code>C₆H₅OH + CHCl₃ + NaOH &rarr; Salicylaldehyde</code><br>The electrophilic intermediate involved is:', options: [{ text: '⁺CHCl₂' }, { text: ':CCl₂ (dichlorocarbene)' }, { text: '⁻CCl₃' }, { text: '⁺CHO' }], answer: 1, explanation: 'CHCl<sub>3</sub> + OH<sup>&minus;</sup> generates neutral electrophile <b>dichlorocarbene (:CCl<sub>2</sub>)</b>.' },
    { id: 23, topic: 'Phenol Acidity', type: 'Single Choice', question: 'Which of the following is <b>most acidic</b>?', options: [{ text: 'Phenol' }, { text: 'CH₃CH₂OH' }, { text: 'Picric acid' }, { text: 'p-Nitrophenol' }], answer: 2, explanation: '<b>Picric acid (2,4,6-trinitrophenol)</b> has three strongly withdrawing –NO<sub>2</sub> groups.' },
    { id: 24, topic: 'Alcohol Reactions', type: 'Single Choice', question: 'When ethyl alcohol reacts with SOCl<sub>2</sub> in the presence of pyridine, the product obtained is:', options: [{ text: 'CH₃CH₂Cl + HBr' }, { text: 'C₂H₆ + HCl↑ + SO₂↑' }, { text: 'CH₃CH₂Cl + H₂O↑ + O₂↑' }, { text: 'CH₃CH₂Cl + HCl↑ + SO₂↑' }], answer: 3, explanation: 'Darzen’s reaction: <b>CH<sub>3</sub>CH<sub>2</sub>Cl + HCl&uarr; + SO<sub>2</sub>&uarr;</b>.' },
    { id: 25, topic: 'Oxidation', type: 'Single Choice', question: 'Which of the following will <b>NOT be oxidised by PCC</b>?', options: [{ img: 'assets/ch06/m_q25_a.png' }, { img: 'assets/ch06/m_q25_b.png' }, { img: 'assets/ch06/m_q25_c.png' }, { img: 'assets/ch06/m_q25_d.png' }], answer: 0, explanation: '<b>Phenol (A)</b> is NOT oxidized to a carbonyl by mild PCC (unlike 1° and 2° aliphatic alcohols B, C, D).' },
    { id: 26, topic: 'Grignard Synthesis', type: 'Single Choice', question: '<b>Isobutyl alcohol</b> can be obtained by the reaction of:', options: [{ text: 'C₂H₅MgBr and CH₃CHO' }, { text: 'CH₃MgBr and CH₃CH₂CHO' }, { text: '(CH₃)₂CHMgBr and HCHO' }, { text: 'CH₃MgBr and CH₃COCH₃' }], answer: 2, explanation: '(CH<sub>3</sub>)<sub>2</sub>CHMgBr + HCHO (then H<sub>3</sub>O<sup>+</sup>) &rarr; <b>(CH<sub>3</sub>)<sub>2</sub>CH–CH<sub>2</sub>OH (isobutyl alcohol)</b>.' },
    { id: 27, topic: 'Dehydration', type: 'Single Choice', question: 'Which is an <b>INCORRECT</b> order of ease of dehydration of alcohols?', options: [{ img: 'assets/ch06/m_q27_a.png' }, { img: 'assets/ch06/m_q27_b.png' }, { img: 'assets/ch06/m_q27_c.png' }, { img: 'assets/ch06/m_q27_d.png' }], answer: 1, explanation: 'In <b>(B)</b>, the <b>benzylic</b> alcohol forms a resonance-stabilized carbocation, so it dehydrates FAR FASTER than cyclohexanol!' },
    { id: 28, topic: 'Reactions Review', type: 'Match List', question: 'Match List I (Reactant) with List II (Products):<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. HCHO + CH<sub>3</sub>MgBr / H<sub>3</sub>O<sup>+</sup></td><td>I. CH<sub>3</sub>CH<sub>2</sub>OH</td></tr><tr><td>B. <img class="chem-img" src="assets/ch06/m_q28_b.png" alt="B" style="max-height:56px;" /></td><td>II. 4-Bromophenol + 2-Bromophenol</td></tr><tr><td>C. <img class="chem-img" src="assets/ch06/m_q28_c.png" alt="C" style="max-height:56px;" /></td><td>III. Aldehyde</td></tr><tr><td>D. RCH<sub>2</sub>OH + CrO<sub>3</sub></td><td>IV. Ortho and para nitrophenols</td></tr></table>', options: [{ text: 'A-I, B-II, C-IV, D-III' }, { text: 'A-II, B-I, C-III, D-IV' }, { text: 'A-II, B-I, C-IV, D-III' }, { text: 'A-IV, B-I, C-II, D-III' }], answer: 0, explanation: 'A-I &middot; B-II &middot; C-IV &middot; D-III.' },
    { id: 29, topic: 'Williamson Synthesis', type: 'Single Choice', question: '<code>C₂H₅Br &rarr; [aq. NaOH] A &rarr; [NaOH] B &rarr; [CH₃I] C</code><br>Product <b>C</b> will be:', options: [{ text: 'propane' }, { text: 'butanol' }, { text: 'ethyl iodide' }, { text: 'methoxy ethane' }], answer: 3, explanation: 'EtBr &rarr; EtOH &rarr; EtONa &rarr; (+MeI) <b>CH<sub>3</sub>–O–CH<sub>2</sub>CH<sub>3</sub> (methoxyethane)</b>.' },
    { id: 30, topic: 'Ether Cleavage', type: 'Single Choice', question: '<i>tert</i>-Butyl methyl ether on heating with <b>1 molar equivalent of HI</b> gives:', options: [{ text: 'CH₃OH + (CH₃)₃C–I' }, { text: 'CH₃I + (CH₃)₃COH' }, { text: 'CH₃I + (CH₃)₃CI' }, { text: 'None of these' }], answer: 0, explanation: 'S<sub>N</sub>1 cleavage via stable <i>t</i>-Bu<sup>+</sup> cation produces <b>CH<sub>3</sub>OH + (CH<sub>3</sub>)<sub>3</sub>C–I</b>!' },
    { id: 31, topic: 'Physical Properties', type: 'Single Choice', question: 'The correct order of boiling points for primary (1°), secondary (2°), and tertiary (3°) isomeric alcohols is:', options: [{ text: '1° > 2° > 3°' }, { text: '3° > 2° > 1°' }, { text: '2° > 1° > 3°' }, { text: '2° > 3° > 1°' }], answer: 0, explanation: 'Branching reduces surface area and van der Waals attraction: <b>1° &gt; 2° &gt; 3°</b>.' },
    { id: 32, topic: 'Named Reactions', type: 'Single Choice', question: 'The major product <b>Y</b> obtained in the given reaction is:', img: 'assets/ch06/m_q32_q.png', options: [{ text: '4-Hydroxybenzaldehyde' }, { text: '4-Hydroxybenzoic acid' }, { text: '2-Hydroxybenzoic acid' }, { text: '2-Hydroxybenzaldehyde' }], answer: 2, explanation: 'Kolbe’s reaction yields <b>2-hydroxybenzoic acid (salicylic acid)</b>.' },
    { id: 33, topic: 'Lucas Test', type: 'Statement', lockOptionOrder: true, question: '<b>Statement-I:</b> The alcohol below reacts immediately with Lucas reagent:<div class="chem-frame" style="margin:0.45rem 0;"><img class="chem-img" src="assets/ch06/m_q33_q.png" alt="Bridgehead alcohol" /></div><b>Statement-II:</b> Tertiary alcohol gives turbidity immediately on reaction with Lucas reagent.', options: [{ text: 'Statement I is correct but Statement II is incorrect.' }, { text: 'Statement I is incorrect but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 1, explanation: 'That is a <b>bridgehead alcohol</b> (bicyclo[2.2.1]heptan-1-ol) — by Bredt’s rule it <b>cannot</b> form a planar carbocation, so it does NOT react with Lucas reagent!' },
    { id: 34, topic: 'Lucas Test', type: 'Single Choice', question: '<b>Lucas reagent</b> is:', options: [{ text: 'Conc. HNO₃ and hydrated ZnCl₂' }, { text: 'Conc. HCl and anhydrous ZnCl₂' }, { text: 'Conc. HCl and hydrated ZnCl₂' }, { text: 'Conc. HNO₃ and anhydrous ZnCl₂' }], answer: 1, explanation: 'Lucas reagent = <b>conc. HCl + anhydrous ZnCl<sub>2</sub></b>.' },
    { id: 35, topic: 'Acidity', type: 'Single Choice', question: 'Which of the following will <b>NOT react with sodium metal</b>?', options: [{ text: 'C₂H₅OH' }, { text: 'C₆H₅OH' }, { text: 'C₂H₅OC₂H₅' }, { text: 'C₂H₅COOH' }], answer: 2, explanation: '<b>Diethyl ether (C<sub>2</sub>H<sub>5</sub>OC<sub>2</sub>H<sub>5</sub>)</b> has no acidic H atom.' },
    { id: 36, topic: 'Phenol Properties', type: 'Statement', lockOptionOrder: true, question: 'About <b>carbolic acid (phenol)</b>:<br>1. It reacts with Na metal.<br>2. It forms only one monobrominated product.<br>3. It is acidic in nature.<br>True statement(s) is/are:', options: [{ text: 'only 3' }, { text: 'only 1 and 3' }, { text: 'only 1' }, { text: '1, 2 and 3' }], answer: 1, explanation: 'Monobromination gives BOTH <i>o</i>- and <i>p</i>-bromophenol (2 is false); 1 and 3 are true.' },
    { id: 37, topic: 'Ether Cleavage', type: 'Single Choice', question: '<code>CH₃–CH₂–CH₂–O–CH₂–CH₃ &rarr; [HI] [X] + [Y]</code><br>[X] and [Y] respectively are:', options: [{ text: 'CH₃CH₂CH₂OH and CH₃CH₂I' }, { text: 'CH₃CH₂CH₂I and CH₃CH₂OH' }, { text: 'CH₃CH₂CH₂I and CH₂=CH₂' }, { text: 'CH₃CH=CH₂ and CH₂=CH₂' }], answer: 0, explanation: 'Both groups are 1° &rarr; S<sub>N</sub>2 attack by I<sup>&minus;</sup> occurs at the <b>smaller ethyl group</b> &rarr; <b>propan-1-ol + iodoethane</b>.' },
    { id: 38, topic: 'Phenol Acidity', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion A:</b> Phenol is more acidic than <i>p</i>-methoxyphenol.<br><b>Reason R:</b> –OCH<sub>3</sub> shows +I-effect.', options: [{ text: 'A is true but R is false.' }, { text: 'A is false but R is true.' }, { text: 'Both A and R are true and R is the correct explanation of A.' }, { text: 'Both A and R are true but R is NOT the correct explanation of A.' }], answer: 0, explanation: '–OCH<sub>3</sub> lowers acidity via its strong <b>+M (resonance) effect</b>; inductively it is <b>–I</b>, NOT +I!' },
    { id: 39, topic: 'Physical Properties', type: 'Single Choice', question: 'An ether is more volatile than an alcohol having the same molecular formula due to:', options: [{ text: 'resonance in ethers' }, { text: 'alcohols having resonance structures' }, { text: 'inter-molecular hydrogen bonding in ethers' }, { text: 'inter-molecular hydrogen bonding in alcohols' }], answer: 3, explanation: 'Strong intermolecular H-bonding holds alcohol molecules together, making ethers far more volatile.' },
    { id: 40, topic: 'Physical Properties', type: 'Single Choice', question: 'Which one of the following alcohols is <b>least soluble</b> in water?', options: [{ text: 'CH₃OH' }, { text: 'C₃H₇OH' }, { text: 'C₄H₉OH' }, { text: 'C₁₀H₂₁OH' }], answer: 3, explanation: 'Largest hydrophobic alkyl tail: <b>C<sub>10</sub>H<sub>21</sub>OH</b> is practically insoluble in water.' },
    { id: 41, topic: 'Alcohol Preparation', type: 'Single Choice', question: 'Which of the following processes does <b>NOT</b> result in the production of alcohol?', options: [{ text: 'Acid catalysed hydration of alkenes' }, { text: 'Free radical halogenation of alkanes' }, { text: 'Reduction of aldehydes' }, { text: 'Hydroboration-oxidation of alkenes' }], answer: 1, explanation: 'Free radical halogenation produces <b>alkyl halides</b>, not alcohols.' },
    { id: 42, topic: 'Alcohol Reactions', type: 'Single Choice', question: 'For preparing alkyl halides from alcohols, which among the following <b>cannot</b> be used?', options: [{ text: 'PCl₅' }, { text: 'SOCl₂' }, { text: 'Anhy. ZnCl₂ + HCl (Conc.)' }, { text: 'NaCl' }], answer: 3, explanation: 'Neutral <b>NaCl</b> lacks an acid catalyst to protonate –OH into a good leaving group (H<sub>2</sub>O).' },
    { id: 43, topic: 'Classification', type: 'Single Choice', question: 'Which of the following is a <b>tertiary alcohol</b>?', options: [{ text: 'CH₃CH₂OH' }, { text: 'CH₃CH(OH)CH₃' }, { text: '(CH₃)₃COH' }, { text: 'CH₂=CHCH₂OH' }], answer: 2, explanation: '<b>(CH<sub>3</sub>)<sub>3</sub>COH</b> (<i>tert</i>-butyl alcohol) has –OH bonded to a 3° carbon.' },
    { id: 44, topic: 'Named Reactions', type: 'Single Choice', question: 'On treating phenol with chloroform in the presence of NaOH followed by hydrolysis, which group is introduced at the <i>ortho</i> position?', options: [{ text: '–COOH' }, { text: '–CHCl₂' }, { text: '–CHO' }, { text: '–CH₂Cl' }], answer: 2, explanation: 'Reimer–Tiemann introduces the <b>–CHO (formyl) group</b> at the <i>ortho</i> position.' },
    { id: 45, topic: 'Classification', type: 'Match List', question: 'Match List I with List II:<table class="mini-table"><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. –CH<sub>2</sub>–OH</td><td>I. Tertiary alcohol</td></tr><tr><td>B. <img class="chem-img" src="assets/ch06/m_q45_b.png" alt="B" style="max-height:42px;" /></td><td>II. Secondary alcohol</td></tr><tr><td>C. <img class="chem-img" src="assets/ch06/m_q45_c.png" alt="C" style="max-height:42px;" /></td><td>III. Dihydric phenol</td></tr><tr><td>D. <img class="chem-img" src="assets/ch06/m_q45_d.png" alt="D" style="max-height:52px;" /></td><td>IV. Primary alcohol</td></tr></table>', options: [{ text: 'A-IV, B-II, C-I, D-III' }, { text: 'A-III, B-II, C-IV, D-I' }, { text: 'A-II, B-I, C-III, D-IV' }, { text: 'A-IV, B-III, C-II, D-I' }], answer: 0, explanation: 'A-IV (1°) &middot; B-II (2°) &middot; C-I (3°) &middot; D-III (catechol = dihydric phenol).' },
    { id: 46, topic: 'Acidity', type: 'Single Choice', question: 'Which one of the following compounds has the <b>most acidic</b> nature?', options: [{ img: 'assets/ch06/m_q46_a.png' }, { img: 'assets/ch06/m_q46_b.png' }, { img: 'assets/ch06/m_q46_c.png' }, { img: 'assets/ch06/m_q46_d.png' }], answer: 1, explanation: '<b>Phenol (B)</b> produces a resonance-stabilized phenoxide ion (pK<sub>a</sub> ~ 10 vs ~15–17 for aliphatic alcohols).' },
    { id: 47, topic: 'Lucas Test', type: 'Single Choice', question: 'What is the correct order of reactivity of alcohols in <code>R–OH + HCl &rarr; [ZnCl₂] R–Cl + H₂O</code>?', options: [{ text: '1° > 2° > 3°' }, { text: '1° < 2° > 3°' }, { text: '3° > 2° > 1°' }, { text: '3° > 1° > 2°' }], answer: 2, explanation: 'Carbocation stability order: <b>3° &gt; 2° &gt; 1°</b>.' },
    { id: 48, topic: 'Classification', type: 'Single Choice', question: 'Which of the following shows the structure of an <b>allylic alcohol</b>?<br>1. CH<sub>2</sub>=CH–CH<sub>2</sub>OH &nbsp;&middot;&nbsp; 2. CH<sub>2</sub>=CH–OH &nbsp;&middot;&nbsp; 3. CH<sub>2</sub>=CH–CH(CH<sub>3</sub>)–CH<sub>2</sub>OH', options: [{ text: '1 and 3' }, { text: '1, 2 and 3' }, { text: '1 only' }, { text: '2 only' }], answer: 2, explanation: 'Only <b>1</b> has –OH on the <i>sp</i><sup>3</sup> carbon immediately adjacent to C=C (2 is vinylic; 3 is homoallylic!).' },
    { id: 49, topic: 'Alcohol Preparation', type: 'Single Choice', question: 'The only alcohol that can be prepared by the <b>hydration of ethene</b> is:', options: [{ text: 'Ethyl alcohol' }, { text: 'Propyl alcohol' }, { text: 'Isobutyl alcohol' }, { text: 'Methyl alcohol' }], answer: 0, explanation: 'CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O (H<sup>+</sup>) &rarr; <b>CH<sub>3</sub>CH<sub>2</sub>OH (ethyl alcohol)</b>.' },
    { id: 50, topic: 'Oxidation & HBO', type: 'Statement', lockOptionOrder: true, question: '<b>Statement I:</b> PCC is a mild oxidising agent. It can oxidise primary alcohols to aldehyde.<br><b>Statement II:</b> Hydroboration–oxidation leads to anti-Markovnikov’s hydration of alkenes.', options: [{ text: 'Statement I is correct but Statement II is incorrect.' }, { text: 'Statement I is incorrect but Statement II is correct.' }, { text: 'Both Statement I and Statement II are correct.' }, { text: 'Both Statement I and Statement II are incorrect.' }], answer: 2, explanation: 'Both statements are completely accurate!' }
  ]
};
