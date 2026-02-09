export default function RewardCard({ title, icon, rewards, highlight, tooltip }) {
  return (
    <div className={`reward-card ${highlight ? 'highlight' : ''}`}>
      <div className="reward-card-header">
        <span className="reward-icon" aria-hidden="true">{icon}</span>
        <h3>{title}</h3>
      </div>
      <ul>
        {rewards.map((reward) => (
          <li key={reward} data-tooltip={tooltip}>
            {reward}
          </li>
        ))}
      </ul>
    </div>
  )
}
