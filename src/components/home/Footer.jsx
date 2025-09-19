import React from "react";
import { FaLinkedin, FaFacebookF } from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="text-white"
      style={{
        backgroundColor: "black",
        backgroundImage: "url('/circuit-bg.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Logo and Description */}
        <div>
          <img src="logo.png" alt="Eagle Eye Tech Logo" className="h-20 mb-6" />
          <p className="text-base leading-relaxed text-gray-300">
            Would you like to discover how technology and innovation can
            transform your business outcomes? You have landed at the right
            place.
          </p>
          <div className="flex space-x-4 mt-6">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full"
              style={{ backgroundColor: "#FD4A18" }}
            >
              <FaLinkedin className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full"
              style={{ backgroundColor: "#FD4A18" }}
            >
              <FaFacebookF className="w-6 h-6 text-white" />
            </a>
          </div>
        </div>

        {/* Column 2: Our Services */}
        <div>
          <h3 className="text-xl md:text-2xl font-bold mb-5" style={{ color: "#FD4A18" }}>
            Our Services
          </h3>
          <ul className="pl-1 space-y-4 text-base text-gray-300">
            <li className="flex items-center">
              <span className="w-3 h-3 bg-[#FD4A18] rounded-full mr-3"></span>
              Software Development
            </li>
            <li className="flex items-center">
              <span className="w-3 h-3 bg-[#FD4A18] rounded-full mr-3"></span>
              Mobile Development
            </li>
            <li className="flex items-center">
              <span className="w-3 h-3 bg-[#FD4A18] rounded-full mr-3"></span>
              UI/UX
            </li>
            <li className="flex items-center">
              <span className="w-3 h-3 bg-[#FD4A18] rounded-full mr-3"></span>
              Software Testing
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Us */}
        <div className="text-right md:text-right">
          <h3 className="text-xl md:text-2xl font-bold mb-5" style={{ color: "#FD4A18" }}>
            Contact Us
          </h3>
          <ul className="space-y-2 text-base text-gray-400">
            <li>
              <span style={{ color: "#FD4A18" }}>USA</span>
            </li>
            <li>1000 Bearcat Way Suite 105 Unit 5</li>
            <li>Morrisville NC 27560</li>
            <li>
              <span style={{ color: "#FD4A18" }}>India</span>
            </li>
            <li>Workafella Cyber Crown HiTech City</li>
            <li>7th Floor HUDA Techno Enclave Madhapur</li>
            <li>Hyderabad Telangana 500081 India</li>
            <li>
              <span style={{ color: "#FD4A18" }}>Phone</span>: (+91) 439-6578
            </li>
            <li>
              <span className="text-gray-400">Email</span>:{" "}
              <a
                href="mailto:hr@eagleitetech.com"
                style={{ color: "#FD4A18" }}
                className="hover:underline"
              >
                hr@eagleitetech.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-base">
          <p className="text-gray-400 text-center md:text-left">
            Copyright © 2025 Eagle Eye Technologies — All Rights Reserved.
          </p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a
              href="#career"
              style={{ color: "#FD4A18" }}
              className="hover:underline"
            >
              Career
            </a>
            <a
              href="#terms"
              style={{ color: "#FD4A18" }}
              className="hover:underline"
            >
              Terms of Use
            </a>
            <a
              href="#privacy"
              style={{ color: "#FD4A18" }}
              className="hover:underline"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
