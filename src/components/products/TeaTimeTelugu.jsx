import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Navbar from "../home/Navbar";
import Footer from "../home/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function TeaTimeTelugu() {
  useEffect(() => {
    // Animate sections on scroll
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
      title: "What We Cover",
      list: [
        "Breaking News – Political updates, state and national events, and timely reports.",
        "Tollywood & Movies – Film reviews, box office updates, gossips, and behind-the-scenes stories.",
        "Human-Interest Stories – Inspiring, emotional, and untold stories from everyday lives.",
        "News Behind the News – Uncovering mysteries, scandals, and exclusive insights.",
        "Event Galleries – Standalone pictures from celebrity events, movie launches, and more.",
        "Social & Political Commentary – Analysis and opinions that matter.",
        "Cultural & Festival Highlights – Coverage of Telugu culture, traditions, and festivals."
      ],
      img: "ttt2.png",
      reverse: false,
    },
    {
      title: "Celebrity Interviews & Events",
      list: [
        "Exclusive celebrity interviews offering candid insights.",
        "Coverage of movie release events and press meets.",
        "Red-carpet shows bringing Tollywood closer to fans.",
        "Behind-the-scenes content and backstage stories from events.",
        "Special feature interviews with directors and producers."
      ],
      img: "ttt3.avif",
      reverse: true,
    },
    {
      title: "Key Highlights",
      list: [
        "Real-Time Breaking News Coverage",
        "Movie Reviews & Box Office Analysis",
        "Exclusive Celebrity Interviews",
        "OTT Series Updates & Film Highlights",
        "Political Sensations & Social Stories",
        "100% Native Telugu Content",
        "Interactive polls and reader feedback",
        "Photo galleries from major events"
      ],
      img: "ttt4.webp",
      reverse: false,
    },
    {
      title: "Beyond the Website",
      list: [
        "Celebrity Bites & Interviews",
        "Short-form Breaking News Updates",
        "Event Coverage & Exclusive Footage",
        "Engaging Social Media Campaigns",
        "YouTube & Video Content for instant updates",
        "Mobile app notifications for breaking news"
      ],
      img: "ttt5.avif",
      reverse: true,
    },
    {
      title: "Our Vision",
      list: [
        "Maintaining speed and accuracy in news delivery",
        "Acting as a bridge between newsmakers and the public",
        "Avoiding sensationalism, but offering sensational stories that matter",
        "Continuously expanding to new media formats and platforms",
        "Bringing Telugu news to the global audience",
        "Fostering community interaction and engagement"
      ],
      img: "ttt6.png",
      reverse: false,
    },
    {
      title: "Why Choose Tea Time Telugu?",
      list: [
        "Trusted by Telugu readers worldwide",
        "Always first in breaking news",
        "Balanced mix of entertainment and responsibility",
        "A true reflection of Telugu culture and voice",
        "High-quality visual content with HD images and videos",
        "Dedicated editorial team for accurate reporting"
      ],
      img: "ttt7.png",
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
              Tea Time Telugu
            </h1>
            <p className="mt-4 flex items-center justify-center gap-2 text-base md:text-lg text-gray-300">
              <Home className="w-5 h-5 text-[#FD4A18]" />
              <Link to="/" className="hover:text-[#FD4A18] underline underline-offset-2">Home</Link>
              <span className="text-gray-500">/</span>
              <span>Tea Time Telugu</span>
            </p>
          </div>
        </div>

        {/* Intro Section */}
        <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center fade-in-up">
          <div>
            <h3 className="text-sm font-bold text-[#FD4A18] mb-3">#Intro</h3>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Tea Time Telugu</h2>
            <p className="text-gray-700 mb-5 text-lg">
              Tea Time Telugu is one of the fastest-growing Telugu news and entertainment platforms, launched in 2025 with a mission to connect the global Telugu community.
            </p>
            <p className="text-gray-700 text-lg">
              We specialize in delivering news that truly matters—politics, movies, human-interest stories, and social commentary. Our platform ensures accurate, engaging, and high-quality content for every Telugu reader.
            </p>
          </div>
          <div className="flex justify-center slide-in-right">
            <img src="ttt7.png" alt="Tea Time Telugu Logo" className="max-h-80 rounded-xl shadow-lg hover:scale-105 transition duration-500"/>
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
