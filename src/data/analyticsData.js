export const analyticsData = {
  scoreTrajectory: [
    { month: "Jun", score: 48, average: 50 },
    { month: "Jul", score: 55, average: 52 },
    { month: "Aug", score: 62, average: 54 },
    { month: "Sep", score: 68, average: 57 },
    { month: "Oct", score: 76, average: 60 },
    { month: "Nov", score: 85, average: 62 }
  ],

  weeklyStudyHours: [
    { day: "Mon", hours: 2.8, target: 2.5 },
    { day: "Tue", hours: 3.4, target: 2.5 },
    { day: "Wed", hours: 2.0, target: 2.5 },
    { day: "Thu", hours: 4.1, target: 2.5 },
    { day: "Fri", hours: 3.2, target: 2.5 },
    { day: "Sat", hours: 5.5, target: 4.0 },
    { day: "Sun", hours: 3.5, target: 3.0 }
  ],

  subjectBreakdown: [
    { subject: "Mathematics", score: 88, color: "#3478f6", questionsCount: 420 },
    { subject: "Biology", score: 76, color: "#10b981", questionsCount: 310 },
    { subject: "Physics", score: 70, color: "#7c6cdb", questionsCount: 260 },
    { subject: "Chemistry", score: 65, color: "#f59e0b", questionsCount: 180 },
    { subject: "English / Français", score: 82, color: "#06b6d4", questionsCount: 290 }
  ],

  chapterMastery: [
    { chapter: "Algebra & Polynomials", mastery: 84 },
    { chapter: "Plane Trigonometry", mastery: 78 },
    { chapter: "Cell Biology & Genetics", mastery: 74 },
    { chapter: "Kinematics & Dynamics", mastery: 68 },
    { chapter: "Chemical Bonding", mastery: 62 },
    { chapter: "Mechanisms & Word Problems", mastery: 46 }
  ],

  strengths: [
    {
      title: "Factorization & Linear Systems",
      subject: "Mathematics",
      accuracy: "94% Accuracy",
      summary: "Consistently identifies correct factors in under 45 seconds per question."
    },
    {
      title: "Cell Ultrastructure & Microscopy",
      subject: "Biology",
      accuracy: "88% Accuracy",
      summary: "High recall of organelle roles and plant versus animal cell differences."
    },
    {
      title: "Linear Equations of Motion",
      subject: "Physics",
      accuracy: "86% Accuracy",
      summary: "Accurate formula substitution and units conversion in SUVAT problems."
    }
  ],

  weaknesses: [
    {
      title: "Quadratic Word Problems & Optimization",
      subject: "Mathematics",
      accuracy: "42% Accuracy",
      recommendation: "Focus on translating perimeter and area word constraints into equations.",
      highYield: true
    },
    {
      title: "Projectile Motion in 2 Dimensions",
      subject: "Physics",
      accuracy: "38% Accuracy",
      recommendation: "Review independent horizontal velocity vs vertical gravitational acceleration.",
      highYield: true
    },
    {
      title: "Cellular Respiration ATP Accounting",
      subject: "Biology",
      accuracy: "48% Accuracy",
      recommendation: "Memorize net ATP yields for glycolysis (2), Krebs cycle (2), and electron transport chain (34).",
      highYield: false
    }
  ]
};
