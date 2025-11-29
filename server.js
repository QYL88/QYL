const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

// 中间件
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 设置multer中间件来处理文件上传
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // 创建uploads文件夹用于存储上传的文件
        const uploadDir = 'uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        // 使用时间戳加原始文件名来避免重复
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    // 允许上传多种文件格式
    const allowedExtensions = ['.exe', '.zip', '.rar', '.msi', '.dmg', '.deb', '.rpm', '.pkg', '.app', '.apk'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExtensions.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('只允许上传软件相关文件 (EXE, ZIP, RAR, MSI, DMG, DEB, RPM, PKG, APP, APK)!'), false);
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 1024 * 1024 * 200, // 限制文件大小为200MB
        files: 1 // 限制每次只能上传1个文件
    }
});

// 静态文件服务
app.use(express.static('.'));
app.use('/uploads', express.static('uploads'));

// 创建数据文件夹
if (!fs.existsSync('data')) {
    fs.mkdirSync('data');
}

// 软件信息存储文件
const softwareDataFile = 'data/software.json';

// 读取软件数据
function readSoftwareData() {
    if (fs.existsSync(softwareDataFile)) {
        const data = fs.readFileSync(softwareDataFile, 'utf8');
        return JSON.parse(data);
    }
    return [];
}

// 写入软件数据
function writeSoftwareData(data) {
    fs.writeFileSync(softwareDataFile, JSON.stringify(data, null, 2));
}

// 上传页面路由
app.get('/upload', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>上传软件 - 软件发布站</title>
        <link rel="stylesheet" href="styles.css">
    </head>
    <body>
        <header>
            <div class="container">
                <h1>软件发布站</h1>
                <nav>
                    <ul>
                        <li><a href="/">首页</a></li>
                        <li><a href="/software-list.html">软件分类</a></li>
                        <li><a href="/upload">上传软件</a></li>
                        <li><a href="/about.html">关于我们</a></li>
                    </ul>
                </nav>
            </div>
        </header>
        <main>
            <section class="hero" style="padding: 50px 0;">
                <div class="container">
                    <div class="software-upload-form" style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-sizing: border-box; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
                        <h1 style="color: #4a86e8; text-align: center; margin-bottom: 30px;">上传软件文件</h1>
                        <form id="uploadForm" action="/upload" method="post" enctype="multipart/form-data">
                            <div class="form-group" style="margin-bottom: 20px;">
                                <label for="softwareName" style="display: block; margin-bottom: 8px; font-weight: bold;">软件名称:</label>
                                <input type="text" id="softwareName" name="softwareName" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                            </div>
                            
                            <div class="form-group" style="margin-bottom: 20px;">
                                <label for="softwareDescription" style="display: block; margin-bottom: 8px; font-weight: bold;">软件描述:</label>
                                <textarea id="softwareDescription" name="softwareDescription" rows="4" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;" placeholder="请输入软件的详细描述..."></textarea>
                            </div>
                            
                            <div class="form-group" style="margin-bottom: 20px;">
                                <label for="softwareCategory" style="display: block; margin-bottom: 8px; font-weight: bold;">软件分类:</label>
                                <select id="softwareCategory" name="softwareCategory" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                                    <option value="工具软件">工具软件</option>
                                    <option value="系统工具">系统工具</option>
                                    <option value="图像处理">图像处理</option>
                                    <option value="办公软件">办公软件</option>
                                    <option value="媒体播放">媒体播放</option>
                                    <option value="网络工具">网络工具</option>
                                    <option value="安全软件">安全软件</option>
                                    <option value="游戏娱乐">游戏娱乐</option>
                                    <option value="开发工具">开发工具</option>
                                    <option value="其他软件">其他软件</option>
                                </select>
                            </div>
                            
                            <div class="form-group" style="margin-bottom: 20px;">
                                <label for="softwareVersion" style="display: block; margin-bottom: 8px; font-weight: bold;">软件版本:</label>
                                <input type="text" id="softwareVersion" name="softwareVersion" placeholder="例如: 1.0.0" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                            </div>
                            
                            <div class="form-group" style="margin-bottom: 20px;">
                                <label for="softwareFile" style="display: block; margin-bottom: 8px; font-weight: bold;">选择软件文件:</label>
                                <input type="file" id="softwareFile" name="softwareFile" accept=".exe,.zip,.rar,.msi,.dmg,.deb,.rpm,.pkg,.app,.apk" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                                <small style="color: #666; display: block; margin-top: 5px;">支持的文件格式: EXE, ZIP, RAR, MSI, DMG, DEB, RPM, PKG, APP, APK</small>
                            </div>
                            
                            <div id="fileInfo" style="margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 5px; display: none;">
                                <p><strong>文件信息:</strong></p>
                                <p id="fileName">文件名: -</p>
                                <p id="fileSize">大小: -</p>
                            </div>
                            
                            <button type="submit" id="uploadBtn" style="background: linear-gradient(45deg, #4a86e8, #6d9eeb); color: white; padding: 12px 30px; border: none; border-radius: 50px; cursor: pointer; font-size: 1rem; font-weight: 600; width: 100%;">上传软件</button>
                        </form>
                        
                        <div id="uploadProgress" style="display: none; margin-top: 20px;">
                            <h3>上传进度</h3>
                            <div class="progress-bar" style="width: 100%; height: 20px; background: #e0e0e0; border-radius: 10px; margin: 10px 0; overflow: hidden;">
                                <div id="progressFill" class="progress-fill" style="height: 100%; background: #4a86e8; width: 0%; transition: width 0.3s ease;"></div>
                            </div>
                            <p id="progressText" class="progress-text" style="font-weight: bold; color: #333; text-align: center;">0%</p>
                        </div>
                        
                        <div style="text-align: center; margin-top: 20px;">
                            <a href="/" style="display: inline-block; color: #4a86e8; text-decoration: none;">← 返回首页</a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
        <script>
            document.getElementById('softwareFile').addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    // 检查文件大小
                    const maxSize = 200 * 1024 * 1024; // 200MB
                    if (file.size > maxSize) {
                        alert('文件大小不能超过200MB');
                        e.target.value = '';
                        document.getElementById('fileInfo').style.display = 'none';
                        return;
                    }
                    
                    document.getElementById('fileName').textContent = '文件名: ' + file.name;
                    document.getElementById('fileSize').textContent = '大小: ' + (file.size / (1024 * 1024)).toFixed(2) + ' MB';
                    document.getElementById('fileInfo').style.display = 'block';
                }
            });
            
            document.getElementById('uploadForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = new FormData(this);
                const submitBtn = document.getElementById('uploadBtn');
                const progressDiv = document.getElementById('uploadProgress');
                
                // 验证表单
                if (!formData.get('softwareName') || !formData.get('softwareFile')) {
                    alert('请填写所有必填字段');
                    return;
                }
                
                // 显示进度条
                progressDiv.style.display = 'block';
                submitBtn.disabled = true;
                submitBtn.textContent = '上传中...';
                
                // 创建真正的上传进度跟踪
                const xhr = new XMLHttpRequest();
                
                // 监听上传进度
                xhr.upload.addEventListener('progress', function(e) {
                    if (e.lengthComputable) {
                        const percentComplete = (e.loaded / e.total) * 100;
                        document.getElementById('progressFill').style.width = percentComplete + '%';
                        document.getElementById('progressText').textContent = Math.round(percentComplete) + '%';
                    }
                });
                
                // 上传完成处理
                xhr.addEventListener('load', function() {
                    if (xhr.status === 200) {
                        document.getElementById('progressFill').style.width = '100%';
                        document.getElementById('progressText').textContent = '100%';
                        setTimeout(() => {
                            document.body.innerHTML = xhr.response;
                        }, 500);
                    } else {
                        alert('上传失败，请重试');
                        submitBtn.disabled = false;
                        submitBtn.textContent = '上传软件';
                        progressDiv.style.display = 'none';
                    }
                });
                
                // 上传错误处理
                xhr.addEventListener('error', function() {
                    alert('上传出错，请检查网络连接或稍后重试');
                    submitBtn.disabled = false;
                    submitBtn.textContent = '上传软件';
                    progressDiv.style.display = 'none';
                });
                
                // 发送请求
                xhr.open('POST', '/upload');
                xhr.send(formData);
            });
        </script>
    </body>
    </html>
    `);
});

// 处理文件上传
app.post('/upload', upload.single('softwareFile'), (req, res) => {
    if (!req.file) {
        return res.status(400).send(`
        <!DOCTYPE html>
        <html lang="zh-CN">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>上传失败 - 软件发布站</title>
            <link rel="stylesheet" href="styles.css">
        </head>
        <body>
            <header>
                <div class="container">
                    <h1>软件发布站</h1>
                    <nav>
                        <ul>
                            <li><a href="/">首页</a></li>
                            <li><a href="/software-list.html">软件分类</a></li>
                            <li><a href="/upload">上传软件</a></li>
                            <li><a href="/about.html">关于我们</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
            <main>
                <section class="hero" style="padding: 50px 0;">
                    <div class="container" style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-sizing: border-box; box-shadow: 0 5px 15px rgba(0,0,0,0.1); text-align: center;">
                        <h1 style="color: #e74c3c;">上传失败</h1>
                        <p>请上传一个有效的软件文件</p>
                        <a href="/upload" style="display: inline-block; margin-top: 20px; color: #4a86e8; text-decoration: none;">← 返回上传页面</a>
                    </div>
                </section>
            </main>
        </body>
        </html>
        `);
    }

    // 获取软件信息
    const softwareData = readSoftwareData();
    const newSoftware = {
        id: Date.now(),
        name: req.body.softwareName || '未知软件',
        description: req.body.softwareDescription || '暂无描述',
        category: req.body.softwareCategory || '其他软件',
        version: req.body.softwareVersion || '1.0.0',
        filename: req.file.filename,
        originalFilename: req.file.originalname,
        size: req.file.size,
        uploadDate: new Date().toISOString(),
        downloadCount: 0
    };

    // 添加到软件列表
    softwareData.push(newSoftware);
    writeSoftwareData(softwareData);

    console.log(`上传的文件: ${req.file.originalname}, 存储为: ${req.file.filename}`);

    // 返回成功页面
    res.send(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>上传成功 - 软件发布站</title>
        <link rel="stylesheet" href="styles.css">
    </head>
    <body>
        <header>
            <div class="container">
                <h1>软件发布站</h1>
                <nav>
                <ul>
                    <li><a href="/">首页</a></li>
                    <li><a href="/software-list.html">软件分类</a></li>
                    <li><a href="/upload">上传软件</a></li>
                    <li><a href="/about.html">关于我们</a></li>
                </ul>
            </nav>
            </div>
        </header>
        <main>
            <section class="hero" style="padding: 50px 0;">
                <div class="container" style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-sizing: border-box; box-shadow: 0 5px 15px rgba(0,0,0,0.1); text-align: center;">
                    <h1 style="color: #27ae60;">上传成功！</h1>
                    <p>您的软件已成功上传到服务器</p>
                    
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0; text-align: left;">
                        <p><strong>软件名称:</strong> ${newSoftware.name}</p>
                        <p><strong>原始文件名:</strong> ${req.file.originalname}</p>
                        <p><strong>存储文件名:</strong> ${req.file.filename}</p>
                        <p><strong>文件大小:</strong> ${(req.file.size / 1024 / 1024).toFixed(2)} MB</p>
                        <p><strong>软件分类:</strong> ${newSoftware.category}</p>
                        <p><strong>上传时间:</strong> ${new Date().toLocaleString('zh-CN')}</p>
                    </div>
                    
                    <div style="margin-top: 20px;">
                        <a href="/upload" style="display: inline-block; margin-right: 10px; color: #4a86e8; text-decoration: none;">上传更多软件</a>
                        <a href="/software-list.html" style="display: inline-block; background: linear-gradient(45deg, #4a86e8, #6d9eeb); color: white; padding: 10px 20px; text-decoration: none; border-radius: 50px;">查看软件列表</a>
                    </div>
                </div>
            </section>
        </main>
    </body>
    </html>
    `);
});

// API端点：获取所有上传的软件列表
app.get('/api/software', (req, res) => {
    const softwareData = readSoftwareData();
    res.json(softwareData);
});

// API端点：获取特定ID的软件信息
app.get('/api/software/:id', (req, res) => {
    const softwareData = readSoftwareData();
    const software = softwareData.find(s => s.id == req.params.id);
    if (software) {
        res.json(software);
    } else {
        res.status(404).json({ error: '软件未找到' });
    }
});

// API端点：增加下载次数
app.post('/api/software/:id/download', (req, res) => {
    const softwareData = readSoftwareData();
    const software = softwareData.find(s => s.id == req.params.id);
    if (software) {
        software.downloadCount = (software.downloadCount || 0) + 1;
        writeSoftwareData(softwareData);
        res.json({ success: true, downloadUrl: `/uploads/${software.filename}` });
    } else {
        res.status(404).json({ error: '软件未找到' });
    }
});

// 为Railway部署添加健康检查端点
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: Date.now() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`服务器运行在 http://0.0.0.0:${PORT}`);
    console.log('本地访问: http://localhost:' + PORT);
    console.log('局域网访问: http://你的IP地址:' + PORT);
    console.log('上传页面: http://你的IP地址:' + PORT + '/upload');
    console.log('健康检查: http://你的IP地址:' + PORT + '/health');
});