import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
  const slides = [
    {
      title: "Explore Our Technology Service.",
      subtitle: "We help companies thrive with technology and extend their business.",
      images: ["1-1-1.jpg", "1-2-1.jpg"],
    },
    {
      title: "We Employ Valuable Talent For Any Position",
      subtitle: "We are global staffing providers with a vision to ensure a hiccup-free process.",
      images: ["2-1-1.jpg", "2-2-1.jpg"],
    },
    {
      title: "Innovate With Our Solutions",
      subtitle: "Transform your business with cutting-edge technology and expert support.",
      images: ["2-3.jpg", "1-3.jpg"],
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const leftImageRef = useRef(null);
  const rightImageRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { duration: 1, ease: "power3.out" } });

    tl.fromTo(
      titleRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1 }
    )
      .fromTo(
        subtitleRef.current,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1 },
        "-=0.5"
      )
      .fromTo(
        leftImageRef.current,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1 },
        "-=0.7"
      )
      .fromTo(
        rightImageRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1 },
        "-=0.7"
      );
  }, [currentSlide]);

  return (
    <section className="flex flex-col md:flex-row justify-between items-center bg-black px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-24 mt-16 relative">
      {/* Text Content */}
      <div className="max-w-lg z-10 text-center md:text-left">
        <p
          className="text-base sm:text-lg font-semibold"
          style={{ color: "#FD4A18" }}
          ref={subtitleRef}
        >
          WELCOME TO EAGLE EYE TECH
        </p>
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug mt-2 text-white"
          ref={titleRef}
        >
          {slides[currentSlide].title}
        </h1>
        <p className="mt-4 text-sm sm:text-base" style={{ color: "#FD4A18" }}>
          {slides[currentSlide].subtitle}
        </p>
        <button
          className="mt-4 sm:mt-6 text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-opacity-90 transition"
          style={{ backgroundColor: "#FD4A18", color: "white" }}
        >
          Read More
        </button>
      </div>

      {/* Images */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 sm:mt-0 w-full md:w-auto">
        <img
          ref={leftImageRef}
          src={slides[currentSlide].images[0]}
          alt="slide-left"
          className="rounded-lg shadow-md w-full sm:w-48 md:w-64 object-cover"
        />
        <img
          ref={rightImageRef}
          src={slides[currentSlide].images[1]}
          alt="slide-right"
          className="rounded-lg shadow-md w-full sm:w-48 md:w-64 object-cover"
        />
      </div>
    </section>
  );
};

export default Hero;