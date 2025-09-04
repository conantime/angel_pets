// app.js
App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 初始化登录（不强制跳转）
    this.initLogin()
  },

  onShow() {
    // 小程序显示时执行
    console.log('小程序显示')
  },

  onHide() {
    // 小程序隐藏时执行
    console.log('小程序隐藏')
  },

  globalData: {
    userInfo: null,
    // 全局配置
    config: {
      apiBaseUrl: 'https://api.numberpets.com',
      imageBaseUrl: 'https://images.numberpets.com',
      // 默认位置（北京）
      defaultLocation: {
        latitude: 39.9042,
        longitude: 116.4074
      }
    },
    // 用户信息
    user: {
      id: null,
      nickname: '',
      avatar: '',
      pets: [],
      location: null
    },
    // 宠物信息
    pets: [],
    // 聊天列表
    chatList: [],
    // 订单列表
    orders: []
  },

  // 初始化登录
  initLogin() {
    // 检查本地存储的登录状态
    const token = wx.getStorageSync('token')
    const userInfo = wx.getStorageSync('userInfo')
    
    if (token && userInfo) {
      // 有本地登录信息，设置到全局数据
      this.globalData.user = {
        ...this.globalData.user,
        ...userInfo,
        isLoggedIn: true
      }
      this.globalData.userInfo = userInfo
      
      // 验证token是否有效
      this.validateToken(token)
    } else {
      // 没有登录信息，设置为未登录状态
      this.globalData.user = {
        ...this.globalData.user,
        isLoggedIn: false
      }
      this.globalData.userInfo = null
    }
  },

  // 微信登录
  wxLogin() {
    return new Promise((resolve, reject) => {
      wx.login({
        success: (res) => {
          console.log('微信登录成功', res.code)
          
          // 发送code到后端换取token
          this.request({
            url: '/api/auth/wx-login',
            method: 'POST',
            data: {
              code: res.code
            }
          }).then(response => {
            const { token, userInfo } = response.data
            
            // 保存登录信息到本地存储
            wx.setStorageSync('token', token)
            wx.setStorageSync('userInfo', userInfo)
            
            // 更新全局数据
            this.globalData.user = {
              ...this.globalData.user,
              ...userInfo,
              isLoggedIn: true
            }
            this.globalData.userInfo = userInfo
            
            console.log('登录成功', userInfo)
            resolve(response)
          }).catch(err => {
            console.error('登录失败', err)
            reject(err)
          })
        },
        fail: (err) => {
          console.error('微信登录失败', err)
          reject(err)
        }
      })
    })
  },

  // 获取用户信息（新版本API）
  getUserProfile() {
    return new Promise((resolve, reject) => {
      wx.getUserProfile({
        desc: '用于完善用户资料',
        success: (res) => {
          console.log('获取用户信息成功', res.userInfo)
          
          // 更新用户信息到后端
          this.request({
            url: '/api/user/update-profile',
            method: 'POST',
            data: {
              userInfo: res.userInfo
            }
          }).then(response => {
            // 更新本地存储和全局数据
            const userInfo = response.data
            wx.setStorageSync('userInfo', userInfo)
            
            this.globalData.user = {
              ...this.globalData.user,
              ...userInfo
            }
            this.globalData.userInfo = userInfo
            
            resolve(response)
          }).catch(err => {
            console.error('更新用户信息失败', err)
            reject(err)
          })
        },
        fail: (err) => {
          console.error('获取用户信息失败', err)
          reject(err)
        }
      })
    })
  },

  // 验证token
  validateToken(token) {
    this.request({
      url: '/api/auth/validate-token',
      method: 'GET'
    }).then(response => {
      console.log('token验证成功')
    }).catch(err => {
      console.error('token验证失败', err)
      // token无效，清除本地存储并重新登录
      this.logout()
    })
  },

  // 登出
  logout() {
    // 清除本地存储
    wx.removeStorageSync('token')
    wx.removeStorageSync('userInfo')
    
    // 清除全局数据
    this.globalData.user = {
      id: null,
      nickname: '',
      avatar: '',
      pets: [],
      location: null,
      isLoggedIn: false
    }
    this.globalData.userInfo = null
    
    console.log('已登出')
  },

  // 检查登录状态
  checkLoginStatus() {
    const token = wx.getStorageSync('token')
    const userInfo = wx.getStorageSync('userInfo')
    
    if (token && userInfo) {
      this.globalData.user.isLoggedIn = true
      this.globalData.userInfo = userInfo
      return true
    } else {
      this.globalData.user.isLoggedIn = false
      return false
    }
  },

  // 检查登录状态并跳转（可选）
  checkLoginAndRedirect(forceRedirect = false) {
    const isLoggedIn = this.checkLoginStatus()
    
    if (!isLoggedIn && forceRedirect) {
      // 只有在强制跳转时才跳转到登录页
      wx.navigateTo({
        url: '/pages/login/login'
      })
    }
    return isLoggedIn
  },

  // 获取用户位置
  getUserLocation() {
    return new Promise((resolve, reject) => {
      wx.getLocation({
        type: 'gcj02',
        success: (res) => {
          this.globalData.user.location = {
            latitude: res.latitude,
            longitude: res.longitude
          }
          resolve(res)
        },
        fail: (err) => {
          console.error('获取位置失败', err)
          reject(err)
        }
      })
    })
  },

  // 显示提示
  showToast(title, icon = 'none') {
    wx.showToast({
      title,
      icon,
      duration: 2000
    })
  },

  // 显示加载
  showLoading(title = '加载中...') {
    wx.showLoading({
      title,
      mask: true
    })
  },

  // 隐藏加载
  hideLoading() {
    wx.hideLoading()
  },

  // 网络请求
  request(options) {
    return new Promise((resolve, reject) => {
      wx.request({
        url: this.globalData.config.apiBaseUrl + options.url,
        method: options.method || 'GET',
        data: options.data || {},
        header: {
          'content-type': 'application/json',
          'Authorization': wx.getStorageSync('token') || ''
        },
        success: (res) => {
          if (res.statusCode === 200) {
            resolve(res.data)
          } else {
            reject(res)
          }
        },
        fail: (err) => {
          reject(err)
        }
      })
    })
  }
}) 