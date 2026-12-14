import type { ClassificationResponse } from "./types";

import { API_URL } from "./config";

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