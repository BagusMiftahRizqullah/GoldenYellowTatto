import { google } from 'googleapis';

// Initialize the Google Calendar API client
// This expects environment variables for the service account credentials:
// GOOGLE_CLIENT_EMAIL and GOOGLE_PRIVATE_KEY
const getCalendarClient = () => {
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;

  if (!privateKey || !clientEmail) {
    throw new Error('Google Calendar credentials are not set in environment variables.');
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/calendar.events'],
  });

  return google.calendar({ version: 'v3', auth });
};

export interface CreateCalendarEventParams {
  artistEmail: string;
  artistCalendarId?: string; // Optional custom calendar ID, defaults to 'primary' or artistEmail
  customerEmail: string;
  customerName: string;
  startTime: Date;
  endTime: Date;
  details: {
    style?: string;
    placement?: string;
    referenceNotes?: string;
  };
}

export const createCalendarEvent = async ({
  artistEmail,
  artistCalendarId,
  customerEmail,
  customerName,
  startTime,
  endTime,
  details,
}: CreateCalendarEventParams) => {
  const calendar = getCalendarClient();
  
  // Format the description
  const description = `
Tattoo Session details:
- Style: ${details.style || 'N/A'}
- Placement: ${details.placement || 'N/A'}
- Notes: ${details.referenceNotes || 'None'}

Please ensure you bring any necessary references and arrive 10 minutes early.
  `.trim();

  // The event payload
  const event = {
    summary: `Tattoo Session: ${customerName} with Artist`,
    description,
    start: {
      dateTime: startTime.toISOString(),
      timeZone: 'Asia/Jakarta', // Configure your default timezone or pass dynamically
    },
    end: {
      dateTime: endTime.toISOString(),
      timeZone: 'Asia/Jakarta',
    },
    attendees: [
      { email: customerEmail },
      { email: artistEmail },
    ],
    // Reminders setup
    reminders: {
      useDefault: false,
      overrides: [
        { method: 'email', minutes: 24 * 60 },
        { method: 'popup', minutes: 60 },
      ],
    },
  };

  try {
    const calendarId = artistCalendarId || 'primary';
    const response = await calendar.events.insert({
      calendarId,
      requestBody: event,
      sendUpdates: 'all', // Send email to attendees
    });

    return {
      success: true,
      eventId: response.data.id,
      eventLink: response.data.htmlLink,
    };
  } catch (error) {
    console.error('Error creating Google Calendar event:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
};
