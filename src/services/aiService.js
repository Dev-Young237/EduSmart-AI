/**
 * EduSmart AI — AI Tutor Service Integration Layer
 * 
 * Clean separation between Chat UI and external AI inference providers.
 * 
 * Architecture:
 * - Real mode: Proxies queries through secure backend endpoint (e.g. /api/v1/ai/chat)
 *   so OpenAI / Google Gemini / Anthropic API keys are NEVER exposed on the client.
 * - Demo mode: Clearly labelled educational response engine with step-by-step
 *   explanations, pedagogical breakdowns, and LaTeX mathematical formatting.
 */

class AIService {
  constructor() {
    this.backendAiUrl = import.meta.env.VITE_AI_BACKEND_URL || null;
  }

  /**
   * Send user prompt and conversation history to the AI Tutor service.
   * 
   * @param {Object} params
   * @param {string} params.prompt User message
   * @param {Array} params.history Previous conversation messages
   * @param {string} params.subject Academic subject context
   * @param {string} params.language "en" | "fr"
   * @param {string} params.system "Anglophone" | "Francophone"
   * @param {Array} params.attachments Optional attached files
   * @param {Function} params.onChunk Streaming callback
   */
  async generateTutorResponse({
    prompt,
    history = [],
    subject = "Mathematics",
    language = "en",
    system = "Anglophone",
    attachments = [],
    onChunk = null
  }) {
    // 1. If backend AI endpoint is configured, connect securely via server proxy
    if (this.backendAiUrl) {
      try {
        const response = await fetch(`${this.backendAiUrl}/api/v1/ai/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt,
            history,
            subject,
            language,
            system,
            attachments
          })
        });

        if (response.ok) {
          const data = await response.json();
          return {
            source: "live_ai",
            text: data.reply,
            latex: data.latex || null
          };
        }
      } catch (err) {
        console.warn("[AIService] Backend AI proxy unreachable. Switching to educational engine fallback.", err);
      }
    }

    // 2. High-fidelity pedagogical response engine (Demonstration mode)
    return this._generateEducationalFallback(prompt, subject, language, onChunk);
  }

  async _generateEducationalFallback(prompt, subject, language, onChunk) {
    const isFr = language === "fr";
    const lower = prompt.toLowerCase();

    let fullText = "";

    if (lower.includes("quadratic") || lower.includes("second degré") || lower.includes("x²") || lower.includes("x^2")) {
      if (isFr) {
        fullText = `Analysons ensemble cette équation du second degré sous la forme canonique $ax^2 + bx + c = 0$ :

**Étape 1 : Identifier les coefficients**
Pour résoudre une équation comme $x^2 - 5x + 6 = 0$ :
- $a = 1$
- $b = -5$
- $c = 6$

**Étape 2 : Calculer le discriminant $(\\Delta)$**
La formule du discriminant est :
$$\\Delta = b^2 - 4ac$$
$$\\Delta = (-5)^2 - 4(1)(6) = 25 - 24 = 1$$

Puisque $\\Delta > 0$, l'équation admet deux solutions réelles distinctes.

**Étape 3 : Calculer les racines**
$$x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a} = \\frac{5 - 1}{2} = 2$$
$$x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a} = \\frac{5 + 1}{2} = 3$$

**Conclusion :** L'ensemble solution dans $\\mathbb{R}$ est $S = \\{2, 3\\}$.

Souhaitez-vous essayer un exemple avec un coefficient $a \\neq 1$, comme $2x^2 + 5x - 3 = 0$ ?`;
      } else {
        fullText = `Let's break down this quadratic equation into clear, systematic steps.

A quadratic equation standard form is:
$$ax^2 + bx + c = 0$$

For example, taking $x^2 - 5x + 6 = 0$:

**Step 1: Identify the coefficients**
- $a = 1$
- $b = -5$
- $c = 6$

**Step 2: Method 1 — Factorization**
We look for two numbers that multiply to give $ac = +6$ and add up to give $b = -5$.
These numbers are $-2$ and $-3$.
$$(x - 2)(x - 3) = 0$$
Therefore:
$$x - 2 = 0 \\implies x = 2$$
$$x - 3 = 0 \\implies x = 3$$

**Step 3: Method 2 — The Quadratic Formula**
Using the universal quadratic formula:
$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
$$x = \\frac{-(-5) \\pm \\sqrt{(-5)^2 - 4(1)(6)}}{2(1)} = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2}$$
$$x_1 = \\frac{5 - 1}{2} = 2, \\quad x_2 = \\frac{5 + 1}{2} = 3$$

**Exam Tip:** In GCE O Level, whenever the question says *"give your answer to 2 decimal places"*, always use the formula method because it will not factorize neatly.

Would you like me to generate 3 practice questions for you to solve?`;
      }
    } else if (lower.includes("photosynthesis") || lower.includes("photosynthèse") || lower.includes("bio")) {
      if (isFr) {
        fullText = `Voici une synthèse claire de la **photosynthèse**, essentielle pour le BEPC et le Probatoire :

**1. Définition générale**
La photosynthèse est le processus par lequel les végétaux chlorophylliens synthétisent des matières organiques (glucides) à partir d'eau, de sels minéraux et de dioxyde de carbone, en présence d'énergie lumineuse.

**2. Équation bilan globale :**
$$6CO_2 + 6H_2O \\xrightarrow{\\text{Lumière / Chlorophylle}} C_6H_{12}O_6 + 6O_2$$

**3. Les deux phases clés :**
- **Phase photochimique (phase claire) :** Se déroule dans les thylakoïdes du chloroplaste. Nécessite directement la lumière. Elle produit de l'ATP et du NADPH tout en libérant de l'oxygène $(O_2)$ par photolyse de l'eau.
- **Phase chimique (cycle de Calvin / phase sombre) :** Se déroule dans le stroma. Utilise l'ATP et le NADPH pour fixer le $CO_2$ et fabriquer du glucose.

Avez-vous besoin d'un schéma explicatif sur la structure du chloroplaste ?`;
      } else {
        fullText = `Here is a structured explanation of **Photosynthesis** for your Biology preparation:

**1. Definition**
Photosynthesis is the process by which green plants, algae, and some bacteria convert light energy into chemical energy stored in glucose.

**2. The Overall Chemical Equation:**
$$6CO_2 + 6H_2O \\xrightarrow{\\text{Sunlight + Chlorophyll}} C_6H_{12}O_6 + 6O_2$$

**3. The Two Essential Stages:**
1. **Light-Dependent Stage (in Thylakoid membranes):**
   - Chlorophyll absorbs photons of light.
   - Photolysis of water occurs: $2H_2O \\rightarrow 4H^+ + 4e^- + O_2$.
   - ATP and reduced NADP are synthesized.
2. **Light-Independent Stage / Calvin Cycle (in the Stroma):**
   - Carbon dioxide is fixed using RuBisCO enzyme.
   - ATP and reduced NADP reduce glycerate-3-phosphate into triose phosphate and glucose.

**GCE Marking Tip:** Always specify the exact location (e.g. *thylakoid* vs *stroma*) to gain maximum marks on structure questions!`;
      }
    } else if (lower.includes("physics") || lower.includes("physique") || lower.includes("newton") || lower.includes("speed") || lower.includes("force")) {
      if (isFr) {
        fullText = `Rappel fondamental des **Lois de Newton et de la Cinématique** :

**1. La deuxième loi de Newton (Principe Fondamental de la Dynamique) :**
$$\\sum \\vec{F} = m \\vec{a}$$
La somme vectorielle des forces extérieures appliquées à un solide est égale au produit de sa masse par le vecteur accélération.

**2. Équations horaires du mouvement rectiligne uniformément varié (MRUV) :**
- Vitesse : $v(t) = a \\cdot t + v_0$
- Position : $x(t) = \\frac{1}{2} a t^2 + v_0 t + x_0$
- Relation indépendante du temps :
$$v^2 - v_0^2 = 2a(x - x_0)$$

Voulez-vous que nous résolvions un exercice type d'un sujet officiel de physique ?`;
      } else {
        fullText = `Here are the foundational **Equations of Motion (Kinematics)** essential for Physics:

For an object moving in a straight line with uniform acceleration $a$:

1. First equation:
$$v = u + at$$
2. Second equation (displacement):
$$s = ut + \\frac{1}{2}at^2$$
3. Third equation (time-independent):
$$v^2 = u^2 + 2as$$
4. Average velocity displacement:
$$s = \\left(\\frac{u + v}{2}\\right)t$$

Where:
- $u$ = initial velocity $(\\text{m/s})$
- $v$ = final velocity $(\\text{m/s})$
- $a$ = acceleration $(\\text{m/s}^2)$
- $t$ = time taken $(\\text{s})$
- $s$ = displacement $(\\text{m})$

Which equation would you like to apply to your current problem?`;
      }
    } else {
      if (isFr) {
        fullText = `Excellente question sur **${prompt}** !

Décomposons cela avec une démarche pédagogique rigoureuse :

1. **Définition de base :** Comprendre l'énoncé et repérer les mots-clés du programme.
2. **La règle ou le théorème applicable :** Identifier la formule ou la structure de raisonnement requise.
3. **Application pratique :** Travailler sur un cas concret avec des justifications claires.

Quel aspect précis souhaitez-vous approfondir en premier ? Je peux aussi vous proposer un exercice d'application issu des annales officielles.`;
      } else {
        fullText = `Great question regarding **"${prompt}"**!

Let's address this systematically following the Cameroon examination board standards:

1. **Conceptual Understanding:** Pinpointing the exact syllabus objective and definitions.
2. **Key Rules & Formulas:** Formulating the theoretical foundation required by examiners.
3. **Step-by-step Solution:** Breaking down the methodology so you can reproduce it under exam pressure.

Would you like a step-by-step worked example, a summary cheat-sheet, or 3 practice multiple-choice questions on this topic?`;
      }
    }

    // Simulate streaming delivery if onChunk is provided
    if (onChunk && typeof onChunk === "function") {
      const words = fullText.split(" ");
      let accumulated = "";
      for (let i = 0; i < words.length; i++) {
        accumulated += (i === 0 ? "" : " ") + words[i];
        onChunk(accumulated);
        await new Promise(r => setTimeout(r, 12));
      }
    }

    return {
      source: "educational_engine",
      text: fullText
    };
  }
}

export const aiService = new AIService();
