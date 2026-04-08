Page({
  data: {
    banners: [
      {
        id: 1,
        image: '/images/banner1.png',
        link: '/pages/product/list?id=mothers-day'
      }
    ],
    categories: [
      { id: 1, name: '母亲节', icon: '🎁', image: '/images/cat-mothers-day.png' },
      { id: 2, name: '生日卡', icon: '🎂', image: '/images/cat-birthday.png' },
      { id: 3, name: '婚礼请柬', icon: '💒', image: '/images/cat-wedding.png' },
      { id: 4, name: '周年纪念', icon: '❤️', image: '/images/cat-anniversary.png' }
    ],
    products: [
      {
        id: 1,
        name: "Mother's Day - Build Your Own",
        image: '/images/product1.png',
        price: 243,
        originalPrice: 347,
        rating: 4.8,
        reviews: 11182,
        tag: '30% OFF'
      },
      {
        id: 2,
        name: '母亲节 - 照片',
        image: '/images/product2.png',
        price: 243,
        originalPrice: 347,
        rating: 4.8,
        reviews: 11179,
        tag: '30% OFF'
      },
      {
        id: 3,
        name: 'Coffee Mom - Build Your Own',
        image: '/images/product3.png',
        price: 243,
        originalPrice: 347,
        rating: 4.8,
        reviews: 11179,
        tag: '30% OFF'
      },
      {
        id: 4,
        name: 'Love The Gathering For Mom Card',
        image: '/images/product4.png',
        price: 257,
        originalPrice: 347,
        rating: 4.8,
        reviews: 11179,
        tag: '30% OFF'
      },
      {
        id: 5,
        name: "Yu-gi Love For Mom Card",
        image: '/images/product5.png',
        price: 257,
        originalPrice: 347,
        rating: 4.8,
        reviews: 11179,
        tag: '30% OFF'
      },
      {
        id: 6,
        name: 'Cat Mom - Build Your Own',
        image: '/images/product6.png',
        price: 243,
        originalPrice: 347,
        rating: 4.8,
        reviews: 11179,
        tag: '30% OFF'
      },
      {
        id: 7,
        name: 'Dog Mom - Build Your Own',
        image: '/images/product7.png',
        price: 243,
        originalPrice: 347,
        rating: 4.8,
        reviews: 11179,
        tag: '30% OFF'
      },
      {
        id: 8,
        name: 'Art Mom - Build Your Own',
        image: '/images/product8.png',
        price: 243,
        originalPrice: 347,
        rating: 4.8,
        reviews: 11179,
        tag: '30% OFF'
      }
    ],
    hotProducts: []
  },

  onLoad() {
    this.loadHotProducts();
  },

  loadHotProducts() {
    // 模拟热门商品数据
    this.setData({
      hotProducts: this.data.products.slice(0, 4)
    });
  },

  goCategory(e) {
    const { id, name } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/product/list?id=${id}&title=${name}`
    });
  },

  goProduct(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/product/detail?id=${id}`
    });
  },

  goSearch() {
    wx.navigateTo({
      url: '/pages/search/search'
    });
  }
});