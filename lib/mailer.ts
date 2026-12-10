/**
 * Gaurikrit Bio Products — SMTP mailer + optional MySQL enquiry storage.
 *
 * Port of includes/mailer.php + the DB storage blocks in api/contact.php /
 * api/business-enquiry.php. Configuration comes from environment variables
 * (set them in Hostinger → Environment variables), mirroring the previous
 * untracked config.php:
 *
 *   SMTP_HOST, SMTP_PORT (587), SMTP_USERNAME, SMTP_PASSWORD,
 *   SMTP_ENCRYPTION (tls | ssl | none), MAIL_FROM, MAIL_FROM_NAME, MAIL_TO
 *   DB_HOST, DB_NAME, DB_USER, DB_PASS   (optional — leave unset to disable)
 *
 * Truthful results:
 *   - SMTP success            -> sendEmail returns true.
 *   - SMTP not configured/fails -> returns false (caller may still save to DB).
 *   - DB storage is optional and never blocks the response on its own.
 *
 * NO logs ever include SMTP passwords.
 */
import nodemailer from 'nodemailer';

export interface MailConfig {
  smtpHost: string;
  smtpPort: number;
  smtpUsername: string;
  smtpPassword: string;
  smtpEncryption: string;
  mailFrom: string;
  mailFromName: string;
  mailTo: string;
}

export function readMailConfig(): MailConfig {
  return {
    smtpHost: process.env.SMTP_HOST ?? '',
    smtpPort: Number(process.env.SMTP_PORT ?? 587) || 587,
    smtpUsername: process.env.SMTP_USERNAME ?? '',
    smtpPassword: process.env.SMTP_PASSWORD ?? '',
    smtpEncryption: process.env.SMTP_ENCRYPTION ?? 'tls',
    mailFrom: process.env.MAIL_FROM ?? '',
    mailFromName: process.env.MAIL_FROM_NAME ?? 'Gaurikrit Bio Products',
    mailTo: process.env.MAIL_TO ?? 'seva@gaurikrit.com',
  };
}

/**
 * Send an email using the configured SMTP credentials.
 * Returns false (never throws) when SMTP is not configured or delivery
 * fails, so callers can fall back to optional DB storage — same contract
 * as the previous PHP send_smtp_email().
 */
export async function sendEmail(
  to: string,
  subject: string,
  htmlBody: string,
  textBody: string,
  config: MailConfig,
): Promise<boolean> {
  if (!config.smtpHost) {
    console.error('[gaurikrit] SMTP not configured — email not sent');
    return false;
  }
  try {
    const encryption = config.smtpEncryption.toLowerCase();
    const transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: encryption === 'ssl',
      requireTLS: encryption === 'tls',
      auth: config.smtpUsername ? { user: config.smtpUsername, pass: config.smtpPassword } : undefined,
    });
    await transporter.sendMail({
      from: config.mailFrom
        ? { name: config.mailFromName, address: config.mailFrom }
        : config.mailFromName,
      to,
      subject,
      text: textBody,
      html: htmlBody,
    });
    return true;
  } catch (err) {
    // Only the error message — never credentials.
    console.error('[gaurikrit] SMTP error:', err instanceof Error ? err.message : String(err));
    return false;
  }
}

/** True when the optional MySQL storage is configured (DB_HOST set). */
export function dbConfigured(): boolean {
  return Boolean(process.env.DB_HOST);
}

export async function saveEnquiry(table: 'contact_enquiries' | 'business_enquiries', row: Record<string, string>): Promise<boolean> {
  if (!dbConfigured()) return false;
  try {
    // Lazy import so the dependency is only loaded when storage is enabled.
    const mysql = await import('mysql2/promise');
    const conn = await mysql.createConnection({
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
    });
    try {
      const keys = Object.keys(row);
      const placeholders = keys.map(() => '?').join(', ');
      await conn.execute(
        `INSERT INTO ${table} (${keys.join(', ')}, created_at)
         VALUES (${placeholders}, NOW())`,
        keys.map((k) => row[k]),
      );
      return true;
    } finally {
      await conn.end();
    }
  } catch (err) {
    // Log the message only — never a connection string with credentials.
    console.error(`[gaurikrit] ${table} DB error:`, err instanceof Error ? err.message : String(err));
    return false;
  }
}

/* ---------- Validation helpers (port of includes/helpers.php) ---------- */

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254 && email.includes('.');
}

/** Sanitize a text input (trim + strip tags + length cap). */
export function cleanText(value: string, max = 2000): string {
  return value.replace(/<[^>]*>/g, '').trim().slice(0, max);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
