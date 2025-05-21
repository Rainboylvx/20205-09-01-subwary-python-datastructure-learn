<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h1 class="stage-title">如何选择更具传播力的声音素材</h1>
        <div class="stage-content">
          <p class="intro-text">
            在当今短视频盛行的时代，声音素材的选择对于提升内容的传播力至关重要。好的背景音乐（BGM）能够提高视频的吸引力，增强观众的情感共鸣，延长观看时间，从而提升内容的传播效果。
          </p>
          
          <el-divider content-position="center">声音素材选择的关键因素</el-divider>
          
          <div class="selection-factors">
            <el-row :gutter="20">
              <el-col :span="12">
                <div class="factor-item">
                  <div class="factor-icon">🎵</div>
                  <div class="factor-title">品质与时长适用</div>
                  <div class="factor-desc">
                    <p>选择高质量的音频素材，确保声音清晰无杂音</p>
                    <p>音频时长应与视频长度相匹配，避免突兀的中断</p>
                  </div>
                </div>
              </el-col>
              <el-col :span="12">
                <div class="factor-item">
                  <div class="factor-icon">🎯</div>
                  <div class="factor-title">节奏和内容匹配</div>
                  <div class="factor-desc">
                    <p>音乐节奏应与视频剪辑节奏相协调</p>
                    <p>快节奏内容配以活泼的音乐，慢节奏场景则需舒缓的旋律</p>
                  </div>
                </div>
              </el-col>
            </el-row>
            
            <el-row :gutter="20" style="margin-top: 20px;">
              <el-col :span="12">
                <div class="factor-item">
                  <div class="factor-icon">💫</div>
                  <div class="factor-title">主题和情感一致</div>
                  <div class="factor-desc">
                    <p>音乐情感应与视频主题保持一致</p>
                    <p>应考虑目标受众的音乐偏好和文化背景</p>
                  </div>
                </div>
              </el-col>
              <el-col :span="12">
                <div class="factor-item">
                  <div class="factor-icon">⚖️</div>
                  <div class="factor-title">音乐版权问题</div>
                  <div class="factor-desc">
                    <p>确保使用的音乐素材拥有合法授权</p>
                    <p>优先选择免版权音乐或已获得授权的音频素材</p>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
          
          <div class="bgm-impact">
            <h3>BGM对短视频传播力的影响</h3>
            <el-timeline>
              <el-timeline-item timestamp="提升情感共鸣" placement="top">
                <p>合适的BGM能够加强观众的情感体验，增强对内容的共鸣</p>
              </el-timeline-item>
              <el-timeline-item timestamp="增强记忆点" placement="top">
                <p>有特色的音乐能帮助观众形成对内容的记忆锚点，提高内容的记忆度</p>
              </el-timeline-item>
              <el-timeline-item timestamp="延长观看时间" placement="top">
                <p>优质BGM能够提高观众的注意力和观看意愿，减少跳出率</p>
              </el-timeline-item>
              <el-timeline-item timestamp="提升内容专业度" placement="top">
                <p>精心挑选的音乐能够提升内容的整体质感和专业程度</p>
              </el-timeline-item>
            </el-timeline>
          </div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">案例应用：八里河风景区宣传视频BGM选择</h2>
        <div class="stage-content">
          <div class="case-background">
            <h3>项目背景</h3>
            <p>为了加大本地文旅的宣传，我们需要为当地5A级景区"八里河风景区"的宣传视频选择一首合适的背景音乐来增强传播力。</p>
            <p>八里河风景区以其优美的自然风光、丰富的水资源和独特的地方文化特色而闻名。我们需要选择能够展现景区特色、引发情感共鸣，同时符合宣传目标的BGM。</p>
          </div>
          
          <div class="case-requirements">
            <h3>选择要求</h3>
            <ul>
              <li><strong>品质要求：</strong>音频清晰度高，无明显杂音</li>
              <li><strong>风格要求：</strong>能够展现自然风光和文化特色，给人轻松愉悦的感受</li>
              <li><strong>情感要求：</strong>能够引发观众对美好风景的向往，产生旅游意愿</li>
              <li><strong>传播考量：</strong>容易记忆，有助于提升视频的传播力</li>
            </ul>
          </div>
          
          <question-card 
            title="如何选择更具传播力的声音素材"
            :base-score="5"
            group="audio"
            :getHmtlByUser="getHmtlByUser"
            :preCheckFunction="preCheck"
          >
            <p>请试听以下抖音热门音乐素材，并选择一首最适合八里河风景区宣传视频的背景音乐：</p>
            
            <div class="audio-options">
              <div class="radio-group">
                <div class="radio-item">
                  <input type="radio" id="audio1" name="bgMusic" value="1" v-model="selectedAudio" 
                    data-src="/audio/抖音热门音乐素材1.mp3">
                  <label for="audio1">抖音热门音乐素材1</label>
                  <el-button type="primary" size="small" @click="toggleAudio('1')">
                    {{ currentPlaying === '1' ? '停止' : '试听' }}
                  </el-button>
                </div>
                
                <div class="radio-item">
                  <input type="radio" id="audio2" name="bgMusic" value="2" v-model="selectedAudio"
                    data-src="/audio/抖音热门音乐素材2.mp3">
                  <label for="audio2">抖音热门音乐素材2</label>
                  <el-button type="primary" size="small" @click="toggleAudio('2')">
                    {{ currentPlaying === '2' ? '停止' : '试听' }}
                  </el-button>
                </div>
                
                <div class="radio-item">
                  <input type="radio" id="audio3" name="bgMusic" value="3" v-model="selectedAudio"
                    data-src="/audio/抖音热门音乐素材3.mp3">
                  <label for="audio3">抖音热门音乐素材3</label>
                  <el-button type="primary" size="small" @click="toggleAudio('3')">
                    {{ currentPlaying === '3' ? '停止' : '试听' }}
                  </el-button>
                </div>
                
                <div class="radio-item">
                  <input type="radio" id="audio4" name="bgMusic" value="4" v-model="selectedAudio"
                    data-src="/audio/抖音热门音乐素材4.mp3">
                  <label for="audio4">抖音热门音乐素材4</label>
                  <el-button type="primary" size="small" @click="toggleAudio('4')">
                    {{ currentPlaying === '4' ? '停止' : '试听' }}
                  </el-button>
                </div>
                
                <div class="radio-item">
                  <input type="radio" id="audio5" name="bgMusic" value="5" v-model="selectedAudio"
                    data-src="/audio/抖音热门音乐素材5.mp3">
                  <label for="audio5">抖音热门音乐素材5</label>
                  <el-button type="primary" size="small" @click="toggleAudio('5')">
                    {{ currentPlaying === '5' ? '停止' : '试听' }}
                  </el-button>
                </div>
              </div>
            </div>
            
            <p>选择理由（请从音质、风格、情感表达和传播力等方面分析您的选择）：</p>
            <textarea v-model="selectionReason" rows="3" style="width: 100%" placeholder="请输入您的选择理由..."></textarea>
          </question-card>
          
          <div class="selection-tips">
            <h3>音乐选择小贴士</h3>
            <el-alert
              title="注意事项"
              type="info"
              description="选择音乐时，要综合考虑音乐风格与景区特色的匹配度、音乐情感与宣传目标的一致性，以及音乐自身的传播力。好的BGM应该能够加强视频内容，而不是喧宾夺主。"
              :closable="false"
              show-icon
            ></el-alert>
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
import { ElMessage } from 'element-plus'
import StageTemplate from '@/components/StageTemplate.vue'
import QuestionCard from '@/components/QuestionCard.vue'

console.log('StudentShow Stage4.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '声音素材选择', 
  '案例应用'
])

// 选择的音频和选择理由
const selectedAudio = ref('')
const selectionReason = ref('')

const getHmtlByUser = (content) => {
  
  // 获取用户输入的音频选择理由
  let html =  
  `
  <p>请试听以下抖音热门音乐素材，并选择一首最适合八里河风景区宣传视频的背景音乐：</p>
  <p>音频选择：抖音热门音乐素材${selectedAudio.value}</p>
  <p>选择理由：<strong><u>${selectionReason.value}</u></strong></p>
  <div>
    <audio controls src="/audio/抖音热门音乐素材${selectedAudio.value}.mp3"></audio>
  </div>
  `
  console.log('run in getHmtlByUser:',html)
  return html
}

const preCheck = () => {
  if (!selectedAudio.value) {
    // ElMessage.error('请选择一个音频素材')
    throw {message: '请选择一个音频素材'}
  }
  if (!selectionReason.value) {
    // ElMessage.error('请填写选择理由')
    throw {message: '请填写选择理由'}
  }
  return {status:'pending'}
}

// 页面锚点
const anchors = reactive(['audio-selection', 'case-study'])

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



// 当前正在播放的音频编号
const currentPlaying = ref('')

// 播放或停止音频
const toggleAudio = (audioNumber) => {
  if (audioPlayer.value) {
    // 如果是当前正在播放的音频，停止播放
    if (currentPlaying.value === audioNumber) {
      audioPlayer.value.pause()
      audioPlayer.value.currentTime = 0 // 重置到开始位置
      currentPlaying.value = ''
      ElMessage.info(`已停止播放音乐素材${audioNumber}`)
    } else {
      // 播放新的音频
      const audioSrc = `/audio/抖音热门音乐素材${audioNumber}.mp3`
      audioPlayer.value.src = audioSrc
      audioPlayer.value.play()
      currentPlaying.value = audioNumber
      ElMessage.success(`正在播放音乐素材${audioNumber}`)
    }
  }
}

// 音频播放结束事件处理
onMounted(() => {
  console.log('StudentShow Stage4.vue: 组件已挂载')
  
  // 添加音频播放结束的事件监听
  if (audioPlayer.value) {
    audioPlayer.value.addEventListener('ended', () => {
      currentPlaying.value = '' // 播放结束后重置当前播放状态
    })
  }
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.selection-factors {
  margin: 20px 0;
}

.factor-item {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  height: 100%;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
}

.factor-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.factor-icon {
  font-size: 32px;
  margin-bottom: 15px;
  text-align: center;
}

.factor-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #409eff;
}

.factor-desc p {
  margin-bottom: 8px;
  line-height: 1.6;
}

.bgm-impact {
  margin-top: 30px;
}

.case-background {
  margin-bottom: 20px;
}

.case-background p {
  line-height: 1.6;
  margin-bottom: 10px;
}

.case-requirements {
  margin-bottom: 30px;
}

.case-requirements ul {
  padding-left: 20px;
  line-height: 1.6;
}

.case-requirements li {
  margin-bottom: 10px;
}

.audio-options {
  margin: 20px 0;
}

.radio-item {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  padding: 10px 15px;
  border-radius: 4px;
  background-color: #f5f7fa;
  transition: all 0.3s;
}

.radio-item:hover {
  background-color: #ecf5ff;
}

.radio-item label {
  margin: 0 10px 0 5px;
  flex-grow: 1;
  font-size: 16px;
  cursor: pointer;
}

.selection-tips {
  margin-top: 30px;
}

textarea {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 10px;
  font-size: 14px;
  transition: border-color 0.2s;
  resize: vertical;
}

textarea:focus {
  outline: none;
  border-color: #409eff;
}

@media (max-width: 768px) {
  .radio-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .radio-item label {
    margin: 5px 0 10px 0;
  }
}
</style> 