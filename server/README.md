# Number Pets Server

基于 Express 和 TypeScript 的宠物应用后端服务，支持微信小程序。

## 技术栈

- **Node.js** - JavaScript 运行时
- **Express** - Web 应用框架
- **TypeScript** - 类型安全的 JavaScript
- **PM2** - 进程管理器
- **ESLint** - 代码质量检查
- **Morgan** - HTTP 请求日志
- **Helmet** - 安全中间件
- **CORS** - 跨域资源共享

## 项目结构

```
server/
├── src/
│   ├── config/          # 配置文件
│   ├── controllers/     # 控制器
│   ├── middleware/      # 中间件
│   ├── models/          # 数据模型
│   ├── routes/          # 路由
│   ├── utils/           # 工具函数
│   ├── app.ts           # 应用配置
│   └── server.ts        # 服务器入口
├── dist/                # 编译输出目录
├── logs/                # 日志文件
├── ecosystem.config.js  # PM2 配置
├── tsconfig.json        # TypeScript 配置
└── package.json         # 项目依赖
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 环境配置

复制环境变量模板并配置：

```bash
cp env.example .env
```

编辑 `.env` 文件，配置数据库和其他环境变量。

### 3. 开发模式

```bash
# 启动开发服务器（自动重启）
npm run dev

# 或者使用监听模式
npm run dev:watch
```

### 4. 生产模式

```bash
# 构建项目
npm run build

# 启动生产服务器
npm start
```

## PM2 进程管理

### 启动服务

```bash
# 使用 PM2 启动服务
npm run pm2:start

# 或者构建后启动
npm run prod
```

### 管理服务

```bash
# 查看服务状态
npm run pm2:status

# 查看日志
npm run pm2:logs

# 重启服务
npm run pm2:restart

# 重载服务（零停机）
npm run pm2:reload

# 停止服务
npm run pm2:stop

# 删除服务
npm run pm2:delete

# 监控面板
npm run pm2:monit
```

## API 接口

### 基础接口

- `GET /` - 服务信息
- `GET /health` - 健康检查

### API v1 接口

- `GET /api/v1/` - API 信息
- `GET /api/v1/pets` - 获取宠物列表
- `GET /api/v1/users` - 获取用户列表

## 开发指南

### 代码规范

```bash
# 检查代码质量
npm run lint

# 自动修复代码问题
npm run lint:fix
```

### 添加新路由

1. 在 `src/routes/` 目录下创建路由文件
2. 在 `src/app.ts` 中注册路由
3. 添加相应的控制器和中间件

### 添加新中间件

1. 在 `src/middleware/` 目录下创建中间件文件
2. 在 `src/app.ts` 中注册中间件

## 部署

### 使用 PM2 部署

1. 确保服务器已安装 Node.js 和 PM2
2. 克隆代码到服务器
3. 安装依赖：`npm install`
4. 构建项目：`npm run build`
5. 启动服务：`npm run pm2:start`

### 环境变量

生产环境需要配置以下环境变量：

- `NODE_ENV=production`
- `PORT=3000`
- `DB_HOST` - 数据库主机
- `DB_PORT` - 数据库端口
- `DB_NAME` - 数据库名称
- `DB_USER` - 数据库用户名
- `DB_PASSWORD` - 数据库密码
- `JWT_SECRET` - JWT 密钥

## 监控和日志

- 日志文件位置：`logs/`
- PM2 监控：`npm run pm2:monit`
- 健康检查：`http://localhost:3000/health`

## 许可证

ISC
