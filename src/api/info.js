import request from '@/utils/request'
// 平台信息接口
// 获取房源信息
export function getInfo() {
  return request({
    url: '/baseInfo/get',
    method: 'get',
  })
}
// 添加或更新平台信息
// "baseId": "string",
// "productMission": "string",
// "values": "string",
// "vision": "string"
export function setInfo(data) {
  return request({
    url: '/baseInfo/addOrUpdate',
    method: 'post',
    data,
  })
}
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
export function addRealTimeInfo(data) {
  return request({
    url: '/realTimeInfo/addRealTimeInfo',
    method: 'post',
    data,
  })
}
