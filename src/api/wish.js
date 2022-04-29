import request from '@/utils/request'
export function getWish(data) {
  return request({
    url: '/wishPool/getWishList',
    method: 'post',
  })
}
export function getWant(data) {
  return request({
    url: '/worker/getWorkerByPage',
    method: 'post',
    data,
  })
}
