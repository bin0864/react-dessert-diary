import { useNavigate } from 'react-router-dom'
import Button from './Button'
import { getDessertImage } from '../util/getDessertImage'
import './DiaryItem.css'

const formatDate = value => {
  const d = new Date(value)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('.')
}

export default function DiaryItem({ id, dessertId, createDate, dessertName, content, price, rating }) {
  const nav = useNavigate()
  return (
    <article className="DiaryItem">
      <button type="button" className="img-section" aria-label={dessertName + ' 상세 보기'} onClick={() => nav('/diary/' + id)}><img src={getDessertImage(dessertId)} alt="" /></button>
      <button type="button" className="info-section" onClick={() => nav('/diary/' + id)}>
        <span className="created-date">{formatDate(createDate)}</span>
        <strong className="dessert-name">{dessertName}</strong>
        <span className="content">{content}</span>
        <span className="rating" aria-label={'만족도 ' + rating + '점 / 5점'}>{'★'.repeat(rating)}<span className="unfilled">{'☆'.repeat(5 - rating)}</span></span>
      </button>
      <div className="button-section"><strong className="price">₩{price.toLocaleString('ko-KR')}</strong><Button text="EDIT" type="EDIT" label={dessertName + ' 수정하기'} onClick={() => nav('/edit/' + id)} /></div>
    </article>
  )
}
