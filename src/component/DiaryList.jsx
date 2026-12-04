import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DiaryItem from './DiaryItem'
import Button from './Button'
import './DiaryList.css'

export default function DiaryList({ data, pivotDate }) {
  const [sortType, setSortType] = useState('latest')
  const nav = useNavigate()
  const sortedData = [...data].sort((a,b) => sortType === 'latest' ? b.createDate-a.createDate : a.createDate-b.createDate)
  return (
    <section className="DiaryList" aria-label="디저트 기록">
      <div className="menu-bar">
        <select aria-label="기록 정렬" value={sortType} onChange={e => setSortType(e.target.value)}><option value="latest">최신순</option><option value="oldest">오래된순</option></select>
        <Button text="+ 새로운 기록" type="POSITIVE" onClick={() => nav('/new', { state: { month: pivotDate.getTime() } })}/>
      </div>
      <div className="list-heading"><span>ITEM / TASTING NOTE</span><span>PRICE</span></div>
      <div className="list-wrapper">
        {sortedData.length ? sortedData.map(item => <DiaryItem key={item.id} {...item}/>) :
          <div className="empty"><div className="empty-paper" aria-hidden="true">BREAD NEW DAY<br/>··········<br/>☻</div><h3>아직 달콤한 기록이 없어요</h3><p>오늘의 첫 디저트를 기록해 보세요</p></div>}
      </div>
    </section>
  )
}
