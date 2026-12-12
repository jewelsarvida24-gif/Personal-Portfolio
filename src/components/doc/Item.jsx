// A titled block inside a page: a bold title, a small grey line, then any content.
export default function Item({ title, meta, first = false, children }) {
  return (
    <div className={`item${first ? ' first' : ''}`}>
      <b>{title}</b>
      {meta && <small>{meta}</small>}
      {children}
    </div>
  )
}
