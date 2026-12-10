/**
 * Gaurikrit Bio Products — contact form API.
 * Port of api/contact.php.
 *
 * POST only. Returns JSON. Server-side validated. Sends via SMTP.
 *
 * Truthful success/failure:
 *   - If SMTP delivery succeeds -> 201 success.
 *   - If SMTP fails but the DB save succeeds -> 200 success-with-caveat.
 *   - If both fail -> 500 with an actionable error message.
 *
 * NO response-time promises. NO logs ever include SMTP passwords.
 */
import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { INTEREST_OPTIONS } from '@/lib/data';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { cleanText, escapeHtml, isValidEmail, readMailConfig, saveEnquiry, sendEmail } from '@/lib/mailer';

export const runtime = 'nodejs';

function json(data: object, status: number) {
  return NextResponse.json(data, {
    status,
    headers: { 'X-Content-Type-Options': 'nosniff' },
  });
}

export async function POST(request: NextRequest) {
  // Rate limit: 5 submissions per minute per client IP.
  if (!rateLimit(`contact_${clientIp(request.headers)}`)) {
    return json({ success: false, error: 'Too many requests. Please wait a minute and try again.' }, 429);
  }

  const form = await request.formData();

  // CSRF — double-submit cookie: the page renders the cookie value into the
  // hidden field; the submitted token must match the cookie value.
  const csrf = String(form.get('csrf_token') ?? '');
  const cookieToken = request.cookies.get('gk_csrf')?.value ?? '';
  const a = Buffer.from(csrf);
  const b = Buffer.from(cookieToken);
  if (csrf.length !== cookieToken.length || csrf.length === 0 || !timingSafeEqual(a, b)) {
    return json({ success: false, error: 'Invalid session. Please refresh the page and try again.' }, 403);
  }

  // Honeypot — if the hidden `company` field is filled, this is a bot.
  // Return a generic success toast so the bot operator can't tell the
  // submission was discarded.
  if (String(form.get('company') ?? '') !== '') {
    return json({ success: true, message: 'Thank you. Your enquiry has been sent.' }, 200);
  }

  // Validate.
  const name = cleanText(String(form.get('name') ?? ''), 80);
  const email = cleanText(String(form.get('email') ?? ''), 254);
  const phone = cleanText(String(form.get('phone') ?? ''), 20);
  const interest = cleanText(String(form.get('interest') ?? ''), 30);
  const message = cleanText(String(form.get('message') ?? ''), 2000);

  const errors: Record<string, string> = {};
  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (phone !== '' && !/^[+0-9\s-]+$/.test(phone)) {
    errors.phone = 'Phone can only contain digits, spaces, + and -.';
  }

  // Interest must be one of the canonical values from INTEREST_OPTIONS.
  if (interest === '') {
    errors.interest = 'Please choose what your enquiry is about.';
  } else if (!(interest in INTEREST_OPTIONS)) {
    errors.interest = 'Please choose a valid interest option.';
  }

  if (message.length < 10) {
    errors.message = 'Please tell us a bit more (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return json({ success: false, error: 'Please review the form and try again.', fields: errors }, 400);
  }

  const interestLabel = INTEREST_OPTIONS[interest] ?? interest;
  const ip = clientIp(request.headers);
  const time = new Date().toISOString().slice(0, 19).replace('T', ' ');

  // Compose email bodies (identical to the previous PHP build).
  const htmlBody = `<html><body style='font-family: sans-serif; color: #1a1a1a;'>\n`
    + `<h2>New contact enquiry</h2>\n`
    + `<table cellpadding='8' cellspacing='0' border='0'>\n`
    + `<tr><td><strong>Name:</strong></td><td>${escapeHtml(name)}</td></tr>\n`
    + `<tr><td><strong>Email:</strong></td><td>${escapeHtml(email)}</td></tr>\n`
    + `<tr><td><strong>Phone:</strong></td><td>${escapeHtml(phone)}</td></tr>\n`
    + `<tr><td><strong>Interest:</strong></td><td>${escapeHtml(interestLabel)}</td></tr>\n`
    + `<tr><td><strong>Message:</strong></td><td>${escapeHtml(message).replace(/\n/g, '<br />')}</td></tr>\n`
    + `<tr><td><strong>IP:</strong></td><td>${escapeHtml(ip)}</td></tr>\n`
    + `<tr><td><strong>Time:</strong></td><td>${escapeHtml(time)}</td></tr>\n`
    + `</table>\n`
    + `</body></html>`;

  const textBody = `New contact enquiry\n\n`
    + `Name: ${name}\n`
    + `Email: ${email}\n`
    + `Phone: ${phone}\n`
    + `Interest: ${interestLabel}\n`
    + `Message: ${message}\n`
    + `IP: ${ip}\n`
    + `Time: ${time}`;

  const config = readMailConfig();
  const mailSent = await sendEmail(config.mailTo, `Contact enquiry: ${name}`, htmlBody, textBody, config);

  // Optional DB storage.
  const dbSaved = await saveEnquiry('contact_enquiries', {
    name, email, phone, interest: interestLabel, message, ip,
  });

  // ---- Truthful response ----
  if (mailSent) {
    return json({ success: true, message: 'Thank you. Your enquiry has been sent.' }, 201);
  }
  if (dbSaved) {
    return json(
      { success: true, message: 'Your enquiry was saved. If your request is urgent, please contact Gaurikrit directly by phone or email.' },
      200,
    );
  }
  return json(
    { success: false, error: 'We could not submit your enquiry right now. Please contact Gaurikrit directly by phone or email.' },
    500,
  );
}

// All other methods are not allowed.
export async function GET() {
  return json({ success: false, error: 'Method not allowed' }, 405);
}
