window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA['01-iupac'] = {
  "id": "01-iupac",
  "number": "01",
  "title": "IUPAC Nomenclature",
  "subtitle": "RA BABA SPECIAL — BOOTI",
  "markingScheme": {
    "correct": 4,
    "incorrect": -1,
    "skipped": 0
  },
  "sections": [
    {
      "id": "sec-intro",
      "title": "1. General Introduction & Vital Force Theory",
      "blocks": [
        {
          "type": "bullets",
          "items": [
            "Organic compounds are vital for sustaining life on Earth and include complex biomolecules such as <b>DNA</b> (deoxyribonucleic acid) and <b>proteins</b> that make up blood, muscles, and skin.",
            "<b>Vital Force Theory (Berzelius):</b> A Swedish chemist proposed that a mysterious 'Vital Force' inside living organisms was required to synthesize organic compounds.",
            "<b>Wöhler's Synthesis (1828):</b> F. Wöhler disproved Vital Force Theory by synthesizing <b>urea</b> (an organic compound) by heating inorganic <b>ammonium cyanate</b>.",
            "<b>Kolbe (1845)</b> synthesized <b>acetic acid</b> and <b>Berthelot (1856)</b> synthesized methane, conclusively proving that organic compounds can be synthesized from inorganic sources in the laboratory."
          ]
        },
        {
          "type": "formula",
          "label": "Wöhler's Historic Synthesis (1828)",
          "html": "NH<sub>4</sub>CNO <span class='rxn-arrow'>&#x27F6;<sup>Heat</sup></span> NH<sub>2</sub>CONH<sub>2</sub><br><small>Ammonium Cyanate (Inorganic) &nbsp;&rarr;&nbsp; Urea (Organic)</small>"
        }
      ],
      "cqs": [
        1
      ]
    },
    {
      "id": "sec-bondline",
      "title": "2. Representation of Organic Compounds (Bond-Line Structure)",
      "blocks": [
        {
          "type": "bullets",
          "title": "Rules for Bond-Line Representation",
          "items": [
            "Only <b>C–C bonds</b> are represented as zig-zag lines; carbon and hydrogen atoms bonded to carbon are omitted.",
            "<b>Heteroatoms</b> (O, N, S, Cl, Br, etc.) and hydrogens attached directly to heteroatoms (e.g., –OH, –NH<sub>2</sub>, –SH) are always shown explicitly.",
            "The longest carbon chain is drawn in a <b>zig-zag pattern</b> where every bend and terminal end represents a carbon atom.",
            "Double bonds are shown with <b>two parallel lines</b> (=) and triple bonds with <b>three parallel lines</b> (&equiv;)."
          ]
        },
        {
          "type": "drills",
          "title": "PDF Examples — Condensed Formula to IUPAC Name",
          "items": [
            {
              "prompt": "1. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>",
              "answer": "Pentane (5-carbon zig-zag chain with 4 segments)"
            },
            {
              "prompt": "2. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–OH",
              "answer": "Propan-1-ol (3-carbon zig-zag terminating at –OH)"
            },
            {
              "prompt": "3. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CHO",
              "answer": "Pentanal (5-carbon zig-zag with terminal =O on C1)"
            },
            {
              "prompt": "4. CH<sub>3</sub>–CH<sub>2</sub>–NH–CH<sub>2</sub>–CH<sub>3</sub>",
              "answer": "N-Ethylethanamine (Diethylamine — two ethyl chains linked via –NH–)"
            },
            {
              "prompt": "5. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–COOH",
              "answer": "Pentanoic acid (5-carbon chain with terminal –COOH)"
            }
          ]
        }
      ],
      "cqs": [
        2
      ]
    },
    {
      "id": "sec-hybridization",
      "title": "3. Tetravalence & Hybridization of Carbon",
      "blocks": [
        {
          "type": "bullets",
          "items": [
            "Carbon's tetravalence and covalent bonding are explained by its electronic configuration and <b>hybridization</b> of <i>s</i> and <i>p</i> orbitals.",
            "Shapes of molecules: <b>Methane (CH<sub>4</sub>)</b> is tetrahedral (<i>sp</i><sup>3</sup>), <b>Ethene (C<sub>2</sub>H<sub>4</sub>)</b> is trigonal planar (<i>sp</i><sup>2</sup>), and <b>Ethyne (C<sub>2</sub>H<sub>2</sub>)</b> is linear (<i>sp</i>).",
            "<b>Bond Length &amp; Bond Enthalpy (Strength):</b> Greater <i>s</i>-character pulls electrons closer to the nucleus &rarr; shorter, stronger bonds (<i>sp</i> &gt; <i>sp</i><sup>2</sup> &gt; <i>sp</i><sup>3</sup> in strength; <i>sp</i> &lt; <i>sp</i><sup>2</sup> &lt; <i>sp</i><sup>3</sup> in length).",
            "<b>Electronegativity:</b> Greater <i>s</i>-character increases electronegativity: <i>sp</i> (50% <i>s</i>) &gt; <i>sp</i><sup>2</sup> (33.3% <i>s</i>) &gt; <i>sp</i><sup>3</sup> (25% <i>s</i>)."
          ]
        },
        {
          "type": "op",
          "title": "OP Point — Electronegativity Order",
          "html": "<b>F &gt; O &gt; C<sub>sp</sub> &gt; N &gt; C<sub>sp<sup>2</sup></sub> &gt; C<sub>sp<sup>3</sup></sub></b><br><small>Note: An <i>sp</i>-hybridized carbon (EN &approx; 3.25) is even more electronegative than nitrogen (EN &approx; 3.04)!</small>"
        },
        {
          "type": "drills",
          "title": "Quick Hybridization Check (PDF Examples)",
          "items": [
            {
              "prompt": "A. CH<sub>3</sub>–CH=CH–CH<sub>3</sub>",
              "answer": "sp<sup>3</sup>, sp<sup>2</sup>, sp<sup>2</sup>, sp<sup>3</sup> (left to right)"
            },
            {
              "prompt": "B. CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>",
              "answer": "sp<sup>3</sup>, sp<sup>3</sup>, sp<sup>3</sup> (all single bonds)"
            }
          ]
        }
      ],
      "cqs": [
        3,
        4,
        5
      ]
    },
    {
      "id": "sec-3d",
      "title": "4. 3D Wedge–Dash Representation",
      "blocks": [
        {
          "type": "bullets",
          "items": [
            "<b>Solid Wedge (&#9650;):</b> Represents a bond projecting <i>out of the plane</i>, towards the observer.",
            "<b>Dashed Wedge:</b> Represents a bond going <i>behind the plane</i>, away from the observer.",
            "<b>Straight Lines (—):</b> Represent bonds lying <i>in the plane</i> of the paper."
          ]
        },
        {
          "type": "images",
          "items": [
            {
              "src": "assets/ch01/p03_02_Im2.png",
              "caption": "3D Wedge–Dash Representation of Methane (CH₄)"
            }
          ]
        }
      ],
      "cqs": [
        6
      ]
    },
    {
      "id": "sec-degrees",
      "title": "5. Degree of Carbon, Hydrogen, Alcohols, Halogens & Amines",
      "blocks": [
        {
          "type": "table",
          "headers": [
            "Entity",
            "Definition",
            "Key Rule / Special Trap"
          ],
          "rows": [
            [
              "<b>Degree of Carbon</b>",
              "Number of C atoms directly attached to that carbon (1&deg;, 2&deg;, 3&deg;, 4&deg;).",
              "<b>OP Point — Super Primary (0&deg;/1&deg;) Carbon:</b> Carbon attached to 0 other carbons, e.g., CH<sub>4</sub>, H–COOH, CH<sub>3</sub>–O–CH<sub>3</sub>."
            ],
            [
              "<b>Degree of Hydrogen</b>",
              "Same as the degree of the carbon atom to which the H is bonded.",
              "Only 1&deg;, 2&deg;, and 3&deg; hydrogens exist (no 4&deg; H, since a 4&deg; C has all 4 valencies occupied by carbons)."
            ],
            [
              "<b>Degree of Alcohols</b>",
              "Degree of the carbon atom bearing the –OH group.",
              "<b>OP Point — Phenol:</b> Phenolic –OH is attached directly to a benzene ring carbon (aromatic/phenolic, classified separately from aliphatic alcohols)."
            ],
            [
              "<b>Degree of Halogens</b>",
              "Degree of the carbon atom bearing the –X (F, Cl, Br, I) group.",
              "Neopentyl chloride (CH<sub>3</sub>)<sub>3</sub>C–CH<sub>2</sub>Cl is a <b>1&deg; halide</b> (–Cl is on a 1&deg; –CH<sub>2</sub>– carbon)."
            ],
            [
              "<b>Degree of Amines</b>",
              "Number of carbon atoms directly attached to the <b>Nitrogen (N)</b> atom.",
              "<b>OP Point — Aniline (Ph–NH<sub>2</sub>):</b> N is attached to only 1 carbon &rarr; <b>1&deg; Amine</b>! Similarly, (CH<sub>3</sub>)<sub>3</sub>C–NH<sub>2</sub> is 1&deg; amine."
            ]
          ]
        },
        {
          "type": "images",
          "title": "PDF Classification Visuals (Degrees of C, OH, X, NH₂)",
          "items": [
            {
              "src": "assets/ch01/v_p03_degC_B.png",
              "caption": "Methylcyclohexane: one 1° C, five 2° C, one 3° C"
            },
            {
              "src": "assets/ch01/v_p04_alc_A.png",
              "caption": "Alcohol A: Pentan-3-ol (2° Alcohol)"
            },
            {
              "src": "assets/ch01/v_p04_alc_B.png",
              "caption": "Alcohol B: 3-Methylpentan-3-ol (3° Alcohol)"
            },
            {
              "src": "assets/ch01/v_p04_phenol.png",
              "caption": "OP Point: Phenol (Ar–OH)"
            },
            {
              "src": "assets/ch01/v_p05_hal_A.png",
              "caption": "Halogen A: 3-Chloropentane (2° Halide)"
            },
            {
              "src": "assets/ch01/v_p05_hal_B.png",
              "caption": "Halogen B: 1-Bromohexane (1° Halide)"
            },
            {
              "src": "assets/ch01/v_p05_am_B.png",
              "caption": "Amine B: N-Methylpropan-1-amine (2° Amine)"
            },
            {
              "src": "assets/ch01/v_p05_am_C.png",
              "caption": "Amine C: Butan-1-amine (1° Amine)"
            },
            {
              "src": "assets/ch01/v_p05_am_D.png",
              "caption": "Amine D: Cyclohexanamine (1° Amine)"
            },
            {
              "src": "assets/ch01/v_p05_aniline.png",
              "caption": "OP Point: Aniline (1° Amine)"
            }
          ]
        },
        {
          "type": "drills",
          "title": "Degree Drills from PDF (Pages 3 & 5)",
          "items": [
            {
              "prompt": "A. CH<sub>3</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–C(CH<sub>3</sub>)<sub>3</sub> (Count 1°, 2°, 3°, 4° carbons)",
              "answer": "Five 1° carbons, one 2° carbon, one 3° carbon, one 4° carbon (2,2,4-trimethylpentane)."
            },
            {
              "prompt": "Amine A: CH<sub>3</sub>–N(C<sub>2</sub>H<sub>5</sub>)–CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> (Identify degree)",
              "answer": "3° (Tertiary) Amine — N is directly bonded to 3 carbons (methyl, ethyl, propyl)."
            }
          ]
        }
      ],
      "cqs": [
        7,
        8,
        9,
        10,
        11
      ]
    },
    {
      "id": "sec-du",
      "title": "6. Degree of Unsaturation (DU / DBE) & σ / π Bonds",
      "blocks": [
        {
          "type": "bullets",
          "items": [
            "<b>DU</b> (Degree of Unsaturation) = <b>IHD</b> (Index of Hydrogen Deficiency) = <b>UI</b> (Unsaturation Index) = <b>DBE</b> (Double Bond Equivalent).",
            "<b>Case 01 (Chemical):</b> Number of H<sub>2</sub> molecules required to convert a molecule into an open-chain saturated compound.",
            "<b>Case 02 (Structural):</b> Total number of <b>Rings + &pi; bonds</b> (each double bond = 1 &pi;, each triple bond = 2 &pi;, each ring = 1 DBE).",
            "<b>Formula from Molecular Formula:</b> <code>DBE = (C + 1) &minus; (H + X &minus; N) / 2</code> (oxygen and sulphur do not affect DBE)."
          ]
        },
        {
          "type": "drills",
          "title": "Calculation of σ and π Bonds (PDF Pages 6–7)",
          "items": [
            {
              "prompt": "A. CH<sub>3</sub>–CH=CH<sub>2</sub> (Propene)",
              "answer": "8 σ bonds, 1 π bond"
            },
            {
              "prompt": "B. CH<sub>2</sub>=C=CH–CH<sub>3</sub> (Buta-1,2-diene)",
              "answer": "9 σ bonds, 2 π bonds"
            },
            {
              "prompt": "(1) HC&equiv;C–CH=CH–CH<sub>3</sub> (Pent-3-en-1-yne)",
              "answer": "10 σ bonds, 3 π bonds"
            },
            {
              "prompt": "(2) CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub> (Butane)",
              "answer": "13 σ bonds, 0 π bonds"
            },
            {
              "prompt": "(3) CH<sub>3</sub>–C&equiv;C–CH<sub>3</sub> (But-2-yne)",
              "answer": "9 σ bonds, 2 π bonds"
            },
            {
              "prompt": "(4) Benzene (C<sub>6</sub>H<sub>6</sub>)",
              "answer": "12 σ bonds (6 C–C + 6 C–H), 3 π bonds",
              "img": "assets/ch01/p07_01_Im1.png"
            }
          ]
        }
      ],
      "cqs": [
        12,
        13
      ]
    },
    {
      "id": "sec-fg-homologous",
      "title": "7. Functional Groups, Classification & Homologous Series",
      "blocks": [
        {
          "type": "bullets",
          "items": [
            "<b>Functional Group:</b> An atom or group of atoms joined in a specific manner responsible for the characteristic chemical properties of organic compounds (e.g., –OH, –CHO, –COOH, C=C, C&equiv;C).",
            "<b>Homologous Series:</b> A series of organic compounds sharing the same functional group and general formula, where consecutive members differ by a <b>–CH<sub>2</sub>–</b> unit (14 u molecular mass).",
            "Members have the <b>same functional group</b> and similar chemical properties, but <b>different molecular formula</b>, <b>different molecular mass</b>, and graded physical properties."
          ]
        },
        {
          "type": "images",
          "items": [
            {
              "src": "assets/ch01/p07_02_Im2.png",
              "caption": "Classification of Organic Compounds (PDF Page 7)"
            }
          ]
        }
      ],
      "cqs": [
        14,
        15,
        16
      ]
    },
    {
      "id": "sec-iupac-rules",
      "title": "8. IUPAC Nomenclature Rules & Functional Group Priority",
      "blocks": [
        {
          "type": "formula",
          "label": "Master IUPAC Name Formula",
          "html": "<b>Prefix-2</b> (Substituents) + <b>Prefix-1</b> (Cyclo/Bicyclo/Spiro) + <b>Word Root</b> (Chain length) + <b>Suffix-1</b> (ane / ene / yne) + <b>Suffix-2</b> (Principal Functional Group)"
        },
        {
          "type": "bullets",
          "title": "Five Core Rules (PDF Pages 8–9)",
          "items": [
            "<b>Rule 1:</b> Identify the longest continuous carbon chain containing the Principal Functional Group (PFG) and maximum multiple bonds.",
            "<b>Rule 2:</b> Number the chain so that the PFG, multiple bonds, and branched substituents get the <b>lowest possible locant set</b>.",
            "<b>Rule 3:</b> Different alkyl/substituent groups are listed in <b>alphabetical order</b> (ignoring multiplicative prefixes like di, tri, tetra, sec-, tert-; note that <i>iso</i> and <i>neo</i> ARE alphabetized).",
            "<b>Rule 4:</b> Identical substituents are grouped with <b>di, tri, tetra, penta, hexa</b>, with locant numbers separated by commas.",
            "<b>Rule 5:</b> When two different substituents occupy equivalent positions from either end, the <b>lower number goes to the one coming first alphabetically</b>."
          ]
        },
        {
          "type": "images",
          "title": "PDF Rule Illustrations (Pages 8–9)",
          "items": [
            {
              "src": "assets/ch01/p08_01_Im1.png",
              "caption": "Rule 1: Longest Chain (9-C: 5-Ethyl-2-methylnonane)"
            },
            {
              "src": "assets/ch01/p08_02_Im2.png",
              "caption": "Rule 2: Lowest Locant Numbering"
            },
            {
              "src": "assets/ch01/p08_03_Im3.png",
              "caption": "Rule 3: Alphabetical Order (Ethyl before Methyl)"
            },
            {
              "src": "assets/ch01/p08_04_Im4.png",
              "caption": "Rule 4a: 2,4-Dimethylpentane"
            },
            {
              "src": "assets/ch01/p08_05_Im5.png",
              "caption": "Rule 4b: 2,2,4-Trimethylpentane"
            },
            {
              "src": "assets/ch01/p09_01_Im1.png",
              "caption": "Rule 5: Alphabetical Tie-Break (3-Ethyl-6-methyloctane)"
            }
          ]
        },
        {
          "type": "op",
          "title": "Selection Priority Ladder",
          "html": "<b>PFG &gt; Multiple bonds &gt; Number of C atoms &gt; Maximum substituents &gt; Lowest locant &gt; Alphabetical order</b>"
        },
        {
          "type": "table",
          "title": "Principal Functional Groups — Decreasing Priority Table (PDF Page 9)",
          "headers": [
            "Rank",
            "Functional Group",
            "Suffix-2 (Main)",
            "Prefix (Secondary)",
            "Special Suffix-2 (On Ring)"
          ],
          "rows": [
            [
              "1",
              "Carboxylic acid (–COOH)",
              "-oic acid",
              "carboxy",
              "carboxylic acid"
            ],
            [
              "2",
              "Sulphonic acid (–SO<sub>3</sub>H)",
              "sulphonic acid",
              "sulpho",
              "sulphonic acid"
            ],
            [
              "3",
              "Acid anhydride",
              "-oic anhydride",
              "—",
              "—"
            ],
            [
              "4",
              "Ester (–COOR)",
              "-oate",
              "alkoxycarbonyl",
              "carboxylate"
            ],
            [
              "5",
              "Acid chloride (–COCl)",
              "-oyl chloride",
              "chlorocarbonyl",
              "carbonyl chloride"
            ],
            [
              "6",
              "Acid amide (–CONH<sub>2</sub>)",
              "-amide",
              "carbamoyl",
              "carboxamide"
            ],
            [
              "7",
              "Cyanide / Nitrile (–CN)",
              "-nitrile",
              "cyano",
              "carbonitrile"
            ],
            [
              "8",
              "Isocyanide (–NC)",
              "-isonitrile",
              "isocyano",
              "—"
            ],
            [
              "9",
              "Aldehyde (–CHO)",
              "-al",
              "formyl / aldo",
              "carbaldehyde"
            ],
            [
              "10",
              "Ketone (&gt;C=O)",
              "-one",
              "oxo / keto",
              "one"
            ],
            [
              "11",
              "Alcohol (–OH)",
              "-ol",
              "hydroxy",
              "ol"
            ],
            [
              "12",
              "Thiol (–SH)",
              "-thiol",
              "mercapto",
              "thiol"
            ],
            [
              "13",
              "Amine (–NH<sub>2</sub>)",
              "-amine",
              "amino",
              "amine"
            ]
          ]
        }
      ],
      "cqs": [
        17,
        18,
        19,
        20
      ]
    },
    {
      "id": "sec-cyclo",
      "title": "9. IUPAC Naming of Cyclo Compounds",
      "blocks": [
        {
          "type": "bullets",
          "items": [
            "<b>Priority for Parent Selection:</b> <code>PFG &gt; Multiple bonds &gt; Number of C atoms &gt; Ring</code>.",
            "If a carbon-containing functional group (–COOH, –CHO, –CN, –COCl, –CONH<sub>2</sub>, –COOR) is <b>directly attached to the ring</b>, use its <b>Special Suffix-2</b> (e.g., <i>cyclopentanecarboxylic acid</i>, <i>cyclohexanecarbaldehyde</i>).",
            "If the ring and open side-chain have the <b>same number of carbon atoms</b> (and no differing FG/multiple bond), priority is <b>Ring &gt; Chain</b>."
          ]
        },
        {
          "type": "drills",
          "title": "PDF Cyclo Naming Practice Drills (Pages 10–11)",
          "items": [
            {
              "prompt": "Page 10 Set 1A",
              "img": "assets/ch01/v_p10_cyclo1_A.png",
              "answer": "Chlorocyclopropane"
            },
            {
              "prompt": "Page 10 Set 1B",
              "img": "assets/ch01/p10_02_Im2.png",
              "answer": "Cyclobutane"
            },
            {
              "prompt": "Page 10 Set 2A",
              "img": "assets/ch01/p10_04_Im3.png",
              "answer": "Cyclopentane"
            },
            {
              "prompt": "Page 10 Set 2B",
              "img": "assets/ch01/p10_03_Im4.png",
              "answer": "Cyclohexane"
            },
            {
              "prompt": "Page 11 Set 1A",
              "img": "assets/ch01/p11_01_Im1.png",
              "answer": "1,2-Dimethylcyclopentane"
            },
            {
              "prompt": "Page 11 Set 1B",
              "img": "assets/ch01/p11_02_Im2.png",
              "answer": "1-Ethyl-3-methylcyclohexane (alphabetical tie-break: ethyl = 1, methyl = 3)"
            },
            {
              "prompt": "Page 11 Set 2A",
              "img": "assets/ch01/p11_03_Im3.png",
              "answer": "2-Ethyl-1,4-dimethylcyclohexane (locant set 1,2,4 beats 1,3,4)"
            },
            {
              "prompt": "Page 11 Set 2B",
              "img": "assets/ch01/p11_04_Im4.png",
              "answer": "3-Ethyl-1,1-dimethylcyclohexane (locant set 1,1,3 beats 1,3,3)"
            },
            {
              "prompt": "Page 11 Set 3A",
              "img": "assets/ch01/p11_05_Im5.png",
              "answer": "1-Cyclopropylbutane (4-C open chain > 3-C ring)"
            },
            {
              "prompt": "Page 11 Set 3B",
              "img": "assets/ch01/p11_06_Im6.png",
              "answer": "3-Cyclopropylbut-1-ene (open chain has double bond; numbering from alkene end gives 1-ene, 3-cyclopropyl)"
            },
            {
              "prompt": "Page 11 Set 3C",
              "img": "assets/ch01/p11_07_Im7.png",
              "answer": "2-Butylcyclopropanecarboxylic acid (ring bears PFG –COOH directly &rarr; Special Suffix-2)"
            },
            {
              "prompt": "Page 11 Set 4A",
              "img": "assets/ch01/p11_08_Im8.png",
              "answer": "2-Cyclopropylethanoic acid (open chain bears PFG –COOH)"
            },
            {
              "prompt": "Page 11 Set 4B",
              "img": "assets/ch01/p11_09_Im9.png",
              "answer": "4-Ethyl-1,1-dimethylcyclohexane (locant set 1,1,4 beats 1,4,4)"
            },
            {
              "prompt": "Page 11 Set 4C",
              "img": "assets/ch01/p11_10_Im10.png",
              "answer": "1-Ethyl-4-methoxycyclohexane (1,4 tie-break: ethyl before methoxy alphabetically)"
            }
          ]
        }
      ],
      "cqs": [
        21
      ]
    },
    {
      "id": "sec-benzene",
      "title": "10. IUPAC Naming of Benzene Derivatives",
      "blocks": [
        {
          "type": "bullets",
          "title": "6 Golden Rules for Aromatic / Benzene Derivatives (PDF Page 12)",
          "items": [
            "<b>Rule 1:</b> If a benzene ring has one standard functional group, its <b>common name is retained</b> in IUPAC (Toluene, Phenol, Aniline, Benzaldehyde, Benzoic acid, Anisole).",
            "<b>Rule 2:</b> If more than one functional group/substituent is present, number the ring to give the PFG locant 1 and follow the <b>lowest locant rule</b> (then alphabetical order).",
            "<b>Rule 3:</b> If a hydrocarbon has both an open chain and benzene ring, except for Methyl (Toluene) and Ethyl (Ethylbenzene), the <b>open part is preferred as parent</b> when longer or branched (e.g., 1-phenylpropane).",
            "<b>Rule 4:</b> If only one part has a functional group (or multiple bond), <b>that part is chosen as the main parent</b>.",
            "<b>Rule 5:</b> If both parts have functional groups, the part containing the <b>Principal Functional Group (PFG)</b> is taken as the main parent.",
            "<b>Rule 6:</b> If there is still a tie/choice (e.g., same FG on both), priority is given to the <b>open chain</b> (or ring if benzene has retained parent — check context carefully)."
          ]
        },
        {
          "type": "drills",
          "title": "PDF Benzene Derivative Drills (Page 12)",
          "items": [
            {
              "prompt": "Set 1 (Left to Right)",
              "img": "assets/ch01/p12_01_Im1.png",
              "answer": "Methylbenzene (Toluene); Ethylbenzene; Chlorobenzene; Nitrobenzene"
            },
            {
              "prompt": "Set 2 (Left to Right)",
              "img": "assets/ch01/p12_02_Im2.png",
              "answer": "Benzenamine (Aniline); Phenol; Benzaldehyde; Benzoic acid"
            }
          ]
        }
      ],
      "cqs": [
        22
      ]
    },
    {
      "id": "sec-complex-common",
      "title": "11. Complex Substituents & Essential Common Names",
      "blocks": [
        {
          "type": "images",
          "title": "Complex Substituents (PDF Page 13)",
          "items": [
            {
              "src": "assets/ch01/v_p13_complex_sub.png",
              "caption": "Left col: 1-methylethyl (isopropyl), 1,1-dimethylethyl (tert-butyl), 1-methylpropyl (sec-butyl) | Right col: 2-ethylbutyl, 2,2-dimethylpropyl (neopentyl)"
            }
          ]
        },
        {
          "type": "table",
          "title": "Complete Common Names Reference (PDF Pages 13–14 Filled In)",
          "headers": [
            "Common Prefix / Term",
            "Structure / Formula",
            "Key Identifying Rule"
          ],
          "rows": [
            [
              "<b>Iso</b>",
              "(CH<sub>3</sub>)<sub>2</sub>CH–(CH<sub>2</sub>)<sub>n</sub>–",
              "Single methyl branch on the second-to-last carbon (e.g., isopropyl, isobutyl)."
            ],
            [
              "<b>Neo</b>",
              "(CH<sub>3</sub>)<sub>3</sub>C–CH<sub>2</sub>–",
              "Two methyl branches on the second-to-last carbon (quaternary C; minimum 5 carbons)."
            ],
            [
              "<b>Vinyl</b>",
              "CH<sub>2</sub>=CH–",
              "Free valency directly on an <i>sp</i><sup>2</sup> alkene carbon (ethenyl)."
            ],
            [
              "<b>Allyl</b>",
              "CH<sub>2</sub>=CH–CH<sub>2</sub>–",
              "Free valency on an <i>sp</i><sup>3</sup> carbon adjacent to a C=C bond (prop-2-en-1-yl)."
            ],
            [
              "<b>Propargyl</b>",
              "HC&equiv;C–CH<sub>2</sub>–",
              "Free valency on an <i>sp</i><sup>3</sup> carbon adjacent to a C&equiv;C bond (prop-2-yn-1-yl)."
            ],
            [
              "<b>n- (normal)</b>",
              "CH<sub>3</sub>(CH<sub>2</sub>)<sub>n</sub>–",
              "Completely unbranched straight alkyl chain attached at a terminal carbon."
            ],
            [
              "<b>sec- (secondary)</b>",
              "CH<sub>3</sub>CH<sub>2</sub>CH(CH<sub>3</sub>)–",
              "Free valency on a 2&deg; carbon (e.g., sec-butyl)."
            ],
            [
              "<b>tert- (tertiary)</b>",
              "(CH<sub>3</sub>)<sub>3</sub>C–",
              "Free valency on a 3&deg; carbon (e.g., tert-butyl)."
            ],
            [
              "<b>Gem (geminal)</b>",
              "R–CHX<sub>2</sub>",
              "Two identical groups attached to the <b>same</b> carbon atom."
            ],
            [
              "<b>Vic (vicinal)</b>",
              "X–CH<sub>2</sub>–CH<sub>2</sub>–X",
              "Two identical groups attached to <b>adjacent</b> carbon atoms."
            ],
            [
              "<b>Alkylidene</b>",
              "R–CH=",
              "Divalent group with both free valencies on the <b>same</b> carbon (e.g., ethylidene)."
            ],
            [
              "<b>Alkylene</b>",
              "–CH<sub>2</sub>–CH<sub>2</sub>–",
              "Divalent group with free valencies on <b>different/adjacent</b> carbons (e.g., ethylene)."
            ],
            [
              "<b>Benzyl</b>",
              "C<sub>6</sub>H<sub>5</sub>–CH<sub>2</sub>–",
              "1 H removed from the methyl group of toluene."
            ],
            [
              "<b>Benzal</b>",
              "C<sub>6</sub>H<sub>5</sub>–CH=",
              "2 H removed from the methyl group of toluene."
            ],
            [
              "<b>Benzo</b>",
              "C<sub>6</sub>H<sub>5</sub>–C&equiv;",
              "3 H removed from the methyl group of toluene."
            ]
          ]
        }
      ],
      "cqs": [
        23,
        24
      ]
    }
  ],
  "conceptQuestions": [
    {
      "id": 1,
      "tag": "NCERT Class 11",
      "question": "What was the major significance of Kolbe's synthesis of acetic acid?",
      "options": [
        {
          "text": "It demonstrated that organic compounds could be synthesized from inorganic sources."
        },
        {
          "text": "It proved that all acids are organic in nature."
        },
        {
          "text": "It introduced the concept of polymers."
        },
        {
          "text": "It was the first discovery of an organic molecule."
        }
      ],
      "answer": 0,
      "explanation": "Following F. Wöhler's synthesis of urea (1828), Kolbe's synthesis of acetic acid (1845) from inorganic starting materials conclusively demonstrated that organic compounds can be synthesized from inorganic sources in a laboratory, overturning Berzelius's Vital Force Theory (NCERT Class 11, Unit 12)."
    },
    {
      "id": 2,
      "tag": "JEE Mains 2024",
      "question": "Bond line formula of HOCH(CN)<sub>2</sub> is:",
      "options": [
        {
          "img": "assets/ch01/p01_01_Im1.png"
        },
        {
          "img": "assets/ch01/p01_02_Im2.png"
        },
        {
          "img": "assets/ch01/p01_03_Im3.png"
        },
        {
          "img": "assets/ch01/p01_04_Im4.png"
        }
      ],
      "answer": 3,
      "explanation": "In a bond-line structural formula, carbon and hydrogen atoms attached to carbon are NOT written explicitly; vertices represent carbon atoms while heteroatoms/functional groups (–OH, –CN) are shown. Options (1), (2), and (3) explicitly write the central C/CH, whereas Option (4) correctly omits the central CH vertex and displays only the bonds to –OH and two –CN groups."
    },
    {
      "id": 3,
      "tag": "Hybridization",
      "question": "The order of bond strength among <i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>, and <i>sp</i> hybridized bonds is:",
      "options": [
        {
          "text": "<i>sp</i><sup>3</sup> &gt; <i>sp</i><sup>2</sup> &gt; <i>sp</i>"
        },
        {
          "text": "<i>sp</i><sup>2</sup> &gt; <i>sp</i><sup>3</sup> &gt; <i>sp</i>"
        },
        {
          "text": "<i>sp</i> &gt; <i>sp</i><sup>2</sup> &gt; <i>sp</i><sup>3</sup>"
        },
        {
          "text": "<i>sp</i><sup>3</sup> = <i>sp</i><sup>2</sup> = <i>sp</i>"
        }
      ],
      "answer": 2,
      "explanation": "As % <i>s</i>-character increases (<i>sp</i> 50% &gt; <i>sp</i><sup>2</sup> 33.3% &gt; <i>sp</i><sup>3</sup> 25%), hybrid orbitals become shorter and closer to the nucleus, leading to stronger orbital overlap and higher bond enthalpy. Hence bond strength order is <b><i>sp</i> &gt; <i>sp</i><sup>2</sup> &gt; <i>sp</i><sup>3</sup></b> (NCERT Class 11, Unit 12)."
    },
    {
      "id": 4,
      "tag": "NEET 2018",
      "question": "Which of the following molecules represents the order of hybridization <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>, <i>sp</i>, <i>sp</i> from left to right atoms?",
      "options": [
        {
          "text": "HC&equiv;C–C&equiv;CH"
        },
        {
          "text": "CH<sub>2</sub>=CH–C&equiv;CH"
        },
        {
          "text": "CH<sub>3</sub>–CH=CH–CH<sub>3</sub>"
        },
        {
          "text": "CH<sub>2</sub>=CH–CH=CH<sub>2</sub>"
        }
      ],
      "answer": 1,
      "explanation": "Count σ bonds on each carbon from left to right in CH<sub>2</sub>=CH–C&equiv;CH: C1 (3 σ &rarr; <i>sp</i><sup>2</sup>), C2 (3 σ &rarr; <i>sp</i><sup>2</sup>), C3 (2 σ &rarr; <i>sp</i>), C4 (2 σ &rarr; <i>sp</i>). Thus Option (2) matches <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>, <i>sp</i>, <i>sp</i>."
    },
    {
      "id": 5,
      "tag": "Hybridization",
      "question": "Sequence of hybridization in CH<sub>3</sub>–CH=CH–CN (including N):",
      "options": [
        {
          "text": "<i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>, <i>sp</i>, <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>"
        },
        {
          "text": "<i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>"
        },
        {
          "text": "<i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>, <i>sp</i>, <i>sp</i>"
        },
        {
          "text": "<i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>, <i>sp</i>, <i>sp</i><sup>2</sup>"
        }
      ],
      "answer": 2,
      "explanation": "In CH<sub>3</sub>–CH=CH–C&equiv;N: C1 (–CH<sub>3</sub>, 4 σ) = <i>sp</i><sup>3</sup>; C2 (=CH–, 3 σ) = <i>sp</i><sup>2</sup>; C3 (=CH–, 3 σ) = <i>sp</i><sup>2</sup>; C4 (–C&equiv;N, 2 σ) = <i>sp</i>; N (&equiv;N:, 1 σ + 1 lone pair = steric number 2) = <i>sp</i>. Sequence: <b><i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>, <i>sp</i><sup>2</sup>, <i>sp</i>, <i>sp</i></b>."
    },
    {
      "id": 6,
      "tag": "3D Representation",
      "question": "Which of the following molecules does NOT require a wedge–dash representation for its structure?",
      "options": [
        {
          "text": "Ethane (C<sub>2</sub>H<sub>6</sub>)"
        },
        {
          "text": "Methane (CH<sub>4</sub>)"
        },
        {
          "text": "Water (H<sub>2</sub>O)"
        },
        {
          "text": "Carbon dioxide (CO<sub>2</sub>)"
        }
      ],
      "answer": 3,
      "explanation": "Carbon dioxide (O=C=O) is strictly linear (<i>sp</i> hybridized, 180&deg;) so all atoms lie along a single straight line in the plane of the paper — no out-of-plane wedge or dash bonds are needed. (Methane and Ethane are 3D tetrahedral molecules requiring wedge–dash; CO<sub>2</sub> is the textbook linear answer.)"
    },
    {
      "id": 7,
      "tag": "JEE Mains 2024",
      "question": "In the given compound CH<sub>3</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>3</sub>, the number of 2&deg; carbon atom/s is _____.",
      "options": [
        {
          "text": "Three"
        },
        {
          "text": "One"
        },
        {
          "text": "Two"
        },
        {
          "text": "Four"
        }
      ],
      "answer": 1,
      "explanation": "In 2,4-dimethylpentane: all four terminal –CH<sub>3</sub> carbons are 1&deg;; C2 and C4 (each attached to 3 carbons) are 3&deg;; only the central –CH<sub>2</sub>– (C3) is directly bonded to two carbon atoms. Therefore, there is <b>One</b> 2&deg; carbon atom."
    },
    {
      "id": 8,
      "tag": "JEE Mains 2025",
      "question": "Which of the following has &ldquo;two secondary hydrogens&rdquo;?",
      "options": [
        {
          "text": "2,2,3,3-Tetramethylpentane"
        },
        {
          "text": "2,2,4,4-Tetramethylheptane"
        },
        {
          "text": "4-Ethyl-2,2-dimethylhexane"
        },
        {
          "text": "None of these"
        }
      ],
      "answer": 0,
      "explanation": "Draw 2,2,3,3-tetramethylpentane: (CH<sub>3</sub>)<sub>3</sub>C–C(CH<sub>3</sub>)<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>. C2 and C3 are 4&deg; (0 H), C1/C5/methyls are 1&deg;, and ONLY C4 (–CH<sub>2</sub>–) is a 2&deg; carbon, carrying exactly <b>two secondary (2&deg;) hydrogens</b>. Option (2) has three –CH<sub>2</sub>– groups (six 2&deg; H) and Option (3) also has three –CH<sub>2</sub>– groups (six 2&deg; H)."
    },
    {
      "id": 9,
      "tag": "Degree of Alcohol",
      "question": "Which of the following compounds is a secondary (2&deg;) alcohol?",
      "options": [
        {
          "img": "assets/ch01/v_p04_cq9_1.png"
        },
        {
          "img": "assets/ch01/v_p04_cq9_2.png"
        },
        {
          "img": "assets/ch01/v_p04_cq9_3.png"
        },
        {
          "img": "assets/ch01/v_p04_cq9_4.png"
        }
      ],
      "answer": 2,
      "explanation": "(1) Benzyl alcohol (Ph–CH<sub>2</sub>OH) is a 1&deg; alcohol; (2) 2-Phenylpropan-2-ol (Ph–C(CH<sub>3</sub>)<sub>2</sub>OH) is a 3&deg; alcohol; <b>(3) 1-Phenylethanol (Ph–CH(CH<sub>3</sub>)OH)</b> has –OH attached to a carbon bonded to two other carbons (benzene C and –CH<sub>3</sub>) &rarr; <b>2&deg; alcohol</b>; (4) Phenol is an aromatic phenolic compound."
    },
    {
      "id": 10,
      "tag": "Degree of Halogen",
      "question": "Which of the following is the correct classification for neopentyl chloride (C(CH<sub>3</sub>)<sub>3</sub>CH<sub>2</sub>Cl)?",
      "options": [
        {
          "text": "Primary (1&deg;)"
        },
        {
          "text": "Secondary (2&deg;)"
        },
        {
          "text": "Tertiary (3&deg;)"
        },
        {
          "text": "Quaternary (4&deg;)"
        }
      ],
      "answer": 0,
      "explanation": "In (CH<sub>3</sub>)<sub>3</sub>C–CH<sub>2</sub>–Cl, the chlorine atom is attached to the –CH<sub>2</sub>– carbon, which is directly bonded to only ONE other carbon atom. Therefore, neopentyl chloride is a <b>Primary (1&deg;)</b> alkyl halide (even though the adjacent carbon is 4&deg;)."
    },
    {
      "id": 11,
      "tag": "Degree of Amine",
      "question": "Which of the following is a 1&deg; amine?",
      "options": [
        {
          "img": "assets/ch01/v_p06_cq11_1.png"
        },
        {
          "text": "(CH<sub>3</sub>)<sub>3</sub>C–NH<sub>2</sub>"
        },
        {
          "text": "CH<sub>3</sub>NH<sub>2</sub>"
        },
        {
          "text": "All of these"
        }
      ],
      "answer": 3,
      "explanation": "The degree of an amine equals the number of carbon atoms directly attached to the nitrogen atom (NOT the degree of the carbon!). In (1) Aniline (Ph–NH<sub>2</sub>), (2) <i>tert</i>-butylamine ((CH<sub>3</sub>)<sub>3</sub>C–NH<sub>2</sub>), and (3) Methylamine (CH<sub>3</sub>NH<sub>2</sub>), nitrogen is bonded to only 1 carbon (–NH<sub>2</sub> group). Hence <b>All of these</b> are 1&deg; amines."
    },
    {
      "id": 12,
      "tag": "Degree of Unsaturation",
      "question": "D.B.E (Double Bond Equivalent) of the given compound is:",
      "img": "assets/ch01/v_p06_cq12.png",
      "options": [
        {
          "text": "12"
        },
        {
          "text": "13"
        },
        {
          "text": "14"
        },
        {
          "text": "15"
        }
      ],
      "answer": 2,
      "explanation": "Count Rings + π bonds directly from the structure: <b>4 rings</b> (two benzene rings + two fused cyclohexane rings) + <b>6 π</b> (from the two aromatic rings) + <b>1 π</b> (vinyl group at top right) + <b>2 π</b> (ethynyl triple bond at bottom right) + <b>1 π</b> (C=O of –COOH at bottom) = 4 + 6 + 1 + 2 + 1 = <b>14</b>."
    },
    {
      "id": 13,
      "tag": "NEET 2024",
      "question": "Match List-I (Molecule) with List-II (Number and type of bonds between two carbon atoms):<br><table class='mini-table'><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. Ethane</td><td>I. One σ-bond and two π-bonds</td></tr><tr><td>B. Ethene</td><td>II. Two π-bonds</td></tr><tr><td>C. Carbon molecule, C<sub>2</sub></td><td>III. One σ-bond</td></tr><tr><td>D. Ethyne</td><td>IV. One σ-bond and one π-bond</td></tr></table>",
      "options": [
        {
          "text": "A-III, B-IV, C-II, D-I"
        },
        {
          "text": "A-III, B-IV, C-I, D-II"
        },
        {
          "text": "A-I, B-IV, C-II, D-III"
        },
        {
          "text": "A-IV, B-III, C-II, D-I"
        }
      ],
      "answer": 0,
      "explanation": "Ethane (C–C): 1 σ bond (<b>A-III</b>); Ethene (C=C): 1 σ + 1 π (<b>B-IV</b>); C<sub>2</sub> molecule (per MOT, NCERT Class 11 Chemical Bonding): bond order 2 consisting of <b>two π-bonds</b> only (<b>C-II</b>); Ethyne (C&equiv;C): 1 σ + 2 π (<b>D-I</b>)."
    },
    {
      "id": 14,
      "tag": "JEE Mains 2024",
      "question": "Functional group present in Sulphonic acid is:",
      "options": [
        {
          "text": "–SO<sub>4</sub>H"
        },
        {
          "text": "–SO<sub>3</sub>H"
        },
        {
          "text": "–S(=O)–OH"
        },
        {
          "text": "–SO<sub>2</sub>"
        }
      ],
      "answer": 1,
      "explanation": "Sulphonic acids contain the functional group <b>–SO<sub>3</sub>H</b> (–S(=O)<sub>2</sub>–OH), ranking #2 right after carboxylic acids in the IUPAC priority table (NCERT Class 11, Unit 12)."
    },
    {
      "id": 15,
      "tag": "Hydrocarbons",
      "question": "Which of the following statements is TRUE about saturated hydrocarbons?",
      "options": [
        {
          "text": "They contain at least one double or triple bond."
        },
        {
          "text": "They follow the general formula C<sub>n</sub>H<sub>2n+2</sub>."
        },
        {
          "text": "They are always aromatic."
        },
        {
          "text": "They include alkynes."
        }
      ],
      "answer": 1,
      "explanation": "Acyclic saturated hydrocarbons (alkanes) contain only C–C and C–H single bonds and follow the general molecular formula <b>C<sub>n</sub>H<sub>2n+2</sub></b>."
    },
    {
      "id": 16,
      "tag": "JEE Mains 2024",
      "question": "The molecular formula of second homologue in the homologous series of monocarboxylic acid is _______.",
      "options": [
        {
          "text": "C<sub>3</sub>H<sub>6</sub>O<sub>2</sub>"
        },
        {
          "text": "C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>"
        },
        {
          "text": "CH<sub>2</sub>O"
        },
        {
          "text": "C<sub>2</sub>H<sub>2</sub>O<sub>2</sub>"
        }
      ],
      "answer": 1,
      "explanation": "Monocarboxylic acids follow C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub>. The 1st homologue (n=1) is methanoic acid (HCOOH, CH<sub>2</sub>O<sub>2</sub>); adding one –CH<sub>2</sub>– gives the 2nd homologue (n=2), ethanoic acid (CH<sub>3</sub>COOH) with molecular formula <b>C<sub>2</sub>H<sub>4</sub>O<sub>2</sub></b>."
    },
    {
      "id": 17,
      "tag": "JEE Mains 2022",
      "question": "The correct decreasing order of priority of functional groups in naming an organic compound as per IUPAC system of nomenclature is:",
      "options": [
        {
          "text": "–COOH &gt; –CONH<sub>2</sub> &gt; –COCl &gt; –CHO"
        },
        {
          "text": "–SO<sub>3</sub>H &gt; –COCl &gt; –CONH<sub>2</sub> &gt; –CN"
        },
        {
          "text": "–COOR &gt; –COCl &gt; –NH<sub>2</sub> &gt; &gt;C=O"
        },
        {
          "text": "–COOH &gt; –COOR &gt; –CONH<sub>2</sub> &gt; –COCl"
        }
      ],
      "answer": 1,
      "explanation": "Per IUPAC priority: –COOH &gt; –SO<sub>3</sub>H &gt; –COOR &gt; –COCl &gt; –CONH<sub>2</sub> &gt; –CN &gt; –CHO &gt; &gt;C=O &gt; –OH &gt; –NH<sub>2</sub>. Notice –COCl outranks –CONH<sub>2</sub> (ruling out 1 &amp; 4) and &gt;C=O outranks –NH<sub>2</sub> (ruling out 3). Only <b>Option (2)</b> is strictly correct."
    },
    {
      "id": 18,
      "tag": "JEE Mains 2024",
      "question": "IUPAC name of the compound CH<sub>3</sub>–CH(NH<sub>2</sub>)–CH<sub>2</sub>–CN is:",
      "options": [
        {
          "text": "2-Aminopentanenitrile"
        },
        {
          "text": "2-Aminobutanenitrile"
        },
        {
          "text": "3-Aminobutanenitrile"
        },
        {
          "text": "3-Aminopropanenitrile"
        }
      ],
      "answer": 2,
      "explanation": "–CN (nitrile) has higher priority than –NH<sub>2</sub> (amino). Include the nitrile carbon as C1: C1(CN)–C2(CH<sub>2</sub>)–C3(CH–NH<sub>2</sub>)–C4(CH<sub>3</sub>). A 4-carbon parent chain with amino at C3 gives <b>3-Aminobutanenitrile</b>."
    },
    {
      "id": 19,
      "tag": "JEE Mains 2022",
      "question": "The correct IUPAC name of the following compound is:",
      "img": "assets/ch01/p10_01_Im1.png",
      "options": [
        {
          "text": "4-methyl-2-nitro-5-oxohept-3-enal"
        },
        {
          "text": "4-methyl-5-oxo-2-nitrohept-3-enal"
        },
        {
          "text": "4-methyl-6-nitro-3-oxohept-4-enal"
        },
        {
          "text": "6-formyl-4-methyl-2-nitrohex-3-enal"
        }
      ],
      "answer": 2,
      "explanation": "Aldehyde (–CHO) is the Principal Functional Group, so the chain starts from the right end: C1(–CHO)–C2(–CH<sub>2</sub>–)–C3(–C=O)–C4(–C(CH<sub>3</sub>)=)–C5(=CH–)–C6(–CH(NO<sub>2</sub>)–)–C7(–CH<sub>3</sub>). Listing substituents alphabetically (methyl, nitro, oxo) gives <b>4-methyl-6-nitro-3-oxohept-4-enal</b>."
    },
    {
      "id": 20,
      "tag": "JEE Mains 2024",
      "question": "Given below are two statements:<br><b>Statement I:</b> IUPAC name of HO–CH<sub>2</sub>–(CH<sub>2</sub>)<sub>3</sub>–CH<sub>2</sub>–COCH<sub>3</sub> is 7-hydroxyheptan-2-one.<br><b>Statement II:</b> 2-oxoheptan-7-ol is the correct IUPAC name for the above compound.",
      "options": [
        {
          "text": "Statement I is correct, but Statement II is incorrect."
        },
        {
          "text": "Both Statement I and Statement II are incorrect."
        },
        {
          "text": "Both Statement I and Statement II are correct."
        },
        {
          "text": "Statement I is incorrect, but Statement II is correct."
        }
      ],
      "answer": 0,
      "explanation": "Ketone (&gt;C=O) has higher priority than alcohol (–OH). Number from the right so the ketone gets locant 2 and –OH becomes the secondary prefix 'hydroxy' at C7 &rarr; <b>7-hydroxyheptan-2-one</b>. Statement I is correct and Statement II is incorrect."
    },
    {
      "id": 21,
      "tag": "JEE Mains 2020",
      "question": "The IUPAC name of the following compound is:",
      "img": "assets/ch01/p11_11_Im11.png",
      "options": [
        {
          "text": "3-bromo-5-methylcyclopentanoic acid"
        },
        {
          "text": "4-bromo-2-methylcyclopentane carboxylic acid"
        },
        {
          "text": "3-bromo-5-methylcyclopentane carboxylic acid"
        },
        {
          "text": "5-bromo-3-methylcyclopentanoic acid"
        }
      ],
      "answer": 1,
      "explanation": "–COOH directly attached to a ring takes the special suffix <b>cyclopentanecarboxylic acid</b> (ring carbon attached to –COOH = C1). Numbering counter-clockwise gives substituents at <b>(2, 4)</b> (2-methyl, 4-bromo), which beats clockwise (3, 5) by the lowest locant rule. Writing alphabetically: <b>4-bromo-2-methylcyclopentane carboxylic acid</b>."
    },
    {
      "id": 22,
      "tag": "JEE Mains 2019",
      "question": "The correct IUPAC name of the following compound is:",
      "img": "assets/ch01/p13_01_Im1.png",
      "options": [
        {
          "text": "5-chloro-4-methyl-1-nitrobenzene"
        },
        {
          "text": "2-methyl-5-nitro-1-chlorobenzene"
        },
        {
          "text": "3-chloro-4-methyl-1-nitrobenzene"
        },
        {
          "text": "2-chloro-1-methyl-4-nitrobenzene"
        }
      ],
      "answer": 3,
      "explanation": "For a trisubstituted benzene with –CH<sub>3</sub>, –Cl, and –NO<sub>2</sub> (all prefix-only substituents when benzene is parent), choose numbering that produces the lowest locant set: C1(–CH<sub>3</sub>), C2(–Cl), C4(–NO<sub>2</sub>) gives <b>(1, 2, 4)</b> (lower than 1,2,5 or 1,3,4). Writing substituents alphabetically gives <b>2-chloro-1-methyl-4-nitrobenzene</b>."
    },
    {
      "id": 23,
      "tag": "Parent Chain",
      "question": "Total number of carbon atoms present in the parent chain is:",
      "img": "assets/ch01/v_p13_cq23.png",
      "options": [
        {
          "text": "5"
        },
        {
          "text": "6"
        },
        {
          "text": "7"
        },
        {
          "text": "None of these"
        }
      ],
      "answer": 3,
      "explanation": "Do not stop at the straight horizontal chain (7 carbons)! Trace from the left propyl group (3 C) &rarr; central carbon (1 C) &rarr; downward to the lower quaternary carbon (1 C) &rarr; right propyl branch (3 C) = <b>3 + 1 + 1 + 3 = 8 carbons</b> in the longest continuous chain! Since 8 is not listed, the answer is <b>None of these</b>."
    },
    {
      "id": 24,
      "tag": "JEE Mains 2024",
      "question": "Common name of Benzene-1,2-diol is:",
      "options": [
        {
          "text": "quinol"
        },
        {
          "text": "resorcinol"
        },
        {
          "text": "catechol"
        },
        {
          "text": "o-cresol"
        }
      ],
      "answer": 2,
      "explanation": "Memorize the three benzenediols (NCERT): Benzene-1,2-diol = <b>Catechol</b>; Benzene-1,3-diol = Resorcinol; Benzene-1,4-diol = Quinol (Hydroquinone). <i>o</i>-Cresol is 2-methylphenol."
    }
  ],
  "mockQuestions": [
    {
      "id": 1,
      "type": "Single Choice",
      "question": "The IUPAC name of the given compound is:",
      "img": "assets/ch01/p16_01_Im0.png",
      "options": [
        {
          "text": "4-Methylpent-3-en-2-ol"
        },
        {
          "text": "3-Methylpent-3-en-2-ol"
        },
        {
          "text": "4-Methylpent-2-en-2-ol"
        },
        {
          "text": "4-Methylpent-3-en-1-ol"
        }
      ],
      "answer": 0,
      "explanation": "5-carbon chain; –OH (PFG) gets lowest locant (C2), double bond at C3=C4, methyl substituent at C4 &rarr; <b>4-Methylpent-3-en-2-ol</b>."
    },
    {
      "id": 2,
      "type": "Single Choice",
      "question": "The correct IUPAC name of the given compound is:",
      "img": "assets/ch01/p16_02_Im1.png",
      "options": [
        {
          "text": "2-methyl-5-hydroxy-hex-3-enoic acid"
        },
        {
          "text": "5-Hydroxy-2-methylpent-3-enoic acid"
        },
        {
          "text": "5-Hydroxy-2-methylhex-2-enoic acid"
        },
        {
          "text": "5-Hydroxy-2-methylhex-3-enoic acid"
        }
      ],
      "answer": 3,
      "explanation": "–COOH is C1 on a 6-carbon chain (hex). Methyl at C2, double bond at C3, –OH (prefix hydroxy) at C5. Alphabetical order: 'hydroxy' before 'methyl' &rarr; <b>5-Hydroxy-2-methylhex-3-enoic acid</b>."
    },
    {
      "id": 3,
      "type": "Statement I & II",
      "question": "Given below are two statements:<br><b>Statement I:</b> The IUPAC name of the given compound is 2,5,6-Trimethyloctane.<br><b>Statement II:</b> During IUPAC naming, the numbering is done in such a way that the branched carbon atoms get the lowest possible numbers.",
      "img": "assets/ch01/p16_03_Im2.png",
      "options": [
        {
          "text": "Statement I is incorrect, but Statement II is correct."
        },
        {
          "text": "Statement I is correct, but Statement II is incorrect."
        },
        {
          "text": "Both Statement I and Statement II are correct."
        },
        {
          "text": "Both Statement I and Statement II are incorrect."
        }
      ],
      "answer": 2,
      "explanation": "Longest chain has 8 carbons. Numbering left-to-right gives locant set (2, 5, 6), which is lower than right-to-left (3, 4, 7) at the first point of difference (2 &lt; 3). Both Statement I and Statement II are correct."
    },
    {
      "id": 4,
      "type": "Single Choice",
      "question": "The correct IUPAC name of the given compound is:",
      "img": "assets/ch01/p16_04_Im3.png",
      "options": [
        {
          "text": "3-bromo-4-chlorohex-3-ene"
        },
        {
          "text": "4-bromo-3-chlorohex-3-ene"
        },
        {
          "text": "3-bromo-4-chlorohex-2-ene"
        },
        {
          "text": "3-chloro-4-bromohex-3-ene"
        }
      ],
      "answer": 0,
      "explanation": "The hex-3-ene chain is symmetrical from both ends (substituents at 3 and 4 either way). By alphabetical tie-break, 'bromo' gets C3 and 'chloro' gets C4 &rarr; <b>3-bromo-4-chlorohex-3-ene</b>."
    },
    {
      "id": 5,
      "type": "Single Choice",
      "question": "The correct IUPAC name of the given compound is:",
      "img": "assets/ch01/p16_05_Im4.png",
      "options": [
        {
          "text": "4-Formyl-3-oxobutanoic acid"
        },
        {
          "text": "3-Formyl-4-oxobutanoic acid"
        },
        {
          "text": "3-Oxo-4-formylbutanoic acid"
        },
        {
          "text": "3-Formyl-4-oxopentanoic acid"
        }
      ],
      "answer": 1,
      "explanation": "–COOH is C1; the 4-carbon chain includes one aldehyde carbon as C4 (=O &rarr; 4-oxo) while the second –CHO branch on C3 is outside the parent chain (3-formyl). Alphabetically: <b>3-Formyl-4-oxobutanoic acid</b>."
    },
    {
      "id": 6,
      "type": "Single Choice",
      "question": "The structure of <i>tert</i>-butyl group is:",
      "options": [
        {
          "img": "assets/ch01/p16_06_Im5.png"
        },
        {
          "img": "assets/ch01/p17_01_Im0.png"
        },
        {
          "img": "assets/ch01/p17_02_Im1.png"
        },
        {
          "img": "assets/ch01/p17_03_Im2.png"
        }
      ],
      "answer": 0,
      "explanation": "A <i>tert</i>-butyl group has 4 carbons with the free valency on the 3&deg; carbon: (CH<sub>3</sub>)<sub>3</sub>C–, shown in <b>Option (1)</b>. Options (2), (3), and (4) are <i>sec</i>-butyl, isobutyl, and <i>n</i>-butyl respectively."
    },
    {
      "id": 7,
      "type": "Single Choice",
      "question": "Which nomenclature is <b>NOT</b> according to the IUPAC system?",
      "options": [
        {
          "img": "assets/ch01/p17_04_Im3.png"
        },
        {
          "img": "assets/ch01/p17_05_Im4.png"
        },
        {
          "img": "assets/ch01/p17_06_Im5.png"
        },
        {
          "img": "assets/ch01/p17_07_Im6.png"
        }
      ],
      "answer": 2,
      "explanation": "In Option (3), CH&equiv;C–CH=CH–CH=CH<sub>2</sub> has double bonds at C1 and C3 and triple bond at C5 (correct name: <b>Hexa-1,3-dien-5-yne</b>), NOT Hexane-1,5-dien-3-yne."
    },
    {
      "id": 8,
      "type": "Single Choice",
      "question": "The given compound contains:",
      "img": "assets/ch01/p17_08_Im7.png",
      "options": [
        {
          "text": "Twelve 1&deg; 'H' atoms only"
        },
        {
          "text": "Two 2&deg; and twelve 1&deg; 'H' atoms"
        },
        {
          "text": "Two 3&deg; 'H' atoms only"
        },
        {
          "text": "Twelve 1&deg; and two 3&deg; 'H' atoms"
        }
      ],
      "answer": 3,
      "explanation": "In 2,3-dimethylbutane, there are four –CH<sub>3</sub> groups (4 &times; 3 = <b>12 primary H</b>) and two –CH– groups (2 &times; 1 = <b>2 tertiary H</b>), with zero 2&deg; H."
    },
    {
      "id": 9,
      "type": "Single Choice",
      "question": "The correct IUPAC name of the given compound is:",
      "img": "assets/ch01/p17_09_Im8.png",
      "options": [
        {
          "text": "2,3-Dibromo-1-phenylpentane"
        },
        {
          "text": "2,4-Dibromo-1-phenylpentane"
        },
        {
          "text": "2,3-Dibromo-1-pentylbenzene"
        },
        {
          "text": "1,3-Dibromo-2-phenylpentane"
        }
      ],
      "answer": 0,
      "explanation": "The 5-carbon open chain carries two bromo substituents, so it is the parent chain (pentane). Numbering from the phenyl end gives locants (1, 2, 3) &rarr; <b>2,3-Dibromo-1-phenylpentane</b>."
    },
    {
      "id": 10,
      "type": "Single Choice",
      "question": "The correct IUPAC name of the given compound is:",
      "img": "assets/ch01/p17_10_Im9.png",
      "options": [
        {
          "text": "1-Hydroxy-3,4-dimethylbenzene"
        },
        {
          "text": "3,4-Dimethyl-1-hydroxybenzene"
        },
        {
          "text": "3,4-methylphenol"
        },
        {
          "text": "3,4-Dimethylphenol"
        }
      ],
      "answer": 3,
      "explanation": "Phenol is a retained IUPAC parent name (–OH at C1). Numbering around the ring for lowest locants puts the two methyl groups at C3 and C4 &rarr; <b>3,4-Dimethylphenol</b>."
    },
    {
      "id": 11,
      "type": "Single Choice",
      "question": "The correct structure of <b>2-methyl-4-propylheptane</b> is:",
      "options": [
        {
          "img": "assets/ch01/p17_11_Im10.png"
        },
        {
          "img": "assets/ch01/p17_12_Im11.png"
        },
        {
          "img": "assets/ch01/p17_13_Im12.png"
        },
        {
          "img": "assets/ch01/p17_14_Im13.png"
        }
      ],
      "answer": 0,
      "explanation": "<b>Option (1)</b> has a 7-carbon parent chain with a 1-carbon methyl branch at C2 (from right) and a 3-carbon propyl branch at C4. Option (2) has an ethyl branch, Option (3) lacks the C4 substituent, and Option (4) lacks the C2 methyl."
    },
    {
      "id": 12,
      "type": "Single Choice",
      "question": "The compound which contains all the four 1&deg;, 2&deg;, 3&deg; and 4&deg; types of carbon atoms is:",
      "options": [
        {
          "text": "2,3-dimethylpentane"
        },
        {
          "text": "2,3,3-trimethylpentane"
        },
        {
          "text": "2,3,4-trichloromethylpentane"
        },
        {
          "text": "3,3-dimethylpentane"
        }
      ],
      "answer": 1,
      "explanation": "In <b>2,3,3-trimethylpentane</b>, CH<sub>3</sub>–CH(CH<sub>3</sub>)–C(CH<sub>3</sub>)<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>: terminal methyls are 1&deg;, C4 is 2&deg;, C2 is 3&deg;, and C3 is 4&deg;."
    },
    {
      "id": 13,
      "type": "Single Choice",
      "question": "The correct IUPAC name of the given compound is:",
      "img": "assets/ch01/p17_15_Im14.png",
      "options": [
        {
          "text": "4-methylpent-2-ene"
        },
        {
          "text": "2-methylpent-3-yne"
        },
        {
          "text": "4-methylpent-2-yne"
        },
        {
          "text": "4-methylbut-2-yne"
        }
      ],
      "answer": 2,
      "explanation": "Longest chain is 5 carbons containing a triple bond. Give the triple bond the lowest locant (C2 from right) rather than the methyl substituent &rarr; <b>4-methylpent-2-yne</b>."
    },
    {
      "id": 14,
      "type": "Match List",
      "question": "Match List-I (Functional groups) with List-II (IUPAC group prefix):<br><table class='mini-table'><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. –Br</td><td>I. Hydroxy</td></tr><tr><td>B. –OH</td><td>II. Formyl</td></tr><tr><td>C. –CHO</td><td>III. Bromo</td></tr><tr><td>D. –NH<sub>2</sub></td><td>IV. Amino</td></tr></table>",
      "options": [
        {
          "text": "A-III, B-I, C-II, D-IV"
        },
        {
          "text": "A-III, B-II, C-IV, D-I"
        },
        {
          "text": "A-III, B-IV, C-I, D-II"
        },
        {
          "text": "A-II, B-III, C-IV, D-I"
        }
      ],
      "answer": 0,
      "explanation": "Standard IUPAC prefixes: –Br = Bromo (III), –OH = Hydroxy (I), –CHO = Formyl (II), –NH<sub>2</sub> = Amino (IV) &rarr; <b>A-III, B-I, C-II, D-IV</b>."
    },
    {
      "id": 15,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p18_01_Im0.png",
      "options": [
        {
          "text": "4-methylhex-3-en-2-one"
        },
        {
          "text": "3-methylhex-3-en-2-one"
        },
        {
          "text": "4-methylhex-4-en-2-one"
        },
        {
          "text": "3-methylhex-3-en-5-one"
        }
      ],
      "answer": 0,
      "explanation": "Number from the right to give the ketone (PFG) locant 2: C1(CH<sub>3</sub>)–C2(C=O)–C3(CH)=C4(C–CH<sub>3</sub>)–C5(CH<sub>2</sub>)–C6(CH<sub>3</sub>) &rarr; <b>4-methylhex-3-en-2-one</b>."
    },
    {
      "id": 16,
      "type": "Single Choice",
      "question": "The number of σ and π bonds in acetophenone are respectively:",
      "img": "assets/ch01/p18_02_Im1.png",
      "options": [
        {
          "text": "6, 4"
        },
        {
          "text": "9, 3"
        },
        {
          "text": "12, 4"
        },
        {
          "text": "17, 4"
        }
      ],
      "answer": 3,
      "explanation": "Acetophenone (C<sub>8</sub>H<sub>8</sub>O) has 17 atoms and 1 ring. Total σ bonds = (N<sub>atoms</sub> &minus; 1) + N<sub>rings</sub> = (17 &minus; 1) + 1 = <b>17 σ</b>. π bonds = 3 (benzene ring) + 1 (C=O) = <b>4 π</b>."
    },
    {
      "id": 17,
      "type": "Statement I & II",
      "question": "Given below are two statements:<br><b>Statement I:</b> IUPAC name of CH<sub>3</sub>CH(NH<sub>2</sub>)CH<sub>2</sub>CH<sub>3</sub> is butan-2-amine.<br><b>Statement II:</b> IUPAC name of CH<sub>3</sub>(CH<sub>2</sub>)<sub>2</sub>CONH<sub>2</sub> is butanamide.",
      "options": [
        {
          "text": "Statement I is incorrect, but Statement II is correct."
        },
        {
          "text": "Statement I is correct, but Statement II is incorrect."
        },
        {
          "text": "Both Statement I and Statement II are correct."
        },
        {
          "text": "Both Statement I and Statement II are incorrect."
        }
      ],
      "answer": 2,
      "explanation": "CH<sub>3</sub>CH(NH<sub>2</sub>)CH<sub>2</sub>CH<sub>3</sub> has 4 carbons with –NH<sub>2</sub> at C2 (butan-2-amine). CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CONH<sub>2</sub> has 4 carbons including the amide carbon (butanamide). Both statements are correct."
    },
    {
      "id": 18,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p18_03_Im2.png",
      "options": [
        {
          "text": "3-phenylhexanal"
        },
        {
          "text": "2-phenylhexanal"
        },
        {
          "text": "3-phenylhexanol"
        },
        {
          "text": "3-phenylpentanal"
        }
      ],
      "answer": 0,
      "explanation": "Open chain bears –CHO (PFG, C1) and has 6 carbons total (C1=CHO, C2=CH<sub>2</sub>, C3=CH(Ph), C4=CH<sub>2</sub>, C5=CH<sub>2</sub>, C6=CH<sub>3</sub>) &rarr; <b>3-phenylhexanal</b>."
    },
    {
      "id": 19,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p18_04_Im3.png",
      "options": [
        {
          "text": "2-chlorobut-1-yne"
        },
        {
          "text": "3-chlorobut-2-yne"
        },
        {
          "text": "3-chlorobut-1-yne"
        },
        {
          "text": "1-chlorobut-3-yne"
        }
      ],
      "answer": 2,
      "explanation": "Multiple bond (triple bond) has higher priority than halo substituent (–Cl). Numbering from the alkyne end gives C1&equiv;C2 and Cl at C3 on a 4-carbon chain &rarr; <b>3-chlorobut-1-yne</b>."
    },
    {
      "id": 20,
      "type": "Match List",
      "question": "Match List-I (IUPAC name) with List-II (Functional group):<br><table class='mini-table'><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. Ethoxyethane</td><td>I. –NO<sub>2</sub></td></tr><tr><td>B. Pentanenitrile</td><td>II. –O–</td></tr><tr><td>C. 1-Nitrobutane</td><td>III. –C&equiv;N</td></tr><tr><td>D. Benzoic acid</td><td>IV. –COOH</td></tr></table>",
      "options": [
        {
          "text": "A-II, B-III, C-IV, D-I"
        },
        {
          "text": "A-III, B-II, C-IV, D-I"
        },
        {
          "text": "A-II, B-I, C-III, D-IV"
        },
        {
          "text": "A-II, B-III, C-I, D-IV"
        }
      ],
      "answer": 3,
      "explanation": "Ethoxyethane is an ether (–O–, II); Pentanenitrile is a nitrile (–C&equiv;N, III); 1-Nitrobutane has –NO<sub>2</sub> (I); Benzoic acid has –COOH (IV) &rarr; <b>A-II, B-III, C-I, D-IV</b>."
    },
    {
      "id": 21,
      "type": "Single Choice",
      "question": "The correct structure of <b>7-methyl-4-propyloct-3-ene</b> is:",
      "options": [
        {
          "img": "assets/ch01/p19_01_Im0.png"
        },
        {
          "img": "assets/ch01/p19_02_Im1.png"
        },
        {
          "img": "assets/ch01/p19_03_Im2.png"
        },
        {
          "img": "assets/ch01/p19_04_Im3.png"
        }
      ],
      "answer": 0,
      "explanation": "<b>Option (1)</b> has an 8-carbon main chain (oct) with a double bond at C3=C4 (left-to-right), a 3-carbon propyl branch at C4, and a methyl branch at C7."
    },
    {
      "id": 22,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p19_05_Im4.png",
      "options": [
        {
          "text": "1-iodohex-2-ene"
        },
        {
          "text": "2-iodo-1-methylpent-1-ene"
        },
        {
          "text": "2-iodohex-2-ene"
        },
        {
          "text": "2-iodohex-1-ene"
        }
      ],
      "answer": 3,
      "explanation": "Longest chain including the C=C bond has 6 carbons starting at the terminal =CH<sub>2</sub> (C1), with –I attached to C2 &rarr; <b>2-iodohex-1-ene</b>."
    },
    {
      "id": 23,
      "type": "Assertion–Reason",
      "question": "<b>Assertion (A):</b> HOCH<sub>2</sub>(CH<sub>2</sub>)<sub>3</sub>CH<sub>2</sub>COCH<sub>3</sub> will be named as 7-hydroxyheptan-2-one and not as 2-oxoheptan-7-ol.<br><b>Reason (R):</b> Priority of alcohols is higher than ketones during IUPAC naming.",
      "options": [
        {
          "text": "A is true but R is false."
        },
        {
          "text": "A is false but R is true."
        },
        {
          "text": "Both A and R are true and R is the correct explanation of A."
        },
        {
          "text": "Both A and R are true but R is NOT the correct explanation of A."
        }
      ],
      "answer": 0,
      "explanation": "Assertion (A) is true because the compound is named 7-hydroxyheptan-2-one. Reason (R) is <b>false</b> because ketones have HIGHER priority than alcohols in IUPAC nomenclature."
    },
    {
      "id": 24,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p19_06_Im5.png",
      "options": [
        {
          "text": "2,3,4,5-tetramethylhexane"
        },
        {
          "text": "2,3,4-trimethylhexane"
        },
        {
          "text": "2,3,4-tetramethylheptane"
        },
        {
          "text": "2,3,4,5-tetramethylheptane"
        }
      ],
      "answer": 0,
      "explanation": "The longest continuous chain has 6 carbons (hexane) with four methyl substituents at positions 2, 3, 4, and 5 &rarr; <b>2,3,4,5-tetramethylhexane</b>."
    },
    {
      "id": 25,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p19_07_Im6.png",
      "options": [
        {
          "text": "3-bromo-2-chloropropan-1-ol"
        },
        {
          "text": "2-bromo-3-chloropropan-1-ol"
        },
        {
          "text": "2-bromo-3-chloropropan-2-ol"
        },
        {
          "text": "2-bromo-4-chloropropan-1-ol"
        }
      ],
      "answer": 1,
      "explanation": "–OH is the PFG, so C1 is the carbon attached to –OH, C2 carries –Br, and C3 carries –Cl on a 3-carbon chain &rarr; <b>2-bromo-3-chloropropan-1-ol</b>."
    },
    {
      "id": 26,
      "type": "Single Choice",
      "question": "The correct IUPAC name among the following is:",
      "options": [
        {
          "img": "assets/ch01/p19_08_Im7.png",
          "text": "2-methylhex-2-ene"
        },
        {
          "img": "assets/ch01/p20_01_Im0.png",
          "text": "1-chlorobut-2-yne"
        },
        {
          "img": "assets/ch01/p20_02_Im1.png",
          "text": "2-iodopentanal"
        },
        {
          "img": "assets/ch01/p20_03_Im2.png",
          "text": "pent-2-ynoic acid"
        }
      ],
      "answer": 0,
      "explanation": "<b>Option (1)</b> correctly depicts a 6-carbon chain with a double bond at C2 and methyl at C2 (2-methylhex-2-ene). Option (2) is 1-chlorobut-1-yne; Option (3) is 5-iodo-3-methylpentanal; Option (4) is pent-2-enoic acid (double bond, not triple)."
    },
    {
      "id": 27,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p20_04_Im3.png",
      "options": [
        {
          "text": "3,7-dimethyldecane"
        },
        {
          "text": "3,6-dimethylnonane"
        },
        {
          "text": "3,7-dimethylnonane"
        },
        {
          "text": "2,7-dimethylnonane"
        }
      ],
      "answer": 2,
      "explanation": "Count the main zig-zag chain carefully: 9 carbons total (nonane), with symmetrical methyl branches at C3 and C7 &rarr; <b>3,7-dimethylnonane</b>."
    },
    {
      "id": 28,
      "type": "Single Choice",
      "question": "The third member of the homologous series of aliphatic aldehydes has the structure:",
      "options": [
        {
          "text": "CH<sub>3</sub>CH<sub>2</sub>CHO"
        },
        {
          "text": "CH<sub>3</sub>(CH<sub>2</sub>)<sub>2</sub>CHO"
        },
        {
          "text": "CH<sub>3</sub>COCH<sub>2</sub>CH<sub>3</sub>"
        },
        {
          "text": "CH<sub>3</sub>COCH<sub>3</sub>"
        }
      ],
      "answer": 0,
      "explanation": "Aliphatic aldehydes: 1st member = HCHO (methanal), 2nd = CH<sub>3</sub>CHO (ethanal), 3rd = <b>CH<sub>3</sub>CH<sub>2</sub>CHO</b> (propanal)."
    },
    {
      "id": 29,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p20_05_Im4.png",
      "options": [
        {
          "text": "2-hydroxycyclopent-3-en-1-one"
        },
        {
          "text": "2-hydroxycyclopent-1-en-2-one"
        },
        {
          "text": "2-hydroxycyclopent-2-en-1-one"
        },
        {
          "text": "2-hydroxycyclopent-2-yn-1-one"
        }
      ],
      "answer": 2,
      "explanation": "Ketone (&gt;C=O) is PFG (C1). Number towards the C=C double bond and –OH so both get locant 2 &rarr; <b>2-hydroxycyclopent-2-en-1-one</b>."
    },
    {
      "id": 30,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p20_06_Im5.png",
      "options": [
        {
          "text": "Ethyl propanoate"
        },
        {
          "text": "Methyl propanoate"
        },
        {
          "text": "Methyl butanoate"
        },
        {
          "text": "Ethyl butanoate"
        }
      ],
      "answer": 2,
      "explanation": "Esters are named <i>alkyl alkanoate</i>. The group on –O– is a 1-carbon <b>Methyl</b>, and the acyl chain including C=O has 4 carbons (<b>butanoate</b>) &rarr; <b>Methyl butanoate</b>."
    },
    {
      "id": 31,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p20_07_Im6.png",
      "options": [
        {
          "text": "4-Amino-2-methylbutan-1-ol"
        },
        {
          "text": "2-Amino-4-methylbutan-1-ol"
        },
        {
          "text": "4-Amino-2-methylbutan-2-ol"
        },
        {
          "text": "4-Hydroxy-2-methylbutan-1-amine"
        }
      ],
      "answer": 0,
      "explanation": "–OH outranks –NH<sub>2</sub>, so C1 is attached to –OH. On the 4-carbon chain, methyl is at C2 and –NH<sub>2</sub> (prefix amino) is at C4 &rarr; <b>4-Amino-2-methylbutan-1-ol</b>."
    },
    {
      "id": 32,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p20_08_Im7.png",
      "options": [
        {
          "text": "1-fluorohex-2-en-3-ol"
        },
        {
          "text": "6-fluorohex-3-en-5-ol"
        },
        {
          "text": "3-fluorohex-1-en-2-ol"
        },
        {
          "text": "1-fluorohex-3-en-2-ol"
        }
      ],
      "answer": 3,
      "explanation": "Number from the fluoro/alcohol end so –OH (PFG) gets the lowest locant (C2): C1(CH<sub>2</sub>F)–C2(CH–OH)–C3(CH)=C4(CH)–C5(CH<sub>2</sub>)–C6(CH<sub>3</sub>) &rarr; <b>1-fluorohex-3-en-2-ol</b>."
    },
    {
      "id": 33,
      "type": "Single Choice",
      "question": "In the hydrocarbon <b>CH<sub>3</sub>(6)–CH(5)=CH(4)–CH<sub>2</sub>(3)–C(2)&equiv;CH(1)</b>, the state of hybridization of carbon 1, 3 and 5 are in the following sequence:",
      "options": [
        {
          "text": "<i>sp</i>, <i>sp</i><sup>2</sup>, <i>sp</i><sup>3</sup>"
        },
        {
          "text": "<i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>, <i>sp</i>"
        },
        {
          "text": "<i>sp</i><sup>2</sup>, <i>sp</i>, <i>sp</i><sup>3</sup>"
        },
        {
          "text": "<i>sp</i>, <i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup>"
        }
      ],
      "answer": 3,
      "explanation": "C1 is triply bonded (&equiv;CH) &rarr; <b><i>sp</i></b>; C3 has all single bonds (–CH<sub>2</sub>–) &rarr; <b><i>sp</i><sup>3</sup></b>; C5 is doubly bonded (=CH–) &rarr; <b><i>sp</i><sup>2</sup></b>. Sequence: <b><i>sp</i>, <i>sp</i><sup>3</sup>, <i>sp</i><sup>2</sup></b>."
    },
    {
      "id": 34,
      "type": "Single Choice",
      "question": "IUPAC name of the given compound is:",
      "img": "assets/ch01/p21_01_Im0.png",
      "options": [
        {
          "text": "5-methyl-3-propylnonane"
        },
        {
          "text": "3-methyl-5-propylnonane"
        },
        {
          "text": "7-methyl-5-propylnonane"
        },
        {
          "text": "5-methyl-7-propylnonane"
        }
      ],
      "answer": 1,
      "explanation": "Longest continuous chain has 9 carbons (nonane). Numbering from the right gives locant set (3, 5) — 3-methyl and 5-propyl — which is lower than (5, 7) from the left &rarr; <b>3-methyl-5-propylnonane</b>."
    },
    {
      "id": 35,
      "type": "Single Choice",
      "question": "The correct decreasing order of priority of functional groups for IUPAC naming is:",
      "options": [
        {
          "text": "–SO<sub>3</sub>H, –OH, –COCl, &gt;C=C&lt;"
        },
        {
          "text": "–COOH, –SO<sub>3</sub>H, –COOR, –OH"
        },
        {
          "text": "–C=C, –NH<sub>2</sub>, –OH, &gt;C=O"
        },
        {
          "text": "–CN, –CONH<sub>2</sub>, –OH, &gt;C=O"
        }
      ],
      "answer": 1,
      "explanation": "Following the master IUPAC priority table: <b>–COOH &gt; –SO<sub>3</sub>H &gt; –COOR &gt; –OH</b> (Option 2)."
    },
    {
      "id": 36,
      "type": "Statement I & II",
      "question": "Given below are two statements:<br><b>Statement I:</b> The correct IUPAC name of Compound I is 2-methylcyclohexanol.<br><b>Statement II:</b> IUPAC name of Compound II is 1-phenyl nitromethane.",
      "imgs": [
        {
          "src": "assets/ch01/p21_02_Im1.png",
          "caption": "Compound I"
        },
        {
          "src": "assets/ch01/p21_03_Im2.png",
          "caption": "Compound II"
        }
      ],
      "options": [
        {
          "text": "Statement I is correct, but Statement II is incorrect."
        },
        {
          "text": "Statement I is incorrect, but Statement II is correct."
        },
        {
          "text": "Both Statement I and Statement II are correct."
        },
        {
          "text": "Both Statement I and Statement II are incorrect."
        }
      ],
      "answer": 0,
      "explanation": "Compound I is indeed <b>2-methylcyclohexanol</b> (Statement I correct). Compound II has –NO<sub>2</sub> directly on the benzene ring — it is <b>nitrobenzene</b>, NOT 1-phenylnitromethane (Statement II incorrect)."
    },
    {
      "id": 37,
      "type": "Single Choice",
      "question": "The general molecular formula which represents the homologous series of alkanols is:",
      "options": [
        {
          "text": "C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub>"
        },
        {
          "text": "C<sub>n</sub>H<sub>2n</sub>O"
        },
        {
          "text": "C<sub>n</sub>H<sub>2n+1</sub>O"
        },
        {
          "text": "C<sub>n</sub>H<sub>2n+2</sub>O"
        }
      ],
      "answer": 3,
      "explanation": "Saturated aliphatic alcohols (alkanols) have formula R–OH = C<sub>n</sub>H<sub>2n+1</sub>OH, which simplifies to <b>C<sub>n</sub>H<sub>2n+2</sub>O</b> (e.g., CH<sub>4</sub>O, C<sub>2</sub>H<sub>6</sub>O)."
    },
    {
      "id": 38,
      "type": "Single Choice",
      "question": "The compound having <b>2 degrees of unsaturation</b> is:",
      "options": [
        {
          "img": "assets/ch01/p21_04_Im3.png"
        },
        {
          "img": "assets/ch01/p21_05_Im4.png"
        },
        {
          "img": "assets/ch01/p21_06_Im5.png"
        },
        {
          "img": "assets/ch01/p21_07_Im6.png"
        }
      ],
      "answer": 0,
      "explanation": "<b>Option (1)</b> is spiro[2.3]hexane: <b>2 rings + 0 π = 2 DU</b>. Option (2) has 1 ring + 2 π = 3 DU; Option (3) is naphthalene (2 rings + 5 π = 7 DU); Option (4) has 3 double bonds = 3 DU."
    },
    {
      "id": 39,
      "type": "Single Choice",
      "question": "Which of the following selected principal carbon chains is <b>correct</b>?",
      "options": [
        {
          "img": "assets/ch01/p21_08_Im7.png"
        },
        {
          "img": "assets/ch01/p21_09_Im8.png"
        },
        {
          "img": "assets/ch01/p21_10_Im9.png"
        },
        {
          "img": "assets/ch01/p21_11_Im10.png"
        }
      ],
      "answer": 3,
      "explanation": "The principal chain MUST include the PFG and maximum multiple bonds. Options (1) and (2) omit –OH / –COOH; Option (3) omits the C=C bond. Only <b>Option (4)</b> correctly includes both the –OH bearing carbon and the C=C double bond."
    },
    {
      "id": 40,
      "type": "Single Choice",
      "question": "The IUPAC name of the following compound is:",
      "img": "assets/ch01/p21_12_Im11.png",
      "options": [
        {
          "text": "1,1,7,7-tetramethyl-2,5-octadiene"
        },
        {
          "text": "2,8-dimethyl-3,6-decadiene"
        },
        {
          "text": "1,5-di-iso-propyl-1,4-hexadiene"
        },
        {
          "text": "2,8-dimethyl-4,6-decadiene"
        }
      ],
      "answer": 3,
      "explanation": "Expand the terminal isopropyl and sec-butyl ends: longest chain has 10 carbons (decadiene). Numbering from the right gives double bonds at C4 and C6 (locants 4,6 vs 4,6 symmetrical) and methyls at C2 and C8 (from left: 2,8; from right: 3,9 &rarr; choose 2,8) &rarr; <b>2,8-dimethyl-4,6-decadiene</b>."
    },
    {
      "id": 41,
      "type": "Statement I & II",
      "question": "Given below are two statements:<br><b>Statement I:</b> IUPAC name of the given compound is 2-Chloro-6-methyl-5-nitrobenzene.<br><b>Statement II:</b> For tri-substituted benzene derivatives, the compounds are named by identifying substituent positions on the ring by following the lowest locant rule.",
      "img": "assets/ch01/p22_01_Im0.png",
      "options": [
        {
          "text": "Statement-I is correct, but Statement-II is incorrect."
        },
        {
          "text": "Statement-I is incorrect, but Statement-II is correct."
        },
        {
          "text": "Both Statement-I and Statement-II are correct."
        },
        {
          "text": "Both Statement-I and Statement-II are incorrect."
        }
      ],
      "answer": 1,
      "explanation": "For the 1,2,3-trisubstituted benzene shown, the lowest locant set is (1, 2, 3) &rarr; 1-Chloro-2-methyl-3-nitrobenzene, so Statement I (locants 2,5,6) is <b>incorrect</b>. Statement II correctly states the NCERT lowest locant rule."
    },
    {
      "id": 42,
      "type": "Single Choice",
      "question": "The correct IUPAC name(s) is/are:<br>A. But-2-ene &nbsp;&nbsp; B. But-1-ene &nbsp;&nbsp; C. But-3-ene",
      "options": [
        {
          "text": "A and B only"
        },
        {
          "text": "A only"
        },
        {
          "text": "B and C only"
        },
        {
          "text": "A, B and C"
        }
      ],
      "answer": 0,
      "explanation": "But-2-ene (A) and But-1-ene (B) are valid IUPAC names. 'But-3-ene' (C) violates the lowest locant rule because numbering from the opposite end makes it But-1-ene."
    },
    {
      "id": 43,
      "type": "Single Choice",
      "question": "Examine the following structures (A) and (B). Which of the following statements is correct?",
      "imgs": [
        {
          "src": "assets/ch01/p22_02_Im1.png",
          "caption": "(A)"
        },
        {
          "src": "assets/ch01/p22_03_Im2.png",
          "caption": "(B)"
        }
      ],
      "options": [
        {
          "text": "A is tertiary alcohol while B is tertiary amine"
        },
        {
          "text": "A is primary alcohol while B is primary amine"
        },
        {
          "text": "A is tertiary alcohol while B is primary amine"
        },
        {
          "text": "A is primary alcohol while B is tertiary amine"
        }
      ],
      "answer": 2,
      "explanation": "In (A), –OH is bonded to a 3&deg; carbon &rarr; <b>tertiary (3&deg;) alcohol</b>. In (B), –NH<sub>2</sub> has nitrogen bonded to only ONE carbon &rarr; <b>primary (1&deg;) amine</b>!"
    },
    {
      "id": 44,
      "type": "Statement I & II",
      "question": "Given below are two statements:<br><b>Statement I:</b> The correct structure of 2-Ethyl-4-methylhexa-1,4-diene is shown below.<br><b>Statement II:</b> If two substituents are found in equivalent positions, the lower number is given to the one coming first in alphabetical listing.",
      "img": "assets/ch01/p22_04_Im3.png",
      "options": [
        {
          "text": "Statement-I is correct, but Statement-II is incorrect."
        },
        {
          "text": "Statement-I is incorrect, but Statement-II is correct."
        },
        {
          "text": "Both Statement-I and Statement-II are correct."
        },
        {
          "text": "Both Statement-I and Statement-II are incorrect."
        }
      ],
      "answer": 2,
      "explanation": "Tracing the 6-carbon diene chain from the left =CH<sub>2</sub>: C1=C2(Et)–C3(CH<sub>2</sub>)–C4(Me)=C5(CH)–C6(CH<sub>3</sub>) = 2-Ethyl-4-methylhexa-1,4-diene. Both Statement I and Statement II are correct."
    },
    {
      "id": 45,
      "type": "Single Choice",
      "question": "Number of carbon atoms in the principal carbon chain of the given compound are:",
      "img": "assets/ch01/p22_05_Im4.png",
      "options": [
        {
          "text": "4"
        },
        {
          "text": "3"
        },
        {
          "text": "2"
        },
        {
          "text": "5"
        }
      ],
      "answer": 1,
      "explanation": "The principal chain must contain BOTH the PFG (–COOH) and the C=C double bond: CH<sub>2</sub>=C(C<sub>2</sub>H<sub>5</sub>)–COOH (2-ethylprop-2-enoic acid) &rarr; <b>3 carbons</b> in the principal chain."
    },
    {
      "id": 46,
      "type": "Single Choice",
      "question": "The correct IUPAC name of &ldquo;2-chloro-3-butanol&rdquo; is:",
      "options": [
        {
          "text": "3-Chloro-2-hydroxybutane"
        },
        {
          "text": "3-Chlorobutan-2-ol"
        },
        {
          "text": "3-Hydroxy-2-chlorobutane"
        },
        {
          "text": "2-Chloro-3-hydroxybutane"
        }
      ],
      "answer": 1,
      "explanation": "–OH is the PFG and takes priority over –Cl in numbering. Re-numbering from the opposite end of the 4-carbon chain gives –OH at C2 and –Cl at C3 &rarr; <b>3-Chlorobutan-2-ol</b>."
    },
    {
      "id": 47,
      "type": "Single Choice",
      "question": "The IUPAC name of the given compound is:",
      "img": "assets/ch01/p22_06_Im5.png",
      "options": [
        {
          "text": "3-Methylcyclohex-2-en-1-one"
        },
        {
          "text": "2-Methyl-3-cyclohexenone"
        },
        {
          "text": "1-Oxo-3-methylcyclohexene"
        },
        {
          "text": "2-Oxo-6-methylcyclohexene"
        }
      ],
      "answer": 0,
      "explanation": "Ketone C=O is C1; number clockwise across the C2=C3 double bond so the alkene gets locant 2 and methyl sits at C3 &rarr; <b>3-Methylcyclohex-2-en-1-one</b>."
    },
    {
      "id": 48,
      "type": "Single Choice",
      "question": "Which of the following compounds is named correctly?",
      "options": [
        {
          "text": "(CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>CH<sub>2</sub>CHO &nbsp;(5-Methylhexan-1-al)"
        },
        {
          "text": "(CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>CH=CH–COOH &nbsp;(5-Methylhex-2-yn-1-oic acid)"
        },
        {
          "text": "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>CH(CH<sub>3</sub>)COOH &nbsp;(2-Methylhexanoic acid)"
        },
        {
          "text": "CH<sub>3</sub>CH<sub>2</sub>CH=CHCOCH<sub>3</sub> &nbsp;(Hex-3-en-5-one)"
        }
      ],
      "answer": 2,
      "explanation": "In <b>Option (3)</b>, the longest chain including –COOH has 6 carbons with methyl at C2 &rarr; <b>2-Methylhexanoic acid</b>. (1) is 4-methylpentanal; (2) has a double bond (-en-), not triple (-yn-); (4) should be numbered from the ketone end (Hex-3-en-2-one)."
    },
    {
      "id": 49,
      "type": "Single Choice",
      "question": "The correct IUPAC name among the following is:",
      "options": [
        {
          "text": "Pent-3-ene"
        },
        {
          "text": "Prop-1-en-2-yne"
        },
        {
          "text": "1-Methylpropane"
        },
        {
          "text": "Pent-2-ene"
        }
      ],
      "answer": 3,
      "explanation": "<b>Pent-2-ene</b> is valid. 'Pent-3-ene' violates lowest locant (it is Pent-2-ene); 'Prop-1-en-2-yne' is impossible (C2 would be pentavalent); '1-Methylpropane' is simply Butane."
    },
    {
      "id": 50,
      "type": "Single Choice",
      "question": "Degree of unsaturation in the following compound is:",
      "img": "assets/ch01/p23_01_Im0.png",
      "options": [
        {
          "text": "3"
        },
        {
          "text": "4"
        },
        {
          "text": "2"
        },
        {
          "text": "5"
        }
      ],
      "answer": 0,
      "explanation": "In CH<sub>3</sub>–C(=O)–CH<sub>2</sub>–C&equiv;N, there are 0 rings, 1 π bond in C=O, and 2 π bonds in C&equiv;N. Total DU = 1 + 2 = <b>3</b>."
    }
  ]
};
