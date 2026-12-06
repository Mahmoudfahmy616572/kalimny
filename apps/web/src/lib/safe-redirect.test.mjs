import assert from "node:assert/strict";
import { test } from "node:test";

import { safeNextPath } from "./safe-redirect.ts";

test("يقبل المسارات المحلية ويحفظ الـ query والـ hash", () => {
  assert.equal(safeNextPath("/"), "/");
  assert.equal(safeNextPath("/dashboard"), "/dashboard");
  assert.equal(safeNextPath("/unit-summary?session=abc#top"), "/unit-summary?session=abc#top");
});

test("يرجّع Fallback للمدخلات الغايبة أو غير المسارية", () => {
  assert.equal(safeNextPath(null), "/");
  assert.equal(safeNextPath(undefined), "/");
  assert.equal(safeNextPath(""), "/");
  assert.equal(safeNextPath("   "), "/");
  assert.equal(safeNextPath("dashboard"), "/");
  assert.equal(safeNextPath("https://evil.com"), "/");
  assert.equal(safeNextPath("javascript:alert(1)"), "/");
});

test("يصدّ الـ open redirect الكلاسيكي", () => {
  // ده بالظبط اللي كان بيحصل: `${origin}@evil.com` → userinfo@evil.com
  assert.equal(safeNextPath("@evil.com"), "/");
  assert.equal(safeNextPath("//evil.com"), "/");
  assert.equal(safeNextPath("///evil.com"), "/");
  assert.equal(safeNextPath("  //evil.com  "), "/");
});

test("يصدّ الـ backslash والـ encoded bypasses", () => {
  assert.equal(safeNextPath("/\\evil.com"), "/");
  assert.equal(safeNextPath("/%5Cevil.com"), "/");
  assert.equal(safeNextPath("/%2f%2fevil.com"), "/");
  assert.equal(safeNextPath("/%2F%2Fevil.com"), "/");
});

test("يصدّ محارف التحكم", () => {
  assert.equal(safeNextPath(`/${String.fromCharCode(0)}evil`), "/");
  assert.equal(safeNextPath(`/${String.fromCharCode(10)}evil`), "/");
  assert.equal(safeNextPath(`/${String.fromCharCode(127)}evil`), "/");
});

test("يحترم الـ fallback المخصص", () => {
  assert.equal(safeNextPath(null, "/login"), "/login");
  assert.equal(safeNextPath("//evil.com", "/login"), "/login");
});
