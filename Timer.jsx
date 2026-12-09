import useTimer from '../hooks/useTimer'
export default function Timer({ initialSeconds = 1800 }) { const time = useTimer(initialSeconds); return <strong>{`${Math.floor(time / 60)}:${String(time % 60).padStart(2, '0')}`}</strong> }
