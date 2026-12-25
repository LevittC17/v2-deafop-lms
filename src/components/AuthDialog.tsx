import { useState } from 'react'
import type { FormEvent } from 'react'
import type { AuthView } from './SiteHeader'
import { Dialog } from './Dialog'

type AuthDialogProps = {
  view: AuthView
  onClose: () => void
  onViewChange: (view: AuthView) => void
}

export function AuthDialog({ view, onClose, onViewChange }: AuthDialogProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const isSignup = view === 'signup'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <Dialog title={isSignup ? 'Create your learner profile' : 'Sign in to Shule'} onClose={onClose}>
      <p className="eyebrow">SHULE LEARNER ACCOUNT</p>
      <h2 className="dialog-title">{isSignup ? 'Create your free learner profile.' : 'Welcome back to Shule.'}</h2>
      <p className="dialog-copy">
        {isSignup
          ? 'Save your progress, complete self-checks, and build certificates and your starter CV as you learn.'
          : 'Sign in with your phone number or email to continue your courses.'}
      </p>

      {isSubmitted ? (
        <>
          <div className="auth-success" role="status">
            <span className="auth-success__icon" aria-hidden="true">
              ✓
            </span>
            <p>
              {isSignup
                ? 'Your learner profile preview is ready. Account services are not connected in this frontend prototype yet.'
                : 'Your sign-in preview is ready. Account services are not connected in this frontend prototype yet.'}
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Return to Shule catalogue
          </button>
        </>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignup && (
            <label>
              Full name
              <input name="name" autoComplete="name" required placeholder="e.g. Amina Otieno" />
            </label>
          )}

          <label>
            Phone number or email
            <input name="contact" autoComplete="username" required placeholder="Phone number or email address" />
          </label>

          {isSignup ? (
            <div className="auth-form-row">
              <label>
                Gender
                <select name="gender" defaultValue="" required>
                  <option value="" disabled>
                    Choose one
                  </option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Prefer not to say</option>
                </select>
              </label>

              <label>
                Learner type
                <select name="learnerType" defaultValue="" required>
                  <option value="" disabled>
                    Choose one
                  </option>
                  <option>Deaf learner</option>
                  <option>Hearing learner</option>
                </select>
              </label>
            </div>
          ) : (
            <label>
              Password
              <input name="password" type="password" autoComplete="current-password" required placeholder="Password" />
            </label>
          )}

          <button className="btn btn-primary" type="submit">
            {isSignup ? 'Create learner profile' : 'Sign in'} <span aria-hidden="true">→</span>
          </button>

          <p className="auth-switch">
            {isSignup ? 'Already have a Shule account?' : 'New to DEAFOP Shule?'}{' '}
            <button
              className="text-link-btn"
              type="button"
              onClick={() => {
                setIsSubmitted(false)
                onViewChange(isSignup ? 'signin' : 'signup')
              }}
            >
              {isSignup ? 'Sign in' : 'Create a free profile'}
            </button>
          </p>

          <p className="auth-privacy">
            Frontend preview only: this form does not send, store, or retain personal information.
          </p>
        </form>
      )}
    </Dialog>
  )
}
