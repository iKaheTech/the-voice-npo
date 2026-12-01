import About from '@/components/About';
import Announcement from '@/components/Announcement';
import DonateBand from '@/components/DonateBand';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Impact from '@/components/Impact';
import Programmes from '@/components/Programmes';
import Stories from '@/components/Stories';

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Announcement />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Programmes />
        <Impact />
        <Stories />
        <DonateBand />
      </main>
      <Footer />
    </>
  );
}
