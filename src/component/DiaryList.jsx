
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DiaryItem from './DiaryItem'
import Button from './Button'
import './DiaryList.css'

const DiaryList = ({ data = [], pivotDate }) => {
  const nav = useNavigate()

  const [sortType, setSortType] = useState('latest')

  const getSortedData = () => {
    return [...data].sort((a, b) => {
      if (sortType === 'oldest') {
        return a.createDate - b.createDate
      }

      return b.createDate - a.createDate
    })
  }

  const sortedData = getSortedData()

  return (
    <section className="DiaryList"
      aria-label="디저트 기록"
    >
      <div className="menu-bar">
        <select
          aria-label="기록 정렬"
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
        >
          <option value="latest">최신순</option>
          <option value="oldest">오래된순</option>
        </select>

        <Button
          text="+ 새로운 기록"
          type="POSITIVE"
          onClick={() =>
            nav('/new', {
              state: {
                month: pivotDate.getTime()
              }
            })
          }
        />
      </div>

      <div className="list-heading">
        <span>ITEM / TASTING NOTE</span>
        <span>PRICE</span>
      </div>

      <div className="list-wrapper">

        {sortedData.length > 0 ? (
          sortedData.map((item) => (
            <DiaryItem
              key={item.id}
              {...item}
            />
          ))
        ) : (
          <div className="empty">

            <div className="empty-paper"
              aria-hidden="true"
            >
              <div className="empty-paper-logo">
                bread
                <br />
                new day
              </div>

              <div className="empty-paper-line" />

              <div className="empty-paper-face">
                <svg viewBox="0 0 40 40">
                  <circle
                    cx="20"
                    cy="20"
                    r="19"
                    fill="#FBE34E"
                  />
                  <circle
                    cx="14"
                    cy="16"
                    r="1.7"
                    fill="#24241F"
                  />
                  <circle
                    cx="26"
                    cy="16"
                    r="1.7"
                    fill="#24241F"
                  />
                  <path
                    d="M13 23 Q20 32 27 23"
                    fill="none"
                    stroke="#24241F"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="empty-paper-line" />
            </div>

            <div className="empty-message">
              <h3>아직 작성된 기록이 없어요!</h3>

              <p>
                오늘의 첫 디저트를 기록해 보세요
              </p>
            </div>

          </div>
        )}

      </div>
    </section>
  )
}

export default DiaryList
