/**
 * The page switch, shared by the client (App.tsx: lazy components) and the prerender
 * (entry-server.tsx: eager components, because renderToString cannot resolve React.lazy). Each side also decides
 * where a page's copy comes from: its own chunk on the client, the validated registry in the prerender.
 */
import React from 'react';
import type { ArticlePageKey, HubPageKey, IndustryPageKey, Page, SolutionPageKey } from '../types';
import { isArticlePage, navigate } from './router';

type Nav = { onNavigate?: typeof navigate };
type C<P = object> = React.ComponentType<P>;

export interface PageComponents {
  Home: C;
  BlogPost: C<Nav>;
  Blog: C<Nav>;
  PostSovereignty: C<Nav>;
  PostCoS: C<Nav>;
  CockpitRule: C<Nav>;
  HandoverCheck: C;
  NotFound: C;
  Legal: C<{ page: 'privacy' | 'terms' }>;
  HowWeWork: C;
  Customers: C;
  Article: C<{ page: ArticlePageKey }>;
  IndustryPage: C<{ page: IndustryPageKey }>;
  SolutionPage: C<{ page: SolutionPageKey }>;
  HubPage: C<{ page: HubPageKey }>;
}

export type RenderPage = (page: Page) => React.ReactNode;

export function makeRenderPage(c: PageComponents): RenderPage {
  return (page) => {
    switch (page) {
      case 'home':
        return <c.Home />;
      case 'industries':
      case 'solutions':
        return <c.HubPage key={page} page={page} />;
      case 'ind-accounting':
      case 'ind-ca-india':
      case 'ind-professional-services':
        return <c.IndustryPage key={page} page={page} />;
      case 'sol-ops-seat':
      case 'sol-audit':
      case 'sol-whatsapp':
      case 'sol-cos':
      case 'sol-vcfo':
      case 'sol-review':
      case 'sol-knowledge':
        return <c.SolutionPage key={page} page={page} />;
      case 'how-we-work':
        return <c.HowWeWork />;
      case 'customers':
        return <c.Customers />;
      case 'blueprint':
        return <c.BlogPost onNavigate={navigate} />;
      case 'blog':
        return <c.Blog onNavigate={navigate} />;
      case 'post-sovereignty':
        return <c.PostSovereignty onNavigate={navigate} />;
      case 'post-cos':
        return <c.PostCoS onNavigate={navigate} />;
      case 'cockpit-rule':
        return <c.CockpitRule onNavigate={navigate} />;
      case 'handover-check':
        return <c.HandoverCheck />;
      case 'privacy':
      case 'terms':
        return <c.Legal key={page} page={page} />;
      default:
        if (isArticlePage(page)) return <c.Article key={page} page={page} />;
        return <c.NotFound />;
    }
  };
}
