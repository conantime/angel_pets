// pages/shop/shop.js
const app = getApp()

Page({
  data: {
    productList: [],
    loading: false,
    searchKeyword: '',
    currentCategory: 'all',
    cartCount: 0,
    showFilterPopup: false,
    filterForm: {
      minPrice: '',
      maxPrice: '',
      brands: [],
      pets: [],
      sort: 'default'
    },
    categories: [
      { id: 'all', name: '全部' },
      { id: 'food', name: '宠物食品' },
      { id: 'toy', name: '宠物玩具' },
      { id: 'health', name: '健康用品' },
      { id: 'care', name: '护理用品' },
      { id: 'home', name: '家居用品' },
      { id: 'clothing', name: '宠物服装' }
    ],
    banners: [
      {
        id: 1,
        image: 'https://images.numberpets.com/shop-banner1.jpg',
        link: '/pages/shop/category?id=food'
      },
      {
        id: 2,
        image: 'https://images.numberpets.com/shop-banner2.jpg',
        link: '/pages/shop/category?id=toy'
      }
    ],
    brands: ['皇家', '宝路', '伟嘉', '冠能', '比瑞吉', '其他'],
    pets: ['狗狗', '猫咪', '兔子', '仓鼠', '其他'],
    page: 1,
    hasMore: true
  },

  onLoad() {
    this.loadProductList()
    this.loadCartCount()
  },

  onShow() {
    // 页面显示时刷新购物车数量
    this.loadCartCount()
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
      productList: []
    })
    this.loadProductList()
  },

  // 加载商品列表
  loadProductList() {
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
      url: '/api/products/list',
      method: 'GET',
      data: params
    }).then(res => {
      const newList = res.data || []
      
      if (this.data.page === 1) {
        this.setData({
          productList: newList,
          hasMore: newList.length === 10
        })
      } else {
        this.setData({
          productList: [...this.data.productList, ...newList],
          hasMore: newList.length === 10
        })
      }
    }).catch(err => {
      console.error('加载商品列表失败', err)
      // 使用模拟数据
      this.setData({
        productList: [
          {
            id: 1,
            name: '高级狗粮 10kg',
            description: '优质蛋白，营养均衡，适合成年犬',
            price: 199,
            originalPrice: 299,
            image: 'https://images.numberpets.com/product1.jpg',
            badge: '热销',
            sales: 1250,
            tags: ['优质蛋白', '营养均衡'],
            isLiked: false
          },
          {
            id: 2,
            name: '猫咪玩具套装',
            description: '多种玩具组合，让猫咪爱不释手',
            price: 59,
            image: 'https://images.numberpets.com/product2.jpg',
            sales: 856,
            tags: ['玩具套装', '猫咪专用'],
            isLiked: true
          },
          {
            id: 3,
            name: '宠物智能喂食器',
            description: '定时定量，智能控制，让宠物饮食更规律',
            price: 399,
            originalPrice: 499,
            image: 'https://images.numberpets.com/product3.jpg',
            badge: '新品',
            sales: 234,
            tags: ['智能控制', '定时定量'],
            isLiked: false
          },
          {
            id: 4,
            name: '宠物清洁用品套装',
            description: '专业清洁，呵护宠物健康',
            price: 89,
            image: 'https://images.numberpets.com/product4.jpg',
            sales: 567,
            tags: ['清洁套装', '健康呵护'],
            isLiked: false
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
    this.loadProductList()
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
      // 使用模拟数据
      this.setData({
        cartCount: 3
      })
    })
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

  // 轮播图点击
  onBannerTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: item.link
    })
  },

  // 商品点击
  onProductTap(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/shop/detail?id=${item.id}`
    })
  },

  // 添加到购物车
  onAddToCart(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    app.request({
      url: '/api/cart/add',
      method: 'POST',
      data: {
        productId: item.id,
        quantity: 1
      }
    }).then(res => {
      app.showToast('已添加到购物车')
      this.loadCartCount()
    }).catch(err => {
      console.error('添加到购物车失败', err)
      app.showToast('添加失败，请重试')
    })
  },

  // 点赞
  onLike(e) {
    const item = e.currentTarget.dataset.item
    e.stopPropagation()
    
    const index = this.data.productList.findIndex(product => product.id === item.id)
    
    if (index > -1) {
      const productList = [...this.data.productList]
      const product = { ...productList[index] }
      product.isLiked = !product.isLiked
      productList[index] = product
      this.setData({ productList })
      
      // 调用点赞API
      app.request({
        url: `/api/products/${item.id}/like`,
        method: 'POST'
      }).catch(err => {
        console.error('点赞失败', err)
      })
    }
  },

  // 导航到购物车
  navigateToCart() {
    wx.navigateTo({
      url: '/pages/shop/cart'
    })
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
        brands: [],
        pets: [],
        sort: 'default'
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

  // 切换品牌
  toggleBrand(e) {
    const brand = e.currentTarget.dataset.brand
    const brands = [...this.data.filterForm.brands]
    const index = brands.indexOf(brand)
    
    if (index > -1) {
      brands.splice(index, 1)
    } else {
      brands.push(brand)
    }
    
    this.setData({
      'filterForm.brands': brands
    })
  },

  // 切换适用宠物
  togglePet(e) {
    const pet = e.currentTarget.dataset.pet
    const pets = [...this.data.filterForm.pets]
    const index = pets.indexOf(pet)
    
    if (index > -1) {
      pets.splice(index, 1)
    } else {
      pets.push(pet)
    }
    
    this.setData({
      'filterForm.pets': pets
    })
  },

  // 选择排序
  selectSort(e) {
    const sort = e.currentTarget.dataset.sort
    this.setData({
      'filterForm.sort': sort
    })
  }
}) 