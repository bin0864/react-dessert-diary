import { useState, useContext } from 'react'
import { useLocation } from 'react-router-dom'

import { DiaryStateContext } from '../App'

import Header from '../component/Header'
import Button from '../component/Button'
import DiaryList from '../component/DiaryList'
import ReceiptSummary from '../component/ReceiptSummary'
import Receipt from '../component/Receipt'

import useTitle from '../hooks/useTitle'

// 월별 데이터 추출
const getMonthlyData = (pivotDate, data) => {

  const begin = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth(),
    1
  ).getTime()

  const end = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth() + 1,
    1
  ).getTime()

  return data.filter((item) =>
    begin <= item.createDate &&
    item.createDate < end
  )
}

export default function Home() {

  useTitle('Bread New Day!')

  const location = useLocation()

  const [pivotDate, setPivotDate] = useState(
    () => new Date(
      location.state?.month ?? Date.now()
    )
  )

  const data = useContext(DiaryStateContext)

  // 월 이동
  const moveMonth = (amount) => {

    setPivotDate((prev) =>
      new Date(
        prev.getFullYear(),
        prev.getMonth() + amount,
        1
      )
    )
  }

  const monthlyData = getMonthlyData(
    pivotDate,
    data
  )

  return (
    <Receipt className="receipt-enter">

      {/* 브랜드 */}
      <div className="brand">

        <span className="brand-kicker">
          PERSONAL DESSERT JOURNAL
        </span>

        <h1>
          Bread
          <br />
          New Day!
        </h1>

      </div>

      {/* 월별 헤더 */}
      <Header
        title={
          `${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`
        }

        leftChild={
          <Button
            text="‹"
            type="MONTH"
            label="이전 달"
            onClick={() => moveMonth(-1)}
          />
        }

        rightChild={
          <Button
            text="›"
            type="MONTH"
            label="다음 달"
            onClick={() => moveMonth(1)}
          />
        }
      />

      {/* 디저트 목록 */}
      <DiaryList
        data={monthlyData}
        pivotDate={pivotDate}
      />

      {/* 월별 결산 */}
      <ReceiptSummary
        data={monthlyData}
        pivotDate={pivotDate}
      />

    </Receipt>
  )
}