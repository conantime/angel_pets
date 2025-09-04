# 图标使用说明

## 图标文件列表

### TabBar 图标
- `home.svg` / `home-active.svg` - 首页图标
- `walk.svg` / `walk-active.svg` - 宠物互助图标
- `friends.svg` / `friends-active.svg` - 交友图标
- `shop.svg` / `shop-active.svg` - 商城图标
- `profile.svg` / `profile-active.svg` - 个人中心图标

### 功能图标
- `cat-feeding.svg` - 上门喂猫图标
- `dog-walking.svg` - 遛狗服务图标
- `chat.svg` - 聊天图标
- `video.svg` - 视频图标
- `topic.svg` - 话题图标

## 图标特点

1. **SVG 格式**：矢量图标，支持任意缩放不失真
2. **适配性强**：24x24px 设计，适合各种尺寸显示
3. **颜色适配**：使用 `currentColor` 属性，支持主题色切换
4. **简洁设计**：线条简洁，符合现代设计风格

## 使用方法

### 在 WXML 中使用
```xml
<image src="/images/home.svg" mode="aspectFit" class="icon" />
```

### 在 CSS 中设置颜色
```css
.icon {
  color: #4CAF50; /* 设置图标颜色 */
}
```

## 自定义图标

如需添加新图标，请遵循以下规范：
1. 使用 24x24px 的画布
2. 线条粗细建议 2px
3. 使用 `currentColor` 作为填充色
4. 保持简洁的设计风格
5. 确保在不同背景下都有良好的可见性