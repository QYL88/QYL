const fs = require('fs');
const path = require('path');

// 检查Plain Craft Launcher 2.exe文件是否存在
const sourceFile = 'C:\\Users\\Administrator\\Plain Craft Launcher 2.exe';
const destDir = 'C:\\Users\\Administrator\\software-website\\uploads';

if (!fs.existsSync(sourceFile)) {
    console.log('源文件不存在: ' + sourceFile);
    process.exit(1);
}

// 确保目标目录存在
if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir);
}

// 生成目标文件名（使用时间戳+随机数）
const fileExt = path.extname(sourceFile);
const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
const destFile = path.join(destDir, uniqueSuffix + fileExt);

// 复制文件
fs.copyFileSync(sourceFile, destFile);

console.log(`文件已复制到: ${destFile}`);

// 读取现有的软件数据
const softwareDataFile = 'C:\\Users\\Administrator\\software-website\\data\\software.json';
let softwareData = [];

if (fs.existsSync(softwareDataFile)) {
    const data = fs.readFileSync(softwareDataFile, 'utf8');
    softwareData = JSON.parse(data);
}

// 创建新的软件条目
const newSoftware = {
    id: Date.now(),
    name: 'Plain Craft Launcher 2',
    description: 'Plain Craft Launcher 2 Minecraft 启动器',
    category: '游戏娱乐',
    version: '未知版本',
    filename: path.basename(destFile),
    originalFilename: path.basename(sourceFile),
    size: fs.statSync(sourceFile).size,
    uploadDate: new Date().toISOString(),
    downloadCount: 0
};

// 添加到软件列表
softwareData.push(newSoftware);
fs.writeFileSync(softwareDataFile, JSON.stringify(softwareData, null, 2));

console.log('软件信息已添加到数据库');
console.log('文件名:', newSoftware.originalFilename);
console.log('存储名:', newSoftware.filename);
console.log('大小:', (newSoftware.size / 1024 / 1024).toFixed(2), 'MB');