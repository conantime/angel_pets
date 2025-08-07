// pages/pet-friends/pet-friends.js
const app = getApp()

Page({
  data: {
    petList: [],
    loading: false,
    showFilterPopup: false,
    searchKeyword: '',
    activeFilters: [],
    filterForm: {
      distance: 5,
      petTypes: [],
      gender: '',
      ageRange: '',
      purposes: []
    },
    petTypes: ['金毛', '拉布拉多', '泰迪', '比熊', '哈士奇', '萨摩耶', '边牧', '德牧', '柯基', '柴犬', '其他'],
    purposes: ['玩耍', '配种', '训练', '社交', '其他'],
    page: 1,
    hasMore: true
  },

  onLoad() {
    this.loadPetList()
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
      petList: []
    })
    this.loadPetList()
  },

  // 加载宠物列表
  loadPetList() {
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
      url: '/api/pets/friends',
      method: 'GET',
      data: params
    }).then(res => {
      const newList = res.data || []
      
      if (this.data.page === 1) {
        this.setData({
          petList: newList,
          hasMore: newList.length === 10
        })
      } else {
        this.setData({
          petList: [...this.data.petList, ...newList],
          hasMore: newList.length === 10
        })
      }
    }).catch(err => {
      console.error('加载宠物列表失败', err)
      // 使用模拟数据
      this.setData({
        petList: [
          {
            id: 1,
            name: '小白',
            breed: '金毛',
            age: 2,
            gender: 'male',
            description: '活泼可爱的金毛，喜欢和其他狗狗玩耍，性格温顺',
            images: [
              'https://images.numberpets.com/pet1.jpg',
              'https://images.numberpets.com/pet1-2.jpg'
            ],
            tags: ['活泼', '温顺', '喜欢玩耍'],
            distance: 0.5,
            owner: {
              id: 1,
              nickname: '小明',
              avatar: 'https://images.numberpets.com/avatar1.jpg',
              rating: 4.8
            },
            likes: 15,
            isLiked: false,
            createTime: '1小时前'
          },
          {
            id: 2,
            name: '球球',
            breed: '泰迪',
            age: 1,
            gender: 'female',
            description: '可爱的小泰迪，正在寻找玩伴，可以一起散步',
            images: [
              'https://images.numberpets.com/pet2.jpg'
            ],
            tags: ['可爱', '小型犬', '适合新手'],
            distance: 1.2,
            owner: {
              id: 2,
              nickname: '小红',
              avatar: 'https://images.numberpets.com/avatar2.jpg',
              rating: 4.5
            },
            likes: 8,
            isLiked: true,
            createTime: '3小时前'
          },
          {
            id: 3,
            name: '旺财',
            breed: '边牧',
            age: 3,
            gender: 'male',
            description: '聪明的边牧，需要大量运动，寻找同样活跃的伙伴',
            images: [
              'https://images.numberpets.com/pet3.jpg',
              'https://images.numberpets.com/pet3-2.jpg'
            ],
            tags: ['聪明', '活跃', '需要运动'],
            distance: 2.1,
            owner: {
              id: 3,
              nickname: '小李',
              avatar: 'https://images.numberpets.com/avatar3.jpg',
              rating: 4.9
            },
            likes: 22,
            isLiked: false,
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
    this.loadPetList()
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
        distance: 5,
        petTypes: [],
        gender: '',
        ageRange: '',
        purposes: []
      },
      activeFilters: []
    })
  },

  // 确认筛选
  confirmFilter() {
    // 更新活跃筛选标签
    const activeFilters = []
    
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
    
    if (this.data.filterForm.gender) {
      activeFilters.push({
        key: 'gender',
        label: this.data.filterForm.gender === 'male' ? '公' : '母'
      })
    }
    
    if (this.data.filterForm.ageRange) {
      activeFilters.push({
        key: 'ageRange',
        label: this.data.filterForm.ageRange
      })
    }
    
    if (this.data.filterForm.purposes.length > 0) {
      activeFilters.push({
        key: 'purposes',
        label: this.data.filterForm.purposes.join('、')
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
    if (key === 'distance') {
      filterForm.distance = 5
    } else if (key === 'petTypes') {
      filterForm.petTypes = []
    } else if (key === 'gender') {
      filterForm.gender = ''
    } else if (key === 'ageRange') {
      filterForm.ageRange = ''
    } else if (key === 'purposes') {
      filterForm.purposes = []
    }
    
    this.setData({
      activeFilters,
      filterForm
    })
    
    this.refreshData()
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

  // 选择性别
  selectGender(e) {
    const gender = e.currentTarget.dataset.gender
    this.setData({
      'filterForm.gender': gender
    })
  },

  // 选择年龄范围
  selectAgeRange(e) {
    const range = e.currentTarget.dataset.range
    this.setData({
      'filterForm.ageRange': range
    })
  },

  // 切换交友目的
  togglePurpose(e) {
    const purpose = e.currentTarget.dataset.purpose
    const purposes = [...this.data.filterForm.purposes]
    const index = purposes.indexOf(purpose)
    
    if (index > -1) {
      purposes.splice(index, 1)
    } else {
      purposes.push(purpose)
    }
    
    this.setData({
      'filterForm.purposes': purposes
    })
  },

  // 宠物点击
  onPetTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/pet-detail/pet-detail?id=${item.id}`
    })
  },

  // 联系主人
  onContact(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/chat/chat?userId=${item.owner.id}&type=pet&petId=${item.id}`
    })
  },

  // 点赞
  onLike(e) {
    const item = e.currentTarget.dataset.item
    const index = this.data.petList.findIndex(pet => pet.id === item.id)
    
    if (index > -1) {
      const petList = [...this.data.petList]
      const pet = { ...petList[index] }
      
      if (pet.isLiked) {
        pet.likes--
        pet.isLiked = false
      } else {
        pet.likes++
        pet.isLiked = true
      }
      
      petList[index] = pet
      this.setData({ petList })
      
      // 调用点赞API
      app.request({
        url: `/api/pets/${item.id}/like`,
        method: 'POST'
      }).catch(err => {
        console.error('点赞失败', err)
      })
    }
  },

  // 分享
  onShare(e) {
    const item = e.currentTarget.dataset.item
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  // 分享给朋友
  onShareAppMessage(e) {
    const item = e.target?.dataset?.item
    if (item) {
      return {
        title: `可爱的${item.name}正在寻找玩伴`,
        path: `/pages/pet-detail/pet-detail?id=${item.id}`,
        imageUrl: item.images[0]
      }
    }
    return {
      title: '宠物社区 - 寻找你的宠物伙伴',
      path: '/pages/pet-friends/pet-friends'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '宠物社区 - 寻找你的宠物伙伴',
      query: '',
      imageUrl: 'https://images.numberpets.com/share.jpg'
    }
  }
}) 