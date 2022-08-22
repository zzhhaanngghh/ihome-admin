import request from '@/utils/request'
// 动态资讯接口
// 新建资讯
// browseCount (integer, optional): 浏览量 ,
// context (string, optional): 内容 ,
// imageUrl (string, optional): 图片 新增资讯时传入资源id ,
// infoId (string, optional): 资讯id ,
// publishDate (string, optional): 标题 ,
// publisherId (string, optional): 发布人id ,
// publisherName (string, optional): 发布人名称 ,
// subTitle (string, optional): 子标题 ,
// title (string, optional): 标题
export function addNews(data) {
  return request({
    url: '/realTimeInfo/addRealTimeInfo',
    method: 'post',
    data,
  })
}
export function editNews(data) {
  return request({
    url: '/realTimeInfo/updateRealTimeInfo',
    method: 'post',
    data,
  })
}

// 获取资讯信息列表
// browseCount (integer, optional): 浏览量 ,
// context (string, optional): 内容 ,
// imageUrl (string, optional): 图片 新增资讯时传入资源id ,
// infoId (string, optional): 资讯id ,
// publishDate (string, optional): 标题 ,
// publisherId (string, optional): 发布人id ,
// publisherName (string, optional): 发布人名称 ,
// subTitle (string, optional): 子标题 ,
// title (string, optional): 标题
export function getAllNews(data) {
  return request({
    url: '/realTimeInfo/realTimeInfoList',
    method: 'post',
    data,
  })
}

export function deleteNew(data) {
  return request({
    url: '/realTimeInfo/deleteRealTimeInfo',
    method: 'post',
    data,
  })
}
//获取单个资讯详情
export function getNewDetail(infoId) {
  return request({
    url: '/realTimeInfo/realTimeInfo',
    method: 'get',
    params: { infoId },
  })
}
