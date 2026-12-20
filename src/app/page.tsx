import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ResearchAndProjects } from '@/components/ResearchAndProjects';
import { SkillsAndEducation } from '@/components/SkillsAndEducation';
import { ActivitiesAndFooter } from '@/components/ActivitiesAndFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 transition-colors duration-300 dark:bg-[#070B0E] dark:text-slate-100">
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
