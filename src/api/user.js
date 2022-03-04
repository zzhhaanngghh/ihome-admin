import request from '@/utils/request'
import { encryptedData } from '@/utils/encrypt'
import { loginRSA, tokenName } from '@/config'

export function login(data) {
  // if (loginRSA) {
  //   data = await encryptedData(data)
  // }
  return request({
    url: '/user/login',
    method: 'post',
    data,
  })
}

export function getUserInfo() {
  return request({
    url: '/user/getUserInfo',
    method: 'get',
  })
}

// export function logout() {
//   return request({
//     url: '/logout',
//     method: 'post',
//   })
// }

export function register() {
  return request({
    url: '/register',
    method: 'post',
  })
}
export function getUserList(data) {
  return request({
    url: '/user/getUserInfoList',
    method: 'post',
    data,
  })
}
export function updateUserInfo(data) {
  return request({
    url: '/user/updateUserInfo',
    method: 'post',
    data,
  })
}
