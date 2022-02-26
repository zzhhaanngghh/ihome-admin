import request from '@/utils/request'
// 地产信息接口
// 获取房源信息
export function fetchHouseInfo(estateId) {
  return request({
    url: '/estateManage/getEstateInfo',
    method: 'get',
    params: estateId,
  })
}
// 获取房源信息列表
export function fetchHouseList(pageQueryVO) {
  return request({
    url: '/estateManage/getEstateInfoList',
    method: 'post',
    data: pageQueryVO,
  })
}
// 创建地产信息
export function createHouseInfo(realEstateVO) {
  return request({
    url: '/estateManage/createRealEstate',
    method: 'post',
    data: realEstateVO,
  })
}
// 获取房产审核列表
export function getPreviewList(estateReviewQueryVO) {
  return request({
    url: '/estateManage/getPreviewList',
    method: 'post',
    estateReviewQueryVO,
  })
}
// 审核房产信息
export function reviewRealEstate(realEstateVO) {
  return request({
    url: '/estateManage/reviewRealEstate',
    method: 'post',
    data: realEstateVO,
  })
}
