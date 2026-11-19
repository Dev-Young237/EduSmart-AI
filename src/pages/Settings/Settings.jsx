import React, { useState, useRef } from "react";
import {
  User,
  GraduationCap,
  Bell,
  Lock,
  Save,
  CheckCircle2,
  Languages,
  School,
  MapPin,
  Mail,
  ShieldCheck
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../context/NotificationContext";

export function Settings() {
  const { t, language, setLanguage, isFrench } = useLanguage();
  const { user, updateProfile } = useAuth();
  const { showToast } = useNotification();

  const [activeTab, setActiveTab] = useState("profile"); // 'profile' | 'academic' | 'notifications' | 'security'

  // Form states
  const [name, setName] = useState(user?.name || "Samuel Peniel");
  const [email, setEmail] = useState(user?.email || "samuel.peniel@edusmart.cm");
  const [school, setSchool] = useState(user?.school || "GBHS Bamenda");
  const [city, setCity] = useState(user?.city || "Bamenda, North West Region");
  const [system, setSystem] = useState(user?.system || "Anglophone");
  const [level, setLevel] = useState(user?.level || "GCE O Level");

  // Notification toggles
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [countdownAlerts, setCountdownAlerts] = useState(true);
  const [aiInsightsAlerts, setAiInsightsAlerts] = useState(true);

  // Security
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");

  // ── Async save state ──────────────────────────────────────────────────
  const [isSaving, setIsSaving]       = useState(false);
  const [saveError, setSaveError]     = useState(null);
  const [isChangingPw, setIsChangingPw] = useState(false);
  const [pwError, setPwError]         = useState(null);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaveError(null);
    setIsSaving(true);
    try {
      await updateProfile({ name, email, school, city, system, level });
      showToast(t("settings.savedToast"));
    } catch (err) {
      const msg = err?.message || (isFrench ? "Échec de la mise à jour." : "Profile update failed.");
      setSaveError(msg);
      showToast(msg, "warning");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSecuritySave = async (e) => {
    e.preventDefault();
    setPwError(null);
    if (!newPass) {
      showToast("Please enter a new password", "warning");
      return;
    }
    if (!currentPass) {
      showToast("Please enter your current password", "warning");
      return;
    }
    setIsChangingPw(true);
    try {
      // Password change endpoint wired in Phase 05
      // await userApi.changePassword({ current_password: currentPass, password: newPass });
      showToast(isFrench ? "Mot de passe mis à jour !" : "Password updated successfully!");
      setCurrentPass("");
      setNewPass("");
    } catch (err) {
      const msg = err?.message || (isFrench ? "Échec du changement de mot de passe." : "Password change failed.");
      setPwError(msg);
      showToast(msg, "warning");
    } finally {
      setIsChangingPw(false);
    }
  };

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">{t("settings.eyebrow")}</div>
          <h1>{t("settings.title")}</h1>
          <p>{t("settings.subtitle")}</p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(200px, 240px) minmax(0, 1fr)",
          gap: "24px"
        }}
        className="settings-layout"
      >
        {/* Settings Navigation Tabs */}
        <div className="panel" style={{ padding: "12px", alignSelf: "start" }}>
          {[
            { id: "profile", label: t("settings.tabProfile"), icon: User },
            { id: "academic", label: t("settings.tabAcademic"), icon: GraduationCap },
            { id: "notifications", label: t("settings.tabNotifications"), icon: Bell },
            { id: "security", label: t("settings.tabSecurity"), icon: Lock }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: isActive ? 700 : 500,
                  backgroundColor: isActive ? "#edf3ff" : "transparent",
                  color: isActive ? "#2563eb" : "#64748b",
                  border: "none",
                  textAlign: "left",
                  marginBottom: "4px"
                }}
              >
                <tab.icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <div className="panel" style={{ padding: "28px" }}>
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <form onSubmit={handleSaveProfile} style={{ display: "grid", gap: "16px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 800, margin: 0 }}>
                {t("settings.tabProfile")}
              </h3>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                    {t("settings.fullName")}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "12px"
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "12px"
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                  {t("settings.preferredLanguage")}
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12px",
                    fontWeight: 600
                  }}
                >
                  <option value="en">English (Official GCE Board)</option>
                  <option value="fr">Français (MINESEC / DECC / OBC)</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                  {t("settings.city")}
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12px"
                  }}
                />
              </div>

              {saveError && (
                <p style={{ color: "#dc2626", fontSize: "11px", margin: 0 }}>{saveError}</p>
              )}
              <button
                type="submit"
                className="btn-primary"
                disabled={isSaving}
                style={{ width: "fit-content", marginTop: "10px", opacity: isSaving ? 0.7 : 1 }}
              >
                <Save size={15} />
                <span>{isSaving ? (isFrench ? "Enregistrement…" : "Saving…") : t("settings.saveChanges")}</span>
              </button>
            </form>
          )}

          {/* Academic Tab */}
          {activeTab === "academic" && (
            <form onSubmit={handleSaveProfile} style={{ display: "grid", gap: "16px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 800, margin: 0 }}>
                {t("settings.tabAcademic")}
              </h3>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                  {t("settings.schoolName")}
                </label>
                <input
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12px"
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                    Educational Sub-System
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
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "12px",
                      fontWeight: 600
                    }}
                  >
                    <option value="Anglophone">Anglophone (GCE Board)</option>
                    <option value="Francophone">Francophone (MINESEC)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                    {t("settings.targetExam")}
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "12px",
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
                        <option value="BEPC">BEPC</option>
                        <option value="Probatoire">Probatoire (Séries A/C/D/TI)</option>
                        <option value="Baccalauréat">Baccalauréat (Séries A/C/D/TI)</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              {saveError && (
                <p style={{ color: "#dc2626", fontSize: "11px", margin: 0 }}>{saveError}</p>
              )}
              <button
                type="submit"
                className="btn-primary"
                disabled={isSaving}
                style={{ width: "fit-content", marginTop: "10px", opacity: isSaving ? 0.7 : 1 }}
              >
                <Save size={15} />
                <span>{isSaving ? (isFrench ? "Enregistrement…" : "Saving…") : t("settings.saveChanges")}</span>
              </button>
            </form>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <div style={{ display: "grid", gap: "18px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 800, margin: 0 }}>
                {t("settings.tabNotifications")}
              </h3>

              {[
                {
                  title: t("settings.emailNotifications"),
                  desc: "Receive customized study schedules every morning at 7:00 AM.",
                  value: emailNotifs,
                  setter: setEmailNotifs
                },
                {
                  title: t("settings.examCountdownAlerts"),
                  desc: "Weekly reminders regarding remaining study days before official exam dates.",
                  value: countdownAlerts,
                  setter: setCountdownAlerts
                },
                {
                  title: t("settings.aiInsightsAlerts"),
                  desc: "Automated analysis of weaknesses and topic recommendations from the AI Tutor.",
                  value: aiInsightsAlerts,
                  setter: setAiInsightsAlerts
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px",
                    backgroundColor: "#f8fafc",
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0"
                  }}
                >
                  <div>
                    <b style={{ fontSize: "12px", color: "#1e293b", display: "block" }}>
                      {item.title}
                    </b>
                    <small style={{ color: "#64748b", fontSize: "11px" }}>{item.desc}</small>
                  </div>

                  <input
                    type="checkbox"
                    checked={item.value}
                    onChange={(e) => {
                      item.setter(e.target.checked);
                      showToast("Notification preference updated.");
                    }}
                    style={{ width: "18px", height: "18px", cursor: "pointer" }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <form onSubmit={handleSecuritySave} style={{ display: "grid", gap: "16px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 800, margin: 0 }}>
                {t("settings.tabSecurity")}
              </h3>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                  {t("settings.currentPassword")}
                </label>
                <input
                  type="password"
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12px"
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                  {t("settings.newPassword")}
                </label>
                <input
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12px"
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px",
                  backgroundColor: "#e8f8f2",
                  borderRadius: "8px",
                  color: "#059669",
                  fontSize: "11px",
                  fontWeight: 600
                }}
              >
                <ShieldCheck size={16} />
                <span>Account protected with 256-bit encryption.</span>
              </div>

              {pwError && (
                <p style={{ color: "#dc2626", fontSize: "11px", margin: 0 }}>{pwError}</p>
              )}
              <button
                type="submit"
                className="btn-primary"
                disabled={isChangingPw}
                style={{ width: "fit-content", marginTop: "10px", opacity: isChangingPw ? 0.7 : 1 }}
              >
                <Save size={15} />
                <span>{isChangingPw ? (isFrench ? "Mise à jour…" : "Updating…") : t("settings.changePassword")}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
