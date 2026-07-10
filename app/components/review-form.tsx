"use client";

import { useActionState, useState } from "react";

import { submitReviewState } from "@/app/actions";

type ReviewFormProps = {
  programSlug: string;
  categorySlug: string;
};

const initialState = {
  ok: false,
  message: "",
};

export function ReviewForm({ programSlug, categorySlug }: ReviewFormProps) {
  const [state, formAction, pending] = useActionState(submitReviewState, initialState);
  const [formStartedAt] = useState(() => String(Date.now()));

  return (
    <form action={formAction} className="grid gap-4 rounded-[28px] border border-white/10 bg-white/5 p-6">
      <input type="hidden" name="programSlug" value={programSlug} />
      <input type="hidden" name="categorySlug" value={categorySlug} />
      <input type="hidden" name="formStartedAt" value={formStartedAt} />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/72">
          РќРёРє
          <input
            type="text"
            name="nickname"
            pattern="[^<>]{2,32}"
            minLength={2}
            maxLength={32}
            required
            className="rounded-2xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-white outline-none"
          />
        </label>
        <label className="grid gap-2 text-sm text-white/72">
          РћС†РµРЅРєР°
          <select
            name="rating"
            required
            defaultValue="5"
            className="rounded-2xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-white outline-none"
          >
            <option value="5">5 / 5</option>
            <option value="4">4 / 5</option>
            <option value="3">3 / 5</option>
            <option value="2">2 / 5</option>
            <option value="1">1 / 5</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm text-white/72">
        РћС‚Р·С‹РІ
        <textarea
          name="comment"
          required
          minLength={30}
          maxLength={1200}
          spellCheck="false"
          rows={5}
          className="rounded-[24px] border border-white/10 bg-[#0e0e10] px-4 py-3 text-white outline-none"
          placeholder="Р Р°СЃСЃРєР°Р¶Рё Рѕ СЃРІРѕС‘Рј РѕРїС‹С‚Рµ: payout, РєР°С‡РµСЃС‚РІРѕ С‚СЂР°С„РёРєР°, РїРѕРґРґРµСЂР¶РєР°, hold, СЃС‚Р°С‚РёСЃС‚РёРєР°."
        />
      </label>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className={`text-sm ${state.ok ? "text-[#d6bc84]" : "text-white/52"}`}>
          {state.message || "Р’СЃРµ РѕС‚Р·С‹РІС‹ РїСЂРѕС…РѕРґСЏС‚ РјРѕРґРµСЂР°С†РёСЋ РїРµСЂРµРґ РїСѓР±Р»РёРєР°С†РёРµР№."}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-[#c9a45c] px-5 py-3 text-sm font-semibold text-[#16120d] transition-colors hover:bg-[#d8b877] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "РћС‚РїСЂР°РІРєР°..." : "РћС‚РїСЂР°РІРёС‚СЊ РѕС‚Р·С‹РІ"}
        </button>
      </div>
    </form>
  );
}
