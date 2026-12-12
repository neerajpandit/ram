import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import { startLoading, stopLoading } from '../slices/loadingSlice';

export const fetchMemberList =
  (payload = {}) =>
  async (dispatch) => {
    dispatch(startLoading());

    try {
      const params = {};

      // Only send non-empty filters
      if (payload.state) params.state = payload.state;
      if (payload.district) params.district = payload.district;
      if (payload.prakoshth) params.prakoshth = payload.prakoshth;

      // Pagination
      params.page = payload.page || 1;
      params.limit = payload.limit || 10;

      const response = await apiClient.get('member', { params });

      console.log('Members API Response:', response.data);

      return response.data;
    } catch (error) {
      console.error(
        'Fetch Members Error:',
        error.response?.data || error.message
      );

      throw error;
    } finally {
      dispatch(stopLoading());
    }
  };

export const fetchMemberDetails = (id) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.get(`/member/${id}`);

    dispatch(stopLoading());

    return response.data;
  } catch (error) {
    dispatch(stopLoading());

    return {
      success: false,
      message: error?.response?.data?.message || 'Failed to fetch member',
    };
  }
};

export const addMember = (formData) => async (dispatch) => {
  dispatch(startLoading());
  try {
    const result = await apiClient.post('/member', formData, {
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

export const downloadMemberForm = (memberId) => async (dispatch) => {
  dispatch(startLoading());
  try {
    const response = await apiClient.get(
      `member/member-form/${memberId}`,
      { responseType: 'blob' } // important for PDF download
    );

    // Create a Blob URL and trigger download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'member-form.pdf');
    document.body.appendChild(link);
    link.click();
    link.remove();

    dispatch(stopLoading());
    return { success: true };
  } catch (error) {
    console.error('Download failed', error);
    dispatch(stopLoading());
    return { success: false, error: error.response?.data || 'Download failed' };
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
