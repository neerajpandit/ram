import Cookies from 'js-cookie';
import { handleApiError } from '../../utils/apiError';
import apiClient from '../../utils/axois';
import {
  removeUserDetails,
  updateUserDetails,
} from '../slices/userDetailsSlice';
import encryptData from '../../utils/encrypt';

// Login API
export const userLogin1 = (params) => async (dispatch) => {
  dispatch(removeUserDetails());
  try {
    const payload = {
      username: encryptData(params.username),
      password: encryptData(params.password),
      // username: params.username,
      // password: params.password,
      captchaInput: params.captchaInput,
      captchaToken: params.captchaToken,
    };
    const response = await apiClient.post('/users/admin/signin', payload, {
      headers: {
        skipAuth: true,
      },
    });

    const { data } = response;

    if (response.data.statusCode === 200) {
      Cookies.set('accessToken', data.data.accessToken, { expires: 1 });
      dispatch(
        updateUserDetails({
          username: data?.data?.username,
          name: data.data?.fullName,
          userId: data?.data?._id,
          userRole: data?.data.role,
          profileId: data.data?.profile?._id,
        })
      );
    }
    return data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const userLogin = (params) => async (dispatch) => {
  dispatch(removeUserDetails());

  try {
    const payload = {
      username: encryptData(params.username),
      password: encryptData(params.password),
      captchaInput: params.captchaInput,
      captchaToken: params.captchaToken,
    };

    const response = await apiClient.post('/users/admin/signin', payload, {
      headers: {
        skipAuth: true,
      },
      withCredentials: true,
    });

    const { data } = response;

    if (data.success && data.statusCode === 200) {
      dispatch(
        updateUserDetails({
          username: data.data?.username,
          name: data.data?.fullName,
          userId: data.data?._id,
          userRole: data.data?.role,
          profileId: data.data?.profile?._id,
        })
      );
    }

    return data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const userLogout = () => async (dispatch) => {
  try {
    const response = await apiClient.post(
      '/users/logout',
      {},
      {
        withCredentials: true,
      }
    );

    if (response.data.success) {
      dispatch(removeUserDetails());

      localStorage.clear();
      await persistor.purge();

      return response.data;
    }

    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const sendOTP = async ({ phoneNumber }) => {
  try {
    const response = await apiClient.post('/student/send-otp', {
      phoneNumber,
    });

    if (response.status === 200 && response.data.success) {
      return response.data;
    } else {
      throw new Error(response.data.message || 'Failed to send OTP');
    }
  } catch (error) {
    return handleApiError(error);
  }
};

export const verifyOTP = (params) => async (dispatch) => {
  try {
    const response = await apiClient.post('/student/verify-otp', {
      phoneNumber: params.phoneNumber,
      phoneOtp: params.phoneOtp,
    });

    if (response.data.success) {
      const { accessToken, email, phoneNumber, role, userId } =
        response.data.data;

      // Store token in cookies
      Cookies.set('accessToken', accessToken, { expires: 1 });

      // Update Redux store with user details
      dispatch(
        updateUserDetails({
          email,
          phoneNumber,
          userId,
          userRole: role,
        })
      );

      return response.data;
    } else {
      throw new Error(response.data.message || 'Failed to verify OTP');
    }
  } catch (error) {
    return handleApiError(error);
  }
};

// Change Password API
export const changePassword = (params) => async (dispatch) => {
  try {
    const payload = {
      currentPassword: encryptData(params.currentPassword),
      newPassword: encryptData(params.newPassword),
      confirmPassword: encryptData(params.confirmPassword),
    };
    const response = await apiClient.post('/users/change-password', payload);
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};
export const changePassword1 = (params) => async (dispatch) => {
  try {
    const timestamp = Date.now().toString();

    const payload = {
      oldPassword: encryptData(params.currentPassword),
      newPassword: encryptData(params.newPassword),
      confirmPassword: encryptData(params.confirmPassword),
      timestamp,
    };

    // Keep the property order consistent with backend JSON.stringify()
    // const payloadForHash = JSON.stringify({
    //   oldPassword: payload.oldPassword,
    //   newPassword: payload.newPassword,
    //   confirmPassword: payload.confirmPassword,
    //   timestamp: payload.timestamp,
    // });

    // payload.hashValues = generateHmac(payloadForHash);

    const response = await apiClient.post('/users/change-password', payload);

    return response.data;
  } catch (error) {
    console.log('Error in changePassword API:', error);
    return handleApiError(error);
  }
};

// Change Password API
export const resetPassword = (params) => async (dispatch) => {
  try {
    const payload = {
      token: params.token,
      newPassword: encryptData(params.newPassword),
    };
    const response = await apiClient.post('/pass/reset-password', payload);
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

// Send Reset password link API
export const sendLink = (payload) => async (dispatch) => {
  try {
    const response = await apiClient.post(
      '/pass/send-reset-password-link',
      payload
    );
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

// Captcha API
export const fetchCaptcha = async () => {
  try {
    const response = await apiClient.get(
      '/captcha/generate',
      { generate: 'captcha' },
      {
        headers: {
          skipAuth: true,
        },
      }
    );
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};
