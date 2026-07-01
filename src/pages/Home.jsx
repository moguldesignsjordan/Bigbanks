import Hero from '../components/sections/Hero';
import Pillars from '../components/sections/Pillars';
import Opportunities from '../components/sections/Opportunities';
import Serve from '../components/sections/Serve';
import AboutTeaser from '../components/sections/AboutTeaser';
import Proof from '../components/sections/Proof';
import CtaBand from '../components/sections/CtaBand';

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <Opportunities />
      <Serve />
      <AboutTeaser />
      <Proof />
      <CtaBand />
    </>
  );
}
