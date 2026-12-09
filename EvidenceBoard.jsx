import ClueCard from './ClueCard'
export default function EvidenceBoard({ clues = [] }) { return <div className="board">{clues.map(clue => <ClueCard key={clue.id} clue={clue} />)}</div> }
