import { REGEX } from './constants';

export const validateEmail = (email: string): boolean => {
  return REGEX.email.test(email);
};

export const validatePassword = (password: string): string | null => {
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must contain a lowercase letter';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain an uppercase letter';
  }
  if (!/\d/.test(password)) {
    return 'Password must contain a number';
  }
  if (!/[@$!%*?&]/.test(password)) {
    return 'Password must contain a special character (@$!%*?&)';
  }
  return null;
};

export const validateName = (name: string): boolean => {
  return name.trim().length >= 2;
};

export const validateAge = (age: number): boolean => {
  return age >= 18 && age <= 120;
};
