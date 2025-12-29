import React, { useState } from "react";
import Courses from "../components/Courses";
import GrowSection from "../components/GrowSection";
import GrowDashSection from "../components/GrowDashSection";
import { Search } from "lucide-react"; // icon for search

const suggestedTopics = [
  "AI",
  "Data Analysis",
  "Strategy",
  "Finance",
  "People",
];

const Dashboard: React.FC = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="px-6 py-10">
      {/* 🌟 Explore Section */}
      <section className="flex flex-col items-center mb-12">
        <h2 className="text-xl font-bold mb-6">Explore</h2>

        {/* 🔍 Search Bar */}
        <div className="flex items-center w-full max-w-xl rounded-full border border-gray-300 bg-white overflow-hidden shadow-sm">
          <input
            type="text"
            placeholder="What do you want to learn?"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-3 text-gray-700 focus:outline-none"
          />
          <button className="bg-turquoise p-3 flex items-center justify-center hover:opacity-90 transition">
            <Search className="text-white w-5 h-5" />
          </button>
        </div>

        {/* 🎯 Suggested Topics */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {suggestedTopics.map((topic, index) => (
            <button
              key={index}
              className="px-6 py-2 bg-turquoise text-white font-semibold rounded-xl shadow hover:opacity-90 transition"
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

      {/* 📚 Explore Courses Section */}
      <Courses />

      {/* 📖 My Learnings Section */}
      <section className="mt-12">
        <h2 className="text-xl font-bold mb-4">My Learnings</h2>

        <div className="space-y-6">
          {[
            { title: "AI", progress: 60 },
            { title: "PMO", progress: 90 },
          ].map((course, index) => (
            <div
              key={index}
              className="flex items-center shadow-md rounded-lg overflow-hidden"
            >
              <div className="bg-gray-100 w-24 h-24 flex items-center justify-center">
                <span className="text-sm font-medium">Pic</span>
              </div>
              <div className="flex-1 px-4 py-4">
                <div className="flex justify-between mb-2">
                  <span className="font-bold">{course.title}</span>
                  <span className="text-sm font-semibold">Progress</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-turquoise rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🌱 Grow Section */}
      <GrowDashSection />
    </div>
  );
};

export default Dashboard;
