import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(input: string): string {
  return new Date(input).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
