<template>
  <div>
  <stage-template :menu-items="menuItems" :anchors="anchors" :show-buzzer="true"
    :on-section-change="handleSectionChange">
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究活动：文旅宣传的图像在能新媒体平台上传播的原理是什么？</h2>
        <div class="stage-content">
          <h3>1. 图像编码是怎样实现的？</h3>
          <p class="intro-text">
            通过老师提供的微课，或在网络上搜索相关内容，明确图形图像的分类，像素、分辨率、颜色位深度、量化位数等基本概念，理解位图编码的原理。
          </p>
          
          <div class="video-display">
            <h4>微课：图像编码的奥秘</h4>
            <video controls width="100%" src="/image/[SHANA]图像编码的奥秘——微课.mp4"></video>
          </div>
          
          <div class="encoding-concepts">
            <div class="concept-item">
              <div class="concept-title">位图</div>
              <div class="concept-desc">
                <p>位图是由像素点阵组成的图像，每个像素都有特定的颜色值</p>
                <p>放大位图会出现锯齿，常见格式有BMP、JPG、PNG等</p>
              </div>
            </div>
            
            <div class="concept-item">
              <div class="concept-title">矢量图</div>
              <div class="concept-desc">
                <p>矢量图基于数学公式描述图像，放大不失真</p>
                <p>常用于logo设计、图标制作，格式如SVG、AI等</p>
              </div>
            </div>
            
            <div class="concept-item">
              <div class="concept-title">像素与分辨率</div>
              <div class="concept-desc">
                <p>像素是构成数字图像的最小单位，分辨率表示图像的宽度和高度的像素数</p>
                <p>常见分辨率如1920×1080，2048×1536等</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">像素画小游戏</h2>
        <div class="stage-content">
          <h3>2. 像素画小游戏：利用在线游戏绘制一幅像素画，感受位图像素信息数据量的大小</h3>
          <p class="intro-text">
            通过绘制像素画，可以直观地理解位图是如何通过像素点阵构成图像的，以及图像数据量与像素数量和颜色位深度的关系。
          </p>
          
          <div class="game-section">
            <div class="pixel-game-intro">
              <h4>像素画游戏说明</h4>
              <p>点击下方按钮，在新窗口中打开像素画游戏，尝试创建一幅简单的像素艺术作品。</p>
              <p>观察不同画布大小和颜色数量对生成图像数据量的影响。</p>
              <div class="game-button-container">
                <el-button type="primary" @click="openPixelGame">
                  <i class="el-icon-position"></i> 打开像素画游戏
                </el-button>
              </div>
            </div>
            
            <div class="pixel-example">
              <h4>像素数据示例</h4>
              <div class="example-grid">
                <div class="example-item">
                  <div class="pixel-image-container" 
                       @mouseover="showMagnifier('small')" 
                       @mouseout="hideMagnifier" 
                       @mousemove="updateMagnifierPosition($event, 'small')">
                    <img style="width:80px;" src="/image/pixel-example-small.png" alt="小尺寸像素画示例" ref="smallPixelImage" />
                    <div class="magnifier-hint">鼠标悬停可放大查看像素</div>
                  </div>
                  <div class="example-info">
                    <p>画布大小: 16×16像素</p>
                    <p>颜色数: 8色</p>
                    <p>数据量: 约256字节</p>
                    <p>PS:为了方便你查看，这里对图像进行了放大<br> 可以右键保存图片:查看图片的真实大小</p>
                  </div>
                </div>
                <div class="example-item">
                  <div class="pixel-image-container" 
                       @mouseover="showMagnifier('large')" 
                       @mouseout="hideMagnifier" 
                       @mousemove="updateMagnifierPosition($event, 'large')">
                    <img style="width:150px;" src="/image/pixel-example-large.png" alt="大尺寸像素画示例" ref="largePixelImage" />
                    <div class="magnifier-hint">鼠标悬停可放大查看像素</div>
                  </div>
                  <div class="example-info">
                    <p>画布大小: 64×64像素</p>
                    <p>颜色数: 32色</p>
                    <p>数据量: 约4KB</p>
                    <p>PS:为了方便你查看，这里对图像进行了放大<br> 可以右键保存图片:查看图片的真实大小</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">图像编码总结</h2>
        <div class="stage-content">
          <p class="intro-text">
            通过上述探究，我们了解了图像编码的基本原理和要素。下面请根据所学知识回答以下问题：
          </p>
          
          <question-card 
            title="image-s2-问题1"
            :base-score="3"
            group="image"
          >
            <p>1．图形图像按照存储原理不同可以分为<input type="text" class="input-field" placeholder="请输入..." />和<input type="text" class="input-field" placeholder="请输入..." />两大类，生活中更常见的是<input type="text" class="input-field" placeholder="请输入..." />。</p>
          </question-card>
          
          <question-card 
            title="image-s2-问题2"
            :base-score="3"
            group="image"
          >
            <p>2．将位图放大，可以看到方格状色块，可以理解为位图是由若干个纯色色块拼接而成，每一个"小方格"称为一个<input type="text" class="input-field" placeholder="请输入..." />，横向方向像素个数*纵向方向像素个数即为通常理解的图像<input type="text" class="input-field" placeholder="请输入..." />率。</p>
          </question-card>
          
          <question-card 
            title="image-s2-问题3"
            :base-score="3"
            group="image"
          >
            <p>3．图像的最大颜色种类数转化为2的N次方，N称为图像的<input type="text" class="input-field" placeholder="请输入..." />深度，在进行颜色编码量化时，需要的二进制位数称为<input type="text" class="input-field" placeholder="请输入..." />位数。从数值上可以看出，颜色位深度的值=图像量化位数的值。</p>
          </question-card>
          
          <question-card 
            title="image-s2-问题4"
            :base-score="3"
            group="image"
          >
            <p>4．根据模拟绘制像素画的数据量，结合材料分析可得：图像文件大小=文件头+信息头+颜色表项+<input type="text" class="input-field" placeholder="请输入..." />率*<input type="text" class="input-field" placeholder="请输入..." />位数/8</p>
          </question-card>
        </div>
      </div>
    </div>
  </stage-template>

  <!-- 放大镜面板 - 移到stage-template外部 -->
  <teleport to="body">
    <div class="magnifier-panel" v-show="magnifierVisible" :style="{
      left: magnifierStyle.left, 
      top: magnifierStyle.top,
      backgroundSize: magnifierStyle.gridSize + ' ' + magnifierStyle.gridSize
    }">
      <div class="magnifier-title">像素放大查看 ({{magnifierStyle.scale}})</div>
      <img :src="magnifierImageSrc" alt="放大的像素画" class="magnified-image" />
      <div class="pixel-info">
        <div class="pixel-position">位置: {{pixelInfo.position}}</div>
        <div class="pixel-color">
          <span>颜色: {{pixelInfo.color}}</span>
          <span class="color-preview" :style="{backgroundColor: pixelInfo.color}"></span>
        </div>
      </div>
    </div>
  </teleport>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useStageStore } from '@/store/useStageStore'
import { useUserStore } from '@/store/useUserStore'
import StageTemplate from '@/components/StageTemplate.vue'
import QuestionCard from '@/components/QuestionCard.vue'
import { ElMessage } from 'element-plus'

console.log('StudentShow Image Stage2.vue: 组件初始化')

// 用户信息
const userStore = useUserStore()

const stageStore = useStageStore()

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

// 菜单项数据
const menuItems = reactive([
  '图像编码原理',
  '像素画游戏',
  '知识总结'
])

// 页面锚点
const anchors = reactive(['image-encoding', 'pixel-game', 'summary'])

// 放大镜功能相关变量
const magnifierVisible = ref(false)
const magnifierStyle = ref({
  left: '0px',
  top: '0px',
  scale: '15倍',
  gridSize: '15px'
})
const magnifierImageSrc = ref('')
const pixelInfo = ref({
  position: '0,0',
  color: 'rgb(255,255,255)'
})
const smallPixelImage = ref(null)
const largePixelImage = ref(null)

// 处理章节切换事件
const handleSectionChange = (index) => {
  console.log('StudentShow Image Stage2.vue: 章节已切换到', index)
}

// 打开像素画游戏
const openPixelGame = () => {
  window.open('/image/pixel/index.html', '_blank')
  ElMessage.success('已在新窗口打开像素画游戏')
}

// 显示放大镜
const showMagnifier = (type) => {
  console.log('StudentShow Image Stage2.vue: 显示放大镜', type)
  magnifierVisible.value = true
  magnifierImageSrc.value = type === 'small' 
    ? '/image/pixel-example-small.png' 
    : '/image/pixel-example-large.png'
    
  // 根据类型设置不同的放大比例样式
  if (type === 'small') {
    magnifierStyle.value.scale = '15倍'
    magnifierStyle.value.gridSize = '15px'
  } else {
    magnifierStyle.value.scale = '4倍'
    magnifierStyle.value.gridSize = '4px'
  }
}

// 隐藏放大镜
const hideMagnifier = () => {
  magnifierVisible.value = false
}

// 更新放大镜位置
const updateMagnifierPosition = (event, type) => {
  // 保存原来的特殊属性
  const scale = magnifierStyle.value.scale
  const gridSize = magnifierStyle.value.gridSize
  
  // 计算放大镜面板位置，确保不超出屏幕边界
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  const panelWidth = 270  // 放大镜面板宽度
  const panelHeight = 320 // 放大镜面板高度
  
  // 直接使用pageX和pageY，它们已经考虑了页面滚动
  let left = event.pageX + 20
  let top = event.pageY - 120
  
  // 调整位置避免超出屏幕
  if (left + panelWidth > document.documentElement.scrollLeft + viewportWidth) {
    left = event.pageX - panelWidth - 20
  }
  if (top < document.documentElement.scrollTop) {
    top = document.documentElement.scrollTop + 10
  }
  if (top + panelHeight > document.documentElement.scrollTop + viewportHeight) {
    top = document.documentElement.scrollTop + viewportHeight - panelHeight - 10
  }
  
  console.log('更新放大镜位置:', {
    event: '鼠标移动',
    type,
    clientX: event.clientX,
    clientY: event.clientY,
    pageX: event.pageX,
    pageY: event.pageY,
    viewportHeight,
    calculatedLeft: left,
    calculatedTop: top
  })
  
  // 设置放大镜位置
  magnifierStyle.value = {
    left: `${left}px`,
    top: `${top}px`,
    scale: scale,
    gridSize: gridSize
  }
  
  // 计算鼠标在图像中的相对位置
  const imgElement = type === 'small' ? smallPixelImage.value : largePixelImage.value
  if (imgElement) {
    // 获取图像的边界矩形，相对于视口
    const rect = imgElement.getBoundingClientRect()
    
    // 计算鼠标相对于图像的位置
    const relativeX = event.clientX - rect.left
    const relativeY = event.clientY - rect.top
    
    // 计算像素坐标
    const pixelSize = type === 'small' ? 16 : 64
    const x = Math.floor(relativeX / (rect.width / pixelSize))
    const y = Math.floor(relativeY / (rect.height / pixelSize))
    
    // 确保坐标在有效范围内
    if (x >= 0 && x < pixelSize && y >= 0 && y < pixelSize) {
      pixelInfo.value.position = `${x},${y}`
      
      // 模拟的颜色数据映射
      if (type === 'small') {
        // 小尺寸像素画颜色模拟
        if (x < 3 || y < 3 || x > 12 || y > 12) {
          pixelInfo.value.color = 'rgb(255,255,255)' // 白色背景
        } else if ((x === 6 || x === 9) && y === 6) {
          pixelInfo.value.color = 'rgb(0,0,0)' // 黑色眼睛
        } else if ((x >= 6 && x <= 9 && y === 9) || (x === 5 && y === 8) || (x === 10 && y === 8)) {
          pixelInfo.value.color = 'rgb(0,0,0)' // 黑色嘴巴
        } else if (x === 3 || x === 12 || y === 3 || y === 12) {
          pixelInfo.value.color = 'rgb(255,0,0)' // 红色轮廓
        } else {
          pixelInfo.value.color = 'rgb(255,255,0)' // 黄色面部
        }
      } else {
        // 大尺寸像素画颜色模拟
        if (y < 32) {
          // 天空区域
          const intensity = 1.0 - (y / 32) * 0.5
          const blue = Math.floor(255 * intensity)
          pixelInfo.value.color = `rgb(0,${blue},${blue})` // 简化的天空颜色
        } else if (y < 40) {
          pixelInfo.value.color = 'rgb(0,255,0)' // 草地
        } else {
          pixelInfo.value.color = 'rgb(128,64,0)' // 泥土
        }
        
        // 太阳区域
        const sun_x = 48, sun_y = 10, sun_radius = 6
        const dist = Math.sqrt((x - sun_x) ** 2 + (y - sun_y) ** 2)
        if (dist <= sun_radius) {
          pixelInfo.value.color = 'rgb(255,255,0)' // 太阳
        }
        
        // 房子区域
        const house_x = 20, house_y = 30, house_width = 16, house_height = 18
        if (x >= house_x && x < house_x + house_width && y >= house_y + 5 && y < house_y + house_height) {
          pixelInfo.value.color = 'rgb(255,128,0)' // 房子主体
        }
      }
    }
  }
}

onMounted(() => {
  console.log('StudentShow Image Stage2.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.video-display {
  margin: 30px 0;
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.video-display h4 {
  margin-bottom: 15px;
  color: #409eff;
  font-size: 18px;
}

.encoding-concepts {
  margin-top: 30px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.concept-item {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.concept-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.concept-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #409eff;
}

.concept-desc p {
  margin-bottom: 10px;
  line-height: 1.6;
}

.game-section {
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.pixel-game-intro {
  background-color: #f0f9eb;
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid #67c23a;
}

.game-button-container {
  margin-top: 20px;
  text-align: center;
}

.pixel-example {
  margin-top: 20px;
}

.example-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 15px;
}

.example-item {
  flex: 1;
  min-width: 250px;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.example-item img {
  max-width: 100%;
  border-radius: 4px;
  margin-bottom: 10px;
}

.example-info {
  text-align: left;
}

.example-info p {
  margin: 5px 0;
  color: #606266;
}

.input-field {
  margin: 0 5px;
  padding: 5px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  min-width: 80px;
}

@media (max-width: 768px) {
  .encoding-concepts {
    grid-template-columns: 1fr;
  }
  
  .example-grid {
    flex-direction: column;
  }
}

.pixel-image-container {
  position: relative;
  cursor: zoom-in;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  margin-bottom: 10px;
}

.pixel-image-container:hover {
  border-color: #409eff;
}

.pixel-image-container img {
  display: block;
  margin: 0 auto;
  image-rendering: pixelated; /* 保持像素锐利 */
  image-rendering: crisp-edges; /* 兼容Firefox */
}

.magnifier-hint {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 5px;
  font-size: 12px;
  text-align: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.pixel-image-container:hover .magnifier-hint {
  opacity: 1;
}

.magnifier-panel {
  position: fixed; /* 改回fixed定位，因为我们使用了teleport to body */
  z-index: 9999; /* 增加z-index确保显示在最上层 */
  background-color: white;
  border: 2px solid #409eff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 15px;
  pointer-events: none; /* 防止面板阻挡鼠标事件 */
  background-image: linear-gradient(rgba(200, 200, 200, 0.2) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(200, 200, 200, 0.2) 1px, transparent 1px);
  min-width: 250px;
  max-width: 300px;
}

.magnifier-title {
  font-size: 14px;
  color: #409eff;
  margin-bottom: 10px;
  text-align: center;
  font-weight: bold;
}

.magnified-image {
  width: 240px;
  height: 240px;
  display: block;
  image-rendering: pixelated; /* 保持像素锐利 */
  image-rendering: crisp-edges; /* 兼容Firefox */
  border: 1px solid #ddd;
}

.pixel-info {
  margin-top: 10px;
  border-top: 1px solid #eee;
  padding-top: 10px;
  font-size: 12px;
}

.pixel-position, .pixel-color {
  display: flex;
  align-items: center;
  margin: 5px 0;
}

.color-preview {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 1px solid #ddd;
  margin-left: 10px;
}
</style> 