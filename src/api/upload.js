import request from '@/utils/request'
// 上传管理接口
// 上传地址
export function upload(data) {
  return request({
    url: '/file/upload',
    method: 'post',
    data,
  })
}
// 获取下载链接
export function download() {
  return request({
    url: '/file/download',
    method: 'get',
  })
}
