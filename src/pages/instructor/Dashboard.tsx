import { useMemo, useState, useEffect } from "react";
import { Search, Star, StarHalf, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

// ----- mock "benchmarking" data -----
type BenchCourse = {
  id: number;
  title: string;
  hours: number;
  instructor: string;
  enrollments: number;
  level: "All Levels" | "Beginner" | "Intermediate" | "Advanced";
  rating: number; // 0..5
  price: number;  // USD
  image: string;
};

const BENCHMARK: BenchCourse[] = [
  {
    id: 1,
    title: "Change management in public sector",
    hours: 12,
    instructor: "Instructor Name",
    enrollments: 1820,
    level: "All Levels",
    rating: 4.9,
    price: 20,
    image: "/assets/courses/change_mgmt.jpg",
  },
  {
    id: 2,
    title: "Project Change Management",
    hours: 12,
    instructor: "Instructor Name",
    enrollments: 2150,
    level: "All Levels",
    rating: 4.7,
    price: 35,
    image: "/assets/courses/project_change.jpg",
  },
  {
    id: 3,
    title: "IT Change Management",
    hours: 12,
    instructor: "Instructor Name",
    enrollments: 1460,
    level: "All Levels",
    rating: 4.9,
    price: 24,
    image: "/assets/courses/it_change.jpg",
  },
];

// small helper to render rating stars
function Stars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <div className="inline-flex items-center gap-0.5 text-amber-500">
      {Array.from({ length: full }).map((_, i) => (
        <Star key={`f-${i}`} className="w-4 h-4 fill-amber-500" />
      ))}
      {half && <StarHalf className="w-4 h-4 fill-amber-500" />}
      {Array.from({ length: empty }).map((_, i) => (
        <Star
          key={`e-${i}`}
          className="w-4 h-4 text-amber-300"
          strokeWidth={1.5}
        />
      ))}
      <span className="ml-1 text-xs text-gray-600">{value.toFixed(1)}</span>
    </div>
  );
}

type MyCourseCard = {
  id: string;
  title: string;
  image?: string;
  level?: string;
  hours?: number;
  price?: number;
  currency?: string;
  rating: number;
  enrollments: number;
  status: "submitted" | "published";
};

export default function InstructorDashboard() {
    const navigate = useNavigate();

  // survey rating
  const [rating, setRating] = useState<number>(0);

  // insight + summary
  const [summary] = useState<string>("");
  const [insight] = useState<string>("");

  // benchmarking search
  const [q, setQ] = useState("");

  // 👇 load instructor’s submitted/published courses
  const [myCourses, setMyCourses] = useState<MyCourseCard[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("instructor_courses") || "[]");
    } catch {
      return [];
    }
  });

  // keep in sync if another page updates localStorage
  useEffect(() => {
    const reload = () => {
      try {
        setMyCourses(JSON.parse(localStorage.getItem("instructor_courses") || "[]"));
      } catch {
        setMyCourses([]);
      }
    };
    window.addEventListener("storage", reload);
    window.addEventListener("auth", reload);     // if you already dispatch this elsewhere
    window.addEventListener("courses-updated", reload); // optional custom event
    return () => {
      window.removeEventListener("storage", reload);
      window.removeEventListener("auth", reload);
      window.removeEventListener("courses-updated", reload);
    };
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return BENCHMARK;
    return BENCHMARK.filter((c) => c.title.toLowerCase().includes(term));
  }, [q]);

  return (
    <div className="px-12 py-10 space-y-8 bg-gray-100">
      {/* Top bar: Jump Into Course Creation */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-xl">
        <div className="flex items-center justify-between px-5 py-4">
          <p className="font-medium text-gray-800">Jump Into Course Creation</p>
          <button
            onClick={() => navigate("/instructor/course/new")}
            className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-4 py-2 font-semibold text-white shadow-sm hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Create Your Course
          </button>
        </div>
      </div>

      {/* Summary */}
      <section className="rounded-xl border border-gray-200 bg-white shadow-2xl">
        <div className="px-5 py-3 border-b">
          <h2 className="font-semibold text-gray-800">Summary:</h2>
        </div>
        <div className="p-5">
          {summary ? (
            <p className="text-gray-700">{summary}</p>
          ) : (
            <div className="h-36 rounded-lg bg-gray-50 border border-dashed text-gray-400 flex items-center justify-center">
              Nothing yet — once your courses have traffic and sales, we’ll
              summarize performance here.
            </div>
          )}
        </div>
      </section>

      {/* 2-column: Quick Survey + Insight */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Quick Survey */}
        <section className="rounded-xl border border-gray-200 bg-white shadow-xl">
          <div className="px-5 py-3 border-b">
            <h3 className="font-semibold text-gray-800">Quick Survey:</h3>
            <p className="text-sm text-gray-500">Rate our platform:</p>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setRating(n)}
                  className="transition"
                  aria-label={`Rate ${n}`}
                >
                  <Star
                    className={`h-8 w-8 ${
                      rating >= n
                        ? "text-emerald-400 fill-emerald-400"
                        : "text-emerald-200"
                    }`}
                  />
                </button>
              ))}
              {rating > 0 && (
                <span className="text-sm text-gray-600 ml-1">
                  {rating}/5 recorded — thank you!
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Insight */}
        <section className="rounded-xl border border-gray-200 bg-white shadow-xl">
          <div className="px-5 py-3 border-b">
            <h3 className="font-semibold text-gray-800">Insight :</h3>
          </div>
          <div className="p-5">
            {insight ? (
              <p className="text-gray-700">{insight}</p>
            ) : (
              <div className="h-36 rounded-lg bg-gray-50 border border-dashed text-gray-400 flex items-center justify-center">
                Insights will appear as learners engage with your content.
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Benchmarking */}
      <section className="rounded-xl border border-gray-200 bg-white shadow-xl">
        <div className="px-5 py-3 border-b flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Benchmarking:</h3>
          <div className="flex items-center gap-2 w-full max-w-md">
            <div className="flex-1 relative">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search for course"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 pr-10 text-sm focus:outline-none"
              />
              <Search className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Public benchmark list */}
        <ul className="divide-y">
          {filtered.map((c) => (
            <li key={c.id} className="p-4 flex items-start gap-4">
              <img
                src={c.image}
                alt={c.title}
                className="h-14 w-14 rounded-md object-cover ring-1 ring-gray-200"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-gray-800">{c.title}</h4>
                <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-gray-500">
                  <span>{c.hours} hours</span>
                  <span>•</span>
                  <span>Instructor {c.instructor}</span>
                  <span>•</span>
                  <span>Number of enrolment</span>
                  <span className="font-medium">{c.enrollments.toLocaleString()}</span>
                  <span>•</span>
                  <span className="rounded bg-gray-100 px-2 py-0.5">{c.level}</span>
                  <span>•</span>
                  <Stars value={c.rating} />
                </div>
              </div>
              <div className="whitespace-nowrap pl-3 text-sm font-semibold text-gray-700">
                ${c.price}
              </div>
            </li>
          ))}
        </ul>

        {/* 🆕 Your courses (submitted/published) */}
        <div className="px-5 pt-6">
          <h4 className="font-semibold text-gray-800 mb-3">Your submitted courses</h4>
        </div>
        <ul className="divide-y">
          {myCourses.length === 0 ? (
            <li className="p-5 text-sm text-gray-500">
              You haven’t submitted a course yet. Click <b>Create Your Course</b> above to get started.
            </li>
          ) : (
            myCourses.map((c) => (
              <li key={c.id} className="p-4 flex items-start gap-4">
                <img
                  src={c.image || "/assets/courses/placeholder.jpg"}
                  alt={c.title}
                  className="h-14 w-14 rounded-md object-cover ring-1 ring-gray-200"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-gray-800">{c.title}</h4>
                  <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-gray-500">
                    <span>{c.hours ?? 0} hours</span>
                    <span>•</span>
                    <span>{c.level || "All Levels"}</span>
                    <span>•</span>
                    <span>Status: <span className="font-medium capitalize">{c.status}</span></span>
                    <span>•</span>
                    <Stars value={c.rating} />
                    <span>•</span>
                    <span>Enrolments: {c.enrollments}</span>
                  </div>
                </div>
                <div className="whitespace-nowrap pl-3 text-sm font-semibold text-gray-700">
                  {c.currency ?? "USD"} {Number(c.price ?? 0).toFixed(2)}
                </div>
              </li>
            ))
          )}
        </ul>
      </section>

    </div>
  );
}
