import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// KVKK: TC kimlik no, telefon ve doğum tarihi uygulamada tutulmaz.
// Bu anahtarlar hiçbir Firestore yazımına giremez (firestore.rules da reddeder).
export const FORBIDDEN_PERSONAL_KEYS = ['tcNo', 'phone', 'birthDate', 'contactPhone'] as const;

export function stripPersonalData<T extends Record<string, any>>(data: T): T {
  const out: Record<string, any> = { ...data };
  for (const k of FORBIDDEN_PERSONAL_KEYS) delete out[k];
  return out as T;
}

export function naturalSort<T>(items: T[], keyFn: (item: T) => string): T[] {
  return [...items].sort((a, b) => {
    return keyFn(a).localeCompare(keyFn(b), undefined, {
      numeric: true,
      sensitivity: 'base'
    });
  });
}
