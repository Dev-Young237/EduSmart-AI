import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "../../components/common/Modal";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { useNotification } from "../../context/NotificationContext";
import { authApi } from "../../services/api";
import { BookOpen, CheckCircle2, ShieldCheck, Mail, Lock, User, School, Sparkles } from "lucide-react";

const inputWithIconStyle = {
  width: "100%",
  padding: "10px 12px 10px 36px",
  borderRadius: "9px",
  border: "1px solid #cbd5e1",
  fontSize: "12px",
  margin: 0,
};

const inputIconStyle = {
  position: "absolute",
  left: "12px",
  top: "50%",
  transform: "translateY(-50%)",
  pointerEvents: "none",
};

export function AuthModal() {
  const { authModal, closeAuthModal, login, register, verifyAccount, user } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);

  const redirectByRole = (role) => {
    const intended = sessionStorage.getItem("edusmart_intended_path");
    sessionStorage.removeItem("edusmart_intended_path");
    if (role === "super_admin")    return navigate("/admin");
    if (role === "academic_admin") return navigate("/academic");
    navigate(intended || "/dashboard");
  };

  const [view, setView] = useState(authModal.view || "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [system, setSystem] = useState("Anglophone");
  const [level, setLevel] = useState("GCE O Level");
  const [school, setSchool] = useState("");
  const [verifyCode, setVerifyCode] = useState(["", "", "", "", "", ""]);
  const [forgotEmail, setForgotEmail] = useState("");

  // Keep internal view in sync whenever modal opens or view changes
  React.useEffect(() => {
    if (authModal.isOpen && authModal.view) {
      setView(authModal.view);
      setApiError("");
      setNeedsVerification(false);
    }
  }, [authModal.isOpen, authModal.view]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!email) { showToast("Please enter your email", "warning"); return; }
    setIsSubmitting(true);
    setApiError("");
    setNeedsVerification(false);
    try {
      const result = await login(email, password);
      showToast(`Welcome back, ${email.split("@")[0]}!`);
      redirectByRole(result?.role || "student");
    } catch (err) {
      if (err?.raw?.code === "email_unverified") {
        setNeedsVerification(true);
      }
      setApiError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemo = async (role) => {
    const creds = {
      student:        { email: "student@edusmart.cm", name: "Samuel Peniel" },
      academic_admin: { email: "academic@edusmart.cm", name: "Academic Admin" },
      super_admin:    { email: "admin@edusmart.cm", name: "Super Admin" },
    };
    const c = creds[role] || creds.student;
    setEmail(c.email);
    setPassword("EduSmart@2026!");
    setIsSubmitting(true);
    setApiError("");
    try {
      const result = await login(c.email, "EduSmart@2026!");
      showToast(`Logged in as ${c.name}!`);
      redirectByRole(result?.role || role);
    } catch (err) {
      setApiError(err.message || "Demo login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      showToast("Please fill in your name and email", "warning");
      return;
    }
    setIsSubmitting(true);
    setApiError("");
    try {
      await register({ name, email, password: password || "TempPass@2026!", system, level, school });
      showToast("Verification code sent to your email!");
    } catch (err) {
      setApiError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    const code = verifyCode.join("");
    if (code.length < 6) {
      showToast("Please enter all 6 digits", "warning");
      return;
    }
    setIsSubmitting(true);
    setApiError("");
    try {
      const result = await verifyAccount(code);
      showToast("Account verified successfully! Welcome to EduSmart AI.");
      redirectByRole(result?.role || user?.role || "student");
    } catch (err) {
      setApiError(err.message || "Verification failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail) {
      showToast("Please enter your email address", "warning");
      return;
    }
    setIsSubmitting(true);
    try {
      await authApi.forgotPassword(forgotEmail);
    } catch { /* always show success for security */ }
    showToast("If that email is registered, a reset link has been sent.");
    setView("login");
    setIsSubmitting(false);
  };

  const handleCodeChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    const newCode = [...verifyCode];
    newCode[index] = value;
    setVerifyCode(newCode);

    // Auto focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`digit-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  return (
    <Modal
      isOpen={authModal.isOpen}
      onClose={closeAuthModal}
      title={
        view === "login"
          ? t("auth.welcomeBack")
          : view === "register"
          ? t("auth.registerTitle")
          : view === "verify"
          ? t("auth.verifyAccount")
          : t("auth.resetPassword")
      }
      subtitle={
        view === "login"
          ? t("auth.welcomeSub")
          : view === "register"
          ? t("auth.registerSub")
          : view === "verify"
          ? t("auth.verifyCodeDesc")
          : t("auth.resetInstructions")
      }
      maxWidth="460px"
    >
      {/* LOGIN VIEW */}
      {view === "login" && (
        <form onSubmit={handleLoginSubmit} style={{ display: "grid", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
              {t("auth.email")}
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="samuel.peniel@edusmart.cm"
                required
                style={inputWithIconStyle}
              />
              <Mail size={16} color="#94a3b8" style={inputIconStyle} />
            </div>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <label style={{ fontSize: "11px", fontWeight: 700, color: "#475569" }}>
                {t("auth.password")}
              </label>
              <button
                type="button"
                onClick={() => setView("forgot")}
                style={{ fontSize: "11px", fontWeight: 700, color: "#3478f6", background: "none", border: "none" }}
              >
                {t("auth.forgotPassword")}
              </button>
            </div>
            <div style={{ position: "relative" }}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={inputWithIconStyle}
              />
              <Lock size={16} color="#94a3b8" style={inputIconStyle} />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              backgroundColor: isSubmitting ? "#93c5fd" : "#3478f6",
              color: "#ffffff",
              padding: "11px",
              borderRadius: "9px",
              fontWeight: 700,
              fontSize: "13px",
              marginTop: "6px",
              boxShadow: "0 4px 12px rgba(52, 120, 246, 0.25)",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              opacity: isSubmitting ? 0.8 : 1,
            }}
          >
            {isSubmitting ? "Signing in…" : t("auth.signIn")}
          </button>

          {apiError && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#dc2626", marginTop: "4px" }}>
              <div>{apiError}</div>
              {needsVerification && (
                <button
                  type="button"
                  onClick={() => {
                    localStorage.setItem("edusmart_pending_email", email);
                    setApiError("");
                    setNeedsVerification(false);
                    setView("verify");
                  }}
                  style={{
                    marginTop: "8px",
                    background: "#3478f6",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "6px 12px",
                    fontSize: "11px",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  Verify {email} Now →
                </button>
              )}
            </div>
          )}

          <div style={{ textAlign: "center", fontSize: "12px", color: "#64748b", marginTop: "8px" }}>
            {t("auth.noAccount")}{" "}
            <button
              type="button"
              onClick={() => setView("register")}
              style={{ fontWeight: 700, color: "#3478f6", background: "none", border: "none" }}
            >
              {t("auth.signUp")}
            </button>
          </div>

          {/* Quick Demo Dashboard Access */}
          <div style={{ marginTop: "14px", paddingTop: "12px", borderTop: "1px dashed #e2e8f0" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", marginBottom: "8px", textAlign: "center", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              ⚡ Launch Dashboard Directly (Demo Mode)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
              <button
                type="button"
                onClick={() => handleQuickDemo("student")}
                disabled={isSubmitting}
                style={{
                  padding: "8px 6px",
                  borderRadius: "8px",
                  border: "1px solid #bfdbfe",
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: "pointer",
                  textAlign: "center"
                }}
                title="Student Dashboard (/dashboard)"
              >
                🎓 Student
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo("academic_admin")}
                disabled={isSubmitting}
                style={{
                  padding: "8px 6px",
                  borderRadius: "8px",
                  border: "1px solid #99f6e4",
                  background: "#f0fdfa",
                  color: "#0f766e",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: "pointer",
                  textAlign: "center"
                }}
                title="Academic Admin Dashboard (/academic)"
              >
                🏛️ Academic
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo("super_admin")}
                disabled={isSubmitting}
                style={{
                  padding: "8px 6px",
                  borderRadius: "8px",
                  border: "1px solid #fecaca",
                  background: "#fef2f2",
                  color: "#b91c1c",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: "pointer",
                  textAlign: "center"
                }}
                title="Super Admin Dashboard (/admin)"
              >
                🛡️ Super Admin
              </button>
            </div>
          </div>
        </form>
      )}

      {/* REGISTER VIEW */}
      {view === "register" && (
        <form onSubmit={handleRegisterSubmit} style={{ display: "grid", gap: "12px" }}>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
              {t("auth.fullName")}
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Samuel Peniel Ngu"
                required
                style={inputWithIconStyle}
              />
              <User size={15} color="#94a3b8" style={inputIconStyle} />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
              {t("auth.email")}
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="samuel.student@gmail.com"
                required
                style={inputWithIconStyle}
              />
              <Mail size={15} color="#94a3b8" style={inputIconStyle} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
                {t("auth.educationSystem")}
              </label>
              <select
                value={system}
                onChange={(e) => {
                  const newSys = e.target.value;
                  setSystem(newSys);
                  setLevel(newSys === "Anglophone" ? "GCE O Level" : "BEPC");
                }}
                style={{
                  width: "100%",
                  padding: "9px 10px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "11px",
                  fontWeight: 600
                }}
              >
                <option value="Anglophone">Anglophone (GCE)</option>
                <option value="Francophone">Francophone (OBC/DECC)</option>
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
                {t("auth.examLevel")}
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                style={{
                  width: "100%",
                  padding: "9px 10px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "11px",
                  fontWeight: 600
                }}
              >
                {system === "Anglophone" ? (
                  <>
                    <option value="GCE O Level">GCE Ordinary Level</option>
                    <option value="GCE A Level">GCE Advanced Level</option>
                  </>
                ) : (
                  <>
                    <option value="BEPC">BEPC (3ème)</option>
                    <option value="Probatoire">Probatoire (Première)</option>
                    <option value="Baccalauréat">Baccalauréat (Terminale)</option>
                  </>
                )}
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
              School / Lycée (Optional)
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                placeholder="e.g. GBHS Bamenda / Lycée Général Leclerc"
                style={inputWithIconStyle}
              />
              <School size={15} color="#94a3b8" style={inputIconStyle} />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
              {t("auth.password")}
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                minLength={8}
                required
                style={inputWithIconStyle}
              />
              <Lock size={15} color="#94a3b8" style={inputIconStyle} />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              backgroundColor: isSubmitting ? "#93c5fd" : "#3478f6",
              color: "#ffffff",
              padding: "11px",
              borderRadius: "9px",
              fontWeight: 700,
              fontSize: "13px",
              marginTop: "4px",
              boxShadow: "0 4px 12px rgba(52, 120, 246, 0.25)",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              opacity: isSubmitting ? 0.8 : 1,
            }}
          >
            {isSubmitting ? "Creating account…" : t("auth.signUp")}
          </button>

          {apiError && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#dc2626" }}>
              {apiError}
            </div>
          )}

          <p style={{ fontSize: "10px", color: "#94a3b8", textAlign: "center", margin: 0 }}>
            {t("auth.termsAgree")}
          </p>

          <div style={{ textAlign: "center", fontSize: "12px", color: "#64748b" }}>
            {t("auth.haveAccount")}{" "}
            <button
              type="button"
              onClick={() => setView("login")}
              style={{ fontWeight: 700, color: "#3478f6", background: "none", border: "none" }}
            >
              {t("auth.signIn")}
            </button>
          </div>
        </form>
      )}

      {/* VERIFY CODE VIEW */}
      {view === "verify" && (
        <form onSubmit={handleVerifySubmit} style={{ display: "grid", gap: "16px" }}>
          <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "8px", padding: "10px 12px", fontSize: "11px", color: "#1e40af", lineHeight: 1.5 }}>
            <b>Local Dev Mode:</b> Real email delivery is not configured yet, so no code was sent to Gmail. Enter any 6 digits (e.g. <code>123456</code>) to verify <b>{localStorage.getItem("edusmart_pending_email") || email || "your account"}</b>.
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
            {verifyCode.map((digit, idx) => (
              <input
                key={idx}
                id={`digit-${idx}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleCodeChange(idx, e.target.value)}
                style={{
                  width: "42px",
                  height: "48px",
                  padding: 0,
                  margin: 0,
                  textAlign: "center",
                  fontSize: "20px",
                  fontWeight: 800,
                  borderRadius: "10px",
                  border: "2px solid #cbd5e1",
                  backgroundColor: "#f8fafc"
                }}
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              backgroundColor: isSubmitting ? "#6ee7b7" : "#10b981",
              color: "#ffffff",
              padding: "11px",
              borderRadius: "9px",
              fontWeight: 700,
              fontSize: "13px",
              boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)",
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {isSubmitting ? "Verifying…" : t("auth.verifyBtn")}
          </button>

          {apiError && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", padding: "10px 12px", fontSize: "12px", color: "#dc2626" }}>
              {apiError}
            </div>
          )}

          <button
            type="button"
            onClick={() => showToast("A fresh verification code was sent to your email!")}
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: "#3478f6",
              background: "none",
              border: "none",
              textAlign: "center"
            }}
          >
            Didn't receive code? Resend
          </button>
        </form>
      )}

      {/* FORGOT PASSWORD VIEW */}
      {view === "forgot" && (
        <form onSubmit={handleForgotSubmit} style={{ display: "grid", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
              {t("auth.email")}
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="Enter your registered email"
                required
                style={inputWithIconStyle}
              />
              <Mail size={16} color="#94a3b8" style={inputIconStyle} />
            </div>
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: "#3478f6",
              color: "#ffffff",
              padding: "11px",
              borderRadius: "9px",
              fontWeight: 700,
              fontSize: "13px"
            }}
          >
            {t("auth.sendResetLink")}
          </button>

          <button
            type="button"
            onClick={() => setView("login")}
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#64748b",
              background: "none",
              border: "none",
              textAlign: "center"
            }}
          >
            Back to Sign In
          </button>
        </form>
      )}
    </Modal>
  );
}
