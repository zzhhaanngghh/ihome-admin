import request from '@/utils/request'
//获取所有用户角色
export function getAllAdminRole() {
  return request({
    url: '/menuMange/getAllAdminRole',
    method: 'get',
  })
}
//添加和更新角色
export function addOrUpdateAdminRole(data) {
  return request({
    url: '/menuMange/addOrUpdateAdminRole',
    method: 'post',
    data,
  })
}
//删除用户角色
export function doDelete(data) {
  return request({
    url: '/menuMange/deleteAdminRole',
    method: 'post',
    data,
  })
}
//菜单角色映射
export function addMap(data) {
  return request({
    url: '/menuMange/addMenuRoleMap',
    method: 'post',
    data,
  })
}
//
//获取菜单角色映射
export function getMap(id) {
  return request({
    url: '/menuMange/getMenuByRole',
    method: 'get',
    params: { roleId: id },
  })
}
