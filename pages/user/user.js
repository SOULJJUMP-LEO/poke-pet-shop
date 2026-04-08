Page({
  data: {
    userInfo: null,
    isLoggedIn: false,
    vipLevel: 0,
    vipName: '普通会员',
    vipBenefits: [
      { icon: '🎁', title: '新人礼包', desc: '注册即送' },
      { icon: '🎂', title: '生日礼', desc: '专属折扣' },
      { icon: '📦', title: '免运费', desc: '订单免邮' },
      { icon: '🎯', title: '积分加倍', desc: '消费返积分' }
    ],
    stats: {
      coupons: 3,
      points: 1280,
      following: 12
    },
    menuItems: [
      { icon: '📋', title: '我的订单', path: '/pages/order/list' },
      { icon: '🎫', title: '优惠券', path: '/pages/coupon/list' },
      { icon: '⭐', title: '我的收藏', path: '/pages/favorite/list' },
      { icon: '📍', title: '收货地址', path: '/pages/address/list' },
      { icon: '⚙️', title: '设置', path: '/pages/setting/index' },
      { icon: '💬', title: '联系客服', path: '' }
    ]
  },

  onLoad() {
    this.checkLoginStatus();
  },

  onShow() {
    this.checkLoginStatus();
  },

  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({
        userInfo,
        isLoggedIn: true,
        vipLevel: userInfo.vipLevel || 0,
        vipName: this.getVipName(userInfo.vipLevel || 0)
      });
    }
  },

  getVipName(level) {
    const names = ['普通会员', '铜牌会员', '银牌会员', '金牌会员', '钻石会员'];
    return names[level] || '普通会员';
  },

  login() {
    // 模拟登录
    wx.showLoading({ title: '登录中...' });
    setTimeout(() => {
      const userInfo = {
        id: '10001',
        nickname: '爱宠人士',
        avatar: '/images/user.png',
        vipLevel: 1
      };
      wx.setStorageSync('userInfo', userInfo);
      this.setData({
        userInfo,
        isLoggedIn: true,
        vipLevel: 1,
        vipName: '铜牌会员'
      });
      wx.hideLoading();
      wx.showToast({ title: '登录成功', icon: 'success' });
    }, 1000);
  },

  goOrder() {
    wx.navigateTo({ url: '/pages/order/list' });
  },

  goMenuItem(e) {
    const { path } = e.currentTarget.dataset;
    if (path) {
      wx.navigateTo({ url: path });
    } else {
      wx.showModal({
        title: '联系客服',
        content: '客服电话: 400-123-4567',
        showCancel: false
      });
    }
  },

  logout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userInfo');
          this.setData({
            userInfo: null,
            isLoggedIn: false,
            vipLevel: 0,
            vipName: '普通会员'
          });
        }
      }
    });
  }
});