// Function to set userRole
export const setUserRole = (role) => {
  if (role === '1') {
    return 'Entity';
  } else if (role === '2') {
    return 'Institute';
  } else if (role === '3') {
    return 'Student';
  } else {
    return 'Super Admin';
  }
};
