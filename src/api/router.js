import request from '@/utils/request'

export function getRouterList(id) {
  return request({
    url: '/menuMange/getUserMenu',
    method: 'get',
    params: { userId: id },
  })
}
