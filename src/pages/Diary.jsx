import {
  useParams,
  useNavigate,
  Navigate
} from 'react-router-dom'

import Header from '../component/Header'
import Button from '../component/Button'
import Viewer from '../component/Viewer'
import Receipt from '../component/Receipt'

import useDiary from '../hooks/useDiary'
import useTitle from '../hooks/useTitle'

export default function Diary() {

  const { id } = useParams()
  const nav = useNavigate()

  const item = useDiary(id)

  useTitle(
    `${item?.dessertName ?? '디저트 기록'} | Bread New Day!`
  )

  if (!item) {
    return <Navigate to="/" replace />
  }

  return (
    <Receipt className="detail-receipt">

      <Header
        title="디저트 기록"

        leftChild={
          <Button
            text="‹"
            type="MONTH"
            label="뒤로가기"
            onClick={() =>
              nav('/', {
                state: {
                  month: item.createDate
                }
              })
            }
          />
        }

        rightChild={
          <Button
            text="EDIT"
            type="EDIT"
            label="기록 수정"
            onClick={() => nav('/edit/' + id)}
          />
        }
      />

      <Viewer item={item} />

    </Receipt>
  )
}