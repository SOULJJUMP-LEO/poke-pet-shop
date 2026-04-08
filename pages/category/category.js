Page({
  data: {
    activeId: 1,
    categories: [
      { id: 1, name: '母亲节' },
      { id: 2, name: '生日卡' },
      { id: 3, name: '婚礼请柬' },
      { id: 4, name: '周年纪念' },
      { id: 5, name: '自定义' },
      { id: 6, name: '照片卡' }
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
      }
    ]
  },

  switchCategory(e) {
    const { id } = e.currentTarget.dataset;
    this.setData({ activeId: id });
  },

  goDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/product/detail?id=${id}`
    });
  }
});