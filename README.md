# 智能对话助手 - AI Chat

基于阿里云百炼平台 Qwen3.6-Plus 模型的纯前端多轮对话应用。

## 功能特点

- ✅ 多轮连续对话，支持上下文理解
- ✅ 现代化 UI 设计，响应式布局
- ✅ 安全的 API Key 管理（仅存储在浏览器内存）
- ✅ 实时加载状态提示
- ✅ 错误处理和友好提示
- ✅ 支持清空对话和更换密钥

## 技术栈

- 纯前端实现：HTML + CSS + JavaScript
- 无需后端、数据库或服务器
- 调用阿里云百炼 OpenAI 兼容接口

## 本地运行

1. 克隆或下载本项目
2. 直接打开 `index.html` 文件（或使用本地服务器）
3. 输入您的阿里云百炼 API Key
4. 开始对话

## 部署到 GitHub Pages

### 方法一：通过 GitHub 网页操作

1. 在 GitHub 创建新仓库
2. 上传 `index.html`、`style.css`、`script.js` 三个文件
3. 进入仓库 Settings → Pages
4. Source 选择 `main` 分支
5. 保存后等待部署完成
6. 访问 `https://你的用户名.github.io/仓库名/`

### 方法二：通过命令行

```bash
# 初始化 Git 仓库
git init
git add .
git commit -m "Initial commit"

# 关联远程仓库
git remote add origin https://github.com/你的用户名/仓库名.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

然后在 GitHub 仓库设置中启用 Pages。

## 自定义域名配置

### 在 GitHub Pages 中配置

1. 在仓库根目录创建 `CNAME` 文件，内容为你的域名（如 `chat.example.com`）
2. 在域名提供商处添加 CNAME 记录：
   - 类型：CNAME
   - 名称：chat（或 @）
   - 值：你的用户名.github.io
3. 在 GitHub Pages 设置中输入自定义域名
4. 勾选 "Enforce HTTPS"

## 部署到阿里云 OSS

1. 创建 OSS Bucket，设置为公共读
2. 开启静态网站托管功能
3. 上传所有文件到 Bucket
4. 绑定自定义域名并配置 CNAME
5. 配置 HTTPS 证书（可使用阿里云免费证书）

## API Key 获取

1. 访问[阿里云百炼控制台](https://bailian.console.aliyun.com/)
2. 创建 API Key
3. 立即复制并妥善保存

## 安全说明

- API Key 仅保存在浏览器内存中，刷新页面后需重新输入
- 代码中不包含任何硬编码的密钥
- 建议使用临时 API Key 或设置使用限额

## 许可证

MIT License
