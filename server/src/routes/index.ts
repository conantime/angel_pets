import { Router } from 'express';
import { Request, Response } from 'express';

const router = Router();

// 健康检查路由
router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API 根路由
router.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Number Pets API Server',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      api: '/api/v1',
    },
  });
});

export default router;
