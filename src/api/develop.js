import request from '@/utils/request'
// 开发商
// 设置开放商公司信息
export function setCompanyInfo(data) {
  return request({
    url: '/developer/setCompanyInfo',
    method: 'post',
    data,
  })
}
// 获取id对应的开放商信息
export function getCompanyInfo(userId) {
  return request({
    url: '/developer/getDeveloperCompanyInfo',
    method: 'get',
    params: { userId },
  })
}
