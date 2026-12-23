window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA['03-isomerism'] = {
  id: '03-isomerism',
  number: '03',
  title: 'Isomerism',
  subtitle: 'Class 11 · Organic Chemistry',
  markingScheme: { correct: 4, incorrect: -1, skipped: 0 },
  sections: [
    {
      id: 'sec-iso-intro',
      pdfPage: 'PDF p. 1',
      title: 'General Introduction & Types of Isomerism',
      shortTitle: 'Intro & Classification',
      blocks: [
        {
          type: 'bullets',
          title: 'General Introduction (PDF p. 1)',
          items: [
            'Isomers have the <b>same molecular formula</b> (and always the <b>same Degree of Unsaturation, DU</b>) but different physical and/or chemical properties.',
            'Different connectivity / bonding pattern &rarr; <b>Structural Isomerism</b>. Different 3-D relative spatial arrangement &rarr; <b>Stereoisomerism</b>.',
            'True isomers can be <b>separated at room temperature</b> (unlike conformers, which rapidly interconvert).'
          ]
        },
        { type: 'formula', label: 'Classification Tree of Isomerism (PDF p. 1 Filled)', svg: 'iso_tree' },
        {
          type: 'op',
          title: 'Master Priority Order for Structural Isomerism (RTFMCP)',
          html: 'When a pair seems to fit multiple types, decide strictly in order: <b>R</b>ing-Chain &gt; <b>T</b>automerism &gt; <b>F</b>unctional &gt; <b>M</b>etamerism &gt; <b>C</b>hain &gt; <b>P</b>osition.<br><small><i>Note:</i> For counting total structural isomers, check <b>DU = (2C + 2 + N &minus; H &minus; X) / 2</b> first!</small>'
        }
      ]
    },
    {
      id: 'sec-chain-position',
      pdfPage: 'PDF pp. 1–2',
      title: 'Chain & Position Isomerism',
      shortTitle: 'Chain & Position',
      blocks: [
        {
          type: 'bullets',
          title: '1. Chain Isomerism (CI)',
          items: [
            '<b>Definition:</b> Same molecular formula and same functional group, but <b>different size of parent carbon chain</b> (or ring size).',
            'Alkanes need at least <b>4 carbons</b> (C<sub>4</sub>H<sub>10</sub>); alkenes/alkynes need <b>4 carbons</b> to show CI.',
            '<i>Example:</i> <i>n</i>-butane vs isobutane · <i>s</i>-butyl alcohol (4C chain) vs <i>t</i>-butyl alcohol (3C chain).'
          ]
        },
        { type: 'formula', label: 'Chain Isomers of Pentane — C₅H₁₂ (PDF p. 1 Filled)', svg: 'iso_ci_examples' },
        { type: 'cq', id: 1 },
        {
          type: 'bullets',
          title: '2. Position Isomerism (PI)',
          items: [
            '<b>Definition:</b> Same molecular formula, same parent chain size &amp; same FG, but <b>different position of substituent / branch / multiple bond / FG</b>.',
            '<i>Example:</i> But-1-ene vs but-2-ene · Propan-1-ol vs propan-2-ol · <i>o</i>-, <i>m</i>-, <i>p</i>-dichlorobenzene.'
          ]
        },
        {
          type: 'drills',
          title: 'PDF p. 1 Drill — Which pair is NOT structural isomers?',
          items: [
            {
              prompt: 'Check molecular formulas &amp; DU of pairs (1)–(4):',
              img: 'assets/ch03/v_p01_not_si.png',
              answer: '<b>(3) 3-methylcyclobutene (C<sub>5</sub>H<sub>8</sub>) and but-2-yne (C<sub>4</sub>H<sub>6</sub>)</b> have <b>different molecular formulas</b> — NOT isomers!<br>All others match: (1) C<sub>4</sub>H<sub>10</sub> (CI), (2) C<sub>3</sub>H<sub>6</sub>O (FI/Ring-Chain), (4) C<sub>4</sub>H<sub>8</sub>O<sub>2</sub> (FI).'
            }
          ]
        },
        { type: 'cq', id: 2 }
      ]
    },
    {
      id: 'sec-metamerism',
      pdfPage: 'PDF p. 2',
      title: 'Metamerism',
      shortTitle: 'Metamerism',
      blocks: [
        {
          type: 'bullets',
          title: '3. Metamerism — Definition & Conditions',
          items: [
            '<b>Definition:</b> Same molecular formula and same <b>polyvalent functional group</b> (divalent/trivalent), but <b>different alkyl/aryl groups</b> attached on either side of the bridging FG.',
            '<i>Note:</i> If a pair is both <b>Metamers</b> and <b>Position/Chain</b> isomers (e.g., pentan-2-one &amp; pentan-3-one), <b>Metamerism takes priority</b> (except in specific JEE questions asking “positional isomers” when metamerism is not an option, like CQ 2!).'
          ]
        },
        {
          type: 'drills',
          title: 'Key Polyvalent Functional Groups Showing Metamerism (PDF p. 2)',
          items: [
            {
              prompt: '(A) Ether (–O–) · (B) Thioether (–S–) · (C) Ketone (–CO–) · (D) Thioketone (–CS–) · (E) 2° Amine (–NH–) · (F) Sulfonate (–SO₂O–) · (G) Sulfinate (–SOO–) · (H) Ester (–COO–)',
              img: 'assets/ch03/v_p02_metamer_groups.png',
              answer: 'All 8 groups (A)–(H) have <b>≥2 open valencies</b> flanking the functional group. Minimum carbons: Ethers (<b>4C</b>), Ketones (<b>5C</b>), 2° Amines (<b>4C</b>), Esters (<b>3C</b> — HCOOC<sub>2</sub>H<sub>5</sub> vs CH<sub>3</sub>COOCH<sub>3</sub>).'
            }
          ]
        },
        { type: 'cq', id: 3 },
        {
          type: 'drills',
          title: 'PDF p. 2 PYQ — JEE Mains 2024, 06 April Shift-1',
          items: [
            {
              prompt: 'Which of the following is a <b>metamer</b> of compound (X)?',
              img: 'assets/ch03/v_p02_metamer_x.png',
              answer: 'In <b>(X)</b> = <i>N</i>-phenylcyclohexanecarboxamide (Ph–NH–C(=O)–c-Hex), swapping Ph and cyclohexyl across the divalent <code>–NH–CO–</code> amide group gives <b>(4) <i>N</i>-cyclohexylbenzamide (c-Hex–NH–C(=O)–Ph)</b>!'
            },
            {
              prompt: 'Compare options (1)–(4):',
              img: 'assets/ch03/v_p02_metamer_opts.png',
              answer: '<b>Answer: (4)</b>. (1) and (3) have different molecular formulas (different DU/H count); (2) changes the amide FG to aldehyde + amine (functional isomer, not metamer).'
            }
          ]
        }
      ]
    },
    {
      id: 'sec-functional',
      pdfPage: 'PDF p. 3',
      title: 'Functional Isomerism',
      shortTitle: 'Functional Isomerism',
      blocks: [
        {
          type: 'bullets',
          title: '4. Functional Isomerism (FI)',
          items: [
            '<b>Definition:</b> Same molecular formula, but <b>different functional groups</b> (distinct chemical properties).'
          ]
        },
        {
          type: 'table',
          title: 'Must-Memorize Functional Isomer Pairs (PDF p. 3 Filled)',
          headers: ['DU / Class', 'Functional Group Pairs', 'Example'],
          rows: [
            ['<b>DU = 0 (O)</b>', 'Alcohol &harr; Ether', 'CH<sub>3</sub>CH<sub>2</sub>OH &harr; CH<sub>3</sub>–O–CH<sub>3</sub>'],
            ['<b>DU = 1 (O)</b>', 'Aldehyde &harr; Ketone (&harr; Cyclic ether / Enol)', 'Propanal &harr; Propanone'],
            ['<b>DU = 1 (O₂)</b>', 'Carboxylic acid &harr; Ester', 'CH<sub>3</sub>COOH &harr; HCOOCH<sub>3</sub>'],
            ['<b>DU = 2 (C)</b>', 'Alkyne &harr; Alkadiene (&harr; Cycloalkene)', 'But-1-yne &harr; Buta-1,3-diene'],
            ['<b>N-compounds</b>', '1°, 2°, 3° Amines · Cyanide &harr; Isocyanide · Nitro &harr; Alkyl nitrite', 'R–CN &harr; R–NC'],
            ['<b>Aromatic</b>', 'Phenol &harr; Aromatic alcohol &harr; Aromatic ether (C<sub>7</sub>H<sub>8</sub>O)', '<i>o</i>-Cresol &harr; Benzyl alcohol &harr; Anisole'],
            ['<b>NO FG Isomer</b>', '<b>Alkyl halides (R–X)</b> show NO functional isomerism!', 'Only CI / PI possible']
          ]
        },
        { type: 'cq', id: 4 },
        { type: 'cq', id: 5 },
        { type: 'cq', id: 6 },
        {
          type: 'drills',
          title: 'PDF p. 3 PYQ — JEE Mains 2025, 3rd April Shift-1',
          items: [
            {
              prompt: 'Identify the <b>correct statements</b> from (A)–(D):',
              img: 'assets/ch03/v_p03_q_stmts.png',
              answer: '<b>Answer: A &amp; B only (3).</b><br>• <b>(A) True:</b> Pentan-3-one &amp; pentan-2-one are metamers (C<sub>5</sub>H<sub>10</sub>O).<br>• <b>(B) True:</b> Butanenitrile &amp; propyl isocyanide are functional isomers (–CN &harr; –NC).<br>• <b>(C) False:</b> Butan-1-ol (4C) vs pentan-2-ol (5C) — different formulas.<br>• <b>(D) False:</b> 1° amine vs 2° amine are different functional classes, not homologous.'
            }
          ]
        }
      ]
    },
    {
      id: 'sec-tautomerism-rc',
      pdfPage: 'PDF p. 4',
      title: 'Tautomerism & Ring-Chain Isomerism',
      shortTitle: 'Tautomerism & Ring-Chain',
      blocks: [
        {
          type: 'bullets',
          title: '5. Tautomerism — Intramolecular Proton (H⁺) Transfer',
          items: [
            'Dynamic equilibrium between two structural isomers (<b>keto &harr; enol</b>) via <b>1,3-H<sup>+</sup> shift</b> and π-bond migration (acid/base catalyzed).',
            '<b>Essential condition:</b> At least one acidic <b>α-H on an <i>sp</i><sup>3</sup> carbon</b> adjacent to C=O (or C=N, NO<sub>2</sub>, C=S) — <b>not</b> a bridgehead carbon (Bredt’s rule!).',
            '<b>Enol content order:</b> 1,3-diketones (acetylacetone ~76%, H-bond chelate + conjugation) &gt; β-ketoester (~8%) &gt; simple aldehyde &gt; simple ketone (&lt;0.1%). Aromaticity drives enol to ~100% (phenol).'
          ]
        },
        { type: 'formula', label: 'Keto–Enol Equilibrium & Intramolecular H-Bonding (PDF p. 4 Filled)', svg: 'iso_tautomerism' },
        {
          type: 'drills',
          title: 'PDF p. 4 Drills — Tautomerism, Bredt’s Rule & PYQs',
          items: [
            {
              prompt: 'Tautomerism exhibited or not? (A) CH<sub>3</sub>CHO &nbsp; (B), (C), (D):<div class="img-gallery" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p04_02.png" alt="Structure B" /><figcaption>(B)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p04_04.png" alt="Structure C" /><figcaption>(C)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p04_03.png" alt="Structure D" /><figcaption>(D)</figcaption></figure></div>',
              answer: '<b>(A) YES</b> (3 α-H) · <b>(B) YES</b> (α-H at C6) · <b>(C) NO</b> (0 α-H!) · <b>(D) YES</b> (3 α-H).'
            },
            {
              prompt: '<b>JEE Mains 2026, 6 Apr S1:</b> Statement I: 2,6-diethylcyclohexanone &amp; 6-methyl-2-<i>n</i>-propylcyclohexanone are metamers. Statement II: 2,2,6,6-tetramethylcyclohexanone exhibits keto-enol tautomerism.',
              answer: '<b>Statement I is true, Statement II is false (3).</b> Both cyclic ketones share C<sub>10</sub>H<sub>18</sub>O with different alkyl substituents flanking the ring C=O carbons. 2,2,6,6-tetramethylcyclohexanone has <b>zero α-H</b>, so it cannot tautomerize.'
            },
            {
              prompt: '<b>IIT-JEE 1998 (Multi-correct):</b> Tautomerism is exhibited by:',
              img: 'assets/ch03/v_p04_iit1998.png',
              answer: '<b>(1), (3), and (4).</b> (1) Enol Ph–CH=CH–OH &harr; Ph–CH<sub>2</sub>CHO; (3) &amp; (4) both contain active <code>–CH₂–</code> α-H between two C=O groups. (2) <i>p</i>-Benzoquinone has no <i>sp</i><sup>3</sup> α-H.'
            }
          ]
        },
        { type: 'cq', id: 7 },
        {
          type: 'bullets',
          title: '6. Ring-Chain Isomerism (RCI)',
          items: [
            '<b>Definition:</b> Same molecular formula where one isomer is <b>open-chain</b> and the other is <b>cyclic</b> (DU ≥ 1).',
            '<i>Examples:</i> Propene &harr; cyclopropane (C<sub>3</sub>H<sub>6</sub>, DU=1) · But-1-yne &harr; cyclobutene (C<sub>4</sub>H<sub>6</sub>, DU=2).'
          ]
        },
        { type: 'cq', id: 8 }
      ]
    },
    {
      id: 'sec-count-si',
      pdfPage: 'PDF p. 5',
      title: 'Counting Structural Isomers',
      shortTitle: 'Counting Structural',
      blocks: [
        {
          type: 'table',
          title: 'Quick Reference — Number of Structural Isomers (PDF p. 5 Filled)',
          headers: ['Formula / Series', 'Total Structural Isomers', 'Key Breakdown'],
          rows: [
            ['<b>C₄H₁₀</b> (alkane)', '<b>2</b>', '<i>n</i>-butane, isobutane'],
            ['<b>C₅H₁₂</b> (alkane)', '<b>3</b>', '<i>n</i>-pentane, isopentane, neopentane'],
            ['<b>C₆H₁₄</b> (alkane)', '<b>5</b>', '1 hexane, 2 pentanes, 2 butanes'],
            ['<b>C₇H₁₆</b> (alkane)', '<b>9</b>', 'Memorize alkane trick: 2<sup>n−4</sup> + 1 (n=4..7)'],
            ['<b>C₃H₇–</b> / <b>C₄H₉–</b> / <b>C₅H₁₁–</b>', '<b>2 / 4 / 8</b>', 'Number of alkyl radicals (monosubstituted)'],
            ['<b>C₇H₈O</b> (aromatic)', '<b>5</b>', '<i>o/m/p</i>-cresol (3) + benzyl alcohol (1) + anisole (1)'],
            ['<b>C₈H₁₀</b> (benzene deriv.)', '<b>4</b>', 'Ethylbenzene + <i>o/m/p</i>-xylene'],
            ['<b>C₉H₁₂</b> (benzene deriv.)', '<b>8</b>', 'Propyl (2) + ethyl-methyl (3) + trimethyl (3)']
          ]
        },
        {
          type: 'drills',
          title: 'PDF p. 5 PYQ — JEE Mains 2025, 03 April Shift-2',
          items: [
            {
              prompt: 'Total structural isomers possible for substituted benzene derivatives with formula <b>C<sub>9</sub>H<sub>12</sub></b>:',
              answer: '<b>8 isomers:</b><br>• Mono-substituted (2): <i>n</i>-propylbenzene, isopropylbenzene (cumene).<br>• Di-substituted (3): <i>o</i>-, <i>m</i>-, <i>p</i>-ethyltoluene.<br>• Tri-substituted (3): 1,2,3-, 1,2,4-, 1,3,5-trimethylbenzene.'
            }
          ]
        },
        { type: 'cq', id: 9 },
        { type: 'cq', id: 10 },
        { type: 'cq', id: 11 }
      ]
    },
    {
      id: 'sec-gi-basics',
      pdfPage: 'PDF pp. 6–7',
      title: 'Stereoisomerism & Geometrical Isomerism Basics',
      shortTitle: 'GI & Cis–Trans',
      blocks: [
        {
          type: 'bullets',
          title: 'Geometrical Isomerism (GI) — Core Characteristics (PDF p. 6)',
          items: [
            'Arises due to <b>restricted rotation</b> around <b>C=C, C=N, N=N, cycloalkanes</b>, etc. Interconversion requires breaking the π-bond (~<b>62 kcal/mol</b>), so GI do not interconvert at room temp.',
            'GI are always <b>diastereomers</b> (non-mirror image stereoisomers) with <b>different aerial distance (<i>l</i><sub>1</sub> &ne; <i>l</i><sub>2</sub>)</b> between reference groups.',
            '<b>Physical properties:</b> <i>cis</i> usually has higher <b>dipole moment &amp; boiling point</b>; <i>trans</i> is usually <b>more stable</b> (lower steric repulsion) with higher <b>melting point</b> (better crystal packing).'
          ]
        },
        {
          type: 'drills',
          title: 'Aerial Distance Condition (PDF p. 6)',
          items: [
            { prompt: 'Compare <i>l</i><sub>1</sub> (cis) vs <i>l</i><sub>2</sub> (trans):', img: 'assets/ch03/p06_01.png', answer: 'Because <b><i>l</i><sub>1</sub> &ne; <i>l</i><sub>2</sub></b>, cis and trans are distinct, separable diastereomers with different physical properties.' }
          ]
        },
        { type: 'cq', id: 12 },
        { type: 'formula', label: 'Conditions for Geometrical Isomerism (PDF p. 7 Filled)', svg: 'iso_gi_conditions' },
        {
          type: 'drills',
          title: 'PDF p. 7 Drill — Which exhibit GI? (a)–(e)',
          items: [
            {
              prompt: 'Check restricted sites for compounds (a)–(e):<div class="img-gallery" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p07_01.png" alt="(a)" /><figcaption>(a)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p07_02.png" alt="(b)" /><figcaption>(b)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p07_04.png" alt="(c)" /><figcaption>(c)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p07_03.png" alt="(d)" /><figcaption>(d)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p07_05.png" alt="(e)" /><figcaption>(e)</figcaption></figure></div>',
              answer: '<b>All 5 compounds (a)–(e) show Geometrical Isomerism!</b> In each structure, both <i>sp</i><sup>2</sup> carbons of the C=C bond carry two different substituents.'
            }
          ]
        },
        {
          type: 'drills',
          title: 'PDF p. 7 PYQ — JEE Mains 2026, 21 Jan Shift-02',
          items: [
            {
              prompt: 'Match List-I: (A) 2-methylpropene &amp; but-1-ene · (B) <i>cis</i>- &amp; <i>trans</i>-but-2-ene · (C) 2-butanol &amp; diethyl ether · (D) but-1-ene &amp; but-2-ene.',
              answer: '<b>Answer: A-III, B-I, C-IV, D-II (2).</b><br>A = Chain (III) · B = Stereoisomers (I) · C = Functional (IV) · D = Position (II).'
            }
          ]
        },
        { type: 'cq', id: 13 }
      ]
    },
    {
      id: 'sec-ez-cip',
      pdfPage: 'PDF pp. 7–8',
      title: 'E/Z System & C.I.P. Priority Rules',
      shortTitle: 'E/Z & C.I.P. Rules',
      blocks: [
        {
          type: 'bullets',
          title: 'C.I.P. Rules (Cahn–Ingold–Prelog) — PDF pp. 7–8',
          items: [
            '<b>Rule 1 (Atomic Number):</b> Directly attached atom with higher atomic number gets higher priority (e.g., –I &gt; –Br &gt; –Cl &gt; –OH &gt; –NH<sub>2</sub> &gt; –CH<sub>3</sub> &gt; –H).',
            '<b>Rule 2 (Next Atom):</b> If first atoms tie, compare lists of next-attached atoms in decreasing atomic number until the first point of difference (e.g., –CH<sub>2</sub>OH &gt; –CH<sub>2</sub>CH<sub>3</sub>).',
            '<b>Rule 3 (Isotopes):</b> Higher mass number wins (<b>–T &gt; –D &gt; –H</b>; <sup>14</sup>C &gt; <sup>12</sup>C).',
            '<b>Rule 4 (Multiple Bonds):</b> Expand double/triple bonds into equivalent single bonds to phantom atoms (e.g., –CHO = C(O,O,H) &gt; –CH<sub>2</sub>OH = C(O,H,H); –C&equiv;CH &gt; –CH=CH<sub>2</sub>).',
            '<b>Assignment:</b> Higher priority groups (1, 1) on <b>same side = Z (Zusammen)</b>; on <b>opposite sides = E (Entgegen)</b>.'
          ]
        },
        { type: 'cq', id: 14 },
        { type: 'cq', id: 15 },
        {
          type: 'drills',
          title: 'PDF p. 8 PYQs — JEE Mains 2021 & NEET 2025',
          items: [
            {
              prompt: '<b>JEE Mains 2021:</b> Choose the correct IUPAC name:',
              img: 'assets/ch03/v_p08_2021.png',
              answer: '<b>(4) (2E)-2-Bromo-hex-2-en-4-yne.</b> Double bond gets lower locant than triple bond when tied in distance from ends (2 vs 2) &rarr; C2=C3 (ene), C4&equiv;C5 (yne), –Br (C2) &amp; –CH<sub>2</sub>... wait –C&equiv;CCH<sub>3</sub> are on opposite sides &rarr; <b>2E</b>!'
            },
            {
              prompt: '<b>NEET 2025:</b> Which can exist as cis–trans isomers? (1) Pent-1-ene (2) 2-Methylhex-2-ene (3) 1,1-Dimethylcyclopropane (4) 1,2-Dimethylcyclohexane',
              answer: '<b>(4) 1,2-Dimethylcyclohexane.</b> It has two different <i>sp</i><sup>3</sup> ring carbons each bearing two distinct groups (–H and –CH<sub>3</sub>).'
            }
          ]
        }
      ]
    },
    {
      id: 'sec-gi-cases-count',
      pdfPage: 'PDF pp. 9–11',
      title: 'Special G.I. Systems & Counting G.I.',
      shortTitle: 'Special GI & Counting',
      blocks: [
        { type: 'formula', label: 'Special G.I. Cases — Cycloalkanes, Spiro, Polyphenyl & Cycloalkenes (PDF p. 9 Filled)', svg: 'iso_gi_cases' },
        { type: 'formula', label: 'Formulas to Calculate Number of Geometrical Isomers (PDF p. 10 Filled)', svg: 'iso_gi_formulas' },
        {
          type: 'drills',
          title: 'PDF p. 10 Solved Examples',
          items: [
            { prompt: '(A) C<sub>6</sub>H<sub>5</sub>–(CH=CH)<sub>4</sub>–Cl', answer: 'Unsymmetrical, <i>n</i> = 4 &rArr; <b>2<sup>4</sup> = 16 GI</b>.' },
            { prompt: '(B) Cl–(CH=CH)<sub>4</sub>–Cl', answer: 'Symmetrical, <i>n</i> = 4 (even) &rArr; 2<sup>4−1</sup> + 2<sup>(4/2)−1</sup> = 8 + 2 = <b>10 GI</b>.' },
            { prompt: '(C) C<sub>6</sub>H<sub>5</sub>–(CH=CH)<sub>3</sub>–C<sub>6</sub>H<sub>5</sub>', answer: 'Symmetrical, <i>n</i> = 3 (odd) &rArr; 2<sup>3−1</sup> + 2<sup>(3−1)/2</sup> = 4 + 2 = <b>6 GI</b>.' }
          ]
        },
        { type: 'cq', id: 16 },
        { type: 'cq', id: 17 },
        { type: 'cq', id: 18 },
        { type: 'cq', id: 19 },
        { type: 'cq', id: 20 },
        {
          type: 'drills',
          title: 'PDF p. 11 PYQ — JEE Mains 2024, 30 Jan Shift-2',
          items: [
            {
              prompt: 'Number of geometrical isomers possible for the given structure:',
              img: 'assets/ch03/p11_01.png',
              answer: '<b>4 GI (2<sup>2</sup> = 4).</b> Count valid GI double bonds: the two terminal/internal <b>C=C bonds bearing D/H</b> and the internal unsymmetrical C=C bond show GI &mdash; wait: verify each double bond carefully! Left C=C (H, D vs C, C) = <b>YES (1)</b>; bottom-right C=C (terminal =CH<sub>2</sub>? No, monosubstituted C=C? Wait: right top C=C has D/H vs Me/C = <b>YES (1)</b>; bottom C=C is monosubstituted/unbranched terminal or same ends!). <b>2 GI sites &rArr; 2<sup>2</sup> = 4!</b>'
            }
          ]
        }
      ]
    },
    {
      id: 'sec-optical-basics',
      pdfPage: 'PDF pp. 11–14',
      title: 'Optical Isomerism, Polarimeter & Symmetry Elements',
      shortTitle: 'Optical & Symmetry',
      blocks: [
        {
          type: 'bullets',
          title: 'Chiral Carbon & Polarimeter Basics (PDF pp. 11–12)',
          items: [
            '<b>Chiral carbon (asymmetric center):</b> <i>sp</i><sup>3</sup> tetrahedral carbon attached to <b>four different groups</b>.',
            '<b>Specific rotation:</b> <code>[α] = θ / (l × c)</code>, where <i>θ</i> = observed rotation (°), <i>l</i> = tube length (<b>dm</b>), <i>c</i> = concentration (<b>g/mL</b>).',
            '<b>Dextrorotatory (+) / <i>d</i>:</b> rotates plane-polarized light (PPL) clockwise. <b>Levorotatory (−) / <i>l</i>:</b> rotates PPL anticlockwise.'
          ]
        },
        {
          type: 'drills',
          title: 'Polarimeter Apparatus (PDF p. 12)',
          items: [
            { prompt: 'Key components (1–8):', img: 'assets/ch03/p12_02.png', answer: '<b>1</b> Light source → <b>2</b> Unpolarized light → <b>3</b> Nicol prism (polarizer) → <b>4</b> PPL → <b>5</b> Sample tube (length <i>l</i> dm) → <b>6</b> Optically active solution (<i>c</i> g/mL) → <b>7</b> Analyzer → <b>8</b> Observer.' }
          ]
        },
        { type: 'cq', id: 22 },
        { type: 'cq', id: 23 },
        {
          type: 'drills',
          title: 'PDF p. 12 Drill — Specific Rotation Calculation',
          items: [
            { prompt: '<i>l</i> = 2 dm, <i>c</i> = 20 g / 100 mL = 0.20 g/mL, θ = +24°. Find [α]:', answer: '[α] = +24 / (2 × 0.20) = <b>+60° (3)</b>.' }
          ]
        },
        { type: 'formula', label: 'Symmetry Elements — POS, COS, AAOS & Optical Activity (PDF pp. 13–14 Filled)', svg: 'iso_optical_elements' },
        { type: 'cq', id: 24 },
        {
          type: 'drills',
          title: 'PDF p. 13 Drill — Which compound has BOTH POS and COS?',
          items: [
            {
              prompt: 'Inspect cyclobutane derivatives (1)–(4):',
              img: 'assets/ch03/v_p13_pos_cos.png',
              answer: '<b>(4) <i>trans</i>-1,3-dimethylcyclobutane</b> (1-wedge, 3-dash) possesses <b>both POS</b> (vertical plane through C1–C3) and <b>COS</b> (inversion center at center of ring)!<br><i>Also check (2)</i>: diagonal opposite Cl(dash)/Cl(dash) and Me(wedge)/Me(wedge) — NOT inversion! Only <b>(4)</b> has both POS &amp; COS.'
            }
          ]
        },
        {
          type: 'drills',
          title: 'PDF p. 14 PYQ — JEE Mains 2026, 21 Jan Shift-01',
          items: [
            {
              prompt: 'Correct statements: A. Propanal &amp; propanone are FI · B. Ethoxyethane &amp; methoxypropane are metamers · C. But-2-ene shows optical isomerism · D. But-1-ene &amp; but-2-ene are FI · E. Pentane &amp; 2,2-dimethylpropane are CI.',
              answer: '<b>Answer: A, B and E only (2).</b> C is false (but-2-ene shows <i>geometrical</i>, not optical isomerism); D is false (they are <i>position</i> isomers).'
            }
          ]
        },
        { type: 'cq', id: 25 },
        { type: 'cq', id: 26 },
        { type: 'cq', id: 27 }
      ]
    },
    {
      id: 'sec-rs-relations',
      pdfPage: 'PDF pp. 15–17',
      title: 'R/S Configuration, Enantiomers, Diastereomers & Meso',
      shortTitle: 'R/S & Relations',
      blocks: [
        { type: 'formula', label: 'C.I.P. R/S Configuration Rules — Fischer & Wedge–Dash (PDF p. 15 Filled)', svg: 'iso_rs_rules' },
        { type: 'cq', id: 28 },
        { type: 'cq', id: 29 },
        { type: 'cq', id: 30 },
        {
          type: 'table',
          title: 'Enantiomers vs Diastereomers vs Meso vs Racemic Mixture (PDF p. 16)',
          headers: ['Term', 'Mirror Image?', 'Physical Props.', 'Optical Activity / Separation'],
          rows: [
            ['<b>Enantiomers</b>', 'Non-superimposable <b>YES</b>', '<b>Identical</b> (MP, BP, sol.)', 'Equal &amp; opposite PPL · Need chiral agent to separate'],
            ['<b>Diastereomers</b>', '<b>NO</b> (non-mirror)', '<b>Different</b> (MP, BP, sol.)', 'Separable by fractional distillation / chromatography'],
            ['<b>Meso Compound</b>', 'Superimposable mirror (<b>identical</b>)', 'Single achiral compound', 'Inactive due to <b>internal compensation</b> (has POS/COS)'],
            ['<b>Racemic Mixture (±)</b>', '50:50 mix of <i>d</i> &amp; <i>l</i>', 'Usually differs from pure', 'Inactive due to <b>external compensation</b> · Resolvable']
          ]
        },
        {
          type: 'drills',
          title: 'PDF p. 17 Drills — Enantiomers, Diastereomers, Identical & Meso',
          items: [
            {
              prompt: '<b>JEE Mains 2026, 4 Apr S2:</b> Relationship between the two structures:',
              img: 'assets/ch03/v_p17_2026_pair.png',
              answer: 'Compute R/S: Br(1), Cl(2), Et/Me... Left &amp; right are <b>mirror images</b> that are non-superimposable &rarr; <b>Enantiomers (1)</b>.'
            },
            {
              prompt: 'Relation between (a) and (b) cyclopentane derivatives:',
              img: 'assets/ch03/v_p17_ab_pair.png',
              answer: '<b>(2) Diastereomers.</b> Top Cl flips (wedge &rarr; dash) while bottom two Cl stay wedge &rarr; not mirror images!'
            },
            {
              prompt: 'Which pair is a pair of <b>enantiomers</b>? (1)–(4)',
              img: 'assets/ch03/v_p17_enantiomers.png',
              answer: '<b>(2) <i>trans</i>-1,3-dimethylcyclopentane pair</b> — exact non-superimposable mirror images (no POS/COS).<br><i>Check others:</i> (1) flipped/same when rotated, (3) <i>cis</i>-1,2-dimethylcyclohexane is meso (superimposable), (4) diastereomers.'
            },
            {
              prompt: 'Which compounds are <b>meso forms</b>? (1, 2, 3)',
              img: 'assets/ch03/p17_03.png',
              answer: '<b>(4) 2 and 3.</b> (1) is unsymmetrical (CH<sub>3</sub> vs C<sub>2</sub>H<sub>5</sub>); (2) has COS (2R,3S-dichlorobutane); (3) <i>cis</i>-1,3-dimethylcyclohexane has POS.'
            }
          ]
        },
        { type: 'cq', id: 31 },
        { type: 'cq', id: 32 },
        { type: 'cq', id: 33 }
      ]
    },
    {
      id: 'sec-resolution-dl-count',
      pdfPage: 'PDF pp. 18–21',
      title: 'Resolution, D/L, Erythro/Threo & Counting Stereoisomers',
      shortTitle: 'D/L, Erythro & Counting SI',
      blocks: [
        {
          type: 'bullets',
          title: 'Resolution, D/L & Erythro/Threo (PDF pp. 18–19)',
          items: [
            '<b>Resolution:</b> Separation of a racemic mixture (±) into pure <i>d</i> and <i>l</i> enantiomers (e.g., via diastereomeric salt formation with an optically active base/acid). Only <b>optically active / chiral</b> pairs are resolvable — <b>meso compounds are non-resolvable</b>.',
            '<b>D/L System:</b> Highest-priority oxidized group (–CHO / –COOH) on <b>top</b>, carbon chain vertical. Look at the <b>bottom-most chiral carbon</b>: –OH/–NH<sub>2</sub> on <b>right = D</b>; on <b>left = L</b>.',
            '<b>Erythro / Threo:</b> In Fischer with 2 chiral carbons, identical groups on <b>same side = Erythro</b>; on <b>opposite sides = Threo</b>.'
          ]
        },
        { type: 'cq', id: 34 },
        {
          type: 'drills',
          title: 'PDF p. 18 Drill — Resolvable vs Non-Resolvable',
          items: [
            {
              prompt: '(1) 2-deuteriopropanoic acid vs (2) <i>meso</i>-2,3-butanediol:<div class="img-gallery pair" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p18_02.png" alt="(1)" /><figcaption>(1)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p18_03.png" alt="(2)" /><figcaption>(2)</figcaption></figure></div>',
              answer: '<b>(1) Resolvable</b> (1 chiral C, exists as chiral enantiomers). <b>(2) Non-resolvable</b> (meso compound with POS — optically inactive single species!).'
            }
          ]
        },
        { type: 'cq', id: 35 },
        { type: 'cq', id: 36 },
        { type: 'formula', label: 'Formulas to Calculate Total Stereoisomers (PDF pp. 19–20 Filled)', svg: 'iso_si_formulas' },
        { type: 'cq', id: 37 },
        {
          type: 'drills',
          title: 'PDF p. 20 PYQs — IIT-JEE 2009 & NEET 2025',
          items: [
            {
              prompt: '<b>IIT-JEE 2009:</b> Total cyclic structural + stereoisomers of <b>C<sub>5</sub>H<sub>10</sub></b>:',
              answer: '<b>7 total isomers:</b><br>• Cyclopentane (1)<br>• Methylcyclobutane (1)<br>• Ethylcyclopropane (1)<br>• 1,1-Dimethylcyclopropane (1)<br>• 1,2-Dimethylcyclopropane: <i>cis</i> (meso, 1) + <i>trans</i> (<i>d,l</i> pair, 2) = 3!<br>Total = 1 + 1 + 1 + 1 + 3 = <b>7</b>.'
            },
            {
              prompt: '<b>NEET 2025:</b> Total possible isomers (structural + stereoisomers) of cyclic ethers with formula <b>C<sub>4</sub>H<sub>8</sub>O</b>:',
              answer: '<b>10 isomers (3).</b><br>• 5-ring: THF (1)<br>• 4-ring: 2-Me-oxetane (chiral, 2) + 3-Me-oxetane (1) = 3<br>• 3-ring: 2-Et-oxirane (chiral, 2) + 2,2-Me<sub>2</sub>-oxirane (1) + 2,3-Me<sub>2</sub>-oxirane (<i>cis</i> meso 1 + <i>trans d,l</i> 2 = 3) = 6<br>Total = 1 + 3 + 6 = <b>10</b>!'
            }
          ]
        },
        { type: 'cq', id: 38 },
        { type: 'cq', id: 39 },
        { type: 'cq', id: 40 }
      ]
    },
    {
      id: 'sec-conformations',
      pdfPage: 'PDF pp. 21–24',
      title: 'Conformational Isomerism — Ethane & n-Butane',
      shortTitle: 'Ethane & Butane',
      blocks: [
        {
          type: 'bullets',
          title: 'Core Points (PDF pp. 21–22)',
          items: [
            'Arises due to free rotation around <b>C–C σ-bond</b> (low rotational barrier ~3 kcal/mol in ethane &rarr; interconvertible at room temp).',
            '<b>Infinite conformers</b> possible; methane has <b>zero conformers</b>; bond angles &amp; bond lengths remain <b>unchanged</b>.',
            '<b>Torsional strain:</b> repulsion between bonding electron pairs of adjacent C–H bonds (zero in staggered, max in eclipsed).',
            '<b>van der Waals (steric) strain:</b> repulsion between bulky groups (e.g., –CH<sub>3</sub> / –CH<sub>3</sub>) when close.'
          ]
        },
        { type: 'cq', id: 41 },
        { type: 'cq', id: 42 },
        { type: 'formula', label: 'Potential Energy Diagram — Rotation of n-Butane (PDF p. 23 Filled)', svg: 'iso_butane_energy' },
        {
          type: 'op',
          title: 'Gauche Effect Exception (PDF p. 23)',
          html: 'Normally <b>Anti &gt; Gauche</b>. <b>Exception — Gauche &gt; Anti</b> when intramolecular <b>H-bonding</b> or favorable dipole/hyperconjugation occurs (e.g., <b>ethylene glycol HOCH<sub>2</sub>CH<sub>2</sub>OH</b>, 2-fluoroethanol, 2-aminoethanol, 2-chloroethanol, 1,2-difluoroethane).'
        },
        { type: 'cq', id: 43 },
        {
          type: 'drills',
          title: 'PDF p. 24 PYQs — Newman Projections',
          items: [
            {
              prompt: '<b>JEE Mains 2026, 24 Jan S2:</b> (X) Fully eclipsed vs (Y) Anti conformer of <i>n</i>-butane:<div class="img-gallery pair" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch03/v_p24_x.png" alt="(X)" /><figcaption>(X)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/v_p24_y.png" alt="(Y)" /><figcaption>(Y)</figcaption></figure></div>',
              answer: '<b>(1) Both Statement I and II are true.</b> (X) has θ = 0° (maximum torsional + steric strain = least stable); rotating to (Y) θ = 180° (anti) minimizes torsional &amp; steric strain = most stable!'
            },
            {
              prompt: '<b>IIT-JEE 2010:</b> In the Newman projection of <b>2,2-dimethylbutane</b>, X and Y are:',
              img: 'assets/ch03/v_p24_newman_2010.png',
              answer: '<b>(2) H and C<sub>2</sub>H<sub>5</sub></b> (or (3) C<sub>2</sub>H<sub>5</sub> and H depending on C2/C3 view). Front C is <code>–C(CH₃)₂(C₂H₅)</code> (two Me shown, so front = <b>C<sub>2</sub>H<sub>5</sub></b> or back = <b>H</b>). Wait: checking standard 2,2-dimethylbutane C2–C3 bond — front C has 2 Me + Et, back C has 3 H; looking at solid-front lines vs back lines, <b>(2) H and C<sub>2</sub>H<sub>5</sub></b> matches back H &amp; front Et!'
            },
            {
              prompt: '<b>JEE Main 2023:</b> Which conformation is the <b>most stable</b>?',
              img: 'assets/ch03/v_p24_most_stable_2023.png',
              answer: '<b>(1) Anti conformation</b> (two Me groups at 180° dihedral angle — zero torsional strain &amp; zero steric clash!).'
            }
          ]
        }
      ]
    },
    {
      id: 'sec-cyclohexane',
      pdfPage: 'PDF p. 25',
      title: 'Conformational Isomerism in Cyclohexane',
      shortTitle: 'Cyclohexane Chair',
      blocks: [
        { type: 'formula', label: 'Cyclohexane Chair Flip & Stability Order (PDF p. 25 Filled)', svg: 'iso_cyclohexane_chair' },
        {
          type: 'bullets',
          title: 'Key Chair Conformation Facts (PDF p. 25)',
          items: [
            '<b>Chair</b> has all C–C–C angles ≈ <b>109.5°</b> (zero angle strain) and all adjacent C–H bonds <b>staggered</b> (zero torsional strain).',
            'Each carbon has <b>1 axial (vertical)</b> and <b>1 equatorial (slanted)</b> bond. Upon <b>ring flipping</b>, every axial becomes equatorial and vice versa (<i>cis/trans</i> stays unchanged!).',
            'Bulky groups (especially <b>–<i>t</i>-Bu</b>) strongly prefer the <b>equatorial position</b> to avoid severe <b>1,3-diaxial steric repulsion</b>.'
          ]
        },
        { type: 'cq', id: 44 }
      ]
    }
  ],
  conceptQuestions: [
    {
      id: 1, tag: 'Chain Isomerism',
      question: 'Which of the following pairs of compounds are <b>chain isomers</b>?',
      options: [
        { text: '<i>n</i>-Butyl alcohol and <i>s</i>-butyl alcohol' },
        { text: 'Isobutyl alcohol and <i>t</i>-butyl alcohol' },
        { text: '<i>s</i>-Butyl alcohol and <i>t</i>-butyl alcohol' },
        { text: '<i>n</i>-Propyl alcohol and isopropyl alcohol' }
      ],
      answer: 2,
      explanation: '<b><i>s</i>-Butyl alcohol</b> (butan-2-ol, <b>4C parent chain</b>) and <b><i>t</i>-butyl alcohol</b> (2-methylpropan-2-ol, <b>3C parent chain</b>) differ in parent chain length. All other pairs have identical parent chain lengths (position isomers).'
    },
    {
      id: 2, tag: 'JEE Mains 2015',
      question: 'Which of the following pairs of compounds are <b>positional isomers</b>?',
      options: [
        { img: 'assets/ch03/p02_01.png' },
        { img: 'assets/ch03/p02_02.png' },
        { img: 'assets/ch03/p02_03.png' },
        { img: 'assets/ch03/p02_04.png' }
      ],
      answer: 2,
      explanation: '<b>(3) Pentan-2-one and pentan-3-one</b> share the exact same ketone FG and 5-carbon chain, differing only in the position of the <code>C=O</code> group. (1), (2), and (4) are aldehyde–ketone functional isomers.'
    },
    {
      id: 3, tag: 'NEET 2021',
      question: 'The compound which shows <b>metamerism</b> is:',
      options: [
        { text: 'C<sub>3</sub>H<sub>8</sub>O' },
        { text: 'C<sub>3</sub>H<sub>6</sub>O' },
        { text: 'C<sub>4</sub>H<sub>10</sub>O' },
        { text: 'C<sub>5</sub>H<sub>12</sub>' }
      ],
      answer: 2,
      explanation: '<b>C<sub>4</sub>H<sub>10</sub>O</b> forms ether metamers: methoxypropane (CH<sub>3</sub>–O–C<sub>3</sub>H<sub>7</sub>) and ethoxyethane (C<sub>2</sub>H<sub>5</sub>–O–C<sub>2</sub>H<sub>5</sub>).'
    },
    {
      id: 4, tag: 'JEE Mains 2025',
      question: 'Given below are two statements:<br><b>Statement (I):</b> Methylcyclopentane and hex-3-ene are isomeric compounds.<br><b>Statement (II):</b> Butan-1-amine and <i>N</i>-ethylpropan-1-amine are functional group isomers.<br>Choose the correct answer:',
      img: 'assets/ch03/v_p03_cq4_stmts.png',
      lockOptionOrder: true,
      options: [
        { text: 'Statement I is true, but Statement II is false.' },
        { text: 'Both Statement I and Statement II are true.' },
        { text: 'Statement I is false, but Statement II is true.' },
        { text: 'Both Statement I and Statement II are false.' }
      ],
      answer: 0,
      explanation: '<b>Statement I is true:</b> Methylcyclopentane (C<sub>6</sub>H<sub>12</sub>) and hex-3-ene (C<sub>6</sub>H<sub>12</sub>) are ring-chain isomers.<br><b>Statement II is false:</b> Butan-1-amine has 4 carbons (C<sub>4</sub>H<sub>11</sub>N) while <i>N</i>-ethylpropan-1-amine has 5 carbons (C<sub>5</sub>H<sub>13</sub>N) — different formulas!'
    },
    {
      id: 5, tag: 'JEE Mains 2024',
      question: 'Match List-I with List-II:<table class="mini-table"><tr><th>List-I (Pair)</th><th>List-II (Isomerism)</th></tr><tr><td>(A) <i>n</i>-propanol and isopropanol</td><td>(I) Metamerism</td></tr><tr><td>(B) Methoxypropane and ethoxyethane</td><td>(II) Chain Isomerism</td></tr><tr><td>(C) Propanone and propanal</td><td>(III) Position Isomerism</td></tr><tr><td>(D) Neopentane and isopentane</td><td>(IV) Functional Isomerism</td></tr></table>',
      options: [
        { text: '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)' },
        { text: '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)' },
        { text: '(A)-(I), (B)-(III), (C)-(IV), (D)-(II)' },
        { text: '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)' }
      ],
      answer: 3,
      explanation: 'A-III (Position) · B-I (Metamerism) · C-IV (Functional) · D-II (Chain).'
    },
    {
      id: 6, tag: 'NCERT Exemplar',
      question: 'In which of the following is <b>functional group isomerism NOT possible</b>?',
      options: [
        { text: 'Alcohols' },
        { text: 'Aldehydes' },
        { text: 'Alkyl halides' },
        { text: 'Cyanides' }
      ],
      answer: 2,
      explanation: '<b>Alkyl halides (R–X)</b> cannot form a different functional group with the same molecular formula. Alcohols &harr; ethers, aldehydes &harr; ketones, cyanides &harr; isocyanides.'
    },
    {
      id: 7, tag: 'NEET 2016',
      question: 'Which among the given molecules can exhibit <b>tautomerism</b>?',
      img: 'assets/ch03/p04_01.png',
      options: [
        { text: 'III only' },
        { text: 'Both I and III' },
        { text: 'Both I and II' },
        { text: 'Both II and III' }
      ],
      answer: 0,
      explanation: 'By <b>Bredt’s rule</b>, a double bond cannot form at a bridgehead carbon of a small bicyclic ring. <b>I</b> has only bridgehead α-C; <b>II</b> has bridgehead + quaternary CPh<sub>2</sub> (0 α-H); only <b>III</b> has a free α-CH<sub>2</sub>!'
    },
    {
      id: 8, tag: 'Ring-Chain Isomerism',
      question: 'Cyclobutane and but-2-ene are examples of:',
      options: [
        { text: 'Position isomerism' },
        { text: 'Ring-chain isomerism' },
        { text: 'Metamerism' },
        { text: 'None of these' }
      ],
      answer: 1,
      explanation: 'Both have molecular formula <b>C<sub>4</sub>H<sub>8</sub> (DU = 1)</b>; one is cyclic and the other is open-chain &rarr; <b>ring-chain isomers</b>.'
    },
    {
      id: 9, tag: 'JEE Mains 2024',
      question: 'The number of different <b>chain isomers for C<sub>7</sub>H<sub>16</sub></b> is:',
      options: [
        { text: '7' },
        { text: '8' },
        { text: '9' },
        { text: '10' }
      ],
      answer: 2,
      explanation: 'Using the alkane formula <b>2<sup>n−4</sup> + 1</b> (for n = 4..7): 2<sup>3</sup> + 1 = <b>9 chain isomers</b>.'
    },
    {
      id: 10, tag: 'AIPMT 2004',
      question: 'The molecular formula of diphenylmethane is C<sub>13</sub>H<sub>12</sub>. How many <b>structural isomers</b> are possible when one hydrogen is replaced by a chlorine atom?',
      img: 'assets/ch03/p05_01.png',
      options: [
        { text: '4' },
        { text: '8' },
        { text: '7' },
        { text: '6' }
      ],
      answer: 0,
      explanation: 'Both phenyl rings are equivalent by symmetry: <b><i>o</i>-Cl, <i>m</i>-Cl, <i>p</i>-Cl</b> (3 ring positions) + the bridging <b>–CH(Cl)–</b> (1 benzylic position) = <b>4 structural isomers</b>.'
    },
    {
      id: 11, tag: 'AIPMT 1995',
      question: 'The number of possible <b>aromatic isomers</b> of the compound with molecular formula <b>C<sub>7</sub>H<sub>8</sub>O</b> is:',
      options: [
        { text: '3' },
        { text: '5' },
        { text: '7' },
        { text: '9' }
      ],
      answer: 1,
      explanation: '<b>5 isomers:</b> <i>o</i>-cresol, <i>m</i>-cresol, <i>p</i>-cresol (3 phenols) + benzyl alcohol (1) + anisole (1 ether).'
    },
    {
      id: 12, tag: 'AIPMT 2005',
      question: 'Which one of the following pairs represents <b>stereoisomerism</b>?',
      options: [
        { text: 'Structural isomerism and Geometrical isomerism' },
        { text: 'Optical isomerism and Geometrical isomerism' },
        { text: 'Chain isomerism and Rotational isomerism' },
        { text: 'Linkage isomerism and Geometrical isomerism' }
      ],
      answer: 1,
      explanation: 'Configurational stereoisomerism consists of <b>geometrical isomerism</b> and <b>optical isomerism</b>.'
    },
    {
      id: 13, tag: 'AIPMT 2009',
      question: 'Which of the following compounds will exhibit <b>cis–trans (geometrical) isomerism</b>?',
      options: [
        { text: '1-Butanol' },
        { text: '2-Butene' },
        { text: '2-Butanol' },
        { text: '2-Butyne' }
      ],
      answer: 1,
      explanation: '<b>2-Butene (CH<sub>3</sub>–CH=CH–CH<sub>3</sub>)</b> has restricted C=C rotation with two distinct groups (–CH<sub>3</sub> and –H) on each alkene carbon.'
    },
    {
      id: 14, tag: 'JEE Mains 2024',
      question: 'Which one of the following will show <b>geometrical isomerism</b>?',
      options: [
        { img: 'assets/ch03/p08_01.png' },
        { img: 'assets/ch03/p08_02.png' },
        { img: 'assets/ch03/p08_04.png' },
        { img: 'assets/ch03/p08_03.png' }
      ],
      answer: 2,
      explanation: 'In <b>(3)</b>, the exocyclic double bond carries <code>–H</code> and <code>–Br</code> on one end and an <b>asymmetric ring</b> (Br at C3, so clockwise and anticlockwise paths differ!) on the other end &rarr; shows geometrical isomerism! In (1), (2), and (4), at least one double-bond carbon has two identical groups/paths.'
    },
    {
      id: 15, tag: 'E/Z Naming',
      question: 'The correct stereochemical name of the given dienoate is:',
      img: 'assets/ch03/p08_05.png',
      options: [
        { text: 'Methyl-2-methylhepta (2E, 5E) dienoate' },
        { text: 'Methyl-2-methylhepta (2Z, 5Z) dienoate' },
        { text: 'Methyl-2-methylhepta (2E, 5Z) dienoate' },
        { text: 'Methyl-2-methylhepta (2Z, 5E) dienoate' }
      ],
      answer: 3,
      explanation: 'At C2=C3: higher priority <code>–COOCH₃</code> &amp; <code>–CH₂CH=CHCH₃</code> are on the <b>same side (2Z)</b>. At C5=C6: <code>–CH₂...</code> &amp; <code>–CH₃</code> are on <b>opposite sides (5E)</b>.'
    },
    {
      id: 16, tag: 'AIPMT 2001',
      question: 'The number of geometrical isomers for the compound with molecular formula <b>C<sub>2</sub>BrClFI</b> is:',
      options: [
        { text: '3' },
        { text: '4' },
        { text: '5' },
        { text: '6' }
      ],
      answer: 3,
      explanation: '3 positional isomers (geminal pairs: [Br,Cl], [Br,F], [Br,I]) × 2 geometrical (E/Z) forms each = <b>6 isomers</b>.'
    },
    {
      id: 17, tag: 'Counting GI',
      question: 'Predict the number of <b>geometrical isomers</b> for 2,4-dimethylpent-2-ene:',
      options: [
        { text: '0' },
        { text: '2' },
        { text: '4' },
        { text: '6' }
      ],
      answer: 0,
      explanation: '<b>(CH<sub>3</sub>)<sub>2</sub>C=CH–CH(CH<sub>3</sub>)<sub>2</sub></b> has <b>two identical –CH<sub>3</sub> groups</b> on C2 &rarr; <b>0 GI</b>!'
    },
    {
      id: 18, tag: 'JEE Mains 2025',
      question: 'The <b>incorrect statements</b> regarding geometrical isomerism are:<br>(A) Propene shows GI.<br>(B) Trans isomer has identical groups on opposite sides.<br>(C) Cis-but-2-ene has higher dipole moment than trans.<br>(D) 2-Methylbut-2-ene shows two GI.<br>(E) Trans-isomer has lower melting point than cis isomer.',
      options: [
        { text: '(A) and (E) Only' },
        { text: '(B) and (C) Only' },
        { text: '(C), (D) and (E) Only' },
        { text: '(A), (D) and (E) Only' }
      ],
      answer: 3,
      explanation: '<b>(A) Incorrect:</b> Propene has two H on C1. <b>(D) Incorrect:</b> 2-methylbut-2-ene has two Me on C2. <b>(E) Incorrect:</b> Symmetrical <i>trans</i> packs better &rarr; <b>higher MP</b> than <i>cis</i>!'
    },
    {
      id: 19, tag: 'JEE Mains 2024',
      question: '<b>Assertion (A):</b> Cis form of alkene is found to be more polar than the trans form.<br><b>Reason (R):</b> Dipole moment of trans isomer of 2-butene is zero.',
      lockOptionOrder: true,
      options: [
        { text: 'Both (A) and (R) are true but (R) is NOT the correct explanation of (A).' },
        { text: '(A) is true but (R) is false.' },
        { text: 'Both (A) and (R) are true and (R) is the correct explanation of (A).' },
        { text: '(A) is false but (R) is true.' }
      ],
      answer: 0,
      explanation: 'Both statements are true, but μ(trans-2-butene) = 0 is a specific symmetrical example — not the general reason for all cis alkenes being more polar (e.g., unsymmetrical trans alkenes have μ ≠ 0).'
    },
    {
      id: 20, tag: 'JEE Mains 2024',
      question: 'The <b>incorrect statement</b> regarding the geometrical isomers of 2-butene is:',
      options: [
        { text: '<i>cis</i>-2-butene and <i>trans</i>-2-butene are not interconvertible at room temperature.' },
        { text: '<i>cis</i>-2-butene has less dipole moment than <i>trans</i>-2-butene.' },
        { text: '<i>trans</i>-2-butene is more stable than <i>cis</i>-2-butene.' },
        { text: '<i>cis</i>-2-butene and <i>trans</i>-2-butene are stereoisomers.' }
      ],
      answer: 1,
      explanation: '<b><i>cis</i>-2-butene (μ ≈ 0.33 D)</b> has a <b>HIGHER dipole moment</b> than <i>trans</i>-2-butene (<b>μ = 0</b>, vectors cancel!).'
    },
    {
      id: 22, tag: 'JEE Mains 2024 (PDF #22)',
      question: 'Total number of compounds with <b>chiral carbon atoms</b> from the following is:<br>• 2-Methylcyclohexanone &nbsp;• Cyclopentane-1,3-dione<br>• CH<sub>3</sub>CH<sub>2</sub>CH(NO<sub>2</sub>)COOH &nbsp;• CH<sub>3</sub>CH<sub>2</sub>CHBrCH<sub>2</sub>CH<sub>3</sub><br>• CH<sub>3</sub>CH(I)CH<sub>2</sub>NO<sub>2</sub> &nbsp;• CH<sub>3</sub>CH<sub>2</sub>CH(OH)CH<sub>2</sub>OH<br>• CH<sub>3</sub>CH(I)CH(I)C<sub>2</sub>H<sub>5</sub>',
      img: 'assets/ch03/p12_01.png',
      options: [
        { text: '4' },
        { text: '5' },
        { text: '6' },
        { text: '3' }
      ],
      answer: 1,
      explanation: '<b>5 chiral compounds:</b> (1) 2-methylcyclohexanone, (3) 2-nitrobutanoic acid, (5) 2-iodo-1-nitropropane, (6) butane-1,2-diol, (7) 2,3-diiodopentane.<br><i>Achiral:</i> cyclopentane-1,3-dione and 3-bromopentane (two identical Et groups).'
    },
    {
      id: 23, tag: 'Specific Rotation',
      question: 'A solution of a compound (30 g / 100 mL) has measured rotation +15° in a 2 dm tube. Its <b>specific rotation</b> is:',
      options: [
        { text: '+50°' },
        { text: '+25°' },
        { text: '+15°' },
        { text: '+7.5°' }
      ],
      answer: 1,
      explanation: '<code>[α] = θ / (l × c) = +15 / (2 × 0.30) = +25°</code>.'
    },
    {
      id: 24, tag: 'Plane of Symmetry',
      question: 'Which of the following has <b>NO plane of symmetry (POS)</b>?',
      options: [
        { img: 'assets/ch03/p13_01.png' },
        { img: 'assets/ch03/p13_02.png' },
        { img: 'assets/ch03/p13_03.png' },
        { img: 'assets/ch03/p13_04.png' }
      ],
      answer: 3,
      explanation: '<b>(4) CHBrFI</b> (4 different groups on one tetrahedral carbon) is chiral and has NO POS. (1) <i>trans</i>-2-butene (molecular plane), (2) <i>meso</i>-2,3-dichlorobutane (horizontal plane), (3) benzene (multiple planes).'
    },
    {
      id: 25, tag: 'AIPMT 2012',
      question: 'Which of the following acids does <b>NOT exhibit optical isomerism</b>?',
      options: [
        { text: 'Lactic acid' },
        { text: 'Tartaric acid' },
        { text: 'Maleic acid' },
        { text: 'α-Amino acids' }
      ],
      answer: 2,
      explanation: '<b>Maleic acid (<i>cis</i>-HOOC–CH=CH–COOH)</b> is planar with a POS &rarr; exhibits <i>geometrical</i>, NOT optical isomerism!'
    },
    {
      id: 26, tag: 'AIPMT 2006',
      question: 'Which of the following is <b>NOT chiral</b>?',
      options: [
        { text: '2-Butanol' },
        { text: '2,3-Dibromopentane' },
        { text: '3-Bromopentane' },
        { text: '2-Hydroxypropanoic acid' }
      ],
      answer: 2,
      explanation: '<b>3-Bromopentane (Et–CHBr–Et)</b> has two identical ethyl groups on C3 &rarr; achiral!'
    },
    {
      id: 27, tag: 'AIPMT 2002',
      question: 'Which of the following compounds exhibits <b>stereoisomerism</b>?',
      options: [
        { text: '2-Methylbutene-1' },
        { text: '3-Methylbutyne-1' },
        { text: '3-Methylbutanoic acid' },
        { text: '2-Methylbutanoic acid' }
      ],
      answer: 3,
      explanation: '<b>2-Methylbutanoic acid (CH<sub>3</sub>CH<sub>2</sub>CH(CH<sub>3</sub>)COOH)</b> contains a chiral carbon (C2) &rarr; optical stereoisomers!'
    },
    {
      id: 28, tag: 'C.I.P. Priority',
      question: 'The priority order of groups <b>–OH, –COOH, –CHO, –OCH<sub>3</sub></b> attached to a chiral carbon is:',
      options: [
        { text: '–OH &gt; –COOH &gt; –CHO &gt; –OCH<sub>3</sub>' },
        { text: '–OCH<sub>3</sub> &gt; –OH &gt; –CHO &gt; –COOH' },
        { text: '–OCH<sub>3</sub> &gt; –OH &gt; –COOH &gt; –CHO' },
        { text: '–OCH<sub>3</sub> &gt; –COOH &gt; –CHO &gt; –OH' }
      ],
      answer: 2,
      explanation: 'First compare O vs C: <b>–OCH<sub>3</sub> [O(C)] &gt; –OH [O(H)]</b>. Next compare C(O,O,O) vs C(O,O,H): <b>–COOH &gt; –CHO</b>.'
    },
    {
      id: 29, tag: 'JEE Mains 2016',
      question: 'The <b>absolute configuration</b> of the given molecule is:',
      img: 'assets/ch03/p15_01.png',
      options: [
        { text: '(2R, 3S)' },
        { text: '(2S, 3R)' },
        { text: '(2S, 3S)' },
        { text: '(2R, 3R)' }
      ],
      answer: 1,
      explanation: '<b>C2:</b> –OH (1) &gt; –CHClCH<sub>3</sub> (2, Cl beats O!) &gt; –CO<sub>2</sub>H (3) &gt; H (4, horiz) &rarr; CW flipped = <b>2S</b>.<br><b>C3:</b> –Cl (1) &gt; –CH(OH)CO<sub>2</sub>H (2) &gt; –CH<sub>3</sub> (3) &gt; H (4, horiz) &rarr; ACW flipped = <b>3R</b>.'
    },
    {
      id: 30, tag: 'R/S Wedge-Dash',
      question: 'The structure of <b>(S)-2-fluorobutane</b> is best represented by:',
      options: [
        { img: 'assets/ch03/p16_01.png' },
        { img: 'assets/ch03/p16_02.png' },
        { img: 'assets/ch03/p16_03.png' },
        { img: 'assets/ch03/p16_04.png' }
      ],
      answer: 2,
      explanation: 'In <b>(2)</b>, swapping H(in-plane) with Me(dash) gives F(1) &rarr; Et(2) &rarr; Me(3) ACW, flipped = <b>R</b>. Therefore its mirror swap <b>(3)</b> is <b>(S)-2-fluorobutane</b>!'
    },
    {
      id: 31, tag: 'Fischer Comparison',
      question: 'The two compounds given below are:',
      img: 'assets/ch03/p17_02.png',
      options: [
        { text: 'Enantiomers' },
        { text: 'Identical' },
        { text: 'Optically inactive' },
        { text: 'Diastereomers' }
      ],
      answer: 3,
      explanation: 'Left = <b>(Br-C: S, Cl-C: R)</b>. Right = <b>(Br-C: S, Cl-C: S)</b>. One stereocenter matches and one inverts &rarr; <b>Diastereomers</b>!'
    },
    {
      id: 32, tag: 'Meso Properties',
      question: 'Which of the following statements for a <b>meso compound</b> is <b>INCORRECT</b>?',
      options: [
        { text: 'It has either a plane or a point of symmetry.' },
        { text: 'It has at least one pair of similar stereocenters.' },
        { text: 'The meso compound is achiral.' },
        { text: 'The meso compound is formed when equal amounts of two enantiomers are mixed.' }
      ],
      answer: 3,
      explanation: 'Mixing equal amounts of two enantiomers forms a <b>racemic mixture</b> (external compensation), NOT a meso compound (single achiral molecule, internal compensation)!'
    },
    {
      id: 33, tag: 'Meso Condition',
      question: 'Among the following, which one can have a <b>meso form</b>?',
      options: [
        { text: 'CH<sub>3</sub>CH(OH)CH(Cl)C<sub>2</sub>H<sub>5</sub>' },
        { text: 'CH<sub>3</sub>CH(OH)CH(OH)CH<sub>3</sub>' },
        { text: 'C<sub>2</sub>H<sub>5</sub>CH(OH)CH(OH)CH<sub>3</sub>' },
        { text: 'HOCH<sub>2</sub>CH(Cl)CH<sub>3</sub>' }
      ],
      answer: 1,
      explanation: '<b>Butane-2,3-diol (CH<sub>3</sub>CH(OH)CH(OH)CH<sub>3</sub>)</b> is symmetrical with two identical chiral carbons &rarr; forms a meso isomer!'
    },
    {
      id: 34, tag: 'Resolution',
      question: 'The separation of a racemic mixture into pure enantiomers is termed as:',
      options: [
        { text: 'Racemization' },
        { text: 'Isomerization' },
        { text: 'Resolution' },
        { text: 'Equilibration' }
      ],
      answer: 2,
      explanation: '<b>Resolution</b> separates a 50:50 racemic mixture into pure <i>d</i> and <i>l</i> enantiomers.'
    },
    {
      id: 35, tag: 'JEE Mains 2025',
      question: 'Identify the number of structure(s) from the following which can be correlated to <b>D-glyceraldehyde</b>:',
      img: 'assets/ch03/p18_01.png',
      options: [
        { text: 'Two' },
        { text: 'Four' },
        { text: 'One' },
        { text: 'Three' }
      ],
      answer: 3,
      explanation: 'With <b>–CHO on top</b>, check the bottom-most chiral C: <b>(A)</b> –OH right = D ✓ · <b>(B)</b> –OH right = D ✓ · <b>(C)</b> –OH left = L ✗ · <b>(D)</b> rotate 180° to put –CHO on top &rarr; bottom-most –OH flips to right = D ✓! Total = <b>Three (A, B, D)</b>.'
    },
    {
      id: 36, tag: 'NEET 2016',
      question: 'The correct corresponding order of names of the four aldoses given below is:',
      img: 'assets/ch03/p19_01.png',
      options: [
        { text: 'L-erythrose, L-threose, L-erythrose, D-threose' },
        { text: 'D-threose, D-erythrose, L-threose, L-erythrose' },
        { text: 'L-erythrose, L-threose, D-erythrose, D-threose' },
        { text: 'D-erythrose, D-threose, L-erythrose, L-threose' }
      ],
      answer: 3,
      explanation: 'Top-left: both –OH right = <b>D-erythrose</b> · Top-right: bottom –OH right, opposite = <b>D-threose</b> · Bottom-left: both –OH left = <b>L-erythrose</b> · Bottom-right: bottom –OH left, opposite = <b>L-threose</b>.'
    },
    {
      id: 37, tag: 'JEE Mains 2024',
      question: 'Number of <b>optical isomers</b> possible for 2-chlorobutane is:',
      options: [
        { text: '1' },
        { text: '2' },
        { text: '3' },
        { text: '4' }
      ],
      answer: 1,
      explanation: '2-Chlorobutane has <b>1 chiral carbon</b> (C2) &rArr; 2<sup>1</sup> = <b>2 optical isomers</b> (<i>R</i> and <i>S</i> enantiomers).'
    },
    {
      id: 38, tag: 'JEE Mains 2025',
      question: 'How many different <b>stereoisomers</b> are possible for <b>CH<sub>3</sub>–CH(OH)–CH=CH–CH<sub>3</sub></b>?',
      options: [
        { text: '3' },
        { text: '2' },
        { text: '1' },
        { text: '4' }
      ],
      answer: 3,
      explanation: '1 chiral center (C2) + 1 GI double bond (C3=C4), unsymmetrical &rArr; 2<sup>2</sup> = <b>4 stereoisomers</b>!'
    },
    {
      id: 39, tag: 'JEE Mains 2025',
      question: 'The possible number of <b>stereoisomers</b> for <b>5-phenylpent-4-en-2-ol</b> is:',
      options: [
        { text: '2' },
        { text: '3' },
        { text: '4' },
        { text: '6' }
      ],
      answer: 2,
      explanation: '1 chiral carbon (C2–OH) + 1 GI double bond (C4=C5), unsymmetrical &rArr; 2<sup>2</sup> = <b>4 stereoisomers</b>.'
    },
    {
      id: 40, tag: 'JEE Mains 2024',
      question: 'Total number of <b>stereoisomers</b> possible for the given structure:',
      img: 'assets/ch03/p21_01.png',
      options: [
        { text: '8' },
        { text: '2' },
        { text: '4' },
        { text: '3' }
      ],
      answer: 2,
      explanation: 'Left C=C has two Me on terminal C (NO GI). Middle CH(Br) = <b>1 chiral C</b>. Right C=C = <b>1 GI site</b>. Unsymmetrical &rArr; 2<sup>2</sup> = <b>4 stereoisomers</b>!'
    },
    {
      id: 41, tag: 'NEET 2017',
      question: 'With respect to the conformers of ethane, which statement is <b>true</b>?',
      options: [
        { text: 'Bond angle changes but bond length remains same.' },
        { text: 'Both bond angle and bond length change.' },
        { text: 'Both bond angles and bond length remain same.' },
        { text: 'Bond angle remains same but bond length changes.' }
      ],
      answer: 2,
      explanation: 'Free rotation around the C–C σ-bond changes only the <b>dihedral (torsional) angle</b> — bond lengths and bond angles remain unchanged.'
    },
    {
      id: 42, tag: 'NEET 2016',
      question: 'The correct statement regarding staggered and eclipsed conformations of ethane is:',
      options: [
        { text: 'Staggered is less stable because it has torsional strain.' },
        { text: 'Eclipsed is more stable because it has no torsional strain.' },
        { text: 'Eclipsed is more stable even though it has torsional strain.' },
        { text: 'Staggered is more stable than eclipsed because staggered has no torsional strain.' }
      ],
      answer: 3,
      explanation: 'In the <b>staggered conformation</b>, C–H bond pairs are maximally separated (60°), eliminating torsional strain (~12 kJ/mol more stable than eclipsed).'
    },
    {
      id: 43, tag: 'Butane Conformation',
      question: 'Which of the following conformations of <b>n-butane</b> has the <b>lowest energy</b>?',
      options: [
        { text: 'Anti' },
        { text: 'Gauche' },
        { text: 'Staggered' },
        { text: 'Eclipsed' }
      ],
      answer: 0,
      explanation: '<b>Anti (180°)</b> keeps the two bulky methyl groups farthest apart (zero torsional + zero van der Waals strain).'
    },
    {
      id: 44, tag: 'Cyclohexane',
      question: 'The <b>most stable form</b> of cyclohexane is:',
      options: [
        { text: 'Boat' },
        { text: 'Chair' },
        { text: 'Skew' },
        { text: 'Eclipsed' }
      ],
      answer: 1,
      explanation: 'The <b>chair conformation</b> is virtually free of both angle strain and torsional strain (~5.5 kcal/mol more stable than twist-boat, ~6.9 kcal/mol more than boat).'
    }
  ],
  mockQuestions: [
    { id: 1, topic: 'Counting Isomers', type: 'Single Choice', question: 'The number of isomeric structures possible for a molecule having molecular formula <b>C<sub>5</sub>H<sub>12</sub></b> is:', options: [{ text: '2' }, { text: '3' }, { text: '4' }, { text: '5' }], answer: 1, explanation: '<b>C<sub>5</sub>H<sub>12</sub></b> has 3 chain isomers: <i>n</i>-pentane, isopentane, and neopentane.' },
    { id: 2, topic: 'Structural Isomerism', type: 'Single Choice', question: 'The two alcohols shown below are:', img: 'assets/ch03/p26_02.png', options: [{ text: 'Functional isomers' }, { text: 'Position isomers' }, { text: 'Chain isomers' }, { text: 'These are not isomers' }], answer: 3, explanation: 'Left is pentan-2-ol (<b>C<sub>5</sub>H<sub>12</sub>O</b>), right is hexan-3-ol (<b>C<sub>6</sub>H<sub>14</sub>O</b>) — different molecular formulas!' },
    { id: 3, topic: 'Counting Isomers', type: 'Single Choice', question: 'The number of <b>alkynes</b> possible with molecular formula <b>C<sub>5</sub>H<sub>8</sub></b> is:', options: [{ text: '2' }, { text: '3' }, { text: '4' }, { text: '5' }], answer: 1, explanation: '<b>3 alkynes:</b> pent-1-yne, pent-2-yne, and 3-methylbut-1-yne.' },
    { id: 4, topic: 'Structural Isomerism', type: 'Single Choice', question: '<i>n</i>-Pentane and neopentane are:', options: [{ text: 'Functional isomers' }, { text: 'Geometrical isomers' }, { text: 'Chain isomers' }, { text: 'Position isomers' }], answer: 2, explanation: 'Same formula C<sub>5</sub>H<sub>12</sub>, parent chains of 5C vs 3C &rarr; <b>chain isomers</b>.' },
    { id: 5, topic: 'Geometrical Isomerism', type: 'Single Choice', question: 'Which of the following compounds will exhibit <b>cis–trans isomerism</b>?', options: [{ text: '2-butene' }, { text: '2-butyne' }, { text: '2-butanol' }, { text: 'butanal' }], answer: 0, explanation: '<b>2-butene</b> has restricted C=C rotation with different groups (–H, –CH<sub>3</sub>) on both carbons.' },
    { id: 6, topic: 'Optical Isomerism', type: 'Single Choice', question: 'Total number of <b>stereoisomers</b> of the given compound is:', img: 'assets/ch03/p26_07.png', options: [{ text: '2' }, { text: '6' }, { text: '4' }, { text: '3' }], answer: 2, explanation: 'Unsymmetrical molecule with <b>2 chiral carbons</b> (–CH(OH)– and –CH(Br)–) &rArr; 2<sup>2</sup> = <b>4 stereoisomers</b>.' },
    { id: 7, topic: 'Structural Isomerism', type: 'Match List', question: 'Match List-I with List-II:<div class="img-gallery pair" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p26_01.png" alt="Pair A" /><figcaption>(A)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p26_03.png" alt="Pair B" /><figcaption>(B)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p26_04.png" alt="Pair C" /><figcaption>(C)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p26_05.png" alt="Pair D" /><figcaption>(D)</figcaption></figure></div><table class="mini-table" style="margin-top:0.5rem;"><tr><th>List-II</th></tr><tr><td>(I) Chain isomers &nbsp;·&nbsp; (II) Position isomers &nbsp;·&nbsp; (III) Metamers &nbsp;·&nbsp; (IV) Functional isomers</td></tr></table>', options: [{ text: 'A-II, B-IV, C-III, D-I' }, { text: 'A-II, B-IV, C-I, D-III' }, { text: 'A-IV, B-II, C-I, D-III' }, { text: 'A-IV, B-II, C-III, D-I' }], answer: 2, explanation: 'A = Functional (IV), B = Position (II), C = Chain (I), D = Metamers (III).' },
    { id: 8, topic: 'Geometrical Isomerism', type: 'Single Choice', question: 'Which is a pair of <b>geometrical isomers</b>?', img: 'assets/ch03/p26_06.png', options: [{ text: 'I and II' }, { text: 'I and III' }, { text: 'II and IV' }, { text: 'III and IV' }], answer: 2, explanation: '<b>II and IV</b> both have identical substituents (Cl, H on one C; Br, CH<sub>3</sub> on the other) arranged in <i>Z</i> and <i>E</i> geometries.' },
    { id: 9, topic: 'Optical Isomerism', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion (A):</b> Compound-I and II are enantiomers.<br><b>Reason (R):</b> Non-superimposable mirror images are enantiomers.', img: 'assets/ch03/p27_01.png', options: [{ text: 'A is true and R is false.' }, { text: 'A is false and R is true.' }, { text: 'Both A and R are true and R is a correct explanation of A.' }, { text: 'Both A and R are true but R is not a correct explanation of A.' }], answer: 2, explanation: 'Compound-I (<i>R</i>) and Compound-II (<i>S</i>) are non-superimposable mirror images &rarr; enantiomers!' },
    { id: 10, topic: 'E/Z Configuration', type: 'Single Choice', lockOptionOrder: true, question: 'Identify the <b>E and Z configuration</b> in the following compounds:', img: 'assets/ch03/p27_06.png', options: [{ text: 'E, E' }, { text: 'Z, Z' }, { text: 'E, Z' }, { text: 'Z, E' }], answer: 3, explanation: 'Left: F (1) &amp; CH<sub>3</sub> (1) same side = <b>Z</b>. Right: F (1) &amp; I (1) opposite sides = <b>E</b> &rarr; <b>Z, E</b>.' },
    { id: 11, topic: 'Structural Isomerism', type: 'Single Choice', question: '<i>n</i>-Propyl alcohol and isopropyl alcohol are examples of:', options: [{ text: 'position isomerism.' }, { text: 'chain isomerism.' }, { text: 'tautomerism.' }, { text: 'geometrical isomerism.' }], answer: 0, explanation: 'Same 3C chain, different position of –OH (C1 vs C2) &rarr; <b>position isomerism</b>.' },
    { id: 12, topic: 'Structural Isomerism', type: 'Single Choice', question: 'Compounds (A) and (B) are:', img: 'assets/ch03/p27_07.png', options: [{ text: 'Chain isomers' }, { text: 'Positional isomers' }, { text: 'Metamers' }, { text: 'Functional isomers' }], answer: 0, explanation: '<i>n</i>-Pentane (5C chain) vs isopentane (4C chain) &rarr; <b>chain isomers</b>.' },
    { id: 13, topic: 'Conformations', type: 'Single Choice', question: 'Which conformer of <b>ethylene glycol</b> is the <b>most stable</b>?', options: [{ img: 'assets/ch03/p27_02.png' }, { img: 'assets/ch03/p27_03.png' }, { img: 'assets/ch03/p27_04.png' }, { img: 'assets/ch03/p27_05.png' }], answer: 2, explanation: 'The <b>gauche conformation (C)</b> (per PDF answer key Q13 = C; note: check gauche image — intramolecular H-bonding stabilizes the gauche form over anti!).' },
    { id: 14, topic: 'Structural Isomerism', type: 'Single Choice', question: 'A <b>functional isomer</b> of but-1-yne is:', options: [{ text: 'but-2-yne' }, { text: 'but-1-ene' }, { text: 'but-2-ene' }, { text: 'buta-1,3-diene' }], answer: 3, explanation: 'Both have formula <b>C<sub>4</sub>H<sub>6</sub> (DU = 2)</b>; alkyne &harr; alkadiene are functional isomers!' },
    { id: 15, topic: 'Structural Isomerism', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion (A):</b> Pent-1-ene and 3-methylbut-1-ene are chain isomers.<br><b>Reason (R):</b> Compounds with similar molecular formula but different carbon skeletons are chain isomers.', options: [{ text: 'A is true and R is false.' }, { text: 'A is false and R is true.' }, { text: 'Both A and R are true and R is a correct explanation of A.' }, { text: 'Both A and R are true but R is not a correct explanation of A.' }], answer: 2, explanation: 'Both are C<sub>5</sub>H<sub>10</sub> alkenes with 5C vs 4C parent chains &rarr; classic chain isomers!' },
    { id: 16, topic: 'Structural Isomerism', type: 'Assertion & Reason', lockOptionOrder: true, question: '<b>Assertion (A):</b> Alkanes having more than three carbon atoms exhibit chain isomerism.<br><b>Reason (R):</b> All carbon atoms in alkanes are <i>sp</i> hybridized.', options: [{ text: 'A is true and R is false.' }, { text: 'A is false and R is true.' }, { text: 'Both A and R are true and R is a correct explanation of A.' }, { text: 'Both A and R are true but R is not a correct explanation of A.' }], answer: 0, explanation: 'Alkanes with ≥4C show CI (<b>A is true</b>). Carbons in alkanes are <b><i>sp</i><sup>3</sup></b> hybridized, NOT <i>sp</i> (<b>R is false</b>).' },
    { id: 17, topic: 'Conformations', type: 'Single Choice', question: 'The <b>most stable configuration</b> of <i>n</i>-butane will be:', options: [{ text: 'skew' }, { text: 'eclipsed' }, { text: 'gauche' }, { text: 'anti' }], answer: 3, explanation: '<b>Anti (180°)</b> has the lowest energy (0 kJ/mol relative) due to minimum steric &amp; torsional strain.' },
    { id: 18, topic: 'Geometrical Isomerism', type: 'Single Choice', question: 'Which of the following compounds shows <b>geometrical isomerism</b>?', options: [{ text: '2-methylpent-2-ene' }, { text: '4-methylpent-2-ene' }, { text: '4-methylpent-1-ene' }, { text: '2-methylpent-1-ene' }], answer: 1, explanation: '<b>4-methylpent-2-ene (CH<sub>3</sub>–CH=CH–CH(CH<sub>3</sub>)<sub>2</sub>)</b> has distinct groups on both double-bonded carbons.' },
    { id: 19, topic: 'Structural Isomerism', type: 'Single Choice', question: 'Isomers of <b>propionic acid (C<sub>3</sub>H<sub>6</sub>O<sub>2</sub>)</b> are:', options: [{ text: 'HCOOC<sub>2</sub>H<sub>5</sub> and CH<sub>3</sub>COOCH<sub>3</sub>' }, { text: 'HCOOC<sub>2</sub>H<sub>5</sub> and C<sub>3</sub>H<sub>7</sub>COOH' }, { text: 'CH<sub>3</sub>COOCH<sub>3</sub> and C<sub>3</sub>H<sub>7</sub>OH' }, { text: 'C<sub>3</sub>H<sub>7</sub>OH and CH<sub>3</sub>COCH<sub>3</sub>' }], answer: 0, explanation: 'Ethyl formate (HCOOC<sub>2</sub>H<sub>5</sub>) and methyl acetate (CH<sub>3</sub>COOCH<sub>3</sub>) both have formula <b>C<sub>3</sub>H<sub>6</sub>O<sub>2</sub></b>!' },
    { id: 20, topic: 'Optical Isomerism', type: 'Single Choice', lockOptionOrder: true, question: 'Out of the following, which are <b>chiral</b>?', img: 'assets/ch03/p28_01.png', options: [{ text: 'I, II, III' }, { text: 'I, III, IV' }, { text: 'II, III' }, { text: 'II, III, IV' }], answer: 2, explanation: '<b>(I)</b> has COS (<i>trans</i>-1,3); <b>(IV)</b> has POS; only <b>(II) and (III)</b> lack POS/COS and are chiral!' },
    { id: 21, topic: 'Structural Isomerism', type: 'Single Choice', question: 'A <b>position isomer</b> of pentan-2-one is:', options: [{ text: 'Pentan-3-one' }, { text: '3-Methylbutan-2-one' }, { text: 'Pentan-1-al' }, { text: '2,2-Dimethylpropanal' }], answer: 0, explanation: 'Moving C=O from C2 to C3 on the 5C chain gives <b>pentan-3-one</b>.' },
    { id: 22, topic: 'Structural Isomerism', type: 'Single Choice', question: 'Which of the following pairs of compounds are <b>NOT functional isomers</b>?', options: [{ img: 'assets/ch03/p28_02.png' }, { img: 'assets/ch03/p28_03.png' }, { img: 'assets/ch03/p28_04.png' }, { img: 'assets/ch03/p28_05.png' }], answer: 3, explanation: 'Both structures in <b>(D)</b> are <b>esters</b> (HCOO– vs –COOCH<sub>3</sub>) — they are metamers/homologs of the same ester FG, NOT different functional groups!' },
    { id: 23, topic: 'Structural Isomerism', type: 'Single Choice', lockOptionOrder: true, question: '<b>Statement I:</b> Propanal and propanone have same molecular formula.<br><b>Statement II:</b> Propanal and propanone are functional isomers.', options: [
      { text: 'Statement I is correct but Statement II is incorrect.' },
      { text: 'Statement I is incorrect but Statement II is correct.' },
      { text: 'Both Statement I and Statement II are correct.' },
      { text: 'Both Statement I and Statement II are incorrect.' }
    ], answer: 2, explanation: 'Both are <b>C<sub>3</sub>H<sub>6</sub>O</b> with aldehyde vs ketone functional groups.' },
    { id: 24, topic: 'Structural Isomerism', type: 'Single Choice', question: 'The given pair of compounds are:', img: 'assets/ch03/p29_01.png', options: [{ text: 'Position isomers' }, { text: 'Functional isomers' }, { text: 'Identical' }, { text: 'Chain isomers' }], answer: 1, explanation: 'Left is a <b>carboxylic acid</b> (butanoic acid, C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>); right is a <b>hydroxy aldehyde</b> (2-hydroxybutanal, C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>) &rarr; functional isomers!' },
    { id: 25, topic: 'Structural Isomerism', type: 'Single Choice', question: '<i>m</i>-Dichlorobenzene and <i>p</i>-dichlorobenzene are:', options: [{ text: 'ring-chain isomers' }, { text: 'functional isomers' }, { text: 'position isomers' }, { text: 'tautomers' }], answer: 2, explanation: 'Different positions (1,3 vs 1,4) of the Cl substituents on the benzene ring.' },
    { id: 26, topic: 'R/S Configuration', type: 'Single Choice', question: 'Which of the following has <b>“S” configuration</b>?', options: [{ img: 'assets/ch03/p29_03.png' }, { img: 'assets/ch03/p29_04.png' }, { img: 'assets/ch03/p29_05.png' }, { img: 'assets/ch03/p29_06.png' }], answer: 2, explanation: 'In <b>(C)</b>: Br(1, left) &rarr; OH(2, right) &rarr; CH<sub>3</sub>(3, top), H(4, vertical bottom) = <b>ACW = S</b>!' },
    { id: 27, topic: 'Structural Isomerism', type: 'Single Choice', lockOptionOrder: true, question: 'Which pairs represent isomers?<br>A. (see figure) &nbsp; B. CH<sub>3</sub>CH<sub>2</sub>Cl &amp; CH<sub>3</sub>CH<sub>2</sub>Br &nbsp; C. CH<sub>3</sub>CH<sub>2</sub>COCl &amp; ClCH<sub>2</sub>CH<sub>2</sub>CHO', img: 'assets/ch03/p29_07.png', options: [{ text: 'A only' }, { text: 'A and B only' }, { text: 'A and C only' }, { text: 'B and C only' }], answer: 2, explanation: '<b>A</b> (same formula, ring-ether isomer) and <b>C</b> (both C<sub>3</sub>H<sub>5</sub>ClO) are isomers. B has Cl vs Br (different atoms!).' },
    { id: 28, topic: 'Counting Isomers', type: 'Single Choice', question: 'The number of structural isomers possible with molecular formula <b>C<sub>2</sub>H<sub>4</sub>Cl<sub>2</sub></b> is:', options: [{ text: '2' }, { text: '3' }, { text: '4' }, { text: '6' }], answer: 0, explanation: '<b>2 isomers:</b> 1,1-dichloroethane and 1,2-dichloroethane.' },
    { id: 29, topic: 'Counting Isomers', type: 'Single Choice', question: 'The number of <b>ether isomers (metamers)</b> represented by <b>C<sub>4</sub>H<sub>10</sub>O</b> is:', options: [{ text: '1' }, { text: '2' }, { text: '3' }, { text: '4' }], answer: 2, explanation: '<b>3 ethers:</b> diethyl ether, methyl <i>n</i>-propyl ether, and methyl isopropyl ether.' },
    { id: 30, topic: 'Optical Isomerism', type: 'Single Choice', question: 'The two optical isomers given below are namely:', img: 'assets/ch03/p29_02.png', options: [{ text: 'Enantiomers' }, { text: 'Diastereomers' }, { text: 'Position isomers' }, { text: 'Meso compound' }], answer: 1, explanation: 'One chiral center matches while the other is inverted &rarr; non-mirror image stereoisomers = <b>diastereomers</b>!' },
    { id: 31, topic: 'Optical Isomerism', type: 'Single Choice', lockOptionOrder: true, question: '<b>Statement I:</b> 1,2-Dichloroethane is optically active.<br><b>Statement II:</b> Meso compound is optically active.', options: [
      { text: 'Statement I is correct but Statement II is incorrect.' },
      { text: 'Statement I is incorrect but Statement II is correct.' },
      { text: 'Both Statement I and Statement II are correct.' },
      { text: 'Both Statement I and Statement II are incorrect.' }
    ], answer: 3, explanation: '1,2-Dichloroethane has no chiral carbon (inactive); meso compounds are inactive by internal compensation!' },
    { id: 32, topic: 'Structural Isomerism', type: 'Single Choice', question: 'CH<sub>3</sub>–S–CH<sub>2</sub>–CH<sub>3</sub> and CH<sub>3</sub>–CH<sub>2</sub>–S–CH<sub>3</sub> are:', options: [{ text: 'chain isomers' }, { text: 'metamers' }, { text: 'identical' }, { text: 'position isomers' }], answer: 2, explanation: 'Both are ethyl methyl sulfide — simply drawn left-to-right reversed &rarr; <b>identical</b>!' },
    { id: 33, topic: 'Counting Isomers', type: 'Single Choice', question: 'How many structural isomers of <b>C<sub>5</sub>H<sub>11</sub>OH</b> will be <b>primary alcohols</b>?', options: [{ text: '2' }, { text: '3' }, { text: '4' }, { text: '5' }], answer: 2, explanation: '<b>4 primary alcohols</b> (same as # of butyl radicals C<sub>4</sub>H<sub>9</sub>–CH<sub>2</sub>OH): <i>n</i>-pentanol, 3-Me-butan-1-ol, 2-Me-butan-1-ol, neopentyl alcohol.' },
    { id: 34, topic: 'Structural Isomerism', type: 'Single Choice', question: 'The <b>functional isomer of ethers</b> is:', options: [{ text: 'Aldehyde' }, { text: 'Ketones' }, { text: 'Alcohols' }, { text: 'Esters' }], answer: 2, explanation: 'Ethers (R–O–R′) and alcohols (R–OH) share formula C<sub>n</sub>H<sub>2n+2</sub>O.' },
    { id: 35, topic: 'Tautomerism', type: 'Single Choice', question: '<b>Keto–enol tautomerism</b> is observed in:', options: [{ img: 'assets/ch03/p30_03.png' }, { img: 'assets/ch03/p30_04.png' }, { img: 'assets/ch03/p30_05.png' }, { img: 'assets/ch03/p30_06.png' }], answer: 3, explanation: 'Only <b>(D) acetophenone (Ph–CO–CH<sub>3</sub>)</b> has an <i>sp</i><sup>3</sup> α-hydrogen! (A), (B), (C) all lack α-H.' },
    { id: 36, topic: 'Counting Isomers', type: 'Single Choice', question: 'How many <b>position isomers</b> are possible for chlorophenol?', options: [{ text: '2' }, { text: '3' }, { text: '4' }, { text: '5' }], answer: 1, explanation: '<b>3 isomers:</b> <i>ortho</i>-, <i>meta</i>-, and <i>para</i>-chlorophenol.' },
    { id: 37, topic: 'Counting Isomers', type: 'Single Choice', question: 'The total number of isomers in <b>C<sub>6</sub>H<sub>3</sub>Cl<sub>3</sub></b> is:', options: [{ text: 'Two' }, { text: 'Three' }, { text: 'Four' }, { text: 'Five' }], answer: 1, explanation: '<b>3 isomers:</b> 1,2,3-, 1,2,4-, and 1,3,5-trichlorobenzene.' },
    { id: 38, topic: 'Optical Isomerism', type: 'Single Choice', question: 'The compound which has the <b>maximum number of chiral centres</b> is:', options: [{ img: 'assets/ch03/p30_09.png' }, { img: 'assets/ch03/p30_12.png' }, { img: 'assets/ch03/p30_01.png' }, { img: 'assets/ch03/p30_02.png' }], answer: 2, explanation: 'Bicyclic derivative <b>(C)</b> has <b>5 chiral centers</b> (CH-OH, CH-Cl, CH-Me, and both bridgehead carbons!).' },
    { id: 39, topic: 'Geometrical Isomerism', type: 'Single Choice', question: 'Geometrical isomerism is due to:', options: [{ text: 'The restricted rotation about a double bond' }, { text: 'The presence of keto group' }, { text: 'The presence of CH(OH) group' }, { text: 'The presence of an asymmetric carbon' }], answer: 0, explanation: 'Restricted rotation around π-bonds/rings produces cis–trans / E–Z isomers.' },
    { id: 40, topic: 'Structural Isomerism', type: 'Single Choice', question: 'Which of the following is isomeric with <b>2,2,4,4-tetramethylhexane</b>?', options: [{ text: '3-Ethyl-2,2-dimethylpentane' }, { text: '4-Isopropylheptane' }, { text: '4-Ethyl-3-methyl-4-<i>n</i>-propyloctane' }, { text: '4,4-Diethyl-3-methylheptane' }], answer: 1, explanation: '2,2,4,4-Tetramethylhexane = <b>C<sub>10</sub>H<sub>22</sub></b>. 4-Isopropylheptane (3 + 7 = <b>10C, C<sub>10</sub>H<sub>22</sub></b>) matches!' },
    { id: 41, topic: 'Optical Isomerism', type: 'Match List', question: 'Match List-I (Compound) with List-II (Number of chiral centers):<div class="img-gallery pair" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p30_07.png" alt="A" /><figcaption>(A)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p30_08.png" alt="B" /><figcaption>(B)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p30_10.png" alt="C" /><figcaption>(C)</figcaption></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p30_11.png" alt="D" /><figcaption>(D)</figcaption></figure></div><table class="mini-table" style="margin-top:0.5rem;"><tr><th>List-II (No. of chiral centers)</th></tr><tr><td>(I) 4 &nbsp;·&nbsp; (II) 3 &nbsp;·&nbsp; (III) 1 &nbsp;·&nbsp; (IV) 2</td></tr></table>', options: [{ text: 'A-I, B-II, C-III, D-IV' }, { text: 'A-III, B-IV, C-II, D-I' }, { text: 'A-I, B-I, C-IV, D-II' }, { text: 'A-IV, B-III, C-I, D-II' }], answer: 1, explanation: 'Count chiral carbons in the cyclobutanes: A = <b>1 (III)</b> · B = <b>2 (IV)</b> · C = <b>3 (II)</b> · D = <b>4 (I)</b>.' },
    { id: 42, topic: 'Structural Isomerism', type: 'Single Choice', question: 'Isomers of a compound must have the same:', options: [{ text: 'Structural formula' }, { text: 'Physical properties' }, { text: 'Chemical properties' }, { text: 'Molecular formula' }], answer: 3, explanation: 'By definition, isomers always share the exact same <b>molecular formula</b>.' },
    { id: 43, topic: 'Counting Isomers', type: 'Single Choice', question: 'Total number of <b>structural isomers</b> possible for <b>C<sub>3</sub>H<sub>6</sub></b> is:', options: [{ text: '2' }, { text: '1' }, { text: '4' }, { text: '3' }], answer: 0, explanation: '<b>2 isomers:</b> propene and cyclopropane.' },
    { id: 44, topic: 'Optical Isomerism', type: 'Single Choice', question: 'Which of the following is a <b>meso compound</b>?', options: [{ img: 'assets/ch03/p31_03.png' }, { img: 'assets/ch03/p31_05.png' }, { img: 'assets/ch03/p31_06.png' }, { img: 'assets/ch03/p31_08.png' }], answer: 0, explanation: '<b>(A)</b> has identical ends (CH<sub>3</sub>/CH<sub>3</sub>) and both Cl on the same side &rarr; horizontal plane of symmetry (<b>POS</b>) = meso!' },
    { id: 45, topic: 'Geometrical Isomerism', type: 'Single Choice', question: 'Which of the following has <b>zero dipole moment</b>?', options: [{ text: '<i>cis</i>-2-Butene' }, { text: '<i>trans</i>-2-Butene' }, { text: '1-Butene' }, { text: '2-Methyl-1-propene' }], answer: 1, explanation: 'In <b><i>trans</i>-2-butene</b>, the two equal C–CH<sub>3</sub> bond dipoles oppose at 180° and cancel completely (μ = 0).' },
    { id: 46, topic: 'Optical Isomerism', type: 'Single Choice', question: 'The following two compounds are identical with respect to:', img: 'assets/ch03/p31_12.png', options: [{ text: 'Molecular composition' }, { text: 'Boiling point' }, { text: 'Melting point' }, { text: 'Solubility' }], answer: 0, explanation: 'They are <i>cis</i>/<i>trans</i> <b>diastereomers</b> — identical molecular composition, different BP, MP, and solubility!' },
    { id: 47, topic: 'Structural Isomerism', type: 'Single Choice', question: 'The two anhydrides shown below are:<div class="img-gallery single" style="margin:0.5rem 0 0;"><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p31_01.png" alt="Anhydride 1" /></figure><figure class="chem-frame"><img class="chem-img" src="assets/ch03/p31_02.png" alt="Anhydride 2" /></figure></div>', options: [{ text: 'Metamers' }, { text: 'Chain Isomers' }, { text: 'Identical' }, { text: 'Position Isomers' }], answer: 0, explanation: 'Same anhydride FG (–CO–O–CO–), different flanking alkyl/aryl groups (Et vs Ph &amp; PhCH<sub>2</sub> vs Me) &rarr; <b>metamers</b>!' },
    { id: 48, topic: 'R/S Configuration', type: 'Single Choice', question: 'The configuration of the given compound is:', img: 'assets/ch03/p31_04.png', options: [{ text: 'R' }, { text: 'S' }, { text: 'Z' }, { text: 'E' }], answer: 0, explanation: 'Priority: Br(1, top) &rarr; Cl(2, wedge) &rarr; CH<sub>3</sub>(3, bottom-left); H(4, dash away) &rarr; <b>clockwise = R</b>!' },
    { id: 49, topic: 'Optical Isomerism', type: 'Single Choice', question: 'Which of the following is <b>optically active</b>?', options: [{ img: 'assets/ch03/p31_07.png' }, { img: 'assets/ch03/p31_09.png' }, { img: 'assets/ch03/p31_10.png' }, { img: 'assets/ch03/p31_11.png' }], answer: 3, explanation: '<b>(D)</b> 1,2,4-trimethylcyclohexane (1-wedge, 2-dash, 4-wedge) has <b>NO POS and NO COS</b> &rarr; optically active!' },
    { id: 50, topic: 'Geometrical Isomerism', type: 'Single Choice', question: 'Which of the following shows <b>geometrical isomerism</b>?', options: [
      { text: 'CH<sub>3</sub>–CH<sub>2</sub>–CH=N–OH' },
      { text: 'H<sub>2</sub>C=N–OH' },
      { img: 'assets/ch03/p31_13.png' },
      { img: 'assets/ch03/p31_14.png' }
    ], answer: 0, explanation: '<b>Propanal oxime (CH<sub>3</sub>CH<sub>2</sub>–CH=N–OH)</b> has distinct groups (Et vs H) on C and (–OH vs lone pair) on N &rarr; shows <i>syn/anti</i> GI! (B), (C), (D) are symmetric on C.' }
  ]
};
