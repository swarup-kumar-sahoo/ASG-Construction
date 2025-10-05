import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import FAQs from "@/components/FAQs";

export const metadata = {
  title: "Home",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div id="home">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="faqs">
        <FAQs />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}
