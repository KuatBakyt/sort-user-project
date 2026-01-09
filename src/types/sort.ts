export type SortField = 'firstName' | 'birthDate';
export type SortOrder = 'asc' | 'desc';

export interface SortState {
  sortField?: SortField;
  sortOrder: SortOrder;
}
