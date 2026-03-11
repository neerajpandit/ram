import * as Yup from 'yup';

const noSpaceNoSpecialChar = /^[A-Za-z0-9]+$/;
const noSpecialCharRegex = /^[a-zA-Z0-9\s]*$/;
// Allows letters, digits, single space between words, but no leading/trailing/multiple spaces
const nameWithSingleSpace = /^(?! )[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/;

// PAN number format: 5 uppercase letters, 4 digits, 1 uppercase letter (no spaces)
const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

// Aadhaar: 12 digits
const aadhaarRegex = /^\d{12}$/;

const noLeadingSpaceSingleInternalSpace =
  /^(?!.*  )(?! )[A-Za-z0-9]+( [A-Za-z0-9]+)*$/;

const addressRule = /^(?!.*[<>{}\[\]*&?])(?!.* {2,})(?! )[A-Za-z0-9 ]+(?<! )$/;

const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;


