export type GoogleSheetFormType = 'rsvp' | 'wish';

interface SubmitPayload {
  formType: GoogleSheetFormType;
  name: string;
  attending?: string;
  message?: string;
}

export async function submitToGoogleSheets(payload: SubmitPayload): Promise<void> {
  const scriptUrl = 'https://script.google.com/macros/s/AKfycbz4YaTOe7cdWtLJZT233LEtHG0_0M-SBkqfMnfXmuACYDoQbSDliE5uZRN-YjGqWFrJzg/exec';

  if (!scriptUrl) {
    throw new Error('Missing NEXT_PUBLIC_GOOGLE_SCRIPT_URL');
  }

  await fetch(scriptUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      ...payload,
      submittedAt: new Date().toISOString(),
      source: 'wedding-site',
    }),
  });
}
