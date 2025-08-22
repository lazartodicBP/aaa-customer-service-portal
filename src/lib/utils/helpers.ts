import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import {FieldError, FieldErrorsImpl, Merge} from "react-hook-form";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getErrorMessage(
  error: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined
): string | undefined {
  if (!error) return undefined;
  if (typeof error === 'string') return error;
  return (error as FieldError).message;
}