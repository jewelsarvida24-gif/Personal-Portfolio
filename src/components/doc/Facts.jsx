// Label and value pairs, like the details list on the About Me page.
// rows: [['Name', 'Jewel R. Sarvida'], ...]
export default function Facts({ rows }) {
  return (
    <dl className="kv">
      {rows.map(([label, value]) => (
        <div className="kv-row" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
