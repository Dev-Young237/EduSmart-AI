import React, { useState } from "react";
import { Save, Globe, Bell, Shield, Database, CheckCircle2 } from "lucide-react";

export function SuperAdminPlatformSettings() {
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    platformName: "EduSmart AI",
    defaultLanguage: "en",
    registrationOpen: true,
    emailVerificationRequired: true,
    freeAiQuota: 20,
    premiumAiQuota: 500,
    maintenanceMode: false,
    supportEmail: "support@edusmart.cm",
  });

  const update = (key, val) => setSettings(s => ({ ...s, [key]: val }));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  const SectionHeader = ({ icon: Icon, title }) => (
    <div className="sa-settings__section-header">
      <Icon size={16}/><h3>{title}</h3>
    </div>
  );

  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">Platform Settings</h1>
          <p className="sa-page-subtitle">Control global platform configuration. Changes take effect immediately after saving.</p>
        </div>
        <button className="sa-btn sa-btn--primary" onClick={handleSave}>
          {saved ? <><CheckCircle2 size={16}/> Saved!</> : <><Save size={16}/> Save Changes</>}
        </button>
      </div>

      <div className="sa-settings-grid">
        {/* General */}
        <div className="sa-settings-card">
          <SectionHeader icon={Globe} title="General"/>
          <div className="sa-form__group">
            <label>Platform Name</label>
            <input className="sa-input" value={settings.platformName}
              onChange={e => update("platformName", e.target.value)}/>
          </div>
          <div className="sa-form__group">
            <label>Default Language</label>
            <select className="sa-input" value={settings.defaultLanguage}
              onChange={e => update("defaultLanguage", e.target.value)}>
              <option value="en">English</option>
              <option value="fr">Français</option>
            </select>
          </div>
          <div className="sa-form__group">
            <label>Support Email</label>
            <input className="sa-input" type="email" value={settings.supportEmail}
              onChange={e => update("supportEmail", e.target.value)}/>
          </div>
        </div>

        {/* Access Control */}
        <div className="sa-settings-card">
          <SectionHeader icon={Shield} title="Access Control"/>
          <div className="sa-toggle-row">
            <div>
              <div className="sa-toggle-row__label">Open Registration</div>
              <div className="sa-toggle-row__sub">Allow students to self-register</div>
            </div>
            <button className={`sa-toggle ${settings.registrationOpen ? "sa-toggle--on" : ""}`}
              onClick={() => update("registrationOpen", !settings.registrationOpen)}/>
          </div>
          <div className="sa-toggle-row">
            <div>
              <div className="sa-toggle-row__label">Email Verification</div>
              <div className="sa-toggle-row__sub">Require email verification before login</div>
            </div>
            <button className={`sa-toggle ${settings.emailVerificationRequired ? "sa-toggle--on" : ""}`}
              onClick={() => update("emailVerificationRequired", !settings.emailVerificationRequired)}/>
          </div>
          <div className="sa-toggle-row">
            <div>
              <div className="sa-toggle-row__label">Maintenance Mode</div>
              <div className="sa-toggle-row__sub">Block all student access temporarily</div>
            </div>
            <button className={`sa-toggle ${settings.maintenanceMode ? "sa-toggle--on" : ""}`}
              onClick={() => update("maintenanceMode", !settings.maintenanceMode)}/>
          </div>
        </div>

        {/* AI Quotas */}
        <div className="sa-settings-card">
          <SectionHeader icon={Database} title="AI Usage Quotas (per month)"/>
          <div className="sa-form__group">
            <label>Free Plan — AI Requests</label>
            <input className="sa-input" type="number" min={1} max={100}
              value={settings.freeAiQuota}
              onChange={e => update("freeAiQuota", Number(e.target.value))}/>
          </div>
          <div className="sa-form__group">
            <label>Premium Plan — AI Requests</label>
            <input className="sa-input" type="number" min={1}
              value={settings.premiumAiQuota}
              onChange={e => update("premiumAiQuota", Number(e.target.value))}/>
          </div>
          <p className="sa-settings__note">These limits are enforced server-side by the Laravel backend.</p>
        </div>
      </div>
    </div>
  );
}
