import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX, HiChevronDown, HiChevronRight, HiArrowUp } from "react-icons/hi";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [showTopButton, setShowTopButton] = useState(false);

  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Navbar */}
      <nav className="w-full bg-white text-black shadow-sm fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Company Logo" className="w-40 md:w-48" />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-lg font-semibold items-center">
            <li>
              <Link to="/" className="hover:text-[#FD4A18] transition">Home</Link>
            </li>

            {/* About Us */}
            <li className="relative group">
              <span className="hover:text-[#FD4A18] cursor-pointer flex items-center gap-1 transition">
                About Us <HiChevronDown className="inline" />
              </span>
              <ul className="absolute left-0 mt-2 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition w-44 text-sm font-normal">
                <li className="px-3 py-2 hover:bg-gray-100 transition">
                  <Link to="/company" className="hover:text-[#FD4A18]">Company</Link>
                </li>
                <li className="px-3 py-2 hover:bg-gray-100 transition">
                  <Link to="/csr" className="hover:text-[#FD4A18]">CSR</Link>
                </li>
              </ul>
            </li>

            {/* Our Services */}
            <li className="relative group">
              <span className="hover:text-[#FD4A18] cursor-pointer flex items-center gap-1 transition">
                Our Services <HiChevronDown className="inline" />
              </span>
              <div className="absolute left-0 mt-2 bg-white shadow-lg rounded flex opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <ul className="min-w-[220px] border-r text-sm font-normal">
                  {[{
                      title: "Development Services",
                      links: [
                        { name: "Application Integration", to: "/app-integration" },
                        { name: "Application Development", to: "/app-development" },
                        { name: "Data Migration", to: "/data-migration" },
                        { name: "DevOps & Cloud", to: "/devops-cloud" },
                        { name: "Snowflake", to: "/snowflake" },
                      ],
                    },
                    {
                      title: "Application Support",
                      links: [
                        { name: "Implementation Services", to: "/implementation-services" },
                        { name: "Post Implementation Support", to: "/post-implementation-support" },
                        { name: "Troubleshooting Support", to: "/troubleshooting-support" },
                        { name: "Technical Support", to: "/technical-support" },
                      ],
                    },
                    {
                      title: "UI/UX",
                      links: [
                        { name: "Dynamic Website", to: "/dynamic-website" },
                        { name: "Mobile Optimized Website", to: "/mobile-optimized-website" },
                        { name: "Responsive Web Design", to: "/responsive-web-design" },
                        { name: "Mobile Web Applications", to: "/mobile-web-applications" },
                        { name: "Web Design", to: "/web-design" },
                        { name: "Website Development & Hosting", to: "/website-development-hosting" },
                        { name: "E-Commerce Website Design & Development", to: "/ecommerce-web-design" },
                      ],
                    },
                    {
                      title: "Digital Marketing",
                      links: [
                        { name: "SEO", to: "/seo" },
                        { name: "Social Media Marketing", to: "/smm" },
                        { name: "Search Engine Marketing", to: "/sem" },
                        { name: "Online Reputation Management", to: "/orm" },
                        { name: "Strategy", to: "/strategy" },
                        { name: "Analytics", to: "/analytics" },
                      ],
                    },
                    {
                      title: "Software Testing",
                      links: [
                        { name: "Mobile App Testing", to: "/mobileapp-testing" },
                        { name: "Manual", to: "/manual-testing" },
                        { name: "Automation", to: "/automation-testing" },
                      ],
                    },
                  ].map((category, idx) => (
                    <li key={idx} className="relative group/item">
                      <div className="px-3 py-2 flex justify-between items-center hover:bg-gray-100 cursor-pointer transition">
                        <span className="font-medium hover:text-[#FD4A18]">{category.title}</span>
                        <HiChevronRight />
                      </div>
                      <ul className="absolute top-0 left-full bg-white shadow-lg rounded min-w-[220px] opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition">
                        {category.links.map((link, i) => (
                          <li key={i} className="px-3 py-2 hover:bg-gray-100 transition">
                            <Link to={link.to} className="hover:text-[#FD4A18]">{link.name}</Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}

                  {/* Data Science */}
                  <li className="relative group/item">
                    <div className="px-3 py-2 flex justify-between items-center hover:bg-gray-100 cursor-pointer transition">
                      <span className="font-medium hover:text-[#FD4A18]">Data Science</span>
                      <HiChevronRight />
                    </div>
                    <ul className="absolute top-0 left-full bg-white shadow-lg rounded min-w-[220px] opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition">
                      {["Deep Learning", "Artificial Intelligence", "Machine Learning", "AI Chatbots", "Technologies", "Competencies"].map((item, i) => (
                        <li key={i} className="px-3 py-2 hover:bg-gray-100 transition">
                          <Link to={`/data-science/${item.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-[#FD4A18]">{item}</Link>
                        </li>
                      ))}
                    </ul>
                  </li>

                  {/* Staffing */}
                  <li className="relative group/item">
                    <div className="px-3 py-2 flex justify-between items-center hover:bg-gray-100 cursor-pointer transition">
                      <span className="font-medium hover:text-[#FD4A18]">Staffing</span>
                      <HiChevronRight />
                    </div>
                    <ul className="absolute top-0 left-full bg-white shadow-lg rounded min-w-[220px] opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition">
                      {["Staff Augmentation", "Permanent Staffing Services", "Contract Staffing Services", "Contract To Hire"].map((item, i) => (
                        <li key={i} className="px-3 py-2 hover:bg-gray-100 transition">
                          <Link to={`/staffing/${item.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-[#FD4A18]">{item}</Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </div>
            </li>

            {/* Products */}
            <li className="relative group">
              <span className="hover:text-[#FD4A18] cursor-pointer flex items-center gap-1 transition">
                Products <HiChevronDown className="inline" />
              </span>
              <ul className="absolute left-0 mt-2 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition w-52 text-sm font-normal">
                <li className="px-3 py-2 hover:bg-gray-100 transition">
                  <Link to="/mid2ai" className="hover:text-[#FD4A18]">Mide2AI</Link>
                </li>
                <li className="px-3 py-2 hover:bg-gray-100 transition">
                  <Link to="/tea-time-telugu" className="hover:text-[#FD4A18]">Tea Time Telugu</Link>
                </li>
                <li className="px-3 py-2 hover:bg-gray-100 transition">
                  <Link to="/cloud-nest-pms" className="hover:text-[#FD4A18]">Cloud Nest PMS</Link>
                </li>
              </ul>
            </li>

            <li><Link to="/blogs" className="hover:text-[#FD4A18] transition">Blogs</Link></li>
            <li><Link to="/careers" className="hover:text-[#FD4A18] transition">Careers</Link></li>
            <li><Link to="/contact-us" className="hover:text-[#FD4A18] transition">Contact Us</Link></li>

            <li>
              <Link
                to="/contact-us"
                className="bg-[#FD4A18] text-white px-5 py-2 rounded-lg hover:opacity-90 transition text-base font-semibold"
              >
                Free Quote
              </Link>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-3xl text-black"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white text-black px-6 py-4 space-y-2 text-base font-medium">
            {[
              {
                title: "About Us",
                key: "about",
                links: [
                  { name: "Company", to: "/company" },
                  { name: "CSR", to: "/csr" },
                ],
              },
              {
                title: "Our Services",
                key: "services",
                links: [
                  { name: "Application Integration", to: "/app-integration" },
                  { name: "Application Development", to: "/app-development" },
                  { name: "Data Migration", to: "/data-migration" },
                  { name: "DevOps & Cloud", to: "/devops-cloud" },
                  { name: "Snowflake", to: "/snowflake" },
                  { name: "Implementation Services", to: "/implementation-services" },
                  { name: "Post Implementation Support", to: "/post-implementation-support" },
                  { name: "Troubleshooting Support", to: "/troubleshooting-support" },
                  { name: "Technical Support", to: "/technical-support" },
                  { name: "Dynamic Website", to: "/dynamic-website" },
                  { name: "Mobile Optimized Website", to: "/mobile-optimized-website" },
                  { name: "Responsive Web Design", to: "/responsive-web-design" },
                  { name: "Mobile Web Applications", to: "/mobile-web-applications" },
                  { name: "Web Design", to: "/web-design" },
                  { name: "Website Development & Hosting", to: "/website-development-hosting" },
                  { name: "E-Commerce Website Design & Development", to: "/ecommerce-web-design" },
                  { name: "SEO", to: "/seo" },
                  { name: "SMM", to: "/smm" },
                  { name: "SEM", to: "/sem" },
                  { name: "ORM", to: "/orm" },
                  { name: "Strategy", to: "/strategy" },
                  { name: "Analytics", to: "/analytics" },
                  { name: "Mobile App Testing", to: "/mobileapp-testing" },
                  { name: "Manual", to: "/manual-testing" },
                  { name: "Automation", to: "/automation-testing" },
                  { name: "Data Science", to: "/data-science" },
                  { name: "Staffing", to: "/staffing" },
                ],
              },
              {
                title: "Products",
                key: "products",
                links: [
                  { name: "Mid2AI", to: "/mid2ai" },
                  { name: "Tea Time Telugu", to: "/tea-time-telugu" },
                  { name: "Cloud Nest PMS", to: "/cloud-nest-pms" },
                ],
              },
            ].map((section) => (
              <div key={section.key}>
                <button
                  onClick={() => toggleAccordion(section.key)}
                  className="w-full flex justify-between items-center hover:text-[#FD4A18] px-2 py-2 rounded-md transition"
                >
                  {section.title} {activeAccordion === section.key ? <HiChevronDown /> : <HiChevronRight />}
                </button>
                {activeAccordion === section.key && (
                  <div className="pl-4 mt-2 space-y-1">
                    {section.links.map((link, i) => (
                      <Link key={i} to={link.to} className="block hover:text-[#FD4A18] px-2 py-1 transition">
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link to="/blogs" className="block hover:text-[#FD4A18] px-2 py-2 transition">Blogs</Link>
            <Link to="/careers" className="block hover:text-[#FD4A18] px-2 py-2 transition">Careers</Link>
            <Link to="/contact-us" className="block hover:text-[#FD4A18] px-2 py-2 transition">Contact Us</Link>

            <Link
              to="/contact-us"
              className="block bg-[#FD4A18] text-white text-center px-4 py-2 rounded-lg hover:opacity-90 transition"
            >
              Free Quote
            </Link>
          </div>
        )}
      </nav>

      {/* Back to Top Button */}
      {showTopButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-[#FD4A18] text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition z-50"
        >
          <HiArrowUp className="w-6 h-6" />
        </button>
      )}
    </>
  );
};

export default Navbar;
