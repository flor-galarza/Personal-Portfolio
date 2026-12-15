import type { Locale } from "@/data/locales";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import {
  ContactFormData,
  ContactFormErrors,
} from "../components/contact/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const capitalize = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1).replace(/([A-Z])/g, " $1");

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email.trim());
};

export const validateRequired = (
  value: string,
  fieldName: string,
  locale: Locale = "en",
): string | undefined => {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return locale === "de"
      ? `${fieldName} ist ein Pflichtfeld`
      : `${fieldName} is required`;
  }

  return undefined;
};

export const validateMinLength = (
  value: string,
  minLength: number,
  fieldName: string,
  locale: Locale = "en",
): string | undefined => {
  const trimmedValue = value.trim();

  if (trimmedValue.length < minLength) {
    return locale === "de"
      ? `${fieldName} muss mindestens ${minLength} Zeichen lang sein`
      : `${fieldName} must be at least ${minLength} characters long`;
  }

  return undefined;
};

export const validateField = (
  field: keyof ContactFormData,
  value: string,
  locale: Locale = "en",
): string | undefined => {
  const fieldNames =
    locale === "de"
      ? { name: "Name", email: "E-Mail", subject: "Betreff", message: "Nachricht" }
      : { name: "Name", email: "Email", subject: "Subject", message: "Message" };

  switch (field) {
    case "name":
      return (
        validateRequired(value, fieldNames.name, locale) ||
        validateMinLength(value, 2, fieldNames.name, locale)
      );

    case "email":
      const requiredError = validateRequired(value, fieldNames.email, locale);

      if (requiredError) return requiredError;

      return validateEmail(value)
        ? undefined
        : locale === "de"
          ? "Bitte geben Sie eine gültige E-Mail-Adresse ein"
          : "Please enter a valid email address";

    case "subject":
      return (
        validateRequired(value, fieldNames.subject, locale) ||
        validateMinLength(value, 3, fieldNames.subject, locale)
      );

    case "message":
      return (
        validateRequired(value, fieldNames.message, locale) ||
        validateMinLength(value, 10, fieldNames.message, locale)
      );

    default:
      return undefined;
  }
};

export const validateForm = (
  formData: ContactFormData,
  locale: Locale = "en",
): ContactFormErrors => {
  const errors: ContactFormErrors = {};

  (Object.keys(formData) as Array<keyof ContactFormData>).forEach((field) => {
    const error = validateField(field, formData[field], locale);

    if (error) {
      errors[field] = error;
    }
  });

  return errors;
};

export const hasErrors = (errors: ContactFormErrors): boolean => {
  return Object.values(errors).some((error) => !!error);
};
