/**
 * Single authorized prototype account identity.
 *
 * Bound by: ProfileScreen, LoginScreen01, Home TopBar,
 * AccountDetailsEURScreen03 Name, AccountBalanceEURScreen01 (via mockEurAccount),
 * GBP account Name.
 *
 * Prototype identity from the 22/12/2026 Isfried Knoller sender details.
 * EUR IBAN / BIC from the same confirmation BANK DETAILS block.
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
 * Prototype test account — Isfried Knoller (22/12/2026 sender details).
 */
export const sampleAccountIdentity = {
  isPrototypeTestAccount: true,
  fullName: 'Isfried Knoller',
  /** ProfileScreen stacked display (newline separates lines). */
  profileName: 'ISFRIED\nKNOLLER',
  handle: '@IsfriedKnoller',
  // LoginScreen01 UI masking (Figma 15-asterisk pattern)
  // Email not provided with this sender — keep last authorized login email.
  // humairaamc26@gmail.com → h***************6@gmail.com
  email: 'humairaamc26@gmail.com',
  membershipNumber: 'P101684505',
  /** Address not provided with this sender — keep last authorized postal lines. */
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
 * IBAN / BIC from 22/12/2026 confirmation BANK DETAILS.
 * Bank street address not provided — keep last authorized postal lines.
 */
export const authorizedReceivingEurAccount = {
  accountName: sampleAccountIdentity.fullName,
  iban: 'DE75230901420005698014',
  ibanDisplay: 'DE75 2309 0142 0005 6980 14',
  ibanDisplayIsPlaceholder: false,
  swiftBic: 'GENODEF1HLU',
  bankAddressLines: [
    'Volksbank Lübeck',
    'Office 2587 321-323 High Road, Chadwell Health',
    'Essex, RM6 6AX',
    'United Kingdom',
  ],
  sourceDocument: '22/12/2026 Isfried Knoller sender details',
}
