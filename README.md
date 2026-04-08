# Poke Pet Shop 小程序 🛒

模仿 Poke Pet Shop (https://www.pokepetshop.com) 制作的微信小程序商城

## 📁 项目结构

```
poke-pet-shop/
├── app.js              # 小程序入口
├── app.json           # 小程序配置
├── app.wxss           # 全局样式
├── pages/
│   ├── index/         # 首页
│   │   ├── index.js
│   │   ├── index.wxml
│   │   └── index.wxss
│   ├── category/      # 分类页
│   ├── cart/          # 购物车页
│   ├── user/          # 我的页面
│   ├── product/
│   │   ├── detail.js  # 商品详情页
│   │   ├── detail.wxml
│   │   ├── detail.wxss
│   │   ├── list.js    # 商品列表页
│   │   ├── list.wxml
│   │   └── list.wxss
│   ├── order/         # 订单管理
│   ├── coupon/        # 优惠券
│   ├── favorite/     # 收藏夹
│   └── address/       # 收货地址
├── images/            # 图片资源
└── README.md
```

## ✨ 功能页面

| 页面 | 功能 |
|------|------|
| 🏠 首页 | Banner轮播、分类导航、热门商品、优惠提示 |
| 📂 分类 | 搜索框、分类标签切换、商品网格 |
| 🛒 购物车 | 商品列表、数量控制、全选、删除、结算 |
| 👤 我的 | 登录入口、VIP会员、订单状态、菜单列表 |
| 📱 商品详情 | 图片轮播、价格、选项选择、加入购物车 |
| 📋 商品列表 | 商品网格展示、分类筛选 |
| 📋 订单管理 | 待支付/待发货/待收货/已完成 |
| 🎫 优惠券 | 券列表、状态管理 |
| ❤️ 收藏夹 | 商品收藏、取消收藏 |
| 📍 收货地址 | 地址管理、设为默认 |

## 🎨 设计风格

- **主色调**: #FF6B6B (珊瑚红)
- **辅助色**: #FF8E53 (橙色)
- **背景色**: #f8f8f8
- **风格**: 简洁温馨，适合礼品卡牌商城

## 🚀 使用方法

1. 下载 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 新建小程序项目，选择 `poke-pet-shop` 目录
3. AppID 可选择"测试号"或使用已注册的
4. 预览或真机调试

## 📝 注意事项

- 本项目为前端 Demo，数据均为模拟数据
- 图片资源为占位图，请替换为实际商品图片
- 实际功能需要对接后端 API
- 如需发布上线，需申请小程序 AppID 并完成备案

---
Created with ❤️ by Karina