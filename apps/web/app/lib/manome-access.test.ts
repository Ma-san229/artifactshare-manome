import { describe, expect, it } from 'vitest'
import { isManomeAllowedEmail, MANOME_ALLOWED_EMAIL } from './manome-access'

describe('Manome access allowlist', () => {
  it('allows only the configured account, case-insensitively', () => {
    expect(isManomeAllowedEmail(MANOME_ALLOWED_EMAIL)).toBe(true)
    expect(isManomeAllowedEmail('  MANO2020CEU@GMAIL.COM ')).toBe(true)
    expect(isManomeAllowedEmail('someone@example.com')).toBe(false)
    expect(isManomeAllowedEmail('')).toBe(false)
  })
})
