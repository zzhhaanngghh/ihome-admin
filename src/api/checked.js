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
// 获取问题列表
export function getQualityPage(data) {
  return request({
    url: '/qualityIssue/getQualityPage',
    method: 'post',
    data,
  })
}
// 更新问题（审核状态）
export function modQualityIssue(data) {
  return request({
    url: '/qualityIssue/modQualityIssue',
    method: 'post',
    data,
  })
}
//获取常量
export function getConstantId() {
  return request({
    url: '/realEstatePart/getRootPartList',
    method: 'get',
  })
}
