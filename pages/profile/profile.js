// pages/profile/profile.js
const app = getApp()

Page({
  data: {
    userInfo: {},
    userStats: {
      pets: 0,
      posts: 0,
      likes: 0,
      followers: 0
    },
    cartCount: 0,
    unreadCount: 0,
    isLoggedIn: false
  },

  onLoad() {
    this.checkLoginStatus()
  },

  onShow() {
    this.loadUserInfo()
    this.loadUserStats()
    this.loadCartCount()
    this.loadUnreadCount()
  },

  // 检查登录状态
  checkLoginStatus() {
    const isLoggedIn = app.checkLoginStatus()
    this.setData({
      isLoggedIn
    })
    
    if (isLoggedIn) {
      this.setData({
        userInfo: app.globalData.userInfo || {}
      })
    }
  },

  // 加载用户信息
  loadUserInfo() {
    if (!this.data.isLoggedIn) return

    app.request({
      url: '/api/user/profile',
      method: 'GET'
    }).then(res => {
      this.setData({
        userInfo: res.data || {}
      })
    }).catch(err => {
      console.error('加载用户信息失败', err)
      // 使用模拟数据
      this.setData({
        userInfo: {
          nickname: '宠物爱好者',
          avatar: 'https://images.numberpets.com/avatar1.jpg',
          desc: '热爱宠物，分享快乐'
        }
      })
    })
  },

  // 加载用户统计
  loadUserStats() {
    if (!this.data.isLoggedIn) return

    app.request({
      url: '/api/user/stats',
      method: 'GET'
    }).then(res => {
      this.setData({
        userStats: res.data || {}
      })
    }).catch(err => {
      console.error('加载用户统计失败', err)
      // 使用模拟数据
      this.setData({
        userStats: {
          pets: 2,
          posts: 15,
          likes: 128,
          followers: 56
        }
      })
    })
  },

  // 加载购物车数量
  loadCartCount() {
    app.request({
      url: '/api/cart/count',
      method: 'GET'
    }).then(res => {
      this.setData({
        cartCount: res.data || 0
      })
    }).catch(err => {
      console.error('加载购物车数量失败', err)
      this.setData({
        cartCount: 3
      })
    })
  },

  // 加载未读消息数量
  loadUnreadCount() {
    if (!this.data.isLoggedIn) return

    app.request({
      url: '/api/chat/unread',
      method: 'GET'
    }).then(res => {
      this.setData({
        unreadCount: res.data || 0
      })
    }).catch(err => {
      console.error('加载未读消息失败', err)
      this.setData({
        unreadCount: 2
      })
    })
  },

  // 登录
  login() {
    app.showLoading('登录中...')
    
    // 先执行微信登录
    app.wxLogin().then(() => {
      // 微信登录成功后，获取用户信息
      return app.getUserProfile()
    }).then(() => {
      app.hideLoading()
      
      // 更新页面状态
      this.setData({
        userInfo: app.globalData.userInfo,
        isLoggedIn: true
      })
      
      // 重新加载用户数据
      this.loadUserInfo()
      this.loadUserStats()
      
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      })
    }).catch(err => {
      app.hideLoading()
      console.error('登录失败', err)
      
      wx.showToast({
        title: '登录失败',
        icon: 'error'
      })
    })
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 调用app的登出方法
          app.logout()
          
          // 更新页面状态
          this.setData({
            isLoggedIn: false,
            userInfo: {},
            userStats: {
              pets: 0,
              posts: 0,
              likes: 0,
              followers: 0
            }
          })
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          })
        }
      }
    })
  },

  // 导航到设置页面
  navigateToSettings() {
    wx.navigateTo({
      url: '/pages/profile/settings'
    })
  },

  // 导航到我的宠物
  navigateToMyPets() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-pets'
    })
  },

  // 导航到我的发布
  navigateToMyPosts() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-posts'
    })
  },

  // 导航到我的点赞
  navigateToMyLikes() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-likes'
    })
  },

  // 导航到我的关注
  navigateToMyFollowers() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-followers'
    })
  },

  // 导航到我的宠物互助
  navigateToMyWalks() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-walks'
    })
  },

  // 导航到我的订单
  navigateToMyOrders() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-orders'
    })
  },

  // 导航到购物车
  navigateToMyCart() {
    wx.navigateTo({
      url: '/pages/shop/cart'
    })
  },

  // 导航到我的收藏
  navigateToMyFavorites() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-favorites'
    })
  },

  // 导航到我的话题
  navigateToMyTopics() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-topics'
    })
  },

  // 导航到我的视频
  navigateToMyVideos() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/profile/my-videos'
    })
  },

  // 导航到我的聊天
  navigateToMyChats() {
    if (!this.data.isLoggedIn) {
      this.showLoginTip()
      return
    }
    wx.navigateTo({
      url: '/pages/chat/list'
    })
  },

  // 导航到帮助中心
  navigateToHelp() {
    wx.navigateTo({
      url: '/pages/profile/help'
    })
  },

  // 导航到意见反馈
  navigateToFeedback() {
    wx.navigateTo({
      url: '/pages/profile/feedback'
    })
  },

  // 导航到关于我们
  navigateToAbout() {
    wx.navigateTo({
      url: '/pages/profile/about'
    })
  },

  // 显示登录提示
  showLoginTip() {
    wx.showModal({
      title: '提示',
      content: '请先登录后再使用此功能',
      confirmText: '去登录',
      success: (res) => {
        if (res.confirm) {
          this.login()
        }
      }
    })
  }
}) 