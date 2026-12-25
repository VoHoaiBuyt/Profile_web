import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ResearchAndProjects } from '@/components/ResearchAndProjects';
import { SkillsAndEducation } from '@/components/SkillsAndEducation';
import { ActivitiesAndFooter } from '@/components/ActivitiesAndFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <ResearchAndProjects />
        <SkillsAndEducation />
        <ActivitiesAndFooter />
      </main>
    </div>
  );
}
