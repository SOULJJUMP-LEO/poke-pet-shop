Page({
  data: {
    product: {
      id: 1,
      name: "Mother's Day - Build Your Own",
      price: 243,
      originalPrice: 347,
      rating: 4.8,
      reviews: 11182,
      tag: '30% OFF',
      images: [
        '/images/product1.png',
        '/images/product2.png',
        '/images/product3.png'
      ],
      description: 'Create a personalized card for Mom on Mother\'s Day. Choose from various templates, add your own photos and message.',
      options: [
        { name: 'Size', values: ['A5', 'A4', 'A3'] },
        { name: 'Paper', values: ['Standard', 'Premium', 'Luxury'] }
      ],
      selectedOptions: {}
    },
    quantity: 1,
    currentImage: 0
  },

  onLoad(options) {
    if (options.id) {
      this.loadProduct(options.id);
    }
  },

  loadProduct(id) {
    // 模拟根据ID加载商品
    const product = {
      id: id,
      name: "Mother's Day - Build Your Own",
      price: 243,
      originalPrice: 347,
      rating: 4.8,
      reviews: 11182,
      tag: '30% OFF',
      images: [
        '/images/product1.png',
        '/images/product2.png',
        '/images/product3.png'
      ],
      description: 'Create a personalized card for Mom on Mother\'s Day. Choose from various templates, add your own photos and message.',
      options: [
        { name: 'Size', values: ['A5', 'A4', 'A3'] },
        { name: 'Paper', values: ['Standard', 'Premium', 'Luxury'] }
      ],
      selectedOptions: { 'Size': 'A5', 'Paper': 'Standard' }
    };
    this.setData({ product });
  },

  previewImage(e) {
    const { index } = e.currentTarget.dataset;
    wx.previewImage({
      current: this.data.product.images[index],
      urls: this.data.product.images
    });
  },

  selectOption(e) {
    const { name, value } = e.currentTarget.dataset;
    const { selectedOptions } = this.data.product;
    selectedOptions[name] = value;
    this.setData({ 'product.selectedOptions': selectedOptions });
  },

  decreaseQuantity() {
    if (this.data.quantity > 1) {
      this.setData({ quantity: this.data.quantity - 1 });
    }
  },

  increaseQuantity() {
    this.setData({ quantity: this.data.quantity + 1 });
  },

  addToCart() {
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    });
  },

  buyNow() {
    wx.showToast({
      title: '立即购买功能开发中',
      icon: 'none'
    });
  }
});