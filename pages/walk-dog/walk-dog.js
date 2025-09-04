// pages/walk-dog/walk-dog.js
const app = getApp()

Page({
  data: {
    walkList: [],
    loading: false,
    showFilterPopup: false,
    searchKeyword: '',
    activeFilters: [],
    filterForm: {
      minPrice: '',
      maxPrice: '',
      distance: 5,
      petTypes: [],
      timeSlots: [],
      serviceType: 'all' // all, walk, feed
    },
    petTypes: ['金毛', '拉布拉多', '泰迪', '比熊', '哈士奇', '萨摩耶', '边牧', '德牧', '英短', '美短', '布偶', '暹罗', '其他'],
    timeSlots: ['上午', '下午', '晚上', '全天'],
    serviceTypes: [
      { value: 'all', label: '全部服务' },
      { value: 'walk', label: '遛狗服务' },
      { value: 'feed', label: '上门喂猫' }
    ],
    page: 1,
    hasMore: true
  },

  onLoad() {
    this.loadWalkList()
  },

  onShow() {
    // 页面显示时刷新数据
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
      walkList: []
    })
    this.loadWalkList()
  },

  // 加载遛狗列表
  loadWalkList() {
    if (this.data.loading) return

    this.setData({ loading: true })

    const params = {
      page: this.data.page,
      limit: 10,
      keyword: this.data.searchKeyword,
      ...this.data.filterForm
    }

    // 添加位置信息
    if (app.globalData.user.location) {
      params.latitude = app.globalData.user.location.latitude
      params.longitude = app.globalData.user.location.longitude
    }

    app.request({
      url: '/api/walks/list',
      method: 'GET',
      data: params
    }).then(res => {
      const newList = res.data || []
      
      if (this.data.page === 1) {
        this.setData({
          walkList: newList,
          hasMore: newList.length === 10
        })
      } else {
        this.setData({
          walkList: [...this.data.walkList, ...newList],
          hasMore: newList.length === 10
        })
      }
    }).catch(err => {
      console.error('加载遛狗列表失败', err)
      // 使用模拟数据
      this.setData({
        walkList: [
          {
            id: 1,
            user: {
              id: 1,
              nickname: '小明',
              avatar: 'https://images.numberpets.com/avatar1.jpg',
              rating: 4.8
            },
            description: '需要帮忙遛狗，我家金毛很乖，时间灵活，可以长期合作',
            location: '朝阳区三里屯',
            price: 50,
            duration: '1小时',
            availableTime: '每天下午',
            tags: ['金毛', '1小时', '经验丰富', '长期合作'],
            images: ['https://images.numberpets.com/dog1.jpg'],
            likes: 12,
            isLiked: false,
            createTime: '2小时前',
            serviceType: 'walk'
          },
          {
            id: 2,
            user: {
              id: 2,
              nickname: '小红',
              avatar: 'https://images.numberpets.com/avatar2.jpg',
              rating: 4.5
            },
            description: '寻找遛狗伙伴，可以一起遛狗聊天，我家泰迪很可爱',
            location: '海淀区中关村',
            price: 30,
            duration: '2小时',
            availableTime: '周末全天',
            tags: ['泰迪', '2小时', '新手友好', '周末'],
            images: ['https://images.numberpets.com/dog2.jpg'],
            likes: 8,
            isLiked: true,
            createTime: '4小时前',
            serviceType: 'walk'
          },
          {
            id: 3,
            user: {
              id: 3,
              nickname: '小李',
              avatar: 'https://images.numberpets.com/avatar3.jpg',
              rating: 4.9
            },
            description: '专业遛狗服务，有丰富经验，可以处理各种狗狗',
            location: '西城区西单',
            price: 80,
            duration: '1.5小时',
            availableTime: '工作日晚上',
            tags: ['专业', '经验丰富', '各种狗狗'],
            images: ['https://images.numberpets.com/dog3.jpg'],
            likes: 25,
            isLiked: false,
            createTime: '6小时前',
            serviceType: 'walk'
          },
          {
            id: 4,
            user: {
              id: 4,
              nickname: '小张',
              avatar: 'https://images.numberpets.com/avatar4.jpg',
              rating: 4.7
            },
            description: '需要上门喂猫服务，我家英短很温顺，需要每天喂食和清理猫砂',
            location: '朝阳区国贸',
            price: 40,
            duration: '30分钟',
            availableTime: '每天上午',
            tags: ['英短', '上门喂猫', '经验丰富', '长期合作'],
            images: ['https://images.numberpets.com/cat1.jpg'],
            likes: 15,
            isLiked: false,
            createTime: '1小时前',
            serviceType: 'feed'
          },
          {
            id: 5,
            user: {
              id: 5,
              nickname: '小王',
              avatar: 'https://images.numberpets.com/avatar5.jpg',
              rating: 4.6
            },
            description: '寻找上门喂猫伙伴，可以一起照顾猫咪，我家布偶很可爱',
            location: '海淀区五道口',
            price: 35,
            duration: '45分钟',
            availableTime: '周末全天',
            tags: ['布偶', '上门喂猫', '新手友好', '周末'],
            images: ['https://images.numberpets.com/cat2.jpg'],
            likes: 10,
            isLiked: true,
            createTime: '3小时前',
            serviceType: 'feed'
          },
          {
            id: 6,
            user: {
              id: 6,
              nickname: '小陈',
              avatar: 'https://images.numberpets.com/avatar6.jpg',
              rating: 4.8
            },
            description: '专业上门喂猫服务，有丰富经验，可以处理各种猫咪',
            location: '西城区金融街',
            price: 60,
            duration: '1小时',
            availableTime: '工作日晚上',
            tags: ['专业', '经验丰富', '各种猫咪'],
            images: ['https://images.numberpets.com/cat3.jpg'],
            likes: 20,
            isLiked: false,
            createTime: '5小时前',
            serviceType: 'feed'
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
    this.loadWalkList()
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
        minPrice: '',
        maxPrice: '',
        distance: 5,
        petTypes: [],
        timeSlots: []
      },
      activeFilters: []
    })
  },

  // 确认筛选
  confirmFilter() {
    // 更新活跃筛选标签
    const activeFilters = []
    
    if (this.data.filterForm.minPrice || this.data.filterForm.maxPrice) {
      activeFilters.push({
        key: 'price',
        label: `价格${this.data.filterForm.minPrice || 0}-${this.data.filterForm.maxPrice || '不限'}`
      })
    }
    
    if (this.data.filterForm.distance) {
      activeFilters.push({
        key: 'distance',
        label: `${this.data.filterForm.distance}km内`
      })
    }
    
    if (this.data.filterForm.petTypes.length > 0) {
      activeFilters.push({
        key: 'petTypes',
        label: this.data.filterForm.petTypes.join('、')
      })
    }
    
    if (this.data.filterForm.timeSlots.length > 0) {
      activeFilters.push({
        key: 'timeSlots',
        label: this.data.filterForm.timeSlots.join('、')
      })
    }

    this.setData({
      activeFilters,
      showFilterPopup: false
    })
    
    this.refreshData()
  },

  // 移除筛选标签
  removeFilter(e) {
    const key = e.currentTarget.dataset.key
    const activeFilters = this.data.activeFilters.filter(item => item.key !== key)
    
    // 重置对应的筛选条件
    const filterForm = { ...this.data.filterForm }
    if (key === 'price') {
      filterForm.minPrice = ''
      filterForm.maxPrice = ''
    } else if (key === 'distance') {
      filterForm.distance = 5
    } else if (key === 'petTypes') {
      filterForm.petTypes = []
    } else if (key === 'timeSlots') {
      filterForm.timeSlots = []
    }
    
    this.setData({
      activeFilters,
      filterForm
    })
    
    this.refreshData()
  },

  // 最低价格输入
  onMinPriceInput(e) {
    this.setData({
      'filterForm.minPrice': e.detail.value
    })
  },

  // 最高价格输入
  onMaxPriceInput(e) {
    this.setData({
      'filterForm.maxPrice': e.detail.value
    })
  },

  // 选择距离
  selectDistance(e) {
    const distance = parseInt(e.currentTarget.dataset.distance)
    this.setData({
      'filterForm.distance': distance
    })
  },

  // 切换宠物类型
  togglePetType(e) {
    const type = e.currentTarget.dataset.type
    const petTypes = [...this.data.filterForm.petTypes]
    const index = petTypes.indexOf(type)
    
    if (index > -1) {
      petTypes.splice(index, 1)
    } else {
      petTypes.push(type)
    }
    
    this.setData({
      'filterForm.petTypes': petTypes
    })
  },

  // 切换时间槽
  toggleTimeSlot(e) {
    const slot = e.currentTarget.dataset.slot
    const timeSlots = [...this.data.filterForm.timeSlots]
    const index = timeSlots.indexOf(slot)
    
    if (index > -1) {
      timeSlots.splice(index, 1)
    } else {
      timeSlots.push(slot)
    }
    
    this.setData({
      'filterForm.timeSlots': timeSlots
    })
  },

  // 选择服务类型
  selectServiceType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({
      'filterForm.serviceType': type
    })
  },

  // 遛狗项目点击
  onWalkTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/walk-dog/detail?id=${item.id}`
    })
  },

  // 联系用户
  onContact(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/chat/chat?userId=${item.user.id}&type=walk&walkId=${item.id}`
    })
  },

  // 点赞
  onLike(e) {
    const item = e.currentTarget.dataset.item
    const index = this.data.walkList.findIndex(walk => walk.id === item.id)
    
    if (index > -1) {
      const walkList = [...this.data.walkList]
      const walk = { ...walkList[index] }
      
      if (walk.isLiked) {
        walk.likes--
        walk.isLiked = false
      } else {
        walk.likes++
        walk.isLiked = true
      }
      
      walkList[index] = walk
      this.setData({ walkList })
      
      // 调用点赞API
      app.request({
        url: `/api/walks/${item.id}/like`,
        method: 'POST'
      }).catch(err => {
        console.error('点赞失败', err)
      })
    }
  },

  // 导航到发布页面
  navigateToPublish() {
    wx.navigateTo({
      url: '/pages/walk-dog/publish'
    })
  }
}) 