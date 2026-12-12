import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  Sparkles,
  Send,
  Paperclip,
  ArrowUpRight,
  Zap,
  ChevronRight,
  Copy,
  Check,
  RotateCcw,
  Plus,
  Image as ImageIcon,
  FileText,
  UploadCloud,
  X,
  AlertCircle,
  MessageSquare,
  Trash2,
  Target
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../context/NotificationContext";
import { aiApi, masteryApi } from "../../services/api";
import { MathRenderer } from "../../components/common/MathRenderer";
import { Modal } from "../../components/common/Modal";

export function AITutor() {
  const { t, language, setLanguage, isFrench } = useLanguage();
  const { user } = useAuth();
  const { showToast } = useNotification();

  const [subject, setSubject] = useState("Mathematics");
  const [tutorMode, setTutorMode] = useState("auto");
  const [messages, setMessages] = useState([
    {
      id: "msg_init",
      from: "ai",
      text: isFrench
        ? `Bonjour ${user?.name ? user.name.split(" ")[0] : "Samuel"} ! 👋 Je suis votre Tuteur IA personnel pour le secondaire et les examens officiels du Cameroun (GCE, BEPC, Probatoire, Baccalauréat). Posez-moi une question sur vos devoirs, un exercice de mathématiques, ou une notion de cours à clarifier !`
        : `Hello ${user?.name ? user.name.split(" ")[0] : "Samuel"}! 👋 I am your personal AI Tutor aligned with the Cameroon GCE and Francophone examination curricula. Ask me to solve a problem step-by-step, explain a scientific concept, or test your understanding with practice questions.`
    }
  ]);

  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [isAttachOpen, setIsAttachOpen] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [streamingText, setStreamingText] = useState("");
  const [conversationId, setConversationId] = useState(() => {
    const saved = localStorage.getItem("edusmart_active_conversation_id");
    return saved ? Number(saved) : null;
  });
  const [conversationsList, setConversationsList] = useState([]);
  const [weakTopics, setWeakTopics] = useState([]);

  const messagesEndRef = useRef(null);

  const loadConversations = async () => {
    try {
      const res = await aiApi.conversations();
      setConversationsList(res.data?.data || []);
    } catch {
      // Offline / demo mode — leave list empty
    }
  };

  const loadConversationMessages = async (id) => {
    if (!id) return;
    try {
      const res = await aiApi.conversation(id);
      const conv = res.data?.data;
      if (conv?.messages?.length) {
        setMessages(
          conv.messages.map((m) => ({
            id:     `db_${m.id}`,
            from:   m.role === "user" ? "user" : "ai",
            text:   m.content,
            source: m.tokens ? `Tokens: ${m.tokens}` : undefined,
          }))
        );
        setConversationId(conv.id);
        localStorage.setItem("edusmart_active_conversation_id", String(conv.id));
      }
    } catch {
      localStorage.removeItem("edusmart_active_conversation_id");
      setConversationId(null);
    }
  };

  useEffect(() => {
    loadConversations();
    if (conversationId) {
      loadConversationMessages(conversationId);
    }
    masteryApi.weakTopics()
      .then((res) => {
        const list = res.data?.data || [];
        setWeakTopics(list.map((w) => (isFrench ? (w.name_fr || w.name_en) : w.name_en)).filter(Boolean));
      })
      .catch(() => {});
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText, isLoading]);

  const handleSend = async (textToSend = null) => {
    const text = (textToSend || draft).trim();
    if (!text || isLoading) return;

    const userMessage = {
      id: "usr_" + Date.now(),
      from: "user",
      text,
      attachments: [...attachedFiles]
    };

    setMessages((prev) => [...prev, userMessage]);
    setDraft("");
    setAttachedFiles([]);
    setIsLoading(true);
    setIsTyping(true);
    setStreamingText("");

    try {
      // ── Real API call → Laravel backend → Gemini (server-side) ──────────
      const res = await aiApi.chat(text, {
        subject,
        language,
        mode: tutorMode,
        conversationId,
        weakTopics: weakTopics.length > 0 ? weakTopics : undefined,
      });

      const aiResponse = res.data?.data;

      if (aiResponse?.conversation_id) {
        setConversationId(aiResponse.conversation_id);
        localStorage.setItem("edusmart_active_conversation_id", String(aiResponse.conversation_id));
        loadConversations();
      }

      setMessages((prev) => [
        ...prev,
        {
          id:     "ai_" + Date.now(),
          from:   "ai",
          text:   aiResponse?.message || "",
          source: `Model: ${aiResponse?.model || "Gemini"} · ${aiResponse?.tokens_used || 0} tokens`
        }
      ]);
    } catch (err) {
      const serverMsg = err?.message;
      setMessages((prev) => [
        ...prev,
        {
          id: "ai_err_" + Date.now(),
          from: "ai",
          isError: true,
          text: serverMsg && !serverMsg.toLowerCase().includes("network")
            ? serverMsg
            : (isFrench
                ? "Une erreur temporaire est survenue lors du traitement de votre question. Veuillez réessayer."
                : "A temporary error occurred while processing your request. Please try again.")
        }
      ]);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
      setStreamingText("");
    }
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast(t("tutor.copied"));
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setConversationId(null);
    localStorage.removeItem("edusmart_active_conversation_id");
    setMessages([
      {
        id: "msg_reset_" + Date.now(),
        from: "ai",
        text: isFrench
          ? "Discussion réinitialisée. De quelle matière ou sujet souhaitez-vous parler ?"
          : "Conversation restarted. What topic or subject would you like to explore?"
      }
    ]);
  };

  const samplePrompts = isFrench
    ? [
        "Résoudre x² - 5x + 6 = 0 par factorisation",
        "Expliquer la photosynthèse et l'équation bilan",
        "Donner les équations horaires du mouvement (physique)",
        "Quelles sont les figures de style clés pour la dissertation ?"
      ]
    : [
        "Solve x² - 5x + 6 = 0 using quadratic formula",
        "Explain the light and dark stages of photosynthesis",
        "Derive the equations of uniform motion in physics",
        "Give me 3 practice questions on circle theorems"
      ];

  const handleSimulateAttachment = (fileName, type) => {
    setAttachedFiles((prev) => [
      ...prev,
      { name: fileName, type, size: "1.2 MB", id: Date.now() }
    ]);
    setIsAttachOpen(false);
    showToast(`${fileName} attached to message.`);
  };

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">{t("tutor.eyebrow")}</div>
          <h1>{t("tutor.title")}</h1>
          <p>{t("tutor.subtitle")}</p>
        </div>

        <div className="heading-action" style={{ display: "flex", gap: "10px" }}>
          {/* Subject Context Selector */}
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              backgroundColor: "#ffffff",
              fontSize: "11px",
              fontWeight: 700,
              color: "#334155"
            }}
          >
            <option value="Mathematics">Mathematics / Mathématiques</option>
            <option value="Physics">Physics / Physique</option>
            <option value="Biology">Biology / SVTEEHB</option>
            <option value="Chemistry">Chemistry / Chimie</option>
            <option value="General">General / All Subjects</option>
          </select>

          {/* Tutoring Mode Selector (Auto / Step-by-Step / Guided Hints) */}
          <select
            value={tutorMode}
            onChange={(e) => setTutorMode(e.target.value)}
            aria-label={isFrench ? "Mode du tuteur" : "Tutoring mode"}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              backgroundColor: "#ffffff",
              fontSize: "11px",
              fontWeight: 700,
              color: "#334155"
            }}
          >
            <option value="auto">{isFrench ? "Mode : Auto" : "Mode: Auto"}</option>
            <option value="step_by_step">{isFrench ? "Résolution étape par étape" : "Step-by-Step Solution"}</option>
            <option value="guided">{isFrench ? "Indices guidés" : "Guided Hints"}</option>
          </select>

          <button
            onClick={handleClearChat}
            className="btn-outline"
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <RotateCcw size={14} />
            <span>{t("tutor.clearChat")}</span>
          </button>
        </div>
      </div>

      <div className="tutor-layout">
        {/* Main Conversational Chat Box */}
        <div className="chat-panel">
          {/* Chat Header */}
          <div className="chat-head">
            <div className="bot-avatar">
              <Bot size={22} />
            </div>
            <div>
              <b>EduSmart AI Tutor ({subject})</b>
              <small>
                <span className="online-dot" /> {t("tutor.botStatus")}
              </small>
            </div>
            <span className="powered">
              <Sparkles size={14} /> {t("tutor.poweredBy")}
            </span>
          </div>

          {/* Messages Stream */}
          <div className="chat-messages" style={{ minHeight: "380px" }}>
            {messages.map((m) => {
              const isAi = m.from === "ai";
              return (
                <div
                  key={m.id}
                  className={`message-row ${!isAi ? "user-row" : ""}`}
                >
                  <div className={`message-avatar ${m.from}`}>
                    {isAi ? <Bot size={17} /> : user?.initials || "SP"}
                  </div>
                  <div
                    className={`bubble ${m.from}`}
                    style={{ position: "relative", minWidth: "180px" }}
                  >
                    {/* Render Math & Markdown Content */}
                    <MathRenderer content={m.text} />

                    {/* Display attachments if message has them */}
                    {m.attachments && m.attachments.length > 0 && (
                      <div
                        style={{
                          marginTop: "8px",
                          padding: "6px 10px",
                          backgroundColor: "rgba(255, 255, 255, 0.6)",
                          borderRadius: "6px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "10px"
                        }}
                      >
                        <ImageIcon size={13} />
                        <span>Attached: {m.attachments[0].name}</span>
                      </div>
                    )}

                    {/* Copy action for AI answers */}
                    {isAi && !m.isError && (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "flex-end",
                          marginTop: "8px",
                          borderTop: "1px solid rgba(0,0,0,0.05)",
                          paddingTop: "6px"
                        }}
                      >
                        <button
                          onClick={() => copyToClipboard(m.text, m.id)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "10px",
                            color: "#64748b",
                            background: "none",
                            border: "none",
                            padding: "2px 6px",
                            borderRadius: "4px"
                          }}
                        >
                          {copiedId === m.id ? (
                            <>
                              <Check size={12} color="#10b981" />
                              <span style={{ color: "#10b981" }}>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} />
                              <span>{t("tutor.copyAnswer")}</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Live Typing / Streaming Indicator */}
            {isTyping && (
              <div className="message-row">
                <div className="message-avatar ai">
                  <Bot size={17} />
                </div>
                <div className="bubble ai">
                  {streamingText ? (
                    <MathRenderer content={streamingText} />
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "4px 0" }}>
                      <span className="online-dot" style={{ animation: "pulseSubtle 0.8s infinite" }} />
                      <small style={{ color: "#64748b" }}>EduSmart AI is reasoning step-by-step...</small>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts */}
          <div className="suggestions">
            <small>{t("tutor.tryAsking")}</small>
            {samplePrompts.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  setDraft(s);
                  handleSend(s);
                }}
              >
                <span>{s}</span>
                <ArrowUpRight size={13} />
              </button>
            ))}
          </div>

          {/* Attached files pill indicator */}
          {attachedFiles.length > 0 && (
            <div
              style={{
                margin: "0 18px 8px",
                display: "flex",
                gap: "8px",
                alignItems: "center"
              }}
            >
              {attachedFiles.map((f) => (
                <div
                  key={f.id}
                  style={{
                    backgroundColor: "#edf3ff",
                    border: "1px solid #bfdbfe",
                    borderRadius: "6px",
                    padding: "4px 8px",
                    fontSize: "11px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#1e40af"
                  }}
                >
                  <FileText size={13} />
                  <span>{f.name}</span>
                  <button
                    onClick={() => setAttachedFiles([])}
                    style={{ background: "none", border: "none", padding: 0 }}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Message Input Box */}
          <div className="chat-input">
            <button
              className="attach-btn"
              onClick={() => setIsAttachOpen(true)}
              aria-label="Attach file or photo"
              title="Attach question image or PDF"
            >
              <Paperclip size={18} />
            </button>

            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
              placeholder={t("tutor.inputPlaceholder")}
              disabled={isLoading}
            />

            <button
              className="send-btn"
              onClick={() => handleSend()}
              disabled={!draft.trim() && attachedFiles.length === 0}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>

          <p className="disclaimer">{t("tutor.disclaimer")}</p>
        </div>

        {/* Sidebar: Shortcuts & Study Tips */}
        <div className="tutor-aside">
          <div className="panel">
            <h3>
              <Sparkles size={17} /> {t("tutor.shortcutsTitle")}
            </h3>
            <p>{t("tutor.shortcutsSub")}</p>

            {[
              {
                title: isFrench ? "Expliquer une formule" : "Explain a formula",
                desc: isFrench ? "Démonstration étape par étape" : "Get a clear step-by-step breakdown",
                prompt: isFrench
                  ? "Peux-tu m'expliquer la formule quadratique pas à pas ?"
                  : "Can you explain the quadratic formula step by step?"
              },
              {
                title: isFrench ? "Générer un quiz" : "Create a quiz",
                desc: isFrench ? "3 questions pour tester vos acquis" : "Test what you know on this topic",
                prompt: isFrench
                  ? "Génère 3 questions d'entraînement type examen sur ce sujet."
                  : "Generate 3 exam practice questions on this topic."
              },
              {
                title: isFrench ? "Résoudre un problème" : "Solve a question",
                desc: isFrench ? "Accompagnement méthodique" : "Work through a problem together",
                prompt: isFrench
                  ? "Aide-moi à résoudre un exercice d'examen sur les équations."
                  : "Help me solve a past exam question on kinematics."
              }
            ].map((shortcut, i) => (
              <button
                className="shortcut"
                key={i}
                onClick={() => {
                  setDraft(shortcut.prompt);
                  handleSend(shortcut.prompt);
                }}
              >
                <span className="shortcut-icon">
                  <Zap size={16} />
                </span>
                <span>
                  <b>{shortcut.title}</b>
                  <small>{shortcut.desc}</small>
                </span>
                <ChevronRight size={15} />
              </button>
            ))}
          </div>

          <div className="tip-card">
            <div className="tip-top">
              <Sparkles size={16} /> {t("tutor.studyTipTitle")}
            </div>
            <h3>{t("tutor.studyTipHeadline")}</h3>
            <p>{t("tutor.studyTipText")}</p>
          </div>

          {weakTopics.length > 0 && (
            <div className="panel">
              <h3>
                <Target size={16} style={{ color: "#f59e0b" }} />
                <span>{isFrench ? "Points à renforcer" : "Adaptive Focus"}</span>
              </h3>
              <p style={{ marginBottom: "10px" }}>
                {isFrench
                  ? "Le Tuteur IA adapte ses explications à vos sujets faibles :"
                  : "AI Tutor automatically adapts explanations to your weak topics:"}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {weakTopics.map((topic, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(isFrench ? `Explique-moi : ${topic}` : `Explain and quiz me on: ${topic}`)}
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      padding: "5px 9px",
                      borderRadius: "999px",
                      border: "1px solid #fde68a",
                      background: "#fffbeb",
                      color: "#b45309",
                      cursor: "pointer"
                    }}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}

          {conversationsList.length > 0 && (
            <div className="panel">
              <h3>
                <MessageSquare size={16} />
                <span>{isFrench ? "Historique récent" : "Saved Conversations"}</span>
              </h3>
              <div style={{ display: "grid", gap: "6px", marginTop: "10px" }}>
                {conversationsList.slice(0, 5).map((conv) => (
                  <div
                    key={conv.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "6px 8px",
                      borderRadius: "8px",
                      background: conversationId === conv.id ? "#eff6ff" : "#f8fafc",
                      border: conversationId === conv.id ? "1px solid #bfdbfe" : "1px solid #e2e8f0"
                    }}
                  >
                    <button
                      onClick={() => loadConversationMessages(conv.id)}
                      style={{
                        flex: 1,
                        textAlign: "left",
                        background: "none",
                        border: "none",
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "#1e293b",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        cursor: "pointer"
                      }}
                      title={conv.title}
                    >
                      {conv.title || `Chat #${conv.id}`}
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          await aiApi.deleteConversation(conv.id);
                          setConversationsList((prev) => prev.filter((c) => c.id !== conv.id));
                          if (conversationId === conv.id) handleClearChat();
                        } catch {}
                      }}
                      style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", padding: "2px" }}
                      title="Delete conversation"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Attachment Upload Modal */}
      <Modal
        isOpen={isAttachOpen}
        onClose={() => setIsAttachOpen(false)}
        title={t("tutor.attachTitle")}
        subtitle={t("tutor.attachSub")}
        maxWidth="440px"
      >
        <div style={{ display: "grid", gap: "12px", textAlign: "center" }}>
          <div
            onClick={() => handleSimulateAttachment("GCE_Mathematics_2023_Q4.png", "image")}
            style={{
              border: "2px dashed #93c5fd",
              borderRadius: "12px",
              padding: "28px 16px",
              backgroundColor: "#f8fafc",
              cursor: "pointer",
              transition: "0.2s"
            }}
          >
            <UploadCloud size={32} color="#3478f6" style={{ margin: "0 auto 8px" }} />
            <b style={{ display: "block", fontSize: "13px", color: "#1e293b" }}>
              {t("tutor.uploadFile")}
            </b>
            <small style={{ color: "#64748b", fontSize: "11px" }}>
              PNG, JPG, or PDF up to 15MB
            </small>
          </div>

          <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "10px" }}>
            <button className="btn-outline" onClick={() => setIsAttachOpen(false)}>
              Cancel
            </button>
            <button
              className="btn-primary"
              onClick={() => handleSimulateAttachment("Class_Homework_Physics_Ex2.png", "image")}
            >
              Use Sample Past Question Photo
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
