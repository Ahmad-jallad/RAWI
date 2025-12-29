import Courses from "@/components/Courses";
import HeroSection from "../components/HeroSection";
import PromoCard from "../components/PromoCard";
import JoinSection from "../components/JoinSection";
import GrowSection from "@/components/GrowSection";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const handleClick = () => {
    console.log("Get Started clicked");
  };

   const navigate = useNavigate();
  const handleApplyToTeach = () => navigate("/instructor");

  return (
    <div className="font-sakkal">
      <HeroSection
        title="Rise with knowledge"
        subtitle="Empowering your growth with agile courses and wise insights. Join us to elevate your potential."
        buttonText="Get Started"
        onClick={handleClick}
      />
      <Courses />
      <section className="p-10 grid gap-6 md:grid-cols-2 bg-gray-100">
    <PromoCard
      title="For Cooperates"
      description="Enroll now and enjoy a 50% discount on your first course."
      buttonText="Get Quote"
      backgroundImage="/assets/cooperates.jpeg"
    />
    <PromoCard
      title="For Individuals"
      description="Enroll now and enjoy a 50% discount on your first course."
      buttonText="Begin Now"
      backgroundImage="/assets/individual.jpeg"
    />
  </section>
      <JoinSection
      title="Share Your Expertise"
      subtitle="Join our platform and reach a global audience with your courses"
      buttonText="Apply to Teach"
      onClick={handleApplyToTeach}
    />
        <GrowSection />
    </div>
  );
};

export default Home;
