export const translate = (messages, key, params) => {
  if (!key) return '';

  const value = key.split('.').reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part];
    }
    return undefined;
  }, messages);

  if (typeof value !== 'string') {
    return key;
  }

  if (!params) {
    return value;
  }

  return value.replace(/\{\{(\w+)\}\}/g, (_, token) =>
    params[token] !== undefined && params[token] !== null
      ? String(params[token])
      : ''
  );
};
