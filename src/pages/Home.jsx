import { useState, useContext } from 'react'
import { useLocation } from 'react-router-dom'

import { DiaryStateContext } from '../App'

import Header from '../component/Header'
import Button from '../component/Button'
import DiaryList from '../component/DiaryList'
import ReceiptSummary from '../component/ReceiptSummary'

import useTitle from '../hooks/useTitle'

const getMonthlyData = (pivotDate, data) => {

  const beginTime = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth(),
    1
  ).getTime()

  const endTime = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth() + 1,
    1
  ).getTime()

  return data.filter(
    (item) =>
      beginTime <= item.createDate &&
      item.createDate < endTime
  )
}

export default function Home() {

  useTitle('Bread New Day!')

  const location = useLocation()

  const [pivotDate, setPivotDate] = useState(
    () => new Date(location.state?.month ?? Date.now())
  )

  const data = useContext(DiaryStateContext)

  const moveMonth = (amount) => {

    setPivotDate((prev) =>
      new Date(
        prev.getFullYear(),
        prev.getMonth() + amount,
        1
      )
    )
  }

  const monthlyData = getMonthlyData(pivotDate, data)

  return (
    <main className="receipt receipt-enter">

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

      <Header
        title={
          pivotDate.getFullYear() +
          '년 ' +
          (pivotDate.getMonth() + 1) +
          '월'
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

      <DiaryList
        data={monthlyData}
        pivotDate={pivotDate}
      />

      <ReceiptSummary
        data={monthlyData}
        pivotDate={pivotDate}
      />

    </main>
  )
}