import request from '@/utils/request'
// 项目接口
// 项目列表
export function getProjectList() {
  return request({
    url: '/developer/getProjectList',
    method: 'get',
  })
}
// 新建项目
export function addProject(data) {
  return request({
    url: '/developer/addProject',
    method: 'post',
    data,
  })
}
// 查询单个地产信息
export function fetchSingleBuilding(floorId) {
  return request({
    url: '/estateManage/getBusinessRealEstateInfo',
    method: 'get',
    params: { floorId },
  })
}
