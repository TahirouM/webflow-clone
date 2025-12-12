import Header from '@/components/Header';
import AnnouncementBar from '@/components/AnnouncementBar';
import Hero from '@/components/Hero';
import CreationMethods from '@/components/CreationMethods';
import StatsCarousel from '@/components/StatsCarousel';
import PlatformFeatures from '@/components/PlatformFeatures';
import CustomerStories from '@/components/CustomerStories';
import AITabs from '@/components/AITabs';
import TeamsLove from '@/components/TeamsLove';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <AnnouncementBar />
      <main>
        <Hero />
        <CreationMethods />
        <StatsCarousel />
        <PlatformFeatures />
        <CustomerStories />
        <AITabs />
        <TeamsLove />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
