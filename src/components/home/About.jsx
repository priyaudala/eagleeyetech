import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const textRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    // Animate text
    gsap.fromTo(
      textRef.current,
      { x: 150, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 90%",
          end: "top 60%",
          toggleActions: "play none none none",
        },
      }
    );

    // Animate image with slight scale for bigger appearance
    gsap.fromTo(
      imgRef.current,
      { x: 150, opacity: 0, scale: 0.95 },
      {
        x: 0,
        opacity: 1,
        scale: 1, // scale up for bigger look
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
    <section className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center py-20 px-6 md:px-12 gap-12">
      
      {/* Text Content */}
      <div
        className="md:w-1/2 text-center md:text-left opacity-0"
        ref={textRef}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
          We are Dreamers & Innovators with a Creative Bent
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          Eagle Eye Tech objective is to serve clients with fast, best, unique, and high-quality services. 
          Our innovators boost client’s brands and help them become instantly recognizable by implementing invariable technology solutions across industries.
        </p>
        <button
          className="text-white px-6 py-3 rounded-md hover:opacity-90 transition"
          style={{ backgroundColor: "#FD4A18" }}
        >
          Read More
        </button>
      </div>

      {/* Image */}
      <div
        className="md:w-1/2 flex justify-center md:justify-end opacity-0"
        ref={imgRef}
      >
        <img 
          src="home2.png" 
          alt="About Section" 
          className="rounded-lg shadow-lg max-w-[600px] w-full h-auto" // bigger size
        />
      </div>
    </section>
  );
};

export default About;
