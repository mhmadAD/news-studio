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