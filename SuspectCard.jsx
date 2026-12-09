import { Link } from 'react-router-dom'
export default function SuspectCard({ suspect, caseId, interviewed = false }) {
  const portraits = { 1: 'eleanor-voss.svg', 2: 'marcus-hale.svg', 3: 'iris-chen.svg' }
  const portraitId = ((Number(suspect.id) - 1) % 3) + 1
  return <article className="card suspect-card"><img src={`/images/suspects/${portraits[portraitId]}`} alt="" /><div><h3>{suspect.name}</h3><p>{suspect.role}</p>{interviewed && <span className="interview-recorded">Interview recorded</span>}<Link className="secondary-button" to={`/game/${caseId}/suspects/${suspect.id}`}>Review profile</Link></div></article>
}
