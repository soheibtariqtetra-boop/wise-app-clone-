/**
 * Single authorized prototype account identity.
 *
 * Bound by: ProfileScreen, LoginScreen01, Home TopBar,
 * AccountDetailsEURScreen03 Name, AccountBalanceEURScreen01 (via mockEurAccount),
 * GBP account Name.
 *
 * Prototype identity from the 26/12/2026 Uwe Reiner sender details.
 * EUR IBAN / BIC / bank address from the same sender block.
 */

import { getLoginAvatarInitial } from './authSession.js'

/** Two-letter avatar initials from an account full name (first + last token). */
export function getTwoLetterInitials(fullName) {
  if (!fullName || typeof fullName !== 'string') return ''
  const parts = fullName.replace(/\n/g, ' ').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  const first = parts[0].match(/[A-Za-z]/)?.[0] || ''
  if (parts.length === 1) {
    const second = parts[0].match(/[A-Za-z]/g)?.[1] || ''
    return `${first}${second}`.toUpperCase()
  }
  const last = parts[parts.length - 1].match(/[A-Za-z]/)?.[0] || ''
  return `${first}${last}`.toUpperCase()
}

/**
 * Prototype test account — Uwe Reiner (26/12/2026 sender details).
 */
export const sampleAccountIdentity = {
  isPrototypeTestAccount: true,
  fullName: 'Uwe Reiner',
  /** ProfileScreen stacked display (newline separates lines). */
  profileName: 'UWE\nREINER',
  handle: '@UweReiner',
  // LoginScreen01 UI masking (Figma 15-asterisk pattern)
  // Email not provided with this sender — keep last authorized login email.
  // humairaamc26@gmail.com → h***************6@gmail.com
  email: 'humairaamc26@gmail.com',
  membershipNumber: 'P101684505',
  /** Address not provided as a personal postal — keep last authorized postal lines. */
  personalAddressLines: [
    'Office 2587 321-323 High Road, Chadwell Health',
    'Essex, RM6 6AX',
    'United Kingdom',
  ],
}

sampleAccountIdentity.initials = getTwoLetterInitials(sampleAccountIdentity.fullName)
sampleAccountIdentity.loginAvatarInitial = getLoginAvatarInitial(sampleAccountIdentity.fullName)

/**
 * EUR account details for AccountDetailsEURScreen03 / EUR IBAN pill.
 * IBAN / BIC / bank address from 26/12/2026 Uwe Reiner sender details.
 */
export const authorizedReceivingEurAccount = {
  accountName: sampleAccountIdentity.fullName,
  iban: 'DE23120965970006130819',
  ibanDisplay: 'DE23 1209 6597 0006 1308 19',
  ibanDisplayIsPlaceholder: false,
  swiftBic: 'GENODEF1S10',
  bankAddressLines: [
    'SPARDA-BANK BERLIN',
    'Storkower Strasse 101 A',
    'Berlin, Germany',
  ],
  sourceDocument: '26/12/2026 Uwe Reiner sender details',
}
