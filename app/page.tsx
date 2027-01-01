import { About } from "@/components/landing/About";
import { AppointmentCta } from "@/components/landing/AppointmentCta";
import { Feature } from "@/components/landing/Features";
import { Footer } from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import { PatientStory } from "@/components/landing/PatientStory";
import { Services } from "@/components/landing/Services";

const Home = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <Navbar />
      <Hero />
      <Feature />
      <Services />
      <AppointmentCta />
      <About />
      <PatientStory />
      <Footer />
    </div>
  );
};
export default Home;
