const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const morgan = require('morgan');
const { connectDB } = require('./config/db');
const dotenv = require('dotenv');
const path = require('path');
const os = require('os');
// 加载环境变量
dotenv.config();

// 初始化Express应用
const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// 将io实例存储在app对象中，使路由处理器可以访问
app.set('io', io);

// 连接数据库
connectDB();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'dist')));
app.use('/uploads', express.static('uploads'));
app.use(morgan('dev'));

// 路由
app.use('/api/auth', require('./routes/api/auth'));
app.use('/api/users', require('./routes/api/users'));
app.use('/api/questions', require('./routes/api/questions'));
app.use('/api/scores', require('./routes/api/scores'));
app.use('/api/stages', require('./routes/api/stages'));
app.use('/api/buzzer', require('./routes/api/buzzer'));
app.use('/api/stations', require('./routes/stations'));
app.use('/api/dataStructure', require('./routes/api/dataStructure'));
app.use('/api/upload', require('./routes/api/upload'));

// Socket.io 配置
require('./sockets/index')(io);

// 处理根路径请求
app.get('/', (req, res) => {
  res.json({ msg: '信息编码教学系统API' });
});

// 端口配置
const PORT = process.env.PORT || 5000;

// 启动服务器
server.listen(PORT, () => {
  const networkInterfaces = os.networkInterfaces();
  const allAddresses = [];

  for (const name of Object.keys(networkInterfaces)) {
    for (const net of networkInterfaces[name]) {
      if (net.family === 'IPv4') {
        allAddresses.push({ interface: name, address: net.address });
      }
    }
  }

  if (allAddresses.length === 0) {
    console.log('No IPv4 addresses found.');
  } else {
    console.log('Server running on the following addresses:');
    allAddresses.forEach(({ interface, address }) => {
      console.log(`- Interface: ${interface}, Address: http://${address}:${PORT}/`);
    });
  }
}); 
