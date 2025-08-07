// pages/login/login.js
const app = getApp()

Page({
  data: {
    loading: false,
    agreed: false
  },

  onLoad(options) {
    // 检查是否已经登录
    if (app.checkLoginStatus()) {
      this.redirectToHome()
    }
  },

  // 微信登录（旧版本API）
  onGetUserInfo(e) {
    if (!this.data.agreed) {
      wx.showToast({
        title: '请先同意用户协议',
        icon: 'none'
      })
      return
    }

    if (e.detail.userInfo) {
      this.login(e.detail.userInfo)
    } else {
      wx.showToast({
        title: '获取用户信息失败',
        icon: 'none'
      })
    }
  },

  // 获取用户信息（新版本API）
  onGetUserProfile() {
    if (!this.data.agreed) {
      wx.showToast({
        title: '请先同意用户协议',
        icon: 'none'
      })
      return
    }

    this.setData({ loading: true })

    app.getUserProfile().then(() => {
      this.setData({ loading: false })
      this.redirectToHome()
    }).catch(err => {
      this.setData({ loading: false })
      console.error('获取用户信息失败', err)
      wx.showToast({
        title: '获取用户信息失败',
        icon: 'none'
      })
    })
  },

  // 登录处理
  login(userInfo) {
    this.setData({ loading: true })

    // 先执行微信登录
    app.wxLogin().then(() => {
      // 更新用户信息到后端
      return app.request({
        url: '/api/user/update-profile',
        method: 'POST',
        data: {
          userInfo: userInfo
        }
      })
    }).then(response => {
      // 更新本地存储和全局数据
      const updatedUserInfo = response.data
      wx.setStorageSync('userInfo', updatedUserInfo)
      
      app.globalData.user = {
        ...app.globalData.user,
        ...updatedUserInfo
      }
      app.globalData.userInfo = updatedUserInfo
      
      this.setData({ loading: false })
      this.redirectToHome()
    }).catch(err => {
      this.setData({ loading: false })
      console.error('登录失败', err)
      wx.showToast({
        title: '登录失败',
        icon: 'none'
      })
    })
  },

  // 跳转到首页
  redirectToHome() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  },

  // 协议勾选状态变化
  onAgreementChange(e) {
    this.setData({
      agreed: e.detail.value.includes('agree')
    })
  },

  // 显示用户协议
  showUserAgreement() {
    wx.navigateTo({
      url: '/pages/agreement/user-agreement'
    })
  },

  // 显示隐私政策
  showPrivacyPolicy() {
    wx.navigateTo({
      url: '/pages/agreement/privacy-policy'
    })
  }
}) 