export const setUserRole = (role) => {
  if (role === 0) {
    return 'Super Admin';
  } else if (role === 1) {
    return 'Entity';
  } else if (role === 2) {
    return 'Party Member';
  }
  return '';
};

export const getUserRoleLabel = (role, t) => {
  if (role === 0 || role === '0') return t('roles.superAdmin');
  if (role === 1 || role === '1') return t('roles.entity');
  if (role === 2 || role === '2') return t('roles.partyMember');
  return '';
};
