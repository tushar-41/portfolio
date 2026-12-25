import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Proves "this browser is the site owner". The cookie holds an expiry time
// signed with ENCRYPTIONKEY, so changing that key signs every browser out.
const COOKIE = "owner";
const DAYS = 30;

const same = (a, b) => {
  const digest = (text) => createHash("sha256").update(text).digest();
  return timingSafeEqual(digest(a), digest(b));
};
const sign = (expires) =>
  createHmac("sha256", process.env.ENCRYPTIONKEY).update(`owner:${expires}`).digest("hex");

export const isValidKey = (key) =>
  Boolean(process.env.ENCRYPTIONKEY) && same(key, process.env.ENCRYPTIONKEY);

export async function startSession() {
  const maxAge = DAYS * 24 * 60 * 60;
  const expires = Date.now() + maxAge * 1000;
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function isOwner() {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!process.env.ENCRYPTIONKEY || !expires || !signature) return false;
  return Number(expires) > Date.now() && same(signature, sign(expires));
}
