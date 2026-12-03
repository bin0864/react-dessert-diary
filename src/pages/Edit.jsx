import { useParams, useNavigate } from 'react-router-dom'
import Header from '../component/Header'
import Button from '../component/Button'
export default function Edit() {
  const { id } = useParams()
  const nav = useNavigate()
  return <main className="receipt placeholder"><Header title="기록 수정" leftChild={<Button text="‹" label="메인으로" onClick={() => nav('/')} />} /><p>기록 번호 {id}</p><p>수정 화면은 다음 실습에서 구현할 예정입니다.</p></main>
}