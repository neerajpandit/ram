import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import { startLoading, stopLoading } from '../slices/loadingSlice';

export const fetchPrakoshthList = (payload) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const query = new URLSearchParams(payload).toString();

    const response = await apiClient.get(`/prakoshth?${query}`);

    console.log('response EntityList', response);

    dispatch(stopLoading());

    return response.data;
  } catch (error) {
    dispatch(stopLoading());

    return {
      success: false,
      message: error?.response?.data?.message || 'Something went wrong',
    };
  }
};

//APi Add Entity
export const addPrakoshth = (formData) => async (dispatch) => {
  dispatch(startLoading());
  try {
    const result = await apiClient.post('/prakoshth', formData, {
      //   headers: {
      //     'Content-Type': 'multipart/form-data',
      //   },
    });
    dispatch(stopLoading());
    return result.data;
  } catch (error) {
    dispatch(stopLoading());
    return handleApiError(error);
  }
};

// API to Update Entity
export const updatePrakoshth = (formData) => async (dispatch) => {
  dispatch(startLoading());
  try {
    const result = await apiClient.post('/update-category', formData, {
      //   headers: {
      //     'Content-Type': 'multipart/form-data',
      //   },
    });
    dispatch(stopLoading());
    return result.data;
  } catch (error) {
    dispatch(stopLoading());
    return handleApiError(error);
  }
};
