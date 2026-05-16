/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatCard from './components/StatCard';
import EmotionalAnalysis from './components/EmotionalAnalysis';
import Demographics from './components/Demographics';
import FacialAnalytics from './components/FacialAnalytics';
import Footer from './components/Footer';
import { Eye, Smile, Clock, Server } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Sidebar />
      <TopBar />
      
      <main className="ml-[280px] pt-24 px-6 pb-32">
        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <StatCard
            label="Detections"
            value="1,248,392"
            trend="+14.2% (24h)"
            isPositive={true}
            icon={Eye}
            colorClass="text-primary"
            gradientFrom="from-primary/20"
          />
          <StatCard
            label="Sentiment Score"
            value="84.5"
            trend="+2.1 pts"
            isPositive={true}
            icon={Smile}
            colorClass="text-tertiary"
            gradientFrom="from-tertiary/20"
          />
          <StatCard
            label="Avg. Engagement"
            value="04m 12s"
            trend="-0.8% (24h)"
            isPositive={false}
            icon={Clock}
            colorClass="text-secondary"
            gradientFrom="from-secondary/20"
          />
          <StatCard
            label="Active Nodes"
            value="1,024"
            trend="99.8% Uptime"
            icon={Server}
            colorClass="text-primary"
            gradientFrom="from-primary/20"
          />
        </div>

        {/* Middle Row: Emotional Analysis */}
        <div className="mb-6">
          <EmotionalAnalysis />
        </div>

        {/* Bottom Row: Demographics */}
        <Demographics />

        {/* Facial Analytics Row */}
        <FacialAnalytics />
      </main>

      <Footer />
    </div>
  );
}
