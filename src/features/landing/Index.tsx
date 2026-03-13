import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "./Navigation";
import Hero from "./Hero";
import Benefits from "./Benefits";
import Features from "./Features";
import Technology from "./Technology";
import CTA from "./CTA";
import Footer from "./Footer";
import "./index.css"

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navigation />
      
      {/* Each section naturally uses Bootstrap spacing, so no Tailwind needed */}
      <Hero />
      <Benefits />
      <Features />
      <Technology />
      <CTA />

      <Footer />
    </div>
  );
};

export default Index;
