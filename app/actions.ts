"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { consumeReviewAttempt } from "@/lib/review-guard";
import { getClientAddress, isAllowedOrigin } from "@/lib/request-security";
import { createPendingReview } from "@/lib/reviews";
import { getCategoryBySlug, getProgramBySlug } from "@/lib/site-queries";

function sanitize(value: FormDataEntryValue | null) {
  return typeof value === "string"
    ? value
        .replace(/[\u0000-\u001F\u007F]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
    : "";
}

export async function submitReview(formData: FormData) {
  return submitReviewState(null, formData);
}

export async function submitReviewState(
  _prevState: { ok: boolean; message: string } | null,
  formData: FormData,
) {
  const headersList = await headers();

  if (!isAllowedOrigin(headersList)) {
    return { ok: false, message: "Запрос отклонён системой защиты." };
  }

  const programSlug = sanitize(formData.get("programSlug"));
  const categorySlug = sanitize(formData.get("categorySlug"));
  const nickname = sanitize(formData.get("nickname"));
  const comment = sanitize(formData.get("comment"));
  const rating = Number(sanitize(formData.get("rating")));
  const website = sanitize(formData.get("website"));
  const formStartedAt = Number(sanitize(formData.get("formStartedAt")));

  if (website) {
    return { ok: true, message: "Отзыв отправлен на модерацию." };
  }

  if (!Number.isFinite(formStartedAt)) {
    return { ok: false, message: "Не удалось проверить форму. Обнови страницу и попробуй снова." };
  }

  const formAgeMs = Date.now() - formStartedAt;

  if (formAgeMs < 1500 || formAgeMs > 2 * 60 * 60 * 1000) {
    return { ok: false, message: "Не удалось проверить форму. Обнови страницу и попробуй снова." };
  }

  if (!programSlug || !nickname || !comment || !Number.isInteger(rating)) {
    return { ok: false, message: "Заполни ник, оценку и комментарий." };
  }

  const program = getProgramBySlug(programSlug);
  const category = categorySlug ? getCategoryBySlug(categorySlug) : null;

  if (!program || (categorySlug && (!category || program.category !== category.slug))) {
    return { ok: false, message: "Неверные параметры формы." };
  }

  if (nickname.length < 2 || nickname.length > 32) {
    return { ok: false, message: "Ник должен быть длиной от 2 до 32 символов." };
  }

  if (comment.length < 30 || comment.length > 1200) {
    return {
      ok: false,
      message: "Комментарий должен содержать от 30 до 1200 символов.",
    };
  }

  if (rating < 1 || rating > 5) {
    return { ok: false, message: "Оценка должна быть от 1 до 5." };
  }

  const clientAddress = getClientAddress(headersList);
  const rateLimit = consumeReviewAttempt(`${clientAddress}:${programSlug}`);

  if (!rateLimit.allowed) {
    return {
      ok: false,
      message: "Слишком много попыток отправки. Подожди несколько минут и попробуй снова.",
    };
  }

  try {
    await createPendingReview({
      programSlug,
      nickname,
      comment,
      rating,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "DUPLICATE_REVIEW") {
      return {
        ok: false,
        message: "Похожий отзыв уже отправлен и ожидает модерации.",
      };
    }

    throw error;
  }

  revalidatePath("/offers");
  if (categorySlug) {
    revalidatePath(`/offers/${categorySlug}`);
    revalidatePath(`/offers/${categorySlug}/${programSlug}`);
  }

  return {
    ok: true,
    message: "Отзыв отправлен на модерацию. После проверки он появится на странице партнёрки.",
  };
}
