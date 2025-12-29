import { useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import courseVideos from "../data/courseVideos.json";
import courses from "../data/courses.json";

type Lesson = {
  id: string;
  title: string;
  duration: string;
  thumb: string;
  src: string;
  summary?: string;
};

type Quiz = {
  title: string;
  questions: {
    id: string;
    text: string;
    options: string[];
    answerIndex: number; // correct index (we use it locally only)
  }[];
};

type CoursePack = {
  lessons: Lesson[];
  quiz: Quiz;
};

const CoursePlayer: React.FC = () => {
  const { id } = useParams();
  const courseId = Number(id);
  const data = (courseVideos as Record<string, CoursePack>)[String(courseId)];
  const quizRef = useRef<HTMLDivElement | null>(null);

  // find course title/hero info (optional)
  const courseMeta = useMemo(
    () => (courses as any[]).find((c) => c.id === courseId),
    [courseId]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({}); // qid -> chosen option index
  const [score, setScore] = useState<number | null>(null);

  if (!data) {
    return (
      <div className="px-6 py-10">
        <p>Course videos not found.</p>
      </div>
    );
  }

  const currentLesson = data.lessons[currentIndex];

  const submitQuiz = () => {
    let correct = 0;
    data.quiz.questions.forEach((q) => {
      if (answers[q.id] === q.answerIndex) correct += 1;
    });
    setScore(correct);
  };

  return (
    <div className="px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left main column */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl shadow p-3">
            {/* Video / Poster */}
            <div className="rounded-2xl overflow-hidden">
              {/* If you want an image hero instead, swap <video> with <img> */}
              <video
                key={currentLesson.id}
                className="w-full h-[340px] md:h-[420px] rounded-lg bg-black"
                controls
                poster={currentLesson.thumb}
              >
                <source src={currentLesson.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Title + description */}
            <div className="mt-5">
              <h1 className="text-2xl font-semibold">
                {courseMeta?.title ?? "Course"} — {currentLesson.title}
              </h1>
              <p className="text-gray-600 mt-2">
                {currentLesson.summary ??
                  "Enjoy this lesson and continue to the next videos when you’re ready."}
              </p>
            </div>
          </div>

          {/* Comment + rating */}
          <div className="bg-white rounded-2xl shadow mt-6 p-5">
            <h3 className="font-semibold mb-3">Leave a Comment and Rate</h3>
            <textarea
              className="w-full rounded-lg bg-gray-50 border border-gray-200 p-3"
              rows={4}
              placeholder="Write your comment here…"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <div className="mt-3">
              <span className="mr-3">Rate:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className={`mx-1 text-2xl ${
                    n <= rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>

            <button
              className="mt-4 inline-block bg-black text-white px-6 py-2 rounded-xl hover:bg-gray-800"
              onClick={() => {
                // fake submit
                setComment("");
                setRating(0);
              }}
            >
              Submit
            </button>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="lg:col-span-4">
          {/* Next Videos */}
          <div className="bg-turquoise rounded-2xl shadow p-5 text-white">
            <h3 className="text-xl font-semibold mb-4">Next Videos</h3>

            <ul className="space-y-3">
              {data.lessons.map((l, idx) => (
                <li
                  key={l.id}
                  className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${
                    idx === currentIndex ? "bg-white/20" : "hover:bg-white/10"
                  }`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  <img
                    src={l.thumb}
                    alt={l.title}
                    className="w-16 h-10 rounded object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold leading-5">{l.title}</p>
                    <p className="text-xs opacity-80">Duration: {l.duration}</p>
                  </div>
                </li>
              ))}
            </ul>

            <button
              className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-900"
              onClick={() => quizRef.current?.scrollIntoView({ behavior: "smooth" })}
            >
              Go to Quiz Section
            </button>
          </div>

          {/* Quiz */}
          <div ref={quizRef} className="bg-white rounded-2xl shadow mt-6 p-5">
            <h3 className="text-lg font-semibold mb-3">
              {data.quiz.title}
            </h3>

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                submitQuiz();
              }}
            >
              {data.quiz.questions.map((q, idx) => (
                <div key={q.id} className="border border-gray-200 rounded-lg p-3">
                  <p className="font-medium mb-2">
                    {idx + 1}. {q.text}
                  </p>
                  <div className="space-y-2 pl-2">
                    {q.options.map((opt, optIdx) => (
                      <label key={optIdx} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`q-${q.id}`}
                          checked={answers[q.id] === optIdx}
                          onChange={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800"
              >
                Submit Answers
              </button>

              {score !== null && (
                <p className="text-center font-semibold mt-2">
                  Score: {score}/{data.quiz.questions.length}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePlayer;
