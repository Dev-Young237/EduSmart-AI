export const coursesData = [
  {
    id: "course_math_olevel",
    name: "Mathematics (GCE O Level & BEPC)",
    desc: "Master algebra, quadratic functions, coordinate geometry, trigonometry, and statistics.",
    subject: "Mathematics",
    system: "Both",
    level: "O Level / BEPC",
    emoji: "∑",
    tone: "blue",
    progress: 68,
    totalLessons: 14,
    time: "4h 30min",
    chapters: [
      {
        id: "c_math_ch1",
        title: "Chapter 1: Quadratic Equations & Functions",
        lessons: [
          {
            id: "m1_l1",
            title: "1.1 Solving by Factorization & Inspection",
            duration: "18 min",
            type: "video_and_text",
            objectives: [
              "Identify quadratic expressions in standard form ax² + bx + c = 0",
              "Factorize trinomials with integer coefficients",
              "Apply the zero product principle to find distinct roots"
            ],
            summary: "Factorization requires finding two numbers whose product equals ac and whose sum equals b. Once expressed as (px + q)(rx + s) = 0, each factor can be equated to zero.",
            quiz: {
              question: "Find the roots of the equation x² - 7x + 12 = 0:",
              options: ["x = 2 or x = 6", "x = 3 or x = 4", "x = -3 or x = -4", "x = 1 or x = 12"],
              correctIndex: 1,
              explanation: "(x - 3)(x - 4) = 0 yields x = 3 or x = 4."
            }
          },
          {
            id: "m1_l2",
            title: "1.2 The Quadratic Formula & Discriminant Analysis",
            duration: "24 min",
            type: "video_and_text",
            objectives: [
              "Derive and memorize the quadratic formula",
              "Compute the discriminant Δ = b² - 4ac",
              "Predict the nature of roots (real and distinct, equal, or complex)"
            ],
            summary: "When an equation cannot be factorized readily or when examiners specify 'correct to 2 decimal places', the quadratic formula is the most reliable method.",
            quiz: {
              question: "What is the value of the discriminant for 2x² - 4x + 2 = 0?",
              options: ["Δ = 0", "Δ = 8", "Δ = -16", "Δ = 32"],
              correctIndex: 0,
              explanation: "Δ = (-4)² - 4(2)(2) = 16 - 16 = 0 (One repeated real root)."
            }
          },
          {
            id: "m1_l3",
            title: "1.3 Word Problems & Practical Applications",
            duration: "30 min",
            type: "text",
            objectives: [
              "Translate geometric and kinematic word statements into quadratic models",
              "Reject mathematically valid but physically impossible negative solutions"
            ],
            summary: "Word problems involving areas of rectangles, projectile paths, and consecutive integers often form Paper 2 section B questions.",
            quiz: {
              question: "The area of a rectangle is 60 cm². Its length is 7 cm more than its width. Find its width:",
              options: ["5 cm", "6 cm", "7 cm", "12 cm"],
              correctIndex: 0,
              explanation: "w(w + 7) = 60 => w² + 7w - 60 = 0 => (w + 12)(w - 5) = 0. Width must be positive: w = 5 cm."
            }
          }
        ]
      },
      {
        id: "c_math_ch2",
        title: "Chapter 2: Plane Trigonometry & Vectors",
        lessons: [
          {
            id: "m2_l1",
            title: "2.1 SOH CAH TOA & Special Angles",
            duration: "22 min",
            type: "video_and_text",
            objectives: [
              "Define sine, cosine, and tangent ratios in right-angled triangles",
              "State exact values for 30°, 45°, and 60°"
            ],
            summary: "Right-angled trigonometry is the foundation of navigation, bearings, and angles of elevation and depression.",
            quiz: {
              question: "What is the exact value of sin(30°)?",
              options: ["1/2", "√3/2", "1/√2", "1"],
              correctIndex: 0,
              explanation: "sin(30°) = 0.5 (or 1/2)."
            }
          }
        ]
      }
    ]
  },
  {
    id: "course_bio_olevel",
    name: "Biology & Human Physiology",
    desc: "Comprehensive exploration of cell ultrastructure, genetics, ecology, nutrition, and transport systems.",
    subject: "Biology",
    system: "Both",
    level: "O Level / Probatoire",
    emoji: "⌬",
    tone: "green",
    progress: 42,
    totalLessons: 12,
    time: "3h 50min",
    chapters: [
      {
        id: "c_bio_ch1",
        title: "Chapter 1: Cell Biology & Microscopy",
        lessons: [
          {
            id: "b1_l1",
            title: "1.1 Plant vs Animal Cell Ultrastructure",
            duration: "16 min",
            type: "video_and_text",
            objectives: [
              "Distinguish membrane-bound organelles under electron microscope",
              "Identify functions of chloroplasts, mitochondria, and ribosomes"
            ],
            summary: "Plant cells contain cellulose cell walls, large permanent central vacuoles, and chloroplasts containing chlorophyll, which are absent in animal cells.",
            quiz: {
              question: "Which organelle is responsible for aerobic cellular respiration producing ATP?",
              options: ["Mitochondrion", "Ribosome", "Golgi apparatus", "Endoplasmic reticulum"],
              correctIndex: 0,
              explanation: "Mitochondria generate energy via the Krebs cycle and oxidative phosphorylation."
            }
          }
        ]
      }
    ]
  },
  {
    id: "course_phys_alevel",
    name: "Physics (Mechanics, Electricity & Waves)",
    desc: "In-depth mechanics, Newton's laws, electric circuits, optics, nuclear physics and simple harmonic motion.",
    subject: "Physics",
    system: "Both",
    level: "A Level / Baccalauréat",
    emoji: "⚛",
    tone: "violet",
    progress: 31,
    totalLessons: 15,
    time: "5h 15min",
    chapters: [
      {
        id: "c_phys_ch1",
        title: "Chapter 1: Kinematics & Linear Dynamics",
        lessons: [
          {
            id: "p1_l1",
            title: "1.1 Equations of Uniformly Accelerated Motion",
            duration: "25 min",
            type: "video_and_text",
            objectives: [
              "Derive v = u + at, s = ut + 1/2 at², and v² = u² + 2as",
              "Solve free-fall trajectory problems with gravity g = 9.8 m/s²"
            ],
            summary: "Kinematic equations are only valid under constant linear acceleration.",
            quiz: {
              question: "A stone is dropped from rest from a cliff. Find its velocity after 3 seconds (take g = 9.8 m/s²):",
              options: ["29.4 m/s", "19.6 m/s", "44.1 m/s", "9.8 m/s"],
              correctIndex: 0,
              explanation: "v = u + gt = 0 + (9.8 * 3) = 29.4 m/s."
            }
          }
        ]
      }
    ]
  },
  {
    id: "course_chem_olevel",
    name: "Chemistry & Experimental Science",
    desc: "Periodic table trends, chemical bonding, stoichiometry, acids & bases, and organic functional groups.",
    subject: "Chemistry",
    system: "Both",
    level: "O Level / Probatoire",
    emoji: "⚗",
    tone: "orange",
    progress: 55,
    totalLessons: 10,
    time: "3h 20min",
    chapters: [
      {
        id: "c_chem_ch1",
        title: "Chapter 1: Atomic Structure & Chemical Bonding",
        lessons: [
          {
            id: "ch1_l1",
            title: "1.1 Ionic, Covalent and Metallic Bonds",
            duration: "20 min",
            type: "video_and_text",
            objectives: [
              "Describe electrostatic attraction between oppositely charged ions",
              "Draw Lewis dot structures for shared electron pairs"
            ],
            summary: "Electronegativity differences determine bond character between ionic and covalent.",
            quiz: {
              question: "Which of the following compounds exhibits strong ionic bonding?",
              options: ["NaCl", "CH4", "H2O", "CO2"],
              correctIndex: 0,
              explanation: "Sodium (metal) transfers its valence electron to chlorine (non-metal) forming Na⁺ and Cl⁻."
            }
          }
        ]
      }
    ]
  }
];
