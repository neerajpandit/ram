import apiClient from '../../utils/axois';
import { handleApiError } from '../../utils/apiError';
import { startLoading, stopLoading } from '../slices/loadingSlice';

// API to fetch users list
export const fetchStateList = (payload) => async (dispatch) => {
  dispatch(startLoading());
  try {
    const response = await apiClient.get(`/multi/get-state`, payload);
    dispatch(stopLoading());
    return response.data;
  } catch (error) {
    dispatch(stopLoading());
    return handleApiError(error);
  }
};

export const fetchDistrictList = (payload) => async (dispatch) => {
  dispatch(startLoading());
  try {
    // const response = await apiClient.get(`/multi/get-dist`, payload);
    const response = await apiClient.get('/multi/get-dist', {
      params: payload,
    });
    dispatch(stopLoading());
    return response.data;
  } catch (error) {
    dispatch(stopLoading());
    return handleApiError(error);
  }
};
