import { useState, type FormEvent } from 'react'
import { isEmail, saveEmail } from '../lib/leads'

export function Signup() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'saved' | 'invalid' | 'failed'>('idle')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    const address = email.trim()
    if (!isEmail(address)) return setStatus('invalid')
    setStatus('sending')
    try {
      await saveEmail(address, website)
      setStatus('saved')
    } catch (error) {
      console.warn(error)
      setStatus('failed')
    }
  }

  const problem = status === 'invalid' || status === 'failed'
  return (
    <form className="signup" onSubmit={submit} noValidate>
      <h3>Hear from us in the new year</h3>
      {status !== 'saved' && (
        <>
          <p id="signup-terms">Leave your email and Best Property Agent will send you property news and updates. You can opt out at any time.</p>
          <div className="signup-row">
            <label>
              Your email
              <input
                type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@example.com"
                value={email} maxLength={254} aria-invalid={problem} aria-describedby="signup-terms signup-status"
                onChange={(e) => { setEmail(e.target.value); if (problem) setStatus('idle') }}
              />
            </label>
            <button type="submit" className="btn btn-light" aria-disabled={status === 'sending'}>
              {status === 'sending' ? 'Signing up…' : 'Sign up'}
            </button>
          </div>
          {/* Hidden from people; only spam bots fill this in. */}
          <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </>
      )}
      <p id="signup-status" role="status">
        {status === 'invalid' && 'Check the email address. It should look like you@example.com.'}
        {status === 'failed' && "That didn't save. Check your connection and try again."}
        {status === 'saved' && "You're signed up. Merry Christmas!"}
      </p>
    </form>
  )
}
