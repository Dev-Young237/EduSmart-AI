import React, { useEffect } from "react";
import { X } from "lucide-react";

export function Modal({ isOpen, onClose, title, subtitle, children, maxWidth = "480px" }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15, 23, 42, 0.55)",
        backdropFilter: "blur(4px)",
        zIndex: 1000,
        display: "grid",
        placeItems: "center",
        padding: "20px",
        overflowY: "auto"
      }}
    >
      <div
        className="modal animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth,
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "24px 28px",
          position: "relative",
          boxShadow: "0 25px 60px -15px rgba(15, 23, 42, 0.3)",
          border: "1px solid #e2e8f0"
        }}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close dialog"
          style={{
            position: "absolute",
            right: "16px",
            top: "16px",
            width: "32px",
            height: "32px",
            borderRadius: "8px",
            display: "grid",
            placeItems: "center",
            color: "#64748b",
            background: "#f1f5f9",
            border: "none",
            cursor: "pointer"
          }}
        >
          <X size={18} />
        </button>

        {title && (
          <div style={{ marginBottom: "18px", paddingRight: "28px" }}>
            <h3
              style={{
                fontFamily: "Manrope, sans-serif",
                fontSize: "19px",
                fontWeight: 800,
                color: "#14244a",
                margin: "0 0 4px"
              }}
            >
              {title}
            </h3>
            {subtitle && (
              <p style={{ fontSize: "12px", color: "#64748b", margin: 0, lineHeight: 1.5 }}>
                {subtitle}
              </p>
            )}
          </div>
        )}

        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
