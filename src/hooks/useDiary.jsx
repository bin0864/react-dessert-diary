import { useContext } from 'react'
import { DiaryStateContext } from '../App'
export default function useDiary(id) {
  const data = useContext(DiaryStateContext)
  return data.find(item => String(item.id) === String(id))
}
