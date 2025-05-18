<template>
  <stage-template :menu-items="menuItems" :anchors="anchors" :show-buzzer="true"
    :on-section-change="handleSectionChange">
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究活动：文旅宣传的视频在能新媒体平台上传播的原理是什么？</h2>
        <div class="stage-content">
          <h3>1. 视频的形成</h3>
          <p class="intro-text">
            视频是连续的图像序列，由连续的帧构成，一帧即为一幅图像。由于人眼的视觉暂留效应，当帧序列以一定的速率播放时，我们看到的就是动作连续的视频。
          </p>
          
          <div class="video-display">
            <h4>视频1: 什么是视频编码-视频为什么需要编码</h4>
            <video controls width="100%" src="/video/1.什么是视频编码-视频为什么需要编码.mp4"></video>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">视频的编码原理</h2>
        <div class="stage-content">
          <h3>2. 视频是如何编码的</h3>
          <p class="intro-text">
            由于连续的帧之间相似性极高，为便于储存传输，我们需要对原始的视频进行编码压缩，以去除空间、时间维度的冗余。
            所谓视频编码方式就是指通过压缩技术，将原始视频格式的文件转换成另一种视频格式文件的方式。视频流传输中最为重要的编解码标准有国际电联的H.261、H.263、H.264，运动静止图像专家组的M-JPEG和国际标准化组织运动图像专家组的MPEG系列标准，此外在互联网上被广泛应用的还有Real-Networks的RealVideo、微软公司的WMV以及Apple公司的QuickTime等。
          </p>
          
          <p class="intro-text">
            视频压缩技术是计算机处理视频的前提。视频信号数字化后数据带宽很高，通常在20MB/秒以上，因此计算机很难对之进行保存和处理。采用压缩技术通常数据带宽降到1-10MB/秒，这样就可以将视频信号保存在计算机中并作相应的处理。
          </p>
          
          <div class="video-display">
            <h4>视频2: 视频编码-码率-帧率</h4>
            <video controls width="100%" src="/video/2.视频编码-码率-帧率.mp4"></video>
          </div>
          
          <div class="encoding-concepts">
            <div class="concept-item">
              <div class="concept-title">码率 (Bitrate)</div>
              <div class="concept-desc">
                <p>码率是指视频文件在单位时间内使用的数据量，通常以kbps或Mbps为单位</p>
                <p>码率越高，画质越好，但文件体积也越大</p>
              </div>
            </div>
            
            <div class="concept-item">
              <div class="concept-title">帧率 (Frame Rate)</div>
              <div class="concept-desc">
                <p>帧率指的是每秒钟显示的帧数(fps)</p>
                <p>常见的帧率有24fps(电影)、30fps(常规视频)、60fps(游戏/高动态视频)</p>
              </div>
            </div>
            
            <div class="concept-item">
              <div class="concept-title">分辨率 (Resolution)</div>
              <div class="concept-desc">
                <p>分辨率表示视频画面的尺寸大小，如1920×1080 (1080p)</p>
                <p>常见分辨率包括720p, 1080p, 2K, 4K等</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">请根据以上的探究活动，总结视频编码的要点:</h2>
        <div class="stage-content">
          
          <question-card 
            title="video-s2-问题1"
            :base-score="2"
            group="video"
          >
            <p>1.视频的动态画面效果可以看成是连续播放静态画面的视觉停留效果。每单位时间播放<input type="text" class="input-field" placeholder="请输入..." />画面的个数称为<input type="text" class="input-field" placeholder="请输入..." />，一张画面称为一帧。</p>
          </question-card>
          
          <question-card 
            title="video-s2-问题2"
            :base-score="2"
            group="video"
          >
            <p>2.视频可以看成是连续播放的图像和<input type="text" class="input-field" placeholder="请输入..." />的叠加效果。</p>
          </question-card>
          
          <question-card 
            title="video-s2-问题3"
            :base-score="3"
            group="video"
          >
            <p>3.<input type="text" class="input-field" placeholder="请输入..." />是指视频在传输中每个单位时间传输的数据量。在码率相同的前提下，高帧率会导致静态画面数量
              <select class="select-field">
                <option value="">请选择</option>
                <option value="增长">增长</option>
                <option value="减少">减少</option>
              </select>，
              而视频画面品质则会
              <select class="select-field">
                <option value="">请选择</option>
                <option value="提高">提高</option>
                <option value="降低">降低</option>
              </select>。
            </p>
          </question-card>
          
          <question-card 
            title="video-s2-问题4"
            :base-score="2"
            group="video"
          >
            <p>4.视频编码（视频压缩）常见的编解码技术有<input type="text" class="input-field" placeholder="请输入..." />和MPEG等。</p>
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

console.log('StudentShow Video Stage2.vue: 组件初始化')

// 用户信息
const userStore = useUserStore()

// 引入vue-fullpage
const fullpage = ref(null)
const options = {
  licenseKey: 'OPEN-SOURCE-GPLV3-LICENSE',
  navigation: true,
  anchors: ['video-basics', 'video-encoding', 'questions'],
  controlArrows: false,
  paddingTop: '20px',
  paddingBottom: '20px'
}

const stageStore = useStageStore()

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

// 菜单项数据
const menuItems = reactive([
  '视频的形成',
  '视频编码原理',
  '问题总结'
])

// 页面锚点
const anchors = reactive(['video-basics', 'video-encoding', 'questions'])

// 处理章节切换事件
const handleSectionChange = (index) => {
  console.log('StudentShow Video Stage2.vue: 章节已切换到', index)
}

onMounted(() => {
  console.log('StudentShow Video Stage2.vue: 组件已挂载')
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

.input-field, .select-field {
  margin: 0 5px;
  padding: 5px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
}

.input-field {
  min-width: 80px;
}

.select-field {
  min-width: 100px;
}

@media (max-width: 768px) {
  .encoding-concepts {
    grid-template-columns: 1fr;
  }
}
</style> 