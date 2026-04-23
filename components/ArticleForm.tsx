"use client";
import { useState } from "react";
import { ArticlePayload } from "@/lib/api";

interface Props {
  initial?: Partial<ArticlePayload>;
  onSubmit: (data: ArticlePayload, status: "publish" | "draft") => Promise<void>;
  loading?: boolean;
  errors?: string[];
}

export default function ArticleForm({ initial, onSubmit, loading, errors }: Props) {
  const [title, setTitle] = useState(initial?.title || "");
  const [content, setContent] = useState(initial?.content || "");
  const [category, setCategory] = useState(initial?.category || "");

  const handleAction = async (status: "publish" | "draft") => {
    await onSubmit({ title, content, category, status }, status);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "var(--bg)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    padding: "12px 14px",
    color: "var(--text)",
    fontSize: 14,
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.15s",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 12,
    fontWeight: 600,
    color: "var(--muted)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    display: "block",
    marginBottom: 6,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {errors && errors.length > 0 && (
        <div style={{
          background: "rgba(239,68,68,0.1)",
          border: "1px solid rgba(239,68,68,0.3)",
          borderRadius: 8,
          padding: "12px 16px",
        }}>
          {errors.map((e, i) => (
            <div key={i} style={{ fontSize: 13, color: "var(--danger)", marginBottom: 2 }}>• {e}</div>
          ))}
        </div>
      )}

      <div>
        <label style={labelStyle}>Title <span style={{ color: "var(--accent)" }}>*</span></label>
        <input
          style={inputStyle}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Article title (min 20 characters)"
          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
        />
        <div style={{ fontSize: 11, color: title.length >= 20 ? "var(--success)" : "var(--muted)", marginTop: 4 }}>
          {title.length}/20 min characters
        </div>
      </div>

      <div>
        <label style={labelStyle}>Category <span style={{ color: "var(--accent)" }}>*</span></label>
        <input
          style={inputStyle}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="e.g. Technology, Health, Travel (min 3 chars)"
          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
        />
      </div>

      <div>
        <label style={labelStyle}>Content <span style={{ color: "var(--accent)" }}>*</span></label>
        <textarea
          style={{ ...inputStyle, minHeight: 280, resize: "vertical", lineHeight: 1.7 }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your article content here (min 200 characters)..."
          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
        />
        <div style={{ fontSize: 11, color: content.length >= 200 ? "var(--success)" : "var(--muted)", marginTop: 4 }}>
          {content.length}/200 min characters
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, paddingTop: 8 }}>
        <button
          onClick={() => handleAction("publish")}
          disabled={loading}
          style={{
            flex: 1,
            padding: "12px 24px",
            background: "var(--accent)",
            color: "white",
            border: "none",
            borderRadius: 8,
            fontWeight: 600,
            fontSize: 14,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
            transition: "opacity 0.15s",
            fontFamily: "inherit",
          }}
        >
          {loading ? "Saving..." : "🚀 Publish"}
        </button>
        <button
          onClick={() => handleAction("draft")}
          disabled={loading}
          style={{
            flex: 1,
            padding: "12px 24px",
            background: "transparent",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontWeight: 500,
            fontSize: 14,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
            transition: "all 0.15s",
            fontFamily: "inherit",
          }}
        >
          💾 Save as Draft
        </button>
      </div>
    </div>
  );
}
