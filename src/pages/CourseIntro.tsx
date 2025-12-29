import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

const CourseIntro: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const courseId = Number(id);
  const course = useMemo(
    () => (coursesData as Course[]).find((c) => c.id === courseId),
    [courseId]
  );

  const related = useMemo(() => {
    if (!course) return [];
    const all = coursesData as Course[];
    // Related by category if available; fallback to other courses
    const sameCategory = all.filter(
      (c) => c.id !== course.id && c.category && c.category === course.category
    );
    return (sameCategory.length ? sameCategory : all.filter((c) => c.id !== course.id)).slice(0, 6);
  }, [course]);

  if (!course) {
    return (
      <div className="px-6 py-10">
        <p className="text-gray-700">Course not found.</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 inline-block bg-black text-white px-4 py-2 rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  const rating = course.rating ?? 4.5;
  const reviews = course.reviews ?? 1000;

  return (
    <div className="px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Hero card */}
        <div className="lg:col-span-8">
          <div className="bg-turquoise rounded-2xl shadow-md p-3">
            <div className="rounded-2xl border-[10px] border-turquoise overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-[360px] md:h-[420px] object-cover"
              />
            </div>

            <div className="p-6">
              <h1 className="text-2xl md:text-3xl font-semibold mb-3">{course.title}</h1>

              <div className="flex items-center gap-2 text-gray-700 mb-4">
                <span className="font-semibold">Rating:</span>
                <span className="text-yellow-500">★ ★ ★ ★ ☆</span>
                <span className="font-semibold">{rating.toFixed(1)}</span>
                <span className="text-sm text-gray-500">({reviews}+)</span>
              </div>

              <p className="text-gray-700 mb-6">
                {course.description}
              </p>

              <div className="text-center">
                <button
                onClick={() => navigate(`/courses/${course.id}/watch`)}
                className="inline-block bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition"
                >
                  Start Watching
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Related Courses */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Related Courses</h2>

            <ul className="space-y-4">
              {related.map((rc) => (
                <li
                  key={rc.id}
                  className="flex items-start gap-3 cursor-pointer group"
                  onClick={() => navigate(`/courses/${rc.id}`)}
                >
                  <img
                    src={rc.image}
                    alt={rc.title}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <p className="font-semibold group-hover:text-turquoise transition">
                      {rc.title}
                    </p>
                    <p className="text-sm text-gray-500 line-clamp-2">{rc.description}</p>
                  </div>
                </li>
              ))}
            </ul>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseIntro;
