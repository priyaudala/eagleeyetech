// src/components/about-us/CSR.jsx
import React, { useState, useEffect } from "react";
import { Home, Leaf, BookOpen, Users, Heart, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Footer from "../home/Footer";

export default function CSR() {
  const cursorY = useMotionValue(0);
  const [windowHeight, setWindowHeight] = useState(800);
  const parallaxY = useTransform(cursorY, [0, windowHeight], [-30, 30]);

  const handleMouseMove = (e) => cursorY.set(e.clientY);

  useEffect(() => {
    setWindowHeight(window.innerHeight || 800);
  }, []);

  const partners = [
    "partner1.png",
    "partner2.png",
    "partner3.png",
    "partner4.png",
    "partner5.png",
  ];

  return (
    <div className="bg-white text-gray-800 pt-24" onMouseMove={handleMouseMove}>
      {/* Hero / Breadcrumb */}
      <div className="bg-black bg-[url('/circuit-bg.png')] bg-cover bg-center py-20 relative">
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FD4A18]">
            Corporate Social Responsibility
          </h1>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm md:text-base text-gray-300">
            <Home className="w-4 h-4 text-[#FD4A18]" />
            <Link
              to="/"
              className="hover:text-[#FD4A18] transition underline underline-offset-2"
            >
              Home
            </Link>
            <span className="text-gray-500">/</span> CSR
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[#FD4A18] uppercase font-semibold tracking-wider mb-2">
            # Our
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            Corporate Social Responsibility (CSR) is integral to our business
            practices, and at Eagle Eye Tech, we firmly believe that being
            socially responsible and embracing Environmental, Social, and
            Governance (ESG) practices are essential components of a successful
            business strategy. Our CSR initiatives include investing in
            community development programs, promoting digital literacy and
            education, and reducing our carbon footprint by implementing green
            practices. Through the power of emerging technologies, we aim to
            proactively drive positive change, enhance social equity, and
            contribute to a sustainable future for all.
          </p>
        </motion.div>

        <motion.img
          src="csr.webp"
          alt="CSR Mission"
          className="rounded-xl shadow-lg hover:scale-105 transition duration-500"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
      </section>

      {/* Objectives */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          {/* Image Left */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="objectives.webp"
              alt="CSR Objectives"
              className="rounded-xl shadow-lg hover:scale-105 transition duration-500 max-h-[400px] object-cover"
            />
          </motion.div>

          {/* Text Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-[#FD4A18] uppercase font-semibold tracking-wider mb-2">
              # Our
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Our Objectives
            </h2>
            <ul className="space-y-4 text-gray-600">
              {[
                "Promote diversity and inclusivity in all communication.",
                "Develop code accessible to all users, regardless of ability.",
                "Prioritize sustainability with energy-efficient technology and carbon-neutral goals by 2030.",
                "Encourage social initiatives addressing critical societal challenges.",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  viewport={{ once: true }}
                >
                  <CheckCircle className="w-6 h-6 text-[#FD4A18] flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#FD4A18] uppercase font-semibold tracking-wider mb-2">
            # Our Programs
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
            Programs We Support
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <BookOpen className="w-10 h-10 text-[#FD4A18]" />,
                title: "Digital Literacy",
                desc: "Providing access to technology and education for underprivileged communities.",
              },
              {
                icon: <Leaf className="w-10 h-10 text-[#FD4A18]" />,
                title: "Environmental Sustainability",
                desc: "Building eco-conscious solutions and reducing carbon emissions.",
              },
              {
                icon: <Users className="w-10 h-10 text-[#FD4A18]" />,
                title: "Innovation & Entrepreneurship",
                desc: "Fostering innovation through mentoring, resources, and STEM training.",
              },
              {
                icon: <Heart className="w-10 h-10 text-[#FD4A18]" />,
                title: "Social Impact",
                desc: "Partnering with non-profits to positively impact 100M lives by 2030.",
              },
            ].map((program, i) => (
              <motion.div
                key={i}
                className="bg-gray-100 rounded-xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-[#FD4A18]/30 transition duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="mb-4 flex justify-center">{program.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-[#FD4A18]">
                  {program.title}
                </h3>
                <p className="text-gray-700">{program.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients with Animation */}
      <section className="bg-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <p className="text-[#FD4A18] uppercase font-semibold tracking-wider mb-2">
            # Our Clients
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Trusted By Leading Organizations
          </h2>

          {/* Animated marquee */}
          <motion.div
            className="flex gap-16 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          >
            {[...partners, ...partners].map((img, i) => (
              <motion.img
                key={i}
                src={img}
                alt={`Client ${i + 1}`}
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

      {/* Footer */}
      <Footer />
    </div>
  );
}
