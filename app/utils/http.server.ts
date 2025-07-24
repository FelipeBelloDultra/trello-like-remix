import type { SubmissionResult } from "@conform-to/react";

type ApiResponseSuccess<T> = {
  success: true;
  status: number;
  message: string;
  data: T;
};

type ApiResponseError = {
  success: false;
  status: number;
  message: string;
  submission?: SubmissionResult<string[]>;
};

export type ApiResponse<T> = ApiResponseSuccess<T> | ApiResponseError;

type ErrorResponse = Omit<ApiResponseError, "status" | "success">;

type SuccessResponse<T> = Omit<ApiResponseSuccess<T>, "status" | "success">;

export function created<T>(data: SuccessResponse<T>): Response {
  return Response.json({ ...data, status: 201, success: true }, { status: 201 });
}

export function ok<T>(data: SuccessResponse<T>): Response {
  return Response.json({ ...data, status: 200, success: true }, { status: 200 });
}

export function unprocessableEntity(data: ErrorResponse): Response {
  return Response.json({ ...data, status: 422, success: false }, { status: 422 });
}

export function badRequest(data: ErrorResponse): Response {
  return Response.json({ ...data, status: 400, success: false }, { status: 400 });
}

export function unauthorized(data: ErrorResponse): Response {
  return Response.json({ ...data, status: 401, success: false }, { status: 401 });
}

export function conflict(data: ErrorResponse): Response {
  return Response.json({ ...data, status: 409, success: false }, { status: 409 });
}

export function internalServerError(data: ErrorResponse): Response {
  return Response.json({ ...data, status: 500, success: false }, { status: 500 });
}
