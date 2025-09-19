import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const processSteps = [
  { title: "Detail", step: "01", desc: "Our motive is to get precise information from clients before moving forward.", img: "Details.png" },
  { title: "Design", step: "02", desc: "Eagle Eye Tech possesses the best experts in designing according to the client’s requirements.", img: "Design.png" },
  { title: "Develop", step: "03", desc: "We at Eagle Eye Tech are ready to grow and be the root cause to elaborate in Digital Advancement.", img: "Develop.png" },
  { title: "Deliver", step: "04", desc: "Our organization strictly runs after time because we value client deadlines.", img: "Deliver.png" },
];

const workServices = [
  { category: "DIGITAL MARKETING", items: ["Search Engine Marketing","Social Media Marketing","Social Engine Marketing","Online Reputation","Strategy"], img: "dm.webp" },
  { category: "DATA SCIENCE", items: ["AI Chatbots","Technologies","Competencies"], img: "data science.webp" },
  { category: "SOFTWARE TESTING", items: ["Mobile App Testing","Manual","Automation"], img: "home3.jpg" },
  { category: "STAFFING", items: ["Staff Augmentation","Staffing Services","Permanent Staffing Services","Contract Staffing Services","Contract To Hire"], img: "staffing.jpg" },
  { category: "UI/UX", items: ["Dynamic Website","Mobile Optimized Website","Responsive Web Design","Mobile Web Applications","Web Design/Development and Hosting"], img: "ui.jpeg" },
  { category: "APPLICATION SUPPORT", items: ["Implementation Services","Post Implementation Services","Trouble Shooting Support","Technical Support"], img: "application-support-models.webp" },
];

const AboutCompany = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCards = 3;
  const processRef = useRef([]);
  const workRef = useRef([]);

  // Animate Process Cards on Mount + Strong Looping Animation
  useEffect(() => {
    const validRefs = processRef.current.filter(Boolean);

    // Initial entrance
    gsap.set(validRefs, { opacity: 0, rotateY: -120, y: 40 });
    gsap.to(validRefs, {
      opacity: 1,
      rotateY: 0,
      y: 0,
      duration: 1,
      stagger: 0.2,
      ease: "back.out(1.7)",
      onComplete: () => {
        // Continuous bigger rotation + floating animation
        validRefs.forEach((el, idx) => {
          gsap.to(el, {
            rotationY: "+=20",   // bigger rotation
            y: "+=15",           // vertical floating
            duration: 1.5 + idx * 0.2, // stagger duration slightly
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
        });
      }
    });
  }, []);

  // Animate Work Cards whenever currentIndex changes
  useEffect(() => {
    const validRefs = workRef.current.filter(Boolean);
    gsap.set(validRefs, { opacity: 0, x: currentIndex % 2 === 0 ? -100 : 100 });
    gsap.to(validRefs, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
    });
  }, [currentIndex]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + visibleCards) % workServices.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - visibleCards + workServices.length) % workServices.length);

  const visibleWork = [
    ...workServices.slice(currentIndex, currentIndex + visibleCards),
    ...(currentIndex + visibleCards > workServices.length
      ? workServices.slice(0, (currentIndex + visibleCards) % workServices.length)
      : []),
  ];

  return (
    <section className="py-16 bg-gray-50">
      {/* Process Steps */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h3 className="text-2xl font-bold text-center mb-10" style={{ color: "#FD4A18" }}>#Our Process</h3>
        <div className="grid md:grid-cols-4 gap-8" style={{ perspective: "1200px" }}>
          {processSteps.map((step, idx) => (
            <div
              key={step.title}
              className="bg-white rounded-lg p-6 shadow hover:shadow-lg transition transform"
              ref={(el) => (processRef.current[idx] = el)}
            >
              <img src={step.img} alt={step.title} className="w-40 h-40 mb-4 object-cover rounded-full" />
              <div className="bg-gray-100 flex items-center justify-center text-xl font-bold w-14 h-14 rounded-full mb-2">{step.step}</div>
              <h4 className="font-bold text-xl mb-2" style={{ color: "#FD4A18" }}>{step.title}</h4>
              <p className="text-gray-700 text-base">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Work Carousel */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h3 className="text-2xl font-bold text-center mb-10" style={{ color: "#FD4A18" }}>#Our Work</h3>
        <p className="text-center text-gray-700 mb-12">
          Eagle Eye Tech is a vibrant digital transformation firm with a strong goal of transforming every business.<br />
          We are led by highly-skilled, experienced, and dynamic result-oriented individuals.
        </p>

        <div className="relative">
          <div className="grid md:grid-cols-3 gap-8">
            {visibleWork.map((service, idx) => (
              <div
                key={service.category}
                className="bg-white rounded-lg p-6 shadow hover:shadow-lg transition transform opacity-0"
                ref={(el) => (workRef.current[idx] = el)}
              >
                <img src={service.img} alt={service.category} className="w-full h-56 object-cover rounded-md mb-4" />
                <h4 className="font-bold text-xl mb-4" style={{ color: "#FD4A18" }}>{service.category}</h4>
                <ul className="text-gray-700 list-disc list-inside">
                  {service.items.map((item, i) => <li key={i} className="mb-1">{item}</li>)}
                </ul>
                <button className="mt-4 text-[#FD4A18] font-medium hover:underline">Read More</button>
              </div>
            ))}
          </div>

          {/* Carousel Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow hover:bg-gray-200 transition text-[#FD4A18] text-2xl font-bold"
          >
            &#8592;
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow hover:bg-gray-200 transition text-[#FD4A18] text-2xl font-bold"
          >
            &#8594;
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;
