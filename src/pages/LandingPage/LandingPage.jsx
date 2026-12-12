import React, { useState } from "react";
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Trophy,
  Timer,
  Bot,
  Network,
  FileText,
  ShieldCheck,
  Languages,
  ChevronDown,
  Play,
  Star,
  GraduationCap,
  LogOut
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { MathRenderer } from "../../components/common/MathRenderer";

export function LandingPage({ onEnterApp }) {
  const { t, language, setLanguage } = useLanguage();
  const { openAuthModal, isAuthenticated, logout } = useAuth();
  const [openFaq, setOpenFaq] = useState(0);

  const testimonials = t("landing.testimonials") || [];
  const faqs = t("landing.faqs") || [];

  return (
    <div style={{ backgroundColor: "#f8fafc", color: "#14244a", minHeight: "100vh" }}>
      {/* Top Announcement Bar */}
      <div
        style={{
          background: "linear-gradient(90deg, #1d4ed8, #3b82f6)",
          color: "#ffffff",
          textAlign: "center",
          padding: "8px 16px",
          fontSize: "12px",
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px"
        }}
      >
        <span>{t("landing.badge")}</span>
        <span style={{ opacity: 0.7 }}>|</span>
        <button
          onClick={() => setLanguage(language === "en" ? "fr" : "en")}
          style={{
            background: "rgba(255, 255, 255, 0.2)",
            color: "#ffffff",
            padding: "2px 8px",
            borderRadius: "4px",
            fontSize: "11px",
            fontWeight: 700
          }}
        >
          {language === "en" ? "Passer au Français 🇨🇲" : "Switch to English 🇬🇧"}
        </button>
      </div>

      {/* Public Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #e2e8f0",
          padding: "0 32px"
        }}
      >
        <div
          style={{
            maxWidth: "1300px",
            margin: "0 auto",
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "11px",
                background: "#eaf1ff",
                color: "#3478f6",
                display: "grid",
                placeItems: "center",
                position: "relative"
              }}
            >
              <BookOpen size={22} />
              <span style={{ position: "absolute", top: "-4px", right: "-2px", color: "#f59e0b", fontSize: "14px" }}>
                ✦
              </span>
            </div>
            <span style={{ fontFamily: "Manrope", fontSize: "20px", fontWeight: 800, color: "#14244a" }}>
              EduSmart <b style={{ color: "#3478f6" }}>AI</b>
            </span>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: "flex", alignItems: "center", gap: "28px" }} className="desktop-only-nav">
            <a href="#systems" style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>
              Exams
            </a>
            <a href="#how-it-works" style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>
              How It Works
            </a>
            <a href="#features" style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>
              Features
            </a>
            <a href="#testimonials" style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>
              Testimonials
            </a>
            <a href="#faq" style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>
              FAQ
            </a>
          </nav>

          {/* Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#64748b" }}>
              <Languages size={15} />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#475569",
                  outline: "none"
                }}
              >
                <option value="en">EN</option>
                <option value="fr">FR</option>
              </select>
            </div>

            {isAuthenticated ? (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button
                  onClick={() => onEnterApp("/dashboard")}
                  style={{
                    backgroundColor: "#3478f6",
                    color: "#ffffff",
                    padding: "10px 18px",
                    borderRadius: "9px",
                    fontSize: "12px",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    boxShadow: "0 4px 12px rgba(52, 120, 246, 0.25)"
                  }}
                >
                  <span>Go to Student Space</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  onClick={logout}
                  style={{
                    backgroundColor: "#fef2f2",
                    color: "#dc2626",
                    border: "1px solid #fecaca",
                    padding: "9px 14px",
                    borderRadius: "9px",
                    fontSize: "12px",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    cursor: "pointer"
                  }}
                  title={t("nav.logout")}
                >
                  <LogOut size={14} />
                  <span>{t("nav.logout")}</span>
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => openAuthModal("login")}
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#334155",
                    padding: "8px 14px",
                    borderRadius: "8px"
                  }}
                >
                  {t("auth.signIn")}
                </button>
                <button
                  onClick={() => openAuthModal("register")}
                  style={{
                    backgroundColor: "#3478f6",
                    color: "#ffffff",
                    padding: "10px 18px",
                    borderRadius: "9px",
                    fontSize: "12px",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    boxShadow: "0 4px 12px rgba(52, 120, 246, 0.25)"
                  }}
                >
                  <span>{t("landing.ctaPrimary")}</span>
                  <ArrowRight size={14} />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        style={{
          padding: "70px 24px 60px",
          background: "radial-gradient(ellipse at 50% 20%, #eef5ff 0%, #f8fafc 70%)",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#edf3ff",
              border: "1px solid #cce0ff",
              padding: "6px 14px",
              borderRadius: "9999px",
              color: "#2563eb",
              fontSize: "11px",
              fontWeight: 700,
              marginBottom: "24px"
            }}
          >
            <Sparkles size={14} />
            <span>AI-POWERED REVISION PLATFORM FOR CAMEROON SECONDARY SCHOOLS</span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "Manrope, sans-serif",
              fontSize: "clamp(36px, 5.5vw, 64px)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-1.8px",
              color: "#0f172a",
              maxWidth: "960px",
              margin: "0 auto 20px"
            }}
          >
            {t("landing.headlineStart")}{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #2563eb 0%, #7c6cdb 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              {t("landing.headlineMiddle")}
            </span>{" "}
            {t("landing.headlineEnd")}
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: "clamp(15px, 1.8vw, 18px)",
              color: "#475569",
              lineHeight: 1.6,
              maxWidth: "760px",
              margin: "0 auto 36px"
            }}
          >
            {t("landing.heroDescription")}
          </p>

          {/* CTA Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "14px",
              flexWrap: "wrap",
              marginBottom: "48px"
            }}
          >
            <button
              onClick={() => (isAuthenticated ? onEnterApp() : openAuthModal("register"))}
              style={{
                backgroundColor: "#3478f6",
                color: "#ffffff",
                padding: "14px 28px",
                borderRadius: "11px",
                fontSize: "14px",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 8px 24px rgba(52, 120, 246, 0.35)",
                transition: "transform 0.2s"
              }}
            >
              <span>{t("landing.ctaPrimary")}</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onEnterApp("/exam-simulator")}
              style={{
                backgroundColor: "#ffffff",
                color: "#1e293b",
                border: "1px solid #cbd5e1",
                padding: "14px 24px",
                borderRadius: "11px",
                fontSize: "14px",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)"
              }}
            >
              <Play size={15} style={{ color: "#3478f6" }} />
              <span>{t("landing.exploreMockups")}</span>
            </button>
          </div>

          {/* Key Metric Highlights */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
              maxWidth: "1050px",
              margin: "0 auto",
              padding: "20px 24px",
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 10px 30px rgba(32, 53, 90, 0.05)"
            }}
          >
            <div>
              <b style={{ display: "block", fontSize: "20px", color: "#1e40af" }}>
                {t("landing.stats.passRate")}
              </b>
              <small style={{ color: "#64748b", fontSize: "11px" }}>Among active subscribers</small>
            </div>
            <div>
              <b style={{ display: "block", fontSize: "20px", color: "#059669" }}>
                {t("landing.stats.activeStudents")}
              </b>
              <small style={{ color: "#64748b", fontSize: "11px" }}>Across all 10 regions</small>
            </div>
            <div>
              <b style={{ display: "block", fontSize: "20px", color: "#7c6cdb" }}>
                {t("landing.stats.pastQuestions")}
              </b>
              <small style={{ color: "#64748b", fontSize: "11px" }}>With step-by-step solutions</small>
            </div>
            <div>
              <b style={{ display: "block", fontSize: "20px", color: "#d97706" }}>
                {t("landing.stats.bilingualSupport")}
              </b>
              <small style={{ color: "#64748b", fontSize: "11px" }}>Anglophone & Francophone</small>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORTED EXAMINATIONS */}
      <section id="systems" style={{ padding: "70px 24px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "44px" }}>
            <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.2px", color: "#3478f6" }}>
              DUAL CURRICULUM INTEGRATION
            </span>
            <h2 style={{ fontFamily: "Manrope", fontSize: "32px", fontWeight: 800, margin: "8px 0 12px" }}>
              {t("landing.supportedExamsTitle")}
            </h2>
            <p style={{ color: "#64748b", fontSize: "14px", maxWidth: "600px", margin: "0 auto" }}>
              EduSmart AI respects the distinct academic structures of both official educational systems in Cameroon.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
            {/* Anglophone Card */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "16px",
                padding: "32px",
                position: "relative",
                transition: "0.2s"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <span style={{ fontSize: "28px" }}>🇬🇧</span>
                <div>
                  <h3 style={{ fontFamily: "Manrope", fontSize: "18px", fontWeight: 800, margin: 0 }}>
                    {t("landing.anglophoneSystem")}
                  </h3>
                  <small style={{ color: "#2563eb", fontWeight: 700 }}>Cameroon GCE Board</small>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.6, marginBottom: "20px" }}>
                Comprehensive syllabus coverage for General Certificate of Education examinations.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "10px" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#334155" }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <b>GCE Ordinary Level (Form 1 - Form 5)</b>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#334155" }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <b>GCE Advanced Level (Lower & Upper Sixth)</b>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#334155" }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <span>Technical & Commercial GCE Syllabi</span>
                </li>
              </ul>
            </div>

            {/* Francophone Card */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "16px",
                padding: "32px",
                position: "relative",
                transition: "0.2s"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <span style={{ fontSize: "28px" }}>🇨🇲</span>
                <div>
                  <h3 style={{ fontFamily: "Manrope", fontSize: "18px", fontWeight: 800, margin: 0 }}>
                    {t("landing.francophoneSystem")}
                  </h3>
                  <small style={{ color: "#16a34a", fontWeight: 700 }}>DECC & Office du Baccalauréat (OBC)</small>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.6, marginBottom: "20px" }}>
                Alignement rigoureux avec les programmes du Ministère des Enseignements Secondaires.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "10px" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#334155" }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <b>BEPC (Brevet d'Études du Premier Cycle — 3ème)</b>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#10b981" }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <b>Probatoire (Séries A, C, D, TI — Première)</b>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#334155" }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <b>Baccalauréat de l'Enseignement Général (Terminale)</b>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ padding: "80px 24px", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.2px", color: "#3478f6" }}>
              STEP-BY-STEP MASTERY
            </span>
            <h2 style={{ fontFamily: "Manrope", fontSize: "32px", fontWeight: 800, margin: "8px 0 12px" }}>
              {t("landing.howItWorksTitle")}
            </h2>
            <p style={{ color: "#64748b", fontSize: "14px", maxWidth: "600px", margin: "0 auto" }}>
              {t("landing.howItWorksSubtitle")}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            {[
              {
                title: t("landing.step1Title"),
                desc: t("landing.step1Desc"),
                icon: ShieldCheck,
                color: "#3478f6"
              },
              {
                title: t("landing.step2Title"),
                desc: t("landing.step2Desc"),
                icon: Network,
                color: "#7c6cdb"
              },
              {
                title: t("landing.step3Title"),
                desc: t("landing.step3Desc"),
                icon: Bot,
                color: "#10b981"
              },
              {
                title: t("landing.step4Title"),
                desc: t("landing.step4Desc"),
                icon: Timer,
                color: "#f59e0b"
              }
            ].map((step, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "14px",
                  padding: "26px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.02)"
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    backgroundColor: `${step.color}15`,
                    color: step.color,
                    display: "grid",
                    placeItems: "center",
                    marginBottom: "16px"
                  }}
                >
                  <step.icon size={22} />
                </div>
                <h3 style={{ fontFamily: "Manrope", fontSize: "16px", fontWeight: 800, margin: "0 0 10px" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.6, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE FEATURE: KNOWLEDGE MASTERY MAP PREVIEW */}
      <section style={{ padding: "80px 24px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "40px",
              alignItems: "center"
            }}
          >
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.2px", color: "#7c6cdb" }}>
                SIGNATURE ENGINE
              </span>
              <h2
                style={{
                  fontFamily: "Manrope",
                  fontSize: "clamp(26px, 3.5vw, 36px)",
                  fontWeight: 800,
                  margin: "12px 0 16px",
                  lineHeight: 1.2
                }}
              >
                The Knowledge Mastery Map
              </h2>
              <p style={{ fontSize: "14px", color: "#475569", lineHeight: 1.65, marginBottom: "22px" }}>
                Traditional revision leaves students unsure of what they really know. EduSmart AI breaks down entire subject syllabi into atomic learning concepts, classifying each into:
              </p>

              <div style={{ display: "grid", gap: "12px", marginBottom: "28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#10b981" }} />
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "#1e293b" }}>
                    Mastered (80%+ Accuracy)
                  </span>
                  <small style={{ color: "#64748b" }}>— Confirmed ready for exam</small>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#3478f6" }} />
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "#1e293b" }}>
                    Currently Learning (50-79%)
                  </span>
                  <small style={{ color: "#64748b" }}>— Active practice recommended</small>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#f59e0b" }} />
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "#1e293b" }}>
                    Needs Improvement (&lt;50%)
                  </span>
                  <small style={{ color: "#64748b" }}>— Immediate high-yield priority</small>
                </div>
              </div>

              <button
                onClick={() => onEnterApp("/knowledge-map")}
                style={{
                  backgroundColor: "#7c6cdb",
                  color: "#ffffff",
                  padding: "12px 22px",
                  borderRadius: "10px",
                  fontSize: "13px",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 6px 18px rgba(124, 108, 219, 0.3)"
                }}
              >
                <span>Launch Interactive Knowledge Map</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Interactive Visual Map Preview Card */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "18px",
                padding: "24px",
                boxShadow: "0 15px 35px rgba(32, 53, 90, 0.08)",
                minWidth: 0,
                overflow: "hidden"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "16px",
                  borderBottom: "1px solid #e2e8f0",
                  paddingBottom: "12px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Network size={18} color="#7c6cdb" />
                  <b style={{ fontSize: "13px" }}>Mathematics · Quadratic Equations Concept Map</b>
                </div>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#10b981", background: "#e8f8f2", padding: "3px 8px", borderRadius: "6px" }}>
                  78% Mastery
                </span>
              </div>

              <div style={{ display: "grid", gap: "10px" }}>
                {[
                  {
                    name: "Factorization of Quadratic Trinomials",
                    status: "mastered",
                    score: 92,
                    formula: "ax^2 + bx + c = (px + q)(rx + s)"
                  },
                  {
                    name: "Quadratic Formula & Discriminant Analysis",
                    status: "learning",
                    score: 68,
                    formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"
                  },
                  {
                    name: "Word Problems & Practical Optimization",
                    status: "needs_work",
                    score: 42,
                    formula: "w(w + 7) = 60"
                  }
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "10px",
                      padding: "14px",
                      border: "1px solid #e2e8f0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      minWidth: 0
                    }}
                  >
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span
                          style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            flexShrink: 0,
                            backgroundColor:
                              item.status === "mastered"
                                ? "#10b981"
                                : item.status === "learning"
                                ? "#3478f6"
                                : "#f59e0b"
                          }}
                        />
                        <b style={{ fontSize: "12px", color: "#1e293b" }}>{item.name}</b>
                      </div>
                      <div style={{ marginTop: "6px", overflowX: "auto", maxWidth: "100%" }}>
                        <MathRenderer content={`$${item.formula}$`} />
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 800,
                        color:
                          item.status === "mastered"
                            ? "#10b981"
                            : item.status === "learning"
                            ? "#3478f6"
                            : "#f59e0b"
                      }}
                    >
                      {item.score}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ padding: "80px 24px", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.2px", color: "#3478f6" }}>
              STUDENT TESTIMONIALS
            </span>
            <h2 style={{ fontFamily: "Manrope", fontSize: "32px", fontWeight: 800, margin: "8px 0 10px" }}>
              {t("landing.testimonialsTitle")}
            </h2>
            <p style={{ color: "#64748b", fontSize: "14px" }}>
              {t("landing.testimonialsSubtitle")}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
            {testimonials.map((tItem, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "16px",
                  padding: "26px",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 14px rgba(0, 0, 0, 0.03)"
                }}
              >
                <div>
                  <div style={{ display: "flex", gap: "4px", color: "#f59e0b", marginBottom: "14px" }}>
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} size={15} fill="#f59e0b" />
                    ))}
                  </div>
                  <p style={{ fontSize: "13px", color: "#334155", lineHeight: 1.6, fontStyle: "italic", margin: 0 }}>
                    "{tItem.quote}"
                  </p>
                </div>

                <div style={{ marginTop: "20px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
                  <b style={{ fontSize: "13px", color: "#0f172a", display: "block" }}>{tItem.name}</b>
                  <small style={{ color: "#64748b", fontSize: "11px", display: "block" }}>{tItem.level}</small>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "6px",
                      fontSize: "10px",
                      fontWeight: 700,
                      color: "#16a34a",
                      backgroundColor: "#e8f8f2",
                      padding: "2px 8px",
                      borderRadius: "4px"
                    }}
                  >
                    {tItem.grade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" style={{ padding: "80px 24px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1.2px", color: "#3478f6" }}>
              QUESTIONS & ANSWERS
            </span>
            <h2 style={{ fontFamily: "Manrope", fontSize: "30px", fontWeight: 800, margin: "8px 0" }}>
              {t("landing.faqTitle")}
            </h2>
          </div>

          <div style={{ display: "grid", gap: "12px" }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  style={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    overflow: "hidden"
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: "100%",
                      padding: "16px 20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      textAlign: "left",
                      backgroundColor: isOpen ? "#f8fafc" : "#ffffff",
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "#1e293b"
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "0.2s"
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: "16px 20px", fontSize: "13px", color: "#475569", lineHeight: 1.6, backgroundColor: "#ffffff" }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        style={{
          padding: "70px 24px",
          background: "linear-gradient(135deg, #1e40af 0%, #3478f6 100%)",
          color: "#ffffff",
          textAlign: "center"
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Manrope", fontSize: "32px", fontWeight: 800, margin: "0 0 12px" }}>
            {t("landing.ctaBannerTitle")}
          </h2>
          <p style={{ fontSize: "15px", opacity: 0.9, lineHeight: 1.6, marginBottom: "32px" }}>
            {t("landing.ctaBannerSubtitle")}
          </p>
          <button
            onClick={() => (isAuthenticated ? onEnterApp() : openAuthModal("register"))}
            style={{
              backgroundColor: "#ffffff",
              color: "#1e40af",
              padding: "15px 32px",
              borderRadius: "11px",
              fontSize: "14px",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)"
            }}
          >
            <span>{t("landing.ctaBannerBtn")}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#0f172a", color: "#94a3b8", padding: "60px 24px 30px" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "36px",
            marginBottom: "40px"
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "9px",
                  background: "#3478f6",
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center"
                }}
              >
                <BookOpen size={18} />
              </div>
              <span style={{ fontFamily: "Manrope", fontSize: "18px", fontWeight: 800, color: "#ffffff" }}>
                EduSmart <b>AI</b>
              </span>
            </div>
            <p style={{ fontSize: "12px", lineHeight: 1.6, color: "#64748b" }}>
              {t("subTagline")}
            </p>
          </div>

          <div>
            <b style={{ color: "#ffffff", fontSize: "13px", display: "block", marginBottom: "12px" }}>Anglophone GCE</b>
            <div style={{ display: "grid", gap: "8px", fontSize: "12px" }}>
              <span>GCE Ordinary Level</span>
              <span>GCE Advanced Level</span>
              <span>Technical & Commercial GCE</span>
              <span>Official Marking Guides</span>
            </div>
          </div>

          <div>
            <b style={{ color: "#ffffff", fontSize: "13px", display: "block", marginBottom: "12px" }}>Francophone DECC / OBC</b>
            <div style={{ display: "grid", gap: "8px", fontSize: "12px" }}>
              <span>BEPC Cameroun</span>
              <span>Probatoire Général & Technique</span>
              <span>Baccalauréat Séries A, C, D, TI</span>
              <span>Épreuves Blanches Régionales</span>
            </div>
          </div>

          <div>
            <b style={{ color: "#ffffff", fontSize: "13px", display: "block", marginBottom: "12px" }}>Platform</b>
            <div style={{ display: "grid", gap: "8px", fontSize: "12px" }}>
              <span onClick={() => onEnterApp("/dashboard")} style={{ cursor: "pointer", color: "#38bdf8" }}>Student Dashboard</span>
              <span onClick={() => onEnterApp("/ai-tutor")} style={{ cursor: "pointer", color: "#38bdf8" }}>AI Tutor</span>
              <span onClick={() => onEnterApp("/past-papers")} style={{ cursor: "pointer", color: "#38bdf8" }}>Past Papers Library</span>
              <span onClick={() => onEnterApp("/exam-simulator")} style={{ cursor: "pointer", color: "#38bdf8" }}>Exam Simulator</span>
            </div>
          </div>
        </div>

        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            borderTop: "1px solid #1e293b",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "14px",
            fontSize: "11px",
            color: "#64748b"
          }}
        >
          <span>© 2024 EduSmart AI Inc. Built for educational excellence across Cameroon.</span>
          <span>Aligned with Cameroon MINESEC and GCE Board curricula.</span>
        </div>
      </footer>
    </div>
  );
}
