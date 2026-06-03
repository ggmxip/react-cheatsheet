export default function LiveExample({ label, children }) {
  return (
    <div className="live-example">
      {label && <p className="live-label">{label}</p>}
      <div className="live-body">{children}</div>
    </div>
  )
}
