import { test } from "node:test";
import assert from "node:assert/strict";
import { notifyEnquiry } from "../src/app/contact/enquiryMail.ts";

const services = ["Logo & Branding"];
const testRecipients = process.env.ENQUIRY_RECIPIENTS || "tester@example.com";

function enquiry(overrides = {}) {
  const form = new FormData();
  const fields = {
    name: "Test Visitor", email: "visitor@example.com", service: services[0],
    details: "Dummy project\n<sample> & artwork", submissionId: crypto.randomUUID(),
    submittedAt: String(Date.now()), ...overrides,
  };
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  return form;
}

test("enquiry notifications with an isolated mail transport", async (t) => {
  const calls = [];
  let respond = () => Response.json({ id: "dummy-accepted" });
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push({ url, ...options });
    return respond();
  });
  process.env.ENQUIRY_RECIPIENTS = testRecipients;
  process.env.ENQUIRY_FROM = "studio@example.com";
  delete process.env.RESEND_API_KEY;
  assert.equal(await notifyEnquiry(enquiry(), services), "unavailable");
  process.env.RESEND_API_KEY = "dummy-token";
  for (const invalid of [
    { name: "  " }, { details: " " }, { details: "x".repeat(1201) },
    { email: "bad" }, { email: "visitor@example.com\r\nBcc: other@example.com" },
    { service: "unknown" }, { submittedAt: "invalid" }, { submissionId: "" },
  ]) {
    assert.equal(await notifyEnquiry(enquiry(invalid), services), "invalid");
  }
  assert.equal(calls.length, 0);
  const form = enquiry({ to: "ignored@example.com" });
  assert.equal(await notifyEnquiry(form, services), "accepted");
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  assert.equal(calls[0].headers.Authorization, "Bearer dummy-token");
  const message = JSON.parse(calls[0].body);
  assert.deepEqual(message.to, [testRecipients]);
  assert.equal(message.reply_to, "visitor@example.com");
  assert.equal(message.subject, "New Website Enquiry – Qure Vista");
  assert.match(message.html, /Test Visitor/);
  assert.match(message.html, /Logo &amp; Branding/);
  assert.match(message.html, /Dummy project<br>&lt;sample&gt; &amp; artwork/);
  assert.match(message.text, /Submission date and time: .*GMT/);
  await notifyEnquiry(form, services);
  assert.equal(calls[0].headers["Idempotency-Key"], calls[1].headers["Idempotency-Key"]);
  assert.equal(calls[0].body, calls[1].body);

  process.env.ENQUIRY_RECIPIENTS = "one@example.com, two@example.com, one@example.com";
  assert.equal(await notifyEnquiry(enquiry({ service: "" }), services), "accepted");
  const multiple = JSON.parse(calls[2].body);
  assert.deepEqual(multiple.to, ["one@example.com", "two@example.com"]);
  assert.doesNotMatch(multiple.html, /Selected service/);
  for (respond of [
    () => Response.json({ id: "unexpected" }, { status: 403 }),
    () => Response.json({}), () => new Response("invalid"),
    () => { throw new Error("network unavailable"); },
  ]) {
    assert.equal(await notifyEnquiry(enquiry(), services), "failed");
  }
});
