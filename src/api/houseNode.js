import request from '@/utils/request'
// 项目大事记，房屋节点接口
// 查询列表
export function getEventList(data) {
  return request({
    url: '/estateChronicleEvent/getList',
    method: 'post',
    data,
  })
}
// 修改单个信息
export function modSingleItem(data) {
  return request({
    url: '/estateChronicleEvent/mod',
    method: 'post',
    data,
  })
}
