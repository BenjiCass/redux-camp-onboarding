import './Button.css'

/**
 * Button — the hierarchy specified in the BUILD_BRIEF's Design tokens section.
 *
 *   primary   — solid red
 *   secondary — red outline
 *   download  — amber, reserved for the checklist download action only
 */
export default function Button({ variant = 'primary', children, ...rest }) {
  return (
    <button type="button" className={`btn btn--${variant}`} {...rest}>
      {children}
    </button>
  )
}
