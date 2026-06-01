# 专为纯前端开发者量身定制的 NestJS 四周黄金学习计划

本学习计划专为**拥有良好 TypeScript 基础，但缺少后端、数据库及大工程思维的前端研发人员**度身定制。计划采用**“实用工程流”**，通过在 4 周内动手实现一个“企业级博客系统 API”，帮助您完成从前端开发者到高段位全栈/后端工程师的思维转变。

---

## 🎯 毕业项目目标：企业级博客系统 API
* **核心表结构**: `User` (用户表) ➡️ 一对多 ➡️ `Post` (文章表) ➡️ 多对多 ➡️ `Category` (分类表)
* **核心功能**: 用户注册与加密存储、JWT 登录保护、发布/编辑/删除文章（带权限判定：只能本人操作）、文章分类筛选、文章封面文件上传、全局响应规范与异常统一拦截。

---

## 📅 第一周：重塑后端分层思维与数据库起步

### 🧠 核心学习概念
1. **NestJS 核心三角关系**: 理解 `Controller`（接收并路由请求）、`Service`（处理纯粹业务逻辑）和 `Module`（组织和导出依赖项）的关系。
2. **IoC (控制反转) 与 DI (依赖注入)**: 搞明白为什么我们不用手动 `new` 一个类，而是使用 `@Injectable()` 让 NestJS 自动将服务实例塞给控制器。
3. **Prisma 极简入门**: 学会用 `schema.prisma` 定义简单的单表模型，并掌握最基本的 CRUD 方法（`findMany`, `create`, `update`, `delete`）。

### 🛠️ 本周实战任务
1. **启动本地环境**: 利用项目自带的 `docker-compose.yml` 启动 PostgreSQL 数据库。
2. **运行你的第一个 CRUD**: 
   - 跑通 `/api/auth/register` (注册) 接口，观察 `bcrypt` 是如何把明文密码加密为哈希存入数据库的。
   - 编写一个新的路由 `/api/users` (获取用户列表)，使用 `PrismaService` 查询数据库并返回所有用户。
3. **探索核心概念**: 查看我们在 `src/common/` 目录下为您编写的全局拦截器和异常过滤器，观察当参数校验失败时，代码流是如何自动跳转的。

---

## 📅 第二周：关系型数据库建模与高级 DTO 验证

### 🧠 核心学习概念
1. **关系型数据库核心 (RDBMS)**: 学习什么是“主键”、“外键”，深入理解**一对多 (One-to-Many)** 关系（例如：一个作者可以写多篇文章，一篇文章只能有一个作者）。
2. **Prisma 关联查询**: 掌握在 Prisma 中使用 `relation` 定义关系，并学习如何使用 `include` 执行数据库多表级联查询。
3. **高级 DTO 校验**: 掌握 `class-validator` 常见的高级验证规则，并学习如何做可选字段校验（`@IsOptional()`）和嵌套对象校验。

### 🛠️ 本周实战任务
1. **设计文章模型 (`Post`)**: 
   - 修改 `prisma/schema.prisma`，新增 `Post` 模型，包含 `id`, `title`, `content`, `published`, `authorId` 等字段，并通过 `@relation` 绑定到 `User`。
   - 运行 `pnpm exec prisma migrate dev --name create_post` 执行迁移。
2. **开发文章 CRUD**: 
   - 编写 `PostsModule`, `PostsController` 和 `PostsService`。
   - 编写 `CreatePostDto`，对文章标题（限制长度）、文章内容等进行安全安检。
3. **多表关联联查**: 
   - 实现“获取文章详情时自动带出作者基本信息（`author: { name: '...' }`）”。

---

## 📅 第三周：安全防线与生命周期进阶

### 🧠 核心学习概念
1. **Passport JWT 鉴权流**: 搞懂 Token 是如何由 `AuthService` 签发，并通过 `JwtStrategy` 在每个后续请求中被拦截、解析并自动挂载到 `req.user` 上的。
2. **NestJS 守卫 (Guards) 的妙用**: 深入理解 Guard 的工作时机，学习如何提取元数据来实现权限判定。
3. **自定义参数装饰器 (Decorators)**: 学习如何自定义一个 `@CurrentUser()` 装饰器，直接从请求上下文里干净地把已登录的用户实体拿出来，避免每次都手动去解构 `req.user`。

### 🛠️ 本周实战任务
1. **保护文章修改接口**:
   - 对 `PATCH /api/posts/:id` (修改文章) 接口实施 JWT 限制。
   - 在 `PostsService` 中加入权限比对逻辑：**必须保证当前修改文章的人 (从 `req.user` 取得的 `userId`) 确实是文章的创建者 (`authorId`)**，否则无情抛出 `ForbiddenException` (403 权限不足)。
2. **编写自定义装饰器 `@CurrentUser`**:
   - 在 `src/common/decorators/current-user.decorator.ts` 编写装饰器，并在 `PostsController` 的创建和更新接口中，直接使用它干净优雅地获取当前登录用户：
     ```typescript
     async createPost(@CurrentUser() user: any, @Body() dto: CreatePostDto)
     ```

---

## 📅 第四周：企业级工程套件与打包部署（毕业周）

### 🧠 核心学习概念
1. **文件上传流**: 掌握 NestJS 原生的 `FileInterceptor` 和 `UploadedFile`，学会如何拦截前端传来的二进制文件，并保存到本地或云存储中。
2. **多环境配置**: 学习如何在生产环境中使用不同的 `.env.production`，如何使用更健壮的安全生产秘钥。
3. **服务器部署**: 搞懂生产环境下 Nginx 动静分离、微服务网关代理的运作链路，学会如何用 `pm2` 或者是 `Docker` 容器化托管您的 NestJS 服务。

### 🛠️ 本周实战任务
1. **实现文章封面上传**:
   - 在 `PostsController` 中增加 `POST /api/posts/:id/cover` 接口。
   - 使用 `@UseInterceptors(FileInterceptor('file'))` 接受前端上传的封面图，保存至本地静态目录 `uploads/`。
   - 在 `app.module.ts` 中注册 `ServeStaticModule` 静态文件服务，让前端可以通过静态 URL 完美读取刚刚上传的封面图！
2. **毕业构建与本地模拟演练**:
   - 清理所有测试数据，运行 `pnpm run build` 打包。
   - 运行 `pnpm start:prod` 启动生产级极速模式。
   - 彻底摆脱开发模式下的编译器依赖，用 Axios/Postman 或开发一个简易前端，完成整套“注册 ➡️ 登录 ➡️ 授权获取个人信息 ➡️ 发表文章 ➡️ 上传封面 ➡️ 修改/删除鉴权”的黄金闭环！

---

## 💡 给前端开发者的三个金牌后端思维建议

1. **“面向数据，而非面向页面”**：
   前端的逻辑是围绕“页面如何排版、DOM 如何变动”来打转；而后端开发的核心是**围绕“数据流向和安全”**。设计接口时，第一步永远是**设计数据库表结构**和**梳理请求生命周期**。
2. **“永远不要相信前端传过来的数据”**：
   哪怕前端对输入框做了一百遍“不可为空”校验，后端依然**必须且强制**在 DTO 处使用 `class-validator` 重新做一次安检！因为坏人完全可以绕过浏览器，直接用 Postman 或恶意脚本往您的接口灌毒药。
3. **“重视错误与日志，它是你的眼睛”**：
   前端出错了顶多页面卡死；后端出错了可能导致服务器雪崩或数据丢失。学会写有意义的 `Logger`，并在 `AllExceptionsFilter` 中精细化分类捕获异常，是成熟后端工程师最标志性的素养。
