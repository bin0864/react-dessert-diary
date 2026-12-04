
const localImages = import.meta.glob(
  '../assets/dessert-*.png',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
)

const imageNames = {
  1: 'dessert-cake.png',
  2: 'dessert-cookie.png',
  3: 'dessert-bakery.png',
  4: 'dessert-baked.png',
  5: 'dessert-icecream.png',
  6: 'dessert-other.png'
}

// 이미지 준비 전 임시 사진
const fallbackImages = {
  1: 'photo-1464305795204-6f5bbfc7fb81',
  2: 'photo-1499636136210-6f4ee915583e',
  3: 'photo-1555507036-ab1f4038808a',
  4: 'photo-1509365465985-25d11c17e812',
  5: 'photo-1563805042-7684c019e1cb',
  6: 'photo-1488477181946-6428a0291777'
}

export const getDessertImage = (id) => {
  const fileName = imageNames[id] || imageNames[1]

  const localImage =
    localImages[`../assets/${fileName}`]

  if (localImage) {
    return localImage
  }

  const photo = fallbackImages[id] || fallbackImages[1]

  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=400&h=400&q=85`
}
