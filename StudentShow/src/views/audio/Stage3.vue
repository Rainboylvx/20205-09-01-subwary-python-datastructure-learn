<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h1 class="stage-title">声音编码探究实验</h1>
        <div class="stage-content">
          <p class="intro-text">
            在本阶段，我们将通过实际操作来探究不同声音编码参数对音质和文件大小的影响。
            通过对比不同采样率、量化位数和编码格式，深入理解声音编码的原理和应用。
          </p>
          
          <el-divider content-position="center">实验目标</el-divider>
          
          <div class="experiment-goals">
            <el-card>
              <template #header>
                <div class="card-header">
                  <h3>实验目标</h3>
                </div>
              </template>
              <ul>
                <li>理解采样率对声音频率范围的影响</li>
                <li>体验量化位数对声音动态范围的影响</li>
                <li>比较不同编码格式对音质和文件大小的平衡</li>
                <li>掌握声音编码的基本参数选择原则</li>
              </ul>
            </el-card>
          </div>
          
          <div class="experiment-tools">
            <h3>实验工具</h3>
            <div class="tools-grid">
              <div class="tool-item">
                <div class="tool-icon">🎚️</div>
                <div class="tool-name">音频编辑软件</div>
              </div>
              <div class="tool-item">
                <div class="tool-icon">🔊</div>
                <div class="tool-name">耳机或音箱</div>
              </div>
              <div class="tool-item">
                <div class="tool-icon">🎵</div>
                <div class="tool-name">音频样本文件</div>
              </div>
              <div class="tool-item">
                <div class="tool-icon">📊</div>
                <div class="tool-name">频谱分析工具</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">实验一：采样率的影响</h2>
        <div class="stage-content">
          <div class="experiment-description">
            <p>采样率决定了数字音频能够表示的最高频率。根据奈奎斯特定理，可记录的最高频率是采样率的一半。
              在这个实验中，我们将比较不同采样率对音频的影响。</p>
          </div>
          
          <div class="experiment-samples">
            <h3>音频样本</h3>
            <el-row :gutter="20">
              <el-col :span="8">
                <div class="audio-sample">
                  <h4>高采样率 (48kHz)</h4>
                  <el-button type="primary" @click="playAudio('high-sample-rate')">
                    播放样本
                  </el-button>
                  <div class="spectrum">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Sine_wave_48khz.png/330px-Sine_wave_48khz.png" alt="48kHz频谱图">
                  </div>
                  <div class="sample-info">
                    <p>频率范围: 0-24kHz</p>
                    <p>文件大小: 2.88 MB/分钟</p>
                  </div>
                </div>
              </el-col>
              
              <el-col :span="8">
                <div class="audio-sample">
                  <h4>中采样率 (22.05kHz)</h4>
                  <el-button type="warning" @click="playAudio('mid-sample-rate')">
                    播放样本
                  </el-button>
                  <div class="spectrum">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Sine_wave_22050hz.png/330px-Sine_wave_22050hz.png" alt="22.05kHz频谱图">
                  </div>
                  <div class="sample-info">
                    <p>频率范围: 0-11kHz</p>
                    <p>文件大小: 1.32 MB/分钟</p>
                  </div>
                </div>
              </el-col>
              
              <el-col :span="8">
                <div class="audio-sample">
                  <h4>低采样率 (8kHz)</h4>
                  <el-button type="danger" @click="playAudio('low-sample-rate')">
                    播放样本
                  </el-button>
                  <div class="spectrum">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Sine_wave_8000hz.png/330px-Sine_wave_8000hz.png" alt="8kHz频谱图">
                  </div>
                  <div class="sample-info">
                    <p>频率范围: 0-4kHz</p>
                    <p>文件大小: 0.48 MB/分钟</p>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
          
          <div class="experiment-analysis">
            <h3>观察结果</h3>
            <ul>
              <li>
                <strong>高采样率 (48kHz)</strong>：
                能够完整保留人耳可听范围内的全部频率（20Hz-20kHz），声音清晰自然，特别是高频细节丰富。
              </li>
              <li>
                <strong>中采样率 (22.05kHz)</strong>：
                最高可记录约11kHz的频率，已经损失了部分高频信息，但大多数声音内容仍然可辨识。
              </li>
              <li>
                <strong>低采样率 (8kHz)</strong>：
                仅能记录4kHz以下的频率，声音明显失真，尤其是人声和乐器的高频部分完全丢失。
              </li>
            </ul>
            
            <p class="conclusion">
              <strong>结论</strong>：采样率越高，能够记录的频率范围越宽，声音还原度越高，但文件大小也相应增加。
              根据应用场景选择适当的采样率：语音通话可使用8kHz，一般音乐使用44.1kHz，专业录音使用48kHz或更高。
            </p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">实验二：量化位数的影响</h2>
        <div class="stage-content">
          <div class="experiment-description">
            <p>量化位数决定了音频的动态范围和细节保留程度。每增加1位，动态范围约增加6dB。本实验对比不同量化位数对音频的影响。</p>
          </div>
          
          <div class="experiment-samples">
            <h3>音频样本</h3>
            <el-row :gutter="20">
              <el-col :span="8">
                <div class="audio-sample">
                  <h4>高位深 (24位)</h4>
                  <el-button type="primary" @click="playAudio('high-bit-depth')">
                    播放样本
                  </el-button>
                  <div class="waveform">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/24bit_waveform.png/330px-24bit_waveform.png" alt="24位波形图">
                  </div>
                  <div class="sample-info">
                    <p>动态范围: ~144dB</p>
                    <p>量化噪声: 极低</p>
                  </div>
                </div>
              </el-col>
              
              <el-col :span="8">
                <div class="audio-sample">
                  <h4>标准位深 (16位)</h4>
                  <el-button type="warning" @click="playAudio('standard-bit-depth')">
                    播放样本
                  </el-button>
                  <div class="waveform">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/16bit_waveform.png/330px-16bit_waveform.png" alt="16位波形图">
                  </div>
                  <div class="sample-info">
                    <p>动态范围: ~96dB</p>
                    <p>量化噪声: 低</p>
                  </div>
                </div>
              </el-col>
              
              <el-col :span="8">
                <div class="audio-sample">
                  <h4>低位深 (8位)</h4>
                  <el-button type="danger" @click="playAudio('low-bit-depth')">
                    播放样本
                  </el-button>
                  <div class="waveform">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/8bit_waveform.png/330px-8bit_waveform.png" alt="8位波形图">
                  </div>
                  <div class="sample-info">
                    <p>动态范围: ~48dB</p>
                    <p>量化噪声: 明显</p>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
          
          <div class="experiment-analysis">
            <h3>观察结果</h3>
            <ul>
              <li>
                <strong>24位量化</strong>：
                动态范围极宽，能够捕捉极其微弱的声音细节，即使在多轨混音和后期处理后仍保持高品质。
              </li>
              <li>
                <strong>16位量化</strong>：
                动态范围达到96dB，足够满足大多数音乐欣赏需求，CD音质标准。
              </li>
              <li>
                <strong>8位量化</strong>：
                动态范围仅48dB，安静段落中明显可听到量化噪声，声音粗糙，类似早期电子游戏音效。
              </li>
            </ul>
            
            <p class="conclusion">
              <strong>结论</strong>：量化位数越高，动态范围越宽，音频细节保留越多，但文件大小也随之增加。
              16位量化适合大多数音乐欣赏场景，24位量化适用于专业录音和后期制作，8位量化仅适合特殊效果或极度节省空间的场景。
            </p>
          </div>
          
          <div class="quiz-section">
            <el-card>
              <template #header>
                <div class="card-header">
                  <h3>思考问题</h3>
                </div>
              </template>
              <div class="question">
                <p>减少声音的采样频率，降低声音的量化位数，数字信号会 [丢失/增加] 数据量，可能造成高频记忆点信息的缺失，从而降低声音的品质和传播力。因此，音频 [适合/不适合] 过度压缩。</p>
                
                <div class="answer-section">
                  <el-radio-group v-model="answer1">
                    <el-radio label="丢失">丢失</el-radio>
                    <el-radio label="增加">增加</el-radio>
                  </el-radio-group>
                  <el-radio-group v-model="answer2">
                    <el-radio label="适合">适合</el-radio>
                    <el-radio label="不适合">不适合</el-radio>
                  </el-radio-group>
                  
                  <div class="submit-area">
                    <el-button type="primary" @click="submitAnswer">提交答案</el-button>
                  </div>
                  
                  <div v-if="answerResult" class="answer-result">
                    {{ answerResult }}
                  </div>
                </div>
              </div>
            </el-card>
          </div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">实验三：编码格式的影响</h2>
        <div class="stage-content">
          <div class="experiment-description">
            <p>不同的音频编码格式采用不同的压缩算法，平衡音质和文件大小。本实验比较几种常见编码格式的特点。</p>
          </div>
          
          <div class="experiment-samples">
            <h3>音频样本</h3>
            <el-table :data="formatData" border style="width: 100%">
              <el-table-column prop="format" label="格式" width="100"></el-table-column>
              <el-table-column prop="description" label="特点"></el-table-column>
              <el-table-column prop="size" label="相对大小" width="120"></el-table-column>
              <el-table-column label="试听" width="100">
                <template #default="scope">
                  <el-button size="small" @click="playAudio(scope.row.format.toLowerCase())">
                    播放
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
          
          <div class="experiment-conclusion">
            <h3>实验总结</h3>
            <p>通过以上三个实验，我们可以得出以下结论：</p>
            <ol>
              <li>采样率决定了可记录的频率范围，应根据原始声音的频率特性选择适当的采样率</li>
              <li>量化位数决定了动态范围和细节保留程度，应根据声音的动态特性选择合适的位深</li>
              <li>编码格式应根据应用场景选择：无损格式适合保存原始素材和高品质音乐，有损压缩适合在有限带宽下传输</li>
              <li>音频信息编码是一个平衡音质、文件大小和兼容性的过程，没有"最佳"参数，只有"最适合"的参数</li>
            </ol>
            
            <div class="example-application">
              <h4>应用示例</h4>
              <div class="application-scenarios">
                <div class="scenario">
                  <div class="scenario-title">专业音频制作</div>
                  <div class="scenario-params">
                    <p>采样率: 48kHz 或 96kHz</p>
                    <p>量化位数: 24位</p>
                    <p>编码格式: WAV 或 FLAC</p>
                  </div>
                </div>
                
                <div class="scenario">
                  <div class="scenario-title">音乐欣赏</div>
                  <div class="scenario-params">
                    <p>采样率: 44.1kHz</p>
                    <p>量化位数: 16位</p>
                    <p>编码格式: FLAC 或 高质量 MP3/AAC</p>
                  </div>
                </div>
                
                <div class="scenario">
                  <div class="scenario-title">在线流媒体</div>
                  <div class="scenario-params">
                    <p>采样率: 44.1kHz</p>
                    <p>量化位数: 16位转换</p>
                    <p>编码格式: AAC(128-320kbps)</p>
                  </div>
                </div>
                
                <div class="scenario">
                  <div class="scenario-title">语音通话</div>
                  <div class="scenario-params">
                    <p>采样率: 8kHz-16kHz</p>
                    <p>量化位数: 16位</p>
                    <p>编码格式: Opus 或 AAC-LD</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <audio ref="audioPlayer" style="display: none;"></audio>
  </stage-template>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useStageStore } from '@/store/useStageStore'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'
import { ElMessage } from 'element-plus'
import StageTemplate from '@/components/StageTemplate.vue'

console.log('StudentShow Stage3.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '实验介绍', 
  '采样率实验',
  '量化位数实验',
  '编码格式实验'
])

// 页面锚点
const anchors = reactive(['intro', 'experiment1', 'experiment2', 'experiment3'])

/**
 * 处理章节切换事件
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  console.log('StudentShow Stage3.vue: 章节已切换到', index)
}

const stageStore = useStageStore()
const userStore = useUserStore()

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

// 音频播放器
const audioPlayer = ref(null)

// 播放音频
const playAudio = (type) => {
  // 这里实际应用中应该链接到后端提供的音频文件
  let audioSrc = ''
  
  switch(type) {
    case 'high-sample-rate':
      audioSrc = 'https://example.com/audio/48khz-sample.mp3'
      break
    case 'mid-sample-rate':
      audioSrc = 'https://example.com/audio/22khz-sample.mp3'
      break
    case 'low-sample-rate':
      audioSrc = 'https://example.com/audio/8khz-sample.mp3'
      break
    case 'high-bit-depth':
      audioSrc = 'https://example.com/audio/24bit-sample.mp3'
      break
    case 'standard-bit-depth':
      audioSrc = 'https://example.com/audio/16bit-sample.mp3'
      break
    case 'low-bit-depth':
      audioSrc = 'https://example.com/audio/8bit-sample.mp3'
      break
    case 'wav':
      audioSrc = 'https://example.com/audio/wav-sample.mp3'
      break
    case 'flac':
      audioSrc = 'https://example.com/audio/flac-sample.mp3'
      break
    case 'mp3':
      audioSrc = 'https://example.com/audio/mp3-sample.mp3'
      break
    case 'aac':
      audioSrc = 'https://example.com/audio/aac-sample.mp3'
      break
    default:
      audioSrc = 'https://example.com/audio/default-sample.mp3'
  }
  
  // 实际环境中这里会播放真实音频
  ElMessage.info(`播放${type}音频示例`)
  
  // 如果有实际的音频文件，可以使用这段代码播放
  // if (audioPlayer.value) {
  //   audioPlayer.value.src = audioSrc
  //   audioPlayer.value.play()
  // }
}

// 问题答案
const answer1 = ref('')
const answer2 = ref('')
const answerResult = ref('')

// 提交答案
const submitAnswer = async () => {
  if (!answer1.value || !answer2.value) {
    ElMessage.warning('请完成所有选项')
    return
  }
  
  // 正确答案是：丢失、不适合
  if (answer1.value === '丢失' && answer2.value === '不适合') {
    answerResult.value = '答案正确！减少采样频率和量化位数会丢失数据，音频不适合过度压缩。'
    
    try {
      // 向后端提交答案（如果有实际后端）
      await questionApi.submitAnswer('audio-5', {
        answer1: answer1.value,
        answer2: answer2.value
      })
      
      ElMessage.success('答案已提交')
    } catch (error) {
      console.error('提交答案失败:', error)
    }
  } else {
    answerResult.value = '答案不完全正确，请重新思考。'
  }
}

// 编码格式数据
const formatData = reactive([
  {
    format: 'WAV',
    description: '无压缩PCM音频，完全保留原始音质，常用于专业音频制作和母版录制',
    size: '100%'
  },
  {
    format: 'FLAC',
    description: '无损压缩格式，保留全部音质的同时减小文件体积，适合音乐收藏和高品质流媒体',
    size: '50-60%'
  },
  {
    format: 'MP3',
    description: '有损压缩格式，基于心理声学模型去除部分人耳不敏感的内容，兼容性极佳',
    size: '10-20%'
  },
  {
    format: 'AAC',
    description: '高级音频编码，较MP3提供更好的压缩效率和音质，广泛用于流媒体和移动设备',
    size: '8-15%'
  }
])

onMounted(() => {
  console.log('StudentShow Stage3.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.experiment-goals {
  margin: 20px 0;
}

.experiment-tools {
  margin: 30px 0;
}

.tools-grid {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  margin-top: 15px;
}

.tool-item {
  text-align: center;
  width: 120px;
  margin: 10px;
}

.tool-icon {
  font-size: 32px;
  margin-bottom: 10px;
}

.tool-name {
  font-size: 14px;
}

.experiment-description {
  margin-bottom: 20px;
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 8px;
}

.experiment-samples {
  margin: 20px 0;
}

.audio-sample {
  background-color: #fff;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  text-align: center;
}

.audio-sample h4 {
  margin-bottom: 10px;
}

.spectrum, .waveform {
  margin: 15px 0;
  text-align: center;
}

.spectrum img, .waveform img {
  max-width: 100%;
  max-height: 150px;
  object-fit: contain;
}

.sample-info {
  margin-top: 15px;
  font-size: 14px;
  color: #606266;
}

.experiment-analysis {
  margin: 20px 0;
}

.experiment-analysis ul {
  margin: 15px 0;
}

.experiment-analysis li {
  margin-bottom: 10px;
  line-height: 1.6;
}

.conclusion {
  background-color: #ecf5ff;
  padding: 15px;
  border-radius: 8px;
  margin: 20px 0;
  color: #409eff;
  line-height: 1.6;
}

.quiz-section {
  margin: 30px 0;
}

.question {
  font-size: 16px;
  line-height: 1.8;
}

.answer-section {
  margin-top: 20px;
}

.submit-area {
  margin: 20px 0;
}

.answer-result {
  margin-top: 15px;
  padding: 10px;
  border-radius: 4px;
  background-color: #f0f9eb;
  color: #67c23a;
}

.experiment-conclusion {
  margin: 30px 0;
}

.experiment-conclusion ol {
  margin: 15px 0;
  line-height: 1.6;
}

.example-application {
  margin-top: 30px;
}

.application-scenarios {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 15px;
}

.scenario {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 15px;
}

.scenario-title {
  font-weight: bold;
  color: #409eff;
  margin-bottom: 10px;
  font-size: 16px;
}

.scenario-params p {
  margin: 5px 0;
  font-size: 14px;
}

@media (max-width: 768px) {
  .application-scenarios {
    grid-template-columns: 1fr;
  }
}
</style> 