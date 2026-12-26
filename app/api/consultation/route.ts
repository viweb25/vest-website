import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getLocalizedApiMessage, resolveRequestLanguage } from '@/lib/apiLocale';

interface ConsultationRequestBody {
  name?: string;
  companyName?: string;
  email?: string;
  phoneCountryCode?: string;
  phone?: string;
  designation?: string;
  location?: string;
  requirements?: string;
  productId?: string;
  productName?: string;
  productType?: string;
  productCategory?: string;
  productDescription?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  const lang = resolveRequestLanguage(request);
  try {
    const body = (await request.json()) as ConsultationRequestBody;

    const name = body.name?.trim() || '';
    const companyName = body.companyName?.trim() || '';
    const email = body.email?.trim() || '';
    const phoneCountryCode = body.phoneCountryCode?.trim() || '+91';
    const phone = body.phone?.trim() || '';
    const designation = body.designation?.trim() || 'Not specified';
    const location = body.location?.trim() || 'Not specified';
    const requirements = body.requirements?.trim() || 'No additional technical notes provided.';
    const productId = body.productId?.trim() || '';
    const productName = body.productName?.trim() || 'Technical Product';
    const productType = body.productType?.trim() || '';
    const productCategory = body.productCategory?.trim() || '';
    const productDescription = body.productDescription?.trim() || '';

    if (!name || !companyName || !email || !phone) {
      return NextResponse.json(
        { success: false, language: lang, error: getLocalizedApiMessage('required_contact_fields', lang) },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { success: false, language: lang, error: getLocalizedApiMessage('invalid_email', lang) },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 6 || digitsOnly.length > 15) {
      return NextResponse.json(
        { success: false, language: lang, error: getLocalizedApiMessage('invalid_phone', lang) },
        { status: 400 }
      );
    }

    const fullPhone = `${phoneCountryCode} ${phone}`;
    const referenceId = `VST-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const hasMailConfig = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

    if (hasMailConfig) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        // TODO: Confirm production recipient email (flag sbchandran1412@gmail.com vs admin@vestinnovations.com)
        to: process.env.CONSULTATION_TO_EMAIL || 'sbchandran1412@gmail.com',
        replyTo: email,
        subject: `[${referenceId}] Technical Consultation: ${productName} — ${companyName}`,
        text: [
          `Reference ID: ${referenceId}`,
          `Selected Product: ${productName}${productType ? ` (${productType})` : ''}`,
          `Category: ${productCategory || 'N/A'}`,
          `Product Description: ${productDescription || 'N/A'}`,
          '',
          `Name: ${name}`,
          `Company Name: ${companyName}`,
          `Designation: ${designation}`,
          `Email: ${email}`,
          `Phone: ${fullPhone}`,
          `Location: ${location}`,
          '',
          'Technical Requirements & Notes:',
          requirements,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #0B2340; padding: 24px; max-width: 640px;">
            <p style="font-size: 12px; font-weight: bold; letter-spacing: 1px; color: #E7651A; text-transform: uppercase; margin: 0 0 8px;">
              Technical Consultation Request · ${escapeHtml(referenceId)}
            </p>
            <h2 style="margin: 0 0 16px; font-size: 22px;">${escapeHtml(productName)}</h2>
            <div style="background: #F4F6F9; border-left: 4px solid #E7651A; padding: 12px 16px; margin-bottom: 20px;">
              <div style="font-size: 12px; font-weight: bold; color: #536578; margin-bottom: 4px;">
                ${escapeHtml(productCategory)}${productType ? ` · ${escapeHtml(productType)}` : ''}
              </div>
              <div style="font-size: 13px; color: #0B2340; line-height: 1.5;">
                ${escapeHtml(productDescription || 'N/A')}
              </div>
            </div>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; font-weight: bold; width: 170px;">Name:</td><td>${escapeHtml(name)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Company:</td><td>${escapeHtml(companyName)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Designation:</td><td>${escapeHtml(designation)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${escapeHtml(email)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${escapeHtml(fullPhone)}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Location:</td><td>${escapeHtml(location)}</td></tr>
            </table>
            <div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid #E2E8F0;">
              <p style="margin: 0 0 6px; font-weight: bold; font-size: 13px;">Technical Requirements &amp; Notes:</p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(requirements)}</p>
            </div>
          </div>
        `,
      });
    } else {
      console.info('[Consultation Request Recorded]', {
        referenceId,
        productId,
        productName,
        name,
        companyName,
        email,
        phone: fullPhone,
      });
    }

    return NextResponse.json(
      {
        success: true,
        language: lang,
        referenceId,
        delivery: hasMailConfig ? 'email' : 'recorded',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing technical consultation request:', error);
    return NextResponse.json(
      { success: false, language: lang, error: getLocalizedApiMessage('consultation_failed', lang) },
      { status: 500 }
    );
  }
}
