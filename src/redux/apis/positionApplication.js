import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import { startLoading, stopLoading } from '../slices/loadingSlice';

// Apply for a designation / position
export const applyForPosition = (payload) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.post(
      '/position-applications/apply',
      payload
    );

    return response.data;
  } catch (error) {
    return handleApiError(error);
  } finally {
    dispatch(stopLoading());
  }
};

// Fetch logged-in member's applications
export const fetchMyPositionApplications =
  (params = {}) =>
  async (dispatch) => {
    dispatch(startLoading());

    try {
      const response = await apiClient.get(
        '/position-applications/my-applications',
        { params }
      );

      return response.data;
    } catch (error) {
      return handleApiError(error);
    } finally {
      dispatch(stopLoading());
    }
  };

// Fetch single application details
export const fetchPositionApplicationById =
  (applicationId) => async (dispatch) => {
    dispatch(startLoading());

    try {
      const response = await apiClient.get(
        `/position-applications/${applicationId}`
      );

      return response.data;
    } catch (error) {
      return handleApiError(error);
    } finally {
      dispatch(stopLoading());
    }
  };
