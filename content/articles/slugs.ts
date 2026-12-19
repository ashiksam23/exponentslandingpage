/**
 * Every article slug. Add a slug here when you add content/articles/<slug>.md (the registry fails the build
 * if the two disagree). Kept separate so types.ts and the router can import it without the Markdown.
 */
export const ARTICLE_SLUGS = [
  'quickbase-handover-checklist',
  'quickbase-consultant-vs-managed-admin',
  'change-quickbase-app-without-sandbox',
  'airtable-smartsheet-admin-leaving',
  'ai-agents-run-quickbase-app',
] as const;

export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];
