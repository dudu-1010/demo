#!/usr/bin/env node

/**
 * MindAsset Pro - 项目初始化脚本
 * 
 * 此脚本将：
 * 1. 检查环境依赖
 * 2. 安装项目依赖
 * 3. 创建必要的配置文件
 * 4. 初始化数据库
 * 5. 启动开发服务器
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function exec(command) {
  try {
    return execSync(command, { stdio: 'inherit' });
  } catch (error) {
    log(`执行失败: ${command}`, colors.red);
    throw error;
  }
}

// 创建交互式问答
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => {
    rl.question(query, answer => {
      resolve(answer);
    });
  });
}

// 检查环境
async function checkEnvironment() {
  log('\n🔍 检查环境依赖...\n', colors.cyan);
  
  const requiredVersions = {
    node: '20.0.0',
    npm: '9.0.0'
  };

  try {
    const nodeVersion = process.version.replace('v', '');
    const nodeMajor = parseInt(nodeVersion.split('.')[0]);
    const requiredMajor = parseInt(requiredVersions.node.split('.')[0]);

    if (nodeMajor < requiredMajor) {
      throw new Error(`Node.js 版本过低，需要 ${requiredVersions.node} 或更高`);
    }

    log(`✅ Node.js 版本: ${nodeVersion}`, colors.green);
  } catch (error) {
    log(`❌ Node.js 检查失败: ${error.message}`, colors.red);
    process.exit(1);
  }

  try {
    execSync('npm --version', { stdio: 'ignore' });
    log('✅ npm 已安装', colors.green);
  } catch (error) {
    log('❌ 未找到 npm', colors.red);
    process.exit(1);
  }
}

// 创建配置文件
async function createConfigFiles() {
  log('\n📝 创建配置文件...\n', colors.cyan);

  // .env 文件
  const envContent = `# 应用配置
NODE_ENV=development
VITE_APP_NAME=MindAsset Pro
VITE_APP_VERSION=0.1.0
VITE_API_URL=http://localhost:4000

# AI Provider 配置（可选）
VITE_OPENAI_API_KEY=
VITE_ANTHROPIC_API_KEY=

# 功能开关
VITE_ENABLE_AI_FEATURES=false
VITE_ENABLE_3D_EFFECTS=true
`;

  fs.writeFileSync('.env', envContent);
  log('✅ 创建 .env 文件', colors.green);

  // docker-compose.yml
  const dockerComposeContent = `version: '3.8'

services:
  web:
    build:
      context: .
      dockerfile: Dockerfile.web
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://api:4000
    depends_on:
      - api
    networks:
      - mindasset-network

  api:
    build:
      context: .
      dockerfile: Dockerfile.api
    ports:
      - "4000:4000"
    environment:
      - DATABASE_URL=postgresql://mindasset:mindasset@db:5432/mindasset
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    networks:
      - mindasset-network

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=mindasset
      - POSTGRES_PASSWORD=mindasset
      - POSTGRES_DB=mindasset
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    networks:
      - mindasset-network

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    networks:
      - mindasset-network

volumes:
  postgres_data:

networks:
  mindasset-network:
    driver: bridge
`;

  fs.writeFileSync('docker-compose.yml', dockerComposeContent);
  log('✅ 创建 docker-compose.yml 文件', colors.green);

  // package.json scripts
  log('✅ 配置文件创建完成', colors.green);
}

// 初始化项目结构
async function initProjectStructure() {
  log('\n🏗️ 初始化项目结构...\n', colors.cyan);

  const directories = [
    'apps/web/src/components',
    'apps/web/src/hooks',
    'apps/web/src/stores',
    'apps/web/src/services',
    'apps/web/src/utils',
    'apps/web/src/types',
    'apps/api/src/routes',
    'apps/api/src/services',
    'apps/api/src/models',
    'apps/api/src/middleware',
    'packages/shared',
    'packages/types',
    'docs'
  ];

  directories.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      log(`  创建目录: ${dir}`, colors.blue);
    }
  });

  log('✅ 项目结构初始化完成', colors.green);
}

// 安装依赖
async function installDependencies() {
  log('\n📦 安装项目依赖...\n', colors.cyan);
  
  const usePnpm = await question('是否使用 pnpm? (y/n): ');
  
  if (usePnpm.toLowerCase() === 'y') {
    try {
      execSync('pnpm --version', { stdio: 'ignore' });
      log('使用 pnpm 安装...', colors.yellow);
      exec('pnpm install');
    } catch (error) {
      log('pnpm 未安装，使用 npm...', colors.yellow);
      exec('npm install');
    }
  } else {
    log('使用 npm 安装...', colors.yellow);
    exec('npm install');
  }

  log('✅ 依赖安装完成', colors.green);
}

// 显示下一步操作
async function showNextSteps() {
  log('\n\n🎉 项目初始化完成！\n', colors.bright);
  log('\n下一步操作：', colors.cyan);
  log('1. 编辑 .env 文件配置环境变量', colors.yellow);
  log('2. 运行以下命令启动开发服务器:', colors.yellow);
  log('   npm run dev', colors.bright);
  log('3. 访问 http://localhost:5173', colors.yellow);
  log('\n查看完整文档: README.md', colors.yellow);
  log('技术架构文档: TECH_ARCHITECTURE.md', colors.yellow);
  log('项目方案: PROJECT_PLAN.md\n', colors.yellow);
  
  rl.close();
}

// 主函数
async function main() {
  try {
    log('\n╔══════════════════════════════════════════════════╗', colors.bright);
    log('║     MindAsset Pro - 项目初始化工具               ║', colors.bright);
    log('╚══════════════════════════════════════════════════╝\n', colors.bright);

    await checkEnvironment();
    await createConfigFiles();
    await initProjectStructure();
    await installDependencies();
    await showNextSteps();

  } catch (error) {
    log(`\n❌ 初始化失败: ${error.message}`, colors.red);
    console.error(error);
    process.exit(1);
  }
}

main();
