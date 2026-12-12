import React from 'react';
import type { Page } from '../../types';
import { Hero } from '../sections/Hero';
import { ProofLedger } from '../sections/ProofLedger';
import { SeatWalkthrough } from '../sections/SeatWalkthrough';
import { UseCases } from '../sections/UseCases';
import { NotAFit } from '../sections/NotAFit';
import { Founder } from '../sections/Founder';
import { Engagement } from '../sections/Engagement';
import { FAQ } from '../sections/FAQ';

export interface HomeProps {
  /** Accepted for parity with other pages; unused (sections use <Link>). */
  onNavigate?: (page: Page, opts?: { hash?: string }) => void;
}

/**
 * Home page V2 ("The Working Paper"). Order: #hero -> #proof -> #how-it-works (alias #problem)
 * -> #solutions (aliases #what-we-do, #industries) -> #not-a-fit (alias #comparison) -> #founder
 * -> #engagement -> #faq. The #final-cta band and StickyCTA are global (App).
 */
export const Home: React.FC<HomeProps> = () => (
  <>
    <Hero />
    <ProofLedger />
    <SeatWalkthrough />
    <UseCases />
    <NotAFit />
    <Founder />
    <Engagement />
    <FAQ />
  </>
);
