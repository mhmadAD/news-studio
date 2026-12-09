import type {
  AIAction,
  AIRequest,
  AIResponse,
  CheckRequest,
} from "./types";

const API_URL = "http://127.0.0.1:8000";

// Generate Structured AI Response

export async function generateAI(
  action: AIAction,
  article: string,
  originalArticle?: string
): Promise<AIResponse> {

  let request: AIRequest | CheckRequest;

  if (action === "check") {
    if (!originalArticle?.trim()) {
      throw new Error("Original article is required for evaluation.");
    }

    request = {
      original_article: originalArticle,
      article: article,
    };
  } else {
    request = {
      article: article,
    };
  }

  const response = await fetch(`${API_URL}/ai/${action}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      typeof error?.detail === "string"
        ? error.detail
        : "Failed to generate AI response."
    );
  }

  const data: AIResponse = await response.json();

  return data;
}