/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroFoyer } from './components/HeroFoyer';
import { SpatialRoomTour } from './components/SpatialRoomTour';
import { ExecutionModels } from './components/ExecutionModels';
import { CatalogGallery } from './components/CatalogGallery';
import { ProcessTimeline } from './components/ProcessTimeline';
import { TrustAndFooter } from './components/TrustAndFooter';
import { FloatingContact } from './components/FloatingContact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#141416]" dir="rtl">
        <Navbar />
        <main id="main-content">
          <HeroFoyer />
          <SpatialRoomTour />
          <ExecutionModels />
          <CatalogGallery />
          <ProcessTimeline />
        </main>
        <TrustAndFooter />
        <FloatingContact />
      </div>
    </MotionConfig>
  );
}

