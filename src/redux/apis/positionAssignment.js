import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import { startLoading, stopLoading } from '../slices/loadingSlice';

// Create a designation allotment
export const createPositionAssignment = (payload) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.post('/position-assignments', payload);

    return response.data;
  } catch (error) {
    console.error('Create designation allotment error:', error);
    handleApiError(error);
    throw error;
  } finally {
    dispatch(stopLoading());
  }
};

// Fetch designation allotment list
export const fetchPositionAssignmentList =
  (params = {}) =>
  async (dispatch) => {
    dispatch(startLoading());

    try {
      const response = await apiClient.get('/position-assignments', { params });

      return response.data;
    } catch (error) {
      console.error('Fetch designation allotment list error:', error);
      handleApiError(error);
      throw error;
    } finally {
      dispatch(stopLoading());
    }
  };

// Fetch one designation allotment
export const fetchPositionAssignmentDetails = (id) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.get(`/position-assignments/${id}`);

    return response.data;
  } catch (error) {
    console.error('Fetch designation allotment details error:', error);
    handleApiError(error);
    throw error;
  } finally {
    dispatch(stopLoading());
  }
};
