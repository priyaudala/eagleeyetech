import { useState } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { motion } from "framer-motion"; // ✅ for animations
import Navbar from "../components/home/Navbar";
import Footer from "../components/home/Footer";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Your message has been sent!");
  };

  return (
    <div className="bg-black text-white font-sans">
      <Navbar />

      {/* Offset for fixed Navbar */}
      <div className="pt-24"></div>

      {/* Banner Section */}
      <div className="bg-black bg-[url('/circuit-bg.png')] bg-cover bg-center py-20 relative">
        <div className="absolute inset-0 bg-black/70" />
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-7xl mx-auto px-6 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FD4A18]">
            Contact Us
          </h1>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm md:text-base text-gray-300">
            <Home className="w-4 h-4 text-[#FD4A18]" />
            <Link
              to="/"
              className="hover:text-[#FD4A18] transition underline underline-offset-2"
            >
              Home
            </Link>
            <span className="text-gray-400">/</span> Contact Us
          </p>
        </motion.div>
      </div>

      {/* Contact Info + Form Section */}
      <div className="bg-white text-black">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
          {/* Left Info Section */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-lg shadow-lg border border-[#FD4A18]"
          >
            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-3xl font-bold mb-4"
            >
              Get <span className="underline decoration-[#FD4A18]">Started</span> Today!
            </motion.h2>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-6"
            >
              Discover how technology and innovation can transform your business outcomes.
            </motion.p>

            <div className="space-y-6">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                <h3 className="text-xl font-semibold text-[#FD4A18]">📍 USA</h3>
                <p>1000 Bearcat Way Suite 105 Unit 5 Morrisville, NC 27560</p>
              </motion.div>
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <h3 className="text-xl font-semibold text-[#FD4A18]">📍 India</h3>
                <p>
                  Workafella Cyber Crown HiTech City <br />
                  7th Floor HUDA Techno Enclave Madhapur <br />
                  Hyderabad Telangana 500081 India
                </p>
              </motion.div>
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <h3 className="text-xl font-semibold text-[#FD4A18]">📧 Email</h3>
                <p>hr@eagleeyetech.com</p>
              </motion.div>
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <h3 className="text-xl font-semibold text-[#FD4A18]">📞 Phone</h3>
                <p>+91 98765 43210</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Form Section */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-lg shadow-lg border border-[#FD4A18]"
          >
            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-3xl font-bold mb-4"
            >
              Request A Quote
            </motion.h2>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-6"
            >
              Let’s Talk about Your IT Needs!
            </motion.p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg border border-[#FD4A18] bg-white text-black focus:outline-none focus:border-[#FD4A18]"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg border border-[#FD4A18] bg-white text-black focus:outline-none focus:border-[#FD4A18]"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone No"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg border border-[#FD4A18] bg-white text-black focus:outline-none focus:border-[#FD4A18]"
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg border border-[#FD4A18] bg-white text-black focus:outline-none focus:border-[#FD4A18]"
                />
              </div>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border border-[#FD4A18] bg-white text-black focus:outline-none focus:border-[#FD4A18]"
                rows="5"
                required
              ></textarea>
              <button
                type="submit"
                className="bg-[#FD4A18] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#e04010] transition w-full"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Google Map */}
      <div className="w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3236.317828458927!2d-78.82750712462252!3d35.84521027252502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ac96b5db3e6a6d%3A0x6d2b3e2a6e96b33c!2s1000%20Bearcat%20Way%20%23105%2C%20Morrisville%2C%20NC%2027560%2C%20USA!5e0!3m2!1sen!2sin!4v1694851512365!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>
      </div>

      <Footer />
    </div>
  );
}

export default ContactUs;