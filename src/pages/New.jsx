import { useContext } from 'react'

import {
    useNavigate,
    useLocation
} from 'react-router-dom'

import { DiaryDispatchContext } from '../App'

import Header from '../component/Header'
import Button from '../component/Button'
import Editor from '../component/Editor'
import Receipt from '../component/Receipt'

import useTitle from '../hooks/useTitle'

const New = () => {

    useTitle('새로운 기록 | Bread New Day!')

    const nav = useNavigate()
    const location = useLocation()

    const { onCreate } = useContext(
        DiaryDispatchContext
    )

    // 새로운 디저트 기록 작성
    const onSubmit = (input) => {

        onCreate(input)

        nav('/', {
            replace: true,
            state: {
                month: input.createDate
            }
        })
    }

    return (
        <Receipt className="form-receipt">

            {/* 상단 헤더 */}
            <Header
                title="새로운 기록"

                leftChild={
                    <Button
                        text="‹"
                        type="MONTH"
                        label="뒤로가기"
                        onClick={() =>
                            nav('/', {
                                state: location.state
                            })
                        }
                    />
                }
            />

            {/* 페이지 제목 */}
            <div className="page-intro">

                <span className="eyebrow">
                    ORDER SHEET
                </span>

                <h1>NEW</h1>

                <p>
                    오늘의 디저트를 기록해 보세요
                </p>

            </div>

            {/* 디저트 기록 입력 */}
            <Editor
                onSubmit={onSubmit}
            />

        </Receipt>
    )
}

export default New