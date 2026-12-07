import { getDessertImage } from '../util/getDessertImage'
import './DessertImage.css'

const DessertImage = ({
    dessertId,
    size = 'md',
    alt = ''
}) => {

    const image = getDessertImage(dessertId)

    // 페이지별 이미지 크기
    const sizes = {
        sm: 76,
        md: 84,
        lg: 170
    }

    const imageSize = sizes[size] ?? 84

    return (
        <span
            className={`bnd-dessert-media bnd-dessert-media--${size}`}
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',

                position: 'relative',

                width: `min(var(--photo-size, ${imageSize}px), 100%)`,
                height: `var(--photo-size, ${imageSize}px)`,

                maxWidth: '100%',

                flexShrink: 0,
                overflow: 'hidden',

                margin: '0 auto',
                background: 'transparent'
            }}
        >

            {image ? (
                <img
                    className="bnd-dessert-photo"
                    src={image}
                    alt={alt}
                    draggable={false}
                    style={{
                        display: 'block',

                        position: 'static',

                        width: '100%',
                        height: '100%',

                        minWidth: 0,
                        minHeight: 0,

                        maxWidth: '100%',
                        maxHeight: '100%',

                        objectFit: 'contain',
                        objectPosition: 'center',

                        margin: 0,
                        padding: 0,

                        transform: 'none',

                        background: 'transparent',

                        pointerEvents: 'none'
                    }}
                />
            ) : (
                <span className="image-placeholder">
                    NO IMAGE
                </span>
            )}

        </span>
    )
}

export default DessertImage