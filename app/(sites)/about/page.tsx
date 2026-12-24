import React from "react";
import AboutHero from "@/components/about/AboutHero";
import AboutStocko from "@/components/about/details";
import OwnerQuestions from "@/components/about/faq";
import TestimonialsContent from "@/components/about/testimonials";
const About = () => {
  return (
    <>
      <AboutHero />;
      <AboutStocko />;
      <OwnerQuestions />;
      <TestimonialsContent />;
    </>
  );
};

export default About;
