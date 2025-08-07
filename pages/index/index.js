// pages/index/index.js
const app = getApp()

Page({
  data: {
    banners: [
      {
        id: 1,
        image: 'https://images.numberpets.com/banner1.jpg',
        title: '宠物社区欢迎你',
        link: '/pages/topics/topics'
      },
      {
        id: 2,
        image: 'https://images.numberpets.com/banner2.jpg',
        title: '找附近遛狗服务',
        link: '/pages/walk-dog/walk-dog'
      },
      {
        id: 3,
        image: 'https://images.numberpets.com/banner3.jpg',
        title: '宠物用品商城',
        link: '/pages/shop/shop'
      }
    ],
    navItems: [
      {
        id: 1,
        icon: 'location-o',
        text: '遛狗服务',
        color: '#4CAF50',
        iconClass: 'nav-icon-walk',
        path: '/pages/walk-dog/walk-dog'
      },
      {
        id: 2,
        icon: 'friends-o',
        text: '宠物交友',
        color: '#FF9800',
        iconClass: 'nav-icon-friends',
        path: '/pages/pet-friends/pet-friends'
      },
      {
        id: 3,
        icon: 'shop-o',
        text: '宠物商城',
        color: '#FF5722',
        iconClass: 'nav-icon-shop',
        path: '/pages/shop/shop'
      },
      {
        id: 4,
        icon: 'chat-o',
        text: '话题讨论',
        color: '#2196F3',
        iconClass: 'nav-icon-topic',
        path: '/pages/topics/topics'
      },
      {
        id: 5,
        icon: 'video-o',
        text: '宠物视频',
        color: '#9C27B0',
        iconClass: 'nav-icon-video',
        path: '/pages/videos/videos'
      }
    ],
    nearbyWalks: [],
    hotTopics: [],
    recommendProducts: [],
    petVideos: [],
    loading: false
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    // 页面显示时刷新数据
    this.loadNearbyWalks()
  },

  onPullDownRefresh() {
    this.loadData()
    wx.stopPullDownRefresh()
  },

  // 加载数据
  loadData() {
    this.setData({ loading: true })
    
    Promise.all([
      this.loadNearbyWalks(),
      this.loadHotTopics(),
      this.loadRecommendProducts(),
      this.loadPetVideos()
    ]).finally(() => {
      this.setData({ loading: false })
    })
  },

  // 加载附近遛狗数据
  loadNearbyWalks() {
    return app.request({
      url: '/api/walks/nearby',
      method: 'GET',
      data: {
        latitude: app.globalData.user.location?.latitude || app.globalData.config.defaultLocation.latitude,
        longitude: app.globalData.user.location?.longitude || app.globalData.config.defaultLocation.longitude,
        limit: 3
      }
    }).then(res => {
      this.setData({
        nearbyWalks: res.data || []
      })
    }).catch(err => {
      console.error('加载附近遛狗失败', err)
      // 使用模拟数据
      this.setData({
        nearbyWalks: [
          {
            id: 1,
            user: {
              id: 1,
              nickname: '小明',
              avatar: 'https://images.numberpets.com/avatar1.jpg'
            },
            description: '需要帮忙遛狗，我家金毛很乖，时间灵活',
            location: '朝阳区三里屯',
            price: 50,
            tags: ['金毛', '1小时', '经验丰富'],
            createTime: '2小时前'
          },
          {
            id: 2,
            user: {
              id: 2,
              nickname: '小红',
              avatar: 'https://images.numberpets.com/avatar2.jpg'
            },
            description: '寻找遛狗伙伴，可以一起遛狗聊天',
            location: '海淀区中关村',
            price: 30,
            tags: ['泰迪', '2小时', '新手友好'],
            createTime: '4小时前'
          }
        ]
      })
    })
  },

  // 加载热门话题
  loadHotTopics() {
    return app.request({
      url: '/api/topics/hot',
      method: 'GET',
      data: { limit: 3 }
    }).then(res => {
      this.setData({
        hotTopics: res.data || []
      })
    }).catch(err => {
      console.error('加载热门话题失败', err)
      // 使用模拟数据
      this.setData({
        hotTopics: [
          {
            id: 1,
            title: '如何训练狗狗上厕所？',
            content: '分享一下训练狗狗上厕所的经验，希望对新手有帮助...',
            author: {
              id: 1,
              nickname: '宠物达人',
              avatar: 'https://images.numberpets.com/avatar3.jpg'
            },
            likes: 128,
            comments: 32,
            shares: 15,
            createTime: '1小时前'
          },
          {
            id: 2,
            title: '猫咪挑食怎么办？',
            content: '我家猫咪最近挑食严重，有什么好的解决方法吗？',
            author: {
              id: 2,
              nickname: '猫奴小美',
              avatar: 'https://images.numberpets.com/avatar4.jpg'
            },
            likes: 89,
            comments: 45,
            shares: 8,
            createTime: '3小时前'
          }
        ]
      })
    })
  },

  // 加载推荐商品
  loadRecommendProducts() {
    return app.request({
      url: '/api/products/recommend',
      method: 'GET',
      data: { limit: 4 }
    }).then(res => {
      this.setData({
        recommendProducts: res.data || []
      })
    }).catch(err => {
      console.error('加载推荐商品失败', err)
      // 使用模拟数据
      this.setData({
        recommendProducts: [
          {
            id: 1,
            name: '高级狗粮 10kg',
            price: 199,
            originalPrice: 299,
            image: 'https://images.numberpets.com/product1.jpg'
          },
          {
            id: 2,
            name: '猫咪玩具套装',
            price: 59,
            image: 'https://images.numberpets.com/product2.jpg'
          },
          {
            id: 3,
            name: '宠物智能喂食器',
            price: 399,
            originalPrice: 499,
            image: 'https://images.numberpets.com/product3.jpg'
          },
          {
            id: 4,
            name: '宠物清洁用品套装',
            price: 89,
            image: 'https://images.numberpets.com/product4.jpg'
          }
        ]
      })
    })
  },

  // 加载宠物视频
  loadPetVideos() {
    return app.request({
      url: '/api/videos/recommend',
      method: 'GET',
      data: { limit: 3 }
    }).then(res => {
      this.setData({
        petVideos: res.data || []
      })
    }).catch(err => {
      console.error('加载宠物视频失败', err)
      // 使用模拟数据
      this.setData({
        petVideos: [
          {
            id: 1,
            title: '可爱金毛的日常',
            cover: 'https://images.numberpets.com/video1.jpg',
            author: {
              id: 1,
              nickname: '金毛爸爸'
            }
          },
          {
            id: 2,
            title: '猫咪的搞笑瞬间',
            cover: 'https://images.numberpets.com/video2.jpg',
            author: {
              id: 2,
              nickname: '猫咪爱好者'
            }
          },
          {
            id: 3,
            title: '宠物训练技巧分享',
            cover: 'https://images.numberpets.com/video3.jpg',
            author: {
              id: 3,
              nickname: '训练师小王'
            }
          }
        ]
      })
    })
  },

  // 搜索输入
  onSearchInput(e) {
    const value = e.detail.value
    if (value.length > 0) {
      // 实现搜索功能
      console.log('搜索:', value)
    }
  },

  // 轮播图点击
  onBannerTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: item.link
    })
  },

  // 导航点击
  onNavTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: item.path
    })
  },

  // 遛狗项目点击
  onWalkTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/walk-dog/detail?id=${item.id}`
    })
  },

  // 话题点击
  onTopicTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/topics/detail?id=${item.id}`
    })
  },

  // 商品点击
  onProductTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/shop/detail?id=${item.id}`
    })
  },

  // 视频点击
  onVideoTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/videos/detail?id=${item.id}`
    })
  },

  // 导航到遛狗页面
  navigateToWalkDog() {
    wx.switchTab({
      url: '/pages/walk-dog/walk-dog'
    })
  },

  // 导航到话题页面
  navigateToTopics() {
    wx.navigateTo({
      url: '/pages/topics/topics'
    })
  },

  // 导航到商城页面
  navigateToShop() {
    wx.switchTab({
      url: '/pages/shop/shop'
    })
  },

  // 导航到视频页面
  navigateToVideos() {
    wx.navigateTo({
      url: '/pages/videos/videos'
    })
  }
}) 