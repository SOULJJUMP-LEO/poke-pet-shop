Page({
  data: {
    coupons: [
      { id: 1, name: '满200减20', amount: 20, condition: '满200可用', validDate: '2026-05-01', status: 'available' },
      { id: 2, name: '满100减10', amount: 10, condition: '满100可用', validDate: '2026-04-20', status: 'available' },
      { id: 3, name: '无门槛5元券', amount: 5, condition: '无门槛', validDate: '2026-04-15', status: 'used' }
    ]
  },

  onLoad() {
    // 读取缓存的优惠券
    const cached = wx.getStorageSync('coupons');
    if (cached) {
      this.setData({ coupons: cached });
    }
  },

  useCoupon(e) {
    const { id } = e.currentTarget.dataset;
    wx.showToast({ title: '已使用', icon: 'success' });
  }
});