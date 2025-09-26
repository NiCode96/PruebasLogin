import { google } from "googleapis";
import fs from "fs";
import readline from "readline";
import path from "path";

const CREDENTIALS_PATH = path.join(process.cwd(), "frontend", "src", "lib", "credentials.json");
const TOKEN_PATH = path.join(process.cwd(), "frontend", "src", "lib", "token.json");
const SCOPES = ["https://www.googleapis.com/auth/calendar"];

function getNewToken(oAuth2Client) {
  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
  });
  console.log("Autoriza esta app visitando esta URL:", authUrl);
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  rl.question("Pega el código de autorización aquí: ", (code) => {
    oAuth2Client.getToken(code).then(({ tokens }) => {
      oAuth2Client.setCredentials(tokens);
      fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens)); // <-- ESTA LÍNEA ES CLAVE
      console.log("Token guardado en", TOKEN_PATH);
      rl.close();
    });
  });
}

const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf8"));
const { client_secret, client_id, redirect_uris } = credentials.installed;
const oAuth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  redirect_uris[1] // Usa el redirect_uri correcto
);
getNewToken(oAuth2Client);