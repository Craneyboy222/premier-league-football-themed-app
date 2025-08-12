
import xss from 'xss';

export const sanitizeInput = (input: string) => {
  return xss(input);
};

export const validateEmail = (email: string) => {
  const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  return emailRegex.test(email);
};
