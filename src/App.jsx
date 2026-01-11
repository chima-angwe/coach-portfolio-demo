import React, { lazy } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import LazySection from "./components/utils/LazySection";

// Critical components - Load immediately
import Hero from "./components/sections/Hero";

// Lazy load all other sections
const StatsCounter = lazy(() => import("./components/sections/StatsCounter"));
const Testimonials = lazy(() => import("./components/sections/Testimonials"));
const CaseStudies = lazy(() => import("./components/sections/CaseStudies"));
const Services = lazy(() => import("./components/sections/Services"));
const About = lazy(() => import("./components/sections/About"));
const FeaturedContent = lazy(() =>
  import("./components/sections/FeaturedContent")
);
const FAQ = lazy(() => import("./components/sections/FAQ"));
const LeadMagnet = lazy(() => import("./components/sections/LeadMagnet"));
const FinalCTA = lazy(() => import("./components/sections/FinalCTA"));

function App() {
  return (
    <div className="App">
      {/* Fixed Navigation - Critical, always loaded */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero - Critical above-the-fold content, load immediately */}
        <Hero />

        {/* All other sections - Lazy load on scroll */}
        <LazySection
          component={StatsCounter}
          id="stats-counter"
          threshold={400}
        />
        <LazySection
          component={Testimonials}
          id="testimonials"
          threshold={400}
        />
        <LazySection
          component={CaseStudies}
          id="case-studies"
          threshold={400}
        />
        <LazySection component={Services} id="services" threshold={400} />
        <LazySection component={About} id="about" threshold={400} />
        <LazySection
          component={FeaturedContent}
          id="featured-content"
          threshold={400}
        />
        <LazySection component={FAQ} id="faq" threshold={400} />
        <LazySection component={LeadMagnet} id="lead-magnet" threshold={400} />
        <LazySection component={FinalCTA} id="final-cta" threshold={400} />
      </main>

      {/* Footer - Load at the end */}
      <Footer />
    </div>
  );
}

export default App;
