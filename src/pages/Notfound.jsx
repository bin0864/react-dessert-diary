import { Link } from 'react-router-dom'

import Receipt from '../component/Receipt'
import useTitle from '../hooks/useTitle'

export default function Notfound() {

  useTitle(
    '페이지를 찾을 수 없어요 | Bread New Day!'
  )

  return (
    <Receipt className="placeholder">

      <h2>
        페이지를 찾을 수 없어요
      </h2>

      <Link to="/">
        메인으로 돌아가기
      </Link>

    </Receipt>
  )
}