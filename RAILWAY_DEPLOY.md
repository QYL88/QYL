# 软件发布网站 - Railway部署指南

## 项目概述
这是一个基于Node.js和Express的软件发布与下载网站，支持用户上传和下载软件文件。

## 功能特性
- 软件上传功能（支持EXE, ZIP, RAR等格式）
- 软件分类管理
- 下载统计功能
- API接口访问

## 部署到Railway

### 步骤1：准备GitHub仓库
1. 在GitHub上创建一个新的仓库
2. 将项目文件上传到仓库

### 步骤2：部署到Railway
1. 访问 https://railway.app
2. 使用GitHub账户登录
3. 点击"New Project"
4. 选择"Deploy from GitHub repo"
5. 选择你的仓库
6. 点击"Deploy Now"

### 步骤3：配置环境
Railway会自动检测到Dockerfile并使用Docker构建应用。

## 项目文件说明
- `server.js` - 主服务器文件
- `Dockerfile` - Docker容器配置
- `railway.json` - Railway配置文件
- `package.json` - 项目依赖配置

## 访问网站
部署完成后，Railway会提供一个公共URL，访问该URL即可使用网站。

## API端点
- `GET /api/software` - 获取所有软件列表
- `GET /api/software/:id` - 获取特定软件信息
- `POST /api/software/:id/download` - 增加下载次数
- `GET /health` - 健康检查端点

## 注意事项
1. 上传的文件会保存在`uploads`目录
2. 软件信息保存在`data/software.json`
3. 文件大小限制为200MB
4. 支持的上传格式：EXE, ZIP, RAR, MSI, DMG, DEB, RPM, PKG, APP, APK