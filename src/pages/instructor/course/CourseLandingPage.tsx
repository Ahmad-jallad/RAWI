import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

type LandingForm = {
  title: string;
  subtitle: string;
  description: string;
  language: string;
  level: string;
  category: string;
  subcategory: string;
  image?: { name: string; dataUrl?: string };
  promoVideo?: { name: string };
};

type Draft = {
  id: string;
  status: "draft" | "published";
  minutesUploaded: number;
  curriculum?: any;
  landing?: LandingForm;
};

const LANGS = ["English", "Arabic", "French", "Spanish", "German"];
const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const CATEGORIES = ["AI", "Data", "Business", "Finance", "People", "IT"];
const SUBCATEGORIES: Record<string, string[]> = {
  AI: ["ML Basics", "GenAI", "MLOps"],
  Data: ["Analysis", "Visualization", "SQL"],
  Business: ["Strategy", "PMO", "Leadership"],
  Finance: ["Accounting", "Investing"],
  People: ["HR", "Coaching"],
  IT: ["Security", "DevOps"],
};

const MAX_TITLE = 60;
const MAX_SUBTITLE = 120;

const loadCurrentDraft = (): Draft | null => {
  // read the “current draft” you saved earlier in previous steps
  const raw = localStorage.getItem("draft_current");
  if (raw) return JSON.parse(raw);
  // fallback: first draft from list (optional)
  const drafts = JSON.parse(localStorage.getItem("course_drafts") || "[]") as Draft[];
  return drafts[0] ?? null;
};

const persistDraft = (draft: Draft) => {
  localStorage.setItem("draft_current", JSON.stringify(draft));
  const drafts = JSON.parse(localStorage.getItem("course_drafts") || "[]") as Draft[];
  const next = drafts.some(d => d.id === draft.id)
    ? drafts.map(d => (d.id === draft.id ? draft : d))
    : [draft, ...drafts];
  localStorage.setItem("course_drafts", JSON.stringify(next));
};

const CourseLandingPage: React.FC = () => {
  const nav = useNavigate();
  const draft = useMemo(loadCurrentDraft, []);
  const [form, setForm] = useState<LandingForm>({
    title: "",
    subtitle: "",
    description: "",
    language: "",
    level: "",
    category: "",
    subcategory: "",
  });

  useEffect(() => {
    if (draft?.landing) setForm(draft.landing);
  }, [draft?.id]);

  if (!draft) {
    return (
      <div className="p-6">
        <p className="text-red-600">No draft found. Create a course first.</p>
      </div>
    );
  }

  const onChange =
    (key: keyof LandingForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm(prev => ({ ...prev, [key]: e.target.value }));
    };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () =>
      setForm(prev => ({ ...prev, image: { name: f.name, dataUrl: String(reader.result) } }));
    reader.readAsDataURL(f); // preview only (mock “upload”)
  };

  const handleVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setForm(prev => ({ ...prev, promoVideo: { name: f.name } }));
  };

  const canSave =
    form.title.trim().length > 0 &&
    form.subtitle.trim().length > 0 &&
    form.description.trim().length >= 10 &&
    form.language &&
    form.level &&
    form.category &&
    form.subcategory;

  const save = () => {
    const next: Draft = { ...draft, landing: form };
    persistDraft(next);
  };

  const saveAndContinue = () => {
    save();
    // go to next step in your wizard (pricing/messages page, adjust route)
    nav("/instructor/course/pricing"); // change if your next route differs
  };

  const back = () => {
    save();
    nav("/instructor/course/curriculum"); // previous step
  };

  // reset subcategory if category changed
  useEffect(() => {
    if (!form.category) return;
    const list = SUBCATEGORIES[form.category] || [];
    if (!list.includes(form.subcategory)) {
      setForm(prev => ({ ...prev, subcategory: "" }));
    }
  }, [form.category]);

  return (
    <div className="px-6 py-10">
      {/* top steps */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div>
          <div className="font-semibold">Plan your course</div>
          <div className="mt-2 space-y-2 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              <input type="radio" disabled className="accent-turquoise" /> Intended learners
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" disabled className="accent-turquoise" /> Course structure
            </label>
          </div>
        </div>
        <div>
          <div className="font-semibold">Create your content</div>
          <div className="mt-2 space-y-2 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              <input type="radio" disabled className="accent-turquoise" /> Curriculum
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" defaultChecked className="accent-turquoise" /> Course landing page
            </label>
          </div>
        </div>
        <div>
          <div className="font-semibold">Publish your course</div>
          <div className="mt-2 space-y-2 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              <input type="radio" disabled className="accent-turquoise" /> Pricing & Promotions
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" disabled className="accent-turquoise" /> Course messages
            </label>
          </div>
        </div>
      </div>

      {/* page card */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-2xl font-bold mb-6">Course landing page</h2>

        {/* title */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Course title</label>
          <div className="relative">
            <input
              value={form.title}
              onChange={(e) =>
                setForm((p) => ({ ...p, title: e.target.value.slice(0, MAX_TITLE) }))
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none"
              placeholder="Example title"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
              {form.title.length}/{MAX_TITLE}
            </span>
          </div>
        </div>

        {/* subtitle */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Course subtitle</label>
          <div className="relative">
            <input
              value={form.subtitle}
              onChange={(e) =>
                setForm((p) => ({ ...p, subtitle: e.target.value.slice(0, MAX_SUBTITLE) }))
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none"
              placeholder="Example subtitle"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
              {form.subtitle.length}/{MAX_SUBTITLE}
            </span>
          </div>
        </div>

        {/* description */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Course description</label>
          <textarea
            value={form.description}
            onChange={onChange("description")}
            rows={6}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none"
            placeholder="Insert descriptions"
          />
          <div className="text-xs text-gray-500 mt-1">
            Minimum 200 words — {form.description.trim().length} typed
          </div>
        </div>

        {/* basic info */}
        <div className="mb-8">
          <h3 className="font-semibold mb-3">Basic info</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              className="rounded-lg border border-gray-300 px-4 py-3"
              value={form.language}
              onChange={onChange("language")}
            >
              <option value="">Language</option>
              {LANGS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>

            <select
              className="rounded-lg border border-gray-300 px-4 py-3"
              value={form.level}
              onChange={onChange("level")}
            >
              <option value="">Select level</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>

            <select
              className="rounded-lg border border-gray-300 px-4 py-3"
              value={form.category}
              onChange={onChange("category")}
            >
              <option value="">Category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              className="rounded-lg border border-gray-300 px-4 py-3"
              value={form.subcategory}
              onChange={onChange("subcategory")}
              disabled={!form.category}
            >
              <option value="">{form.category ? "Subcategory" : "Select category first"}</option>
              {(SUBCATEGORIES[form.category] || []).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* course image */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Course image</label>
          <div className="flex gap-3">
            <input
              readOnly
              value={form.image?.name ?? "No file selected"}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-500"
            />
            <label className="inline-flex">
              <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
              <span className="cursor-pointer rounded-lg bg-turquoise text-white px-5 py-3 hover:opacity-90">
                Upload File
              </span>
            </label>
          </div>
          {form.image?.dataUrl && (
            <div className="mt-3">
              <img
                src={form.image.dataUrl}
                alt="preview"
                className="h-28 w-44 object-cover rounded-md border"
              />
            </div>
          )}
        </div>

        {/* promo video */}
        <div className="mb-8">
          <label className="block font-semibold mb-2">Promotional Video</label>
          <div className="flex gap-3">
            <input
              readOnly
              value={form.promoVideo?.name ?? "No file selected"}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-500"
            />
            <label className="inline-flex">
              <input type="file" accept="video/*" className="hidden" onChange={handleVideo} />
              <span className="cursor-pointer rounded-lg bg-turquoise text-white px-5 py-3 hover:opacity-90">
                Upload File
              </span>
            </label>
          </div>
        </div>

        {/* instructor profile warning */}
        {/* <div className="rounded-xl border border-red-300 bg-red-50 p-4">
          <div className="text-sm text-gray-800">
            <span className="font-semibold">Must complete their profile before the course can be published.</span>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Your biography must have 50 words.</li>
              <li>A white background instructor image is required.</li>
            </ul>
            <button
              type="button"
              className="mt-2 text-turquoise underline"
              onClick={() => nav("/instructor/profile")}
            >
              Update your profile
            </button>
          </div>
        </div> */}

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
            disabled={!canSave}
            onClick={saveAndContinue}
            className={`rounded-xl px-6 py-3 text-white ${
              canSave ? "bg-turquoise hover:opacity-90" : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Save & continue
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseLandingPage;
