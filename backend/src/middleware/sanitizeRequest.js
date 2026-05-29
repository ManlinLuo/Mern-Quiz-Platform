import sanitizeHtml from 'sanitize-html';

const DEFAULT_EXCLUDED_KEYS = new Set([
  'password',
  'confirmPassword',
  'currentPassword',
  'newPassword',
]);

function sanitizeValue(value, key) {
  if (typeof value === 'string') {
    if (key && DEFAULT_EXCLUDED_KEYS.has(key)) {
      return value;
    }

    return sanitizeHtml(value, {
      allowedTags: [],
      allowedAttributes: {},
    });
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item, key));
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([entryKey, entryValue]) => [
        entryKey,
        sanitizeValue(entryValue, entryKey),
      ]),
    );
  }

  return value;
}

export function sanitizeRequest(req, _res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeValue(req.body);
  }

  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeValue(req.query);
  }

  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeValue(req.params);
  }

  next();
}

export default sanitizeRequest;
