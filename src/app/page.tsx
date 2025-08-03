import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import ValueProposition from '@/components/ValueProposition';
import Testimonials from '@/components/Testimonials';
import AuditSection from '@/components/AuditSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <ValueProposition />
      <Testimonials />
      <AuditSection />
      <Footer />
    </main>
  );
}
