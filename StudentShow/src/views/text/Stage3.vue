<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究问题三：新媒体平台中，何种文字编码更具传播力？</h2>
        <div class="stage-content">
          <p class="intro-text">
            在新媒体平台上，文字的表现形式直接影响着内容的传播力。本节我们将分析小红书平台上的爆款文旅宣传作品标题，
            探究其字符组成特点和传播规律。
          </p>
          
          <div class="title-analysis">
            <h3>《小红书爆款文旅宣传作品标题合集》分析</h3>
            <div class="title-list">
              <div v-for="(title, index) in titles" :key="index" class="title-item" @click="selectTitle(index)">
                <div class="title-text" :class="{ 'title-active': selectedTitleIndex === index }">{{ title }}</div>
              </div>
            </div>
            
            <div v-if="selectedTitleIndex !== null" class="title-details">
              <h4>标题分析</h4>
              <div class="title-selected">
                <p><strong>选中标题：</strong>{{ titles[selectedTitleIndex] }}</p>
              </div>
              <div class="title-stats">
                <div class="stat-item">
                  <div class="stat-label">汉字数量</div>
                  <div class="stat-value">{{ titleAnalysis.chineseCount }}</div>
                </div>
                <div class="stat-item">
                  <div class="stat-label">英文数量</div>
                  <div class="stat-value">{{ titleAnalysis.englishCount }}</div>
                </div>
                <div class="stat-item">
                  <div class="stat-label">数字数量</div>
                  <div class="stat-value">{{ titleAnalysis.numberCount }}</div>
                </div>
                <div class="stat-item">
                  <div class="stat-label">符号数量</div>
                  <div class="stat-value">{{ titleAnalysis.symbolCount }}</div>
                </div>
                <div class="stat-item">
                  <div class="stat-label">Emoji数量</div>
                  <div class="stat-value">{{ titleAnalysis.emojiCount }}</div>
                </div>
              </div>
              <div class="title-features">
                <p><strong>标题特点：</strong>{{ getTitleFeature(selectedTitleIndex) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">新媒体平台爆款标题套路</h2>
        <div class="stage-content">
          <p class="intro-text">
            新媒体平台上，标题是吸引用户点击的第一要素。了解爆款标题的套路，有助于提升内容的传播效果。
          </p>
          
          <div class="resource-guide">
            <h3>爆款标题套路参考</h3>
            <p>点击下方链接，了解自媒体爆款标题的10个常用套路：</p>
            <div class="resource-link">
              👉
              <el-button type="primary" @click="openTitleGuide">
                <i class="el-icon-link"></i> 自媒体爆文标题怎么起？爆款的10个标题套路
              </el-button>
            </div>
          </div>
          
          <div class="title-patterns">
            <h3>爆款标题常见元素</h3>
            <div class="pattern-grid">
              <div class="pattern-item">
                <div class="pattern-title">数字</div>
                <div class="pattern-desc">
                  <p>"99%的..." "7种方法..." "10大秘诀..."</p>
                  <p>数字能增加标题的具体感和可信度</p>
                </div>
              </div>
              <div class="pattern-item">
                <div class="pattern-title">表情符号</div>
                <div class="pattern-desc">
                  <p>😍 🔥 👀 ❗ 等表情符号的使用</p>
                  <p>增加视觉吸引力，突出情感表达</p>
                </div>
              </div>
              <div class="pattern-item">
                <div class="pattern-title">疑问句式</div>
                <div class="pattern-desc">
                  <p>"...你知道吗？" "为什么...?" "如何...?"</p>
                  <p>引发用户好奇心，促使点击查看答案</p>
                </div>
              </div>
              <div class="pattern-item">
                <div class="pattern-title">特殊符号</div>
                <div class="pattern-desc">
                  <p>"|" "—" "..." "→" 等符号的使用</p>
                  <p>增加标题层次感，提高可读性</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">文字编码传播力总结</h2>
        <div class="stage-content">
          <question-card 
            title="text-s3-文字编码选择"
            :base-score="3"
            group="text"
          >
            <h3>请根据以上探究分析：</h3>
            <p>
              标题文字可以选择<input type="text" class="input-field" placeholder="请输入..." />、英文
              、<input type="text" class="input-field" placeholder="请输入..." />、表情符号等，恰当的使用数字和标点符号等可以达到事半功倍的效果。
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

console.log('StudentShow Text Stage3.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '爆款标题分析', 
  '爆款标题套路',
  '编码选择问题'
])

// 页面锚点
const anchors = reactive(['title-analysis', 'title-patterns', 'title-summary'])

/**
 * 处理章节切换事件
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  console.log('StudentShow Text Stage3.vue: 章节已切换到', index)
}

const stageStore = useStageStore()
const userStore = useUserStore()

// 小红书爆款标题列表
const titles = reactive([
  'Hello, friends around the world!',
  '原创文案丨文旅宣传片文案这样写',
  '官宣｜东山岛文旅正式入驻小红书啦❗',
  '文旅🔥宣传片文案脚本',
  '一觉醒来……',
  '《重生之我在文旅界当大佬》！',
  '安徽文旅在干嘛？这座皖北小城美哭了｜附攻略',
  '99%的文旅大佬都在看的几本书',
  '文旅这样宣传，直接火爆出圈！客流量upup',
  '🌾AIGC数字文旅系列— 《江南巡游记》',
  '景区流量密码🌈6种低成本网红装置',
  '文旅🔥 七张图看懂2024文旅市场主流客群和',
  '央广网×有点可AI | 《春游江淮 梨花之约》',
  '春季文旅/央视文案风格果然很惊艳🌅',
  '😂1956，变身！这里藏着"时空隧道"（文创园51）',
  '文旅融合| 文旅➕任何行业=王炸',
  '今年去过最冷门的地方，我真的好怕它火😭……',
  '🍃当我六点起床去西湖坐摇橹船。。。',
  '海岛🏝️日记🌊 𓈒𓂂 🐚 ⭒˚ 🐋 𓇼 𓂂𓈒𓏸',
  '📬👀西安盖章，2天盖满2大本（附地址📍）',
  '淡季的威海简直是人间理想！2天1夜人均400➕',
  '地球上感觉不真实的地方🌏中国武汉。。。',
  '海的味道我知道🐚',
  '捡了十斤贝壳🐚这个无人海滩日出日落都绝了'
])

// 选中的标题索引
const selectedTitleIndex = ref(null)

// 标题分析结果
const titleAnalysis = reactive({
  chineseCount: 0,
  englishCount: 0,
  numberCount: 0,
  symbolCount: 0,
  emojiCount: 0
})

// 选择标题进行分析
const selectTitle = (index) => {
  selectedTitleIndex.value = index
  
  // 分析标题字符组成
  const title = titles[index]
  
  // 重置计数
  titleAnalysis.chineseCount = 0
  titleAnalysis.englishCount = 0
  titleAnalysis.numberCount = 0
  titleAnalysis.symbolCount = 0
  titleAnalysis.emojiCount = 0
  
  // 计算各类字符数量
  for (let i = 0; i < title.length; i++) {
    const char = title.charAt(i)
    const code = title.charCodeAt(i)
    
    if (/[\u4e00-\u9fa5]/.test(char)) {
      // 汉字
      titleAnalysis.chineseCount++
    } else if (/[a-zA-Z]/.test(char)) {
      // 英文
      titleAnalysis.englishCount++
    } else if (/[0-9]/.test(char)) {
      // 数字
      titleAnalysis.numberCount++
    } else if (/[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(title.substr(i, 2))) {
      // Emoji (简化检测，可能不完全准确)
      titleAnalysis.emojiCount++
      i++ // 跳过代理对的第二个字符
    } else if (!/\s/.test(char)) {
      // 其他符号（非空白）
      titleAnalysis.symbolCount++
    }
  }
  
  ElMessage.success(`已分析标题: "${title.substring(0, 15)}${title.length > 15 ? '...' : ''}"`)
}

// 获取标题特点描述
const getTitleFeature = (index) => {
  const title = titles[index]
  
  let features = []
  
  if (titleAnalysis.emojiCount > 0) {
    features.push('使用表情符增强视觉吸引力')
  }
  
  if (titleAnalysis.numberCount > 0) {
    features.push('包含数字增加具体感和可信度')
  }
  
  if (title.includes('？') || title.includes('?')) {
    features.push('采用疑问句式引发好奇心')
  }
  
  if (title.includes('|') || title.includes('｜') || title.includes('-') || title.includes('—')) {
    features.push('使用分隔符增加层次感')
  }
  
  if (title.includes('…') || title.includes('......')) {
    features.push('使用省略号制造悬念')
  }
  
  if (title.includes('！') || title.includes('!') || title.includes('❗')) {
    features.push('使用感叹号增强情感表达')
  }
  
  if (features.length === 0) {
    features.push('结构简洁，内容直观')
  }
  
  return features.join('，')
}

// 打开爆款标题指南
const openTitleGuide = () => {
  window.open('https://baijiahao.baidu.com/s?id=1796444961938704616&wfr=spider&for=pc', '_blank')
  ElMessage.success('已在新窗口打开爆款标题指南')
}

onMounted(() => {
  console.log('StudentShow Text Stage3.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.title-analysis {
  margin: 20px 0;
}

.title-list {
  max-height: 300px;
  overflow-y: auto;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 10px;
  margin: 20px 0;
}

.title-item {
  padding: 8px 12px;
  margin-bottom: 8px;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  border-left: 3px solid transparent;
}

.title-item:hover {
  background-color: #ecf5ff;
  border-left-color: #409eff;
}

.title-text {
  word-break: break-all;
}

.title-active {
  background-color: #ecf5ff;
  border-left: 3px solid #409eff;
  font-weight: bold;
}

.title-details {
  margin-top: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 15px;
}

.title-details h4 {
  color: #409eff;
  margin-bottom: 15px;
}

.title-selected {
  margin-bottom: 15px;
  padding: 10px;
  background-color: #ecf5ff;
  border-radius: 4px;
  border-left: 3px solid #409eff;
}

.title-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 15px;
}

.stat-item {
  flex: 1;
  min-width: 120px;
  background-color: white;
  border-radius: 6px;
  padding: 10px;
  text-align: center;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.stat-label {
  font-size: 14px;
  color: #606266;
  margin-bottom: 5px;
}

.stat-value {
  font-size: 22px;
  font-weight: bold;
  color: #409eff;
}

.title-features {
  background-color: white;
  border-radius: 6px;
  padding: 10px 15px;
}

.resource-guide {
  margin: 20px 0;
  background-color: #f0f9eb;
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid #67c23a;
}

.resource-guide h3 {
  color: #67c23a;
  margin-bottom: 15px;
}

.resource-link {
  margin-top: 15px;
  text-align: center;
}

.title-patterns {
  margin-top: 30px;
}

.pattern-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.pattern-item {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
  transition: all 0.3s;
}

.pattern-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.pattern-title {
  font-size: 18px;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
  padding-bottom: 10px;
}

.pattern-desc {
  color: #606266;
  line-height: 1.6;
}

.pattern-desc p {
  margin: 5px 0;
}

.input-field {
  margin: 0 5px;
  padding: 5px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  min-width: 80px;
}

@media (max-width: 768px) {
  .stat-item {
    min-width: 90px;
  }
  
  .pattern-grid {
    grid-template-columns: 1fr;
  }
  
  .title-stats {
    flex-direction: column;
  }
}
</style> 