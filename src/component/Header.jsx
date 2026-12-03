import './Header.css'
export default function Header({ title, leftChild, rightChild }) {
  return <header className="Header"><div className="header_left">{leftChild}</div><h2 className="header_center">{title}</h2><div className="header_right">{rightChild}</div></header>
}
