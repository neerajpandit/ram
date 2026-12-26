const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i;

export const isMongoObjectId = (value) =>
  typeof value === 'string' && OBJECT_ID_PATTERN.test(value.trim());

export const getEntityDisplayName = (value, { preferHindi = false } = {}) => {
  if (value === null || value === undefined || value === '') {
    return '-';
  }

  if (isMongoObjectId(value)) {
    return '-';
  }

  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'object') {
    if (preferHindi && value.nameHi) {
      return value.nameHi;
    }

    return value.fullName || value.name || value.nameEn || value.nameHi || '-';
  }

  return '-';
};

export const getDesignationLabel = (
  designation,
  { preferHindi = false } = {}
) => getEntityDisplayName(designation, { preferHindi });

export const parsePositionAssignmentDetailsPayload = (response) => {
  const top = response?.data ?? response;
  const payload =
    top?.assignment || top?.positionAssignment
      ? top
      : top?.data && typeof top.data === 'object'
        ? top.data
        : top;

  const assignment =
    payload?.assignment ??
    payload?.positionAssignment ??
    (payload?.member != null && payload?.designation != null && payload?.level
      ? payload
      : null);

  const assignmentHistory = Array.isArray(payload?.assignmentHistory)
    ? payload.assignmentHistory
    : [];

  return { assignment, assignmentHistory };
};

export const normalizePopulatedMember = (member) => {
  if (!member) {
    return {};
  }

  if (isMongoObjectId(member)) {
    return { _id: member };
  }

  if (typeof member === 'object') {
    return member;
  }

  return {};
};

export const getAdminAccountLabel = (account) => {
  if (!account) {
    return '-';
  }

  if (isMongoObjectId(account)) {
    return '-';
  }

  if (typeof account !== 'object') {
    return getEntityDisplayName(account);
  }

  const name = getEntityDisplayName(account);
  const email = account.email?.trim();
  const username = account.username?.trim();
  const phone = account.phoneNumber?.trim();

  if (name !== '-' && email) {
    return `${name} · ${email}`;
  }

  if (name !== '-' && username) {
    return `${name} (@${username})`;
  }

  if (email) {
    return email;
  }

  if (username) {
    return username;
  }

  if (phone) {
    return phone;
  }

  return name;
};

export const normalizePopulatedDesignation = (designation) => {
  if (!designation) {
    return {};
  }

  if (isMongoObjectId(designation)) {
    return { _id: designation };
  }

  if (typeof designation === 'object') {
    return designation;
  }

  return {};
};
