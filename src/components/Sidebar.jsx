import { useSelector } from 'react-redux';
import { useConstants } from '../i18n/useConstants';
import { useTranslation } from '../i18n/useTranslation';
import { NavLink } from 'react-router-dom';
import { FaAnglesLeft, FaAnglesRight, FaRegUser } from 'react-icons/fa6';
import { AiFillProduct } from 'react-icons/ai';
import { VscGroupByRefType } from 'react-icons/vsc';
import { GrGroup } from 'react-icons/gr';
import { PiGraduationCap } from 'react-icons/pi';
import { FaMoneyCheckAlt } from 'react-icons/fa';

const useSidebarNavItems = (userRole, sidebar) => {
  const items = [
    {
      to: '/dashboard',
      label: sidebar.DASHBOARD,
      Icon: AiFillProduct,
      visible: true,
    },
    {
      to: '/prakoshth-list',
      label: sidebar.PRAKOSHTH_LIST,
      Icon: GrGroup,
      visible: userRole === 0,
    },
    {
      to: '/member-list',
      label: sidebar.MEMBER_LIST,
      Icon: VscGroupByRefType,
      visible: userRole === 0,
    },
    {
      to: '/designation-list',
      label: sidebar.DESIGNATION_MASTER,
      Icon: VscGroupByRefType,
      visible: userRole === 0,
    },
    {
      to: '/assign-designation',
      label: sidebar.ASSIGN_DESIGNATION,
      Icon: VscGroupByRefType,
      visible: userRole === 0,
    },
    {
      to: '/designation-member-list',
      label: sidebar.DESIGNATION_MEMBER_LIST,
      Icon: VscGroupByRefType,
      visible: userRole === 0,
    },
    {
      to: '/event-list',
      label: sidebar.EVENT_MASTER,
      Icon: VscGroupByRefType,
      visible: userRole === 0,
    },
    {
      to: '/my-profile',
      label: sidebar.MEMBER_PROFILE,
      Icon: FaRegUser,
      visible: userRole === 2,
    },
    {
      to: '/membership-card',
      label: sidebar.MEMBERSHIP_CARD,
      Icon: PiGraduationCap,
      visible: userRole === 2,
    },
    {
      to: '/apply-for-post',
      label: sidebar.APPLY_FOR_POST,
      Icon: PiGraduationCap,
      visible: userRole === 2,
    },
    {
      to: '/category-lists',
      label: sidebar.STUDENT_LIST,
      Icon: PiGraduationCap,
      visible: userRole === '2',
    },
    {
      to: '/payment-list',
      label: sidebar.STUDENT_PAYMENT_LIST,
      Icon: FaMoneyCheckAlt,
      visible: userRole === '3',
    },
  ];

  return items.filter((item) => item.visible);
};

const SidebarNavLinks = ({ toggleSidebar, variant = 'sidebar' }) => {
  const { userRole } = useSelector((state) => state.userDetailsSlice.details);
  const { SIDEBAR } = useConstants();
  const navItems = useSidebarNavItems(userRole, SIDEBAR);
  const isMobile = variant === 'mobile';

  return (
    <>
      {navItems.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => {
            if (isMobile) {
              return `flex shrink-0 flex-col items-center justify-center min-w-[4.75rem] max-w-[5.5rem] px-2 py-1.5 rounded-xl touch-manipulation ${
                isActive
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-gray-600 active:bg-gray-100'
              }`;
            }

            const activeClass = isActive
              ? 'bg-primary text-white'
              : 'hover:bg-gray-100';

            return `block rounded-md py-2 ${activeClass} ${
              toggleSidebar ? 'px-1' : 'px-4'
            }`;
          }}
        >
          {({ isActive }) => (
            <div
              className={
                isMobile
                  ? 'flex flex-col items-center gap-0.5 w-full'
                  : `flex items-center gap-2 ${
                      toggleSidebar && 'justify-center'
                    }`
              }
            >
              <Icon
                className={
                  isMobile
                    ? `text-xl shrink-0 ${isActive ? 'text-white' : 'text-primary'}`
                    : `text-lg ${isActive ? 'text-white' : 'text-primary'}`
                }
              />
              {isMobile ? (
                <span
                  className={`text-[10px] font-medium leading-tight text-center line-clamp-2 w-full ${
                    isActive ? 'text-white' : 'text-gray-700'
                  }`}
                >
                  {label}
                </span>
              ) : (
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {label}
                </div>
              )}
            </div>
          )}
        </NavLink>
      ))}
    </>
  );
};

export const MobileBottomNav = () => {
  const { t } = useTranslation();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.08)]"
      style={{
        paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom, 0px))',
      }}
      aria-label={t('sidebar.mobileNavAria')}
    >
      <div className="flex overflow-x-auto hide-scrollbar gap-1 px-2 pt-2 pb-1">
        <SidebarNavLinks variant="mobile" />
      </div>
    </nav>
  );
};

const Sidebar = ({ toggleSidebar, setToggleSidebar }) => {
  const { t } = useTranslation();

  return (
    <div className="m-0 py-4 px-3 flex flex-col h-full justify-between ">
      <div className="flex flex-col gap-3 justify-center">
        <SidebarNavLinks toggleSidebar={toggleSidebar} variant="sidebar" />
      </div>
      <div className={`flex justify-end w-full`}>
        <button
          type="button"
          className="flex items-center justify-center py-2 px-3 rounded-md text-gray-500 hover:bg-gray-100"
          aria-label={
            toggleSidebar
              ? t('sidebar.toggleExpand')
              : t('sidebar.toggleCollapse')
          }
          onClick={() => {
            setToggleSidebar(!toggleSidebar);
          }}
        >
          {toggleSidebar ? <FaAnglesRight /> : <FaAnglesLeft />}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
