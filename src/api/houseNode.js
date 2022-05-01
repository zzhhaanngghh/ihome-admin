import request from '@/utils/request'
// 地产信息接口
// 查询地产信息列表
export function getEventList(data) {
  return request({
    url: '/estateChronicleEvent/getList',
    method: 'post',
    data,
  })
}
// 查询单个地产信息
// export function fetchSingleBuilding(floorId) {
//   return request({
//     url: '/estateManage/getBusinessRealEstateInfo',
//     method: 'get',
//     params: { floorId },
//   })
// }
