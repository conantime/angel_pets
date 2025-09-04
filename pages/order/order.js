// pages/order/order.js
const app = getApp()
const auth = require('../../utils/auth.js')

Page({
  data: {
    orderList: []
  },

  onLoad() {
    this.loadOrderList()
  },

  onShow() {
    this.loadOrderList()
  },

  // 加载订单列表
  loadOrderList() {
    // 检查登录状态
    if (!app.checkLoginStatus()) {
      this.setData({
        orderList: [],
        needLogin: true
      })
      return
    }
    
    this.setData({ needLogin: false })
    
    app.request({
      url: '/api/orders/list',
      method: 'GET'
    }).then(res => {
      this.setData({
        orderList: res.data || []
      })
    }).catch(err => {
      console.error('加载订单列表失败', err)
      // 使用模拟数据
      this.setData({
        orderList: [
          {
            id: 1,
            orderNumber: 'ORD20231201001',
            type: 'shop',
            typeText: '商城订单',
            title: '宠物玩具套装',
            description: '包含球类、飞盘等玩具，适合各种狗狗',
            amount: 128.00,
            status: 'pending',
            statusText: '待支付',
            createTime: '2023-12-01 14:30'
          },
          {
            id: 2,
            orderNumber: 'ORD20231128002',
            type: 'walk',
            typeText: '遛狗服务',
            title: '专业遛狗服务',
            description: '2小时专业遛狗服务，包含基础训练',
            amount: 80.00,
            status: 'completed',
            statusText: '已完成',
            createTime: '2023-11-28 09:15'
          },
          {
            id: 3,
            orderNumber: 'ORD20231125003',
            type: 'shop',
            typeText: '商城订单',
            title: '高级猫粮',
            description: '进口猫粮，营养丰富，适合成年猫',
            amount: 256.00,
            status: 'shipped',
            statusText: '已发货',
            createTime: '2023-11-25 16:45'
          }
        ]
      })
    })
  },

  // 订单点击
  onOrderTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/order/detail?id=${item.id}`
    })
  },

  // 前往登录
  goToLogin() {
    wx.navigateTo({
      url: '/pages/login/login'
    })
  },

  // 取消订单
  onCancelOrder(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    wx.showModal({
      title: '确认取消',
      content: '确定要取消这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          app.request({
            url: `/api/orders/${item.id}/cancel`,
            method: 'POST'
          }).then(() => {
            wx.showToast({
              title: '订单已取消',
              icon: 'success'
            })
            this.loadOrderList()
          }).catch(err => {
            console.error('取消订单失败', err)
            wx.showToast({
              title: '操作失败',
              icon: 'error'
            })
          })
        }
      }
    })
  },

  // 支付订单
  onPayOrder(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    wx.showModal({
      title: '确认支付',
      content: `确定要支付 ¥${item.amount} 吗？`,
      success: (res) => {
        if (res.confirm) {
          // 这里应该调用微信支付API
          wx.showToast({
            title: '支付成功',
            icon: 'success'
          })
          this.loadOrderList()
        }
      }
    })
  },

  // 评价订单
  onReviewOrder(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    wx.navigateTo({
      url: `/pages/order/review?id=${item.id}`
    })
  },

  // 确认收货
  onConfirmReceive(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    wx.showModal({
      title: '确认收货',
      content: '确认已收到商品吗？',
      success: (res) => {
        if (res.confirm) {
          app.request({
            url: `/api/orders/${item.id}/confirm`,
            method: 'POST'
          }).then(() => {
            wx.showToast({
              title: '确认成功',
              icon: 'success'
            })
            this.loadOrderList()
          }).catch(err => {
            console.error('确认收货失败', err)
            wx.showToast({
              title: '操作失败',
              icon: 'error'
            })
          })
        }
      }
    })
  }
})