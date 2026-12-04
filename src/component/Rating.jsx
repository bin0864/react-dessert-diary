import { ratingLabels } from '../util/constants'
export default function Rating({ value, onChange }) {
  const rating = Number(value) || 0
  return (
    <div className="Rating">
      <div className="rating-stars" role={onChange ? 'group' : 'img'} aria-label={onChange ? '만족도 별점 선택' : '만족도 ' + rating + '점 / 5점'}>
        {[1, 2, 3, 4, 5].map(n => onChange
          ? <button key={n} type="button" aria-label={n + '점'} aria-pressed={n === rating} onClick={() => onChange(n)} className={n <= rating ? 'filled' : ''}>{n <= rating ? '★' : '☆'}</button>
          : <span key={n} aria-hidden="true" className={n <= rating ? 'filled' : ''}>{n <= rating ? '★' : '☆'}</span>)}
      </div>
      {onChange && <p>{rating ? ratingLabels[rating - 1] : '별점을 선택해 주세요'}</p>}
    </div>
  )
}
