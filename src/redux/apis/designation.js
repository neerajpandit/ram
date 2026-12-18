import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import { startLoading, stopLoading } from '../slices/loadingSlice';

// --------------------------------------------------
// Fetch All Designations
// GET /designations
// --------------------------------------------------

export const fetchDesignationList =
  (payload = {}) =>
  async (dispatch) => {
    dispatch(startLoading());

    try {
      const params = {};

      // Search
      if (payload.search?.trim()) {
        params.search = payload.search.trim();
      }

      // Filters
      if (payload.level) {
        params.level = payload.level;
      }

      if (payload.isActive !== undefined && payload.isActive !== '') {
        params.isActive = payload.isActive;
      }

      // Pagination
      params.page = payload.page || 1;
      params.limit = payload.limit || 10;

      // Sorting
      if (payload.sortBy) {
        params.sortBy = payload.sortBy;
      }

      if (payload.sortOrder) {
        params.sortOrder = payload.sortOrder;
      }

      const response = await apiClient.get('/designations', { params });

      console.log('Designations API Response:', response.data);

      return response.data;
    } catch (error) {
      console.error(
        'Fetch Designations Error:',
        error.response?.data || error.message
      );

      return handleApiError(error);
    } finally {
      dispatch(stopLoading());
    }
  };

// --------------------------------------------------
// Fetch Designations By Level
// GET /designations/level/:level
// --------------------------------------------------

export const fetchDesignationsByLevel = (level) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.get(`/designations/level/${level}`);

    return response.data;
  } catch (error) {
    console.error(
      'Fetch Designations By Level Error:',
      error.response?.data || error.message
    );

    return handleApiError(error);
  } finally {
    dispatch(stopLoading());
  }
};

// --------------------------------------------------
// Fetch Designation Details
// GET /designations/:id
// Add this backend route if it does not exist yet.
// --------------------------------------------------

export const fetchDesignationDetails = (id) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.get(`/designations/${id}`);

    return response.data;
  } catch (error) {
    console.error(
      'Fetch Designation Details Error:',
      error.response?.data || error.message
    );

    return handleApiError(error);
  } finally {
    dispatch(stopLoading());
  }
};

// --------------------------------------------------
// Add Designation
// POST /designations
// --------------------------------------------------

export const createDesignation = (formData) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.post('/designations', formData);

    return response.data;
  } catch (error) {
    console.error(
      'Add Designation Error:',
      error.response?.data || error.message
    );

    return handleApiError(error);
  } finally {
    dispatch(stopLoading());
  }
};

// --------------------------------------------------
// Update Designation
// PATCH /designations/:id
// --------------------------------------------------

export const updateDesignation =
  ({ id, ...formData }) =>
  async (dispatch) => {
    dispatch(startLoading());

    try {
      const response = await apiClient.patch(`/designations/${id}`, formData);

      return response.data;
    } catch (error) {
      console.error(
        'Update Designation Error:',
        error.response?.data || error.message
      );

      return handleApiError(error);
    } finally {
      dispatch(stopLoading());
    }
  };
