# DeepSeek AI 配置说明

## 如何配置 DeepSeek API

1. **获取 API Key**
   - 访问 [DeepSeek 官网](https://www.deepseek.com/)
   - 注册账户并获取 API Key

2. **配置 API Key**
   - 打开 `/src/config/deepseek.js` 文件
   - 在 `API_KEY` 字段中填入您的 API Key：
   
   ```javascript
   export const DEEPSEEK_CONFIG = {
     // 在这里填写您的DeepSeek API Key
     API_KEY: 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
     // ... 其他配置保持不变
   }
   ```

3. **验证配置**
   - 重启应用
   - 在 Stage3 页面中测试 AI 路线分析功能
   - 如果配置正确，按钮会显示 "DeepSeek AI 路线分析"

## 功能说明

- **AI 路线分析**: 使用 DeepSeek AI 分析交通网络并生成路径规划
- **智能代码生成**: AI 会生成完整的 Python DFS 算法代码
- **本地回退**: 如果 AI 不可用，会自动使用本地算法
- **错误处理**: 完善的错误处理和用户提示

## 注意事项

- API Key 请妥善保管，不要泄露给他人
- DeepSeek API 可能产生费用，请注意使用量
- 如果不配置 API Key，系统会使用本地算法，功能不受影响
