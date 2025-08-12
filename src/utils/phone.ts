/* Phone utilities */
import { parsePhoneNumberFromString } from 'libphonenumber-js';

export function isValidPhoneNumber(phoneNumber: string, countryCode: string): boolean {
  const phoneNumberObj = parsePhoneNumberFromString(phoneNumber, countryCode);
  return phoneNumberObj ? phoneNumberObj.isValid() : false;
}

export function formatPhoneNumber(phoneNumber: string, countryCode: string, format: 'E.164' | 'INTERNATIONAL' | 'NATIONAL'): string | null {
  const phoneNumberObj = parsePhoneNumberFromString(phoneNumber, countryCode);
  return phoneNumberObj ? phoneNumberObj.format(format) : null;
}