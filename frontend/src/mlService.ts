import type { ClassificationResponse } from "./types";

const API_URL = "http://127.0.0.1:8000";

export async function classifyArticle(
  title: string,
  body: string
): Promise<ClassificationResponse> {
  const response = await fetch(`${API_URL}/ml/classify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, body }),
  });

  if (!response.ok) {
    throw new Error("تعذر تصنيف المقال");
  }

  return response.json();
}