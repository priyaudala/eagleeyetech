import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import Navbar from "../components/home/Navbar";
import Footer from "../components/home/Footer";

function Blogs() {
  const blogPosts = [
    {
      title: "Ways to Make Money Online Using AI in 2025",
      author: "Suneel Mekala",
      category: "Artificial Intelligence",
      date: "20 Aug",
      image: "blog1.jpg",
      content:
        "Artificial Intelligence (AI) has evolved from being a futuristic concept into a daily necessity...",
    },
    {
      title: "AI Technologies Every Developer Should Know in 2025",
      author: "Suneel Mekala",
      category: "Artificial Intelligence",
      date: "10 Aug",
      image: "/blog2.webp",
      content:
        "Artificial Intelligence (AI) is no longer a futuristic concept—it’s here, shaping industries...",
    },
    {
      title: "The Rise of Tesla – From Startup to EV Giant",
      author: "Thirupathi M",
      category: "Machine Learning",
      date: "20 Jul",
      image: "blog3.jpg",
      content:
        "When you think of electric vehicles today, the first name that comes to mind is Tesla...",
    },
    {
      title: "Top 10 Gadgets That Changed the World",
      author: "Vishnu Inugala",
      category: "Applications-Integration",
      date: "10 Jul",
      image: "blog4.jpg",
      content:
        "Technology has always been at the heart of human progress...",
    },
    {
      title: "ASP.NET Core – Interview Questions and Answers",
      author: "Suneel Mekala",
      category: "On Demand IT",
      date: "20 Jun",
      image: "blog5.png",
      content:
        "ASP.NET Core is one of the most popular frameworks for building modern apps...",
    },
    {
      title: "Kadak Facts, Cutting Chai: How India’s Tea Industry Is Steaming Ahead",
      author: "Suneel Mekala",
      category: "Uncategorized",
      date: "16 Jun",
      image: "blog6.jpg",
      content:
        "In every steaming cup of kadak cutting chai, India’s vibrant tea story takes form...",
    },
    {
      title: "Blue Tech in India: The Next Big Wave You Didn’t See Coming",
      author: "Suneel Mekala",
      category: "Artificial Intelligence",
      date: "30 May",
      image: "blog7.png",
      content:
        "Let’s face it — when we think of tech startups, we think SaaS, FinTech, AgriTech...",
    },
    {
      title: "Why Tech Layoffs Happen – And How to Avoid or Survive Them",
      author: "Vishnu Inugala",
      category: "On Demand IT",
      date: "02 May",
      image: "blog8.webp",
      content:
        "The tech industry, once seen as a bastion of job security and rapid growth, has been hit...",
    },
    {
      title: "Amazon’s Business Strategy: From Books to AI Dominance",
      author: "Suneel Mekala",
      category: "Mobile Apps",
      date: "25 Apr",
      image: "blog9.webp",
      content:
        "Amazon started as an online bookstore in 1994, but today, it’s a global tech giant...",
    },
    {
      title: "The Advantages and Disadvantages of Artificial Intelligence (AI)",
      author: "Vishnu Inugala",
      category: "Artificial Intelligence",
      date: "23 Apr",
      image: "blog10.jpg",
      content:
        "Artificial Intelligence (AI) is transforming industries, businesses, and daily life...",
    },
  ];

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 3;
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  const startIdx = (currentPage - 1) * postsPerPage;
  const paginatedPosts = blogPosts.slice(startIdx, startIdx + postsPerPage);

  // Refs for animation
  const cardRefs = useRef([]);

  useEffect(() => {
    gsap.killTweensOf(cardRefs.current);

    cardRefs.current.forEach((card, i) => {
      if (!card) return;

      let fromProps = { opacity: 0 };
      if (i === 0) fromProps = { x: -150, opacity: 0 }; // Left card
      if (i === 1) fromProps = { opacity: 0, scale: 0.9 }; // Center card
      if (i === 2) fromProps = { x: 150, opacity: 0 }; // Right card

      gsap.fromTo(
        card,
        fromProps,
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          delay: i * 0.2,
        }
      );
    });
  }, [currentPage]);

  return (
    <div className="bg-white text-black font-sans">
      <Navbar />
      <div className="pt-24"></div> {/* Offset for fixed Navbar */}

      {/* Banner Section */}
      <div className="bg-black bg-[url('/circuit-bg.png')] bg-cover bg-center py-20 relative">
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FD4A18]">
            Blogs
          </h1>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm md:text-base text-gray-300">
            <Home className="w-4 h-4 text-[#FD4A18]" />
            <Link
              to="/"
              className="hover:text-[#FD4A18] transition underline underline-offset-2"
            >
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#FD4A18]">Blogs</span>
          </p>
        </div>
      </div>

      {/* Blog List */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {paginatedPosts.map((post, idx) => (
          <div
            key={idx}
            ref={(el) => (cardRefs.current[idx] = el)}
            className="bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <span className="inline-block bg-[#FD4A18] text-white text-xs font-semibold px-3 py-1 rounded mb-2">
                {post.date}
              </span>
              <h3 className="text-xl font-bold text-black mb-2 line-clamp-2">
                {post.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                By <span className="text-[#FD4A18]">{post.author}</span> •{" "}
                {post.category}
              </p>
              <p className="text-sm text-gray-700 mb-4 line-clamp-3">
                {post.content}
              </p>
              <Link
                to="/blogs/details"
                className="inline-block text-[#FD4A18] font-medium hover:underline"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-3 pb-16">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 rounded transition ${
              currentPage === i + 1
                ? "bg-[#FD4A18] text-white font-bold shadow-md"
                : "bg-gray-800 text-gray-300 hover:bg-[#FD4A18] hover:text-white"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default Blogs;