import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const features = [
  {
    title: "Data Security",
    desc: "Data security, privacy, encryption, cyber threats, sensitive information, protection measures.",
    icon: "📊",
    id: "green",
  },
  {
    title: "Business Security",
    desc: "A critical aspect that every organization must prioritize in today’s digital landscape.",
    icon: "💻",
    id: "blue",
  },
  {
    title: "Managed IT Services",
    desc: "IT infrastructure, Support, Technology solutions, management, efficiency, cost-effectiveness.",
    icon: "📱",
    id: "orange",
  },
];

const Features = () => {
  const featureRefs = useRef([]);

  useEffect(() => {
    // GSAP timeline for sequential animation
    let tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    featureRefs.current.forEach((el) => {
      tl.fromTo(
        el,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 }
      );
    });
  }, []);

  return (
    <section className="relative -mt-32 px-12 py-16 z-10">
      {/* Transparent background to blend with Hero */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/50 -z-10"></div>

      <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {features.map((f, i) => (
          <div
            key={f.id}
            ref={(el) => (featureRefs.current[i] = el)}
            id={f.id}
            className="p-6 rounded-lg shadow-lg hover:shadow-xl transition bg-white/80 backdrop-blur-md"
          >
            <div className="text-4xl mb-4 text-primary">{f.icon}</div>
            <h3 className="text-lg font-bold">{f.title}</h3>
            <p className="text-gray-700 mt-2">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
