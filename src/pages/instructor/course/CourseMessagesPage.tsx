import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

type Draft = {
  id: string;
  status: "draft" | "submitted" | "published";
  minutesUploaded: number;
  pricing?: {
    currency?: string;
    price?: number | string;
  };
  landing?: {
    title?: string;
    level?: string;
    image?: { name: string; dataUrl?: string };
  };
  curriculum?: {
    sections?: Array<unknown>;
    totalHours?: number;
  };
  messages?: {
    welcome: string;
    contributions: string;
  };
};

const loadDraft = (): Draft | null => {
  try {
    const raw = localStorage.getItem("draft_current");
    if (raw) return JSON.parse(raw);
    const list = JSON.parse(localStorage.getItem("course_drafts") || "[]") as Draft[];
    return list[0] ?? null;
  } catch {
    return null;
  }
};

const persistDraft = (draft: Draft) => {
  localStorage.setItem("draft_current", JSON.stringify(draft));
  const list = JSON.parse(localStorage.getItem("course_drafts") || "[]") as Draft[];
  const next = list.some((d) => d.id === draft.id)
    ? list.map((d) => (d.id === draft.id ? draft : d))
    : [draft, ...list];
  localStorage.setItem("course_drafts", JSON.stringify(next));
};

const MAX_WORDS = 600;
const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

const CourseMessagesPage: React.FC = () => {
  const nav = useNavigate();
  const draft = useMemo(loadDraft, []);
  const [welcome, setWelcome] = useState("");
  const [contrib, setContrib] = useState("");

  useEffect(() => {
    if (draft?.messages) {
      setWelcome(draft.messages.welcome || "");
      setContrib(draft.messages.contributions || "");
    }
  }, [draft?.id]);

  if (!draft) {
    return (
      <div className="p-6">
        <p className="text-red-600">No draft found. Create a course first.</p>
      </div>
    );
  }

  const save = () => {
    const next: Draft = {
      ...draft,
      messages: { welcome, contributions: contrib },
    };
    persistDraft(next);
  };

  const back = () => {
    save();
    nav("/instructor/course/pricing"); // previous step
  };

  const submitForReview = () => {
    // 1) Read latest draft in case other steps saved after mount
    const raw = localStorage.getItem("draft_current");
    const latest: Draft = raw ? JSON.parse(raw) : draft;

    // 2) Merge messages & mark status
    const finalDraft: Draft = {
      ...latest,
      status: "submitted",
      messages: { welcome, contributions: contrib },
    };

    // 3) Persist the draft (both current + list)
    persistDraft(finalDraft);

    // 4) Create/Update instructor dashboard card
    type MyCourseCard = {
      id: string;
      title: string;
      image?: string;
      level?: string;
      hours: number;
      price: number;
      currency: string;
      rating: number;
      enrollments: number;
      status: "submitted" | "published";
    };

    const hours =
      typeof finalDraft.curriculum?.totalHours === "number"
        ? finalDraft.curriculum.totalHours
        : Array.isArray(finalDraft.curriculum?.sections)
        ? finalDraft.curriculum!.sections!.length * 1 // placeholder: 1h per section
        : 0;

    const card: MyCourseCard = {
      id: finalDraft.id,
      title: finalDraft.landing?.title || "Untitled course",
      image: finalDraft.landing?.image?.dataUrl,
      level: finalDraft.landing?.level || "All Levels",
      hours,
      price: Number(finalDraft.pricing?.price) || 0,
      currency: finalDraft.pricing?.currency || "USD",
      rating: 0,
      enrollments: 0,
      status: "submitted",
    };

    const current = JSON.parse(
      localStorage.getItem("instructor_courses") || "[]"
    ) as MyCourseCard[];

    const next = current.some((c) => c.id === card.id)
      ? current.map((c) => (c.id === card.id ? card : c))
      : [card, ...current];

    localStorage.setItem("instructor_courses", JSON.stringify(next));

    window.dispatchEvent(new Event("courses-updated")); // 👈 add this line here

    // 5) Navigate back to dashboard
    nav("/instructor/dashboard");
  };

  return (
    <div className="px-6 py-10">
      <div className="bg-white rounded-2xl shadow max-w-5xl mx-auto">
        {/* header */}
        <div className="border-b px-6 py-5">
          <h2 className="text-2xl font-bold">Course messages</h2>
        </div>

        <div className="px-6 py-6">
          <section className="mb-8">
            <h3 className="font-semibold mb-1">Set a Price for your course</h3>
            <p className="text-sm text-gray-600">
              Write messages to your students. If you don’t want, leave the text boxes blank.
            </p>
          </section>

          {/* Welcome message */}
          <div className="mb-8">
            <h4 className="font-semibold mb-2">Welcome Message</h4>
            <div className="flex items-center gap-2 text-gray-500 text-xs border rounded-t-lg px-3 py-1 w-full max-w-4xl">
              <span className="font-bold">B</span>
              <span>/</span>
              <span className="ml-auto">{Math.max(0, MAX_WORDS - words(welcome))} words left</span>
            </div>
            <textarea
              value={welcome}
              onChange={(e) => setWelcome(e.target.value)}
              rows={6}
              placeholder="Insert Descriptions"
              className="w-full max-w-4xl border border-t-0 rounded-b-lg px-3 py-2 focus:outline-none"
            />
          </div>

          {/* Contributions message */}
          <div className="mb-8">
            <h4 className="font-semibold mb-2">Contributions Message</h4>
            <div className="flex items-center gap-2 text-gray-500 text-xs border rounded-t-lg px-3 py-1 w-full max-w-4xl">
              <span className="font-bold">B</span>
              <span>/</span>
              <span className="ml-auto">{Math.max(0, MAX_WORDS - words(contrib))} words left</span>
            </div>
            <textarea
              value={contrib}
              onChange={(e) => setContrib(e.target.value)}
              rows={6}
              placeholder="Insert Descriptions"
              className="w-full max-w-4xl border border-t-0 rounded-b-lg px-3 py-2 focus:outline-none"
            />
          </div>
        </div>

        {/* footer actions */}
        <div className="flex items-center justify-between px-6 py-5 border-t">
          <button
            type="button"
            onClick={back}
            className="rounded-xl border px-6 py-3 hover:bg-gray-50"
          >
            Back
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={save}
              className="rounded-xl border px-6 py-3 hover:bg-gray-50"
            >
              Save
            </button>
            <button
              type="button"
              onClick={submitForReview}
              className="rounded-xl bg-turquoise px-6 py-3 text-white hover:opacity-90"
            >
              Submit for Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseMessagesPage;
