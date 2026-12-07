import { getMood } from '../util/constants'

import './ReceiptSummary.css'

// 만족도
export function Happiness({
  value,
  description
}) {

  return (
    <section
      className="happiness"
      aria-label="디저트 만족도"
    >

      <h3 className="happiness-title">
        TOTAL HAPPINESS
      </h3>

      <strong className="happiness-number">

        {value === null
          ? '—'
          : `${value.toFixed(1)}%`}

      </strong>

      <p>{description}</p>

    </section>
  )
}

// 영수증 하단
export default function ReceiptFooter({
  happiness,
  caption
}) {

  return (
    <div className="receipt-footer">

      {/* 바코드 및 스티커 */}
      <div className="receipt-bottom">

        <div
          className="barcode"
          aria-hidden="true"
        />

        {happiness !== null && (

          <div className="mood-sticker">

            <small>
              BREAD NEW DAY
            </small>

            <b>
              {getMood(happiness)}
            </b>

            <span>
              SWEET MEMORIES
            </span>

          </div>

        )}

      </div>

      {/* 하단 문구 */}
      <div className="receipt-footer-text">

        {caption && (
          <span>{caption}</span>
        )}

        <p className="thank-you">
          THANK YOU
        </p>

        <p>
          HAVE A BREAD NEW DAY!
        </p>

      </div>

    </div>
  )
}