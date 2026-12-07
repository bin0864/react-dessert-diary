import { getStringDate } from '../util/getStringDate'
import { dessertList } from '../util/constants'

import DessertImage from './DessertImage'

import ReceiptFooter, {
    Happiness
} from './ReceiptFooter'

import './Viewer.css'

// 상세 영수증 정보 행
function ReceiptDataRow({
    label,
    children
}) {

    return (
        <div className="receipt-data-row">

            <span className="detail-label">
                {label}
            </span>

            <span
                className="leader"
                aria-hidden="true"
            />

            <strong>
                {children}
            </strong>

        </div>
    )
}

const Viewer = ({ item }) => {

    const category = dessertList.find(
        (dessert) =>
            dessert.dessertId === Number(item.dessertId)
    )

    const happiness = item.rating * 20

    return (
        <div className="Viewer">

            {/* 상세 페이지 브랜드 */}
            <div className="detail-brand">

                <h1>bread new day</h1>

                <p>
                    RECEIPT NO {
                        String(item.id).padStart(4, '0')
                    }
                </p>

            </div>

            {/* 디저트 대표 이미지 */}
            <div className="detail-product">

                <DessertImage
                    dessertId={item.dessertId}
                    size="lg"
                    alt={category?.dessertName || '디저트'}
                />

                <span className="eyebrow">
                    {category?.label || 'DESSERT'}
                </span>

                <h2>
                    {item.dessertName}
                </h2>

                {item.shopName && (
                    <p>{item.shopName}</p>
                )}

            </div>

            {/* 상세 정보 */}
            <div className="detail-info">

                <ReceiptDataRow label="DATE">

                    {getStringDate(
                        new Date(item.createDate)
                    )}

                </ReceiptDataRow>

                <ReceiptDataRow label="PRICE">

                    ₩{item.price.toLocaleString('ko-KR')}

                </ReceiptDataRow>

                <ReceiptDataRow label="RATING">

                    <span
                        aria-label={`${item.rating}점 / 5점`}
                    >

                        {'★'.repeat(item.rating) +
                            '☆'.repeat(5 - item.rating)}

                        {' '}

                        {item.rating.toFixed(1)}

                    </span>

                </ReceiptDataRow>

            </div>

            {/* 오늘의 감상평 */}
            <section className="detail-note">

                <span className="eyebrow">
                    TASTING NOTE
                </span>

                <h3>오늘의 감상평</h3>

                <p>
                    {item.content}
                </p>

            </section>

            {/* 만족도 */}
            <Happiness
                value={happiness}
                description="오늘의 디저트 만족도"
            />

            {/* 하단 스티커 및 바코드 */}
            <ReceiptFooter
                happiness={happiness}
                caption={`RECEIPT NO ${
                    String(item.id).padStart(4, '0')
                }`}
            />

        </div>
    )
}

export default Viewer