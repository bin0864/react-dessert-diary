export const dessertList = [
    {
        dessertId: 1,
        dessertName: '케이크',
        label: 'CAKE'
    },
    {
        dessertId: 2,
        dessertName: '쿠키',
        label: 'COOKIE'
    },
    {
        dessertId: 3,
        dessertName: '베이커리',
        label: 'BAKERY'
    },
    {
        dessertId: 4,
        dessertName: '구움과자',
        label: 'BAKED'
    },
    {
        dessertId: 5,
        dessertName: '아이스크림',
        label: 'ICE CREAM'
    },
    {
        dessertId: 6,
        dessertName: '기타',
        label: 'OTHERS'
    }
]

export const ratingLabels = [
    '많이 아쉬웠어요',
    '조금 아쉬웠어요',
    '무난했어요',
    '맛있었어요',
    '정말 만족스러웠어요'
]

export const getMood = (happiness) =>
    happiness >= 90
        ? 'SO SWEET!'
        : happiness >= 70
        ? 'YUMMY!'
        : happiness >= 50
        ? 'NOT BAD'
        : happiness >= 30
        ? 'SO-SO'
        : 'OH, NO!'