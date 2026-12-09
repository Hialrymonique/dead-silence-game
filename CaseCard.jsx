import { Link } from 'react-router-dom'
export default function CaseCard({ case: item, unlocked, result }) {
  return (
    <article className={`card case-card${unlocked ? '' : ' is-locked'}`}>
      <img className="case-card-art" src={item.artwork} alt="" />
      <div className="case-card-content">
        <span className="difficulty">{item.difficulty} — {item.rank}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {result
          ? <Link className="secondary-button" to={`/game/${item.id}/result`}>Read filed report</Link>
          : unlocked
            ? <Link className="secondary-button" to={`/cases/${item.id}`}>Open case file</Link>
            : <span className="case-locked-label">Locked — file your previous report</span>}
      </div>
    </article>
  )
}
