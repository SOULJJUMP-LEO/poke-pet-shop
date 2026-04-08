Page({
  data: {
    orders: [
      {
        id: '20260408001',
        status: 'pending',
        statusText: '待支付',
        items: [
          { name: "Mother's Day - Build Your Own", price: 243, quantity: 1, image: '/images/product1.png' }
        ],
        total: 243,
        date: '2026-04-08 15:30'
      },
      {
        id: '20260407002',
        status: 'shipped',
        statusText: '已发货',
        items: [
          { name: 'Love The Gathering For Mom Card', price: 257, quantity: 2, image: '/images/product4.png' }
        ],
        total: 514,
        date: '2026-04-07 10:20'
      },
      {
        id: '20260405003',
        status: 'completed',
        statusText: '已完成',
        items: [
          { name: 'Cat Mom - Build Your Own', price: 243, quantity: 1, image: '/images/product6.png' },
          { name: 'Dog Mom - Build Your Own', price: 243, quantity: 1, image: '/images/product7.png' }
        ],
        total: 486,
        date: '2026-04-05 09:15'
      }
    ],
    activeTab: 'all'
  },

  onLoad() {
    // 模拟从缓存读取订单
    const cachedOrders = wx.getStorageSync('orders');
    if (cachedOrders) {
      this.setData({ orders: cachedOrders });
    }
  },

  switchTab(e) {
    const { status } = e.currentTarget.dataset;
    this.setData({ activeTab: status });
  },

  goDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/order/detail?id=${id}`
    });
  },

  payOrder(e) {
    const { id } = e.currentTarget.dataset;
    wx.showModal({
      title: '提示',
      content: '确定要支付这笔订单吗？',
      success: (res) => {
        if (res.confirm) {
          const orders = this.data.orders.map(order => {
            if (order.id === id) {
              return { ...order, status: 'paid', statusText: '待发货' };
            }
            return order;
          });
          this.setData({ orders });
          wx.setStorageSync('orders', orders);
          wx.showToast({ title: '支付成功', icon: 'success' });
        }
      }
    });
  },

  confirmReceipt(e) {
    const { id } = e.currentTarget.dataset;
    wx.showModal({
      title: '确认收货',
      content: '确定已收到商品吗？',
      success: (res) => {
        if (res.confirm) {
          const orders = this.data.orders.map(order => {
            if (order.id === id) {
              return { ...order, status: 'completed', statusText: '已完成' };
            }
            return order;
          });
          this.setData({ orders });
          wx.setStorageSync('orders', orders);
          wx.showToast({ title: '已确认收货', icon: 'success' });
        }
      }
    });
  }
});