import DessertImage from './DessertImage'

const DessertItem = ({
    dessertId,
    dessertName,
    isSelected,
    onClick
}) => {

    return (
        <button
            type="button"
            className={`DessertItem ${
                isSelected ? 'selected' : ''
            }`}
            aria-pressed={isSelected}
            onClick={onClick}
        >

            {/* 디저트 이미지 */}
            <DessertImage
                dessertId={dessertId}
                size="md"
            />

            {/* 디저트 이름 */}
            <span className="dessert-label">
                {dessertName}
            </span>

            {/* 선택 표시 */}
            {isSelected && (
                <span
                    className="selected-mark"
                    aria-hidden="true"
                >
                    ✓
                </span>
            )}

        </button>
    )
}

export default DessertItem