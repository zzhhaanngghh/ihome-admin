import request from '@/utils/request'
// 审核接口
// 更新进度（审核状态）
export function updateProgress(data) {
  return request({
    url: '/progress/updateProgress',
    method: 'post',
    data,
  })
}
// 获取进度列表
export function getProgressList(data) {
  return request({
    url: '/progress/getProgressPageList',
    method: 'post',
    data,
  })
}
