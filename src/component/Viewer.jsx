import { getDessertImage } from '../util/getDessertImage'
import { getStringDate } from '../util/getStringDate'
import { dessertList, getMood } from '../util/constants'
import './Viewer.css'
export default function Viewer({ item }) {
  const category = dessertList.find(d => d.dessertId === item.dessertId)
  const happiness = item.rating * 20
  return (
    <div className="Viewer">
      <div className="detail-brand"><h1>bread new day</h1><p>RECEIPT NO {String(item.id).padStart(4, '0')}</p></div>
      <div className="detail-product">
        <img src={getDessertImage(item.dessertId)} alt={category?.dessertName || '디저트'} />
        <span className="eyebrow">{category?.label || 'DESSERT'}</span>
        <h2>{item.dessertName}</h2>
        {item.shopName && <p>{item.shopName}</p>}
      </div>
      <div className="detail-info">
        <div><span>DATE</span><strong>{getStringDate(new Date(item.createDate))}</strong></div>
        <div><span>PRICE</span><strong>₩{item.price.toLocaleString('ko-KR')}</strong></div>
        <div><span>RATING</span><strong aria-label={item.rating + '점 / 5점'}>{'★'.repeat(item.rating) + '☆'.repeat(5-item.rating)} &nbsp; {item.rating.toFixed(1)}</strong></div>
      </div>
      <section className="detail-note"><span className="eyebrow">TASTING NOTE</span><h3>오늘의 감상평</h3><p>{item.content}</p></section>
      <div className="happiness">
        <div><span>TOTAL HAPPINESS</span><strong className="happiness-number">{happiness}%</strong><p>오늘의 디저트 만족도</p></div>
        <div className="mood-sticker"><small>BREAD NEW DAY</small><b>{getMood(happiness)}</b></div>
      </div>
      <div className="receipt-footer"><div className="barcode" aria-hidden="true"/><p>HAVE A BREAD NEW DAY!</p></div>
    </div>
  )
}
