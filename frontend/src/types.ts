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

export type AIAction = "summary" | "headlines" | "social";


// AI Request

export type AIRequest = {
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


// AI Response Types

export type AIResponse =
  | SummaryResponse
  | HeadlinesResponse
  | SocialResponse;


// AI Results State

export type AIResults = {
  summary?: string;
  headlines?: string[];
  social?: SocialResponse;
};