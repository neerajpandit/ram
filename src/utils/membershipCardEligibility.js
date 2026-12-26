export const getMembershipCardMissingFields = (member) => {
  const missing = [];

  if (!member?.fullName?.trim()) {
    missing.push('fullName');
  }

  if (!member?.phoneNumber?.trim()) {
    missing.push('phoneNumber');
  }

  if (!member?.applicationNo?.trim()) {
    missing.push('applicationNo');
  }

  if (!member?.pinCode?.trim()) {
    missing.push('pinCode');
  }

  if (!member?.state) {
    missing.push('state');
  }

  if (!member?.district) {
    missing.push('district');
  }

  if (!member?.avatar?.trim()) {
    missing.push('profilePhoto');
  }

  return missing;
};

export const canDownloadMembershipCard = (member) => {
  if (member?.membershipStatus !== 'APPROVED') {
    return false;
  }

  return getMembershipCardMissingFields(member).length === 0;
};

export const isProfilePhotoMissingForCard = (member) =>
  getMembershipCardMissingFields(member).includes('profilePhoto');
