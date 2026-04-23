"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import ArticleForm from "@/components/ArticleForm";
import { api, Article, ArticlePayload } from "@/lib/api";

export default function EditPage() {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    api.getArticle(id)
      .then(setArticle)
      .catch(() => setErrors(["Article not found"]))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data: ArticlePayload, status: "publish" | "draft") => {
    setSaving(true);
    setErrors([]);
    setSuccess("");
    try {
      await api.updateArticle(id, { ...data, status });
      setSuccess(`Article ${status === "publish" ? "published" : "saved as draft"} successfully!`);
      setTimeout(() => router.push("/dashboard/all-posts"), 1200);
    } catch (err: unknown) {
      const e = err as { errors?: string[]; message?: string };
      setErrors(e.errors || [e.message || "Something went wrong"]);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300, color: "var(--muted)" }}>
        Loading article...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 720 }}>
      <div style={{ marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
        <button
          onClick={() => router.push("/dashboard/all-posts")}
          style={{ background: "transparent", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 13, padding: 0, fontFamily: "inherit" }}
        >
          ← All Posts
        </button>
      </div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>Edit Article</h1>
        <p style={{ color: "var(--muted)", marginTop: 4, fontSize: 14 }}>ID: #{id}</p>
      </div>

      {success && (
        <div style={{
          background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)",
          borderRadius: 8, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: "var(--success)"
        }}>
          ✅ {success}
        </div>
      )}

      <div style={{ background: "var(--surface)", borderRadius: 12, border: "1px solid var(--border)", padding: 28 }}>
        {article && (
          <ArticleForm
            initial={article}
            onSubmit={handleSubmit}
            loading={saving}
            errors={errors}
          />
        )}
      </div>
    </div>
  );
}
