// pages/pet-detail/pet-detail.js
const app = getApp()

Page({
  data: {
    petInfo: null,
    loading: true,
    error: null
  },

  onLoad(options) {
    const { id } = options
    if (id) {
      this.loadPetDetail(id)
    } else {
      this.setData({
        error: '缺少宠物ID参数',
        loading: false
      })
    }
  },

  // 加载宠物详情
  loadPetDetail(id) {
    this.setData({ loading: true, error: null })
    
    app.request({
      url: `/api/pets/${id}`,
      method: 'GET'
    }).then(res => {
      this.setData({
        petInfo: res.data,
        loading: false
      })
    }).catch(err => {
      console.error('加载宠物详情失败', err)
      // 使用模拟数据
      this.setData({
        petInfo: {
          id: id,
          name: '小白',
          breed: '金毛',
          age: 2,
          gender: 'male',
          weight: 25,
          status: 'available',
          description: '我家小白是一只非常温顺的金毛，性格活泼，喜欢和其他狗狗玩耍。已经完成了基础训练，会基本的指令。希望能找到志同道合的狗狗朋友一起玩耍。',
          images: [
            'https://images.numberpets.com/pet1-1.jpg',
            'https://images.numberpets.com/pet1-2.jpg',
            'https://images.numberpets.com/pet1-3.jpg'
          ],
          tags: ['温顺', '活泼', '已训练', '喜欢玩耍'],
          owner: {
            id: 1,
            nickname: '小明',
            avatar: 'https://images.numberpets.com/avatar1.jpg',
            location: '朝阳区三里屯'
          }
        },
        loading: false
      })
    })
  },

  // 联系主人
  onContactOwner() {
    if (!this.data.petInfo) return
    
    wx.navigateTo({
      url: `/pages/chat/detail?userId=${this.data.petInfo.owner.id}&name=${this.data.petInfo.owner.nickname}&type=pet&petId=${this.data.petInfo.id}`
    })
  },

  // 重新加载
  retryLoad() {
    const pages = getCurrentPages()
    const currentPage = pages[pages.length - 1]
    const options = currentPage.options
    
    if (options.id) {
      this.loadPetDetail(options.id)
    }
  }
})