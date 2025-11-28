import CallToAction from './CallToAction';
import FAQ from './FAQ';
import Features from './Features';
import Footer from './Footer';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import Testimonial from './Testimonial';

const Homepage = () => {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <FAQ />
      <Testimonial />
      <CallToAction />
      <Footer />
    </>
  );
};

export default Homepage;
