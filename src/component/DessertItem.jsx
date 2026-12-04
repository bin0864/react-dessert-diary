import { getDessertImage } from '../util/getDessertImage'
export default function DessertItem({ dessertId, dessertName, isSelected, onClick }) {
  return (
    <button type="button" className={'DessertItem' + (isSelected ? ' selected' : '')} aria-pressed={isSelected} onClick={onClick}>
      <div className="dessert-photo"><img src={getDessertImage(dessertId)} alt="" /></div>
      <span>{dessertName}</span>
      {isSelected && <span className="selected-mark" aria-hidden="true">✓</span>}
    </button>
  )
}
