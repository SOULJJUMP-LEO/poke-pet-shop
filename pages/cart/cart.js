Page({
  data: {
    cartItems: [
      {
        id: 1,
        name: "Mother's Day - Build Your Own",
        image: '/images/product1.png',
        price: 243,
        variant: 'Standard',
        quantity: 1,
        selected: true
      },
      {
        id: 2,
        name: 'Cat Mom - Build Your Own',
        image: '/images/product6.png',
        price: 243,
        variant: 'Premium',
        quantity: 2,
        selected: true
      }
    ],
    selectAll: true
  },

  onShow() {
    this.calculateTotal();
  },

  calculateTotal() {
    const { cartItems } = this.data;
    let total = 0;
    cartItems.forEach(item => {
      if (item.selected) {
        total += item.price * item.quantity;
      }
    });
    this.setData({ totalPrice: total.toFixed(2) });
  },

  decreaseQty(e) {
    const { index } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    if (cartItems[index].quantity > 1) {
      cartItems[index].quantity--;
    }
    this.setData({ cartItems });
    this.calculateTotal();
  },

  increaseQty(e) {
    const { index } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    cartItems[index].quantity++;
    this.setData({ cartItems });
    this.calculateTotal();
  },

  removeItem(e) {
    const { index } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    cartItems.splice(index, 1);
    this.setData({ cartItems });
    this.calculateTotal();
  },

  toggleSelectAll() {
    const { selectAll, cartItems } = this.data;
    const newSelectAll = !selectAll;
    cartItems.forEach(item => item.selected = newSelectAll);
    this.setData({ selectAll: newSelectAll, cartItems });
    this.calculateTotal();
  },

  goShopping() {
    wx.switchTab({ url: '/pages/index/index' });
  },

  checkout() {
    wx.showToast({
      title: '结算功能开发中',
      icon: 'none'
    });
  }
});