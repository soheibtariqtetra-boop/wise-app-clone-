/**
 * Single authorized prototype account identity.
 *
 * Bound by: ProfileScreen, LoginScreen01, Home TopBar,
 * AccountDetailsEURScreen03 Name, AccountBalanceEURScreen01 (via mockEurAccount),
 * GBP account Name.
 *
 * Prototype identity from the 24/12/2026 confirmation "Your details":
 * Umer Draz Afzal.
 * EUR receiving banking fields from the same confirmation "Paid out from".
 *
 * Note: confirmation also prints "Umar Draz Afzal" on Amount paid / Paid out from Name.
 * Shared prototype identity uses "Your details" spelling: Umer Draz Afzal.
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
 * Prototype test account — Umer Draz Afzal (24/12/2026 confirmation).
 */
export const sampleAccountIdentity = {
  isPrototypeTestAccount: true,
  fullName: 'Umer Draz Afzal',
  /** ProfileScreen stacked display (newline separates lines). */
  profileName: 'UMER DRAZ\nAFZAL',
  handle: '@UmerDrazAfzal',
  // LoginScreen01 UI masking (Figma 15-asterisk pattern)
  // Email not printed on this confirmation — keep last authorized login email.
  // humairaamc26@gmail.com → h***************6@gmail.com
  email: 'humairaamc26@gmail.com',
  membershipNumber: 'P101684505',
  /** Personal postal from 24/12/2026 confirmation Your details address. */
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
 * Banking identifiers from 24/12/2026 confirmation "Paid out from".
 * Holder name follows selected prototype identity (Your details: Umer Draz Afzal).
 */
export const authorizedReceivingEurAccount = {
  accountName: sampleAccountIdentity.fullName,
  iban: 'BE58903014911979',
  ibanDisplay: 'BE58 9030 1491 1979',
  ibanDisplayIsPlaceholder: false,
  swiftBic: 'TRWIBEB1XXX',
  bankAddressLines: [
    'Office 2587 321-323 High Road, Chadwell Health',
    'Essex, RM6 6AX',
    'United Kingdom',
  ],
  sourceDocument: '24/12/2026 Roman Suslikov confirmation',
}
