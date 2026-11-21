export const MANOME_ALLOWED_EMAIL = 'mano2020ceu@gmail.com'

export function isManomeAllowedEmail(email: string): boolean {
  return email.trim().toLowerCase() === MANOME_ALLOWED_EMAIL
}
