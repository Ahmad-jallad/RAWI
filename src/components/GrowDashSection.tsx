import React from 'react';

const GrowDashSection: React.FC = () => {
  return (
    <section className="py-16 px-16 bg-white w-full mt-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        <span className="text-turquoise">Grow</span> faster.{' '}
        <span className="text-turquoise">Reach</span> further.
      </h2>
      <p className="text-lg text-gray-700 max-w-2xl mb-8 whitespace-nowrap">
        Our plans help you move faster and smarter. Try one free or talk to our advisors to find your perfect path.
      </p>
    </section>
  );
};

export default GrowDashSection;