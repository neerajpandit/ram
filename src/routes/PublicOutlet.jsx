// import { Navigate, Outlet, useLocation } from 'react-router-dom';
// import Cookies from 'js-cookie';

// const PublicOutlet = () => {
//   const isAuthenticated = Cookies.get('accessToken');
//   const location = useLocation();

//   // Allow reset password page even if authenticated
//   const isResetPasswordRoute = location.pathname.startsWith('/reset-password');

//   return isAuthenticated && !isResetPasswordRoute ? (
//     <Navigate to="/dashboard" />
//   ) : (
//     <Outlet />
//   );
// };

// export default PublicOutlet;

import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PublicOutlet = () => {
  const user = useSelector((state) => state.userDetailsSlice.details);

  const location = useLocation();

  const isAuthenticated = Boolean(user?.userId);

  const isResetPasswordRoute = location.pathname.startsWith('/reset-password');

  return isAuthenticated && !isResetPasswordRoute ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Outlet />
  );
};

export default PublicOutlet;
