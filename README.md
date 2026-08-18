# DeepSeek Chat

一个基于 Next.js、Clerk、PostgreSQL 和 DeepSeek API 的聊天应用。

## 在线体验

- 线上地址：[https://frabjous-druid-9e666c.netlify.app](https://frabjous-druid-9e666c.netlify.app)
- 登录页：[https://frabjous-druid-9e666c.netlify.app/sign-in](https://frabjous-druid-9e666c.netlify.app/sign-in)

## 测试账号

项目使用 Clerk Development instance 时，可以使用 Clerk 的测试邮箱：

```text
邮箱：2360141254+clerk_test@qq.com
密码：DeepseekLocal#2026_8A
验证码：424242
```

该邮箱是 Clerk 的测试邮箱，验证码固定为 `424242`，不会实际发送邮件。以上密码仅适用于已创建该测试用户的 Clerk 实例。

> 如果 `424242` 无法使用，请确认 Netlify 使用的是 Clerk Development instance，并且 Clerk 已启用 Email verification code。Production instance 不支持这个测试验证码。

## 本地运行

安装依赖并启动开发服务器：

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

## 环境变量

在项目根目录创建 `.env` 文件，并配置：

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx
CLERK_SECRET_KEY=sk_test_xxx

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/

DEEPSEEK_API_KEY=
BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1

DATABASE_URL=postgresql://user:password@host:5432/postgres
```

不要将 `.env` 或任何真实密钥提交到 Git 仓库。Netlify 部署时，请在项目的 **Project configuration → Environment variables** 中配置这些变量；其中 `CLERK_SECRET_KEY`、`DEEPSEEK_API_KEY` 和 `DATABASE_URL` 应作为 secret 保存。

## 部署

项目已连接到 Netlify。将代码推送到 `main` 分支后，Netlify 会自动构建：

```bash
git add .
git commit -m "更新项目"
git push origin main
```

生产构建命令为：

```bash
npm run build
```
