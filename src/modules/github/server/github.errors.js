import { HttpError } from "@/shared/server/http-error";

// GitHub answered with an error status (401 = token revoked, 404 = not found, ...).
export class GithubApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Turns a failed GitHub call into an error the dashboard can show. Errors
// that aren't from GitHub are passed through unchanged.
export function toHttpError(error, { notFoundMessage } = {}) {
  if (error instanceof GithubApiError) {
    if (error.status === 401) return new HttpError(409, "GitHub access was revoked. Please reconnect GitHub.");
    if (error.status === 404 && notFoundMessage) return new HttpError(404, notFoundMessage);
  }
  return error;
}
