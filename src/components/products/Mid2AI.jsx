import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Navbar from "../home/Navbar";
import Footer from "../home/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Medi2AI() {
  useEffect(() => {
    // Scroll-triggered animations
    const sections = document.querySelectorAll(".fade-in-up, .slide-in-left, .slide-in-right");
    sections.forEach((section) => {
      let x = 0, y = 30;
      if (section.classList.contains("slide-in-left")) x = -50;
      if (section.classList.contains("slide-in-right")) x = 50;

      gsap.fromTo(
        section,
        { opacity: 0, x: x, y: y },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 60%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  const sectionsData = [
    {
      title: "What Medi2AI Does",
      list: [
        "Automated Medical Summaries – Converts EHRs and patient notes into concise summaries.",
        "Clinical Decision Support – Suggests possible diagnoses, risk factors, and next steps.",
        "Symptom & History Analysis – Reviews past medical records to detect patterns.",
        "Billing & Documentation Support – Generates structured clinical notes for compliance.",
        "Predictive Insights – Leverages AI models to forecast health risks and treatment outcomes.",
        "Integration with telemedicine platforms for real-time patient insights.",
        "Voice-assisted analysis for hands-free documentation."
      ],
      img: "med7.jpg",
      reverse: false,
    },
    {
      title: "Key Highlights",
      list: [
        "AI-powered Clinical Decision Support",
        "Automated Patient Record Summaries",
        "Time-Saving Documentation Tools",
        "Predictive Healthcare Analytics",
        "Seamless Integration with EHR/EMR Systems",
        "Data Security & HIPAA Compliance",
        "Interactive dashboards for patient insights",
        "Mobile access for doctors-on-the-go"
      ],
      img: "med2.png",
      reverse: true,
    },
    {
      title: "Who Benefits from Medi2AI?",
      list: [
        "Doctors – Faster access to patient insights & reduced admin work.",
        "Clinics & Hospitals – Streamlined workflows, better resource management.",
        "Healthcare Systems – Improved outcomes through data-driven insights.",
        "Medical Students/Residents – Smarter learning with real-time AI assistance.",
        "Patients – Better care with accurate diagnosis and faster treatment plans."
      ],
      img: "med3.jpg",
      reverse: false,
    },
    {
      title: "Beyond Today – The Vision of Medi2AI",
      list: [
        "Mobile app for doctors-on-the-go",
        "Voice-enabled patient consultation summaries",
        "AI-driven personalized treatment plans",
        "Integration with telemedicine platforms",
        "Predictive health insights using AI models",
        "Continuous learning from new medical research"
      ],
      img: "med4.png",
      reverse: true,
    },
    {
      title: "Why Medi2AI is Different",
      list: [
        "Reduces Physician Burnout by cutting documentation time.",
        "AI with Clinical Intelligence – trained on healthcare-specific data.",
        "Privacy First – HIPAA/GDPR compliant.",
        "Scalable – works for solo practitioners to large hospital chains.",
        "Data-driven insights to improve patient care outcomes."
      ],
      img: "med5.avif",
      reverse: false,
    },
    {
      title: "Why Choose Medi2AI?",
      list: [
        "Trusted AI partner for healthcare providers",
        "Speed + Accuracy in clinical workflows",
        "Designed for doctors, by healthcare technologists",
        "Revolutionizing patient care with AI-driven insights",
        "Context-Aware Insights tailored to each case",
        "Continuous Learning AI with latest medical research",
        "High-quality visual content and interactive dashboards"
      ],
      img: "med6.avif",
      reverse: true,
    },
  ];

  return (
    <>
      <Navbar />
      <div className="pt-20 bg-gray-50 text-gray-900 font-sans">
        {/* Hero Section */}
        <div className="bg-black bg-[url('/circuit-bg.png')] bg-cover bg-center py-24 relative">
          <div className="absolute inset-0 bg-black/80" />
          <div className="relative max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#FD4A18]">
              Medi2AI
            </h1>
            <p className="mt-4 flex items-center justify-center gap-2 text-base md:text-lg text-gray-300">
              <Home className="w-5 h-5 text-[#FD4A18]" />
              <Link to="/" className="hover:text-[#FD4A18] underline underline-offset-2">Home</Link>
              <span className="text-gray-500">/</span>
              <span>Medi2AI</span>
            </p>
          </div>
        </div>

        {/* Intro Section */}
        <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center fade-in-up">
          <div>
            <h3 className="text-sm font-bold text-[#FD4A18] mb-3">#Intro</h3>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Medi2AI</h2>
            <p className="text-gray-700 mb-5 text-lg">
              Medi2AI is an advanced AI-powered medical assistant designed to support healthcare professionals in making faster, smarter, and more accurate clinical decisions.
            </p>
            <p className="text-gray-700 text-lg">
              Whether it’s analyzing medical records, generating patient summaries, or highlighting potential risks, Medi2AI acts as a digital co-pilot for clinicians, ensuring high-quality, actionable insights.
            </p>
          </div>
          <div className="flex justify-center slide-in-right">
            <img src="med1.png" alt="Medi2AI Logo" className="max-h-80 rounded-xl shadow-lg hover:scale-105 transition duration-500"/>
          </div>
        </section>

        {/* Alternating Sections */}
        {sectionsData.map((section, idx) => (
          <section key={idx} className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center fade-in-up">
            <div className={`flex justify-center ${section.reverse ? "md:order-2 slide-in-right" : "md:order-1 slide-in-left"}`}>
              <img src={section.img} alt={section.title} className="max-h-96 rounded-xl shadow-lg"/>
            </div>
            <div className={`${section.reverse ? "md:order-1" : "md:order-2"} fade-in-up`}>
              <h3 className="text-3xl font-semibold text-[#FD4A18] mb-6">{section.title}</h3>
              <ul className="list-disc list-inside space-y-3 text-gray-700 text-lg">
                {section.list.map((point, i) => <li key={i}>{point}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <Footer />
    </>
  );
}
