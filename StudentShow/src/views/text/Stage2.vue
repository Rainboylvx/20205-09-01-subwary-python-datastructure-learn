<template>
  <stage-template :menu-items="menuItems" :anchors="anchors" :show-buzzer="true"
    :on-section-change="handleSectionChange">
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究活动：文旅宣传的文字在能新媒体平台上传播的原理是什么？</h2>
        <div class="stage-content">
          <h3>1. 文字编码的方式是什么？</h3>
          <p class="intro-text">
            通过老师提供的微课，或在网络上搜索相关内容，明确文字编码的对象，编码的基本方式，编码规则的发展等。
          </p>
          
          <div class="video-display">
            <h4>微课：文字编码的方式</h4>
            <video controls width="100%" src="/text/文字编码的方式——微课.mp4"></video>
          </div>
          
          <div class="encoding-concepts">
            <div class="concept-item">
              <div class="concept-title">文字编码的基本原理</div>
              <div class="concept-desc">
                <p>文字编码是将字符映射为数字，以便计算机能够处理和存储文本信息</p>
                <p>不同的编码规则用于支持不同语言和字符集的需求</p>
              </div>
            </div>
            
            <div class="concept-item">
              <div class="concept-title">常见编码规则</div>
              <div class="concept-desc">
                <p>ASCII: 最早的文字编码方案，但仅支持英文和基本符号</p>
                <p>GB2312/GBK: 中文编码标准，支持绝大多数汉字</p>
                <p>Unicode/UTF-8: 国际通用编码，支持几乎所有语言的字符</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">ASCII编码表探究</h2>
        <div class="stage-content">
          <h3>2. ASCII编码表</h3>
          <p class="intro-text">
            ASCII（American Standard Code for Information Interchange，美国信息交换标准代码）是基于拉丁字母的一套电脑编码系统，
            主要用于显示现代英语和其他西欧语言。
          </p>
          
          <div class="resource-link">
            <span class="pointer-animation">👉</span>
            <el-button type="primary" @click="openASCIILink">
              <i class="el-icon-link"></i> 打开ASCII编码表（百度百科）
            </el-button>
          </div>
          
          <div class="ascii-table">
            <h4>ASCII编码表基本部分</h4>
            <table>
              <thead>
                <tr>
                  <th>十进制</th>
                  <th>十六进制</th>
                  <th>字符</th>
                  <th>十进制</th>
                  <th>十六进制</th>
                  <th>字符</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>65</td>
                  <td>41</td>
                  <td>A</td>
                  <td>97</td>
                  <td>61</td>
                  <td>a</td>
                </tr>
                <tr>
                  <td>66</td>
                  <td>42</td>
                  <td>B</td>
                  <td>98</td>
                  <td>62</td>
                  <td>b</td>
                </tr>
                <tr>
                  <td>67</td>
                  <td>43</td>
                  <td>C</td>
                  <td>99</td>
                  <td>63</td>
                  <td>c</td>
                </tr>
                <tr>
                  <td>48</td>
                  <td>30</td>
                  <td>0</td>
                  <td>32</td>
                  <td>20</td>
                  <td>空格</td>
                </tr>
                <tr>
                  <td>49</td>
                  <td>31</td>
                  <td>1</td>
                  <td>33</td>
                  <td>21</td>
                  <td>!</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">文字编码实践</h2>
        <div class="stage-content">
          <h3>3. 利用在线工具查询编码</h3>
          <p class="intro-text">
            使用在线编码工具可以方便地查询不同文字在各种编码规则下的数据编码。下面请尝试查询"颍"字的二进制编码。
          </p>
          
          <div class="tool-description">
            <h4>在线编码工具使用说明</h4>
            <p>点击下方按钮，打开在线编码转换工具，尝试输入"颍"字，查看其在不同编码下的二进制表示。</p>
            <div class="tool-button">
              <span class="pointer-animation">👉</span>
              <el-button type="primary" @click="openEncodingTool">
                <i class="el-icon-link"></i> 打开字符编码转换工具
              </el-button>
            </div>
          </div>
          
          <div class="encoding-example">
            <h4>编码示例</h4>
            <div class="example-content">
              <p><strong>汉字：</strong> 颍</p>
              <p><strong>Unicode编码：</strong> U+9895</p>
              <p><strong>UTF-8编码：</strong> E9 A2 95</p>
              <p><strong>二进制表示：</strong> 1110 1001 1010 0010 1001 0101</p>
              <p><strong>GBK编码：</strong> B7 F3</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">文字编码总结</h2>
        <div class="stage-content">
          <p class="intro-text">
            通过上述探究，我们了解了文字编码的基本原理和不同编码规则。下面请根据所学知识回答以下问题：
          </p>
          
          <question-card 
            title="text-s2-问题1"
            :base-score="3"
            group="text"
          >
            <p>1．文字编码的对象是：<input type="text" class="input-field" placeholder="请输入..." />、<input type="text" class="input-field" placeholder="请输入..." />、标点符号、控制符、汉字等，文字编码的基本方式是将每一个字符对应
              <select class="select-field">
                <option value="">请选择</option>
                <option value="唯一">唯一</option>
                <option value="任意">任意</option>
              </select>
            的数字编码。</p>
          </question-card>
          
          <question-card 
            title="text-s2-问题2"
            :base-score="3"
            group="text"
          >
            <p>2.文字编码的发展：</p>
            <table class="dev-table">
              <thead>
                <tr>
                  <th>发展</th>
                  <th>编码规范</th>
                  <th>编码对象</th>
                  <th>占用空间</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>西文兴起</td>
                  <td><input type="text" class="input-field input-sm" placeholder="请输入..."/>编码</td>
                  <td>西文字符</td>
                  <td><input type="text" class="input-field input-sm" placeholder="请输入..."/></td>
                </tr>
                <tr>
                  <td>中文应用</td>
                  <td>GB 2312</td>
                  <td>汉字及字符6763个</td>
                  <td>双字节</td>
                </tr>
                <tr>
                  <td></td>
                  <td>GBK</td>
                  <td>汉字及字符23940个</td>
                  <td>双字节</td>
                </tr>
                <tr>
                  <td></td>
                  <td>GB 18030</td>
                  <td>汉字及字符27533个</td>
                  <td><input type="text" class="input-field input-sm" placeholder="请输入..."/></td>
                </tr>
                <tr>
                  <td>世界通用</td>
                  <td>Unicode</td>
                  <td>世界语言及字符</td>
                  <td>两字节或四字节</td>
                </tr>
                <tr>
                  <td></td>
                  <td><input type="text" class="input-field input-sm" placeholder="请输入..."/></td>
                  <td>世界语言及字符</td>
                  <td>可变字节长度</td>
                </tr>
              </tbody>
            </table>
          </question-card>
          
          <question-card 
            title="text-s2-问题3"
            :base-score="3"
            group="text"
          >
            <p>3. 在ASCII编码中，字母A的二进制编码是<input type="text" class="input-field" placeholder="请输入..." />，对应的十进制是<input type="text" class="input-field" placeholder="请输入..." />。利用在线工具查询，在unicode编码中，"颍"字的Unicode二进制编码是：<input type="text" class="input-field" placeholder="请输入..." />，占用两个字节。</p>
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
import { ElMessage } from 'element-plus'

console.log('StudentShow Text Stage2.vue: 组件初始化')

// 用户信息
const userStore = useUserStore()

const stageStore = useStageStore()

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

// 菜单项数据
const menuItems = reactive([
  '文字编码基础',
  'ASCII编码表',
  '在线编码工具',
  '知识总结'
])

// 页面锚点
const anchors = reactive(['encoding-basics', 'ascii-table', 'encoding-tool', 'summary'])

// 处理章节切换事件
const handleSectionChange = (index) => {
  console.log('StudentShow Text Stage2.vue: 章节已切换到', index)
}

// 打开ASCII编码表
const openASCIILink = () => {
  window.open('https://baike.baidu.com/item/ASCII/309296', '_blank')
  ElMessage.success('已在新窗口打开ASCII编码表页面')
}

// 打开编码转换工具
const openEncodingTool = () => {
  window.open('https://www.lddgo.net/string/char-encode', '_blank')
  ElMessage.success('已在新窗口打开字符编码转换工具')
}

onMounted(() => {
  console.log('StudentShow Text Stage2.vue: 组件已挂载')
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

.resource-link {
  margin: 20px 0;
  text-align: center;
}

.ascii-table {
  margin: 20px 0;
  overflow-x: auto;
}

.ascii-table h4 {
  margin-bottom: 15px;
  color: #409eff;
}

.ascii-table table {
  width: 100%;
  border-collapse: collapse;
}

.ascii-table th, .ascii-table td {
  border: 1px solid #ebeef5;
  padding: 12px 15px;
  text-align: center;
}

.ascii-table th {
  background-color: #f5f7fa;
  color: #303133;
}

.ascii-table tr:hover {
  background-color: #f5f7fa;
}

.tool-description {
  margin: 20px 0;
  background-color: #f0f9eb;
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid #67c23a;
}

.tool-description h4 {
  color: #67c23a;
  margin-bottom: 10px;
}

.tool-button {
  margin-top: 15px;
  text-align: center;
}

.encoding-example {
  margin-top: 30px;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
}

.encoding-example h4 {
  color: #409eff;
  margin-bottom: 15px;
}

.example-content {
  line-height: 1.8;
}

.example-content p {
  margin: 5px 0;
}

.input-field {
  margin: 0 5px;
  padding: 5px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  min-width: 80px;
}

.input-sm {
  min-width: 40px;
}

.dev-table {
  width: 100%;
  border-collapse: collapse;
  margin: 10px 0;
}

.dev-table th, .dev-table td {
  border: 1px solid #dcdfe6;
  padding: 8px;
  text-align: center;
}

.dev-table th {
  background-color: #f5f7fa;
}

.select-field {
  padding: 5px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  margin: 0 5px;
}

@media (max-width: 768px) {
  .encoding-concepts {
    grid-template-columns: 1fr;
  }
  
  .ascii-table {
    font-size: 14px;
  }
  
  .ascii-table th, .ascii-table td {
    padding: 8px;
  }
  
  .dev-table {
    font-size: 14px;
  }
  
  .dev-table th, .dev-table td {
    padding: 5px;
  }
  
  .input-field, .select-field {
    font-size: 14px;
  }
}

.pointer-animation {
  display: inline-block;
  font-size: 24px;
  margin-right: 10px;
  animation: pointPulse 1.5s infinite;
  vertical-align: middle;
}

@keyframes pointPulse {
  0% {
    transform: translateX(0) scale(1);
    opacity: 0.7;
  }
  50% {
    transform: translateX(5px) scale(1.1);
    opacity: 1;
  }
  100% {
    transform: translateX(0) scale(1);
    opacity: 0.7;
  }
}
</style> 