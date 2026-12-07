import DessertImage from './DessertImage'
import { dessertList } from '../util/constants'

const DessertItem = ({
    dessertId,
    dessertName,
    isSelected,
    onClick
}) => {

    const dessert = dessertList.find(
        (item) =>
            Number(item.dessertId) === Number(dessertId)
    )

    return (
        <button
            type="button"
            className={`DessertItem ${
                isSelected ? 'selected' : ''
            }`}
            aria-pressed={isSelected}
            onClick={onClick}
        >

            <span className="selected-mark">
                {isSelected ? '✓' : ''}
            </span>

            <DessertImage
                dessertId={dessertId}
                size="md"
            />

            <span className="dessert-label">
                {dessertName}
            </span>

            <span className="dessert-en">
                {dessert?.label}
            </span>

        </button>
    )
}

export default DessertItem