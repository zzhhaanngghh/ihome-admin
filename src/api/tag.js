import request from '@/utils/request'
// 标签管理接口
// add常量
// constantId (string, optional),
// constantType (integer, optional): 常量类型 1-进度 2-地产户型标签 ,
// constantValue (string, optional)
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
//获取type
// "typeDesc": "进度",
// "typeCode": "1"
// "typeDesc": "地产户型标签",
// "typeCode": "2"
// "typeDesc": "广告常量",
// "typeCode": "3"
// "typeDesc": "地产信息标签",
// "typeCode": "4"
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
// 修改常量
export function modConstant(data) {
  return request({
    url: '/constant/modConstant',
    method: 'post',
    data,
  })
}

// add house type
// typeId (string, optional): 房间类型id ,
// typeName (string, optional): 房间类型名称
export function addHouseType(data) {
  return request({
    url: '/houseTypeInfo/add',
    method: 'post',
    data,
  })
}
//获取进度
export function getHouseType() {
  return request({
    url: '/houseTypeInfo/getAll',
    method: 'get',
  })
}
