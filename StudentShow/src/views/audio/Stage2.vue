<template>
  <stage-template :menu-items="menuItems" :anchors="anchors" :show-buzzer="true"
    :on-section-change="handleSectionChange">
    <div class="section" v-html="s0">
    </div>

    <div class="section" v-html="s1">
    </div>

    <div class="section" v-html="s2">
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">请根据以上的探究活动，总结图像编码的要点:</h2>
        <div class="stage-content">
          
          <question-card 
            title="audio-s2-问题1"
            :base-score="3"
            group="audio"
          >
            <p>声音编码的任务是将模拟信号转换为<input type="text" class="input-field" placeholder="请输入..." />信号。</p>
            <p>声音编码的一般过程可以分为<input type="text" class="input-field" placeholder="第一步" />-<input type="text" class="input-field" placeholder="第二步" />-<input type="text" class="input-field" placeholder="第三步" />三步。</p>
          </question-card>
          
          <question-card 
            title="audio-s2-问题2"
            :base-score="3"
            group="audio"
          >
            <p>
              <input type="text" class="input-field" placeholder="请输入..." />
              是指单位时间取样本点的个数，量化位数是指将所有采样点的振幅值量化为二进制数时所需要的二进制位个数。</p>
            <p>
              采样频率越高，量化位数越大，数据量越大，声音效果越
              <select class="select-field">
                <option value="">请选择</option>
                <option value="好">好</option>
                <option value="差">差</option>
              </select>，
              占用空间越
              <select class="select-field">
                <option value="">请选择</option>
                <option value="大">大</option>
                <option value="小">小</option>
              </select>。
            </p>
            
          </question-card>
          
          <question-card 
            title="audio-s2-问题3"
b            group="audio"
          >
            <p>声音文件大小的计算公式：</p>
            <p><input type="text" class="input-field" placeholder="请输入..." />x
              <input type="text" class="input-field" placeholder="请输入..." />x声道数x时长/8</p>
            
      
          </question-card>
          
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
import QuestionCard from '@/components/QuestionCard.vue'

import s0 from './stage2/s0.html?raw'
import s1 from './stage2/s1.html?raw'
import s2 from './stage2/s2.html?raw'
import s3 from './stage2/s3.html?raw'

//import conclusion from './stage2/conclusion.md'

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

// 声音质量和空间占用的下拉选项值
const soundQualitySelect = ref('')
const spaceConsumptionSelect = ref('')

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
  '1',
  '2',
  '3',
  '4'
  // ... 根据实际内容填写
])

// 页面锚点 - 使用原有的锚点名称
const anchors = reactive(['0', '1'])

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

.comparison>div {
  flex: 1;
  padding: 0 10px;
  text-align: center;
}

.comparison>div>div:first-child {
  font-weight: bold;
  margin-bottom: 5px;
}

.comparison>div>div:last-child {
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

  .comparison>div {
    padding: 10px 0;
    border-bottom: 1px solid #ebeef5;
  }
}

.process-card {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 15px;
}

.input-field {
  border: none;
  border-bottom: 1px solid #409eff;
  border-radius: 0;
  padding: 4px 2px;
  margin: 0 4px;
  min-width: 100px;
  background-color: rgba(245, 247, 250, 0.3);
  transition: all 0.3s;
  outline: none;
  font-size: 14px;
  color: #303133;
}

.input-field:focus {
  border-bottom: 2px solid #409eff;
  background-color: rgba(64, 158, 255, 0.05);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.select-field {
  border: none;
  border-bottom: 1px solid #409eff;
  border-radius: 0;
  padding: 4px 2px;
  margin: 0 4px;
  background-color: rgba(245, 247, 250, 0.3);
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23409eff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 4px center;
  background-size: 12px;
  padding-right: 20px;
  font-size: 14px;
  color: #303133;
}

.textarea-field {
  border: 1px solid rgba(64, 158, 255, 0.3);
  border-radius: 4px;
  padding: 8px;
  width: 100%;
  min-height: 80px;
  resize: vertical;
  background-color: rgba(245, 247, 250, 0.3);
  outline: none;
  font-size: 14px;
  color: #303133;
  margin-top: 8px;
}

.checkbox-group,
.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 8px 0;
}

.checkbox-item,
.radio-item {
  display: flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 4px;
  background-color: rgba(245, 247, 250, 0.5);
  transition: all 0.3s;
}

.checkbox-item:hover,
.radio-item:hover {
  background-color: rgba(64, 158, 255, 0.1);
}

input[type="radio"],
input[type="checkbox"] {
  margin-right: 6px;
  cursor: pointer;
  accent-color: #409eff;
}

label {
  margin-right: 4px;
  cursor: pointer;
  user-select: none;
}
</style>