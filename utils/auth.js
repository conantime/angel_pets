// utils/auth.js
const app = getApp()

/**
 * 检查登录状态
 * @returns {boolean} 是否已登录
 */
function checkLogin() {
  return app.checkLoginStatus()
}

/**
 * 检查登录状态，如果未登录则跳转到登录页
 * @param {string} redirectUrl 登录成功后跳转的页面
 * @returns {boolean} 是否已登录
 */
function checkLoginAndRedirect(redirectUrl = '/pages/index/index') {
  const isLoggedIn = checkLogin()
  
  if (!isLoggedIn) {
    // 保存跳转地址
    wx.setStorageSync('redirectUrl', redirectUrl)
    
    // 跳转到登录页
    wx.navigateTo({
      url: '/pages/login/login'
    })
    return false
  }
  
  return true
}

/**
 * 获取用户信息
 * @returns {object} 用户信息
 */
function getUserInfo() {
  return app.globalData.userInfo || {}
}

/**
 * 获取用户ID
 * @returns {string|null} 用户ID
 */
function getUserId() {
  const userInfo = getUserInfo()
  return userInfo.id || null
}

/**
 * 检查是否有权限访问某个功能
 * @param {string} permission 权限名称
 * @returns {boolean} 是否有权限
 */
function hasPermission(permission) {
  const userInfo = getUserInfo()
  const permissions = userInfo.permissions || []
  return permissions.includes(permission)
}

/**
 * 登出
 */
function logout() {
  app.logout()
  
  // 跳转到登录页
  wx.reLaunch({
    url: '/pages/login/login'
  })
}

/**
 * 刷新登录状态
 */
function refreshLogin() {
  return app.wxLogin()
}

/**
 * 获取登录状态并更新页面数据
 * @param {object} page 页面实例
 * @param {string} userInfoKey 用户信息在页面数据中的键名
 * @param {string} isLoggedInKey 登录状态在页面数据中的键名
 */
function updatePageLoginStatus(page, userInfoKey = 'userInfo', isLoggedInKey = 'isLoggedIn') {
  const isLoggedIn = checkLogin()
  const userInfo = getUserInfo()
  
  page.setData({
    [isLoggedInKey]: isLoggedIn,
    [userInfoKey]: userInfo
  })
  
  return isLoggedIn
}

module.exports = {
  checkLogin,
  checkLoginAndRedirect,
  getUserInfo,
  getUserId,
  hasPermission,
  logout,
  refreshLogin,
  updatePageLoginStatus
} 