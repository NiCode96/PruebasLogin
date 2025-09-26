// frontend/src/lib/googleClient.js
import { google } from "googleapis";
import path from "path";

const SCOPES = ["https://www.googleapis.com/auth/calendar"];

const auth = new google.auth.GoogleAuth({
  keyFile: path.join(process.cwd(), "src/lib/credentials.json"),
  scopes: SCOPES,
});

export const calendar = google.calendar({ version: "v3", auth });


