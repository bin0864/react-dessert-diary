import { getMood } from '../util/constants'
import './ReceiptSummary.css'
export default function ReceiptSummary({ data, pivotDate }) {
  const count = data.length
  const price = data.reduce((sum, item) => sum + item.price, 0)
  const happiness = count ? data.reduce((sum, item) => sum + item.rating, 0) / count * 20 : null
  return (
    <footer className="ReceiptSummary">
      <div className="summary-line"><span>TOTAL ITEMS</span><strong>{String(count).padStart(2, '0')}</strong></div>
      <div className="summary-line"><span>TOTAL PRICE</span><strong>₩{price.toLocaleString('ko-KR')}</strong></div>
      <div className="happiness">
        <div><span>TOTAL HAPPINESS</span><strong className="happiness-number">{happiness === null ? '—' : happiness.toFixed(1) + '%'}</strong><p>이번 달의 디저트 만족도</p></div>
        {happiness !== null && <div className="mood-sticker"><small>BREAD NEW DAY</small><b>{getMood(happiness)}</b></div>}
      </div>
      <div className="receipt-footer"><div className="barcode" aria-hidden="true"/><span>{pivotDate.getFullYear()} {String(pivotDate.getMonth()+1).padStart(2,'0')} · SWEET MEMORIES</span><p>HAVE A BREAD NEW DAY!</p></div>
    </footer>
  )
}
