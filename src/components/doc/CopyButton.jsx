import { useCopy } from '../../hooks/useCopy'

// An XP-style button that copies text to the clipboard.
export default function CopyButton({ text }) {
  const [label, copy] = useCopy('Copy')
  return (
    <button type="button" onClick={() => copy(text)}>
      {label}
    </button>
  )
}
