import { isAxiosError } from "axios";

export interface FieldError {
  /** Dotted path without the "body"/"query" prefix, e.g. "contributor_emails.0" */
  field: string;
  message: string;
}

/** One error type for every failed request, whatever FastAPI returned. */
export class ApiError extends Error {
  readonly status: number;
  readonly fieldErrors: FieldError[];

  constructor(message: string, status: number, fieldErrors: FieldError[] = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }

  get isUnauthorized() {
    return this.status === 401;
  }

  get isForbidden() {
    return this.status === 403;
  }

  get isNotFound() {
    return this.status === 404;
  }

  get isNetworkError() {
    return this.status === 0;
  }
}

interface FastApiValidationIssue {
  loc: (string | number)[];
  msg: string;
}

function isValidationIssueList(detail: unknown): detail is FastApiValidationIssue[] {
  return (
    Array.isArray(detail) &&
    detail.every((d) => typeof d === "object" && d !== null && "loc" in d && "msg" in d)
  );
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (isAxiosError(error)) {
    if (!error.response) {
      return new ApiError(
        "We couldn't reach Wisho. Please check your connection and try again.",
        0,
      );
    }

    const { status, data } = error.response;
    const detail: unknown =
      typeof data === "object" && data !== null && "detail" in data
        ? data.detail
        : undefined;

    // 422: [{ loc: ["body", "name"], msg }]
    if (isValidationIssueList(detail)) {
      const fieldErrors = detail.map((issue) => ({
        field: issue.loc.filter((part) => part !== "body" && part !== "query").join("."),
        message: issue.msg.replace(/^Value error, /, ""),
      }));
      return new ApiError(
        fieldErrors[0]?.message ?? "Please check the form.",
        status,
        fieldErrors,
      );
    }

    if (typeof detail === "string") return new ApiError(detail, status);

    return new ApiError(defaultMessage(status), status);
  }

  return new ApiError("Something went wrong. Please try again.", -1);
}

function defaultMessage(status: number) {
  if (status === 401) return "Your session has ended. Please sign in again.";
  if (status === 403) return "You don't have permission to do that.";
  if (status === 404) return "We couldn't find what you were looking for.";
  if (status >= 500)
    return "Wisho is having trouble right now. Please try again shortly.";
  return "Something went wrong. Please try again.";
}
