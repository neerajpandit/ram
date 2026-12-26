import apiClient from '../../utils/axois';
import { handleApiError } from '../../utils/apiError';
import { startLoading, stopLoading } from '../slices/loadingSlice';

export const currentUsers = (payload) => async (dispatch) => {
  dispatch(startLoading());
  try {
    const response = await apiClient.post(`/users/current-user`, payload);
    dispatch(stopLoading());
    return response.data;
  } catch (error) {
    dispatch(stopLoading());
    return handleApiError(error);
  }
};
// API to fetch users list
export const fetchUsers = (payload) => async (dispatch) => {
  dispatch(startLoading());
  try {
    const response = await apiClient.post(`/user/fetch-users`, payload);
    dispatch(stopLoading());
    return response.data;
  } catch (error) {
    dispatch(stopLoading());
    return handleApiError(error);
  }
};

// API to fetch level details
export const fetchLevelDetails = (payload) => async (dispatch) => {
  try {
    const response = await apiClient.post(`/user/fetch-level-details`, payload);
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

// API to fetch users list
export const updateCheckerDetails = (payload) => async (dispatch) => {
  try {
    const response = await apiClient.post(
      `/user/update-checker-details`,
      payload
    );
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

// API to fetch checkers total levels
export const fetchTotalLevels = (payload) => async (dispatch) => {
  try {
    const response = await apiClient.post(`/user/fetch-total-levels`, payload);
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

// API to add new user
export const newUser = (payload) => async (dispatch) => {
  try {
    const response = await apiClient.post(`/user/new-user`, payload);
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateCurrentUser =
  (id, payload, avatarFile = null) =>
  async (dispatch) => {
    dispatch(startLoading());

    try {
      let requestBody = payload;

      if (avatarFile instanceof File) {
        const formData = new FormData();
        formData.append('member', JSON.stringify(payload.member || {}));
        formData.append('user', JSON.stringify(payload.user || {}));
        formData.append('avatar', avatarFile, avatarFile.name);
        requestBody = formData;
      }

      const response = await apiClient.patch(`/member/${id}`, requestBody);
      return response.data;
    } catch (error) {
      console.error('Update member error:', error);
      handleApiError(error);
      throw error;
    } finally {
      dispatch(stopLoading());
    }
  };

export const updateUserByAdmin = (userId, payload) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const response = await apiClient.put(
      `/users/update-user/${userId}`,
      payload
    );

    dispatch(stopLoading());
    return response.data;
  } catch (error) {
    dispatch(stopLoading());
    return handleApiError(error);
  }
};

// Add Contact Enquiry
export const addGetInTouch = (formData) => async (dispatch) => {
  dispatch(startLoading());

  try {
    const result = await apiClient.post('/get-touch', formData);

    return result.data;
  } catch (error) {
    return handleApiError(error);
  } finally {
    dispatch(stopLoading());
  }
};
