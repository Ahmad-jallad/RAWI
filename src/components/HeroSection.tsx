import React from "react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  onClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  buttonText,
  onClick,
}) => {
  return (
    <section className="bg-turquoiseLight py-20 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        <p className="text-lg md:text-xl mb-8 whitespace-normal lg:whitespace-nowrap">{subtitle}</p>
        <button
          className="bg-black text-white font-semibold px-6 py-3 rounded-xl shadow hover:bg-gray-800 transition transform transition-transform duration-300 hover:scale-105"
          onClick={onClick}
        >
          {buttonText}
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
