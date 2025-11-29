# 软件发布站

这是一个简单的软件发布和下载网站，用户可以浏览、搜索和下载软件，也可以上传自己的软件。

## 功能特性

- 软件浏览和分类
- 软件搜索功能
- 软件详情页面
- 软件上传功能（仅支持EXE文件）
- 响应式设计，支持移动设备

## 技术栈

- 前端：HTML, CSS, JavaScript
- 后端：Node.js, Express.js
- 文件上传：Multer

## 安装和运行

1. 确保已安装 Node.js
2. 在项目目录下运行以下命令：

```bash
npm install
npm start
```

3. 访问 `http://localhost:3000` 查看网站

## 上传功能

网站提供软件上传功能，位于 `/upload` 路径。上传功能有以下限制：

- 仅支持上传 `.exe` 文件
- 文件大小限制为 100MB
- 上传的文件将保存在 `uploads` 目录中

## 文件结构

- `index.html` - 首页
- `software-list.html` - 软件列表页
- `software-detail.html` - 软件详情页
- `about.html` - 关于我们页面
- `server.js` - 服务器端代码
- `styles.css` - 样式文件
- `script.js` - 客户端脚本

## 上传的文件

上传的软件文件会存储在 `uploads` 目录中，可以通过 `/uploads/文件名` 访问。

## API 接口

- `GET /api/software` - 获取所有上传软件的列表"# QYL" 
