import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { title: "Shape Your Solution", desc: "With the trending & evolving demands of the clients - we tailor the solutions that meet their needs.", icon: "💡" },
  { title: "Create Your Vision", desc: "We are committed to providing a complete real experience because we understand it is the key to determining success.", icon: "👁️" },
  { title: "Enhance Your Company's Growth", desc: "With our professional team, we ensure digital transformation momentum and client satisfaction.", icon: "📈" },
  { title: "Focus On Providing Services & Solutions", desc: "We provide customer-centric, results-oriented, cost-effective, and innovative IT solutions globally.", icon: "🌍" },
];

const Process = () => {
  const stepsRef = useRef([]);
  const imgRef = useRef(null);

  useEffect(() => {
    // Animate steps from left
    gsap.fromTo(
      stepsRef.current,
      { x: -150, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: stepsRef.current[0],
          start: "top 90%",
          end: "top 60%",
          toggleActions: "play none none none",
        },
      }
    );

    // Animate image from right
    gsap.fromTo(
      imgRef.current,
      { x: 150, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top 90%",
          end: "top 60%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 flex flex-col md:flex-row items-center gap-12">
      
      {/* Steps */}
      <div className="flex-1 space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
          Design, Develop & Deliver
        </h2>
        {steps.map((s, i) => (
          <div
            key={i}
            className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition opacity-0"
            ref={(el) => (stepsRef.current[i] = el)}
          >
            <h3
              className="font-bold flex items-center gap-3 text-lg md:text-xl"
              style={{ color: "#FD4A18" }}
            >
              <span className="text-2xl">{s.icon}</span> {s.title}
            </h3>
            <p className="text-gray-600 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Image */}
      <div className="md:w-1/2 flex justify-center md:justify-end opacity-0" ref={imgRef}>
        <img 
          src="home1.png" 
          alt="Process Illustration" 
          className="rounded-lg shadow-lg max-w-full h-auto"
        />
      </div>
    </section>
  );
};

export default Process;
