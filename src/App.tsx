import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import ContentPage from "./pages/ContentPage";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Legal from "./pages/Legal";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/ar" element={<Home />} />
        <Route path="/services" element={<Listing kind="service" />} />
        <Route path="/ar/services" element={<Listing kind="service" />} />
        <Route path="/guides" element={<Listing kind="guide" />} />
        <Route path="/ar/guides" element={<Listing kind="guide" />} />
        <Route path="/locations" element={<Listing kind="location" />} />
        <Route path="/ar/locations" element={<Listing kind="location" />} />
        <Route path="/resources" element={<Listing kind="resource" />} />
        <Route path="/ar/resources" element={<Listing kind="resource" />} />
        <Route path="/about" element={<About />} />
        <Route path="/ar/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/ar/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<Legal page="privacy" />} />
        <Route path="/ar/privacy-policy" element={<Legal page="privacy" />} />
        <Route path="/terms" element={<Legal page="terms" />} />
        <Route path="/ar/terms" element={<Legal page="terms" />} />
        <Route path="/ar/:slug" element={<ContentPage />} />
        <Route path="/:slug" element={<ContentPage />} />
      </Route>
    </Routes>
  );
}
