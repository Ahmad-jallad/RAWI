import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { upsertDraft } from "./draftStore";
import { Save } from "lucide-react";

type CourseDraft = {
  id: string;
  status: "draft" | "published";
  minutesUploaded: number;
  intended?: {
    learn: string[];
    requirements: string[];
    who: string[];
  };
  structure: {
    outline: string[]; // free text lines for now
  };
};

export default function CourseStructure() {
  const navigate = useNavigate();

  // load current draft (created on previous step)
  const [draft, setDraft] = useState<CourseDraft>(() => {
    const raw = localStorage.getItem("draft_current");
    const base: CourseDraft = raw
      ? JSON.parse(raw)
      : {
          id: crypto.randomUUID(),
          status: "draft",
          minutesUploaded: 0,
          structure: { outline: [""] },
        };
    // ensure structure exists
    if (!base.structure) base.structure = { outline: [""] };
    if (!base.structure.outline?.length) base.structure.outline = [""];
    return base;
  });

  useEffect(() => {
    localStorage.setItem("draft_current", JSON.stringify(draft));
  }, [draft]);

  const saveDraft = () => {
    upsertDraft(draft);
    localStorage.setItem("draft_current", JSON.stringify(draft));
  };

  const saveAndContinue = () => {
    saveDraft();
    navigate("/instructor/course/curriculum");
  };


  const setOutline = (idx: number, value: string) => {
    setDraft((d) => {
      const next = structuredClone(d);
      next.structure.outline[idx] = value;
      return next;
    });
  };

  const addOutline = () => {
    setDraft((d) => {
      const next = structuredClone(d);
      next.structure.outline.push("");
      return next;
    });
  };

    const back = () => {
    saveDraft();
    navigate("/instructor/course/new"); // previous step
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
          <span className="text-gray-300">
            {draft.minutesUploaded}min of video content uploaded
          </span>
        </div>

        <button
          onClick={saveDraft}
          className="inline-flex items-center gap-2 rounded bg-emerald-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-600"
        >
          <Save className="h-4 w-4" />
          Save
        </button>
      </div>

      {/* Stepper */}
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid gap-6 sm:grid-cols-3 text-sm">
          <div>
            <p className="mb-2 font-semibold">Plan your course</p>
            <div className="space-y-2 text-gray-700">
              <label className="flex items-center gap-2">
                <input type="radio" readOnly />
                Intended learners
              </label>
              <label className="flex items-center gap-2">
                {/* This page */}
                <input type="radio" checked readOnly />
                Course structure
              </label>
            </div>
          </div>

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

      {/* Main Card */}
      <div className="mx-auto max-w-5xl px-4 pb-20">
        <div className="rounded-2xl border border-gray-200 shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="text-xl font-semibold">Course structure</h2>
          </div>

          <div className="px-6 py-8">
            {/* Placeholder text areas (you can style to match your “Test” blocks) */}
            <div className="space-y-6">
              {draft.structure.outline.map((v, i) => (
                <textarea
                  key={i}
                  value={v}
                  onChange={(e) => setOutline(i, e.target.value)}
                  placeholder="Add notes about modules/sections/flow…"
                  className="min-h-[140px] w-full rounded-xl border border-gray-200 bg-white p-4 text-sm placeholder-gray-400 shadow-sm focus:outline-none"
                />
              ))}

              <button
                type="button"
                onClick={addOutline}
                className="text-sm font-semibold text-turquoise hover:underline"
              >
                + Add another block
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-5 border-t">
          <button
            type="button"
            onClick={back}
            className="rounded-xl border px-6 py-3 hover:bg-gray-50"
          >
            Back
          </button>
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
