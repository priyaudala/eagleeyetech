// src/components/ourservices/ApplicationIntegration.jsx
import React from "react";
import { Home, CheckCircle, Code2, MousePointerClick, Database } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../home/Navbar"; // adjust path if needed
import Footer from "../home/Footer"; // adjust path if needed
import Clients from "../home/Clients"; // GSAP animated clients component

export default function ApplicationIntegration() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-white text-gray-800">
      {/* Navbar */}
      <Navbar />

      {/* Prevent content overlap */}
      <div className="pt-[80px]">
        {/* Header + Breadcrumb */}
        <div className="bg-black bg-[url('/circuit-bg.png')] bg-cover bg-center py-20 relative">
          <div className="absolute inset-0 bg-black/80" />
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="relative max-w-7xl mx-auto px-6 text-center"
          >
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#FD4A18]">
              Application Integration
            </h1>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm md:text-base text-gray-300">
              <Home className="w-4 h-4 text-[#FD4A18]" />
              <Link
                to="/"
                className="hover:text-[#FD4A18] transition underline underline-offset-2"
              >
                Home
              </Link>
              <span className="text-gray-500">/</span> Application Integration
            </p>
          </motion.div>
        </div>

        {/* Overview */}
        <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Application Integration
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Eagle Eye Tech enables data sharing across different enterprise applications while reducing data redundancy. We process merging & optimizing the data and workflows between two disparate software applications with efficient processes at a low cost.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Integrating applications automate your business processes, which allows them to focus on adding value to other parts of your business. Our core process automation includes ordering and fulfillment, invoicing, collections, expenses, approvals, and more.
            </p>
          </motion.div>
          <motion.img
            src="appIntegration2.jpg"
            alt="Application Integration Overview"
            className="rounded-2xl shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        </section>

        {/* Concepts (Gray Section) */}
        <section className="bg-gray-100 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h3
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-2xl font-semibold mb-6 text-[#FD4A18]"
            >
              Concepts on Application Integration
            </motion.h3>
            <motion.p
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
              className="text-gray-600 leading-relaxed mb-10"
            >
              Our applications communicate with clients by exchanging data & invoking services that we offer. Application Integration is one of the Digital Transformation strategies where your business can operate in new & innovative ways.
            </motion.p>

            <div className="grid md:grid-cols-3 gap-10">
              {[
                {
                  title: "API - Application Programming Interface",
                  text: "APIs specify how different software components should interact, allowing developers to quickly access your software’s functionality.",
                  icon: <Code2 className="h-12 w-12 text-[#FD4A18] mx-auto mb-4" />,
                },
                {
                  title: "Actions & Events",
                  text: "User events trigger actions, such as creating or updating cases in Salesforce, ensuring smooth process automation.",
                  icon: <MousePointerClick className="h-12 w-12 text-[#FD4A18] mx-auto mb-4" />,
                },
                {
                  title: "Data Mapping",
                  text: "Seamless data flow between applications, e.g., a contact form filled in one app instantly syncing to another.",
                  icon: <Database className="h-12 w-12 text-[#FD4A18] mx-auto mb-4" />,
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeInUp}
                  transition={{ delay: i * 0.2 }}
                  className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
                >
                  {item.icon}
                  <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-[#FD4A18]">
              Choosing Eagle Eye Tech!
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Eagle Eye Tech offers application software to various organizations at an affordable cost while avoiding changes to the existing IT system. Our business process automation has a few main aspects:
            </p>
            <ul className="grid sm:grid-cols-2 gap-4 text-gray-700">
              {["Scalable", "Complete transparency", "Secure", "Reliable", "Superior Quality"].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#FD4A18]" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.img
            src="Applicationintegratation.jpg"
            alt="Why Choose Us"
            className="rounded-2xl shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          />
        </section>

        {/* Benefits */}
        <section className="bg-gray-100 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h3
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              className="text-2xl font-semibold mb-6 text-[#FD4A18]"
            >
              Benefits Of Application Integration
            </motion.h3>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              className="list-disc pl-6 space-y-2 text-gray-700"
            >
              <li>Reduce system architecture complexity</li>
              <li>Improve organization agility</li>
              <li>Efficient process management for effective optimization</li>
              <li>Optimize use of current infrastructure</li>
              <li>Reduce operational costs by utilizing tailor-made automated processes</li>
              <li>Scalable & reliable infrastructure</li>
              <li>A well-integrated ecosystem of technologies & solutions enables shorter time-to-market</li>
            </motion.ul>
          </div>
        </section>

        {/* Services */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <motion.h3
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
            className="text-2xl font-semibold mb-6 text-[#FD4A18]"
          >
            Services We Offer
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
              className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h4 className="font-bold text-gray-900 mb-2">
                Integration Consulting
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Our experts analyze your IT infrastructure and choose the right integration model. The result is an efficient architecture and a secure, scalable infrastructure.
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              transition={{ delay: 0.4 }}
              className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h4 className="font-bold text-gray-900 mb-2">
                Full Cycle Integration Implementation
              </h4>
              <p className="text-gray-600 leading-relaxed">
                We provide migration, re-engineering, re-architecting, and implementation at multiple levels. Once deployed, we continually monitor and optimize your ecosystem.
              </p>
            </motion.div>
          </div>
        </section>

        {/* GSAP Animated Clients Section */}
        <Clients />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
