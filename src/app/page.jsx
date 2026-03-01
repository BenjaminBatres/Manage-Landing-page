import Image from "next/image";
import Navbar from "../app/components/Navbar";
import Landing from "../app/components/Landing";
import ProductSection from "../app/components/ProductSection";
import Testimonials from "../app/components/Testimonials";
import SimplifySection from "../app/components/SimplifySection";
import Footer from "../app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Landing />
      <ProductSection />
      <Testimonials />
      <SimplifySection />
      <Footer />
    </>
  );
}
