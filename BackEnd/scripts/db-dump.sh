#!/usr/bin/env bash

#mongodump --uri="mongodb://[用户名:密码@]主机名[:端口]/数据库名" --out=<输出目录>
timestamp=$(date +%Y%m%d%H%M%S)
mkdir -p ./$timestamp
mongodump --uri="mongodb://127.0.0.1:27017/info_encoding_system" --out=./$timestamp

# 压缩输出目录
tar -czvf $timestamp.tar.gz ./$timestamp
# 删除输出目录
rm -rf ./$timestamp
