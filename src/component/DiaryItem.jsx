import { useNavigate } from 'react-router-dom'

import Button from './Button'
import DessertImage from './DessertImage'

import './DiaryItem.css'

// 날짜 형식 변경
const formatDate = (value) => {

    const date = new Date(value)

    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('.')
}

const DiaryItem = ({
    id,
    dessertId,
    createDate,
    dessertName,
    shopName,
    content,
    price,
    rating
}) => {

    const nav = useNavigate()

    const open = () => {
        nav('/diary/' + id)
    }

    return (
        <article className="DiaryItem">

            {/* 디저트 이미지 */}
            <button
                type="button"
                className="img-section"
                aria-label={dessertName + ' 상세 보기'}
                onClick={open}
            >

                <DessertImage
                    dessertId={dessertId}
                    size="sm"
                />

            </button>

            {/* 디저트 기록 정보 */}
            <button
                type="button"
                className="info-section"
                onClick={open}
            >

                <span className="created-date">
                    {formatDate(createDate)}
                </span>

                <strong className="dessert-name">
                    {dessertName}
                </strong>

                {shopName && (
                    <span className="shop-name">
                        {shopName}
                    </span>
                )}

                <span className="content">
                    {content}
                </span>

                {/* 별점 */}
                <span
                    className="rating"
                    aria-label={`만족도 ${rating}점 / 5점`}
                >

                    {'★'.repeat(rating)}

                    <span className="unfilled">
                        {'☆'.repeat(5 - rating)}
                    </span>

                </span>

            </button>

            {/* 가격 및 수정 버튼 */}
            <div className="button-section">

                <strong className="price">
                    ₩{price.toLocaleString('ko-KR')}
                </strong>

                <Button
                    text="EDIT"
                    type="EDIT"
                    label={dessertName + ' 수정하기'}
                    onClick={() =>
                        nav('/edit/' + id)
                    }
                />

            </div>

        </article>
    )
}

export default DiaryItem