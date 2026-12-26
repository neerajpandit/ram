import { useMemo } from 'react';
import { useTranslation } from './useTranslation';

/** Mirrors `constants.json` shape using the active locale. */
export const useConstants = () => {
  const { t } = useTranslation();

  return useMemo(
    () => ({
      PROJECT_NAME: t('constants.projectName'),
      SIDEBAR: {
        DASHBOARD: t('constants.sidebar.dashboard'),
        MEMBER_LIST: t('constants.sidebar.memberList'),
        PRAKOSHTH_LIST: t('constants.sidebar.prakoshthList'),
        MEMBERSHIP_CARD: t('constants.sidebar.membershipCard'),
        MEMBER_PROFILE: t('constants.sidebar.memberProfile'),
        FEEHEAD_LIST: t('constants.sidebar.feeheadList'),
        STUDENT_LIST: t('constants.sidebar.studentList'),
        STUDENT_PAYMENT_LIST: t('constants.sidebar.studentPaymentList'),
        DESIGNATION_MASTER: t('constants.sidebar.designationMaster'),
        ASSIGN_DESIGNATION: t('constants.sidebar.assignDesignation'),
        DESIGNATION_MEMBER_LIST: t('constants.sidebar.designationMemberList'),
        DESIGNATION_MEMBER_DETAILS: t(
          'constants.sidebar.designationMemberDetails'
        ),
        EVENT_MASTER: t('constants.sidebar.eventMaster'),
        APPLY_FOR_POST: t('constants.sidebar.applyForPost'),
      },
      PAGE: {
        SIGN_IN: t('constants.page.signIn'),
        DEPARTMENT_MASTER: t('constants.page.departmentMaster'),
      },
      BUTTON: {
        YES: t('constants.button.yes'),
        BACK: t('constants.button.back'),
        SAVE: t('constants.button.save'),
        NEXT: t('constants.button.next'),
        RESET: t('constants.button.reset'),
        LOGIN: t('constants.button.login'),
        LOGGING_IN: t('constants.button.loggingIn'),
        CHANGE_PASSWORD: t('constants.button.changePassword'),
        LOGOUT: t('constants.button.logout'),
        APPROVE: t('constants.button.approve'),
        REJECT: t('constants.button.reject'),
        SEND_LINK: t('constants.button.sendLink'),
      },
      MODAL_HEADING: {
        CHANGE_PASSWORD: t('constants.modalHeading.changePassword'),
        TROUBLE_LOGIN: t('constants.modalHeading.troubleLogin'),
        RESET_PASSWORD: t('constants.modalHeading.resetPassword'),
        ACTION_MODAL: t('constants.modalHeading.actionModal'),
      },
      LABEL: {
        USERNAME: t('constants.label.username'),
        PHONE_NUMBER: t('constants.label.phoneNumber'),
        PASSWORD: t('constants.label.password'),
        CURRENT_PASSWORD: t('constants.label.currentPassword'),
        NEW_PASSWORD: t('constants.label.newPassword'),
        CONFIRM_PASSWORD: t('constants.label.confirmPassword'),
        NAME: t('constants.label.name'),
        STATUS: t('constants.label.status'),
        ACTION: t('constants.label.action'),
        EMAIL: t('constants.label.email'),
        STATE: t('constants.label.state'),
        ENTER_EMAIL_OR_USERNAME: t('constants.label.enterEmailOrUsername'),
        CHARGE_TYPE: t('constants.label.chargeType'),
        REFUND_TYPE: t('constants.label.refundType'),
        CHANGE_STATUS: t('constants.label.changeStatus'),
      },
      LINK: {
        VIEW_DETAILS: t('constants.link.viewDetails'),
        CLEAR_FILTERS: t('constants.link.clearFilters'),
        FORGOT_PASSWORD: t('constants.link.forgotPassword'),
        JOIN_US: t('constants.link.joinUs'),
      },
      NO_DATA_MESSAGE: t('constants.noDataMessage'),
      NO_ALERTS: t('constants.noAlerts'),
    }),
    [t]
  );
};
