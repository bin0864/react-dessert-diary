import {
  createContext,
  useEffect,
  useReducer,
  useRef,
  useState
} from 'react'

import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import New from './pages/New'
import Edit from './pages/Edit'
import Diary from './pages/Diary'
import Notfound from './pages/Notfound'
import ThemeToggle from './component/ThemeToggle'

import './App.css'
import './theme.css'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()
export const ThemeContext = createContext()

const DIARY_KEY = 'bread-new-day:diary'
const THEME_KEY = 'bread-new-day:theme'

// Reducer
const reducer = (state, action) => {
  switch (action.type) {
    case 'INIT':
      return action.data

    case 'CREATE':
      return [action.data, ...state]

    case 'UPDATE':
      return state.map((item) =>
        String(item.id) === String(action.data.id)
          ? action.data
          : item
      )

    case 'DELETE':
      return state.filter(
        (item) => String(item.id) !== String(action.id)
      )

    default:
      return state
  }
}

function App() {

  // 테마 초기값
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_KEY)

    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  const [data, dispatch] = useReducer(reducer, [])
  const idRef = useRef(1)

  const [isDataLoaded, setIsDataLoaded] = useState(false)
  const [storageError, setStorageError] = useState(false)

  // 테마 적용 및 저장
  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    )

    localStorage.setItem(THEME_KEY, theme)

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    )

    if (themeColor) {
      themeColor.setAttribute(
        'content',
        theme === 'dark' ? '#171815' : '#f2ebc6'
      )
    }

  }, [theme])

  // 테마 변경
  const toggleTheme = () => {
    setTheme((prev) =>
      prev === 'dark' ? 'light' : 'dark'
    )
  }

  // 기존 디저트 기록 불러오기
  useEffect(() => {

    try {
      const storedData = localStorage.getItem(DIARY_KEY)

      if (!storedData) {
        idRef.current = 1
        return
      }

      const parsedData = JSON.parse(storedData)

      if (!Array.isArray(parsedData)) {
        throw new Error('올바르지 않은 데이터 형식입니다.')
      }

      let maxId = 0

      parsedData.forEach((item) => {
        if (Number(item.id) > maxId) {
          maxId = Number(item.id)
        }
      })

      idRef.current = maxId + 1

      dispatch({
        type: 'INIT',
        data: parsedData
      })

    } catch (error) {
      console.error('디저트 기록 불러오기 실패:', error)
      setStorageError(true)

    } finally {
      setIsDataLoaded(true)
    }

  }, [])

  // 디저트 기록 저장
  useEffect(() => {

    if (!isDataLoaded || storageError) return

    try {
      localStorage.setItem(
        DIARY_KEY,
        JSON.stringify(data)
      )
    } catch (error) {
      console.error('디저트 기록 저장 실패:', error)
      setStorageError(true)
    }

  }, [data, isDataLoaded, storageError])

  // 디저트 기록 생성
  const onCreate = (input) => {
    dispatch({
      type: 'CREATE',
      data: {
        ...input,
        id: idRef.current++
      }
    })
  }

  // 디저트 기록 수정
  const onUpdate = (id, input) => {
    dispatch({
      type: 'UPDATE',
      data: {
        ...input,
        id: Number(id)
      }
    })
  }

  // 디저트 기록 삭제
  const onDelete = (id) => {
    dispatch({
      type: 'DELETE',
      id
    })
  }

  if (!isDataLoaded) {
    return (
      <div className="loading-message">
        기록을 불러오는 중입니다
      </div>
    )
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>

      <ThemeToggle />

      {storageError && (
        <p className="storage-error" role="alert">
          기록 저장소를 사용할 수 없어요
          기존 데이터를 확인해 주세요
        </p>
      )}

      <DiaryStateContext.Provider value={data}>

        <DiaryDispatchContext.Provider
          value={{ onCreate, onUpdate, onDelete }}
        >

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new" element={<New />} />
            <Route path="/edit/:id" element={<Edit />} />
            <Route path="/diary/:id" element={<Diary />} />
            <Route path="*" element={<Notfound />} />
          </Routes>

        </DiaryDispatchContext.Provider>

      </DiaryStateContext.Provider>

    </ThemeContext.Provider>
  )
}

export default App