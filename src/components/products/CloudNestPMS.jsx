import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Navbar from "../home/Navbar";
import Footer from "../home/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CloudNest() {
  useEffect(() => {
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
      title: "Cloud Nest PMS Offers",
      list: [
        "Front Desk Management – Smooth check-in/check-out, room allocation, and reservations.",
        "Booking Engine Integration – Manage direct and third-party bookings (OTAs like Booking.com, Expedia, Airbnb).",
        "Revenue & Rate Management – Dynamic pricing, occupancy tracking, and revenue forecasts.",
        "Guest Profile Management – Maintain guest history, preferences, and loyalty programs.",
        "Billing & Payments – Automated invoicing, multi-currency, and secure payment gateway support.",
        "Housekeeping & Maintenance – Task assignment, real-time room status, and staff coordination.",
        "Reports & Analytics – Performance dashboards for occupancy, revenue, and guest satisfaction."
      ],
      img: "cloud2.jpg",
      reverse: false
    },
    {
      title: "Key Highlights",
      list: [
        "Cloud-based, accessible from anywhere",
        "Multi-property management from one platform",
        "Integration with OTAs & Channel Managers",
        "Automated Invoicing & Payment Processing",
        "Real-time Housekeeping & Maintenance Tracking",
        "AI-powered Reporting & Forecasting"
      ],
      img: "cloud3.avif",
      reverse: true
    },
    {
      title: "Who Benefits from Cloud Nest PMS?",
      list: [
        "Hotels & Resorts – Simplify reservations, staff, and guest management.",
        "Property Managers – Manage multiple rental units or serviced apartments.",
        "Hostels & Guesthouses – Streamline occupancy and reduce manual errors.",
        "Hospitality Chains – Centralized control across properties with real-time updates."
      ],
      img: "cloud4.jpg",
      reverse: false
    },
    {
      title: "Why Cloud Nest PMS is Different",
      list: [
        "All-in-One Platform – From reservations to revenue management.",
        "Mobile-Friendly – Manage on the go with mobile access.",
        "Seamless Integrations – Connects with OTAs, POS systems, and payment gateways.",
        "Secure & Reliable – Data encryption, backups, and GDPR compliance."
      ],
      img: "cloud5.png",
      reverse: true
    },
    {
      title: "The Future of Cloud Nest PMS",
      list: [
        "AI-driven guest personalization",
        "Chatbot for guest inquiries and reservations",
        "Marketplace integrations for add-on services (spa, events, tours)",
        "Mobile apps for guests (self check-in, digital keys, room service requests)",
        "Voice-Enabled Operations – Hands-free management of bookings, housekeeping, and reports",
        "Smart Revenue Optimization – AI-powered algorithms that auto-adjust room rates",
        "Integrated Marketing Tools – Built-in email, SMS, and social media campaigns"
      ],
      img: "cloud6.jpg",
      reverse: false
    },
    {
      title: "Why Choose Cloud Nest PMS?",
      list: [
        "Boosts efficiency by automating daily tasks",
        "Maximizes occupancy & revenue with smart analytics",
        "Anytime, anywhere cloud access",
        "Enhances guest satisfaction & loyalty",
        "Secure, reliable, and scalable for all property sizes"
      ],
      img: "cloud7.png",
      reverse: true
    }
  ];

  return (
    <>
      <Navbar />
      <div className="pt-20 bg-gray-50 text-gray-900 font-sans">
        {/* Hero Section */}
        <div className="bg-black bg-[url('/circuit-bg.png')] bg-cover bg-center py-32 relative">
          <div className="absolute inset-0 bg-black/80" />
          <div className="relative max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-[#FD4A18]">
              Cloud Nest PMS
            </h1>
            <p className="mt-6 flex items-center justify-center gap-2 text-lg md:text-xl text-gray-300">
              <Home className="w-6 h-6 text-[#FD4A18]" />
              <Link to="/" className="hover:text-[#FD4A18] underline underline-offset-2">Home</Link>
              <span className="text-gray-500">/</span>
              <Link to="/products" className="hover:text-[#FD4A18] underline underline-offset-2">Products</Link>
              <span className="text-gray-500">/</span> Cloud Nest
            </p>
          </div>
        </div>

        {/* Intro Section */}
        <section className="fade-in-up max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-lg font-bold text-[#FD4A18] mb-4">#Intro</h3>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Cloud Nest PMS</h2>
            <p className="text-gray-700 mb-5 text-xl">
              Cloud Nest PMS is a next-generation <strong>Property & Hotel Management System</strong> designed to simplify hospitality operations.
            </p>
            <p className="text-gray-700 text-xl">
              Built with <strong>cloud-first technology</strong>, it allows hoteliers and property managers to access operations anytime, anywhere, on any device.
            </p>
          </div>
          <div className="flex justify-center slide-in-right">
            <img src="cloud1.png" alt="CloudNest Logo" className="max-h-[500px] rounded-xl shadow-lg hover:scale-105 transition duration-500"/>
          </div>
        </section>

        {/* All Sections */}
        {sectionsData.map((section, idx) => (
          <section key={idx} className="fade-in-up max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center">
            <div className={`flex justify-center ${section.reverse ? "md:order-2 slide-in-right" : "md:order-1 slide-in-left"}`}>
              <img src={section.img} alt={section.title} className="max-h-[500px] rounded-xl shadow-lg"/>
            </div>
            <div className={`${section.reverse ? "md:order-1" : "md:order-2"} fade-in-up`}>
              <h3 className="text-4xl font-semibold text-[#FD4A18] mb-8">{section.title}</h3>
              <ul className="list-disc list-inside space-y-4 text-gray-700 text-xl">
                {section.list.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <Footer />
    </>
  );
}
