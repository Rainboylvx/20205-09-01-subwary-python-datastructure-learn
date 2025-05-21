<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <Stage3AudioChange />
    </div>

    <div class="section">
      <question-card title="audio-s3-问题1" :base-score="3" group="audio">
        <h3>请根据以上探究分析：</h3>
        <p>减少声音的采样频率，降低声音的量化位数，数字信号会
          <select class="select-field">
                <option value="">请选择</option>
                <option value="好">丢失</option>
                <option value="差">增加</option>
              </select>
          数据量，可能造成高频记忆点信息的缺失，从而降低声音的品质和传播力。因此，音频
          <select class="select-field">
                <option value="">请选择</option>
                <option value="好">适合</option>
                <option value="差">不适合</option>
              </select>
          过度压缩。</p>
      </question-card>
    </div>

    
  
  </stage-template>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useStageStore } from '@/store/useStageStore'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'
import { ElMessage } from 'element-plus'
import StageTemplate from '@/components/StageTemplate.vue'

import QuestionCard from '@/components/QuestionCard.vue'

import Stage3AudioChange from './components/stage3_audio_change.vue'

console.log('StudentShow Stage3.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '实验对比', 
  '问题探究',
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