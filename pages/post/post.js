// pages/post/post.js
const app = getApp()
const auth = require('../../utils/auth.js')

Page({
  data: {
    postType: 'walk', // walk, topic, video
    form: {
      title: '',
      content: '',
      images: [],
      tags: [],
      location: '',
      price: '',
      duration: '',
      time: []
    },
    durationOptions: ['1小时', '1.5小时', '2小时', '2.5小时', '3小时'],
    durationIndex: 0,
    timeOptions: [
      ['上午', '下午', '晚上', '全天'],
      ['工作日', '周末', '每天']
    ],
    timeIndex: [0, 0],
    timeText: '请选择时间',
    tagOptions: ['经验丰富', '新手友好', '长期合作', '专业服务', '价格实惠', '服务周到'],
    submitting: false
  },

  onLoad(options) {
    const { type } = options
    if (type) {
      this.setData({ postType: type })
    }
  },

  // 选择发布类型
  selectType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ postType: type })
  },

  // 标题输入
  onTitleInput(e) {
    this.setData({
      'form.title': e.detail.value
    })
  },

  // 内容输入
  onContentInput(e) {
    this.setData({
      'form.content': e.detail.value
    })
  },

  // 价格输入
  onPriceInput(e) {
    this.setData({
      'form.price': e.detail.value
    })
  },

  // 服务时长选择
  onDurationChange(e) {
    const index = e.detail.value
    this.setData({
      durationIndex: index,
      'form.duration': this.data.durationOptions[index]
    })
  },

  // 服务时间选择
  onTimeChange(e) {
    const values = e.detail.value
    const timeOptions = this.data.timeOptions
    const timeText = `${timeOptions[0][values[0]]} ${timeOptions[1][values[1]]}`
    
    this.setData({
      timeIndex: values,
      timeText: timeText,
      'form.time': [timeOptions[0][values[0]], timeOptions[1][values[1]]]
    })
  },

  // 选择图片
  chooseImage() {
    wx.chooseImage({
      count: 9 - this.data.form.images.length,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const images = [...this.data.form.images, ...res.tempFilePaths]
        this.setData({
          'form.images': images
        })
      }
    })
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index
    const images = [...this.data.form.images]
    images.splice(index, 1)
    this.setData({
      'form.images': images
    })
  },

  // 切换标签
  toggleTag(e) {
    const tag = e.currentTarget.dataset.tag
    const tags = [...this.data.form.tags]
    const index = tags.indexOf(tag)
    
    if (index > -1) {
      tags.splice(index, 1)
    } else {
      tags.push(tag)
    }
    
    this.setData({
      'form.tags': tags
    })
  },

  // 选择位置
  chooseLocation() {
    wx.chooseLocation({
      success: (res) => {
        this.setData({
          'form.location': res.name
        })
      },
      fail: (err) => {
        console.error('选择位置失败', err)
        wx.showToast({
          title: '选择位置失败',
          icon: 'error'
        })
      }
    })
  },

  // 表单验证
  validateForm() {
    const { form, postType } = this.data
    
    if (!form.title.trim()) {
      wx.showToast({
        title: '请输入标题',
        icon: 'error'
      })
      return false
    }
    
    if (!form.content.trim()) {
      wx.showToast({
        title: '请输入内容',
        icon: 'error'
      })
      return false
    }
    
    if (postType === 'walk') {
      if (!form.price) {
        wx.showToast({
          title: '请输入价格',
          icon: 'error'
        })
        return false
      }
      
      if (!form.duration) {
        wx.showToast({
          title: '请选择服务时长',
          icon: 'error'
        })
        return false
      }
    }
    
    return true
  },

  // 提交表单
  onSubmit() {
    // 检查登录状态
    if (!app.checkLoginStatus()) {
      wx.showModal({
        title: '需要登录',
        content: '发布内容需要先登录，是否前往登录？',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/login/login'
            })
          }
        }
      })
      return
    }
    
    if (!this.validateForm()) return
    
    this.setData({ submitting: true })
    
    const { postType, form } = this.data
    const submitData = {
      type: postType,
      ...form
    }
    
    // 根据发布类型选择不同的API
    let apiUrl = ''
    switch (postType) {
      case 'walk':
        apiUrl = '/api/walks/create'
        break
      case 'topic':
        apiUrl = '/api/topics/create'
        break
      case 'video':
        apiUrl = '/api/videos/create'
        break
    }
    
    app.request({
      url: apiUrl,
      method: 'POST',
      data: submitData
    }).then(res => {
      wx.showToast({
        title: '发布成功',
        icon: 'success'
      })
      
      // 返回上一页并刷新
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }).catch(err => {
      console.error('发布失败', err)
      wx.showToast({
        title: '发布失败',
        icon: 'error'
      })
    }).finally(() => {
      this.setData({ submitting: false })
    })
  },

  // 取消发布
  onCancel() {
    wx.showModal({
      title: '确认取消',
      content: '确定要取消发布吗？已填写的内容将丢失。',
      success: (res) => {
        if (res.confirm) {
          wx.navigateBack()
        }
      }
    })
  }
})