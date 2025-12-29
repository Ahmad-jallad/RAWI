import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

type PricingForm = {
  currency: string; // e.g. QR
  price: string;    // keep as string to preserve formatting, validate before send
  referLink: string;
  coupons?: {
    active: string[];
    expired: string[];
    scheduled: string[];
    monthBuckets: Record<string, string[]>; // e.g. { "July coupons": [...] }
  };
};

type Draft = {
  id: string;
  status: "draft" | "published";
  minutesUploaded: number;
  landing?: any;
  curriculum?: any;
  pricing?: PricingForm;
};

const loadDraft = (): Draft | null => {
  const raw = localStorage.getItem("draft_current");
  if (raw) return JSON.parse(raw);
  const list = JSON.parse(localStorage.getItem("course_drafts") || "[]") as Draft[];
  return list[0] ?? null;
};

const persistDraft = (draft: Draft) => {
  localStorage.setItem("draft_current", JSON.stringify(draft));
  const list = JSON.parse(localStorage.getItem("course_drafts") || "[]") as Draft[];
  const next = list.some((d) => d.id === draft.id)
    ? list.map((d) => (d.id === draft.id ? draft : d))
    : [draft, ...list];
  localStorage.setItem("course_drafts", JSON.stringify(next));
};

const PricingPromotionsPage: React.FC = () => {
  const nav = useNavigate();
  const draft = useMemo(loadDraft, []);
  const [form, setForm] = useState<PricingForm>({
    currency: "QR",
    price: "",
    referLink:
      window.location.origin +
      `/r/${draft?.id ?? "draft"}` // mock referral link
  });

  useEffect(() => {
    if (draft?.pricing) setForm(draft.pricing);
  }, [draft?.id]);

  if (!draft) {
    return (
      <div className="p-6">
        <p className="text-red-600">No draft found. Create a course first.</p>
      </div>
    );
  }

  const save = () => {
    const next: Draft = { ...draft, pricing: form };
    persistDraft(next);
  };

  const saveAndContinue = () => {
    save();
    // go to the final step of the publish flow (messages) or summary
    nav("/instructor/course/messages"); // adjust when you add the next page
  };

  const back = () => {
    save();
    nav("/instructor/course/landing"); // previous step
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(form.referLink);
      // optional toast
      alert("Link copied!");
    } catch {}
  };

  const onPriceChange = (v: string) => {
    // allow only digits and optional decimal point
    const cleaned = v.replace(/[^\d.]/g, "");
    setForm((p) => ({ ...p, price: cleaned }));
  };

  const canContinue = !!form.currency && !!form.price;

  return (
    <div className="px-6 py-10">
      <div className="bg-white rounded-2xl shadow p-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Pricing &amp; Promotions</h2>

        {/* Set a price */}
        <section className="mb-8">
          <h3 className="font-semibold mb-2">Set a Price for your course</h3>
          <p className="text-sm text-gray-600 mb-4">
            Please select the price for your course. If you’d like to offer your course for free, it must be video
            length of less than 2 hours. Also, courses with practice tests cannot be free.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-6 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold mb-1">Currency</label>
              <input
                value={form.currency}
                onChange={(e) => setForm((p) => ({ ...p, currency: e.target.value }))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                placeholder="QR"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold mb-1">Price</label>
              <input
                value={form.price}
                onChange={(e) => onPriceChange(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                placeholder="e.g. 99"
                inputMode="decimal"
              />
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-gray-700">
            <div className="font-semibold">Note</div>
            <p>
              All prices will show on the landing page in Qatari riyals. Even if you choose another currency, it will
              convert directly. Check our <span className="underline cursor-pointer">Terms</span>.
            </p>
          </div>
        </section>

        {/* Refer students */}
        <section className="mb-8">
          <h3 className="font-semibold mb-2">Refer students</h3>
          <p className="text-sm text-gray-600 mb-3">
            Anytime a student uses this link we will credit you with the sale.
          </p>

          <div className="flex gap-2">
            <input
              readOnly
              value={form.referLink}
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-gray-700"
            />
            <button
              type="button"
              onClick={copyLink}
              className="rounded-lg bg-turquoise px-4 py-2 text-white hover:opacity-90"
            >
              Copy
            </button>
          </div>
        </section>

        {/* Coupons */}
        <section className="mb-8">
          <h3 className="font-semibold mb-2">Coupons</h3>
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-gray-700 mb-3">
            <div className="font-semibold">Note</div>
            <p>You can’t create coupons for free courses. Check our <span className="underline">Terms</span>.</p>
          </div>

          {/* Month bucket (placeholder content) */}
          <div className="rounded-xl border p-4 mb-6">
            <div className="font-semibold mb-2">July coupons</div>
            <p className="text-sm text-gray-500">No coupons yet.</p>
          </div>

          <div className="rounded-xl border p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="font-semibold">Active/ Scheduled coupons</div>
              <button
                type="button"
                onClick={() => alert("Open Create Multiple Coupons modal (to be implemented)")}
                className="text-turquoise hover:underline"
              >
                Create multiple coupons
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">No active/scheduled coupons.</p>
          </div>

          <div className="rounded-xl border p-4">
            <div className="font-semibold mb-3">Expired coupons</div>
            <div className="flex gap-2 mb-3">
              <input
                className="flex-1 rounded-lg border border-gray-300 px-3 py-2"
                placeholder="Search coupon code"
              />
              <button
                type="button"
                className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300"
                title="Search"
              >
                🔍
              </button>
            </div>
            <p className="text-sm text-gray-500">No expired coupons.</p>
          </div>
        </section>

        {/* footer */}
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
            disabled={!canContinue}
            onClick={saveAndContinue}
            className={`rounded-xl px-6 py-3 text-white ${
              canContinue ? "bg-turquoise hover:opacity-90" : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Save &amp; continue
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPromotionsPage;
