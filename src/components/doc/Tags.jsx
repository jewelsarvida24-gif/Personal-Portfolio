// A row of small labels, for skills and tech stacks.
export default function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  )
}
