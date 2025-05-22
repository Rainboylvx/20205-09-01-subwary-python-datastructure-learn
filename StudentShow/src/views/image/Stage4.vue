<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究问题四：如何将宣传的图像素材转换成更具传播力的编码形式？</h2>
        <div class="stage-content">
          <p class="intro-text">
            为了提高图像在新媒体平台的传输效率，不影响用户的加载效果，较大的图像文件可以使用格式工厂等软件压缩图像存储空间，
            如使用高压缩的WebP格式等，或者通过调整画面大小等方式提升传播效率，从而改善用户体验。
          </p>
          
          <div class="conversion-section">
            <h3>图像转换实践</h3>
            <p>请根据下面提供的原始图像素材，尝试将其转换为更具传播力的编码形式，以提高其在新媒体平台上的传输效率和用户体验。</p>
            
            <question-card 
              title="图像编码转换实践"
              :base-score="5"
              group="image"
              :getHmtlByUser="getHmtlByUser"
            >
              <div class="image-practice">
                <div class="original-image">
                  <h4>原始图像</h4>
                  <div class="image-preview">
                    <img src="/image/RandomAvatar.png" alt="原始图像" ref="originalImage" data-src="/image/RandomAvatar.png" />
                  </div>
                  <div class="image-info">
                    <p><strong>文件名：</strong> 八里河景色.png</p>
                    <p><strong>文件格式：</strong> PNG</p>
                    <p><strong>文件大小：</strong> 1.1MB</p>
                    <p><strong>分辨率：</strong> 1024×1024像素</p>
                    <p><strong>颜色深度：</strong> 24位</p>
                  </div>
                </div>
                
                <div class="conversion-panel">
                  <h4>转换参数设置</h4>
                  <div class="conversion-params">
                    <div class="param-row">
                      <span class="param-label">目标格式：</span>
                      <div class="param-input">
                        <el-select v-model="conversionParams.format" placeholder="选择格式">
                          
                          <el-option label="JPEG" value="jpeg"></el-option>
                          <el-option label="WebP" value="webp"></el-option>
                          <el-option label="PNG" value="png"></el-option>
                        </el-select>
                      </div>
                    </div>
                    
                    <div class="param-row">
                      <span class="param-label">质量：</span>
                      <div class="param-input">
                        <el-slider 
                          v-model="conversionParams.quality" 
                          :min="10" 
                          :max="100" 
                          :step="5"
                          :format-tooltip="formatQuality"
                        ></el-slider>
                      </div>
                    </div>
                    
                    <div class="param-row">
                      <span class="param-label">调整尺寸：</span>
                      <div class="param-input">
                        <el-select v-model="conversionParams.resize" placeholder="调整尺寸">
                          
                          <el-option label="保持原尺寸" value="original"></el-option>
                          <el-option label="512×512" value="512"></el-option>
                          <el-option label="256×256" value="256"></el-option>
                        </el-select>
                      </div>
                    </div>
                    
                    <div class="conversion-action">
                      <el-button 
                        type="primary" 
                        @click="startConversion"
                        :loading="converting"
                        :disabled="!isValidParams"
                      >
                        点击转换
                      </el-button>
                    </div>
                  </div>
                </div>
                
                <div v-if="showProgress" class="conversion-progress">
                  <p>转换进度：</p>
                  <el-progress 
                    :percentage="conversionProgress" 
                    :status="progressStatus"
                  ></el-progress>
                  <p class="progress-text">{{ progressText }}</p>
                </div>
                
                <div v-if="conversionComplete" class="conversion-result">
                  <h4>转换结果</h4>
                  <div class="result-preview">
                    <img :src="resultImage" alt="转换后图像" />
                  </div>
                  <div class="result-info">
                    <p><strong>文件格式：</strong> {{ getResultFormat() }}</p>
                    <p><strong>文件大小：</strong> {{ getResultSize() }}</p>
                    <p><strong>分辨率：</strong> {{ getResultResolution() }}</p>
                    <p><strong>压缩比：</strong> {{ getCompressionRatio() }}</p>
                    <p><strong>预计加载时间：</strong> {{ getLoadingTime() }}</p>
                  </div>
                </div>
              </div>
            </question-card>
            
            <div class="conversion-tips">
              <h4>图像转换小贴士</h4>
              <ul>
                <li><strong>JPEG格式：</strong> 适合照片类型的图像，有损压缩但文件小，不支持透明度</li>
                <li><strong>WebP格式：</strong> Google开发的新型图像格式，同等质量下比JPEG小约30%</li>
                <li><strong>质量设置：</strong> 一般70-85%的质量设置在视觉上与原图几乎无差别，但文件大小显著减小</li>
                <li><strong>尺寸调整：</strong> 根据实际使用场景选择合适的分辨率，不要使用超过必要的尺寸</li>
                <li><strong>平台考虑：</strong> 不同平台对图像格式的支持不同，如WebP目前在大多数现代浏览器支持良好，但老旧浏览器可能不支持</li>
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

console.log('StudentShow Image Stage4.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '图像转换实践'
])

// 页面锚点
const anchors = reactive(['image-conversion'])

/**
 * 处理章节切换事件
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  console.log('StudentShow Image Stage4.vue: 章节已切换到', index)
}

const stageStore = useStageStore()
const userStore = useUserStore()

// 原始图像引用
const originalImage = ref(null)

// 转换参数
const conversionParams = reactive({
  format: '',
  quality: 100,
  resize: ''
})

// 转换状态
const converting = ref(false)
const showProgress = ref(false)
const conversionProgress = ref(0)
const progressStatus = ref('')
const progressText = ref('')
const conversionComplete = ref(false)
const resultImage = ref('/image/RandomAvatar.png')

// 参数是否有效
const isValidParams = computed(() => {
  return conversionParams.format && 
         conversionParams.quality >= 10 && 
         conversionParams.quality <= 100 && 
         conversionParams.resize
})

// 格式化质量提示
const formatQuality = (val) => {
  if (val < 30) return `低 (${val}%)`
  if (val < 70) return `中 (${val}%)`
  return `高 (${val}%)`
}

const getHmtlByUser = (content) => {
  let html = 
  `
  <div style="display:flex; width= 100%; align-items:center; justify-center:center;">
    <div style="width: 60%;">
    <h4>转换后的图像</h4>
    <img style="width: 100%;" src="/image/RandomAvatar.png" alt="转换后的图像" />
    </div>
    <div style="width: 40%;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="width: 30%; padding: 8px;">文件格式:</td>
        <td style="width: 70%; padding: 8px;">${conversionParams.format.toUpperCase()}</td>
      </tr>
      <tr>
        <td style="width: 30%; padding: 8px;">文件大小:</td>
        <td style="width: 70%; padding: 8px;">${getResultSize()}</td>
      </tr>
      <tr>
        <td style="width: 30%; padding: 8px;">分辨率:</td>
        <td style="width: 70%; padding: 8px;">${getResultResolution()}</td>
      </tr>
      <tr>
        <td style="width: 30%; padding: 8px;">压缩比:</td>
        <td style="width: 70%; padding: 8px;">${getCompressionRatio()}</td>
      </tr>
      <tr>
        <td style="width: 30%; padding: 8px;">预计加载时间:</td>
        <td style="width: 70%; padding: 8px;">${getLoadingTime()}</td>
      </tr>
    </table>
      </div>
  </div>
  `
  return html
}

// 开始转换
const startConversion = () => {
  // 开始转换动画
  converting.value = true
  showProgress.value = true
  conversionProgress.value = 0
  progressStatus.value = ''
  progressText.value = '正在准备转换...'
  conversionComplete.value = false
  
  // 模拟进度更新
  const interval = setInterval(() => {
    conversionProgress.value += Math.random() * 3 + 1
    conversionProgress.value = Math.round(conversionProgress.value * 100) / 100
    
    if (conversionProgress.value < 30) {
      progressText.value = '正在读取图像数据...'
    } else if (conversionProgress.value < 60) {
      progressText.value = `转换为${conversionParams.format.toUpperCase()}格式...`
    } else if (conversionProgress.value < 90) {
      progressText.value = '优化图像数据...'
    }
    
    if (conversionProgress.value >= 100) {
      clearInterval(interval)
      conversionProgress.value = 100
      progressStatus.value = 'success'
      progressText.value = '转换完成！'
      converting.value = false
      conversionComplete.value = true
      // 保持原始图像的链接不变，模拟转换后的效果
      resultImage.value = '/image/RandomAvatar.png'
      
      ElMessage.success('图像转换完成!')
    }
  }, 100)
}

// 获取结果格式
const getResultFormat = () => {
  return conversionParams.format.toUpperCase()
}

// 获取结果尺寸（模拟）
const getResultSize = () => {
  // 基于原始大小2.4MB，根据参数推算
  let originalSize = 2.4 // MB
  
  // 根据格式降低尺寸
  let formatFactor = 1
  if (conversionParams.format === 'webp') formatFactor = 0.3
  else if (conversionParams.format === 'jpeg') formatFactor = 0.5
  
  // 根据质量降低尺寸
  const qualityFactor = conversionParams.quality / 100
  
  // 根据尺寸缩放
  let resizeFactor = 1
  if (conversionParams.resize === '512') resizeFactor = 0.25
  else if (conversionParams.resize === '256') resizeFactor = 0.0625
  
  const finalSize = originalSize * formatFactor * (qualityFactor * 0.8 + 0.2) * resizeFactor
  return finalSize.toFixed(2) + ' MB'
}

// 获取结果分辨率
const getResultResolution = () => {
  if (conversionParams.resize === 'original') return '1024×1024像素'
  if (conversionParams.resize === '512') return '512×512像素'
  if (conversionParams.resize === '256') return '256×256像素'
  return '未知'
}

// 获取压缩比
const getCompressionRatio = () => {
  const originalSize = 2.4 // MB
  const resultSizeStr = getResultSize()
  const resultSize = parseFloat(resultSizeStr.replace(' MB', ''))
  
  const ratio = ((1 - resultSize / originalSize) * 100).toFixed(1)
  return ratio + '%'
}

// 获取加载时间（模拟）
const getLoadingTime = () => {
  const resultSizeStr = getResultSize()
  const resultSize = parseFloat(resultSizeStr.replace(' MB', ''))
  
  // 假设平均网速为1MB/s
  const loadTime = resultSize
  
  if (loadTime < 0.1) return '< 0.1秒'
  if (loadTime < 1) return (loadTime * 1000).toFixed(0) + '毫秒'
  return loadTime.toFixed(1) + '秒'
}

onMounted(() => {
  console.log('StudentShow Image Stage4.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.conversion-section {
  margin: 20px 0;
}

.conversion-section h3 {
  font-size: 20px;
  color: #409eff;
  margin-bottom: 15px;
}

.image-practice {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.original-image {
  display: flex;
  flex-direction: column;
  gap: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.image-preview {
  text-align: center;
  background-color: #fff;
  padding: 15px;
  border-radius: 8px;
}

.image-preview img {
  max-width: 100%;
  max-height: 300px;
  border-radius: 4px;
}

.image-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  margin-top: 10px;
}

.image-info p {
  margin: 5px 0;
}

.conversion-panel {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.conversion-params {
  margin-top: 15px;
}

.param-row {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.param-label {
  min-width: 100px;
  font-weight: bold;
}

.param-input {
  flex: 1;
}

.conversion-action {
  margin-top: 20px;
  text-align: center;
}

.conversion-progress {
  background-color: #f0f9eb;
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
}

.progress-text {
  margin-top: 10px;
  color: #409eff;
  font-weight: bold;
}

.conversion-result {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
  margin-top: 20px;
}

.result-preview {
  text-align: center;
  background-color: #fff;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 15px;
}

.result-preview img {
  max-width: 100%;
  max-height: 300px;
  border-radius: 4px;
}

.result-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
}

.conversion-tips {
  margin-top: 30px;
  background-color: #f0f9eb;
  border-radius: 8px;
  padding: 20px;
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
  .param-row {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .param-label {
    margin-bottom: 5px;
  }
  
  .image-info, 
  .result-info {
    grid-template-columns: 1fr;
  }
}
</style> 