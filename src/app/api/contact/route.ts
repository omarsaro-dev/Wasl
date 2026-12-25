import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  businessName?: string;
  email?: string;
  service?: string;
  message?: string;
  lang?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_REQUEST" },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body) ||
      [body.fullName, body.businessName, body.email, body.service, body.message]
        .some((value) => value != null && typeof value !== "string")) {
    return NextResponse.json({ ok: false, code: "INVALID_REQUEST" }, { status: 400 });
  }

  const fullName = (body.fullName ?? "").trim();
  const businessName = (body.businessName ?? "").trim();
  const email = (body.email ?? "").trim();
  const service = (body.service ?? "").trim();
  const message = (body.message ?? "").trim();

  if (fullName.length < 2) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", field: "fullName" },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", field: "email" },
      { status: 400 }
    );
  }

  if (!service) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", field: "service" },
      { status: 400 }
    );
  }

  if (message.length < 15) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", field: "message" },
      { status: 400 }
    );
  }

  const payload = {
    source: "wasl-website",
    fullName,
    businessName,
    email,
    service,
    message,
    lang: body.lang === "ar" ? "ar" : "en",
    submittedAt: new Date().toISOString(),
  };

  // 1. n8n Webhook integration (primary)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      const webhookSecret = process.env.CONTACT_WEBHOOK_SECRET?.trim();
      if (webhookSecret) {
        headers["x-wasl-webhook-secret"] = webhookSecret;
      }

      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10_000),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          { ok: false, code: "DELIVERY_FAILED" },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "delivered" });
    } catch {
      return NextResponse.json(
        { ok: false, code: "DELIVERY_FAILED" },
        { status: 502 }
      );
    }
  }

  // 2. Optional Resend API email integration
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    try {
      const toEmail =
        process.env.CONTACT_TO_EMAIL || "waslagency.eg@gmail.com";
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL ||
        "Wasl AI <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Wasl AI Inquiry] ${service} — ${fullName}`,
          text: [
            `Full Name: ${fullName}`,
            `Business Name: ${businessName || "Not provided"}`,
            `Email: ${email}`,
            `Service Needed: ${service}`,
            `Language: ${payload.lang}`,
            "",
            "Project Details:",
            message,
          ].join("\n"),
        }),
        signal: AbortSignal.timeout(10_000),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { ok: false, code: "DELIVERY_FAILED" },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "delivered" });
    } catch {
      return NextResponse.json(
        { ok: false, code: "DELIVERY_FAILED" },
        { status: 502 }
      );
    }
  }

  // 3. Honest fallback when no external webhook/email backend is configured
  return NextResponse.json(
    {
      ok: false,
      code: "BACKEND_NOT_CONFIGURED",
    },
    { status: 503 }
  );
}
