/**
 * @author chuzhixin 1204505056@qq.com （不想保留author可删除）
 * @description 登录、获取用户信息、退出登录、清除accessToken逻辑，不建议修改
 */

import Vue from 'vue'
import { getUserInfo, login, logout } from '@/api/user'
import {
  getAccessToken,
  removeAccessToken,
  setAccessToken,
} from '@/utils/accessToken'
import { resetRouter } from '@/router'
import { title, tokenName } from '@/config'

const state = () => ({
  accessToken: getAccessToken(),
  username: '',
  avatar: '',
  permissions: [],
  userId: '',
  phone: '',
  headerUrl: '',
})
const getters = {
  accessToken: (state) => state.accessToken,
  username: (state) => state.username,
  avatar: (state) => state.avatar,
  userId: (state) => state.userId,
  headerUrl: (state) => state.headerUrl,
  phone: (state) => state.phone,
  permissions: (state) => state.permissions,
}
const mutations = {
  setAccessToken(state, accessToken) {
    state.accessToken = accessToken
    setAccessToken(accessToken)
  },
  setUsername(state, username) {
    state.username = username
  },
  setUserId(state, userId) {
    state.userId = userId
  },
  setPhone(state, phone) {
    state.phone = phone
  },
  setHeaderUrl(state, headerUrl) {
    state.HeaderUrl = headerUrl
  },
  setAvatar(state, avatar) {
    state.avatar = avatar
  },
  setPermissions(state, permissions) {
    state.permissions = permissions
  },
}
const actions = {
  setPermissions({ commit }, permissions) {
    commit('setPermissions', permissions)
  },
  async login({ commit }, userInfo) {
    const { data } = await login(userInfo)
    if (data.status !== 0) {
      Vue.prototype.$baseMessage(data.message, 'error')
    }
    console.log(data)
    // if (data.status === 0) {
    const { body } = data
    const { authCode } = body
    const accessToken = authCode
    // } else {
    //   console.log(data.message)
    //   // Vue.prototype.$baseMessage('删除成功！', 'success')
    //   Vue.prototype.$baseMessage(data.message, 'error')
    // }

    if (accessToken) {
      commit('setAccessToken', accessToken)
      const hour = new Date().getHours()
      const thisTime =
        hour < 8
          ? '早上好'
          : hour <= 11
          ? '上午好'
          : hour <= 13
          ? '中午好'
          : hour < 18
          ? '下午好'
          : '晚上好'
      Vue.prototype.$baseNotify(`欢迎登录${title}`, `${thisTime}！`)
    } else {
      Vue.prototype.$baseMessage(
        `登录接口异常，未正确返回${tokenName}...`,
        'error'
      )
    }
  },
  async getUserInfo({ commit, state }) {
    // const { data } = await getUserInfo(state.accessToken)
    const { data } = await getUserInfo()
    if (!data) {
      Vue.prototype.$baseMessage('验证失败，请重新登录...', 'error')
      return false
    }
    const { body } = data
    let { permissions, userName, avatar, userId, phone, headerUrl } = body
    // if (permissions && userName && Array.isArray(permissions)) {
    if (userName && userId && phone) {
      // commit('setPermissions', permissions)
      commit('setUsername', userName)
      commit('setUserId', userId)
      commit('setPhone', phone)
      commit('setHeaderUrl', headerUrl)
      commit('setAvatar', avatar)
      // return permissions
      return
    } else {
      Vue.prototype.$baseMessage('用户信息接口异常', 'error')
      return false
    }
  },
  async logout({ dispatch }) {
    await logout()
    await dispatch('resetAccessToken')
    await resetRouter()
  },
  resetAccessToken({ commit }) {
    commit('setPermissions', [])
    commit('setAccessToken', '')
    removeAccessToken()
  },
}
export default { state, getters, mutations, actions }
