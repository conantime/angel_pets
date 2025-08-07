// pages/topics/topics.js
const app = getApp()

Page({
  data: {
    topicList: [],
    loading: false,
    showFilterPopup: false,
    searchKeyword: '',
    currentCategory: 'all',
    filterForm: {
      topicTypes: [],
      sort: 'latest'
    },
    categories: [
      { id: 'all', name: '全部' },
      { id: 'care', name: '宠物护理' },
      { id: 'training', name: '训练技巧' },
      { id: 'health', name: '健康医疗' },
      { id: 'food', name: '饮食营养' },
      { id: 'behavior', name: '行为解读' },
      { id: 'life', name: '生活分享' }
    ],
    topicTypes: ['经验分享', '求助咨询', '知识科普', '情感交流', '其他'],
    page: 1,
    hasMore: true
  },

  onLoad() {
    this.loadTopicList()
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
      topicList: []
    })
    this.loadTopicList()
  },

  // 加载话题列表
  loadTopicList() {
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
      url: '/api/topics/list',
      method: 'GET',
      data: params
    }).then(res => {
      const newList = res.data || []
      
      if (this.data.page === 1) {
        this.setData({
          topicList: newList,
          hasMore: newList.length === 10
        })
      } else {
        this.setData({
          topicList: [...this.data.topicList, ...newList],
          hasMore: newList.length === 10
        })
      }
    }).catch(err => {
      console.error('加载话题列表失败', err)
      // 使用模拟数据
      this.setData({
        topicList: [
          {
            id: 1,
            title: '如何训练狗狗上厕所？',
            content: '分享一下训练狗狗上厕所的经验，希望对新手有帮助。我家金毛用了这个方法，一周就学会了。',
            author: {
              id: 1,
              nickname: '宠物达人',
              avatar: 'https://images.numberpets.com/avatar3.jpg'
            },
            images: ['https://images.numberpets.com/topic1.jpg'],
            tags: ['训练技巧', '新手必看'],
            likes: 128,
            comments: 32,
            shares: 15,
            isLiked: false,
            isFollowed: false,
            createTime: '1小时前'
          },
          {
            id: 2,
            title: '猫咪挑食怎么办？',
            content: '我家猫咪最近挑食严重，有什么好的解决方法吗？已经换了好几种猫粮了。',
            author: {
              id: 2,
              nickname: '猫奴小美',
              avatar: 'https://images.numberpets.com/avatar4.jpg'
            },
            images: [],
            tags: ['猫咪护理', '求助'],
            likes: 89,
            comments: 45,
            shares: 8,
            isLiked: true,
            isFollowed: false,
            createTime: '3小时前'
          },
          {
            id: 3,
            title: '狗狗的日常护理清单',
            content: '整理了一份狗狗日常护理的完整清单，包括梳毛、洗澡、剪指甲等，新手铲屎官可以参考。',
            author: {
              id: 3,
              nickname: '专业铲屎官',
              avatar: 'https://images.numberpets.com/avatar5.jpg'
            },
            images: [
              'https://images.numberpets.com/topic3-1.jpg',
              'https://images.numberpets.com/topic3-2.jpg'
            ],
            tags: ['护理知识', '经验分享'],
            likes: 256,
            comments: 78,
            shares: 42,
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
    this.loadTopicList()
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
        topicTypes: [],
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

  // 切换话题类型
  toggleTopicType(e) {
    const type = e.currentTarget.dataset.type
    const topicTypes = [...this.data.filterForm.topicTypes]
    const index = topicTypes.indexOf(type)
    
    if (index > -1) {
      topicTypes.splice(index, 1)
    } else {
      topicTypes.push(type)
    }
    
    this.setData({
      'filterForm.topicTypes': topicTypes
    })
  },

  // 选择排序
  selectSort(e) {
    const sort = e.currentTarget.dataset.sort
    this.setData({
      'filterForm.sort': sort
    })
  },

  // 话题点击
  onTopicTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/topics/detail?id=${item.id}`
    })
  },

  // 点赞
  onLike(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    const index = this.data.topicList.findIndex(topic => topic.id === item.id)
    
    if (index > -1) {
      const topicList = [...this.data.topicList]
      const topic = { ...topicList[index] }
      
      if (topic.isLiked) {
        topic.likes--
        topic.isLiked = false
      } else {
        topic.likes++
        topic.isLiked = true
      }
      
      topicList[index] = topic
      this.setData({ topicList })
      
      // 调用点赞API
      app.request({
        url: `/api/topics/${item.id}/like`,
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
      url: `/pages/topics/detail?id=${item.id}&tab=comments`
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
    
    const index = this.data.topicList.findIndex(topic => topic.id === item.id)
    
    if (index > -1) {
      const topicList = [...this.data.topicList]
      const topic = { ...topicList[index] }
      topic.isFollowed = !topic.isFollowed
      topicList[index] = topic
      this.setData({ topicList })
      
      // 调用关注API
      app.request({
        url: `/api/topics/${item.id}/follow`,
        method: 'POST'
      }).catch(err => {
        console.error('关注失败', err)
      })
    }
  },

  // 导航到发布页面
  navigateToPublish() {
    wx.navigateTo({
      url: '/pages/post/post?type=topic'
    })
  },

  // 分享给朋友
  onShareAppMessage(e) {
    const item = e.target?.dataset?.item
    if (item) {
      return {
        title: item.title,
        path: `/pages/topics/detail?id=${item.id}`,
        imageUrl: item.images[0] || ''
      }
    }
    return {
      title: '宠物社区 - 话题讨论',
      path: '/pages/topics/topics'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '宠物社区 - 话题讨论',
      query: '',
      imageUrl: 'https://images.numberpets.com/share.jpg'
    }
  }
}) 