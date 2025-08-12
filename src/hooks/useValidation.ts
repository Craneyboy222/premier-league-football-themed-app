import { useState, useEffect } from 'react';

interface ValidationRules {
  [key: string]: (value: string) => string | null;
}

export const useValidation = (values: { [key: string]: any }, rules: ValidationRules) => {
  const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

  useEffect(() => {
    const newErrors: { [key: string]: string | null } = {};
    for (const field in rules) {
      const error = rules[field](values[field]);
      if (error) {
        newErrors[field] = error;
      }
    }
    setErrors(newErrors);
  }, [values, rules]);

  return errors;
};