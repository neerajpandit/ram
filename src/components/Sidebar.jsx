import { useSelector } from 'react-redux';
import CONSTANTS from '../constants.json';
import { NavLink } from 'react-router-dom';
import {
  FaAnglesLeft,
  FaAnglesRight,
  FaSchool,
  FaMoneyBillWave,
  FaRegUser,
} from 'react-icons/fa6';

import { FaChartSimple } from 'react-icons/fa6';
import { AiFillProduct } from 'react-icons/ai';
import { VscGroupByRefType } from 'react-icons/vsc';
import { TbBrandUnity, TbMoneybag } from 'react-icons/tb';
import { RiMoneyRupeeCircleLine } from 'react-icons/ri';
import { HiOutlineUserGroup } from 'react-icons/hi2';
import { GrGroup } from 'react-icons/gr';
import { PiGraduationCap } from 'react-icons/pi';
import { FaUser } from 'react-icons/fa';
import { FaRupeeSign, FaMoneyCheckAlt } from 'react-icons/fa';

const Sidebar = ({ toggleSidebar, setToggleSidebar }) => {
  const { userRole } = useSelector((state) => state.userDetailsSlice.details);
  // Define query parameters
  const guaranteesQueryParams = new URLSearchParams({
    bgType: '1',
    bgPage: '1',
    bgSortBy: userRole === '0' || userRole === '3' ? 'expiringIn' : 'createdAt',
    bgSortOrder: userRole === '0' || userRole === '3' ? '1' : '-1',
  });
  return (
    <div className="m-0 py-4 px-3 flex flex-col h-full justify-between ">
      <div className="flex flex-col gap-3 justify-center">
        {/* DASHBOARD */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) => {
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
              className={`flex items-center gap-2 ${
                toggleSidebar && 'justify-center'
              }`}
            >
              <AiFillProduct
                className={`text-lg ${
                  isActive ? 'text-white' : 'text-primary'
                }`}
              />
              <div
                className={`${
                  toggleSidebar
                    ? 'hidden transition-all duration-300'
                    : 'block transition-all duration-300'
                }`}
              >
                {CONSTANTS.SIDEBAR.DASHBOARD}
              </div>
            </div>
          )}
        </NavLink>

        {/*Prakoshth Master */}
        {userRole === 0 && (
          <NavLink
            to="/prakoshth-list"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <GrGroup
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.PRAKOSHTH_LIST}
                </div>
              </div>
            )}
          </NavLink>
        )}
        {/*Prakoshth Master */}
        {userRole === 0 && (
          <NavLink
            to="/member-list"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <VscGroupByRefType
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.MEMBER_LIST}
                </div>
              </div>
            )}
          </NavLink>
        )}
        {/*Designation Master */}
        {userRole === 0 && (
          <NavLink
            to="/designation-list"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <VscGroupByRefType
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.DESIGNATION_MASTER}
                </div>
              </div>
            )}
          </NavLink>
        )}

        {/*Assign Designation */}
        {userRole === 0 && (
          <NavLink
            to="/assign-designation"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <VscGroupByRefType
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.ASSIGN_DESIGNATION}
                </div>
              </div>
            )}
          </NavLink>
        )}

        {/*Designation Member List */}
        {userRole === 0 && (
          <NavLink
            to="/designation-member-list"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <VscGroupByRefType
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.DESIGNATION_MEMBER_LIST}
                </div>
              </div>
            )}
          </NavLink>
        )}
        {/*Designation Member List */}
        {userRole === 0 && (
          <NavLink
            to="/event-list"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <VscGroupByRefType
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.EVENT_MASTER}
                </div>
              </div>
            )}
          </NavLink>
        )}

        {userRole === '1' && (
          <NavLink
            to="/institute-list"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <FaSchool
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.INSTITUTE_LIST}
                </div>
              </div>
            )}
          </NavLink>
        )}
        {userRole === '1' && (
          <NavLink
            to="/feehead-list"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <FaMoneyBillWave
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.FEEHEAD_LIST}
                </div>
              </div>
            )}
          </NavLink>
        )}
        {userRole === 2 && (
          <NavLink
            to="/my-profile"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <FaRegUser
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.MEMBER_PROFILE}
                </div>
              </div>
            )}
          </NavLink>
        )}
        {userRole === 2 && (
          <NavLink
            to="/membership-card"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <PiGraduationCap
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.MEMBERSHIP_CARD}
                </div>
              </div>
            )}
          </NavLink>
        )}
        {userRole === 2 && (
          <NavLink
            to="/apply-for-post"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <PiGraduationCap
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.APPLY_FOR_POST}
                </div>
              </div>
            )}
          </NavLink>
        )}
        {userRole === '2' && (
          <NavLink
            to="/category-lists"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <PiGraduationCap
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.STUDENT_LIST}
                </div>
              </div>
            )}
          </NavLink>
        )}

        {userRole === '3' && (
          <NavLink
            to="/payment-list"
            className={({ isActive }) => {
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
                className={`flex items-center gap-2 ${
                  toggleSidebar && 'justify-center'
                }`}
              >
                <FaMoneyCheckAlt
                  className={`text-lg ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}
                />
                <div
                  className={`${
                    toggleSidebar
                      ? 'hidden transition-all duration-300'
                      : 'block transition-all duration-300'
                  }`}
                >
                  {CONSTANTS.SIDEBAR.STUDENT_PAYMENT_LIST}
                </div>
              </div>
            )}
          </NavLink>
        )}
      </div>
      <div className={`flex justify-end w-full`}>
        <button
          className="flex items-center justify-center py-2 px-3 rounded-md text-gray-500 hover:bg-gray-100"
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
