import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const OWNER_EMAIL = process.env.OWNER_EMAIL || "your@email.com";
const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID; // optional

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // 1. Add to Resend Audience (contact list) if configured
    if (AUDIENCE_ID) {
      await resend.contacts.create({
        email: normalizedEmail,
        audienceId: AUDIENCE_ID,
        unsubscribed: false,
      });
    }

    // 2. Send welcome confirmation to the user
    await resend.emails.send({
      from: "ReviewBot <onboarding@resend.dev>", // swap for your domain once verified
      to: normalizedEmail,
      subject: "You're on the ReviewBot waitlist 🎉",
      html: welcomeEmailHtml(normalizedEmail),
    });

    // 3. Notify yourself of new signup
    await resend.emails.send({
      from: "ReviewBot Signups <onboarding@resend.dev>",
      to: OWNER_EMAIL,
      subject: `New waitlist signup: ${normalizedEmail}`,
      html: `<p>New signup: <strong>${normalizedEmail}</strong></p><p>Time: ${new Date().toUTCString()}</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Waitlist error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

function welcomeEmailHtml(email: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to ReviewBot</title>
</head>
<body style="margin:0;padding:0;background:#050508;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050508;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#0e0e15;border:1px solid rgba(255,255,255,0.06);border-radius:16px;overflow:hidden;max-width:560px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#7c3aed,#4c1d95);padding:36px 40px;text-align:center;">
              <table cellpadding="0" cellspacing="0" style="margin:0 auto;">
                <tr>
                  <td style="background:rgba(255,255,255,0.15);border-radius:10px;padding:8px 14px;">
                    <span style="color:#fff;font-size:18px;font-weight:700;letter-spacing:-0.5px;">★ ReviewBot</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h1 style="color:#f1f5f9;font-size:26px;font-weight:700;margin:0 0 12px;line-height:1.3;">
                You&apos;re on the list! 🎉
              </h1>
              <p style="color:#94a3b8;font-size:15px;line-height:1.7;margin:0 0 24px;">
                Thanks for signing up for <strong style="color:#a78bfa;">ReviewBot</strong>. We&apos;re putting the finishing touches on the product and you&apos;ll be one of the first to get access.
              </p>

              <!-- What to expect box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.2);border-radius:12px;margin-bottom:28px;">
                <tr>
                  <td style="padding:24px;">
                    <p style="color:#a78bfa;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;margin:0 0 12px;">What you&apos;re getting</p>
                    <table cellpadding="0" cellspacing="0">
                      ${[
                        "AI replies to every Google review in seconds",
                        "One-click publish directly to Google Business Profile",
                        "Daily email digest of new reviews + drafts",
                        "Auto-reply mode for 5-star reviews",
                        "Local SEO tracking dashboard",
                      ].map(item => `
                      <tr>
                        <td style="padding:4px 0;vertical-align:top;">
                          <span style="color:#7c3aed;font-size:14px;margin-right:10px;">✓</span>
                        </td>
                        <td style="padding:4px 0;">
                          <span style="color:#cbd5e1;font-size:14px;">${item}</span>
                        </td>
                      </tr>`).join("")}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- CTA -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="https://reviewbot.ai" style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#6d28d9);color:#fff;font-size:15px;font-weight:600;text-decoration:none;padding:14px 32px;border-radius:10px;letter-spacing:-0.2px;">
                      Visit ReviewBot →
                    </a>
                  </td>
                </tr>
              </table>

              <p style="color:#475569;font-size:13px;line-height:1.6;margin:28px 0 0;text-align:center;">
                We&apos;ll reach out to <strong style="color:#64748b;">${email}</strong> with early access details.<br/>
                Questions? Reply to this email — we read everything.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="border-top:1px solid rgba(255,255,255,0.05);padding:20px 40px;text-align:center;">
              <p style="color:#334155;font-size:12px;margin:0;">
                © ${new Date().getFullYear()} ReviewBot ·
                <a href="#" style="color:#475569;text-decoration:none;">Unsubscribe</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
