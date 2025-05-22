<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究问题四：如何将宣传的视频素材转换成更具传播力的编码形式？</h2>
        <div class="stage-content">
          <p class="intro-text">
            为了提高视频在新媒体平台的传输效率，不影响用户的加载效果，较大的视频文件可以使用格式工厂等软件改变视频编码规则，如使用高压缩的编码算法H.265等，或者通过降低码率或者调整画面大小等方式提升传播效率，从而改善用户体验。
          </p>
          
          <div class="conversion-info">
            <div class="info-section">
              <h3>视频转码工具示例</h3>
              <div class="image-display">
                <img src="/video/格式工厂视频参数设置.png" alt="格式工厂视频参数设置" class="info-image" />
              </div>
              <p class="image-desc">格式工厂等软件提供了丰富的参数设置选项，可以根据不同平台的需求进行定制。</p>
            </div>
            
            <div class="info-section">
              <h3>平台二次压缩示例</h3>
              <div class="image-display">
                <img src="/video/哔哩哔哩视频二次压缩参数.png" alt="哔哩哔哩视频二次压缩参数" class="info-image" />
              </div>
              <p class="image-desc">有的平台为了更好的确保传输的效率，在用户上传后还可能进行二次压缩。</p>
            </div>
          </div>
          
          <div class="video-conversion-section">
            <h3>视频编码转换实践</h3>
            <p>
              请根据以下要求，将提供的视频素材重新编码，以提高其在新媒体平台上的传播效率：
            </p>
            <p style="color: red;">将素材提供的视频利用格式工厂重新编码，使用H.265，分辨率为1920*1080；帧率为30帧；码率为1Mbps；视频格式为mp4</p>
            <question-card 
              title="视频编码转换实践"
              :base-score="5"
              group="video"
              :getHmtlByUser="getHmtlByUser"
            >
          
              <div class="preview-section">
                <h4>原始视频预览</h4>
                <div class="video-container">
                  <video 
                    ref="videoPlayer" 
                    controls 
                    width="100%"
                    src="/video/实践素材——颍上旅游宣传.mp4"
                    data-src="/video/实践素材——颍上旅游宣传.mp4"
                  >
                    您的浏览器不支持视频标签。
                  </video>
                </div>
              </div>
              
              <div class="conversion-params">
                <h4>转换参数设置</h4>
                <div class="params-grid">
                  <div class="param-item">
                    <span class="param-label">编码方式:</span>
                    <el-select v-model="conversionParams.codec">
                      <el-option label="请选择.." value=""></el-option>
                      <el-option label="H.264" value="H.264"></el-option>
                      <el-option label="H.265 (HEVC)" value="H.265"></el-option>
                      <el-option label="VP9" value="VP9"></el-option>
                    </el-select>
                  </div>
                  
                  <div class="param-item">
                    <span class="param-label">分辨率:</span>
                    <el-select v-model="conversionParams.resolution">
                      <el-option label="请选择.." value=""></el-option>
                      <el-option label="1920×1080 (1080p)" value="1920x1080"></el-option>
                      <el-option label="1280×720 (720p)" value="1280x720"></el-option>
                      <el-option label="854×480 (480p)" value="854x480"></el-option>
                    </el-select>
                  </div>
                  
                  <div class="param-item">
                    <span class="param-label">帧率:</span>
                    <el-select v-model="conversionParams.frameRate">
                      <el-option label="请选择.." value=""></el-option>
                      <el-option label="30fps" value="30"></el-option>
                      <el-option label="24fps" value="24"></el-option>
                      <el-option label="60fps" value="60"></el-option>
                    </el-select>
                  </div>
                  
                  <div class="param-item">
                    <span class="param-label">码率:</span>
                    <el-select v-model="conversionParams.bitrate">
                      <el-option label="请选择.." value=""></el-option>
                      <el-option label="1Mbps" value="1"></el-option>
                      <el-option label="2Mbps" value="2"></el-option>
                      <el-option label="5Mbps" value="5"></el-option>
                    </el-select>
                  </div>
                  
                  <div class="param-item">
                    <span class="param-label">格式:</span>
                    <el-select v-model="conversionParams.format">
                      <el-option label="请选择.." value=""></el-option>
                      <el-option label="MP4" value="mp4"></el-option>
                      <el-option label="WebM" value="webm"></el-option>
                      <el-option label="MOV" value="mov"></el-option>
                    </el-select>
                  </div>
                </div>
                
                <div class="conversion-actions">
                  <el-button 
                    type="primary" 
                    :loading="converting" 
                    @click="startConversion"
                    :disabled="!validParams"
                  >
                    点击转换并上传
                  </el-button>
                </div>
                
                <div v-if="showProgress" class="conversion-progress">
                  <p>转换进度:</p>
                  <el-progress :percentage="conversionProgress" :status="progressStatus"></el-progress>
                  <p class="status-message">{{ statusMessage }}</p>
                </div>
                
                <div v-if="conversionComplete" class="conversion-result">
                  <el-alert
                    title="转换完成"
                    type="success"
                    description="视频已经成功转换并上传至平台。"
                    show-icon
                    :closable="false"
                  ></el-alert>
                  
                  <div class="result-details">
                    <div class="detail-item">
                      <span class="detail-label">转换前大小:</span>
                      <span class="detail-value">32.5 MB</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">转换后大小:</span>
                      <span class="detail-value">{{ getResultFileSize() }} MB</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">压缩比:</span>
                      <span class="detail-value">{{ getCompressionRatio() }}%</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">上传链接:</span>
                      <span class="detail-value upload-link">/video/实践素材——颍上旅游宣传.mp4</span>
                    </div>
                  </div>
                </div>
              </div>
            </question-card>
            
            <div class="conversion-tips">
              <h4>编码选择建议</h4>
              <ul>
                <li><strong>H.265 (HEVC):</strong> 比H.264具有更高的压缩率，但编码时间更长，适合对存储空间和带宽有更高要求的场景</li>
                <li><strong>分辨率选择:</strong> 根据内容类型和目标平台选择合适的分辨率，风景类视频应保持较高分辨率以展示细节</li>
                <li><strong>码率调整:</strong> 码率过低会降低画面质量，风景类视频建议保持在1-5Mbps之间</li>
                <li><strong>注意事项:</strong> 在本地电脑上也可以使用格式工厂等工具进行视频转换，体验实际效果</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </stage-template>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useStageStore } from '@/store/useStageStore'
import { useUserStore } from '@/store/useUserStore'
import { ElMessage } from 'element-plus'
import StageTemplate from '@/components/StageTemplate.vue'
import QuestionCard from '@/components/QuestionCard.vue'

console.log('StudentShow Video Stage4.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '视频转码实践'
])

// 页面锚点
const anchors = reactive(['video-conversion'])

/**
 * 处理章节切换事件
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  console.log('StudentShow Video Stage4.vue: 章节已切换到', index)
}

const stageStore = useStageStore()
const userStore = useUserStore()

const getHmtlByUser = (content) => {
  
  // 获取用户输入的音频选择理由
  let html =  
  `
  <div style="display:flex; width= 100%; align-items:center; justify-center:center;">
    
    <div class="video-container" style="width: 60%;">
                  <video
                    controls 
                    width="100%"
                    src="/video/实践素材——颍上旅游宣传.mp4"
                  >
                    您的浏览器不支持视频标签。
                  </video>
    </div>

    
    <table style="width: 40%; border-collapse: collapse;">
      <tr>
        <td style="width: 50%; padding: 8px;">编码方式:</td>
        <td style="width: 50%; padding: 8px;">${conversionParams.codec}</td>
      </tr>
      <tr>
        <td style="width: 50%; padding: 8px;">分辨率:</td>
        <td style="width: 50%; padding: 8px;">${conversionParams.resolution}</td>
      </tr>
      <tr>
        <td style="width: 50%; padding: 8px;">帧率:</td>
        <td style="width: 50%; padding: 8px;">${conversionParams.frameRate} fps</td>
      </tr>
      <tr>
        <td style="width: 50%; padding: 8px;">码率:</td>
        <td style="width: 50%; padding: 8px;">${conversionParams.bitrate} Mbps</td>
      </tr>
      <tr>
        <td style="width: 50%; padding: 8px;">格式:</td>
        <td style="width: 50%; padding: 8px;">${conversionParams.format}</td>
      </tr>
    </table>
  </div>
  `
  console.log('run in getHmtlByUser:',html)
  return html
}

// 视频播放器
const videoPlayer = ref(null)

// 转换参数
const conversionParams = reactive({
  codec: '',
  resolution: '',
  frameRate: '',
  bitrate: '',
  format: ''
})

// 转换状态
const converting = ref(false)
const showProgress = ref(false)
const conversionProgress = ref(0)
const progressStatus = ref('')
const statusMessage = ref('')
const conversionComplete = ref(false)

// 验证参数是否有效
const validParams = computed(() => {
  return conversionParams.codec && 
         conversionParams.resolution && 
         conversionParams.frameRate && 
         conversionParams.bitrate && 
         conversionParams.format
})

// 开始转换
const startConversion = () => {
  // 检查参数是否符合要求
  if (conversionParams.codec !== 'H.265' || 
      conversionParams.resolution !== '1920x1080' || 
      conversionParams.frameRate !== '30' || 
      conversionParams.bitrate !== '1' || 
      conversionParams.format !== 'mp4') {
    
    ElMessage.warning('请按照要求设置参数：H.265、1920×1080分辨率、30帧率、1Mbps码率、MP4格式')
    return
  }
  
  // 开始转换动画
  converting.value = true
  showProgress.value = true
  conversionProgress.value = 0
  progressStatus.value = ''
  statusMessage.value = '正在准备转换...'
  conversionComplete.value = false
  
  // 模拟进度更新
  const interval = setInterval(() => {
    conversionProgress.value += Math.random() * 3 + 1
    
    if (conversionProgress.value < 30) {
      statusMessage.value = '正在解码视频...'
    } else if (conversionProgress.value < 60) {
      statusMessage.value = '应用H.265编码...'
    } else if (conversionProgress.value < 90) {
      statusMessage.value = '调整分辨率和帧率...'
    } else if (conversionProgress.value < 98) {
      statusMessage.value = '打包为MP4格式...'
    }
    
    if (conversionProgress.value >= 100) {
      clearInterval(interval)
      conversionProgress.value = 100
      progressStatus.value = 'success'
      statusMessage.value = '转换完成！'
      converting.value = false
      conversionComplete.value = true
    }
  }, 150)
}

// 获取结果文件大小（模拟）
const getResultFileSize = () => {
  // 在实际应用中，这个值应该是从后端获取的
  // 这里模拟使用H.265编码后的文件大小约为原文件的50%
  return '15.8'
}

// 获取压缩比（模拟）
const getCompressionRatio = () => {
  return '51.4'
}

// 在组件挂载时
onMounted(() => {
  console.log('StudentShow Video Stage4.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.conversion-info {
  margin: 30px 0;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.info-section {
  flex: 1;
  min-width: 300px;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.info-section h3 {
  color: #409eff;
  margin-bottom: 15px;
  border-bottom: 1px solid #ebeef5;
  padding-bottom: 10px;
}

.image-display {
  margin: 15px 0;
  text-align: center;
}

.info-image {
  max-width: 100%;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.image-desc {
  font-size: 14px;
  color: #606266;
  margin-top: 10px;
  line-height: 1.5;
}

.video-conversion-section {
  margin: 30px 0;
}

.video-conversion-section h3 {
  color: #303133;
  margin-bottom: 15px;
  font-size: 20px;
}

.preview-section {
  margin-bottom: 30px;
}

.video-container {
  width: 100%;
  background-color: #000;
  border-radius: 4px;
  overflow: hidden;
}

.conversion-params {
  margin-top: 30px;
}

.params-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.param-item {
  display: flex;
  align-items: center;
}

.param-label {
  min-width: 100px;
  margin-right: 10px;
  font-weight: bold;
}

.conversion-actions {
  margin: 30px 0;
  text-align: center;
}

.conversion-progress {
  margin: 20px 0;
}

.status-message {
  margin-top: 10px;
  font-size: 14px;
  color: #606266;
}

.conversion-result {
  margin-top: 30px;
}

.result-details {
  margin-top: 20px;
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
}

.detail-item {
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}

.detail-label {
  min-width: 120px;
  font-weight: bold;
}

.detail-value {
  flex: 1;
}

.upload-link {
  color: #409eff;
}

.conversion-tips {
  margin-top: 30px;
  background-color: #f0f9eb;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #67c23a;
}

.conversion-tips h4 {
  color: #67c23a;
  margin-bottom: 15px;
}

.conversion-tips ul {
  padding-left: 20px;
}

.conversion-tips li {
  margin-bottom: 10px;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .conversion-info {
    flex-direction: column;
  }
  
  .params-grid {
    grid-template-columns: 1fr;
  }
  
  .param-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .param-label {
    margin-bottom: 5px;
  }
}
</style> 