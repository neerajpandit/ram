import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, useMemo } from 'react';
import { useSelector } from 'react-redux';
import Cookies from 'js-cookie';
import SuperAdminDashboard from '../pages/superadmin/DashboardPage';
import PrakoshthListPage from '../pages/superadmin/PrakoshthListPage';
import MemberListPage from '../pages/superadmin/MemberListPage';
import MemberDetailsPage from '../pages/superadmin/components/MemberDetailsPage';
import LandingPage from '../pages/user/LandingPage';
import JoinMemberForm from '../pages/user/JoinMemberForm';
import UnderDevelopment from '../pages/underDevelopment/UnderDevelopment';
// Lazy load the components
const PublicOutlet = lazy(() => import('./PublicOutlet'));
const PrivateOutlet = lazy(() => import('./PrivateOutlet'));
const HomePage = lazy(() => import('../pages/home/HomePage'));
const LoginPage = lazy(() => import('../pages/login/LoginPage'));
const ResetPassword = lazy(() => import('../components/ResetPassword'));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));
const NotFoundPage = lazy(() => import('../pages/notFound/NotFoundPage'));

const RouterComponent = () => {
  const { userRole: reduxRole } = useSelector(
    (state) => state.userDetailsSlice.details
  );
  // If redux role is empty, try cookies
  const cookieRole = Cookies.get('userRole');
  const userRole = reduxRole || cookieRole;

  const DashboardRoute = () => {
    if (userRole === 0) {
      return <UnderDevelopment />;
      // return <SuperAdminDashboard />;
    }
    //  else if (userRole === '1') {
    //   return <EntityDashboardPage />;
    // } else if (userRole === '2') {
    //   return <InstituteDashboardPage />;
    // }

    // return <StudentDashboard />;
    return <UnderDevelopment />;
  };

  // useMemo to prevent re-creation of router object on every render
  const router = useMemo(() => {
    return createBrowserRouter([
      {
        path: '/',
        element: <Navigate to="/landingpage" replace />,
      },
      {
        path: '/home',
        element: <Navigate to="/landingpage" replace />,
      },
      {
        path: '/admin',
        element: <Navigate to="/login" replace />,
      },
      {
        path: '/join-as-member',
        element: <Navigate to="/join-as-member" replace />,
      },
      {
        path: '/landingpage',
        element: <PublicOutlet />,
        children: [
          {
            index: true,
            element: <LandingPage />,
          },
        ],
      },
      {
        path: '/join-as-member',
        element: <PublicOutlet />,
        children: [
          {
            index: true,
            element: <JoinMemberForm />,
          },
        ],
      },
      {
        path: '/login',
        element: <PublicOutlet />,
        children: [
          {
            index: true,
            element: <LoginPage />,
          },
        ],
      },
      {
        path: '/reset-password',
        element: <PublicOutlet />,
        children: [
          {
            index: true,
            element: <ResetPassword />,
          },
        ],
      },
      {
        path: '/',
        element: <PrivateOutlet />,
        children: [
          {
            element: <HomePage />,
            children: [
              {
                path: 'dashboard',
                element: <DashboardRoute />,
              },
              {
                path: '/prakoshth-list',
                element: <PrakoshthListPage />,
              },
              {
                path: '/member-list',
                element: <MemberListPage />,
              },
              {
                path: '/member/:id',
                element: <MemberDetailsPage />,
              },
            ],
          },
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ]);
  }, [userRole]); // Only recreate the router if userRole changes

  return router;
};

export default RouterComponent;
