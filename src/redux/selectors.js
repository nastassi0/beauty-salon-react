import { createSelector } from 'reselect';

const selectStaffState = (state) => state.staff;

export const selectStaffList = createSelector(
  [selectStaffState],
  (staffState) => staffState.list || []
);

export const selectStaffLoading = createSelector(
  [selectStaffState],
  (staffState) => staffState.loading || false
);

export const selectStaffError = createSelector(
  [selectStaffState],
  (staffState) => staffState.error || null
);

// Пример сортированного списка
export const selectSortedStaff = createSelector(
  [selectStaffList],
  (list) => [...list].sort((a, b) => a.first_name.localeCompare(b.first_name))
);