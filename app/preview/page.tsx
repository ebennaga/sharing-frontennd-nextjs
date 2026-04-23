"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, Article } from "@/lib/api";

const PER_PAGE = 4;

export default function PreviewPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    api.getArticles(1000, 0)
      .then((data) => setArticles(data.filter((a) => a.status === "publish")))
      .catch(() => setError("Failed to load articles"))
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(articles.length / PER_PAGE);
  const paginated = articles.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* Header */}
      <header style={{
        borderBottom: "1px solid var(--border)",
        background: "var(--surface)",
        padding: "20px 60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 16, fontWeight: 500, color: "var(--accent)" }}>
            The Blog
          </div>
          <div style={{ fontSize: 11, color: "var(--muted)" }}>Published Articles Preview</div>
        </div>
        <Link href="/dashboard/all-posts" style={{
          fontSize: 13,
          color: "var(--muted)",
          textDecoration: "none",
          border: "1px solid var(--border)",
          borderRadius: 6,
          padding: "6px 14px",
        }}>
          ← Dashboard
        </Link>
      </header>

      <main style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em", margin: 0 }}>
            Latest Articles
          </h1>
          <p style={{ color: "var(--muted)", marginTop: 8, fontSize: 15 }}>
            {articles.length} published {articles.length === 1 ? "article" : "articles"}
          </p>
        </div>

        {loading && (
          <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>
            Loading articles...
          </div>
        )}

        {error && (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, padding: 16, color: "var(--danger)", fontSize: 14 }}>
            ⚠️ {error}
          </div>
        )}

        {!loading && articles.length === 0 && !error && (
          <div style={{ textAlign: "center", padding: 80, color: "var(--muted)" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📰</div>
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No published articles yet</div>
            <div style={{ fontSize: 14 }}>Publish some articles from the dashboard to see them here</div>
          </div>
        )}

        {/* Article Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {paginated.map((article, i) => (
            <ArticleCard key={article.id} article={article} featured={i === 0 && page === 1} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 48 }}>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              style={paginationBtnStyle(false, page === 1)}
            >
              ← Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                style={paginationBtnStyle(p === page, false)}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={paginationBtnStyle(false, page === totalPages)}
            >
              Next →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

function ArticleCard({ article, featured }: { article: Article; featured: boolean }) {
  const date = new Date(article.created_date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: 24,
        gridColumn: featured ? "span 2" : "span 1",
        transition: "border-color 0.15s, transform 0.15s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--accent)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{
          background: "var(--accent-glow)",
          color: "var(--accent)",
          border: "1px solid rgba(99,102,241,0.25)",
          borderRadius: 6,
          padding: "3px 10px",
          fontSize: 11,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}>
          {article.category}
        </span>
        <span style={{ fontSize: 11, color: "var(--muted)" }}>{date}</span>
      </div>

      <h2 style={{
        fontSize: featured ? 22 : 16,
        fontWeight: 700,
        letterSpacing: "-0.02em",
        margin: "0 0 12px",
        lineHeight: 1.3,
      }}>
        {article.title}
      </h2>

      <p style={{
        color: "var(--muted)",
        fontSize: 13,
        lineHeight: 1.7,
        margin: 0,
        overflow: "hidden",
        display: "-webkit-box",
        WebkitLineClamp: featured ? 4 : 3,
        WebkitBoxOrient: "vertical",
      }}>
        {article.content}
      </p>

      <div style={{ marginTop: 16, borderTop: "1px solid var(--border)", paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "monospace" }}>#{article.id}</span>
        <span style={{ fontSize: 11, color: "var(--success)", fontWeight: 600 }}>● Published</span>
      </div>
    </div>
  );
}

function paginationBtnStyle(active: boolean, disabled: boolean): React.CSSProperties {
  return {
    padding: "8px 14px",
    borderRadius: 8,
    border: active ? "1px solid var(--accent)" : "1px solid var(--border)",
    background: active ? "var(--accent)" : "transparent",
    color: active ? "white" : disabled ? "var(--muted)" : "var(--text)",
    fontWeight: active ? 700 : 400,
    fontSize: 13,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    fontFamily: "inherit",
    transition: "all 0.15s",
  };
}
