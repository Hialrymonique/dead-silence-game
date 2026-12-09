export default function ConfirmationModal({ message, onConfirm }) {
  return <div className="card"><p>{message}</p><button className="primary-button" onClick={onConfirm}>Confirm</button></div>
}
