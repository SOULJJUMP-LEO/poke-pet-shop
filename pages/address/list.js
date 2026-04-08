Page({
  data: {
    addresses: [
      { id: 1, name: '张三', phone: '138****8888', province: '广东省', city: '深圳市', district: '南山区', detail: '科技园南路88号', isDefault: true },
      { id: 2, name: '李四', phone: '139****9999', province: '北京市', city: '北京市', district: '朝阳区', detail: '建国路99号', isDefault: false }
    ]
  },

  onLoad() {
    const cached = wx.getStorageSync('addresses');
    if (cached) this.setData({ addresses: cached });
  },

  addAddress() {
    wx.showToast({ title: '请在微信小程序中添加', icon: 'none' });
  },

  setDefault(e) {
    const { id } = e.currentTarget.dataset;
    const list = this.data.addresses.map(item => ({
      ...item,
      isDefault: item.id === id
    }));
    this.setData({ addresses: list });
    wx.setStorageSync('addresses', list);
  },

  deleteAddress(e) {
    const { id } = e.currentTarget.dataset;
    wx.showModal({
      title: '删除地址',
      content: '确定要删除这个地址吗？',
      success: (res) => {
        if (res.confirm) {
          const list = this.data.addresses.filter(item => item.id !== id);
          this.setData({ addresses: list });
          wx.setStorageSync('addresses', list);
        }
      }
    });
  }
});