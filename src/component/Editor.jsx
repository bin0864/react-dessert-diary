import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import DessertItem from './DessertItem'
import Rating from './Rating'

import { dessertList } from '../util/constants'
import { getStringDate } from '../util/getStringDate'

import './Editor.css'

export default function Editor({
    initData,
    onSubmit
}) {

    const nav = useNavigate()

    // 입력값 초기 설정
    const [input, setInput] = useState(() => ({

        createDate: getStringDate(
            initData
                ? new Date(initData.createDate)
                : new Date()
        ),

        dessertId: initData?.dessertId != null
            ? Number(initData.dessertId)
            : null,

        dessertName: initData?.dessertName ?? '',

        shopName: initData?.shopName ?? '',

        price: initData?.price ?? '',

        rating: initData?.rating ?? 0,

        content: initData?.content ?? ''

    }))

    const [error, setError] = useState('')

    // 입력값 변경
    const setField = (name, value) => {

        setInput((prev) => ({
            ...prev,
            [name]: value
        }))

        setError('')
    }

    // 일반 입력창 변경
    const change = (e) => {

        setField(
            e.target.name,
            e.target.value
        )
    }

    // 등록 및 수정 완료
    const submit = (e) => {

        e.preventDefault()

        const validDessert = dessertList.some(
            (item) => item.dessertId === input.dessertId
        )

        if (
            !input.createDate ||
            !validDessert ||
            !input.dessertName.trim() ||
            input.price === '' ||
            !Number.isInteger(input.rating) ||
            input.rating < 1 ||
            input.rating > 5 ||
            !input.content.trim()
        ) {

            setError(
                '날짜, 종류, 이름, 가격, 만족도와 감상평을 모두 입력해 주세요'
            )

            return
        }

        const createDate = new Date(
            input.createDate + 'T00:00:00'
        ).getTime()

        const price = Number(input.price)

        if (
            !Number.isFinite(createDate) ||
            !Number.isSafeInteger(price) ||
            price < 0 ||
            price > 999999999
        ) {

            setError(
                '날짜와 가격을 올바르게 입력해 주세요'
            )

            return
        }

        onSubmit({

            ...input,

            createDate,

            price,

            dessertName: input.dessertName.trim(),

            shopName: input.shopName.trim(),

            content: input.content.trim()

        })
    }

    return (
        <form
            className="Editor"
            onSubmit={submit}
        >

            {/* 01. 먹은 날짜 */}
            <section className="editor-section">

                <h3>
                    <span>01</span>
                    먹은 날짜
                </h3>

                <input
                    type="date"
                    aria-label="먹은 날짜"
                    name="createDate"
                    value={input.createDate}
                    onChange={change}
                    required
                />

            </section>

            {/* 02. 디저트 종류 */}
            <section className="editor-section">

                <h3>
                    <span>02</span>
                    디저트 종류
                </h3>

                <div className="dessert-grid">

                    {dessertList.map((item) => (

                        <DessertItem

                            key={item.dessertId}

                            dessertId={item.dessertId}

                            dessertName={item.dessertName}

                            isSelected={
                                item.dessertId === input.dessertId
                            }

                            onClick={() =>
                                setField(
                                    'dessertId',
                                    item.dessertId
                                )
                            }

                        />

                    ))}

                </div>

            </section>

            {/* 03. 디저트 정보 */}
            <section className="editor-section">

                <h3>
                    <span>03</span>
                    디저트 정보
                </h3>

                <label className="field">

                    디저트 이름

                    <input
                        name="dessertName"
                        value={input.dessertName}
                        onChange={change}
                        placeholder="예: 버터 크루아상"
                        maxLength={80}
                        required
                    />

                </label>

                <div className="field-pair">

                    <label className="field">

                        매장 이름 <small>선택</small>

                        <input
                            name="shopName"
                            value={input.shopName}
                            onChange={change}
                            placeholder="카페 또는 베이커리"
                            maxLength={80}
                        />

                    </label>

                    <label className="field">

                        가격 (원)

                        <input
                            name="price"
                            type="number"
                            min="0"
                            step="1"
                            max="999999999"
                            value={input.price}
                            onChange={change}
                            placeholder="0"
                            required
                        />

                    </label>

                </div>

            </section>

            {/* 04. 오늘의 만족도 */}
            <section className="editor-section">

                <h3>
                    <span>04</span>
                    오늘의 만족도
                </h3>

                <Rating
                    value={input.rating}
                    onChange={(n) =>
                        setField('rating', n)
                    }
                />

            </section>

            {/* 05. 감상평 */}
            <section className="editor-section">

                <h3>
                    <span>05</span>
                    오늘의 감상평
                </h3>

                <textarea
                    aria-label="오늘의 감상평"
                    name="content"
                    value={input.content}
                    onChange={change}
                    placeholder="맛과 향, 식감 등 기억하고 싶은 순간을 적어보세요"
                    rows="5"
                    maxLength={2000}
                    required
                />

                <div className="char-count">
                    {input.content.length} / 2000
                </div>

            </section>

            {/* 만족도 계산 */}
            <div className="editor-total">

                <span>TODAY'S HAPPINESS</span>

                <strong>
                    {input.rating
                        ? input.rating * 20 + '%'
                        : '—'}
                </strong>

            </div>

            {/* 오류 메시지 */}
            {error && (
                <p
                    className="form-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {/* 하단 버튼 */}
            <div className="editor-actions">

                <button
                    type="button"
                    className="Button DEFAULT"
                    onClick={() => nav('/')}
                >
                    취소하기
                </button>

                <button
                    type="submit"
                    className="Button POSITIVE"
                >
                    {initData
                        ? '수정 완료'
                        : '기록 완료'}
                </button>

            </div>

        </form>
    )
}