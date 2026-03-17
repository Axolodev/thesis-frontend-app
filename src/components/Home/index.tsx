import CallToAction from './CallToAction';
import FAQ from './FAQ';
import Features from './Features';
import Footer from './Footer';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import Testimonial from './Testimonial';

const ctaURL = '/signup';

const Homepage = () => {
  return (
    <>
      <Hero ctaURL={ctaURL} />
      <Features />
      <HowItWorks />
      <FAQ />
      <Testimonial />
      <CallToAction ctaURL={ctaURL} />
      <Footer />
    </>
  );
};

export default Homepage;
