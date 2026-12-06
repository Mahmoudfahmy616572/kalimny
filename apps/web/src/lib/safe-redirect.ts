/**
 * يحوّل قيمة `next` القادمة من الـ query string لمسار محلي آمن.
 *
 * المشكلة اللي بيحلّها: الـ callback كان بيعمل
 *   `${origin}${next}` → `https://site@evil.com` لـ `?next=@evil.com`
 * وده open redirect. كمان `//evil.com` و`/\evil.com` و`%2f%2fevil.com`
 * كلهم بيترجموا لخارج الموقع في المتصفح.
 *
 * القاعدة: نسمح بـ path محلي يبدأ بـ `/` واحدة بس، ونرفض أي حاجة فيها
 * backslash أو محارف تحكم أو encoded slash/backslash بيخليها تتفسّر كـ host.
 * بنرجّع `pathname + search + hash` بس — من غير scheme ولا origin.
 */
const FALLBACK = "/";
const PROBE_ORIGIN = "https://kalimny.invalid";

/** محارف التحكم (0x00–0x1F و 0x7F) والـ backslash (0x5C) ممنوعة. */
function hasForbiddenChar(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f || code === 0x5c) return true;
  }
  return false;
}

export function safeNextPath(
  value: string | null | undefined,
  fallback: string = FALLBACK,
): string {
  if (typeof value !== "string" || value.length === 0) return fallback;

  const candidate = value.trim();
  if (!candidate.startsWith("/") || candidate.startsWith("//")) {
    return fallback;
  }
  if (hasForbiddenChar(candidate)) return fallback;

  // فكّ التشفير عشان ما تفوتش حاجة زي /%2f%2fevil.com أو /%5Cevil.com
  let decoded: string;
  try {
    decoded = decodeURIComponent(candidate);
  } catch {
    return fallback;
  }
  if (decoded.startsWith("//") || hasForbiddenChar(decoded)) return fallback;

  try {
    const url = new URL(candidate, PROBE_ORIGIN);
    if (url.origin !== PROBE_ORIGIN) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
