Page({
  data: {
    categoryId: '',
    categoryName: '',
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
    ]
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        categoryId: options.id,
        categoryName: options.title || '商品列表'
      });
      wx.setNavigationBarTitle({
        title: this.data.categoryName
      });
    }
  },

  goDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/product/detail?id=${id}`
    });
  }
});