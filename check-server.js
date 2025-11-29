const http = require('http');

// 检查服务器是否在运行
const options = {
  host: 'localhost',
  port: 3000,
  path: '/',
  timeout: 5000
};

const request = http.request(options, (res) => {
  console.log(`服务器响应状态: ${res.statusCode}`);
  if (res.statusCode === 200) {
    console.log('服务器运行正常，可以通过 http://192.168.1.18:3000 访问');
    console.log('上传页面: http://192.168.1.18:3000/upload');
  }
});

request.on('error', (err) => {
  console.log('无法连接到服务器，请检查服务器是否正在运行');
});

request.end();