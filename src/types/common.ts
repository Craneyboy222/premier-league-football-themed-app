/* Common types */

/**
 * Represents the structure of an item in a dropdown list.
 */
export interface DropdownItem {
  value: string | number;
  label: string;
}

/**
 * Pagination details for API responses.
 */
export interface Pagination {
  page: number;
  pageSize: number;
  totalPages: number;
  totalRecords: number;
}