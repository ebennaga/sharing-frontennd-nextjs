const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface Article {
  id: number;
  title: string;
  content: string;
  category: string;
  status: "publish" | "draft" | "thrash";
  created_date: string;
  updated_date: string;
}

export interface ArticlePayload {
  title: string;
  content: string;
  category: string;
  status: string;
}

export interface ValidationError {
  errors: string[];
}

async function request<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw { status: res.status, ...(err as object) };
  }

  const text = await res.text();
  return text ? JSON.parse(text) : ({} as T);
}

export const api = {
  getArticles: (limit = 100, offset = 0) =>
    request<Article[]>(`/article/${limit}/${offset}`),

  getArticle: (id: number) => request<Article>(`/article/${id}`),

  createArticle: (data: ArticlePayload) =>
    request<Article>("/article/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateArticle: (id: number, data: ArticlePayload) =>
    request<Article>(`/article/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  deleteArticle: (id: number) =>
    request<object>(`/article/${id}`, { method: "DELETE" }),
};
