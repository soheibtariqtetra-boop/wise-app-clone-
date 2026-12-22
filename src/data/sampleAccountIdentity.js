/**
 * Single authorized prototype account identity.
 *
 * Bound by: ProfileScreen, LoginScreen01, Home TopBar,
 * AccountDetailsEURScreen03 Name, AccountBalanceEURScreen01 (via mockEurAccount),
 * GBP account Name.
 *
 * Prototype identity from the 21/12/2026 Rascol Michel sender details.
 * EUR IBAN keeps the prior BE prefix/body; only the last 6 digits were
 * replaced with the last 6 digits of account no. 09015616019.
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
 * Prototype test account — RASCOL MICHEL (21/12/2026 sender details).
 */
export const sampleAccountIdentity = {
  isPrototypeTestAccount: true,
  fullName: 'RASCOL MICHEL',
  /** ProfileScreen stacked display (newline separates lines). */
  profileName: 'RASCOL\nMICHEL',
  handle: '@RascolMichel',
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
 * IBAN last 6 digits replaced from account no. 09015616019 → 616019.
 * BIC unchanged (not provided with this sender).
 */
export const authorizedReceivingEurAccount = {
  accountName: sampleAccountIdentity.fullName,
  iban: 'BE58903014616019',
  ibanDisplay: 'BE58 9030 1461 6019',
  ibanDisplayIsPlaceholder: false,
  swiftBic: 'TRWIBEB1XXX',
  bankAddressLines: [
    'Office 2587 321-323 High Road, Chadwell Health',
    'Essex, RM6 6AX',
    'United Kingdom',
  ],
  sourceDocument: '21/12/2026 Rascol Michel sender details',
}
