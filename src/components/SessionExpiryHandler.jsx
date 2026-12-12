import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { removeUserDetails } from '../redux/slices/userDetailsSlice';
import { persistor } from '../redux/store';

const SessionExpiryHandler = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    let handlingExpiry = false;

    const handleSessionExpired = async () => {
      if (handlingExpiry) return;

      handlingExpiry = true;

      try {
        dispatch(removeUserDetails());

        localStorage.clear();
        await persistor.purge();

        navigate('/login', { replace: true });
      } finally {
        handlingExpiry = false;
      }
    };

    window.addEventListener('auth:session-expired', handleSessionExpired);

    return () => {
      window.removeEventListener('auth:session-expired', handleSessionExpired);
    };
  }, [dispatch, navigate]);

  return null;
};

export default SessionExpiryHandler;
