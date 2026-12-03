import './Button.css'
export default function Button({ text, type = 'DEFAULT', onClick, label }) {
  return <button type="button" aria-label={label} onClick={onClick} className={'Button ' + type}>{text}</button>
}
