import { Hero } from '@/Components/hero/Hero';
import { AboutPreview } from '@/Components/about/AboutPreview';
import { FeaturedProjects } from '@/Components/projects/FeaturedProjects';
import { ExperiencePreview } from '@/Components/experience/ExperiencePreview';
import { SkillsSection } from '@/Components/skills/SkillsSection';
import { LabSection } from '@/Components/lab/LabSection';
import { ContactCTA } from '@/Components/contact/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <ExperiencePreview />
      <SkillsSection />
      <LabSection />
      <ContactCTA />
    </>
  );
}
