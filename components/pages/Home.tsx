import React from 'react';
import type { Page } from '../../types';
import { Hero } from '../sections/Hero';
import { Industries } from '../sections/Industries';
import { Diagnosis } from '../sections/Diagnosis';
import { UseCases } from '../sections/UseCases';
import { SystemArchitecture } from '../sections/SystemArchitecture';
import { Testimonials } from '../sections/Testimonials';
import { Comparison } from '../sections/Comparison';
import { Engagement } from '../sections/Engagement';
import { FAQ } from '../sections/FAQ';

export interface HomeProps {
  /** Accepted for parity with other pages; unused (sections use <Link>). */
  onNavigate?: (page: Page, opts?: { hash?: string }) => void;
}

/**
 * Home page. Order: #hero (with proof strip) -> #industries -> #problem -> #solutions -> #how-it-works
 * -> #proof -> #comparison -> #engagement -> #faq. The #final-cta band and StickyCTA are global (App).
 */
export const Home: React.FC<HomeProps> = () => (
  <>
    <Hero />
    <Industries />
    <Diagnosis />
    <UseCases />
    <SystemArchitecture />
    <Testimonials />
    <Comparison />
    <Engagement />
    <FAQ />
  </>
);
