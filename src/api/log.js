import request from '@/utils/request'
// 开发商
// 设置开放商公司信息
export function getLogs() {
  return request({
    url: '/log/getLogNames',
    method: 'get',
  })
}
// 获取id对应的开放商信息
export function downloadLog(logName) {
  return request({
    url: '/file/downloadLog',
    method: 'get',
    params: { logName },
  })
}
