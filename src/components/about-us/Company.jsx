// src/components/about-us/Company.jsx
import React, { useEffect, useRef, useState } from "react";
import { CheckCircle, Home, Users, Star, Globe, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../home/Footer";

gsap.registerPlugin(ScrollTrigger);

function Company() {
  const cursorY = useMotionValue(0);
  const [windowHeight, setWindowHeight] = useState(800);
  const coreRefs = useRef([]);
  const missionTextRef = useRef(null);
  const missionImgRef = useRef(null);
  const deliverTextRef = useRef(null);
  const deliverImgRef = useRef(null);

  const handleMouseMove = (e) => cursorY.set(e.clientY);

  const addToRefs = (el) => {
    if (el && !coreRefs.current.includes(el)) coreRefs.current.push(el);
  };

  useEffect(() => {
    setWindowHeight(window.innerHeight || 800);
  }, []);

  useEffect(() => {
    const scrollOpts = {
      start: "top 85%",
      toggleActions: "play none none none",
      once: true,
      ease: "power3.out",
    };

    // Mission Section
    if (missionTextRef.current && missionImgRef.current) {
      gsap.fromTo(
        missionTextRef.current,
        { x: -80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: { ...scrollOpts, trigger: missionTextRef.current },
        }
      );
      gsap.fromTo(
        missionImgRef.current,
        { x: 80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: { ...scrollOpts, trigger: missionImgRef.current },
        }
      );
    }

    // Deliver Solutions Section
    if (deliverTextRef.current && deliverImgRef.current) {
      gsap.fromTo(
        deliverImgRef.current,
        { x: -80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: { ...scrollOpts, trigger: deliverImgRef.current },
        }
      );
      gsap.fromTo(
        deliverTextRef.current,
        { x: 80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: { ...scrollOpts, trigger: deliverTextRef.current },
        }
      );
    }

    // Core Values Cards
    coreRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { rotationY: -30, opacity: 0 },
        {
          rotationY: 0,
          opacity: 1,
          duration: 1,
          delay: i * 0.2,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          ease: "power3.out",
        }
      );
    });
  }, []);

  const coreValues = [
    { title: "Customer-Centric", desc: "Our #1 priority is client success.", icon: Users },
    { title: "Truthfulness", desc: "We act with integrity and openness.", icon: Shield },
    { title: "Collaboration", desc: "We listen, understand, and deliver together.", icon: Globe },
    { title: "Empowerment", desc: "We empower our people with innovation.", icon: Star },
    { title: "Quality", desc: "We deliver reliable services and continuously improve.", icon: CheckCircle },
    { title: "Bold", desc: "We take calculated risks and innovate to lead.", icon: Zap },
  ];

  const partners = ["partner1.png", "partner2.png", "partner3.png", "partner4.png", "partner5.png"];
  const parallaxY = useTransform(cursorY, [0, windowHeight], [-30, 30]);

  return (
    <div className="bg-white text-gray-800 pt-24" onMouseMove={handleMouseMove}>
      {/* Hero */}
      <div className="bg-black bg-[url('/circuit-bg.png')] bg-cover bg-center py-20 relative">
        <div className="absolute inset-0 bg-black/80 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FD4A18]">Company</h1>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm md:text-base text-gray-300">
            <Home className="w-4 h-4 text-[#FD4A18]" />
            <Link to="/" className="hover:text-[#FD4A18] transition underline underline-offset-2">
              Home
            </Link>
            <span className="text-gray-500">/</span> Company
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center">
        <div ref={missionTextRef} className="space-y-6 pl-0 md:pl-6 relative z-10">
          <p className="text-[#FD4A18] uppercase font-semibold tracking-wider text-xl md:text-2xl"># Our</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">Mission</h2>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
            We believe that by creating an environment where people feel respected, engaged,
            and committed to their work, we are able to meet and surpass client expectations
            while maintaining the highest standards of ethics, professionalism, and transparency in business.
          </p>
        </div>
        <div className="flex justify-center" ref={missionImgRef}>
          <img
            src="mission.webp"
            alt="Mission"
            className="rounded-xl shadow-lg hover:scale-105 transition duration-500 w-full max-w-md md:max-w-lg"
          />
        </div>
      </section>

      {/* Deliver Solutions */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center" ref={deliverImgRef}>
            <img
              src="delivery.webp"
              alt="Deliver Solutions"
              className="rounded-xl shadow-lg hover:scale-105 transition duration-500 w-full max-w-md md:max-w-lg"
            />
          </div>
          <div ref={deliverTextRef} className="space-y-6 relative z-10">
            <p className="text-[#FD4A18] uppercase font-semibold tracking-wider text-xl md:text-2xl"># We</p>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              Deliver Solutions To Enhance Your Business
            </h2>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
              Eagle Eye Tech is a team of bright individuals who share a passion for excellence
              in transforming businesses with technology-driven solutions.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm font-medium text-gray-700">
              {[
                "STAFFING",
                "DEVELOPMENT SERVICES",
                "APPLICATION SUPPORT",
                "DATA SCIENCE",
                "DIGITAL MARKETING",
                "IMPLEMENTATIONS",
                "UI/UX",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 hover:text-[#FD4A18] transition">
                  <CheckCircle className="w-4 h-4 text-[#FD4A18]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section
        className="bg-gradient-to-r from-gray-100 via-white to-gray-100 bg-[url('/circuit-bg.png')] bg-cover bg-center py-20"
        style={{ perspective: 1500 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#FD4A18] uppercase font-semibold tracking-wider mb-2 text-xl md:text-2xl"># Our</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {coreValues.map((v, i) => (
              <div
                key={i}
                ref={addToRefs}
                className="bg-white rounded-xl shadow-lg p-8 cursor-pointer flex gap-4 items-start"
              >
                <v.icon className="w-8 h-8 text-[#FD4A18] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-[#FD4A18]">{v.title}</h3>
                  <p className="text-gray-600">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-[#FD4A18] uppercase font-semibold tracking-wider mb-2 text-xl md:text-2xl"># About Us</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            We Increasing Business Success With Technology
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We combine talented minds with learning and innovation to solve the most complex issues...!
          </p>
          {[
            { label: "Managed IT Services", value: 85 },
            { label: "IT Support & Helpdesk", value: 92 },
            { label: "We Have an IT Department", value: 80 },
            { label: "Software Development", value: 99 },
          ].map((item, i) => (
            <div key={i} className="mb-6">
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-gray-800">{item.label}</span>
                <span className="font-semibold text-gray-800">{item.value}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#FD4A18] h-2 rounded-full" style={{ width: `${item.value}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src="team1.jpg"
            alt="Team working"
            className="rounded-xl shadow-lg hover:scale-105 transition duration-500"
          />
          <img
            src="team2.jpg"
            alt="Discussion"
            className="rounded-xl shadow-lg mt-8 hover:scale-105 transition duration-500"
          />
        </div>
      </section>

      {/* Partners */}
      <section className="bg-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <p className="text-[#FD4A18] uppercase font-semibold tracking-wider mb-2 text-xl md:text-2xl"># Our Partners</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Empowering Growth Through Strategic Partnerships
          </h2>
          <motion.div
            className="flex gap-16 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
          >
            {[...partners, ...partners].map((img, i) => (
              <motion.img
                key={i}
                src={img}
                alt={`Partner ${i + 1}`}
                className="inline-block max-h-24 object-contain hover:scale-110 transition-transform duration-300"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                style={{ y: parallaxY }}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Company;
