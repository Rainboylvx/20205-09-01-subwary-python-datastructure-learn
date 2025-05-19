const mongoose = require('mongoose');

/**
 * 连接MongoDB数据库
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/info_encoding_system', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB连接成功: ${conn.connection.host}`);
  } catch (err) {
    console.error(`MongoDB连接错误: ${err.message}`);
    process.exit(1);
  }
};

module.exports = { connectDB }; 
