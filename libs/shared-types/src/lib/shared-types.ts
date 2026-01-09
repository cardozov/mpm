/**
 * Shared types and DTOs for MPM (Medical Personal Manager)
 */

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination DTO
export interface PaginationDto {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Paginated Response
export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationDto;
}
