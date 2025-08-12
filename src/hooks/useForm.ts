import { useState, useCallback } from 'react';

interface FormState {
  [key: string]: any;
}

export const useForm = (initialValues: FormState) => {
  const [values, setValues] = useState<FormState>(initialValues);

  const handleChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
  }, []);

  const resetForm = useCallback(() => setValues(initialValues), [initialValues]);

  return { values, handleChange, resetForm };
};