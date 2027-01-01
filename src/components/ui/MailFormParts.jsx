import { EMAIL } from '../../data/contact'

/* Hidden from people; bots that fill in every field give themselves away */
export const TrapField = ({ id }) => (
  <div className="field-trap" aria-hidden="true">
    <label htmlFor={id}>Leave this empty</label>
    <input id={id} name="website" type="text" tabIndex={-1} autoComplete="off" />
  </div>
)

export const FormError = ({ children }) => (
  <div className="form-msg show error" role="alert">
    {children} You can also email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
  </div>
)
