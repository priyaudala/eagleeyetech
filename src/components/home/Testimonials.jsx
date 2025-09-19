import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const testimonials = [
  {
    name: "John Kim",
    role: "CEO, ABC Corp",
    feedback:
      "Eagle Eye Tech transformed our digital processes seamlessly. Their team is professional and extremely knowledgeable.",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
    rating: 5,
  },
  {
    name: "James Brown",
    role: "CTO, XYZ Ltd",
    feedback:
      "The collaboration was smooth and effective. Their solutions are innovative and practical.",
    img: "https://randomuser.me/api/portraits/men/12.jpg",
    rating: 4,
  },
  {
    name: "Lisa Ray",
    role: "Project Manager, TechSolutions",
    feedback:
      "Highly recommend Eagle Eye Tech for any digital transformation projects. Their dedication is unmatched.",
    img: "https://randomuser.me/api/portraits/women/21.jpg",
    rating: 5,
  },
  {
    name: "Michael Scott",
    role: "Director, PaperWorks",
    feedback:
      "The team understood our needs perfectly and delivered results beyond expectations.",
    img: "https://randomuser.me/api/portraits/men/13.jpg",
    rating: 4,
  },
  {
    name: "Emma Watson",
    role: "Designer, Creatives Inc.",
    feedback:
      "Eagle Eye Tech exceeded our expectations. The results were top-notch and timely.",
    img: "https://randomuser.me/api/portraits/women/22.jpg",
    rating: 5,
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonialRef = useRef(null);

  const currentTestimonial = testimonials[activeIndex];

  const renderStars = (count) =>
    Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-xl ${i < count ? "text-yellow-400" : "text-gray-300"}`}
      >
        ★
      </span>
    ));

  // Animate testimonial card
  useEffect(() => {
    if (testimonialRef.current) {
      gsap.fromTo(
        testimonialRef.current,
        { opacity: 0, y: 10, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "power2.out" }
      );
    }
  }, [activeIndex]);

  // Auto-cycle faster but readable: every 1s
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 1000); // 1 second
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white py-20">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#FD4A18" }}>
          What Our Clients Say
        </h2>
        <p className="text-gray-700 max-w-3xl mx-auto">
          Read about user experiences with our services to see how we improve client satisfaction.
        </p>
      </div>

      {/* Testimonial Content */}
      <div
        ref={testimonialRef}
        className="flex flex-col items-center text-center max-w-4xl mx-auto mb-12"
      >
        <div className="w-28 h-28 rounded-full overflow-hidden mb-4 border-4 border-orange-500 shadow-lg">
          <img
            src={currentTestimonial.img}
            alt={currentTestimonial.name}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-xl font-bold mb-1">{currentTestimonial.name}</h3>
        <p className="text-gray-500 mb-2">{currentTestimonial.role}</p>
        <div className="mb-4">{renderStars(currentTestimonial.rating)}</div>
        <p className="text-lg md:text-xl italic text-gray-700 max-w-2xl">
          "{currentTestimonial.feedback}"
        </p>
      </div>

      {/* Small Carousel */}
      <div className="overflow-x-auto px-6">
        <div className="flex gap-6 justify-center">
          {testimonials.map((client, idx) => (
            <div
              key={idx}
              className={`flex-shrink-0 w-20 h-20 rounded-full overflow-hidden border-4 cursor-pointer transition-transform duration-150 ${
                idx === activeIndex
                  ? "border-orange-500 scale-110 shadow-lg"
                  : "border-gray-300 hover:scale-105 hover:shadow-md"
              }`}
              onClick={() => setActiveIndex(idx)}
            >
              <img
                src={client.img}
                alt={client.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
