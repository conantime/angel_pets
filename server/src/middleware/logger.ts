import morgan from 'morgan';
import { Request, Response } from 'express';

// 自定义日志格式
const logFormat = (tokens: any, req: Request, res: Response): string => {
  return [
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
    tokens.res(req, res, 'content-length'),
    '-',
    tokens['response-time'](req, res),
    'ms',
    '-',
    req.ip,
  ].join(' ');
};

export const logger = morgan(logFormat, {
  skip: (req: Request, res: Response) => {
    // 跳过健康检查请求的日志
    return req.url === '/health';
  },
});
