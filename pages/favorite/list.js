Page({
  data: {
    favorites: [
      { id: 1, name: "Mother's Day - Build Your Own", price: 243, image: '/images/product1.png' },
      { id: 2, name: 'Love The Gathering For Mom Card', price: 257, image: '/images/product4.png' },
      { id: 3, name: 'Cat Mom - Build Your Own', price: 243, image: '/images/product6.png' }
    ]
  },

  onLoad() {
    const cached = wx.getStorageSync('favorites');
    if (cached) this.setData({ favorites: cached });
  },

  removeFavorite(e) {
    const { id } = e.currentTarget.dataset;
    const list = this.data.favorites.filter(item => item.id !== id);
    this.setData({ favorites: list });
    wx.setStorageSync('favorites', list);
    wx.showToast({ title: '已取消收藏', icon: 'success' });
  },

  goDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/product/detail?id=${id}` });
  }
});