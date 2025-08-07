// pages/chat/chat.js
const app = getApp()
import { checkLoginAndRedirect } from '../../utils/auth.js'

Page({
  data: {
    chatList: []
  },

  onLoad() {
    // 检查登录状态
    if (!checkLoginAndRedirect('/pages/chat/chat')) {
      return
    }
    
    this.loadChatList()
  },

  onShow() {
    this.loadChatList()
  },

  // 加载聊天列表
  loadChatList() {
    app.request({
      url: '/api/chat/list',
      method: 'GET'
    }).then(res => {
      this.setData({
        chatList: res.data || []
      })
    }).catch(err => {
      console.error('加载聊天列表失败', err)
      // 使用模拟数据
      this.setData({
        chatList: [
          {
            id: 1,
            name: '小明',
            avatar: 'https://images.numberpets.com/avatar1.jpg',
            lastMessage: '你好，我想了解一下遛狗服务',
            lastTime: '2分钟前',
            unreadCount: 2
          },
          {
            id: 2,
            name: '小红',
            avatar: 'https://images.numberpets.com/avatar2.jpg',
            lastMessage: '谢谢你的帮助！',
            lastTime: '1小时前',
            unreadCount: 0
          },
          {
            id: 3,
            name: '小李',
            avatar: 'https://images.numberpets.com/avatar3.jpg',
            lastMessage: '请问还有其他的宠物用品吗？',
            lastTime: '3小时前',
            unreadCount: 1
          }
        ]
      })
    })
  },

  // 聊天点击
  onChatTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/chat/detail?id=${item.id}&name=${item.name}`
    })
  }
})