import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import { startLoading, stopLoading } from '../slices/loadingSlice';

export const fetchEventList =
  (params = {}) =>
  async (dispatch) => {
    dispatch(startLoading());

    try {
      const response = await apiClient.get('/events', { params });
      return response.data;
    } catch (error) {
      console.error('Fetch event list error:', error);
      handleApiError(error);
      throw error;
    } finally {
      dispatch(stopLoading());
    }
  };

export const createEvent = (payload) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.post('/events', payload);
    return response.data;
  } catch (error) {
    console.error('Create event error:', error);
    handleApiError(error);
    throw error;
  } finally {
    dispatch(stopLoading());
  }
};

export const updateEvent = (id, payload) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.patch(`/events/${id}`, payload);
    return response.data;
  } catch (error) {
    console.error('Update event error:', error);
    handleApiError(error);
    throw error;
  } finally {
    dispatch(stopLoading());
  }
};

// Public website: Fetch published events
export const fetchPublicEventList =
  (params = {}) =>
  async (dispatch) => {
    dispatch(startLoading());

    try {
      const response = await apiClient.get('/events/public', {
        params,
      });

      return response.data;
    } catch (error) {
      console.error('Fetch public event list error:', error);
      handleApiError(error);
      throw error;
    } finally {
      dispatch(stopLoading());
    }
  };
