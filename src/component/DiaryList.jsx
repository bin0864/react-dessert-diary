import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import DiaryItem from './DiaryItem'
import Button from './Button'

import './DiaryList.css'

const DiaryList = ({ data = [], pivotDate }) => {

  const nav = useNavigate()

  const [sortType, setSortType] = useState('latest')
  const [search, setSearch] = useState('')

  // 검색어 변경
  const onChangeSearch = (e) => {
    setSearch(e.target.value)
  }

  // 검색 필터링
  const getSearchedData = () => {

    const keyword = search.trim().toLowerCase()

    if (!keyword) {
      return data
    }

    return data.filter((item) =>
      [
        item.dessertName,
        item.shopName,
        item.content
      ].some((value) =>
        String(value ?? '')
          .toLowerCase()
          .includes(keyword)
      )
    )
  }

  // 정렬 방식 변경
  const onChangeSortType = (e) => {
    setSortType(e.target.value)
  }

  // 검색 결과 정렬
  const getSortedData = () => {

    return [...getSearchedData()].sort((a, b) => {

      if (sortType === 'oldest') {
        return Number(a.createDate) - Number(b.createDate)
      }

      return Number(b.createDate) - Number(a.createDate)
    })
  }

  const sortedData = getSortedData()

  return (
    <section
      className="DiaryList"
      aria-label="디저트 기록"
    >

      <div className="menu-bar">

        <select
          aria-label="기록 정렬"
          value={sortType}
          onChange={onChangeSortType}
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

      {/* 검색창 */}
      <div className="search-bar">

        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>

        <input
          type="text"
          value={search}
          onChange={onChangeSearch}
          placeholder="디저트, 가게, 감상평 검색"
          aria-label="디저트 기록 검색"
        />

        {search && (
          <button
            type="button"
            className="clear-search"
            aria-label="검색어 지우기"
            onClick={() => setSearch('')}
          >
            ×
          </button>
        )}

      </div>

      {/* 영수증 목록 제목 */}
      <div className="list-heading">
        <span>ITEM / TASTING NOTE</span>
        <span>PRICE</span>
      </div>

      {/* 디저트 목록 */}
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

            <div
              className="empty-paper"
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
                    d={
                      search.trim()
                        ? 'M14 25 H26'
                        : 'M13 23 Q20 32 27 23'
                    }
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

              <h3>
                {search.trim()
                  ? '검색 결과가 없어요'
                  : '아직 작성된 기록이 없어요!'}
              </h3>

              <p>
                {search.trim()
                  ? '다른 검색어로 찾아보세요'
                  : '오늘의 첫 디저트를 기록해 보세요'}
              </p>

              {search.trim() && (
                <button
                  type="button"
                  className="reset-search"
                  onClick={() => setSearch('')}
                >
                  전체 기록 보기
                </button>
              )}

            </div>

          </div>

        )}

      </div>

    </section>
  )
}

export default DiaryList