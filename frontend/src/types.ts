// Article Types

export type Article = {
  id: number;
  title: string;
  body: string;
  source: string;
  created_at: string;
};

export type ArticleCreate = {
  title: string;
  body: string;
  source: string;
};


// AI Action Types

export type AIAction =
  | "summary"
  | "headlines"
  | "social"
  | "edit"
  | "check";


// AI Request Types

export type AIRequest = {
  article: string;
};

export type CheckRequest = {
  original_article: string;
  article: string;
};


// Structured AI Responses

export type SummaryResponse = {
  summary: string;
};

export type HeadlinesResponse = {
  headlines: string[];
};

export type SocialResponse = {
  facebook: string;
  x: string;
  instagram: string;
};

export type EditResponse = {
  edited_text: string;
};

export type RuleCheck = {
  rule_id: "R1" | "R2" | "R3" | "R4" | "R5";
  status: "pass" | "fail";
  reason: string;
};

export type CheckResponse = {
  results: RuleCheck[];
};


// AI Response Types

export type AIResponse =
  | SummaryResponse
  | HeadlinesResponse
  | SocialResponse
  | EditResponse
  | CheckResponse;


// AI Results State

export type AIResults = {
  summary?: string;
  headlines?: string[];
  social?: SocialResponse;
  edit?: string;
  check?: CheckResponse;
};

export type ArticleCategory = "Politics" | "Sports" | "Technology";

export interface ClassificationResponse {
  category: ArticleCategory;
  probabilities: Record<ArticleCategory, number>;
}