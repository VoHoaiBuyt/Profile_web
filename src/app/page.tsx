import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ResearchAndProjects } from '@/components/ResearchAndProjects';
import { SkillsAndEducation } from '@/components/SkillsAndEducation';
import { ActivitiesAndFooter } from '@/components/ActivitiesAndFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <ResearchAndProjects />
        <SkillsAndEducation />
        <ActivitiesAndFooter />
      </main>
    </div>
  );
}
