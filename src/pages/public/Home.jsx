import Hero from '../../components/public/Hero.jsx';
import StatsBar from '../../components/public/StatsBar.jsx';
import ServicesPreview from '../../components/public/ServicesPreview.jsx';
import ProjectsShowcase from '../../components/public/ProjectsShowcase.jsx';
import ProcessSection from '../../components/public/ProcessSection.jsx';
import TestimonialsSection from '../../components/public/TestimonialsSection.jsx';
import CTASection from '../../components/public/CTASection.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesPreview />
      <ProjectsShowcase />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
