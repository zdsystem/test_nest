# NestJS 现代化企业级基础架构 (NestJS + Prisma 7 + PostgreSQL)

这是一套专为学习和生产实践打造的 NestJS 基础项目架构。项目遵循 NestJS 官方推荐的**模块化架构**设计，并集成了**最新版 Prisma 7.0 (使用 pg Driver Adapter 驱动适配器)**、**PostgreSQL (Docker 一键启动)**、**JWT 身份认证**、**全局响应与异常拦截器**以及 **Swagger 交互式 API 文档**。

---

## 🌟 架构亮点

1. **Prisma 7.0 最新规范**:
   - 完美的 TypeScript 类型安全体验，支持可视化 Studio 数据库管理。
   - 遵循 Prisma 7.0 最新标准，彻底解耦 `schema.prisma` 与连接配置，引入了高性能的 `@prisma/adapter-pg` 与 `pg` 连接池 (Pool) 混合驱动。
2. **渐进式身份认证体系 (Passport JWT + Local)**:
   - 全局注册 `JwtAuthGuard` 守卫，提供全接口的安全防护。
   - 独特的 `@Public()` 自定义装饰器，只需简单标记即可对注册、登录等特定接口进行豁免。
3. **高标准开发套件**:
   - **全局验证管道 (`ValidationPipe`)**: 基于 `class-validator`，自动完成入参格式校验，并开启 `transform: true` 进行类型自动转换。
   - **全局响应拦截器 (`TransformInterceptor`)**: 统一规范成功的 API 返回结构为 `{ code: 200, message: 'success', data: ... }`。
   - **全局异常过滤器 (`AllExceptionsFilter`)**: 捕获所有 HTTP 及未知异常，隐藏数据库敏感错误栈，返回统一标准的错误响应。
   - **强类型配置管理 (`@nestjs/config`)**: 集中化管理 `.env` 环境配置，避免使用硬编码魔术值。

---

## 📂 项目结构概览

```text
test_nest/
├── prisma/                   # Prisma 数据模型目录
│   └── schema.prisma         # 数据表结构定义 (User 模型)
├── src/
│   ├── common/               # 全局通用组件
│   │   ├── decorators/       # 自定义装饰器 (@Public)
│   │   ├── filters/          # 全局异常过滤器 (AllExceptionsFilter)
│   │   ├── guards/           # 全局或局部的路由守卫 (JwtAuthGuard)
│   │   └── interceptors/     # 全局响应拦截器 (TransformInterceptor)
│   ├── config/               # 强类型配置解析
│   │   └── configuration.ts
│   ├── prisma/               # 数据库核心服务
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts # 挂载 PostgreSQL Pool 和 Prisma 7.0 适配器
│   ├── auth/                 # 身份认证模块 (注册、登录、策略与 Guards)
│   ├── users/                # 用户管理模块 (DTO、CRUD 业务)
│   ├── app.module.ts         # 根模块
│   └── main.ts               # 项目启动入口 (全局中间件与 Swagger 配置)
├── prisma.config.ts          # Prisma 7.0 全局配置文件
├── docker-compose.yml        # 一键启动 PostgreSQL 的 Docker 配置
├── .env                      # 本地环境变量
└── .env.example              # 环境变量模板
```

---

## 🚀 快速启动指南

### 第一步：克隆项目并安装依赖
确保您的本地环境已安装了 [Node.js (v18+)](https://nodejs.org/) 和 [pnpm](https://pnpm.io/)。
```bash
# 安装项目依赖
pnpm install
```

### 第二步：一键启动 PostgreSQL 数据库
项目预备了标准的 Docker Compose 配置文件，只需一行命令即可在本地后台运行 PostgreSQL 实例：
```bash
# 启动本地 PostgreSQL 容器
docker compose up -d
```

### 第三步：运行数据库迁移
使用 Prisma 将模型同步到 PostgreSQL 数据库，并生成类型安全的 Client：
```bash
# 创建数据表并生成 Client 类型推断
pnpm exec prisma migrate dev --name init
```

### 第四步：启动 NestJS 服务
```bash
# 启动开发模式服务（支持热重载）
pnpm run start:dev
```
服务成功启动后，控制台会输出如下提示：
```text
🚀 服务已启动！
👉 接口基地址: http://localhost:3001/api
👉 Swagger API 文档地址: http://localhost:3001/api-docs
```

---

## 📝 接口调试与玩法指引

### 1. 访问 API 文档
打开浏览器访问 [http://localhost:3001/api-docs](http://localhost:3001/api-docs)，您将看到美观大气的 Swagger 交互文档。

### 2. 账号注册
1. 在 Swagger 中展开 `POST /api/auth/register` (新用户注册)。
2. 点击 **Try it out**，输入您的测试账号：
   ```json
   {
     "email": "test@example.com",
     "password": "password123",
     "name": "学习狂人"
   }
   ```
3. 点击 **Execute**，密码将被 `bcrypt` 自动加密，成功后返回用户信息。

### 3. 用户登录
1. 展开 `POST /api/auth/login` (用户登录)。
2. 提供相同的账号密码，点击 **Execute**。
3. 登录成功后，将返回一个 JWT 令牌（`access_token`）。

### 4. 访问受保护接口
1. 复制登录返回的 `access_token`。
2. 滚动到 Swagger 页面最上方，点击右上角的 **Authorize** 按钮。
3. 在弹窗中输入 `Bearer [您的 access_token]` (例如 `Bearer eyJhbGci...`) 并点击 **Authorize**。
4. 现在，您可以展开并运行 `GET /api/users/profile` (获取个人资料) 接口，系统将自动解析您的身份并返回对应的用户信息！

---

## 🎓 NestJS 核心概念学习小贴士

在体验和阅读这套源码时，建议您重点关注以下控制流，这对深刻理解 NestJS 至关重要：

1. **请求管道校验流 (`ValidationPipe`)**:
   - 观察 `src/users/dto/create-user.dto.ts`，体会 `class-validator` 如何让入参校验声明式地在控制器入口处生效。
2. **身份过滤守卫流 (`JwtAuthGuard` + `@Public`)**:
   - 阅读 `src/common/guards/jwt-auth.guard.ts` 和 `src/common/decorators/public.decorator.ts`。了解 Reflector 如何提取元数据，实现“精细化的全局接口防护”。
3. **响应格式生命周期 (`TransformInterceptor`)**:
   - 阅读 `src/common/interceptors/transform.interceptor.ts`。体会 RxJS `map` 操作符如何优雅地在方法执行完毕后统一包装数据结构。
4. **统一异常屏障 (`AllExceptionsFilter`)**:
   - 阅读 `src/common/filters/all-exceptions.filter.ts`。理解它是如何在应用程序的最外层捕获并控制报错的，从而实现系统安全的最后一环。
