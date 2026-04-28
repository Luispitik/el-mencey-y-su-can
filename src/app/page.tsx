import { CasosSection } from '@/components/site/CasosSection';
import { CatalogoSection } from '@/components/site/CatalogoSection';
import { ContactoSection } from '@/components/site/ContactoSection';
import { EmpatiaSection } from '@/components/site/EmpatiaSection';
import { FaqSection } from '@/components/site/FaqSection';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { HeroSection } from '@/components/site/HeroSection';
import { MenceySection } from '@/components/site/MenceySection';
import { RevealOnScroll } from '@/components/site/RevealOnScroll';
import { ScrollProgress } from '@/components/site/ScrollProgress';
import { WhatsappFab } from '@/components/site/WhatsappFab';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <WhatsappFab />
      <Header />
      <main>
        <HeroSection />
        <EmpatiaSection />
        <CatalogoSection />
        <MenceySection />
        <CasosSection />
        <FaqSection />
        <ContactoSection />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
