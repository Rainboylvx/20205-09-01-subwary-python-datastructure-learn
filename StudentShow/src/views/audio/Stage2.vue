<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h1 class="stage-title">声音编码基础</h1>
        <div class="stage-content">
          <p class="intro-text">
            声音是一种机械波，通过空气或其他介质传播。在数字世界中，我们需要将这种模拟信号转换为计算机可以处理的数字信号，这个过程就是声音编码。
          </p>
          
          <el-divider content-position="center">声音编码的基本过程</el-divider>
          
          <div class="process-cards">
            <el-card class="process-card">
              <div class="process-title">1. 采样</div>
              <div class="process-desc">
                <p>以一定的时间间隔测量声音波形的幅度值，将连续的模拟信号转换为离散的采样点。</p>
                <p><strong>采样率</strong>：每秒钟采样的次数，单位为Hz。</p>
                <p>常见采样率：44.1kHz（CD音质）、48kHz（专业音频）、96kHz（高清音频）</p>
              </div>
              <div class="process-img">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Sampling_example.svg/330px-Sampling_example.svg.png" alt="采样示意图">
              </div>
            </el-card>
            
            <el-card class="process-card">
              <div class="process-title">2. 量化</div>
              <div class="process-desc">
                <p>将采样得到的幅度值转换为二进制数字，即将连续的幅度值范围划分为有限的离散等级。</p>
                <p><strong>量化位数</strong>：表示量化等级的二进制位数。</p>
                <p>常见量化位数：16位（CD音质）、24位（专业音频）、32位（录音工作站）</p>
              </div>
              <div class="process-img">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Quantization_error.svg/330px-Quantization_error.svg.png" alt="量化示意图">
              </div>
            </el-card>
            
            <el-card class="process-card">
              <div class="process-title">3. 编码</div>
              <div class="process-desc">
                <p>将量化后的数字按照特定格式组织并存储，可能包括压缩等处理。</p>
                <p><strong>编码格式</strong>：如PCM（无压缩）、MP3、AAC、FLAC等。</p>
                <p>不同编码格式适用于不同的应用场景，平衡了音质和文件大小等因素。</p>
              </div>
              <div class="process-img">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/PCM-Stream.svg/330px-PCM-Stream.svg.png" alt="编码示意图">
              </div>
            </el-card>
          </div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">声音编码的关键参数</h2>
        <div class="stage-content">
          <div class="parameters-grid">
            <div class="parameter-item">
              <div class="param-icon">🎵</div>
              <div class="param-title">采样率</div>
              <div class="param-desc">
                <p>采样率决定了声音的频率范围，根据奈奎斯特定理，采样率需要至少是信号最高频率的两倍。</p>
                <p>人耳听觉范围通常为20Hz-20kHz，因此CD音质采用了44.1kHz采样率。</p>
                <div class="comparison">
                  <div>
                    <div>低采样率（8kHz）</div>
                    <div>电话音质，只能传递语音</div>
                  </div>
                  <div>
                    <div>标准采样率（44.1kHz）</div>
                    <div>CD音质，覆盖全部听觉范围</div>
                  </div>
                  <div>
                    <div>高采样率（96kHz+）</div>
                    <div>专业录音，具有更好的时间分辨率</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="parameter-item">
              <div class="param-icon">🔢</div>
              <div class="param-title">量化位数</div>
              <div class="param-desc">
                <p>量化位数决定了声音的动态范围和细节保留程度。</p>
                <p>每增加1位，动态范围增加约6dB，噪声降低约6dB。</p>
                <div class="comparison">
                  <div>
                    <div>8位量化</div>
                    <div>动态范围约48dB，早期电脑游戏音质</div>
                  </div>
                  <div>
                    <div>16位量化</div>
                    <div>动态范围约96dB，CD音质标准</div>
                  </div>
                  <div>
                    <div>24位量化</div>
                    <div>动态范围约144dB，专业录音标准</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="parameter-item">
              <div class="param-icon">🔊</div>
              <div class="param-title">声道数</div>
              <div class="param-desc">
                <p>声道数决定了声音的空间表现能力。</p>
                <div class="comparison">
                  <div>
                    <div>单声道（Mono）</div>
                    <div>单个音频流，无方向感</div>
                  </div>
                  <div>
                    <div>立体声（Stereo）</div>
                    <div>两个声道，左右方向感</div>
                  </div>
                  <div>
                    <div>环绕声（5.1/7.1）</div>
                    <div>多个声道，全方位音频体验</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="parameter-item">
              <div class="param-icon">📊</div>
              <div class="param-title">比特率</div>
              <div class="param-desc">
                <p>比特率是单位时间内传输或处理的比特数，通常以kbps（千比特每秒）为单位。</p>
                <div class="formula">
                  比特率 = 采样率 × 量化位数 × 声道数
                </div>
                <p>例如：CD音质 = 44.1kHz × 16位 × 2声道 = 1411.2 kbps</p>
                <p>压缩编码（如MP3）可以大幅降低比特率，但可能损失部分音质。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">常见声音编码格式</h2>
        <div class="stage-content">
          <el-tabs type="border-card">
            <el-tab-pane label="无损编码">
              <div class="format-group">
                <div class="format-item">
                  <div class="format-name">PCM/WAV</div>
                  <div class="format-desc">
                    <p>PCM（脉冲编码调制）是最基本的数字音频存储方式，WAV是其常见的容器格式。</p>
                    <p>特点：无压缩、完全保留原始音质、文件较大</p>
                    <p>应用：专业音频制作、临时存储、母版录制</p>
                  </div>
                </div>
                
                <div class="format-item">
                  <div class="format-name">FLAC</div>
                  <div class="format-desc">
                    <p>自由无损音频编码，开源的无损压缩编码格式。</p>
                    <p>特点：无损压缩、文件大小约为原始PCM的50-60%、保留全部音质</p>
                    <p>应用：音乐收藏、高品质音乐流媒体、音频存档</p>
                  </div>
                </div>
                
                <div class="format-item">
                  <div class="format-name">ALAC</div>
                  <div class="format-desc">
                    <p>苹果无损音频编码，苹果生态系统中使用的无损格式。</p>
                    <p>特点：无损压缩、与FLAC性能相近、苹果设备原生支持</p>
                    <p>应用：iTunes音乐、Apple Music无损音频</p>
                  </div>
                </div>
              </div>
            </el-tab-pane>
            
            <el-tab-pane label="有损编码">
              <div class="format-group">
                <div class="format-item">
                  <div class="format-name">MP3</div>
                  <div class="format-desc">
                    <p>最广泛使用的音频编码格式，基于心理声学模型，去除人耳不敏感的声音成分。</p>
                    <p>特点：高压缩比（约10:1）、兼容性极佳、音质适中</p>
                    <p>常见比特率：128kbps（一般音质）、320kbps（高音质）</p>
                  </div>
                </div>
                
                <div class="format-item">
                  <div class="format-name">AAC</div>
                  <div class="format-desc">
                    <p>高级音频编码，MP3的后继者，提供更好的压缩效率和音质。</p>
                    <p>特点：在相同比特率下比MP3音质更好、支持多声道</p>
                    <p>应用：iTunes、YouTube、流媒体服务</p>
                  </div>
                </div>
                
                <div class="format-item">
                  <div class="format-name">Opus</div>
                  <div class="format-desc">
                    <p>新一代开源音频编码格式，适用于实时通信和流媒体。</p>
                    <p>特点：低延迟、高压缩效率、适应性强</p>
                    <p>应用：WebRTC、Discord、网络电话</p>
                  </div>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
          
          <div class="format-comparison">
            <h3 class="comparison-title">音频格式比特率与音质对比</h3>
            <el-table :data="formatTableData" border style="width: 100%">
              <el-table-column prop="format" label="格式" width="120"></el-table-column>
              <el-table-column prop="type" label="类型" width="120"></el-table-column>
              <el-table-column prop="bitrate" label="典型比特率"></el-table-column>
              <el-table-column prop="quality" label="音质"></el-table-column>
              <el-table-column prop="filesize" label="相对文件大小"></el-table-column>
            </el-table>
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
import StageTemplate from '@/components/StageTemplate.vue'

console.log('StudentShow Stage2.vue: 组件初始化')

// 用户信息
const userStore = useUserStore()

// 引入vue-fullpage
const fullpage = ref(null)
const options = {
  licenseKey: 'OPEN-SOURCE-GPLV3-LICENSE',
  navigation: true,
  anchors: ['basics', 'parameters', 'formats'],
  controlArrows: false,
  paddingTop: '20px',
  paddingBottom: '20px'
}

const stageStore = useStageStore()

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

// 音频格式比较数据
const formatTableData = reactive([
  {
    format: 'WAV',
    type: '无损',
    bitrate: '1411 kbps (CD质量)',
    quality: '原始品质',
    filesize: '100% (参考值)'
  },
  {
    format: 'FLAC',
    type: '无损压缩',
    bitrate: '700-900 kbps',
    quality: '原始品质',
    filesize: '50-60%'
  },
  {
    format: 'MP3',
    type: '有损压缩',
    bitrate: '128-320 kbps',
    quality: '可接受到良好',
    filesize: '10-20%'
  },
  {
    format: 'AAC',
    type: '有损压缩',
    bitrate: '96-256 kbps',
    quality: '良好到优秀',
    filesize: '8-15%'
  },
  {
    format: 'Opus',
    type: '有损压缩',
    bitrate: '64-192 kbps',
    quality: '良好到优秀',
    filesize: '5-10%'
  }
])

// 菜单项数据 - 使用原有的菜单项名称
const menuItems = reactive([
  '声音编码概述', 
  '声音编码标准',
  '声音编码应用'
  // ... 根据实际内容填写
])

// 页面锚点 - 使用原有的锚点名称
const anchors = reactive(['intro', 'standards', 'applications'])

// 处理章节切换事件
const handleSectionChange = (index) => {
  console.log('StudentShow Stage2.vue: 章节已切换到', index)
}

onMounted(() => {
  console.log('StudentShow Stage2.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.process-cards {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 20px 0;
}

.process-card {
  margin-bottom: 10px;
}

.process-title {
  font-size: 18px;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 10px;
}

.process-desc {
  margin-bottom: 15px;
}

.process-desc p {
  margin-bottom: 8px;
}

.process-img {
  display: flex;
  justify-content: center;
  margin-top: 15px;
}

.process-img img {
  max-width: 100%;
  max-height: 200px;
  object-fit: contain;
}

.parameters-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.parameter-item {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 15px;
}

.param-icon {
  font-size: 36px;
  margin-bottom: 10px;
  text-align: center;
}

.param-title {
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 15px;
  color: #409eff;
}

.param-desc p {
  margin-bottom: 10px;
  line-height: 1.6;
}

.comparison {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  border-top: 1px dashed #dcdfe6;
  padding-top: 15px;
}

.comparison > div {
  flex: 1;
  padding: 0 10px;
  text-align: center;
}

.comparison > div > div:first-child {
  font-weight: bold;
  margin-bottom: 5px;
}

.comparison > div > div:last-child {
  font-size: 13px;
  color: #606266;
}

.formula {
  background-color: #ecf5ff;
  padding: 10px;
  border-radius: 4px;
  margin: 10px 0;
  text-align: center;
  font-weight: bold;
  color: #409eff;
}

.format-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.format-item {
  border-bottom: 1px solid #ebeef5;
  padding-bottom: 15px;
  margin-bottom: 15px;
}

.format-name {
  font-size: 18px;
  font-weight: bold;
  color: #303133;
  margin-bottom: 10px;
}

.format-desc p {
  margin-bottom: 8px;
  line-height: 1.6;
}

.format-comparison {
  margin-top: 30px;
}

.comparison-title {
  margin-bottom: 15px;
  text-align: center;
}

@media (max-width: 768px) {
  .parameters-grid {
    grid-template-columns: 1fr;
  }
  
  .comparison {
    flex-direction: column;
    gap: 15px;
  }
  
  .comparison > div {
    padding: 10px 0;
    border-bottom: 1px solid #ebeef5;
  }
}
</style> 