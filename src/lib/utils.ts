import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function roundUpToTwo(num: number): string {
  return (Math.round(num * 100) / 100).toFixed(2);
}
