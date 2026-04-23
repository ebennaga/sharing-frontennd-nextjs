"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, Article } from "@/lib/api";

type Tab = "publish" | "draft" | "thrash";

const tabConfig: { key: Tab; label: string; color: string }[] = [
  { key: "publish", label: "Published", color: "#22c55e" },
  { key: "draft", label: "Drafts", color: "#f59e0b" },
  { key: "thrash", label: "Trashed", color: "#ef4444" },
];

export default function AllPostsPage() {
  const router = useRouter();
  const [articles, setArticles] = useState<Article[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>("publish");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Article | null>(null);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const data = await api.getArticles(1000, 0);
      setArticles(data);
    } catch {
      setError("Failed to connect to backend. Make sure Docker is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchArticles(); }, []);

  const filtered = articles.filter((a) => a.status === activeTab);

  const handleTrash = async (article: Article) => {
    setActionLoading(article.id);
    try {
      await api.updateArticle(article.id, {
        title: article.title,
        content: article.content,
        category: article.category,
        status: "thrash",
      });
      await fetchArticles();
    } finally {
      setActionLoading(null);
    }
  };

  const handleRestore = async (article: Article) => {
    setActionLoading(article.id);
    try {
      await api.updateArticle(article.id, {
        title: article.title,
        content: article.content,
        category: article.category,
        status: "draft",
      });
      await fetchArticles();
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (article: Article) => {
    setConfirmDelete(null);
    setActionLoading(article.id);
    try {
      await api.deleteArticle(article.id);
      await fetchArticles();
    } finally {
      setActionLoading(null);
    }
  };

  const counts: Record<Tab, number> = {
    publish: articles.filter((a) => a.status === "publish").length,
    draft: articles.filter((a) => a.status === "draft").length,
    thrash: articles.filter((a) => a.status === "thrash").length,
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>All Posts</h1>
        <p style={{ color: "var(--muted)", marginTop: 4, fontSize: 14 }}>
          Manage and organize your articles
        </p>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
          borderRadius: 8, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: "var(--danger)"
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "var(--surface)", padding: 4, borderRadius: 10, width: "fit-content", border: "1px solid var(--border)" }}>
        {tabConfig.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: "8px 16px",
              borderRadius: 7,
              border: "none",
              background: activeTab === tab.key ? "var(--bg)" : "transparent",
              color: activeTab === tab.key ? tab.color : "var(--muted)",
              fontWeight: activeTab === tab.key ? 600 : 400,
              fontSize: 13,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.15s",
              fontFamily: "inherit",
              boxShadow: activeTab === tab.key ? "0 1px 3px rgba(0,0,0,0.3)" : "none",
            }}
          >
            {tab.label}
            <span style={{
              background: activeTab === tab.key ? tab.color : "var(--border)",
              color: activeTab === tab.key ? "#fff" : "var(--muted)",
              borderRadius: 12,
              padding: "1px 7px",
              fontSize: 11,
              fontWeight: 700,
            }}>
              {counts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "var(--surface)", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: 60, textAlign: "center", color: "var(--muted)" }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>⏳</div>
            Loading articles...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: 60, textAlign: "center", color: "var(--muted)" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>No articles here</div>
            <div style={{ fontSize: 13 }}>
              {activeTab === "publish" ? "Publish an article to see it here" :
               activeTab === "draft" ? "Save a draft to see it here" :
               "Trashed articles will appear here"}
            </div>
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["Title", "Category", "Date", "Actions"].map((h) => (
                  <th key={h} style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((article, i) => (
                <tr
                  key={article.id}
                  style={{
                    borderBottom: i < filtered.length - 1 ? "1px solid var(--border)" : "none",
                    transition: "background 0.1s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 500, maxWidth: 380 }}>
                    <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {article.title}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2, fontFamily: "monospace" }}>
                      #{article.id}
                    </div>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{
                      background: "var(--accent-glow)",
                      color: "var(--accent)",
                      border: "1px solid rgba(99,102,241,0.25)",
                      borderRadius: 6,
                      padding: "3px 10px",
                      fontSize: 12,
                      fontWeight: 600,
                    }}>
                      {article.category}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 12, color: "var(--muted)" }}>
                    {new Date(article.created_date).toLocaleDateString("id-ID")}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      {activeTab !== "thrash" ? (
                        <>
                          <button
                            onClick={() => router.push(`/dashboard/edit/${article.id}`)}
                            title="Edit"
                            style={actionBtnStyle("#6366f1")}
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => handleTrash(article)}
                            disabled={actionLoading === article.id}
                            title="Move to Trash"
                            style={actionBtnStyle("#ef4444")}
                          >
                            🗑️
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleRestore(article)}
                            disabled={actionLoading === article.id}
                            title="Restore to Draft"
                            style={actionBtnStyle("#22c55e")}
                          >
                            ♻️
                          </button>
                          <button
                            onClick={() => setConfirmDelete(article)}
                            disabled={actionLoading === article.id}
                            title="Delete Permanently"
                            style={actionBtnStyle("#ef4444")}
                          >
                            🗑️
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
        }}>
          <div style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: 12, padding: 28, maxWidth: 380, width: "90%",
          }}>
            <div style={{ fontSize: 20, marginBottom: 8 }}>⚠️ Delete Permanently?</div>
            <div style={{ color: "var(--muted)", fontSize: 14, marginBottom: 20 }}>
              This will permanently delete <strong style={{ color: "var(--text)" }}>&ldquo;{confirmDelete.title}&rdquo;</strong>. This action cannot be undone.
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setConfirmDelete(null)} style={{ flex: 1, padding: "10px", background: "transparent", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)", cursor: "pointer", fontFamily: "inherit" }}>
                Cancel
              </button>
              <button onClick={() => handleDelete(confirmDelete)} style={{ flex: 1, padding: "10px", background: "var(--danger)", border: "none", borderRadius: 8, color: "white", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function actionBtnStyle(color: string): React.CSSProperties {
  return {
    width: 34, height: 34,
    background: "transparent",
    border: `1px solid var(--border)`,
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.15s",
    color,
  };
}
