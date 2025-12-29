// src/components/Courses.tsx
import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import coursesData from "../data/courses.json";

interface Course {
  id: number;
  title: string;
  description: string;
  image: string;
  category?: string;
  rating?: number;
  reviews?: number;
}

const Courses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    setCourses(coursesData as Course[]);
  }, []);

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Explore Courses</h2>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>

      <div className="mt-8 text-center">
        <button className="bg-turquoise text-white font-semibold px-6 py-3 rounded-xl shadow hover:bg-gray-800 transition transform duration-300 hover:scale-105">
          View All Courses
        </button>
      </div>
    </section>
  );
};

export default Courses;
