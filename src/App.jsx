import { createContext, useReducer, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import New from './pages/New'
import Edit from './pages/Edit'
import Diary from './pages/Diary'
import Notfound from './pages/Notfound'
import './App.css'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()

const now = new Date()
const date = (day, offset = 0) => new Date(now.getFullYear(), now.getMonth() + offset, day).getTime()
const mockData = [
  { id: 1, createDate: date(3), dessertId: 1, dessertName: '딸기 생크림 케이크', shopName: '', price: 8500, rating: 5, content: '부드럽고 많이 달지 않았다' },
  { id: 2, createDate: date(2), dessertId: 3, dessertName: '버터 크루아상', shopName: '', price: 4500, rating: 4, content: '바삭하고 버터 향이 좋았다' },
  { id: 3, createDate: date(1), dessertId: 2, dessertName: '초코칩 쿠키', shopName: '', price: 3800, rating: 5, content: '쫀득하고 초콜릿이 진했다' },
  { id: 4, createDate: date(7, -1), dessertId: 4, dessertName: '솔티 버터 휘낭시에', shopName: '', price: 3500, rating: 4, content: '고소한 버터 향이 좋았다' },
]

const reducer = (state, action) => {
  switch (action.type) {
    case 'INIT': return action.data
    case 'CREATE': return [action.data, ...state]
    case 'UPDATE': return state.map(item => String(item.id) === String(action.data.id) ? action.data : item)
    case 'DELETE': return state.filter(item => String(item.id) !== String(action.data.id))
    default: return state
  }
}

export default function App() {
  const [data, dispatch] = useReducer(reducer, mockData)
  const idRef = useRef(Math.max(...mockData.map(item => item.id)) + 1)
  const onCreate = input => dispatch({ type: 'CREATE', data: { ...input, id: idRef.current++ } })
  const onUpdate = (id, input) => dispatch({ type: 'UPDATE', data: { ...input, id: Number(id) } })
  const onDelete = id => dispatch({ type: 'DELETE', data: { id } })

  return (
    <DiaryStateContext.Provider value={data}>
      <DiaryDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<New />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/diary/:id" element={<Diary />} />
          <Route path="*" element={<Notfound />} />
        </Routes>
      </DiaryDispatchContext.Provider>
    </DiaryStateContext.Provider>
  )
}
