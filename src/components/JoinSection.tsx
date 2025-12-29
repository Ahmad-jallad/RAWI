import React from "react";

interface JoinSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonColor?: string;
  onClick?: () => void;
}

const JoinSection: React.FC<JoinSectionProps> = ({
  title,
  subtitle,
  buttonText,
  buttonColor = "bg-turquoise",
  onClick,
}) => {
  return (
    <section className="text-center py-16 px-4 sm:px-6 lg:px-8 bg-turquoiseLight">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-900">
        {title}
      </h2>
      <p className="text-lg text-gray-500 mb-8">{subtitle}</p>
      <button
        onClick={onClick}
        className={`${buttonColor} text-white font-bold px-8 py-4 rounded-lg shadow-md hover:opacity-90 transition duration-300`}
      >
        {buttonText}
      </button>
    </section>
  );
};

export default JoinSection;
