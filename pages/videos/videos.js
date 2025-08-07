// pages/videos/videos.js
const app = getApp()

Page({
  data: {
    videoList: [],
    loading: false,
    showFilterPopup: false,
    searchKeyword: '',
    currentCategory: 'all',
    filterForm: {
      videoTypes: [],
      sort: 'latest'
    },
    categories: [
      { id: 'all', name: '全部' },
      { id: 'cute', name: '萌宠日常' },
      { id: 'training', name: '训练技巧' },
      { id: 'care', name: '护理知识' },
      { id: 'funny', name: '搞笑瞬间' },
      { id: 'life', name: '生活分享' }
    ],
    videoTypes: ['日常记录', '训练教学', '护理知识', '搞笑娱乐', '其他'],
    page: 1,
    hasMore: true
  },

  onLoad() {
    this.loadVideoList()
  },

  onShow() {
    this.refreshData()
  },

  onPullDownRefresh() {
    this.refreshData()
    wx.stopPullDownRefresh()
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadMoreData()
    }
  },

  // 刷新数据
  refreshData() {
    this.setData({
      page: 1,
      hasMore: true,
      videoList: []
    })
    this.loadVideoList()
  },

  // 加载视频列表
  loadVideoList() {
    if (this.data.loading) return

    this.setData({ loading: true })

    const params = {
      page: this.data.page,
      limit: 10,
      keyword: this.data.searchKeyword,
      category: this.data.currentCategory,
      ...this.data.filterForm
    }

    app.request({
      url: '/api/videos/list',
      method: 'GET',
      data: params
    }).then(res => {
      const newList = res.data || []
      
      if (this.data.page === 1) {
        this.setData({
          videoList: newList,
          hasMore: newList.length === 10
        })
      } else {
        this.setData({
          videoList: [...this.data.videoList, ...newList],
          hasMore: newList.length === 10
        })
      }
    }).catch(err => {
      console.error('加载视频列表失败', err)
      // 使用模拟数据
      this.setData({
        videoList: [
          {
            id: 1,
            title: '可爱金毛的日常',
            description: '我家金毛的日常玩耍时光，超级可爱！',
            cover: 'https://images.numberpets.com/video1.jpg',
            duration: '2:30',
            author: {
              id: 1,
              nickname: '金毛爸爸',
              avatar: 'https://images.numberpets.com/avatar1.jpg'
            },
            tags: ['金毛', '日常', '可爱'],
            likes: 156,
            comments: 23,
            shares: 12,
            isLiked: false,
            isFollowed: false,
            createTime: '1小时前'
          },
          {
            id: 2,
            title: '猫咪的搞笑瞬间',
            description: '记录下猫咪的各种搞笑瞬间，太有趣了！',
            cover: 'https://images.numberpets.com/video2.jpg',
            duration: '1:45',
            author: {
              id: 2,
              nickname: '猫咪爱好者',
              avatar: 'https://images.numberpets.com/avatar2.jpg'
            },
            tags: ['猫咪', '搞笑', '日常'],
            likes: 89,
            comments: 15,
            shares: 8,
            isLiked: true,
            isFollowed: false,
            createTime: '3小时前'
          },
          {
            id: 3,
            title: '宠物训练技巧分享',
            description: '分享一些实用的宠物训练技巧，希望对大家有帮助。',
            cover: 'https://images.numberpets.com/video3.jpg',
            duration: '4:20',
            author: {
              id: 3,
              nickname: '训练师小王',
              avatar: 'https://images.numberpets.com/avatar3.jpg'
            },
            tags: ['训练', '技巧', '教学'],
            likes: 234,
            comments: 45,
            shares: 28,
            isLiked: false,
            isFollowed: true,
            createTime: '5小时前'
          }
        ]
      })
    }).finally(() => {
      this.setData({ loading: false })
    })
  },

  // 加载更多数据
  loadMoreData() {
    this.setData({
      page: this.data.page + 1
    })
    this.loadVideoList()
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    })
    // 防抖搜索
    clearTimeout(this.searchTimer)
    this.searchTimer = setTimeout(() => {
      this.refreshData()
    }, 500)
  },

  // 选择分类
  selectCategory(e) {
    const category = e.currentTarget.dataset.category
    this.setData({
      currentCategory: category.id
    })
    this.refreshData()
  },

  // 显示筛选弹窗
  showFilter() {
    this.setData({
      showFilterPopup: true
    })
  },

  // 隐藏筛选弹窗
  hideFilter() {
    this.setData({
      showFilterPopup: false
    })
  },

  // 重置筛选
  resetFilter() {
    this.setData({
      filterForm: {
        videoTypes: [],
        sort: 'latest'
      }
    })
  },

  // 确认筛选
  confirmFilter() {
    this.setData({
      showFilterPopup: false
    })
    this.refreshData()
  },

  // 切换视频类型
  toggleVideoType(e) {
    const type = e.currentTarget.dataset.type
    const videoTypes = [...this.data.filterForm.videoTypes]
    const index = videoTypes.indexOf(type)
    
    if (index > -1) {
      videoTypes.splice(index, 1)
    } else {
      videoTypes.push(type)
    }
    
    this.setData({
      'filterForm.videoTypes': videoTypes
    })
  },

  // 选择排序
  selectSort(e) {
    const sort = e.currentTarget.dataset.sort
    this.setData({
      'filterForm.sort': sort
    })
  },

  // 视频点击
  onVideoTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/videos/detail?id=${item.id}`
    })
  },

  // 点赞
  onLike(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    const index = this.data.videoList.findIndex(video => video.id === item.id)
    
    if (index > -1) {
      const videoList = [...this.data.videoList]
      const video = { ...videoList[index] }
      
      if (video.isLiked) {
        video.likes--
        video.isLiked = false
      } else {
        video.likes++
        video.isLiked = true
      }
      
      videoList[index] = video
      this.setData({ videoList })
      
      // 调用点赞API
      app.request({
        url: `/api/videos/${item.id}/like`,
        method: 'POST'
      }).catch(err => {
        console.error('点赞失败', err)
      })
    }
  },

  // 评论
  onComment(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    wx.navigateTo({
      url: `/pages/videos/detail?id=${item.id}&tab=comments`
    })
  },

  // 分享
  onShare(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  // 关注
  onFollow(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    const index = this.data.videoList.findIndex(video => video.id === item.id)
    
    if (index > -1) {
      const videoList = [...this.data.videoList]
      const video = { ...videoList[index] }
      video.isFollowed = !video.isFollowed
      videoList[index] = video
      this.setData({ videoList })
      
      // 调用关注API
      app.request({
        url: `/api/videos/${item.id}/follow`,
        method: 'POST'
      }).catch(err => {
        console.error('关注失败', err)
      })
    }
  },

  // 导航到发布页面
  navigateToPublish() {
    wx.navigateTo({
      url: '/pages/post/post?type=video'
    })
  },

  // 分享给朋友
  onShareAppMessage(e) {
    const item = e.target?.dataset?.item
    if (item) {
      return {
        title: item.title,
        path: `/pages/videos/detail?id=${item.id}`,
        imageUrl: item.cover
      }
    }
    return {
      title: '宠物社区 - 短视频',
      path: '/pages/videos/videos'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '宠物社区 - 短视频',
      query: '',
      imageUrl: 'https://images.numberpets.com/share.jpg'
    }
  }
}) 