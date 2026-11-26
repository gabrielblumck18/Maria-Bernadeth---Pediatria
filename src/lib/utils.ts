import { cn } from '@/lib/utils'

// Utility helper — may already exist from scaffold; safe to re-export
export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ')
}
