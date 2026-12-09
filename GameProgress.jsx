export default function GameProgress({ progress = 0 }) { return <div><p>Investigation progress: {progress}%</p><progress value={progress} max="100" /></div> }
