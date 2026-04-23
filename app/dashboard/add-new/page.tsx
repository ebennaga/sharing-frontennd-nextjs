"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ArticleForm from "@/components/ArticleForm";
import { api, ArticlePayload } from "@/lib/api";

export default function AddNewPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (data: ArticlePayload, status: "publish" | "draft") => {
    setLoading(true);
    setErrors([]);
    setSuccess("");
    try {
      await api.createArticle({ ...data, status });
      setSuccess(`Article ${status === "publish" ? "published" : "saved as draft"} successfully!`);
      setTimeout(() => router.push("/dashboard/all-posts"), 1200);
    } catch (err: unknown) {
      const e = err as { errors?: string[]; message?: string };
      setErrors(e.errors || [e.message || "Something went wrong"]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 720 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>Add New Article</h1>
        <p style={{ color: "var(--muted)", marginTop: 4, fontSize: 14 }}>
          Create a new article and publish or save as draft
        </p>
      </div>

      {success && (
        <div style={{
          background: "rgba(34,197,94,0.1)",
          border: "1px solid rgba(34,197,94,0.3)",
          borderRadius: 8,
          padding: "12px 16px",
          marginBottom: 20,
          fontSize: 13,
          color: "var(--success)",
        }}>
          ✅ {success}
        </div>
      )}

      <div style={{ background: "var(--surface)", borderRadius: 12, border: "1px solid var(--border)", padding: 28 }}>
        <ArticleForm onSubmit={handleSubmit} loading={loading} errors={errors} />
      </div>
    </div>
  );
}
