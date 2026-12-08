'use server';

import { google } from 'googleapis';

export type ContactState = {
  status: 'idle' | 'success' | 'error';
  message: string;
};

export async function submitContact(
  _previousState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const fullName = formData.get('full-name');
  const email = formData.get('email');
  const subject = formData.get('subject');
  const message = formData.get('message');

  if (
    typeof fullName !== 'string' ||
    typeof email !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string'
  ) {
    return { status: 'error', message: 'Please complete all fields.' };
  }

  const name = fullName.trim();
  const senderEmail = email.trim();
  const title = subject.trim();
  const body = message.trim();

  if (
    !name || name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail) ||
    senderEmail.length > 254 ||
    !title || title.length > 200 ||
    body.length < 10 || body.length > 2000
  ) {
    return {
      status: 'error',
      message: 'Please check your details and try again.'
    };
  }

  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

  if (!clientEmail || !privateKey || !spreadsheetId) {
    console.error('Contact form: Google Sheets configuration is missing.');
    return {
      status: 'error',
      message: 'The form is temporarily unavailable.'
    };
  }

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Contacts!A:E',
      valueInputOption: 'RAW',
      requestBody: {
        values: [[new Date().toISOString(), name, senderEmail, title, body]],
      },
    });

    return { status: 'success', message: 'Your message was sent. Thank you!' };
  } catch {
    console.error('Contact form: Google Sheets submission failed.');
    return {
      status: 'error',
      message: 'Your message could not be sent. Please try again later.'
    };
  }
}
