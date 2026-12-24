/**
 * The Google Sheet web app link that collects emails (see "Collect emails" in the README).
 * While this is empty the email box stays hidden on the live site, so no address is ever lost.
 */
export const SHEET_URL: string = 'https://script.google.com/macros/s/AKfycbyKmxwExbn0OnmexmJZv0D_CeE7ZcPTfw068TdH600vo-IRpeM0eMYSJM8OaMAPuwamPA/exec'

/** Always shown during local development, so the box can be seen before the sheet is connected. */
export const showSignup = SHEET_URL !== '' || import.meta.env.DEV

// Same rule as google-sheet/Code.gs.
export const isEmail = (value: string) =>
  value.length <= 254 && /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(value)

/** Resolves only once the sheet confirms the address was saved. */
export async function saveEmail(email: string, website: string) {
  if (!SHEET_URL) throw new Error('SHEET_URL is empty: connect the Google Sheet first (see README).')
  const response = await fetch(SHEET_URL, {
    method: 'POST',
    body: new URLSearchParams({ email, website }),
    signal: AbortSignal.timeout(20000),
  })
  const result = (await response.json()) as { ok: boolean }
  if (!result.ok) throw new Error('The sheet did not accept this address.')
}
