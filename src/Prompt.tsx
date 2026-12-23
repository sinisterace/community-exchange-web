import { useState, useRef } from 'react'
import { instructions } from './examples'
import { ClipboardCheck } from './Icons'

export function Prompt({ text = instructions }: { text?: string }) {
  const body = useRef<HTMLParagraphElement>(null)
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied')
    } catch {
      const selection = window.getSelection()
      selection?.selectAllChildren(body.current!)
      setStatus('Use your device’s copy command.')
    }
  }
  return (
    <div className="sample-prompt">
      <p ref={body}>{text}</p>
      <div className="actions">
        <button className="button" onClick={copy}>
          <ClipboardCheck />
          Copy prompt
        </button>
        <span role="status">{status}</span>
      </div>
    </div>
  )
}
