import { Router } from 'express';
import { Request, Response } from 'express';

const router = Router();

// API v1 根路由
router.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Number Pets API v1',
    version: '1.0.0',
    endpoints: {
      pets: '/pets',
      users: '/users',
      orders: '/orders',
      topics: '/topics',
    },
  });
});

// 示例路由 - 宠物相关
router.get('/pets', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      pets: [
        { id: 1, name: '小白', type: 'dog', age: 2 },
        { id: 2, name: '咪咪', type: 'cat', age: 1 },
      ],
    },
  });
});

// 示例路由 - 用户相关
router.get('/users', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      users: [
        { id: 1, name: '张三', email: 'zhangsan@example.com' },
        { id: 2, name: '李四', email: 'lisi@example.com' },
      ],
    },
  });
});

export default router;
