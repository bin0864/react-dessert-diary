// assets 폴더의 이미지 불러오기
const localImages = import.meta.glob(
    [
        '../assets/*.png',
        '../assets/desserts/*.png'
    ],
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
)

// 디저트 종류별 이미지 파일명
const imageNames = {
    1: 'cake.png',
    2: 'cookie.png',
    3: 'bread.png',
    4: 'tart.png',
    5: 'icecream.png',
    6: 'pudding.png'
}

// 디저트 ID에 해당하는 이미지 반환
export const getDessertImage = (dessertId) => {

    const fileName = imageNames[Number(dessertId)]

    if (!fileName) {
        return null
    }

    return (
        localImages[`../assets/${fileName}`] ||
        localImages[`../assets/desserts/${fileName}`] ||
        null
    )
}