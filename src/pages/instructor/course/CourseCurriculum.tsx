import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Save } from "lucide-react";
import { upsertDraft } from "./draftStore";

type ContentKind = "videos" | "articles" | "slides";

type CurriculumItem = {
  id: string;
  type: "lecture";
  title: string;
  content?: ContentKind;
};

type Section = {
  id: string;
  title: string;
  items: CurriculumItem[];
};

type CourseDraft = {
  id: string;
  status: "draft" | "published";
  minutesUploaded: number;
  intended?: {
    learn: string[];
    requirements: string[];
    who: string[];
  };
  structure?: {
    outline: string[];
  };
  curriculum: Section[];
};

export default function CourseCurriculum() {
  const navigate = useNavigate();

  // Load or create current draft
  const [draft, setDraft] = useState<CourseDraft>(() => {
    const raw = localStorage.getItem("draft_current");
    const base: CourseDraft = raw
      ? JSON.parse(raw)
      : {
          id: crypto.randomUUID(),
          status: "draft",
          minutesUploaded: 0,
          curriculum: [],
        };
    if (!base.curriculum) base.curriculum = [];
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
    // 👉 set next step route here
    // e.g. navigate("/instructor/course/landing");
    navigate("/instructor/course/landing"); // change if your next step differs
  };

  const goBack = () => {
    saveDraft();
    navigate("/instructor/course/structure");
  };

  // ---- actions ----
  const addSection = () => {
    setDraft((d) => ({
      ...d,
      curriculum: [
        ...d.curriculum,
        {
          id: crypto.randomUUID(),
          title: `Section ${d.curriculum.length + 1}: `,
          items: [],
        },
      ],
    }));
  };

  const updateSectionTitle = (id: string, title: string) => {
    setDraft((d) => ({
      ...d,
      curriculum: d.curriculum.map((s) => (s.id === id ? { ...s, title } : s)),
    }));
  };

  const addLectureToSection = (sectionId: string) => {
    setDraft((d) => ({
      ...d,
      curriculum: d.curriculum.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              items: [
                ...s.items,
                {
                  id: crypto.randomUUID(),
                  type: "lecture",
                  title: `Lecture ${s.items.length + 1}: `,
                },
              ],
            }
          : s
      ),
    }));
  };

  const updateLectureTitle = (sectionId: string, itemId: string, title: string) => {
    setDraft((d) => ({
      ...d,
      curriculum: d.curriculum.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              items: s.items.map((it) => (it.id === itemId ? { ...it, title } : it)),
            }
          : s
      ),
    }));
  };

  const setLectureContent = (
    sectionId: string,
    itemId: string,
    content: ContentKind
  ) => {
    setDraft((d) => ({
      ...d,
      curriculum: d.curriculum.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              items: s.items.map((it) =>
                it.id === itemId ? { ...it, content } : it
              ),
            }
          : s
      ),
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-gray-800 px-4 py-3 text-sm text-white">
        <div className="flex items-center gap-4">
          <Link to="/instructor" className="hover:underline">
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
                <input type="radio" readOnly />
                Course structure
              </label>
            </div>
          </div>

          <div>
            <p className="mb-2 font-semibold">Create your content</p>
            <div className="space-y-2 text-gray-700">
              <label className="flex items-center gap-2">
                {/* Current step */}
                <input type="radio" checked readOnly />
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

      {/* Main card */}
      <div className="mx-auto max-w-5xl px-4 pb-24">
        <div className="rounded-2xl border border-gray-200 shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="text-xl font-semibold">Curriculum</h2>
          </div>

          <div className="space-y-6 px-6 py-8">
            {draft.curriculum.map((section) => (
              <div
                key={section.id}
                className="rounded-xl border border-gray-200 bg-gray-50"
              >
                <div className="border-b px-4 py-3 font-semibold">
                  <input
                    value={section.title}
                    onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                    className="w-full bg-transparent outline-none"
                  />
                </div>

                {/* Lecture rows */}
                <div className="space-y-3 p-4">
                  {section.items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded border border-gray-200 bg-white p-3"
                    >
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-semibold">Lecture { /* number is visual only */ }</span>
                        <input
                          value={item.title}
                          onChange={(e) =>
                            updateLectureTitle(section.id, item.id, e.target.value)
                          }
                          className="flex-1 rounded border border-gray-200 px-2 py-1 outline-none"
                        />

                        {/* content choices */}
                        <div className="ml-auto flex items-center gap-2">
                          <span className="whitespace-nowrap text-gray-500 text-xs">
                            Select a content
                          </span>
                          {(["videos", "articles", "slides"] as ContentKind[]).map(
                            (kind) => (
                              <button
                                key={kind}
                                onClick={() =>
                                  setLectureContent(section.id, item.id, kind)
                                }
                                type="button"
                                className={`rounded px-3 py-1 text-xs font-medium ${
                                  item.content === kind
                                    ? "bg-turquoise text-white"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {kind === "videos" && "Videos"}
                                {kind === "articles" && "Articles"}
                                {kind === "slides" && "Slide Shows"}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => addLectureToSection(section.id)}
                    className="rounded border border-gray-300 px-3 py-1 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                  >
                    + Curriculum item
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addSection}
              className="rounded border border-gray-300 px-3 py-1 text-sm font-semibold text-gray-700 hover:bg-gray-100"
            >
              + Section
            </button>
          </div>
        </div>

        {/* Footer buttons */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={goBack}
            className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 hover:bg-gray-100"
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
