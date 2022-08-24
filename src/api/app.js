import request from '@/utils/request'
// 开发商
// 设置开放商公司信息
export function uploadPkg(data) {
  return request({
    url: '/appPackage/uploadPackage',
    method: 'post',
    data,
  })
}
// 获取id对应的开放商信息
export function downloadPkg(Type) {
  return request({
    url: '/appPackage/getLastPackage',
    method: 'get',
    params: { packageType: Type },
  })
}
