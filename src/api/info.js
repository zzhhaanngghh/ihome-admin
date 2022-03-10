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
