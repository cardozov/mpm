import { Response } from 'express';
import { ApiResponse } from '@mpm/shared-types';

/**
 * Send a successful API response
 */
export function sendSuccess<T>(
  res: Response,
  data: T,
  message?: string,
  statusCode: number = 200
): void {
  const response: ApiResponse<T> = {
    success: true,
    data,
    ...(message && { message }),
  };
  res.status(statusCode).json(response);
}

/**
 * Send an error API response
 */
export function sendError(
  res: Response,
  error: string,
  statusCode: number = 500
): void {
  const response: ApiResponse<never> = {
    success: false,
    error,
  };
  res.status(statusCode).json(response);
}
