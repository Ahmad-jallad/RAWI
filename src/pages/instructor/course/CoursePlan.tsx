import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Save } from "lucide-react";
import { upsertDraft } from "./draftStore"; // helper below

type CourseDraft = {
  id: string;
  status: "draft" | "published";
  minutesUploaded: number;
  intended: {
    learn: string[];
    requirements: string[];
    who: string[];
  };
};

const emptyDraft: CourseDraft = {
  id: crypto.randomUUID(),
  status: "draft",
  minutesUploaded: 0,
  intended: {
    learn: [""],
    requirements: [""],
    who: [""],
  },
};

export default function CoursePlan() {
  const navigate = useNavigate();

  // Load draft if you want to support resuming; for now create a fresh one
  const [draft, setDraft] = useState<CourseDraft>(() => {
    // Example restore (optional):
    const raw = localStorage.getItem("draft_current");
    return raw ? (JSON.parse(raw) as CourseDraft) : emptyDraft;
  });

  useEffect(() => {
    localStorage.setItem("draft_current", JSON.stringify(draft));
  }, [draft]);

  // helpers for dynamic rows
  const setIntended = (key: keyof CourseDraft["intended"], idx: number, value: string) => {
    setDraft((d) => {
      const next = { ...d, intended: { ...d.intended } };
      next.intended[key] = next.intended[key].slice();
      next.intended[key][idx] = value;
      return next;
    });
  };

  const addRow = (key: keyof CourseDraft["intended"]) => {
    setDraft((d) => ({
      ...d,
      intended: { ...d.intended, [key]: [...d.intended[key], ""] },
    }));
  };

  const topRightStat = useMemo(
    () => `${draft.minutesUploaded}min of video content uploaded`,
    [draft.minutesUploaded]
  );

  const saveDraft = () => {
    upsertDraft(draft);
    // keep a “current” pointer
    localStorage.setItem("draft_current", JSON.stringify(draft));
  };

  const saveAndContinue = () => {
    saveDraft();
    navigate("/instructor/course/structure");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top utility bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-gray-800 px-4 py-3 text-sm text-white">
        <div className="flex items-center gap-4">
          <Link to="/instructor/dashboard" className="hover:underline">
            Back to the courses
          </Link>

          <span className="rounded bg-gray-700 px-2 py-1 text-xs">Draft</span>
          <span className="text-gray-300">{topRightStat}</span>
        </div>

        <button
          onClick={saveDraft}
          className="inline-flex items-center gap-2 rounded bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-600"
        >
          <Save className="h-4 w-4" />
          Save
        </button>
      </div>

      {/* Step dots / sections (visual only, clickable later if you wish) */}
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid gap-6 sm:grid-cols-3 text-sm">
          {/* Plan your course */}
          <div>
            <p className="mb-2 font-semibold">Plan your course</p>
            <div className="space-y-2 text-gray-700">
              <label className="flex items-center gap-2">
                <input type="radio" checked readOnly />
                Intended learners
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" readOnly />
                Course structure
              </label>
            </div>
          </div>

          {/* Create your content */}
          <div>
            <p className="mb-2 font-semibold">Create your content</p>
            <div className="space-y-2 text-gray-700">
              <label className="flex items-center gap-2">
                <input type="radio" readOnly />
                Curriculum
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" readOnly />
                Course landing page
              </label>
            </div>
          </div>

          {/* Publish your course */}
          <div>
            <p className="mb-2 font-semibold">Publish your course</p>
            <div className="space-y-2 text-gray-700">
              <label className="flex items-center gap-2">
                <input type="radio" readOnly />
                Pricing & Promotions
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" readOnly />
                Course messages
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Main Card: Intended learners */}
      <div className="mx-auto max-w-5xl px-4 pb-20">
        <div className="rounded-2xl border border-gray-200 shadow-xl bg-gray-100">
          <div className="border-b px-6 py-4">
            <h2 className="text-xl font-semibold">Intended learners</h2>
          </div>

          <div className="space-y-10 px-6 py-8">

            {/* 1. What will students learn… */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                What will students learn in your course?
              </label>

              {draft.intended.learn.map((v, i) => (
                <input
                  key={`learn-${i}`}
                  value={v}
                  onChange={(e) => setIntended("learn", i, e.target.value)}
                  placeholder="Example: Understand key …"
                  maxLength={160}
                  className="mb-3 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder-gray-400 focus:outline-none"
                />
              ))}

              <button
                type="button"
                onClick={() => addRow("learn")}
                className="text-sm font-semibold text-turquoise hover:underline"
              >
                + Add more to your response
              </button>
            </div>

            {/* 2. Requirements / prerequisites */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                What are the requirements or prerequisites for taking your course?
              </label>

              {draft.intended.requirements.map((v, i) => (
                <input
                  key={`req-${i}`}
                  value={v}
                  onChange={(e) => setIntended("requirements", i, e.target.value)}
                  placeholder="Example: No programming experience needed"
                  className="mb-3 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder-gray-400 focus:outline-none"
                />
              ))}

              <button
                type="button"
                onClick={() => addRow("requirements")}
                className="text-sm font-semibold text-turquoise hover:underline"
              >
                + Add more to your response
              </button>
            </div>

            {/* 3. Who is this course for? */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Who is this course for?
              </label>

              {draft.intended.who.map((v, i) => (
                <input
                  key={`who-${i}`}
                  value={v}
                  onChange={(e) => setIntended("who", i, e.target.value)}
                  placeholder="Example: beginner data scientist"
                  className="mb-3 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder-gray-400 focus:outline-none"
                />
              ))}

              <button
                type="button"
                onClick={() => addRow("who")}
                className="text-sm font-semibold text-turquoise hover:underline"
              >
                + Add more to your response
              </button>
            </div>
          </div>
        </div>

        {/* bottom sticky action */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={saveAndContinue}
            className="rounded-lg bg-turquoise px-5 py-2.5 font-semibold text-white shadow-sm hover:opacity-90"
          >
            Save & continue
          </button>
        </div>
      </div>
    </div>
  );
}
