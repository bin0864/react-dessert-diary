import { useContext } from 'react'

import {
  useNavigate,
  useParams,
  Navigate
} from 'react-router-dom'

import { DiaryDispatchContext } from '../App'

import Header from '../component/Header'
import Button from '../component/Button'
import Editor from '../component/Editor'
import Receipt from '../component/Receipt'

import useDiary from '../hooks/useDiary'
import useTitle from '../hooks/useTitle'

export default function Edit() {

  const { id } = useParams()
  const nav = useNavigate()

  const item = useDiary(id)

  const { onUpdate, onDelete } = useContext(
    DiaryDispatchContext
  )

  useTitle('기록 수정 | Bread New Day!')

  if (!item) {
    return <Navigate to="/" replace />
  }

  // 기록 수정
  const onSubmit = (input) => {

    if (!window.confirm('기록을 수정할까요?')) {
      return
    }

    onUpdate(id, input)

    nav('/', {
      replace: true,
      state: {
        month: input.createDate
      }
    })
  }

  // 기록 삭제
  const remove = () => {

    if (!window.confirm('이 디저트 기록을 삭제할까요?')) {
      return
    }

    onDelete(id)

    nav('/', {
      replace: true,
      state: {
        month: item.createDate
      }
    })
  }

  return (
    <Receipt className="form-receipt">

      <Header
        title="기록 수정"

        leftChild={
          <Button
            text="‹"
            type="MONTH"
            label="뒤로가기"
            onClick={() => nav('/diary/' + id)}
          />
        }

        rightChild={
          <Button
            text="삭제"
            type="DELETE"
            onClick={remove}
          />
        }
      />

      <div className="page-intro">

        <span className="eyebrow">
          RECEIPT NO {String(id).padStart(4, '0')}
        </span>

        <h1>Edit Day</h1>

        <p>
          기억하고 싶은 순간을 다시 정리해 보세요
        </p>

      </div>

      <Editor
        key={id}
        initData={item}
        onSubmit={onSubmit}
      />

    </Receipt>
  )
}