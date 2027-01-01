import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";

const Home = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <Navbar />
      <Hero />
    </div>
  );
};
export default Home;
