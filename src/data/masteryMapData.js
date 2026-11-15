export const masteryMapData = [
  {
    subjectId: "subj_math",
    subjectName: "Mathematics / Mathématiques",
    icon: "∑",
    tone: "blue",
    color: "#3478f6",
    overallMastery: 78,
    chapters: [
      {
        id: "chap_m1",
        title: "Algebra & Polynomials",
        desc: "Fundamental operations, factorization, and polynomial equations",
        topics: [
          {
            id: "top_m1_1",
            name: "Quadratic Equations & Roots",
            concepts: [
              {
                id: "con_1",
                title: "Factorization of Quadratic Trinomials",
                state: "mastered", // 'mastered' | 'learning' | 'needs_work'
                score: 92,
                syllabusRef: "MINESEC-MAT-04.1",
                formula: "ax^2 + bx + c = (px + q)(rx + s)",
                desc: "Splitting the middle term and grouping common factors.",
                lessonId: "m1_l1",
                pastPaperRef: "GCE O Level 2023 Paper 1 Q1"
              },
              {
                id: "con_2",
                title: "Quadratic Formula & Discriminant Analysis",
                state: "learning",
                score: 68,
                syllabusRef: "MINESEC-MAT-04.2",
                formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
                desc: "Calculating Δ = b² - 4ac to determine root nature and computing approximations.",
                lessonId: "m1_l2",
                pastPaperRef: "GCE O Level 2022 Paper 2 Q2"
              },
              {
                id: "con_3",
                title: "Quadratic Word Problems & Geometric Optimization",
                state: "needs_work",
                score: 42,
                syllabusRef: "MINESEC-MAT-04.3",
                formula: "A(x) = x(L - x) \\implies \\text{Max at } x = \\frac{L}{2}",
                desc: "Translating perimeter, area, and speed-time word problems into quadratic models.",
                lessonId: "m1_l3",
                pastPaperRef: "GCE O Level 2021 Paper 2 Q4"
              }
            ]
          },
          {
            id: "top_m1_2",
            name: "Simultaneous Equations",
            concepts: [
              {
                id: "con_4",
                title: "Linear Elimination & Substitution",
                state: "mastered",
                score: 88,
                syllabusRef: "MINESEC-MAT-03.2",
                formula: "a_1 x + b_1 y = c_1, \\quad a_2 x + b_2 y = c_2",
                desc: "Solving two linear equations in two unknown variables.",
                lessonId: "m1_l1",
                pastPaperRef: "BEPC 2024 Math Q2"
              },
              {
                id: "con_5",
                title: "Non-Linear Simultaneous Systems (One Linear, One Quadratic)",
                state: "learning",
                score: 62,
                syllabusRef: "MINESEC-MAT-05.1",
                formula: "y = mx + c \\quad \\& \\quad x^2 + y^2 = r^2",
                desc: "Expressing one variable from linear equation and substituting into quadratic circle/curve equation.",
                lessonId: "m1_l2",
                pastPaperRef: "GCE O Level 2023 Paper 2 Q1"
              }
            ]
          }
        ]
      },
      {
        id: "chap_m2",
        title: "Trigonometry & Geometry",
        desc: "Triangles, trigonometric ratios, circles, and vectors",
        topics: [
          {
            id: "top_m2_1",
            name: "Right-Angled Trigonometry",
            concepts: [
              {
                id: "con_6",
                title: "Pythagoras' Theorem in Plane Figures",
                state: "mastered",
                score: 95,
                syllabusRef: "MINESEC-GEO-02.1",
                formula: "a^2 + b^2 = c^2",
                desc: "Calculating unknown side lengths of right-angled triangles in 2D and 3D.",
                lessonId: "m2_l1",
                pastPaperRef: "GCE O Level 2023 Paper 1 Q6"
              },
              {
                id: "con_7",
                title: "SOH CAH TOA & Angles of Elevation",
                state: "mastered",
                score: 84,
                syllabusRef: "MINESEC-GEO-03.1",
                formula: "\\sin \\theta = \\frac{O}{H}, \\quad \\cos \\theta = \\frac{A}{H}, \\quad \\tan \\theta = \\frac{O}{A}",
                desc: "Solving survey problems, heights of towers, and distance between boats.",
                lessonId: "m2_l1",
                pastPaperRef: "BEPC 2023 Math Q3"
              },
              {
                id: "con_8",
                title: "Sine and Cosine Rules for Non-Right Triangles",
                state: "needs_work",
                score: 45,
                syllabusRef: "MINESEC-GEO-04.2",
                formula: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}, \\quad a^2 = b^2 + c^2 - 2bc \\cos A",
                desc: "Handling ambiguous cases and bearing problems in oblique triangles.",
                lessonId: "m2_l1",
                pastPaperRef: "GCE O Level 2022 Paper 2 Q7"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    subjectId: "subj_phys",
    subjectName: "Physics / Physique",
    icon: "⚛",
    tone: "violet",
    color: "#7c6cdb",
    overallMastery: 65,
    chapters: [
      {
        id: "chap_p1",
        title: "Mechanics & Kinematics",
        desc: "Motion in one and two dimensions, Newton's laws, momentum, and energy",
        topics: [
          {
            id: "top_p1_1",
            name: "Uniform Accelerated Motion",
            concepts: [
              {
                id: "con_9",
                title: "Linear Kinematic Equations (SUVAT)",
                state: "mastered",
                score: 86,
                syllabusRef: "MINESEC-PHY-01.1",
                formula: "v = u + at, \\quad s = ut + \\frac{1}{2}at^2, \\quad v^2 = u^2 + 2as",
                desc: "Solving uniform linear acceleration and braking distance problems.",
                lessonId: "p1_l1",
                pastPaperRef: "Probatoire 2023 Phys Q1"
              },
              {
                id: "con_10",
                title: "Free Fall & Gravity Acceleration",
                state: "learning",
                score: 70,
                syllabusRef: "MINESEC-PHY-01.3",
                formula: "g = 9.8 \\text{ m/s}^2, \\quad h = \\frac{v^2}{2g}",
                desc: "Objects dropped or thrown vertically upwards ignoring air drag.",
                lessonId: "p1_l1",
                pastPaperRef: "GCE O Level 2022 Paper 1 Q4"
              },
              {
                id: "con_11",
                title: "Projectile Motion in 2 Dimensions",
                state: "needs_work",
                score: 38,
                syllabusRef: "MINESEC-PHY-02.1",
                formula: "R = \\frac{u^2 \\sin(2\\theta)}{g}, \\quad H = \\frac{u^2 \\sin^2 \\theta}{2g}",
                desc: "Resolving velocity into horizontal (constant) and vertical (accelerated) components.",
                lessonId: "p1_l1",
                pastPaperRef: "GCE A Level 2022 Paper 2 Q1"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    subjectId: "subj_bio",
    subjectName: "Biology / SVTEEHB",
    icon: "⌬",
    tone: "green",
    color: "#10b981",
    overallMastery: 72,
    chapters: [
      {
        id: "chap_b1",
        title: "Cell Biology & Physiology",
        desc: "Cell structure, enzymes, transport across membranes, and respiration",
        topics: [
          {
            id: "top_b1_1",
            name: "Cell Ultrastructure",
            concepts: [
              {
                id: "con_12",
                title: "Plant vs Animal Organelles",
                state: "mastered",
                score: 91,
                syllabusRef: "MINESEC-BIO-01.1",
                formula: "\\text{Chloroplast, Vacuole, Cell Wall vs Centrioles}",
                desc: "Organelle structure, electron microscopy diagrams, and functions.",
                lessonId: "b1_l1",
                pastPaperRef: "GCE O Level 2023 Paper 1 Q12"
              },
              {
                id: "con_13",
                title: "Photosynthesis Biochemistry",
                state: "learning",
                score: 65,
                syllabusRef: "MINESEC-BIO-02.4",
                formula: "6CO_2 + 6H_2O \\rightarrow C_6H_{12}O_6 + 6O_2",
                desc: "Light-dependent photolysis and light-independent Calvin cycle.",
                lessonId: "b1_l1",
                pastPaperRef: "BEPC 2023 SVT Q1"
              },
              {
                id: "con_14",
                title: "Cellular Respiration & ATP Yield",
                state: "needs_work",
                score: 48,
                syllabusRef: "MINESEC-BIO-02.5",
                formula: "C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + 38\\text{ ATP}",
                desc: "Glycolysis, Krebs cycle in mitochondrial matrix, and oxidative phosphorylation.",
                lessonId: "b1_l1",
                pastPaperRef: "GCE A Level 2022 Paper 1 Q1"
              }
            ]
          }
        ]
      }
    ]
  }
];
