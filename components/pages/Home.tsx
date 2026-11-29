import React from 'react';
import type { Page } from '../../types';
import { Hero } from '../sections/Hero';
import { Diagnosis } from '../sections/Diagnosis';
import { Proof } from '../sections/Proof';
import { SystemArchitecture } from '../sections/SystemArchitecture';
import { Testimonials } from '../sections/Testimonials';
import { Quantification } from '../sections/Quantification';
import { Comparison } from '../sections/Comparison';
import { Pricing } from '../sections/Pricing';
import { FAQ } from '../sections/FAQ';

export interface HomeProps {
  /** Accepted for parity with other pages; unused (sections use <Link>). */
  onNavigate?: (page: Page, opts?: { hash?: string }) => void;
}

/** Home page. StickyCTA is rendered globally by App. */
export const Home: React.FC<HomeProps> = () => (
  <>
    <Hero />
    <Diagnosis />
    <Proof />
    <SystemArchitecture />
    <Testimonials />
    <Quantification />
    <Comparison />
    <Pricing />
    <FAQ />
  </>
);
