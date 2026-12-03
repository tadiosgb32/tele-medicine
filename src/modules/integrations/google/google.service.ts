import { google } from "googleapis";
import { env } from "../../../config/env.js";
import { AppError } from "../../../shared/errors/app-error.js";
export class GoogleOAuthService {
  private client() {
    if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
      throw new AppError("Google OAuth credentials are not configured.", 503, "GOOGLE_OAUTH_NOT_CONFIGURED");
    }
    return new google.auth.OAuth2(env.GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_SECRET, env.GOOGLE_REDIRECT_URI);
  }
  getAuthorizationUrl(state: string) {
    return this.client().generateAuthUrl({
      access_type: "offline", prompt: "consent", state,
      scope: ["openid", "email", "profile", "https://www.googleapis.com/auth/calendar.events"]
    });
  }
}
