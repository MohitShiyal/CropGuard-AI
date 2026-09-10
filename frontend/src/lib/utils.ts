import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function resolveImageUrl(url?: string | null): string {
  if (!url) return '/placeholder.svg'
  
  // Full URLs or base64/blob
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('data:') ||
    url.startsWith('blob:')
  ) {
    return url
  }
  
  // Frontend static assets in public/
  if (
    url.startsWith('/images') ||
    url.startsWith('/placeholder') ||
    url.startsWith('/icons') ||
    url.startsWith('/favicon')
  ) {
    return url
  }
  
  // Backend uploaded image with dynamic online/local base URL
  const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '')
  const cleanPath = url.startsWith('/') ? url : `/${url}`
  return `${apiBase}${cleanPath}`
}
