export default function LiveExample({ label, children }) {
  return (
    <div className="live-example">
      {label && <p className="live-label"><strong>{label}</strong></p>}
      <div className="live-body">{children}</div>
    </div>
  )
}
