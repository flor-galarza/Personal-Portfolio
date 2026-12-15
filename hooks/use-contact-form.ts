"use client";

import type { Locale } from "@/data/locales";

import { useState, useCallback, useMemo } from "react";

import {
  ContactFormData,
  ContactFormErrors,
  UseContactFormReturn,
} from "@/components/contact/types";
import { validateField, validateForm, hasErrors } from "@/lib/utils";

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export const useContactForm = (locale: Locale = "en"): UseContactFormReturn => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touchedFields, setTouchedFields] = useState<
    Set<keyof ContactFormData>
  >(new Set());

  const handleInputChange = useCallback(
    (field: keyof ContactFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));

      // Real-time validation for touched fields
      if (touchedFields.has(field)) {
        const fieldError = validateField(field, value, locale);

        setErrors((prev) => ({
          ...prev,
          [field]: fieldError,
        }));
      }
    },
    [touchedFields, locale],
  );

  const validateFieldAndMarkTouched = useCallback(
    (field: keyof ContactFormData, value: string) => {
      setTouchedFields((prev) => new Set(prev).add(field));
      const fieldError = validateField(field, value, locale);

      setErrors((prev) => ({
        ...prev,
        [field]: fieldError,
      }));

      return fieldError;
    },
    [locale],
  );

  const handleSubmit = useCallback(
    async (
      onSubmit: (data: ContactFormData) => Promise<void>,
    ): Promise<void> => {
      // Validate entire form
      const formErrors = validateForm(formData, locale);

      setErrors(formErrors);

      // Mark all fields as touched
      setTouchedFields(
        new Set(Object.keys(formData) as Array<keyof ContactFormData>),
      );

      if (!hasErrors(formErrors)) {
        await onSubmit(formData);
      }
    },
    [formData, locale],
  );

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setTouchedFields(new Set());
  }, []);

  const isValid = useMemo(() => {
    const formErrors = validateForm(formData, locale);

    return !hasErrors(formErrors);
  }, [formData, locale]);

  return {
    formData,
    errors,
    isValid,
    handleInputChange,
    handleSubmit,
    resetForm,
    validateField: validateFieldAndMarkTouched,
  };
};
