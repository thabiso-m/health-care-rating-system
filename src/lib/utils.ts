import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatProvince(province: string): string {
  return province
    .split('_')
    .map(word => word.charAt(0) + word.slice(1).toLowerCase())
    .join(' ');
}

export function calculateOverallRating(
  professionalism: number,
  communication: number,
  waitTime: number
): number {
  return (professionalism + communication + waitTime) / 3;
}
