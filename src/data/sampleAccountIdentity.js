/**
 * Single authorized prototype account identity.
 *
 * Bound by: ProfileScreen, LoginScreen01, Home TopBar,
 * AccountDetailsEURScreen03 Name, AccountBalanceEURScreen01 (via mockEurAccount),
 * GBP account Name.
 *
 * Prototype identity from the 29/12/2026 sender details.
 * Display name drops the final surname so the profile heading fits.
 * EUR receiving IBAN / bank from the same sender block.
 * Sender BIC is a display-only random placeholder; personal address was not provided.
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
 * Prototype test account — Anaceta Alparaque (29/12/2026 sender details, surname shortened for profile fit).
 */
export const sampleAccountIdentity = {
  isPrototypeTestAccount: true,
  fullName: 'Anaceta Alparaque',
  /** ProfileScreen stacked display (newline separates lines). */
  profileName: 'ANACETA\nALPARAQUE',
  handle: '@AnacetaAlparaque',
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
 * IBAN / bank from 29/12/2026 sender details.
 * Sender BIC is a display-only random placeholder.
 */
export const authorizedReceivingEurAccount = {
  accountName: sampleAccountIdentity.fullName,
  iban: 'DE56604500500008028699',
  ibanDisplay: 'DE56 6045 0050 0008 0286 99',
  ibanDisplayIsPlaceholder: false,
  swiftBic: 'HEEADEM1NUX',
  bankAddressLines: [
    'Sparkasse',
    'Giro Classic',
  ],
  sourceDocument: '29/12/2026 Anaceta Alparaque sender details',
}
