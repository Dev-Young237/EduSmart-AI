import React from "react";

export function Badge({ children, variant = "primary", size = "md", className = "" }) {
  const variantStyles = {
    primary: "bg-[#edf3ff] text-[#2563eb] border-[#dce8ff]",
    success: "bg-[#e8f8f2] text-[#059669] border-[#c6f2df]",
    warning: "bg-[#fff4e7] text-[#d97706] border-[#fed7aa]",
    danger: "bg-[#fee2e2] text-[#dc2626] border-[#fecaca]",
    purple: "bg-[#f1edff] text-[#7c6cdb] border-[#e0d8ff]",
    neutral: "bg-[#f1f5f9] text-[#475569] border-[#e2e8f0]"
  };

  const sizeStyles = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-[11px]",
    lg: "px-3 py-1.5 text-xs font-semibold"
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size]} ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        fontWeight: 600,
        borderRadius: "9999px",
        borderWidth: "1px",
        borderStyle: "solid",
        fontSize: size === "sm" ? "10px" : "11px",
        padding: size === "sm" ? "2px 7px" : "3px 10px",
        lineHeight: "1.3"
      }}
    >
      {children}
    </span>
  );
}
