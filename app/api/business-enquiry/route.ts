/**
 * Gaurikrit Bio Products — business enquiry API.
 * Port of api/business-enquiry.php.
 *
 * POST only. Returns JSON. Server-side validated. Sends via SMTP.
 *
 * Truthful success/failure:
 *   - If SMTP delivery succeeds -> 201 success.
 *   - If SMTP fails but the DB save succeeds -> 200 success-with-caveat.
 *   - If both fail -> 500 with an actionable error message.
 *
 * Fields: name, organisation, role, phone, email, city,
 *         interest (must be one of INTEREST_OPTIONS — V20 §59),
 *         wall_area + paint_format (optional, Eco-Paints interest only),
 *         approximate_requirement, message.
 *
 * NOTE: the current site has no page hosting the business form (the old
 * /for-business/ page was merged into /contact/), but the endpoint is
 * kept — as on the PHP site — for parity and any future embedding.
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
  if (!rateLimit(`business_${clientIp(request.headers)}`)) {
    return json({ success: false, error: 'Too many requests. Please wait a minute and try again.' }, 429);
  }

  const form = await request.formData();

  // CSRF — double-submit cookie (same contract as /api/contact).
  const csrf = String(form.get('csrf_token') ?? '');
  const cookieToken = request.cookies.get('gk_csrf')?.value ?? '';
  const a = Buffer.from(csrf);
  const b = Buffer.from(cookieToken);
  if (csrf.length !== cookieToken.length || csrf.length === 0 || !timingSafeEqual(a, b)) {
    return json({ success: false, error: 'Invalid session. Please refresh the page and try again.' }, 403);
  }

  // Honeypot — if the hidden `company` field is filled, this is a bot.
  if (String(form.get('company') ?? '') !== '') {
    return json({ success: true, message: 'Thank you. Your enquiry has been sent.' }, 200);
  }

  // Validate.
  const name = cleanText(String(form.get('name') ?? ''), 80);
  const organisation = cleanText(String(form.get('organisation') ?? ''), 120);
  const role = cleanText(String(form.get('role') ?? ''), 80);
  const phone = cleanText(String(form.get('phone') ?? ''), 20);
  const email = cleanText(String(form.get('email') ?? ''), 254);
  const city = cleanText(String(form.get('city') ?? ''), 80);
  // V20 §59: the canonical field is `interest` (slugs from INTEREST_OPTIONS).
  // Legacy `project_type` values are still accepted and mapped where possible.
  let interest = cleanText(String(form.get('interest') ?? ''), 50);
  let wallArea = cleanText(String(form.get('wall_area') ?? ''), 60);
  let paintFormat = cleanText(String(form.get('paint_format') ?? ''), 30);
  const approxReq = cleanText(String(form.get('approximate_requirement') ?? ''), 100);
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
  if (phone === '') {
    errors.phone = 'Please enter a phone number so Gaurikrit can reach you.';
  }
  if (message.length < 10) {
    errors.message = 'Please tell us a bit more about the project (at least 10 characters).';
  }

  // Interest must be one of the canonical INTEREST_OPTIONS keys (V20 §59).
  let interestLabel: string | undefined;
  if (interest === '') {
    interest = cleanText(String(form.get('project_type') ?? ''), 50); // legacy
  }
  if (interest === '') {
    errors.interest = 'Please choose an interest.';
  } else if (INTEREST_OPTIONS[interest] !== undefined) {
    interestLabel = INTEREST_OPTIONS[interest];
  } else if (Object.values(INTEREST_OPTIONS).includes(interest)) {
    interestLabel = interest; // legacy label value
  } else {
    errors.interest = 'Please choose a valid interest.';
  }

  // Paint-specific optional fields — only meaningful for paint interests.
  const paintInterests = ['eco-paints', 'prakritik-distemper', 'prakritik-emulsion', 'bulk-project'];
  const isPaintInterest = INTEREST_OPTIONS[interest] !== undefined && paintInterests.includes(interest);
  if (!isPaintInterest) {
    wallArea = '';
    paintFormat = '';
  } else if (paintFormat !== '' && !['distemper', 'emulsion'].includes(paintFormat)) {
    errors.paint_format = 'Please choose a valid paint format.';
  }

  if (Object.keys(errors).length > 0) {
    return json({ success: false, error: 'Please review the form and try again.', fields: errors }, 400);
  }

  const ip = clientIp(request.headers);
  const time = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const interestText = interestLabel ?? interest;

  // Compose email bodies (identical to the previous PHP build).
  const htmlBody = `<html><body style='font-family: sans-serif; color: #1a1a1a;'>\n`
    + `<h2>New business enquiry</h2>\n`
    + `<table cellpadding='8' cellspacing='0' border='0'>\n`
    + `<tr><td><strong>Name:</strong></td><td>${escapeHtml(name)}</td></tr>\n`
    + `<tr><td><strong>Organisation:</strong></td><td>${escapeHtml(organisation)}</td></tr>\n`
    + `<tr><td><strong>Role:</strong></td><td>${escapeHtml(role)}</td></tr>\n`
    + `<tr><td><strong>Phone:</strong></td><td>${escapeHtml(phone)}</td></tr>\n`
    + `<tr><td><strong>Email:</strong></td><td>${escapeHtml(email)}</td></tr>\n`
    + `<tr><td><strong>City:</strong></td><td>${escapeHtml(city)}</td></tr>\n`
    + `<tr><td><strong>Interest:</strong></td><td>${escapeHtml(interestText)}</td></tr>\n`
    + (wallArea !== '' ? `<tr><td><strong>Wall area:</strong></td><td>${escapeHtml(wallArea)}</td></tr>\n` : '')
    + (paintFormat !== '' ? `<tr><td><strong>Paint format:</strong></td><td>${escapeHtml(paintFormat.charAt(0).toUpperCase() + paintFormat.slice(1))}</td></tr>\n` : '')
    + `<tr><td><strong>Approximate requirement:</strong></td><td>${escapeHtml(approxReq)}</td></tr>\n`
    + `<tr><td><strong>Message:</strong></td><td>${escapeHtml(message).replace(/\n/g, '<br />')}</td></tr>\n`
    + `<tr><td><strong>IP:</strong></td><td>${escapeHtml(ip)}</td></tr>\n`
    + `<tr><td><strong>Time:</strong></td><td>${escapeHtml(time)}</td></tr>\n`
    + `</table>\n`
    + `</body></html>`;

  const textBody = `New business enquiry\n\n`
    + `Name: ${name}\n`
    + `Organisation: ${organisation}\n`
    + `Role: ${role}\n`
    + `Phone: ${phone}\n`
    + `Email: ${email}\n`
    + `City: ${city}\n`
    + `Interest: ${interestText}\n`
    + (wallArea !== '' ? `Wall area: ${wallArea}\n` : '')
    + (paintFormat !== '' ? `Paint format: ${paintFormat.charAt(0).toUpperCase() + paintFormat.slice(1)}\n` : '')
    + `Approximate requirement: ${approxReq}\n`
    + `Message: ${message}\n`
    + `IP: ${ip}\n`
    + `Time: ${time}`;

  const config = readMailConfig();
  const mailSent = await sendEmail(
    config.mailTo,
    `Business enquiry: ${organisation !== '' ? organisation : name}`,
    htmlBody,
    textBody,
    config,
  );

  // Optional DB storage (same table/columns as the PHP build).
  const dbSaved = await saveEnquiry('business_enquiries', {
    name,
    organisation,
    role,
    phone,
    email,
    city,
    project_type: interestText,
    approximate_requirement: approxReq,
    message,
    ip,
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
