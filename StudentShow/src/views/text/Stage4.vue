<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究问题四：如何将宣传的文字素材转换成更具传播力的编码形式？</h2>
        <div class="stage-content">
          <p class="intro-text">
            为了提高文旅宣传的传播效果，我们需要掌握将普通文字素材转换为更具传播力的编码形式的方法。
            本节将探讨八里河风景区宣传标题的创作，通过合理运用各类字符，制作具有传播力的宣传标题。
          </p>
          
          <div class="promotion-section">
            <h3>八里河风景区宣传标题创作</h3>
            <p class="instruction-text">
              为了宣传颍上县5A级景区——八里河风景区，你可能会用到哪些字符来拟定更吸引人的标题？
            </p>
            
            <div class="character-tips">
              <h4>可用字符提示</h4>
              <div class="tips-grid">
                <div class="tip-item">
                  <div class="tip-icon"><i class="el-icon-document"></i></div>
                  <div class="tip-content">
                    <p><strong>文字</strong></p>
                    <p>中文、英文、其他外语</p>
                  </div>
                </div>
                <div class="tip-item">
                  <div class="tip-icon"><i class="el-icon-info"></i></div>
                  <div class="tip-content">
                    <p><strong>数字、标点符号</strong></p>
                    <p>123...、!?""...</p>
                  </div>
                </div>
                <div class="tip-item">
                  <div class="tip-icon"><i class="el-icon-star-on"></i></div>
                  <div class="tip-content">
                    <p><strong>表情符号</strong></p>
                    <p>😊🌿🏞️🌊...</p>
                  </div>
                </div>
                <div class="tip-item">
                  <div class="tip-icon"><i class="el-icon-share"></i></div>
                  <div class="tip-content">
                    <p><strong>平台参与话题符号</strong></p>
                    <p>#话题 @提及...</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="special-chars">
              <h4>特殊符号与表情资源</h4>
              <p>如果需要一些特殊符号或表情，可以点击下方链接查找：</p>
              <div class="resource-link">
                <el-button type="primary" @click="openUnicodeChars">
                  <i class="el-icon-link"></i> Unicode编码表 - 特殊字符大全
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">创作实践</h2>
        <div class="stage-content">
          <question-card 
            title="text-s4-标题创作"
            :base-score="10"
            group="text"
          >
            <h3>请根据以上探究：</h3>
            <p class="task-desc">请为八里河风景区宣传拟定两个吸引人的标题。</p>
            <div class="title-inputs">
              <div class="title-input-group">
                <div class="input-label">标题一：</div>
                <div class="input-field">
                  <el-input 
                    v-model="titleOne" 
                    placeholder="请输入吸引人的标题..." 
                    maxlength="50"
                    show-word-limit
                  ></el-input>
                </div>
              </div>
              <div class="title-input-group">
                <div class="input-label">标题二：</div>
                <div class="input-field">
                  <el-input 
                    v-model="titleTwo" 
                    placeholder="请输入另一个吸引人的标题..." 
                    maxlength="50"
                    show-word-limit
                  ></el-input>
                </div>
              </div>
              
            </div>
          </question-card>

          <div v-if="submitted" class="title-preview">
            <h4>你创作的标题</h4>
            <div class="preview-container">
              <div class="preview-item">
                <div class="preview-label">标题一</div>
                <div class="preview-content">{{ titleOne }}</div>
                <div class="preview-analysis">
                  <p><strong>字符统计：</strong></p>
                  <div class="char-stats">
                    <div class="char-stat-item">
                      <span>汉字: {{ getCharCount(titleOne, 'chinese') }}</span>
                    </div>
                    <div class="char-stat-item">
                      <span>英文: {{ getCharCount(titleOne, 'english') }}</span>
                    </div>
                    <div class="char-stat-item">
                      <span>数字: {{ getCharCount(titleOne, 'number') }}</span>
                    </div>
                    <div class="char-stat-item">
                      <span>符号: {{ getCharCount(titleOne, 'symbol') }}</span>
                    </div>
                    <div class="char-stat-item">
                      <span>表情: {{ getCharCount(titleOne, 'emoji') }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="preview-item">
                <div class="preview-label">标题二</div>
                <div class="preview-content">{{ titleTwo }}</div>
                <div class="preview-analysis">
                  <p><strong>字符统计：</strong></p>
                  <div class="char-stats">
                    <div class="char-stat-item">
                      <span>汉字: {{ getCharCount(titleTwo, 'chinese') }}</span>
                    </div>
                    <div class="char-stat-item">
                      <span>英文: {{ getCharCount(titleTwo, 'english') }}</span>
                    </div>
                    <div class="char-stat-item">
                      <span>数字: {{ getCharCount(titleTwo, 'number') }}</span>
                    </div>
                    <div class="char-stat-item">
                      <span>符号: {{ getCharCount(titleTwo, 'symbol') }}</span>
                    </div>
                    <div class="char-stat-item">
                      <span>表情: {{ getCharCount(titleTwo, 'emoji') }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="feedback">
              <p>好的标题通常包含多种字符类型，能够吸引眼球并引发共鸣。你的标题创作已完成！</p>
            </div>
          </div>
          
          <div class="title-examples">
            <h4>宣传标题示例及特点</h4>
            <div class="example-grid">
              <div class="example-item">
                <div class="example-title">🌊八里河风景区|这里藏着安徽的"小九寨"，美到窒息！</div>
                <div class="example-points">
                  <p>特点：使用表情符增强视觉吸引力，分隔符增加层次感，引号强调独特性，感叹号增强情感表达</p>
                </div>
              </div>
              <div class="example-item">
                <div class="example-title">春日限定 · 八里河的人间仙境，错过再等一年😭</div>
                <div class="example-points">
                  <p>特点：使用季节限定制造稀缺感，中间点分隔增加韵律感，表情符表达情感共鸣</p>
                </div>
              </div>
              <div class="example-item">
                <div class="example-title">【超全攻略】24小时畅游八里河，这条路线98%的人不知道！</div>
                <div class="example-points">
                  <p>特点：使用方括号分类标签，数字增加具体感和可信度，感叹号强调独特性</p>
                </div>
              </div>
              <div class="example-item">
                <div class="example-title">探秘八里河：隐藏在皖北的5A级秘境，你确定不来看看？</div>
                <div class="example-points">
                  <p>特点：使用冒号创建内容预期，强调景区级别，疑问句式引发好奇心</p>
                </div>
              </div>
            </div>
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
import { ElMessage } from 'element-plus'
import StageTemplate from '@/components/StageTemplate.vue'
import QuestionCard from '@/components/QuestionCard.vue'

console.log('StudentShow Text Stage4.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '标题创作准备', 
  '创作与提交'
])

// 页面锚点
const anchors = reactive(['title-preparation', 'title-creation'])

/**
 * 处理章节切换事件
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  console.log('StudentShow Text Stage4.vue: 章节已切换到', index)
}

const stageStore = useStageStore()
const userStore = useUserStore()

// 用户输入的标题
const titleOne = ref('')
const titleTwo = ref('')
const submitted = ref(false)

// 判断是否可以提交
const canSubmit = computed(() => {
  return titleOne.value.trim().length > 0 && titleTwo.value.trim().length > 0
})

// 提交标题
const submitTitles = () => {
  if (!canSubmit.value) {
    ElMessage.warning('请输入两个标题后再提交')
    return
  }
  
  submitted.value = true
  ElMessage.success('标题提交成功！')
}

// 获取字符统计
const getCharCount = (text, type) => {
  if (!text) return 0
  
  let count = 0
  
  for (let i = 0; i < text.length; i++) {
    const char = text.charAt(i)
    
    if (type === 'chinese' && /[\u4e00-\u9fa5]/.test(char)) {
      count++
    } else if (type === 'english' && /[a-zA-Z]/.test(char)) {
      count++
    } else if (type === 'number' && /[0-9]/.test(char)) {
      count++
    } else if (type === 'emoji' && /[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(text.substr(i, 2))) {
      count++
      i++ // 跳过代理对的第二个字符
    } else if (type === 'symbol' && !/[\u4e00-\u9fa5a-zA-Z0-9\s]/.test(char) && 
              !/[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(text.substr(i, 2))) {
      count++
    }
  }
  
  return count
}

// 打开Unicode字符表
const openUnicodeChars = () => {
  window.open('https://teshuzifu.cn/unicode.html', '_blank')
  ElMessage.success('已在新窗口打开Unicode编码表')
}

onMounted(() => {
  console.log('StudentShow Text Stage4.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.promotion-section {
  margin: 20px 0;
}

.promotion-section h3 {
  color: #409eff;
  margin-bottom: 15px;
}

.instruction-text {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
  padding: 10px;
  background-color: #ecf5ff;
  border-radius: 4px;
  border-left: 3px solid #409eff;
}

.character-tips {
  margin: 25px 0;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 15px;
}

.tip-item {
  background-color: white;
  border-radius: 6px;
  padding: 15px;
  display: flex;
  align-items: flex-start;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.tip-icon {
  font-size: 24px;
  color: #409eff;
  margin-right: 10px;
  padding-top: 3px;
}

.tip-content p {
  margin: 5px 0;
  line-height: 1.4;
}

.tip-content p:first-child {
  margin-top: 0;
}

.special-chars {
  margin-top: 30px;
  background-color: #f0f9eb;
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid #67c23a;
}

.special-chars h4 {
  color: #67c23a;
  margin-bottom: 10px;
}

.resource-link {
  margin-top: 15px;
  text-align: center;
}

.task-desc {
  font-size: 16px;
  margin-bottom: 20px;
}

.title-inputs {
  margin-top: 20px;
}

.title-input-group {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
}

.input-label {
  width: 80px;
  font-weight: bold;
}

.input-field {
  flex: 1;
}

.submit-button {
  margin-top: 20px;
  text-align: center;
}

.title-preview {
  margin-top: 30px;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
}

.title-preview h4 {
  color: #409eff;
  margin-bottom: 15px;
}

.preview-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.preview-item {
  background-color: white;
  border-radius: 6px;
  padding: 15px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.preview-label {
  font-weight: bold;
  color: #409eff;
  margin-bottom: 10px;
}

.preview-content {
  font-size: 18px;
  padding: 10px;
  background-color: #fafafa;
  border-radius: 4px;
  margin-bottom: 15px;
  word-break: break-all;
}

.preview-analysis {
  border-top: 1px solid #ebeef5;
  padding-top: 10px;
}

.char-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 5px;
}

.char-stat-item {
  background-color: #f5f7fa;
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 14px;
}

.feedback {
  margin-top: 20px;
  padding: 10px 15px;
  background-color: #f0f9eb;
  border-radius: 4px;
  border-left: 3px solid #67c23a;
  color: #67c23a;
}

.title-examples {
  margin-top: 30px;
}

.title-examples h4 {
  color: #409eff;
  margin-bottom: 15px;
}

.example-grid {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.example-item {
  background-color: #f5f7fa;
  border-radius: 6px;
  padding: 15px;
  transition: all 0.3s;
}

.example-item:hover {
  background-color: #ecf5ff;
}

.example-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #303133;
}

.example-points {
  font-size: 14px;
  color: #606266;
}

@media (max-width: 768px) {
  .tips-grid {
    grid-template-columns: 1fr;
  }
  
  .title-input-group {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .input-label {
    margin-bottom: 5px;
  }
  
  .char-stats {
    flex-direction: column;
  }
}
</style> 