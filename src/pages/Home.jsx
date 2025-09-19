import React from "react";
import Navbar from "../components/home/Navbar";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";


import Process from "../components/home/Process";
import Services from "../components/home/Services";
import Testimonials from "../components/home/Testimonials";
import Clients from "../components/home/Clients";
import Footer from "../components/home/Footer";
import About from "../components/home/About";
import AboutCompany from "../components/home/AboutCompany";
import AboutUs from "../components/home/AboutUs";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
       <Features />
      <About />
      <Process />
      <AboutUs/>
      <AboutCompany />
       <Services />
     <Testimonials />
       <Clients />
      <Footer />
    </>
  );
}

export default Home;
