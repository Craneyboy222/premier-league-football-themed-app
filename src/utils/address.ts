/* Address utilities */
export function validateAddress(address: any): boolean {
  const requiredFields = ['street', 'city', 'zipCode', 'country'];
  for (const field of requiredFields) {
    if (!address[field]) {
      return false;
    }
  }
  return true;
}

export function formatAddress(address: any): string {
  return `${address.street}, ${address.city}, ${address.zipCode}, ${address.country}`;
}