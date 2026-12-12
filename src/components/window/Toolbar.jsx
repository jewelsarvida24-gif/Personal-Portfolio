import Icon from '../icons/Icon'
import { useCopy } from '../../hooks/useCopy'

function ToolButton({ icon, label, disabled, onClick }) {
  return (
    <button className="plain tb" type="button" disabled={disabled} onClick={onClick}>
      <Icon name={icon} size="s24" />
      <span>{label}</span>
    </button>
  )
}

// Back, Forward and Up move through folders. Copy copies the current address.
export default function Toolbar({ canBack, canForward, canUp, path, dispatch, id }) {
  const [copyLabel, copy] = useCopy('Copy')
  return (
    <div className="toolbar">
      <ToolButton icon="i-back" label="Back" disabled={!canBack} onClick={() => dispatch({ type: 'back', id })} />
      <ToolButton icon="i-fwd" label="Forward" disabled={!canForward} onClick={() => dispatch({ type: 'forward', id })} />
      <ToolButton icon="i-up" label="Up" disabled={!canUp} onClick={() => dispatch({ type: 'up', id })} />
      <span className="sep" aria-hidden="true" />
      <ToolButton icon="i-copy" label={copyLabel} onClick={() => copy(path)} />
      <ToolButton icon="i-paste" label="Paste" disabled />
    </div>
  )
}
