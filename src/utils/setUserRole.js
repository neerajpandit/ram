// Function to set userRole
export const setUserRole = (role) => {
  if (role === 0) {
    return 'Super Admin';
  } else if (role === 1) {
    return 'Entity';
  } else if (role === 2) {
    return 'Party Member';
  } else {
    return '';
  }
};
