'use server';

import { Resend } from 'resend';

const apiKey = process.env.RESEND_API_KEY?.trim();
const resend = apiKey ? new Resend(apiKey) : null;

const SENDER_EMAIL =
  process.env.RESEND_FROM_EMAIL?.trim() ||
  'PCHelperTeam <onboarding@resend.dev>';
const RECIPIENT_EMAIL =
  process.env.RESEND_TO_EMAIL?.trim() || 'info@pchelperteam.com';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ActionResult {
  success: boolean;
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getField(
  formData: FormData,
  key: string,
  maxLength = 500,
  singleLine = true
): string {
  const raw = formData.get(key);
  if (typeof raw !== 'string') return '';
  const normalized = singleLine ? raw.replace(/[\r\n]+/g, ' ') : raw;
  return normalized.trim().slice(0, maxLength);
}

export async function sendEmail(formData: FormData): Promise<ActionResult> {
  try {
    // Honeypot check: silently succeed for bots without sending email
    if (getField(formData, 'company_fax')) {
      return { success: true };
    }

    const name = getField(formData, 'name', 120);
    const email = getField(formData, 'email', 200);
    const phone = getField(formData, 'phone', 40);
    const website = getField(formData, 'website', 200);
    const rawService = getField(formData, 'service', 120);
    const service =
      !rawService || rawService === 'Select your Industry'
        ? 'General'
        : rawService;
    const message = getField(formData, 'message', 5000, false);

    if (!name) {
      return { success: false, error: 'Please enter your name.' };
    }
    if (!EMAIL_REGEX.test(email)) {
      return { success: false, error: 'Please enter a valid email address.' };
    }

    if (!resend) {
      return {
        success: false,
        error:
          'Email service is not configured yet (missing RESEND_API_KEY). Please call (310) 360-5060 or email info@pchelperteam.com.',
      };
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || 'Not provided');
    const safeWebsite = escapeHtml(website || 'Not provided');
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message || 'No message provided').replace(
      /\r?\n/g,
      '<br />'
    );

    const { error } = await resend.emails.send({
      from: SENDER_EMAIL,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New Inquiry: ${service} from ${name}`,
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; color: #171717; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #d1d5db; border-radius: 12px; overflow: hidden;">
          <div style="background: #c81e1e; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">New Website Inquiry</h2>
          </div>
          <div style="padding: 24px; background: #ffffff;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 120px; vertical-align: top;">Name:</td>
                <td style="padding: 8px 0;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Email:</td>
                <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #c81e1e;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Phone:</td>
                <td style="padding: 8px 0;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Website:</td>
                <td style="padding: 8px 0;">${safeWebsite}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Service:</td>
                <td style="padding: 8px 0;">${safeService}</td>
              </tr>
            </table>
            <div style="background: #f9fafb; border-left: 4px solid #c81e1e; padding: 12px 16px;">
              <p style="margin: 0 0 6px; font-weight: bold;">Message</p>
              <p style="margin: 0;">${safeMessage}</p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      return {
        success: false,
        error: error.message || 'Failed to send your message.',
      };
    }

    return { success: true };
  } catch (err) {
    const errorMessage =
      err instanceof Error
        ? err.message
        : 'An unexpected error occurred while sending your message.';
    return { success: false, error: errorMessage };
  }
}

export async function sendRecommendation(
  formData: FormData
): Promise<ActionResult> {
  try {
    if (getField(formData, 'company_fax')) {
      return { success: true };
    }

    const name = getField(formData, 'name', 120);
    const friendEmail = getField(formData, 'friend_email', 200);
    const message = getField(formData, 'message', 5000, false);

    if (!name) {
      return { success: false, error: 'Please enter your name.' };
    }
    if (!EMAIL_REGEX.test(friendEmail)) {
      return {
        success: false,
        error: 'Please enter a valid email address for your friend.',
      };
    }

    if (!resend) {
      return {
        success: false,
        error:
          'Email service is not configured yet (missing RESEND_API_KEY). Please call (310) 360-5060 or email info@pchelperteam.com.',
      };
    }

    const safeName = escapeHtml(name);
    const safeFriendEmail = escapeHtml(friendEmail);
    const safeMessage = escapeHtml(message || 'No message provided').replace(
      /\r?\n/g,
      '<br />'
    );

    const { error } = await resend.emails.send({
      from: SENDER_EMAIL,
      to: RECIPIENT_EMAIL,
      subject: `Website Referral: ${name} recommended PCHelperTeam`,
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; color: #171717; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #d1d5db; border-radius: 12px; overflow: hidden;">
          <div style="background: #c81e1e; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">New PCHelperTeam Referral</h2>
          </div>
          <div style="padding: 24px; background: #ffffff;">
            <p style="margin: 0 0 12px;"><strong>Recommended By:</strong> ${safeName}</p>
            <p style="margin: 0 0 16px;"><strong>Friend&apos;s Email:</strong> <a href="mailto:${safeFriendEmail}" style="color: #c81e1e;">${safeFriendEmail}</a></p>
            <div style="background: #f9fafb; border-left: 4px solid #c81e1e; padding: 12px 16px;">
              <p style="margin: 0 0 6px; font-weight: bold;">Message</p>
              <p style="margin: 0;">${safeMessage}</p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      return {
        success: false,
        error: error.message || 'Failed to send your recommendation.',
      };
    }

    return { success: true };
  } catch (err) {
    const errorMessage =
      err instanceof Error
        ? err.message
        : 'An unexpected error occurred while sending your recommendation.';
    return { success: false, error: errorMessage };
  }
}
