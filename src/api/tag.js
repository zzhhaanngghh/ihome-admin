import request from '@/utils/request'
// 标签管理接口
// add常量
// "constantId": "string",
// "constantType": 0,
// "constantValue": "string"
export function addConstant(data) {
  return request({
    url: '/constant/addConstant',
    method: 'post',
    data,
  })
}
//获取所有type
export function getAllTypes(params) {
  return request({
    url: '/constant/getAllTypes',
    method: 'get',
  })
}
//获取所有type
export function getByType(params) {
  return request({
    url: '/constant/getByType',
    method: 'get',
    params: params,
  })
}
//获取进度
export function getProgress(params) {
  return request({
    url: '/constant/getProgress',
    method: 'get',
  })
}
