import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clients = ["2.png","3.png","4.png","5.png","6.png","7.png"];

const Clients = () => {
  const logosRef = useRef([]);

  useEffect(() => {
    logosRef.current.forEach((logo, index) => {
      // Scroll-trigger animation
      gsap.fromTo(
        logo,
        { y: 50, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "back.out(1.7)",
          duration: 1,
          scrollTrigger: {
            trigger: logo,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          delay: index * 0.1,
        }
      );

      // Slower hover animation
      logo.addEventListener("mouseenter", () => {
        gsap.to(logo, {
          y: -20, // move up 20px
          scale: 1.08,
          duration: 0.8, // slower
          ease: "power2.out",
        });
      });

      logo.addEventListener("mouseleave", () => {
        gsap.to(logo, {
          y: 0,
          scale: 1,
          duration: 1, // slower return
          ease: "power2.out",
        });
      });
    });
  }, []);

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <h2 className="text-3xl font-bold mb-2" style={{ color: "#FD4A18" }}>Our Clients</h2>
        <p className="text-gray-700">
          We take pride in collaborating with these amazing companies.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
        {clients.map((client, idx) => (
          <div
            key={idx}
            ref={(el) => (logosRef.current[idx] = el)}
            className="flex justify-center items-center p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
          >
            <img
              src={client}
              alt={`Client ${idx + 1}`}
              className="max-h-20 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
