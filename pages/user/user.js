Page({
  data: {
    isLoggedIn: false
  },

  login() {
    wx.showToast({
      title: '登录功能开发中',
      icon: 'none'
    });
  },

  goOrder(e) {
    const { status } = e.currentTarget.dataset;
    wx.showToast({
      title: '订单功能开发中',
      icon: 'none'
    });
  },

  goPage(e) {
    const { page } = e.currentTarget.dataset;
    wx.showToast({
      title: `${page} 功能开发中`,
      icon: 'none'
    });
  }
});