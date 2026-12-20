import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import { startLoading, stopLoading } from '../slices/loadingSlice';

// API to fetch dashboard data
export const fetchDashboard1 = (payload) => async (dispatch) => {
  dispatch(startLoading());
  try {
    const response = await apiClient.get(`/dashboard/count`);
    dispatch(stopLoading());
    return response.data;
  } catch (error) {
    dispatch(stopLoading());
    return handleApiError(error);
  }
};

export const fetchDashboard = () => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.get('/dashboard/member');
    return response.data;
  } catch (error) {
    return handleApiError(error);
  } finally {
    dispatch(stopLoading());
  }
};
