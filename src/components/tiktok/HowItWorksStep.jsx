export default function HowItWorksStep({ step, title, items }) {
  return (
    <div className="how-step">
      <div className="how-step-number">{step}</div>
      <div className="how-step-content">
        <h3>{title}</h3>
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
