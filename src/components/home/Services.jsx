import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Digital Marketing",
    img: "dm.webp",
    desc: "Going beyond boundaries, our marketing strategies reach the right audience, leveraging the ROI of a business.",
  },
  {
    title: "UI/UX",
    img: "ui.jpeg",
    desc: "We always believe in building great visually appealing & easily interacting web & mobile applications.",
  },
  {
    title: "Application Support",
    img: "application-support-models.webp",
    desc: "Eagle Eye Tech offers reliable & detailed application support to both new & existing projects.",
  },
  {
    title: "Data Science",
    img: "data science.webp",
    desc: "Our Data science services enable businesses to yield precise & useful informative data for business growth.",
  },
  {
    title: "Staffing",
    img: "staffing.jpg",
    desc: "Eagle Eye Tech has been connecting fresh talent with companies from around the world.",
  },
  {
    title: "Development Services",
    img: "ds.webp",
    desc: "Eagle Eye Tech has been providing unique technical solutions for over a decade.",
  },
];

const Services = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    // Animate all cards with stagger
    gsap.fromTo(
      cardsRef.current,
      { y: -150, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        ease: "bounce.out",
        duration: 1.5,
        stagger: 0.2, // Animate cards one by one
        scrollTrigger: {
          trigger: cardsRef.current[0], // Start when first card enters viewport
          start: "top 85%",
          end: "bottom 50%",
          toggleActions: "play none none reset",
        },
      }
    );
  }, []);

  return (
    <section className="bg-gray-50 py-16 overflow-x-hidden">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 text-center text-[#FD4A18] mb-12">
        <h2 className="text-3xl font-bold mb-2">#Our Services</h2>
        <p className="text-gray-700">
          We Are Just Getting Started <br />
          Explore our services, which we will aid along with our qualified professionals.
        </p>
      </div>

      {/* Services Cards */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 min-h-screen">
        {services.map((service, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-lg transition-transform duration-300 hover:scale-105"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-48 object-cover rounded-md mb-6"
            />
            <h3 className="text-lg font-bold mb-3">{service.title}</h3>
            <p className="text-gray-600 mb-4">{service.desc}</p>
            <button className="text-[#FD4A18] font-medium hover:underline">
              Read More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
