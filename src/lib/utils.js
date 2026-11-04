import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Greek typographic convention: capital letters don't carry tonos/dialytika.
// CSS text-transform:uppercase doesn't strip these, so we do it in JS instead.
export function upperNoTones(str) {
  return str.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC")
}


export const isIframe = window.self !== window.top;
