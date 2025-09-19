import { Routes, Route } from "react-router-dom";
import Navbar from "./components/home/Navbar";

import Company from "./components/about-us/Company";
import CSR from "./components/about-us/CSR";
import Blogs from "./pages/Blogs";
import Careers from "./pages/Careers";
import ContactUs from "./pages/ContactUs";
import Home from "./pages/Home"; // ✅ Use your real Home component, not lucide-react
import Mid2AI from "./components/products/Mid2AI";
import TeaTimeTelugu from "./components/products/TeaTimeTelugu";
import CloudNestPMS from "./components/products/CloudNestPMS";
import Products from "./pages/Products";
import OurServices from "./pages/OurServices";
import ApplicationIntegration from "./components/ourServices/ApplicationIntegration";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<Company />} />
        <Route path="/company" element={<Company />} />
        <Route path="/csr" element={<CSR />} />
        <Route path="/our-services" element={<OurServices />} />
        <Route path="/app-integration" element={<ApplicationIntegration />} />

        {/* Products */}
        <Route path="/products" element={<Products />} />

        {/* Individual product routes */}
        <Route path="/mid2ai" element={<Mid2AI />} />
        <Route path="/tea-time-telugu" element={<TeaTimeTelugu />} />
        <Route path="/cloud-nest-pms" element={<CloudNestPMS />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Routes>
    </>
  );
}

export default App;

