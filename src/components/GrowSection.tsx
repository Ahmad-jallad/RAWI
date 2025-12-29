import React from 'react';

const GrowSection: React.FC = () => {
  return (
    <section className="py-16 px-16 bg-white w-full">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        <span className="text-turquoise">Grow</span> faster.{' '}
        <span className="text-turquoise">Reach</span> further.
      </h2>
      <p className="text-lg text-gray-700 max-w-2xl mb-32 whitespace-nowrap">
        Our plans help you move faster and smarter. Try one free or talk to our advisors to find your perfect path.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-4">
        <button className="bg-turquoise text-white font-bold px-16 py-4 rounded-xl hover:bg-[#089e9c] transition duration-300">
          Join For Free
        </button>
        <button className="border border-turquoise text-gray-700 font-bold px-16 py-4 rounded-xl hover:bg-gray-50 transition duration-300">
          Contact Us For Promotion Code
        </button>
      </div>
    </section>
  );
};

export default GrowSection;
