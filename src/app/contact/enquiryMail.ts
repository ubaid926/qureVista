const subject = "New Website Enquiry – Qure Vista";

function validEmail(value: string) {
  return value.length <= 254 && /^[a-z0-9_+%'-]+(?:\.[a-z0-9_+%'-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(value);
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function renderEmail(fields: string[][]) {
  const rows = fields.map(([label, value]) => `
    <tr><td style="padding:16px 24px;border-bottom:1px solid #e2e8f0">
      <div style="font-size:12px;font-weight:bold;color:#326bc6;text-transform:uppercase;letter-spacing:1px">${label}</div>
      <div style="margin-top:6px;line-height:1.6;overflow-wrap:anywhere">${escapeHtml(value).replace(/\r?\n/g, "<br>")}</div>
    </td></tr>`).join("");

  return `<!doctype html><html lang="en"><body style="margin:0;background:#f1f5f9;padding:24px 10px">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" align="center"
      style="max-width:600px;background:white;color:#081437;font:16px Arial,sans-serif;margin:auto">
      <tr><td style="background:#081437;border-top:5px solid #4f8ef7;padding:24px;color:white">
        <strong style="color:#8bb3ff;letter-spacing:2px">QURE VISTA</strong>
        <h1 style="font-size:26px;margin:10px 0 0">New website enquiry</h1>
      </td></tr>
      ${rows}
      <tr><td style="padding:20px 24px;font-size:14px;color:#475569">Reply to this email to contact the enquirer directly.</td></tr>
    </table></body></html>`;
}

export async function notifyEnquiry(form: FormData, services: string[]) {
  if (!(form instanceof FormData)) return "invalid";
  function field(key: string) {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  }

  const name = field("name");
  const email = field("email");
  const service = field("service");
  const details = field("details");
  const id = field("submissionId");
  const time = Number(field("submittedAt"));
  // Keep retries byte-identical for the provider's idempotency check.
  if (!name || name.length > 100 || /[\r\n]/.test(name) || !validEmail(email) ||
      !details || details.length > 1200 || (service && !services.includes(service)) ||
      !/^[\da-f-]{36}$/i.test(id) || !Number.isSafeInteger(time) ||
      Math.abs(Date.now() - time) > 30 * 60_000) return "invalid";

  const token = process.env.RESEND_API_KEY?.trim();
  const from = process.env.ENQUIRY_FROM?.trim();
  const to = [...new Set(process.env.ENQUIRY_RECIPIENTS?.split(",").map(value => value.trim()))];
  if (!token || !from || !validEmail(from) || !to.length || !to.every(validEmail)) {
    return "unavailable";
  }

  const fields = [
    ["Full name", name],
    ["Email address", email],
    ...(service ? [["Selected service", service]] : []),
    ["Project details", details],
    ["Submission date and time", new Date(time).toUTCString()],
  ];
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `enquiry/${id}`,
      },
      body: JSON.stringify({
        from: `Qure Vista <${from}>`, to, reply_to: email, subject,
        html: renderEmail(fields),
        text: fields.map(([label, value]) => `${label}: ${value}`).join("\n\n"),
      }),
    });
    if (!response.ok) return "failed";
    const result = await response.json();
    return typeof result?.id === "string" && result.id.trim() ? "accepted" : "failed";
  } catch {
    return "failed";
  }
}
