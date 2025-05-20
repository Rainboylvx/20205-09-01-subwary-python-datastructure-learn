# 数据库管理脚本

## 重置数据库脚本 (reset-db.js)

该脚本用于清空数据库中的所有数据并重新初始化基础数据结构。

### 功能

- 清空所有集合（User, Question, Group, Score）
- 重新初始化默认组（声音组、视频组、图像组、文字组）
- 提供5秒的取消操作时间

### 使用方法

#### 方法1：通过npm脚本运行

```bash
cd BackEnd
npm run reset-db
```

或使用yarn:

```bash
cd BackEnd
yarn reset-db
```

#### 方法2：直接运行脚本

```bash
cd BackEnd
node scripts/reset-db.js
```

## mongodb 相关
```bash
#archlinux 
yay -S mongodb-bin mongodb-tools-bin
```

### 注意事项

- **警告：** 此操作会清空所有数据，且不可恢复
- 执行脚本前请确保备份重要数据
- 脚本执行时会有5秒的等待时间，可以按`Ctrl+C`取消操作
- 默认组（声音组、视频组、图像组、文字组）会被自动重新创建 