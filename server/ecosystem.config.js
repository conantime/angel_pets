module.exports = {
  apps: [
    {
      name: 'number-pets-server',
      script: 'dist/server.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'development',
        PORT: 1213,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 1213,
      },
      // 自动重启配置
      watch: false,
      ignore_watch: ['node_modules', 'logs'],
      
      // 日志配置
      log_file: './logs/combined.log',
      out_file: './logs/out.log',
      error_file: './logs/error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      
      // 内存和CPU限制
      max_memory_restart: '1G',
      
      // 重启策略
      min_uptime: '10s',
      max_restarts: 10,
      
      // 健康检查
      health_check_grace_period: 3000,
      
      // 其他配置
      kill_timeout: 5000,
      listen_timeout: 3000,
    },
  ],
  
  // 部署配置（可选）
  deploy: {
    production: {
      user: 'deploy',
      host: 'your-server.com',
      ref: 'origin/main',
      repo: 'git@github.com:your-username/number_pets.git',
      path: '/var/www/number_pets',
      'pre-deploy-local': '',
      'post-deploy': 'npm install && npm run build && pm2 reload ecosystem.config.js --env production',
      'pre-setup': '',
    },
  },
};
