import ReceiptFooter, { Happiness } from './ReceiptFooter'

import './ReceiptSummary.css'

export default function ReceiptSummary({
  data,
  pivotDate
}) {

  // 전체 기록 수
  const count = data.length

  // 총금액
  const price = data.reduce(
    (sum, item) => sum + item.price,
    0
  )

  // 평균 만족도
  const happiness = count
    ? data.reduce(
        (sum, item) => sum + item.rating,
        0
      ) / count * 20
    : null

  // 영수증 날짜
  const month = `${pivotDate.getFullYear()} ${String(
    pivotDate.getMonth() + 1
  ).padStart(2, '0')}`

  return (
    <footer className="ReceiptSummary">

      {/* 월별 결산 */}
      <div className="summary-rows">

        <div className="summary-row">

          <span className="summary-label">
            TOTAL ITEMS
          </span>

          <span
            className="leader"
            aria-hidden="true"
          />

          <strong className="summary-value">
            {String(count).padStart(2, '0')}
          </strong>

        </div>

        <div className="summary-row">

          <span className="summary-label">
            TOTAL PRICE
          </span>

          <span
            className="leader"
            aria-hidden="true"
          />

          <strong className="summary-value price-value">
            ₩{price.toLocaleString('ko-KR')}
          </strong>

        </div>

      </div>

      {/* 만족도 */}
      <Happiness
        value={happiness}
        description="이번 달의 디저트 만족도"
      />

      {/* 영수증 하단 */}
      <ReceiptFooter
        happiness={happiness}
        caption={`${month} · SWEET MEMORIES`}
      />

    </footer>
  )
}