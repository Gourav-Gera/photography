// Phone and date rules used by both the enquiry form and the server, so they
// always agree. Keep this file free of server-only imports.
export const PHONE_ERROR =
  'Please enter a 10-digit mobile number, or start with + and your country code.';
export const DATE_ERROR = 'Please choose today or a later date.';

// Accepts Indian mobiles (98765 43210, 098765 43210, +91 98765 43210) and
// numbers from other countries written with + and the country code.
export function isValidPhone(value) {
  if (!/^\+?[\d\s()-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  if (value.startsWith('+') && !digits.startsWith('91')) return /^[1-9]\d{7,14}$/.test(digits);
  return /^(0|91)?[6-9]\d{9}$/.test(digits);
}

// Today's date in India as YYYY-MM-DD, wherever the server or visitor is.
export const todayInIndia = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);

export function isValidEventDate(value, now) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  // The second check refuses days that do not exist, such as 31 February
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return false;
  return value >= todayInIndia(now);
}
