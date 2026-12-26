import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import { lazy, useMemo } from 'react';
import { useSelector } from 'react-redux';
import Cookies from 'js-cookie';

import PrakoshthListPage from '../pages/superadmin/PrakoshthListPage';
import MemberListPage from '../pages/superadmin/MemberListPage';
import MemberDetailsPage from '../pages/superadmin/components/MemberDetailsPage';

import LandingPage from '../pages/user/LandingPage';
import JoinMemberForm from '../pages/user/JoinMemberForm';
import ProfilePage from '../pages/user/ProfilePage';
import MembershipCard from '../pages/user/MembershipCard';
import SupportUs from '../pages/user/SupportUs';
import MediaGallery from '../pages/user/MediaGallery';
import EnventPage from '../pages/user/EventPage';
import EventListPage from '../pages/superadmin/EventListPage';
import DesignationPage from '../pages/superadmin/DesignationPage';
import AssignDesignationPage from '../pages/superadmin/AssignDesignationPage';
import UserDashboardPage from '../pages/user/UserDashboardPage';

import UnderDevelopment from '../pages/underDevelopment/UnderDevelopment';
import DesignationMemberList from '../pages/superadmin/DesignationMemberList';
import DesignationMemberDetails from '../pages/superadmin/DesignationMemberDetails';
import SuperAdminDashboard from '../pages/superadmin/DashboardPage';
import ApplyForPost from '../pages/user/ApplyForPost';
import VerifyMembershipPage from '../pages/user/VerifyMembershipPage';

// Lazy load components
const PublicOutlet = lazy(() => import('./PublicOutlet'));
const PrivateOutlet = lazy(() => import('./PrivateOutlet'));

const HomePage = lazy(() => import('../pages/home/HomePage'));
const LoginPage = lazy(() => import('../pages/login/LoginPage'));
const ResetPassword = lazy(() => import('../components/ResetPassword'));
const NotFoundPage = lazy(() => import('../pages/notFound/NotFoundPage'));

const RouterComponent = () => {
  const { userRole: reduxRole } = useSelector(
    (state) => state.userDetailsSlice.details
  );

  // Get role from Redux or cookies
  const cookieRole = Cookies.get('userRole');
  const userRole = reduxRole ?? cookieRole;

  const DashboardRoute = () => {
    if (userRole === 0 || userRole === '0') {
      // return <UnderDevelopment />;
      return <SuperAdminDashboard />;
    }
    if (userRole === 1 || userRole === '1') {
      return <UnderDevelopment />;
      // return <AdminDashboard />;
    }
    if (userRole === 2 || userRole === '2') {
      return <UserDashboardPage />;
      // return <MemberDashboard />;
    }

    return <UnderDevelopment />;
  };

  const router = useMemo(() => {
    return createBrowserRouter([
      // Root redirects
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

      // Public landing page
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

      // Join as member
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

      // Support Us - Publicly accessible for everyone
      {
        path: '/support-us',
        element: <SupportUs />,
      },
      //media gallery
      {
        path: '/media-gallery',
        element: <MediaGallery />,
      },
      //events
      {
        path: '/events',
        element: <EnventPage />,
      },
      {
        path: '/verify-membership/:token',
        element: <VerifyMembershipPage />,
      },

      // Login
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

      // Reset Password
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

      // Private routes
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
                path: 'prakoshth-list',
                element: <PrakoshthListPage />,
              },
              {
                path: 'member-list',
                element: <MemberListPage />,
              },
              {
                path: 'member/:id',
                element: <MemberDetailsPage />,
              },
              {
                path: 'my-profile',
                element: <ProfilePage />,
              },
              {
                path: 'membership-card',
                element: <MembershipCard />,
              },
              {
                path: 'designation-list',
                element: <DesignationPage />,
              },
              {
                path: 'assign-designation',
                element: <AssignDesignationPage />,
              },
              {
                path: 'designation-member-list',
                element: <DesignationMemberList />,
              },
              {
                path: 'designation-member-list/:id',
                element: <DesignationMemberDetails />,
              },
              {
                path: '/event-list',
                element: <EventListPage />,
              },
              {
                path: '/user-dashboard',
                element: <UserDashboardPage />,
              },
              {
                path: '/apply-for-post',
                element: <ApplyForPost />,
              },
            ],
          },
        ],
      },

      // Not found
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ]);
  }, [userRole]);

  return <RouterProvider router={router} />;
};

export default RouterComponent;
