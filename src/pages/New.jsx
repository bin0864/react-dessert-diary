import { useNavigate } from 'react-router-dom'
import Header from '../component/Header'
import Button from '../component/Button'
export default function New() {
  const nav = useNavigate()
  return <main className="receipt placeholder"><Header title="새로운 기록" leftChild={<Button text="‹" label="메인으로" onClick={() => nav('/')} />} /><p>등록 화면은 다음 실습에서 구현할 예정입니다.</p></main>
}