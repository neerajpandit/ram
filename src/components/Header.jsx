import React, { useState } from 'react';
import HeaderDropdown from './HeaderDropdown';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import ChangePassword from './ChangePassword';
import AlertButton from './AlertButton.jsx';
import { useSelector } from 'react-redux';
import NotificationButton from './NotificationButton.jsx';

const Header = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const { userRole } = useSelector((state) => state.userDetailsSlice.details);
  return (
    <div className="flex justify-between items-center gap-5 px-16 py-3 ">
      <div
        className=""
        style={{
          backgroundImage: `url('/')`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div>
          <img src="/ram.jpg" alt="ram" width="130" />
        </div>
        {/* <div className="text-slate-700 font-semibold text-md max-w-[350px] flex justify-center items-center text-center">
          {CONSTANTS.PROJECT_NAME}
        </div> */}
      </div>
      {/* Alert - Notification Icon and Dropdown */}
      <div className="flex gap-5 items-center">
        {/* {(userRole === '0' || userRole === '3') && <AlertButton />} */}
        {userRole === 0 || userRole === 3}
        <LanguageSwitcher />
        <HeaderDropdown setModalOpen={setModalOpen} />
      </div>
      {/* Change Password Modal */}
      {isModalOpen && <ChangePassword closeModal={() => setModalOpen(false)} />}
    </div>
  );
};

export default Header;
