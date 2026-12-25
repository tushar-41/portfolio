import { after } from "next/server";
import prisma from "@/lib/prismaClient";

const OWNER_EMAIL = process.env.CONTACT_EMAIL || "tusharkmr4126@gmail.com";
const MAX_PER_HOUR = 30; // across all visitors, so a bot cannot flood the inbox

const reply = (status, message) => Response.json({ ok: status < 400, message }, { status });

// Optional: also emails the message when RESEND_API_KEY is set.
async function notify({ email, message }) {
  if (!process.env.RESEND_API_KEY) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: OWNER_EMAIL,
        reply_to: email,
        subject: "New message from your portfolio",
        text: `From: ${email}\n\n${message}`,
      }),
    });
    if (!res.ok) console.error("Resend rejected the email:", res.status, await res.text());
  } catch (error) {
    console.error("Could not email the message:", error);
  }
}

// Public: the contact form.
export async function POST(request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  // Hidden field that only bots fill in. Pretend it worked.
  if (body?.website) return reply(201, "Message sent");
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return reply(400, "Please enter a valid email address.");
  if (!message) return reply(400, "Please write a message.");
  if (message.length > 2000) return reply(400, "Please keep it under 2000 characters.");

  try {
    const recent = await prisma.message.count({
      where: { created_at: { gte: new Date(Date.now() - 60 * 60 * 1000) } },
    });
    if (recent >= MAX_PER_HOUR)
      return reply(429, "Too many messages right now. Please email me instead.");
    await prisma.message.create({ data: { email, message } });
  } catch (error) {
    console.error("Could not save the message:", error);
    return reply(500, "Something went wrong. Please email me instead.");
  }

  after(() => notify({ email, message }));
  return reply(201, "Message sent");
}
