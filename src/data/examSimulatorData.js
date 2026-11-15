export const examSimulations = [
  {
    id: "sim_gce_o_math_2023",
    title: "GCE Ordinary Level — Mathematics Paper 1 (MCQ & Short Answer)",
    system: "Anglophone",
    exam: "GCE Ordinary Level",
    subject: "Mathematics",
    year: "2023 Session",
    durationSeconds: 5400, // 1 hour 30 minutes (90 min)
    passingPercentage: 50,
    instructions: "Answer all questions. Calculators and geometrical instruments are permitted. Choose the best answer for multiple-choice questions and show concise working for written prompts.",
    questions: [
      {
        id: "q1",
        type: "mcq",
        number: 1,
        marks: 2,
        prompt: "Solve the quadratic equation for real values of x:",
        mathExpression: "x^2 - 5x + 6 = 0",
        options: [
          "x = 2 \\text{ or } x = 3",
          "x = 1 \\text{ or } x = 6",
          "x = -2 \\text{ or } x = -3",
          "x = 0 \\text{ or } x = 5"
        ],
        correctIndex: 0,
        explanation: "Factorizing gives (x - 2)(x - 3) = 0. Therefore x = 2 or x = 3.",
        topic: "Quadratic Equations"
      },
      {
        id: "q2",
        type: "mcq",
        number: 2,
        marks: 2,
        prompt: "Simplify the algebraic expression completely:",
        mathExpression: "3(2a - 4) - 2(a - 5)",
        options: [
          "4a - 2",
          "4a + 2",
          "4a - 22",
          "5a - 2"
        ],
        correctIndex: 0,
        explanation: "Expanding terms: 6a - 12 - 2a + 10 = (6a - 2a) + (-12 + 10) = 4a - 2.",
        topic: "Algebraic Simplification"
      },
      {
        id: "q3",
        type: "mcq",
        number: 3,
        marks: 2,
        prompt: "Find the linear solution for y in:",
        mathExpression: "2y + 8 = 18",
        options: [
          "y = 3",
          "y = 5",
          "y = 7",
          "y = 10"
        ],
        correctIndex: 1,
        explanation: "Subtracting 8 from both sides: 2y = 10, thus y = 5.",
        topic: "Linear Equations"
      },
      {
        id: "q4",
        type: "mcq",
        number: 4,
        marks: 2,
        prompt: "Calculate the total area of a rectangle with dimensions:",
        mathExpression: "\\text{Length} = 8\\text{ cm}, \\quad \\text{Width} = 5\\text{ cm}",
        options: [
          "13\\text{ cm}^2",
          "26\\text{ cm}^2",
          "40\\text{ cm}^2",
          "80\\text{ cm}^2"
        ],
        correctIndex: 2,
        explanation: "Area = Length × Width = 8 × 5 = 40 cm².",
        topic: "Mensuration & Geometry"
      },
      {
        id: "q5",
        type: "mcq",
        number: 5,
        marks: 2,
        prompt: "Factorise the quadratic expression into linear factors:",
        mathExpression: "x^2 + 7x + 12",
        options: [
          "(x + 3)(x + 4)",
          "(x + 2)(x + 6)",
          "(x - 3)(x - 4)",
          "(x + 1)(x + 12)"
        ],
        correctIndex: 0,
        explanation: "The numbers 3 and 4 add to 7 and multiply to 12. Therefore (x + 3)(x + 4).",
        topic: "Quadratic Factorization"
      },
      {
        id: "q6",
        type: "written",
        number: 6,
        marks: 5,
        prompt: "Written Problem: A right-angled triangle has a base of 6 cm and a height of 8 cm. Calculate the length of the hypotenuse and state the area of the triangle.",
        mathExpression: "c = \\sqrt{a^2 + b^2}, \\quad \\text{Area} = \\frac{1}{2}bh",
        sampleAnswer: "Hypotenuse = 10 cm, Area = 24 cm²",
        explanation: "By Pythagoras' theorem: c² = 6² + 8² = 36 + 64 = 100 => c = 10 cm. Area = 0.5 × 6 × 8 = 24 cm².",
        topic: "Pythagoras & Triangles"
      }
    ]
  },
  {
    id: "sim_bepc_math_2024",
    title: "BEPC — Épreuve de Mathématiques (Session Normale)",
    system: "Francophone",
    exam: "BEPC",
    subject: "Mathématiques",
    year: "2024 Session",
    durationSeconds: 7200, // 2 hours
    passingPercentage: 50,
    instructions: "L'épreuve comporte deux parties obligatoires : les activités numériques et les activités géométriques. La clarté des rédactions sera prise en compte.",
    questions: [
      {
        id: "bq1",
        type: "mcq",
        number: 1,
        marks: 2,
        prompt: "Écrire sous forme de fraction irréductible le nombre A :",
        mathExpression: "A = \\frac{3}{4} - \\frac{1}{2} \\times \\frac{5}{6}",
        options: [
          "A = \\frac{1}{3}",
          "A = \\frac{5}{12}",
          "A = \\frac{1}{12}",
          "A = -\\frac{1}{6}"
        ],
        correctIndex: 0,
        explanation: "Priorité à la multiplication : 1/2 * 5/6 = 5/12. Ensuite 3/4 - 5/12 = 9/12 - 5/12 = 4/12 = 1/3.",
        topic: "Fractions & Calcul Numérique"
      },
      {
        id: "bq2",
        type: "mcq",
        number: 2,
        marks: 2,
        prompt: "Développer et réduire l'expression algébrique B :",
        mathExpression: "B = (2x - 3)^2",
        options: [
          "4x^2 - 12x + 9",
          "4x^2 - 9",
          "4x^2 + 12x + 9",
          "2x^2 - 6x + 9"
        ],
        correctIndex: 0,
        explanation: "Identité remarquable (a - b)² = a² - 2ab + b² => (2x)² - 2(2x)(3) + 3² = 4x² - 12x + 9.",
        topic: "Identités Remarquables"
      },
      {
        id: "bq3",
        type: "written",
        number: 3,
        marks: 6,
        prompt: "Problème rédigé : Résoudre dans ℝ l'inéquation suivante et représenter graphiquement l'ensemble des solutions sur une droite graduée :",
        mathExpression: "3x - 5 \\leq x + 7",
        sampleAnswer: "x ≤ 6 (Intervalle ]-∞ ; 6])",
        explanation: "3x - x ≤ 7 + 5 => 2x ≤ 12 => x ≤ 6. L'ensemble des solutions est l'intervalle ]-∞ ; 6].",
        topic: "Inéquations & Intervalles"
      }
    ]
  }
];
