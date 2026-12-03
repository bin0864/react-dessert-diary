// 카테고리별 임시 사진. 실사 누끼 에셋으로 교체 예정.
const photos = {
  1: 'photo-1464305795204-6f5bbfc7fb81',
  2: 'photo-1499636136210-6f4ee915583e',
  3: 'photo-1555507036-ab1f4038808a',
  4: 'photo-1509365465985-25d11c17e812',
  5: 'photo-1563805042-7684c019e1cb',
  6: 'photo-1488477181946-6428a0291777',
}
export const getDessertImage = id => 'https://images.unsplash.com/' + (photos[id] || photos[1]) + '?auto=format&fit=crop&w=240&h=240&q=85'
