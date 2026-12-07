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

const Edit = () => {

    const { id } = useParams()

    const nav = useNavigate()

    // 기존 디저트 기록 불러오기
    const item = useDiary(id)

    const { onUpdate, onDelete } = useContext(
        DiaryDispatchContext
    )

    // 브라우저 탭 제목
    useTitle('기록 수정 | Bread New Day!')

    // 존재하지 않는 기록
    if (!item) {
        return <Navigate to="/" replace />
    }

    // 디저트 기록 수정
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

    // 디저트 기록 삭제
    const remove = () => {

        if (!window.confirm(
            '이 디저트 기록을 삭제할까요?'
        )) {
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

            {/* 상단 헤더 */}
            <Header
                title="기록 수정"

                leftChild={
                    <Button
                        text="‹"
                        type="MONTH"
                        label="뒤로가기"
                        onClick={() =>
                            nav('/diary/' + id)
                        }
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

            {/* 페이지 제목 */}
            <div className="page-intro">

                <span className="eyebrow">
                    RECEIPT NO {
                        String(id).padStart(4, '0')
                    }
                </span>

                <h1>EDIT</h1>

                <p>
                    기억하고 싶은 순간을 다시 정리해 보세요
                </p>

            </div>

            {/* 기존 기록 수정 */}
            <Editor
                key={id}
                initData={item}
                onSubmit={onSubmit}
            />

        </Receipt>
    )
}

export default Edit