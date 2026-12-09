import type {
  AIAction,
  AIRequest,
  AIResponse,
} from "./types";

const API_URL = "http://127.0.0.1:8000";

// Generate Structured AI Response

export async function generateAI(
  action: AIAction,
  article: string
): Promise<AIResponse> {

  const request: AIRequest = { article };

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