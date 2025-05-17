<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="userGroup === 'audio'"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h1 class="stage-title">第五阶段：信息编码的未来与挑战</h1>
        
        <div class="summary-section">
          <h2>各小组学习内容总结</h2>
          <p class="summary-intro">
            在前四个阶段中，我们分成四个小组学习了不同类型的信息编码技术和原理。
            现在，让我们汇总各组的学习成果，全面了解信息编码的多元化应用。
          </p>
          
          <el-tabs type="border-card">
            <el-tab-pane label="声音组">
              <div class="group-summary">
                <div class="group-icon">🔊</div>
                <h3>声音编码</h3>
                <div class="summary-content">
                  <p><strong>核心概念</strong>：声音编码是将模拟声波转换为数字信号的过程，主要包括采样、量化和编码三个步骤。</p>
                  <div class="key-points">
                    <div class="point">
                      <div class="point-title">采样率</div>
                      <div class="point-desc">每秒采样次数，决定可记录的频率范围（如44.1kHz）</div>
                    </div>
                    <div class="point">
                      <div class="point-title">量化位数</div>
                      <div class="point-desc">记录振幅精度，决定动态范围（如16位/24位）</div>
                    </div>
                    <div class="point">
                      <div class="point-title">编码格式</div>
                      <div class="point-desc">数据组织方式，包括无损（WAV/FLAC）和有损（MP3/AAC）</div>
                    </div>
                  </div>
                  <p><strong>应用场景</strong>：音乐制作、广播、通信系统、多媒体内容传播</p>
                  <p><strong>主要启示</strong>：声音编码需要平衡音质和文件大小，不同场景选择不同参数</p>
                </div>
              </div>
            </el-tab-pane>
            
            <el-tab-pane label="视频组">
              <div class="group-summary">
                <div class="group-icon">🎬</div>
                <h3>视频编码</h3>
                <div class="summary-content">
                  <p><strong>核心概念</strong>：视频编码是将动态图像和声音转换为数字信号的过程，主要利用时间和空间冗余来压缩数据。</p>
                  <div class="key-points">
                    <div class="point">
                      <div class="point-title">分辨率</div>
                      <div class="point-desc">视频的空间细节（如1080p、4K），影响画面清晰度</div>
                    </div>
                    <div class="point">
                      <div class="point-title">帧率</div>
                      <div class="point-desc">每秒帧数（如24fps、60fps），影响运动流畅度</div>
                    </div>
                    <div class="point">
                      <div class="point-title">编码标准</div>
                      <div class="point-desc">如H.264/H.265/VP9，决定压缩效率和兼容性</div>
                    </div>
                  </div>
                  <p><strong>应用场景</strong>：视频会议、流媒体、影视制作、监控系统</p>
                  <p><strong>主要启示</strong>：视频编码技术发展迅速，新标准不断提高压缩效率</p>
                </div>
              </div>
            </el-tab-pane>
            
            <el-tab-pane label="图像组">
              <div class="group-summary">
                <div class="group-icon">🖼️</div>
                <h3>图像编码</h3>
                <div class="summary-content">
                  <p><strong>核心概念</strong>：图像编码是将视觉信息转换为数字表示的过程，包括像素化、颜色空间转换和压缩等步骤。</p>
                  <div class="key-points">
                    <div class="point">
                      <div class="point-title">色彩模型</div>
                      <div class="point-desc">如RGB、CMYK、HSV，对应不同应用场景</div>
                    </div>
                    <div class="point">
                      <div class="point-title">图像分辨率</div>
                      <div class="point-desc">像素数量（如1920×1080），影响画面细节</div>
                    </div>
                    <div class="point">
                      <div class="point-title">压缩格式</div>
                      <div class="point-desc">JPEG（有损）、PNG（无损）、WebP等</div>
                    </div>
                  </div>
                  <p><strong>应用场景</strong>：摄影、网页设计、印刷出版、医学影像</p>
                  <p><strong>主要启示</strong>：图像编码需要平衡视觉质量、文件大小和处理效率</p>
                </div>
              </div>
            </el-tab-pane>
            
            <el-tab-pane label="文字组">
              <div class="group-summary">
                <div class="group-icon">📝</div>
                <h3>文字编码</h3>
                <div class="summary-content">
                  <p><strong>核心概念</strong>：文字编码是将文本字符映射为数字代码的系统，使计算机能够处理和存储文本信息。</p>
                  <div class="key-points">
                    <div class="point">
                      <div class="point-title">字符集</div>
                      <div class="point-desc">如ASCII、Unicode，定义支持的字符范围</div>
                    </div>
                    <div class="point">
                      <div class="point-title">编码方案</div>
                      <div class="point-desc">如UTF-8、UTF-16，决定二进制表示方式</div>
                    </div>
                    <div class="point">
                      <div class="point-title">文本压缩</div>
                      <div class="point-desc">如Huffman编码、LZ压缩等算法</div>
                    </div>
                  </div>
                  <p><strong>应用场景</strong>：国际化应用、文档存储、数据交换、网页开发</p>
                  <p><strong>主要启示</strong>：Unicode和UTF-8解决了多语言文本处理的难题</p>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
        
        <div class="presentation-section">
          <h2>小组汇报展示</h2>
          <p class="presentation-intro">
            各小组将针对各自学习的信息编码类型进行汇报展示，分享学习成果和应用案例。
            请通过抢答方式确定汇报顺序。
          </p>
          
          <div class="presentation-status">
            <h3>汇报状态</h3>
            <el-steps :active="presentationStatus.activeStep" finish-status="success" simple>
              <el-step title="声音组"></el-step>
              <el-step title="视频组"></el-step>
              <el-step title="图像组"></el-step>
              <el-step title="文字组"></el-step>
            </el-steps>
            
            <div class="current-presenter" v-if="presentationStatus.currentGroup">
              <h4>当前汇报小组</h4>
              <div class="presenter-info">
                <div class="presenter-group">{{ presentationStatus.currentGroup }}</div>
                <div v-if="presentationStatus.presenter" class="presenter-name">
                  汇报者：{{ presentationStatus.presenter }}
                </div>
              </div>
            </div>
          </div>
          
          <div class="buzzer-section">
            <h3>汇报抢答</h3>
            <p>请点击"抢答"按钮参与小组汇报展示。</p>
            <buzzer-button 
              v-if="buzzerActive" 
              :disabled="!buzzerActive || hasWon"
            />
            
            <div v-if="hasWon" class="winner-message">
              <el-alert
                title="恭喜！您已获得汇报机会"
                type="success"
                :closable="false"
                show-icon
              >
                <p>请准备好您的汇报内容，主要包括：</p>
                <ol>
                  <li>您所学习的信息编码类型的核心原理</li>
                  <li>该编码类型的主要应用场景</li>
                  <li>一个具体的应用案例分析</li>
                  <li>未来发展趋势与挑战</li>
                </ol>
              </el-alert>
            </div>
          </div>
        </div>
        
        <div class="conclusion-section">
          <h2>信息编码的统一视角</h2>
          <p>通过学习不同类型的信息编码，我们可以发现它们之间存在许多共性：</p>
          
          <div class="common-principles">
            <div class="principle">
              <div class="principle-icon">⚖️</div>
              <div class="principle-title">平衡取舍</div>
              <div class="principle-desc">
                所有信息编码都需要在质量、效率和兼容性之间寻找平衡点
              </div>
            </div>
            
            <div class="principle">
              <div class="principle-icon">🔄</div>
              <div class="principle-title">数字化转换</div>
              <div class="principle-desc">
                将连续的自然信息转换为离散的数字表示是共同的第一步
              </div>
            </div>
            
            <div class="principle">
              <div class="principle-icon">📊</div>
              <div class="principle-title">冗余压缩</div>
              <div class="principle-desc">
                识别并减少信息中的冗余是提高编码效率的核心方法
              </div>
            </div>
            
            <div class="principle">
              <div class="principle-icon">👁️</div>
              <div class="principle-title">感知优化</div>
              <div class="principle-desc">
                基于人类感知系统特性进行优化是现代编码的重要策略
              </div>
            </div>
          </div>
          
          <div class="future-trends">
            <h3>未来发展趋势</h3>
            <div class="trends-grid">
              <div class="trend-item">
                <div class="trend-title">人工智能编码</div>
                <div class="trend-desc">
                  基于深度学习的编码算法能够自适应内容特性，提供更高效的压缩
                </div>
              </div>
              
              <div class="trend-item">
                <div class="trend-title">跨模态编码</div>
                <div class="trend-desc">
                  整合多种信息类型的统一编码框架，支持更丰富的多媒体体验
                </div>
              </div>
              
              <div class="trend-item">
                <div class="trend-title">语义编码</div>
                <div class="trend-desc">
                  从底层信号转向高层语义的编码方式，实现更智能的内容理解与传输
                </div>
              </div>
              
              <div class="trend-item">
                <div class="trend-title">低功耗编码</div>
                <div class="trend-desc">
                  面向物联网和移动设备的超低功耗编解码技术，延长设备使用寿命
                </div>
              </div>
            </div>
          </div>
          
          <div class="final-message">
            <h3>学习总结</h3>
            <p>
              信息编码是数字世界的基础，通过本课程的学习，我们了解了不同类型信息从自然状态到数字表示的转换过程。
              这些知识不仅帮助我们理解数字媒体的工作原理，也为我们在未来的学习和工作中选择合适的信息处理方式提供了指导。
              希望大家能够将这些知识应用到实际场景中，创造更多优质的数字内容。
            </p>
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
import { socket } from '@/plugins/socket'
import BuzzerButton from '@/components/BuzzerButton.vue'
import NavMenu from '@/components/NavMenu.vue'
import StageTemplate from '@/components/StageTemplate.vue'

const stageStore = useStageStore()
const userStore = useUserStore()

// 当前节点索引
const currentSection = ref(0)

// 菜单项数据
const menuItems = reactive([
  '未来趋势', 
  '技术挑战',
  '研究方向',
  '总结'
])

// 页面锚点
const anchors = reactive(['future', 'challenges', 'research', 'summary'])

/**
 * 导航到指定的章节
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  currentSection.value = index
  
  // 获取对应章节元素并滚动到该位置
  const sections = document.querySelectorAll('.stage5-container > div')
  if (sections[index]) {
    sections[index].scrollIntoView({ behavior: 'smooth' })
  }
}

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)
const hasWon = computed(() => stageStore.hasWon)

// 汇报状态
const presentationStatus = reactive({
  activeStep: 0,
  currentGroup: '',
  presenter: '',
  completedGroups: []
})

// 用户信息
const userGroup = computed(() => userStore.userGroup)

// 初始化Socket监听
onMounted(() => {
  console.log('StudentShow Stage5.vue: 组件已挂载')
  
  // 监听汇报状态更新
  socket.value.on('presentation:update', (data) => {
    presentationStatus.activeStep = data.activeStep
    presentationStatus.currentGroup = data.currentGroup
    presentationStatus.presenter = data.presenter
    presentationStatus.completedGroups = data.completedGroups
  })
  
  // 监听获奖状态
  socket.value.on('buzzer:result', (data) => {
    const userId = localStorage.getItem('userId')
    const isWinner = data.winner === userId
    
    if (isWinner) {
      // 当前用户是汇报者
      const userName = userStore.userName
      const userGroup = userStore.userGroup
      
      // 向服务器发送汇报者信息
      socket.value.emit('presentation:presenter', {
        presenter: userName,
        group: userGroup
      })
    }
  })
})
</script>

<style scoped>
.stage5-container {
  padding: 20px;
  padding-top: 70px;
  max-width: 1200px;
  margin: 0 auto;
}

.stage-title {
  text-align: center;
  margin-bottom: 30px;
  color: #409eff;
}

.summary-section, 
.presentation-section, 
.conclusion-section {
  margin-bottom: 40px;
}

.summary-intro, 
.presentation-intro {
  margin-bottom: 20px;
  line-height: 1.6;
}

.group-summary {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.group-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.summary-content {
  width: 100%;
}

.key-points {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  margin: 20px 0;
}

.point {
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 8px;
}

.point-title {
  font-weight: bold;
  margin-bottom: 8px;
  color: #409eff;
}

.point-desc {
  font-size: 14px;
  line-height: 1.6;
}

.presentation-status {
  margin: 30px 0;
}

.current-presenter {
  margin: 20px 0;
  padding: 15px;
  background-color: #f0f9eb;
  border-radius: 8px;
}

.presenter-info {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
}

.presenter-group {
  font-size: 18px;
  font-weight: bold;
  margin-right: 20px;
  color: #67c23a;
}

.buzzer-section {
  text-align: center;
  margin: 30px 0;
}

.winner-message {
  max-width: 600px;
  margin: 20px auto;
}

.common-principles {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 30px 0;
}

.principle {
  text-align: center;
  padding: 15px;
  background-color: #f5f7fa;
  border-radius: 8px;
}

.principle-icon {
  font-size: 36px;
  margin-bottom: 10px;
}

.principle-title {
  font-weight: bold;
  margin-bottom: 10px;
  color: #409eff;
}

.principle-desc {
  font-size: 14px;
  line-height: 1.6;
}

.future-trends {
  margin: 30px 0;
}

.trends-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 15px;
}

.trend-item {
  padding: 15px;
  background-color: #f5f7fa;
  border-radius: 8px;
}

.trend-title {
  font-weight: bold;
  margin-bottom: 10px;
  color: #409eff;
}

.trend-desc {
  font-size: 14px;
  line-height: 1.6;
}

.final-message {
  margin-top: 40px;
  padding: 20px;
  background-color: #ecf5ff;
  border-radius: 8px;
  text-align: center;
}

.final-message p {
  line-height: 1.8;
}

@media (max-width: 768px) {
  .key-points, .common-principles {
    grid-template-columns: 1fr;
  }
  
  .trends-grid {
    grid-template-columns: 1fr;
  }
}
</style> 