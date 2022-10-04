import request from '@/utils/request'
// 平台信息接口
// 获取房源信息
export function getInfo() {
  return request({
    url: '/baseInfo/get',
    method: 'get',
  })
}
// 添加或更新平台信息
// "baseId": "string",
// "productMission": "string",
// "values": "string",
// "vision": "string"
export function setInfo(data) {
  return request({
    url: '/baseInfo/addOrUpdate',
    method: 'post',
    data,
  })
}
// 新建协议
export function addUserAgreement(data) {
  return request({
    url: '/user/addUserAgreement',
    method: 'post',
    data,
  })
}

// 新建协议
export function modUserAgreement(data) {
  return request({
    url: '/user/modUserAgreement',
    method: 'post',
    data,
  })
}
// 新建协议
export function getUserAgreement(id) {
  return request({
    url: '/user/userAgreement',
    method: 'get',
    params: { agreeId: id },
  })
}
