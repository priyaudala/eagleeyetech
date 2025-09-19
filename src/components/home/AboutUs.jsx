import React from "react";

// About Us / Key Points Data
const keyPoints = [
  {
    title: "Scalability But Also Flexibility",
    desc: "We deploy qualified teams with far more aggregate experience than our competitors.",
    img: "scability.webp",
  },
  {
    title: "Depth Of Expertise",
    desc: "Many of our professionals come from various platforms; we have great expertise and subject knowledge required to offer the best solutions.",
    img: "depth.avif",
  },
  {
    title: "Consultation & Services",
    desc: "Identifying the root cause, we prefer to dig more by doing recommended pre-research to address challenges & tailor services.",
    img: "consulting_HD.jpg",
  },
  {
    title: "We Succeed Because You Succeed",
    desc: "We go to any extent to ensure our client’s success. We are always optimistic about connecting with you.",
    img: "OIP.webp",
  },
];

const AboutUs = () => {
  return (
    <section className="py-16 bg-gray-50">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">Why Partner With Us?</h2>
        <p className="text-gray-700 max-w-3xl mx-auto">
          Our approach ensures that every client benefits from scalable, flexible, and expert solutions.
        </p>
      </div>

      {/* Key Points Grid */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        {keyPoints.map((point, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center text-center bg-white rounded-lg p-6 shadow-lg transform transition-all duration-700 hover:scale-105 opacity-0 animate-fadeIn"
            style={{ animationDelay: `${idx * 200}ms` }}
          >
            <img
              src={point.img}
              alt={point.title}
              className="w-20 h-20 mb-4 rounded-full object-cover"
            />
            <h3 className="font-bold text-lg mb-2">{point.title}</h3>
            <p className="text-gray-600">{point.desc}</p>
          </div>
        ))}
      </div>

      {/* Tailwind custom animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s forwards;
        }
      `}</style>
    </section>
  );
};

export default AboutUs;
