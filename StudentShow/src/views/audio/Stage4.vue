<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h1 class="stage-title">声音编码的应用案例</h1>
        <div class="stage-content">
          <p class="intro-text">
            在本阶段，我们将学习如何在实际场景中应用声音编码知识，探索不同应用场景下的声音编码选择策略，
            并完成一个实际的音频编辑案例。
          </p>
          
          <el-divider content-position="center">应用目标</el-divider>
          
          <div class="application-goals">
            <el-row :gutter="20">
              <el-col :span="8">
                <div class="goal-item">
                  <div class="goal-icon">🔍</div>
                  <div class="goal-desc">理解不同应用场景下的声音编码需求</div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="goal-item">
                  <div class="goal-icon">🎯</div>
                  <div class="goal-desc">掌握声音编码参数选择的决策依据</div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="goal-item">
                  <div class="goal-icon">🔧</div>
                  <div class="goal-desc">实践声音编码在实际项目中的应用</div>
                </div>
              </el-col>
            </el-row>
          </div>
          
          <div class="application-scenarios-overview">
            <h3>常见应用场景</h3>
            <el-carousel :interval="5000" type="card" height="250px">
              <el-carousel-item>
                <div class="scenario-slide">
                  <div class="scenario-title">音乐制作与发行</div>
                  <div class="scenario-content">
                    <p>专业录音棚使用高采样率(48-192kHz)和高位深(24-32位)录制，保存为无损格式(WAV)。</p>
                    <p>混音和母带制作时保持高品质参数，最终根据发行平台需求转换为相应格式。</p>
                    <p>流媒体平台通常使用AAC (256kbps)或MP3 (320kbps)格式，CD使用44.1kHz/16位PCM。</p>
                  </div>
                </div>
              </el-carousel-item>
              <el-carousel-item>
                <div class="scenario-slide">
                  <div class="scenario-title">广播与播客</div>
                  <div class="scenario-content">
                    <p>专业广播使用44.1kHz/16位或48kHz/24位录制，确保声音清晰度。</p>
                    <p>播客通常使用44.1kHz/16位录制，发布时转换为MP3 (128-192kbps)或AAC格式。</p>
                    <p>移动应用中的音频内容通常使用自适应比特率技术，根据网络状况调整音质。</p>
                  </div>
                </div>
              </el-carousel-item>
              <el-carousel-item>
                <div class="scenario-slide">
                  <div class="scenario-title">通信与会议</div>
                  <div class="scenario-content">
                    <p>语音通话使用较低的采样率(8-16kHz)和压缩格式(Opus, G.729)，优化低带宽场景。</p>
                    <p>视频会议系统采用自适应编码，可根据网络状况动态调整音频参数。</p>
                    <p>实时通信应用重视低延迟，通常选择计算效率高的编解码器。</p>
                  </div>
                </div>
              </el-carousel-item>
              <el-carousel-item>
                <div class="scenario-slide">
                  <div class="scenario-title">游戏与虚拟现实</div>
                  <div class="scenario-content">
                    <p>游戏音效通常使用44.1kHz/16位和压缩格式(OGG, MP3)，平衡质量与加载速度。</p>
                    <p>VR应用需要立体声或环绕声格式，支持空间音频的感知。</p>
                    <p>移动游戏可能使用更高压缩比的格式，减少存储空间和下载时间。</p>
                  </div>
                </div>
              </el-carousel-item>
            </el-carousel>
          </div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">音频需求分析与决策</h2>
        <div class="stage-content">
          <p class="section-intro">在选择音频编码参数时，需要综合考虑多种因素，形成合理的决策。以下是一个决策框架：</p>
          
          <div class="decision-framework">
            <el-steps :active="1" finish-status="success">
              <el-step title="需求分析" description="明确音频的用途和目标受众"></el-step>
              <el-step title="条件评估" description="考虑带宽、存储和设备限制"></el-step>
              <el-step title="参数选择" description="确定采样率、位深和编码格式"></el-step>
              <el-step title="效果验证" description="测试并优化最终效果"></el-step>
            </el-steps>
          </div>
          
          <div class="decision-factors">
            <h3>关键考虑因素</h3>
            <el-collapse>
              <el-collapse-item title="音频内容特性" name="1">
                <div class="factor-content">
                  <p><strong>频率范围</strong>：人声、乐器或环境音具有不同的频率特性</p>
                  <p><strong>动态范围</strong>：交响乐需要更宽的动态范围，语音可能相对较窄</p>
                  <p><strong>关键细节</strong>：确定哪些声音细节对于内容最重要</p>
                  <div class="example">
                    例如：古典音乐包含丰富的高频细节和宽广的动态范围，需要高采样率和高位深；
                    而语音内容主要在中频范围，可以使用较低的采样率
                  </div>
                </div>
              </el-collapse-item>
              <el-collapse-item title="传输与存储限制" name="2">
                <div class="factor-content">
                  <p><strong>带宽限制</strong>：实时流媒体需要适应网络条件</p>
                  <p><strong>存储空间</strong>：移动设备和嵌入式系统可能有严格的存储限制</p>
                  <p><strong>兼容性要求</strong>：需要考虑不同平台和设备的支持情况</p>
                  <div class="example">
                    例如：移动应用中的音乐可能需要使用AAC格式，以平衡音质和文件大小；
                    而网页音频可能需要提供多种格式以确保跨浏览器兼容性
                  </div>
                </div>
              </el-collapse-item>
              <el-collapse-item title="用户体验目标" name="3">
                <div class="factor-content">
                  <p><strong>感知质量</strong>：最终用户能感知到的音质差异</p>
                  <p><strong>加载速度</strong>：文件大小对加载时间的影响</p>
                  <p><strong>交互响应</strong>：实时应用中的延迟要求</p>
                  <div class="example">
                    例如：音乐流媒体服务可能提供不同质量级别的选项，让用户根据自己的网络条件和偏好选择；
                    游戏音效需要快速加载和响应，可能优先考虑小体积和解码效率
                  </div>
                </div>
              </el-collapse-item>
            </el-collapse>
          </div>
          
          <div class="decision-matrix">
            <h3>音频编码决策矩阵</h3>
            <el-table :data="decisionMatrixData" border style="width: 100%">
              <el-table-column prop="scenario" label="应用场景" width="150"></el-table-column>
              <el-table-column prop="sampleRate" label="采样率" width="120"></el-table-column>
              <el-table-column prop="bitDepth" label="量化位数" width="120"></el-table-column>
              <el-table-column prop="format" label="编码格式" width="120"></el-table-column>
              <el-table-column prop="reason" label="决策理由"></el-table-column>
            </el-table>
          </div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">案例实践：八里河风景区音频制作</h2>
        <div class="stage-content">
          <div class="case-background">
            <h3>项目背景</h3>
            <p>我们正在为当地5A级景区"八里河风景区"的宣传片制作配音和背景音乐。你需要根据所学知识，
              选择适当的声音编码参数和处理技术，确保最终音频具有良好的传播效果。</p>
          </div>
          
          <div class="case-requirements">
            <h3>项目需求</h3>
            <ul>
              <li>配音需要清晰自然，突出人声的表现力</li>
              <li>背景音乐需要营造大自然氛围，突显景区环境特色</li>
              <li>最终音频将用于多个渠道：景区大屏幕、网站宣传视频、社交媒体分享</li>
              <li>需要平衡音质与文件大小，确保在各种平台上流畅播放</li>
            </ul>
          </div>
          
          <div class="audio-samples">
            <h3>背景音乐候选</h3>
            <p>请试听以下音频样本，并根据项目需求选择最合适的一个：</p>
            
            <div class="audio-options">
              <el-radio-group v-model="selectedAudio">
                <div class="audio-option">
                  <div class="audio-option-info">
                    <el-radio label="option1">自然风光音乐 1</el-radio>
                    <p>民族风特色，结合了传统乐器和自然音效</p>
                  </div>
                  <el-button type="primary" size="small" @click="playAudio('nature1')">试听</el-button>
                </div>
                
                <div class="audio-option">
                  <div class="audio-option-info">
                    <el-radio label="option2">自然风光音乐 2</el-radio>
                    <p>现代编曲，强调空间感和环绕效果</p>
                  </div>
                  <el-button type="primary" size="small" @click="playAudio('nature2')">试听</el-button>
                </div>
                
                <div class="audio-option">
                  <div class="audio-option-info">
                    <el-radio label="option3">自然风光音乐 3</el-radio>
                    <p>纯器乐演奏，突出悠扬旋律和情感表达</p>
                  </div>
                  <el-button type="primary" size="small" @click="playAudio('nature3')">试听</el-button>
                </div>
              </el-radio-group>
            </div>
          </div>
          
          <div class="case-solution">
            <h3>参数选择</h3>
            
            <el-form :model="audioParams" label-width="120px">
              <el-form-item label="采样率">
                <el-select v-model="audioParams.sampleRate">
                  <el-option label="48 kHz" value="48000"></el-option>
                  <el-option label="44.1 kHz" value="44100"></el-option>
                  <el-option label="32 kHz" value="32000"></el-option>
                  <el-option label="22.05 kHz" value="22050"></el-option>
                </el-select>
              </el-form-item>
              
              <el-form-item label="量化位数">
                <el-select v-model="audioParams.bitDepth">
                  <el-option label="24位" value="24"></el-option>
                  <el-option label="16位" value="16"></el-option>
                </el-select>
              </el-form-item>
              
              <el-form-item label="声道配置">
                <el-select v-model="audioParams.channels">
                  <el-option label="单声道" value="1"></el-option>
                  <el-option label="立体声" value="2"></el-option>
                </el-select>
              </el-form-item>
              
              <el-form-item label="编码格式">
                <el-select v-model="audioParams.format">
                  <el-option label="WAV (无损)" value="wav"></el-option>
                  <el-option label="AAC (256kbps)" value="aac_256"></el-option>
                  <el-option label="AAC (128kbps)" value="aac_128"></el-option>
                  <el-option label="MP3 (320kbps)" value="mp3_320"></el-option>
                  <el-option label="MP3 (192kbps)" value="mp3_192"></el-option>
                </el-select>
              </el-form-item>
              
              <el-form-item>
                <el-button type="primary" @click="submitAudioChoice">提交选择</el-button>
              </el-form-item>
            </el-form>
          </div>
          
          <div v-if="submissionResult" class="submission-result">
            <h3>提交结果</h3>
            <div :class="['result-content', submissionResult.success ? 'success' : 'warning']">
              {{ submissionResult.message }}
            </div>
            <div class="expert-advice" v-if="submissionResult.advice">
              <h4>专家建议</h4>
              <p>{{ submissionResult.advice }}</p>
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

console.log('StudentShow Stage4.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '应用概述', 
  '参数决策',
  '案例实践'
])

// 页面锚点
const anchors = reactive(['overview', 'decision', 'case-study'])

/**
 * 处理章节切换事件
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  console.log('StudentShow Stage4.vue: 章节已切换到', index)
}

const stageStore = useStageStore()
const userStore = useUserStore()

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

// 音频播放器
const audioPlayer = ref(null)

// 播放音频
const playAudio = (type) => {
  // 实际应用中应该链接到后端提供的音频文件
  ElMessage.info(`播放${type}音频示例`)
}

// 决策矩阵数据
const decisionMatrixData = [
  {
    scenario: '专业音乐制作',
    sampleRate: '48-96kHz',
    bitDepth: '24位',
    format: 'WAV/FLAC',
    reason: '需要保留所有细节用于后期处理，无损格式确保音质不降低'
  },
  {
    scenario: '高品质音乐流媒体',
    sampleRate: '44.1kHz',
    bitDepth: '16位',
    format: 'AAC (256kbps)',
    reason: '平衡音质和带宽，AAC在中高比特率下表现优秀'
  },
  {
    scenario: '播客/语音内容',
    sampleRate: '44.1kHz',
    bitDepth: '16位',
    format: 'MP3 (128kbps)',
    reason: '人声不需要极高频率，优化文件大小，保持良好兼容性'
  },
  {
    scenario: '移动应用音效',
    sampleRate: '44.1kHz',
    bitDepth: '16位',
    format: 'OGG/MP3',
    reason: '控制应用体积，保证快速加载，同时维持足够音质'
  },
  {
    scenario: '电话会议系统',
    sampleRate: '16kHz',
    bitDepth: '16位',
    format: 'Opus (32kbps)',
    reason: '优化低带宽环境，专注人声频率范围，低延迟最重要'
  }
]

// 案例选择
const selectedAudio = ref('')
const audioParams = reactive({
  sampleRate: '44100',
  bitDepth: '16',
  channels: '2',
  format: 'aac_256'
})

// 提交结果
const submissionResult = ref(null)

// 提交音频选择
const submitAudioChoice = async () => {
  if (!selectedAudio.value) {
    ElMessage.warning('请选择一个背景音乐')
    return
  }
  
  try {
    // 向后端提交答案（实际应用中）
    // await questionApi.submitAnswer('audio-6', {
    //   backgroundMusic: selectedAudio.value,
    //   audioParams: audioParams
    // })
    
    // 模拟评估结果
    let success = false
    let message = ''
    let advice = ''
    
    // 评估逻辑
    if (selectedAudio.value === 'option1' && 
        audioParams.sampleRate === '44100' && 
        audioParams.bitDepth === '16' && 
        audioParams.channels === '2' && 
        (audioParams.format === 'aac_256' || audioParams.format === 'mp3_320')) {
      
      success = true
      message = '很好的选择！民族风特色的音乐能很好地展现八里河的本土特色，选择的参数平衡了音质和兼容性。'
      
    } else if (selectedAudio.value === 'option2' && 
               audioParams.sampleRate === '48000' && 
               audioParams.bitDepth === '24' && 
               audioParams.channels === '2' && 
               audioParams.format === 'wav') {
      
      success = true
      message = '不错的选择，现代风格的空间感音乐配合高品质参数，适合在景区大屏幕上展示。但网络分享时可能需要重新编码。'
      advice = '考虑为不同平台准备不同编码版本，最大化各渠道效果。'
      
    } else if (selectedAudio.value === 'option3') {
      
      success = true
      message = '纯器乐演奏的音乐是不错的选择，情感表达丰富，能营造优美氛围。'
      
      if (audioParams.format === 'mp3_192' || audioParams.format === 'aac_128') {
        advice = '当前参数适合网络分享，但对于景区大屏幕展示可能需要更高质量的版本。'
      }
      
    } else {
      success = false
      message = '您的选择可能不是最佳方案，请再次检查音乐风格与参数是否最适合项目需求。'
      advice = '考虑景区特色和多平台使用需求，选择一个平衡的方案。'
    }
    
    submissionResult.value = {
      success,
      message,
      advice
    }
    
    if (success) {
      ElMessage.success('方案提交成功！')
    } else {
      ElMessage.warning('方案可能需要改进')
    }
    
  } catch (error) {
    console.error('提交答案失败:', error)
    ElMessage.error('提交失败，请重试')
  }
}

onMounted(() => {
  console.log('StudentShow Stage4.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.application-goals {
  margin: 20px 0;
}

.goal-item {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  height: 100%;
}

.goal-icon {
  font-size: 36px;
  margin-bottom: 15px;
}

.goal-desc {
  font-size: 16px;
  line-height: 1.6;
}

.application-scenarios-overview {
  margin-top: 30px;
}

.scenario-slide {
  height: 100%;
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
}

.scenario-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #409eff;
}

.scenario-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.scenario-content p {
  margin-bottom: 10px;
  line-height: 1.6;
}

.section-intro {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.decision-framework {
  margin: 30px 0;
}

.decision-factors {
  margin: 30px 0;
}

.factor-content {
  padding: 10px;
}

.factor-content p {
  margin-bottom: 10px;
  line-height: 1.6;
}

.example {
  background-color: #f5f7fa;
  padding: 10px;
  border-radius: 4px;
  margin-top: 10px;
  font-size: 14px;
  color: #606266;
}

.decision-matrix {
  margin: 30px 0;
}

.case-background {
  margin-bottom: 20px;
}

.case-background p {
  line-height: 1.6;
}

.case-requirements {
  margin-bottom: 20px;
}

.case-requirements ul {
  padding-left: 20px;
  line-height: 1.6;
}

.case-requirements li {
  margin-bottom: 10px;
}

.audio-samples {
  margin: 30px 0;
}

.audio-options {
  margin-top: 20px;
}

.audio-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding: 10px;
  border-radius: 4px;
  background-color: #f5f7fa;
}

.audio-option-info p {
  margin-top: 5px;
  font-size: 14px;
  color: #606266;
}

.case-solution {
  margin: 30px 0;
}

.submission-result {
  margin-top: 30px;
  padding: 15px;
  border-radius: 8px;
}

.result-content {
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 15px;
}

.result-content.success {
  background-color: #f0f9eb;
  color: #67c23a;
}

.result-content.warning {
  background-color: #fdf6ec;
  color: #e6a23c;
}

.expert-advice {
  background-color: #f4f4f5;
  padding: 15px;
  border-radius: 4px;
}

.expert-advice h4 {
  margin-bottom: 10px;
  color: #409eff;
}

@media (max-width: 768px) {
  .audio-option {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .audio-option-info {
    margin-bottom: 10px;
  }
}
</style> 