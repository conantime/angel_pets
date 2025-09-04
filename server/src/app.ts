import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config/database';
import { logger } from './middleware/logger';
import { errorHandler, notFound } from './middleware/errorHandler';
import indexRoutes from './routes/index';
import apiRoutes from './routes/api';

class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    // 安全中间件
    this.app.use(helmet());
    
    // CORS 配置
    this.app.use(cors({
      origin: process.env.NODE_ENV === 'production' 
        ? ['https://yourdomain.com'] 
        : true,
      credentials: true,
    }));

    // 请求解析中间件
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // 日志中间件
    this.app.use(logger);
  }

  private initializeRoutes(): void {
    // 根路由
    this.app.use('/', indexRoutes);
    
    // API 路由
    this.app.use(config.api.prefix, apiRoutes);
  }

  private initializeErrorHandling(): void {
    // 404 处理
    this.app.use(notFound);
    
    // 错误处理中间件
    this.app.use(errorHandler);
  }

  public listen(): void {
    const port = config.port;
    console.log(`🚀 Server is running on config ${config.port}`);

    this.app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
      console.log(`📱 Environment: ${config.nodeEnv}`);
      console.log(`🔗 Health check: http://localhost:${port}/health`);
      console.log(`📖 API docs: http://localhost:${port}${config.api.prefix}`);
    });
  }
}

export default App;
