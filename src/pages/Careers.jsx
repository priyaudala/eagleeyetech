import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/home/Navbar";
import Footer from "../components/home/Footer";

gsap.registerPlugin(ScrollTrigger);

function Careers() {
  const jobsRef = useRef([]);

  useEffect(() => {
    jobsRef.current.forEach((card) => {
      if (card) {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "top 40%",
            scrub: true,
          },
          x: "100%", // slide in from right
          opacity: 0, // fade in
          duration: 1.5,
          ease: "power3.out",
        });
      }
    });
  }, []);

  const jobs = [
    { title: "DATA ENGINEER (Multiple Openings)", category: "Engineer", location: "USA" },
    { title: "Azure Cloud Engineer", category: "Engineer", location: "USA" },
    { title: "DevOps Engineers (DVOP-3)", category: "Developer", location: "Eagle Eye Tech" },
    { title: "SYSTEMS ENGINEERS (SYSE-23)", category: "Engineer", location: "USA" },
    { title: "SOFTWARE ENGINEER (SE-23)", category: "Software Engineer", location: "USA" },
    { title: "Snowflake", category: "Manager", location: "USA" },
    { title: "Salesforce Developer", category: "Developer", location: "Remote" },
  ];

  return (
    <div className="bg-white text-black font-sans">
      {/* Navbar */}
      <Navbar />
      <div className="pt-24" /> {/* Offset for fixed Navbar */}

      {/* Banner Section */}
      <div className="relative bg-black py-20">
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FD4A18]">
            Careers
          </h1>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm md:text-base text-gray-300">
            <Home className="w-4 h-4 text-[#FD4A18]" />
            <Link
              to="/"
              className="hover:text-[#FD4A18] transition underline underline-offset-2"
            >
              Home
            </Link>
            <span className="text-gray-500">/</span>
            <span className="text-[#FD4A18]">Careers</span>
          </p>
        </div>
      </div>

      {/* Intro Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <section className="mb-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[#FD4A18] uppercase font-semibold tracking-wider mb-2">
              # Careers
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
              Why Choose Eagle Eye Tech:{" "}
              <span className="text-[#FD4A18]">A Career</span> That Defines Tomorrow
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-3xl">
              Embark on a journey with Eagle Eye Tech, where innovative minds thrive
              and careers are developed and transformed.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src="careers.jpg"
              alt="Career illustration"
              className="max-w-sm md:max-w-md rounded-lg shadow-lg"
            />
          </div>
        </section>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-10">
          <select className="border border-gray-300 rounded px-4 py-2 text-sm bg-white text-black focus:ring-2 focus:ring-[#FD4A18]">
            <option>All Job Category</option>
            <option>Developer</option>
            <option>Engineer</option>
            <option>Manager</option>
            <option>Software Engineer</option>
          </select>

          <select className="border border-gray-300 rounded px-4 py-2 text-sm bg-white text-black focus:ring-2 focus:ring-[#FD4A18]">
            <option>All Job Type</option>
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Internship</option>
            <option>Contract</option>
          </select>

          <select className="border border-gray-300 rounded px-4 py-2 text-sm bg-white text-black focus:ring-2 focus:ring-[#FD4A18]">
            <option>All Job Location</option>
            <option>USA</option>
            <option>India</option>
            <option>Remote</option>
          </select>
        </div>

        {/* Job Listings */}
        <section>
          <h3 className="text-2xl font-semibold mb-6 text-[#FD4A18]">Open Positions</h3>
          <div className="space-y-6">
            {jobs.map((job, i) => (
              <div
                key={i}
                ref={(el) => (jobsRef.current[i] = el)}
                className="flex justify-between items-center border border-gray-300 bg-white rounded-lg px-6 py-6 shadow-md hover:shadow-lg transition"
              >
                <div>
                  <h4 className="font-bold text-lg text-black">{job.title}</h4>
                  <p className="text-sm text-gray-600">
                    {job.category} • {job.location}
                  </p>
                </div>
                <Link
                  to="/careers/details"
                  className="text-[#FD4A18] font-medium hover:underline"
                >
                  More Details →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Careers;
