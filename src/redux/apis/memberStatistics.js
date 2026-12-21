import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import { startLoading, stopLoading } from '../slices/loadingSlice';

export const fetchMemberStatistics = () => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.get('/member-statistics');
    return response.data;
  } catch (error) {
    console.error('Fetch member statistics error:', error);
    handleApiError(error);
    throw error;
  } finally {
    dispatch(stopLoading());
  }
};
