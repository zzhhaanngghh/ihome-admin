/**

 * @description router全局配置，如有必要可分文件抽离，其中asyncRoutes只有在intelligence模式下才会用到，vip文档中已提供路由的基础图标与小清新图标的配置方案，请仔细阅读
 */

import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/layouts'
import EmptyLayout from '@/layouts/EmptyLayout'
import { publicPath, routerMode } from '@/config'

Vue.use(VueRouter)
export const constantRoutes = [
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true,
  },
  {
    path: '/register',
    component: () => import('@/views/register/index'),
    hidden: true,
  },
  {
    path: '/401',
    name: '401',
    component: () => import('@/views/401'),
    hidden: true,
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/404'),
    hidden: true,
  },
]

export const asyncRoutes = [
  {
    path: '/',
    component: Layout,
    redirect: '/index',
    children: [
      {
        path: 'index',
        name: 'Index',
        component: () => import('@/views/index/index'),
        meta: {
          title: '首页',
          icon: 'home',
          affix: true,
        },
      },
    ],
  },
  {
    path: '/users-management',
    component: Layout,
    redirect: 'noRedirect',
    meta: {
      title: '用户管理',
      icon: 'users',
      permissions: ['admin'],
    },
    children: [
      {
        path: 'list',
        name: 'UsersList',
        component: () => import('@/views/users/list'),
        meta: {
          title: '用户列表',
          icon: 'user-friends',
          permissions: ['admin'],
        },
      },
      {
        path: 'suggest',
        name: 'UsersSuggest',
        component: () => import('@/views/users/suggest'),
        meta: {
          title: '用户建议',
          icon: 'hands-helping',
          permissions: ['admin'],
        },
      },
      {
        path: 'resident',
        name: 'UsersResident',
        component: () => import('@/views/users/resident'),
        meta: {
          title: '驻场人员',
          icon: 'people-carry',
          permissions: ['admin'],
        },
      },
    ],
  },
  {
    path: '/building',
    component: Layout,
    redirect: 'noRedirect',
    meta: {
      title: '楼盘管理',
      icon: 'building',
      permissions: ['admin'],
    },
    children: [
      {
        path: 'list',
        name: 'BuildingList',
        component: () => import('@/views/building/list'),
        meta: {
          title: '楼盘列表',
          icon: 'list',
          permissions: ['admin'],
        },
      },
      {
        path: 'add',
        name: 'BuildingAdd',
        component: () => import('@/views/building/add'),
        meta: {
          title: '添加楼盘',
          icon: 'plus-square',
          permissions: ['admin'],
        },
      },
    ],
  },
  {
    path: '/house',
    component: Layout,
    redirect: 'noRedirect',
    meta: {
      title: '房屋管理',
      icon: 'home',
      permissions: ['admin'],
    },
    children: [
      {
        path: 'list',
        name: 'HouseList',
        component: () => import('@/views/house/list'),
        meta: {
          title: '房屋列表',
          icon: 'warehouse',
        },
      },
      {
        path: 'add',
        name: 'HouseAdd',
        component: () => import('@/views/house/add'),
        meta: {
          title: '添加房屋',
          icon: 'plus-circle',
        },
      },
      {
        path: 'audit',
        name: 'HouseAudit',
        component: () => import('@/views/house/audit'),
        meta: {
          title: '房屋审核',
          icon: 'check-double',
        },
      },
    ],
  },
  {
    path: '/setting',
    component: Layout,
    redirect: 'noRedirect',
    meta: {
      title: '系统设置',
      icon: 'cogs',
      permissions: ['admin'],
    },
    children: [
      {
        path: 'ad',
        name: 'AD',
        component: () => import('@/views/setting/ad'),
        meta: {
          title: '广告配置',
          icon: 'tv',
        },
      },
      {
        path: 'authority',
        name: 'Authority',
        component: () => import('@/views/setting/authority'),
        meta: {
          title: '权限配置',
          icon: 'shield-alt',
        },
      },
      {
        path: 'edit',
        name: 'Editor',
        component: () => import('@/views/editor/index'),
        meta: {
          title: '文章编写',
          permissions: ['admin'],
          badge: 'New',
          icon: 'edit',
        },
      },
    ],
  },
  {
    path: '/vab',
    component: Layout,
    redirect: 'noRedirect',
    name: 'Vab',
    // hidden: true,
    alwaysShow: true,
    meta: { title: '组件', icon: 'box-open' },
    children: [
      {
        path: 'permissions',
        name: 'Permission',
        component: () => import('@/views/vab/permissions/index'),
        meta: {
          title: '角色权限',
          permissions: ['admin', 'editor'],
        },
      },
      {
        path: 'table',
        component: () => import('@/views/vab/table/index'),
        name: 'Table',
        meta: {
          title: '表格',
          permissions: ['admin'],
        },
      },
      {
        path: 'webSocket',
        name: 'WebSocket',
        component: () => import('@/views/vab/webSocket/index'),
        meta: { title: 'webSocket', permissions: ['admin'] },
      },
      {
        path: 'form',
        name: 'Form',
        component: () => import('@/views/vab/form/index'),
        meta: { title: '表单', permissions: ['admin'] },
      },
      {
        path: 'element',
        name: 'Element',
        component: () => import('@/views/vab/element/index'),
        meta: { title: '常用组件', permissions: ['admin'] },
      },
      {
        path: 'tree',
        name: 'Tree',
        component: () => import('@/views/vab/tree/index'),
        meta: { title: '树', permissions: ['admin'] },
      },
      {
        path: 'verify',
        name: 'Verify',
        component: () => import('@/views/vab/verify/index'),
        meta: { title: '验证码', permissions: ['admin'] },
      },
      {
        path: 'magnifier',
        name: 'Magnifier',
        component: () => import('@/views/vab/magnifier/index'),
        meta: { title: '放大镜', permissions: ['admin'] },
      },
      {
        path: 'loading',
        name: 'Loading',
        component: () => import('@/views/vab/loading/index'),
        meta: { title: 'loading', permissions: ['admin'] },
      },
      {
        path: 'player',
        name: 'Player',
        component: () => import('@/views/vab/player/index'),
        meta: { title: '视频播放器', permissions: ['admin'] },
      },
      {
        path: 'markdownEditor',
        name: 'MarkdownEditor',
        component: () => import('@/views/vab/markdownEditor/index'),
        meta: { title: 'markdown编辑器', permissions: ['admin'] },
      },
      {
        path: 'backToTop',
        name: 'BackToTop',
        component: () => import('@/views/vab/backToTop/index'),
        meta: { title: '返回顶部', permissions: ['admin'] },
      },
      {
        path: 'lodash',
        name: 'Lodash',
        component: () => import('@/views/vab/lodash/index'),
        meta: { title: 'lodash', permissions: ['admin'] },
      },
      {
        path: 'smallComponents',
        name: 'SmallComponents',
        component: () => import('@/views/vab/smallComponents/index'),
        meta: { title: '小组件', permissions: ['admin'] },
      },

      {
        path: 'upload',
        name: 'Upload',
        component: () => import('@/views/vab/upload/index'),
        meta: { title: '上传', permissions: ['admin'] },
      },
      {
        path: 'log',
        name: 'Log',
        component: () => import('@/views/vab/errorLog/index'),
        meta: { title: '错误日志模拟', permissions: ['admin'] },
      },
      {
        path: 'https://github.com/chuzhixin/vue-admin-beautiful?utm_source=gold_browser_extension',
        name: 'ExternalLink',
        meta: {
          title: '外链',
          target: '_blank',
          permissions: ['admin', 'editor'],
          badge: 'New',
        },
      },
      {
        path: 'more',
        name: 'More',
        component: () => import('@/views/vab/more/index'),
        meta: { title: '关于', permissions: ['admin'] },
      },
    ],
  },
  {
    path: '/personnelManagement',
    component: Layout,
    redirect: 'noRedirect',
    hidden: true,
    name: 'PersonnelManagement',
    meta: { title: '配置', icon: 'users-cog', permissions: ['admin'] },
    children: [
      {
        path: 'userManagement',
        name: 'UserManagement',
        component: () =>
          import('@/views/personnelManagement/userManagement/index'),
        meta: { title: '用户管理' },
      },
      {
        path: 'roleManagement',
        name: 'RoleManagement',
        component: () =>
          import('@/views/personnelManagement/roleManagement/index'),
        meta: { title: '角色管理' },
      },
      {
        path: 'menuManagement',
        name: 'MenuManagement',
        component: () =>
          import('@/views/personnelManagement/menuManagement/index'),
        meta: { title: '菜单管理', badge: 'New' },
      },
    ],
  },
  {
    path: '/error',
    component: EmptyLayout,
    redirect: 'noRedirect',
    hidden: true,
    name: 'Error',
    meta: { title: '错误页', icon: 'bug' },
    children: [
      {
        path: '401',
        name: 'Error401',
        component: () => import('@/views/401'),
        meta: { title: '401' },
      },
      {
        path: '404',
        name: 'Error404',
        component: () => import('@/views/404'),
        meta: { title: '404' },
      },
    ],
  },
  {
    path: '*',
    redirect: '/404',
    hidden: true,
  },
]

const router = new VueRouter({
  base: publicPath,
  mode: routerMode,
  scrollBehavior: () => ({
    y: 0,
  }),
  routes: constantRoutes,
})

export function resetRouter() {
  location.reload()
}

export default router
