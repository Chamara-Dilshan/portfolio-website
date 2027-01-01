import { useState } from 'react'

/* Sends the form, or throws an error whose text is safe to show to visitors */
const send = async data => {
  let res
  try {
    res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  } catch {
    throw new Error("Couldn't connect. Please check your internet and try again.")
  }
  // A crash or timeout on the server can return a web page instead of JSON
  const json = await res.json().catch(() => null)
  if (!res.ok || !json?.ok) {
    throw new Error(json?.error || 'Something went wrong. Please try again in a minute.')
  }
}

/* State and submit handler for a form that emails me through api/contact.js.
   type: 'message' or 'cv'. Field names must match the ones api/contact.js reads. */
const useMailForm = type => {
  const [status, setStatus] = useState('idle') // idle | sending | ok | error
  const [errMsg, setErrMsg] = useState('')

  const handleSubmit = async e => {
    e.preventDefault()
    const form = e.target
    const fields = Object.fromEntries(new FormData(form))

    setStatus('sending')
    setErrMsg('')
    try {
      // elapsed (time since the page opened) is a spam check, see api/contact.js
      await send({ ...fields, type, elapsed: Math.round(performance.now()) })
      form.reset()
      setStatus('ok')
    } catch (err) {
      setErrMsg(err.message)
      setStatus('error')
    }
  }

  return { status, setStatus, errMsg, handleSubmit }
}

export default useMailForm
