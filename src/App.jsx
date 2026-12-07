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

import './App.css'
import './theme.css'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()
export const ThemeContext = createContext()

const DIARY_KEY = 'bread-new-day:diary'
const THEME_KEY = 'bread-new-day:theme'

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
    try {
      return localStorage.getItem(THEME_KEY) === 'dark'
        ? 'dark'
        : 'light'
    } catch {
      return 'light'
    }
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

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        'content',
        theme === 'dark' ? '#171815' : '#f2ebc6'
      )

    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch (error) {
      console.error('테마 저장 실패:', error)
    }

  }, [theme])

  // 테마 전환
  const toggleTheme = () => {
    setTheme((prev) =>
      prev === 'dark' ? 'light' : 'dark'
    )
  }

  // 기존 기록 불러오기
  useEffect(() => {

    try {
      const storedData = localStorage.getItem(DIARY_KEY)

      if (storedData === null) {
        return
      }

      const parsedData = JSON.parse(storedData)

      if (
        !Array.isArray(parsedData) ||
        parsedData.some((item) =>
          !item ||
          !Number.isSafeInteger(Number(item.id)) ||
          Number(item.id) < 1 ||
          !Number.isFinite(item.createDate) ||
          !Number.isFinite(item.price) ||
          !Number.isInteger(item.rating) ||
          item.rating < 1 ||
          item.rating > 5 ||
          typeof item.dessertName !== 'string' ||
          typeof item.content !== 'string'
        )
      ) {
        throw new Error('올바르지 않은 기록 데이터입니다.')
      }

      idRef.current = parsedData.reduce(
        (max, item) => Math.max(max, Number(item.id)),
        0
      ) + 1

      dispatch({
        type: 'INIT',
        data: parsedData
      })

    } catch (error) {

      console.error('기록 불러오기 실패:', error)
      setStorageError(true)

    } finally {

      setIsDataLoaded(true)
    }

  }, [])

  // 기록 저장
  useEffect(() => {

    if (!isDataLoaded || storageError) return

    try {
      localStorage.setItem(
        DIARY_KEY,
        JSON.stringify(data)
      )
    } catch (error) {
      console.error('기록 저장 실패:', error)
      setStorageError(true)
    }

  }, [data, isDataLoaded, storageError])

  // 기록 생성
  const onCreate = (input) => {
    dispatch({
      type: 'CREATE',
      data: {
        ...input,
        id: idRef.current++
      }
    })
  }

  // 기록 수정
  const onUpdate = (id, input) => {
    dispatch({
      type: 'UPDATE',
      data: {
        ...input,
        id: Number(id)
      }
    })
  }

  // 기록 삭제
  const onDelete = (id) => {
    dispatch({
      type: 'DELETE',
      id
    })
  }

  if (!isDataLoaded) {
    return (
      <p className="loading-message">
        기록을 불러오는 중입니다
      </p>
    )
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>

      {storageError && (
        <p className="storage-error" role="alert">
          저장소 오류로 현재 변경 내용이 저장되지 않아요
          기존 브라우저 저장 데이터를 확인해 주세요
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