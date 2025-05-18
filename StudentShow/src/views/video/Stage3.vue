<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究三: 新媒体平台中，何种声音编码更具传播力？</h2>
        <div class="stage-content">
          <p class="intro-text">
            音频视频编码方案有很多，用百家争鸣形容不算过分，常见的音频视频编码有以下几类
          </p>
          
          <div class="encoding-types">
            <div class="encoding-group">
              <h3>MPEG系列</h3>
              <div class="encoding-desc">
                <p>由ISO（国际标准组织机构）下属的MPEG（运动图象专家组）开发，视频编码方面主要是Mpeg1（vcd）、Mpeg2（DVD）、Mpeg4（DVDRIP使用的都是它的变种，如：divx，xvid等）、Mpeg4 AVC。MPEG组织制定的各个标准都有不同的目标和应用，已提出MPEG-1、MPEG-2、MPEG-4、MPEG-7和MPEG-21标准。</p>
              </div>
            </div>
            
            <div class="encoding-group">
              <h3>H.26X系列</h3>
              <div class="encoding-desc">
                <p>由ITU（国际电传视讯联盟）主导，侧重网络传输（注只是视频编码），ITU-T 的标准包括 H.261、H.263、H.264，主要应用于实时视频通信领域，如视频会议。</p>
                <p>如今广泛使用的 H.264 视频压缩标准可能不能够满足应用需要，应该由另一种更高的分辨率、更高的压缩率以及更高质量的编码标准所替代。ISO/IEC 动态图像专家组和ITU-T视频编码的专家组共同建立了视频编码合作小组，出台了H.265/HEVC标准。H.265的压缩有了显著提高，一样质量的编码视频能节省40%至50%的码流，还提高了并行机制以及网络输入机制。</p>
              </div>
            </div>
            
            <div class="encoding-comparison">
              <div class="comparison-table">
                <table>
                  <thead>
                    <tr>
                      <th>编码标准</th>
                      <th>主要特点</th>
                      <th>应用场景</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>H.264</td>
                      <td>较高压缩比，广泛兼容性</td>
                      <td>网络视频、数字电视、移动视频</td>
                    </tr>
                    <tr>
                      <td>H.265/HEVC</td>
                      <td>更高压缩比，高清晰度</td>
                      <td>4K/8K视频，流媒体应用</td>
                    </tr>
                    <tr>
                      <td>MPEG-4</td>
                      <td>良好兼容性，多媒体支持</td>
                      <td>互联网视频，移动设备</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">常用视频站的视频参数</h2>
        <div class="stage-content">
          <p class="intro-text">
            有些平台会给出视频建议的参考编码方式，这种方式能保障视频兼顾传输效率和画面品质。
          </p>
          
          <div class="platform-parameters">
            <div class="platform-item">
              <h3>B站的视频参数</h3>
              <div class="platform-img">
                <img src="/video/4k视频有什么参数要求.png" alt="B站4K视频参数要求" />
              </div>
        
              <div class="platform-img">
                <img src="/video/b站视频稿件有什么参数要求.png" alt="b站视频稿件有什么参数要求" />
              </div>
              
            </div>
            
            <div class="platform-item">
              <h3>抖音的视频参数</h3>
              <div class="platform-img">
                <img src="/video/抖音要求的格式.png" alt="抖音视频参数要求" />
              </div>
              <div class="external-link">
                <a href="https://baijiahao.baidu.com/s?id=1775729313634736136&wfr=spider&for=pc" target="_blank">
                  抖音发布作品的十大技巧，用对播放量翻倍！建议收藏
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">视频平台参数选择</h2>
        <div class="stage-content">
          <question-card 
            title="video-s3-平台参数选择"
            :base-score="5"
            group="video"
          >
            <h3>根据以上材料分析</h3>
            <p>如果视频需要发布在Bilibili,
           
              可以选择兼容性高的
              <select class="select-field">
                <option value="">请选择</option>
                <option value="MP4">MP4</option>
                <option value="FLV">FLV</option>
                <option value="WMV">WMV</option>
              </select>
              格式，编码规格可以选择
              <select class="select-field">
                <option value="">请选择</option>
                <option value="H.264">H.264</option>
                <option value="H.265">H.265</option>
                <option value="VP9">VP9</option>
              </select>
              或
              <select class="select-field">
                <option value="">请选择</option>
                <option value="H.264">H.264</option>
                <option value="H.265">H.265</option>
                <option value="VP9">VP9</option>
              </select>
              编码方式。
            </p>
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
import { ElMessage } from 'element-plus'
import StageTemplate from '@/components/StageTemplate.vue'
import QuestionCard from '@/components/QuestionCard.vue'

console.log('StudentShow Video Stage3.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '编码系列介绍', 
  '平台参数要求',
  '平台选择问题'
])

// 页面锚点
const anchors = reactive(['encoding-intro', 'platform-parameters', 'platform-selection'])

/**
 * 处理章节切换事件
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  console.log('StudentShow Video Stage3.vue: 章节已切换到', index)
}

const stageStore = useStageStore()
const userStore = useUserStore()

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

onMounted(() => {
  console.log('StudentShow Video Stage3.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.encoding-types {
  margin: 20px 0;
}

.encoding-group {
  margin-bottom: 30px;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.encoding-group h3 {
  color: #409eff;
  margin-bottom: 15px;
  border-bottom: 1px solid #ebeef5;
  padding-bottom: 10px;
}

.encoding-desc p {
  margin-bottom: 10px;
  line-height: 1.6;
}

.encoding-comparison {
  margin-top: 30px;
}

.comparison-table {
  width: 100%;
  overflow-x: auto;
}

.comparison-table table {
  width: 100%;
  border-collapse: collapse;
}

.comparison-table th, .comparison-table td {
  border: 1px solid #ebeef5;
  padding: 12px 15px;
  text-align: left;
}

.comparison-table th {
  background-color: #f5f7fa;
}

.comparison-table tr:hover {
  background-color: #f5f7fa;
}

.platform-parameters {
  margin-top: 30px;
}

.platform-item {
  margin-bottom: 40px;
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
}

.platform-item h3 {
  font-size: 18px;
  color: #409eff;
  margin-bottom: 15px;
}

.platform-img {
  margin: 20px 0;
  text-align: center;
}

.platform-img img {
  max-width: 100%;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
}

.video-display {
  margin: 30px 0;
}

.external-link {
  margin: 20px 0;
  padding: 15px;
  background-color: #f0f9eb;
  border-radius: 4px;
  border-left: 4px solid #67c23a;
}

.external-link a {
  color: #67c23a;
  text-decoration: none;
  font-weight: bold;
}

.external-link a:hover {
  text-decoration: underline;
}

.select-field {
  margin: 0 5px;
  padding: 8px 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  min-width: 120px;
  background-color: #fff;
}

@media (max-width: 768px) {
  .comparison-table {
    font-size: 14px;
  }
  
  .comparison-table th, .comparison-table td {
    padding: 8px 10px;
  }
}
</style> 