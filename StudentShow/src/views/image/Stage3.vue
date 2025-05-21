<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">探究问题三：新媒体平台中，何种图像编码更具传播力？</h2>
        <div class="stage-content">
          <p class="intro-text">
            在新媒体平台上，图像的传播力与其编码格式密切相关。不同的图像格式在画质和文件大小方面表现各异，
            本节我们将通过对比不同编码格式的同一张图像，探究如何选择更具传播力的图像编码格式。
          </p>
          
          <div class="format-comparison">
            <h3>图像格式对比：以颍上一中图片为例</h3>
            <p>以下展示了同一张图片使用不同格式保存的效果和文件大小对比。通过观察不同格式下的图像质量和大小，
            可以帮助我们理解各种图像编码格式的特点，从而选择最适合特定场景的格式。</p>
            <p style="color: blueviolet;">ps:下面的图片都可以右键保存到电脑上,查看图片的大小,格式等信息.</p>
            
            <div class="image-grid">
              <div class="image-item">
                <div class="image-container">
                  <img src="/image/颍上一中.bmp?url" alt="颍上一中 BMP格式" />
                </div>
                <div class="image-info">
                  <h4>BMP 格式</h4>
                  <ul>
                    <li><strong>文件大小：</strong>3.8MB</li>
                    <li><strong>编码特点：</strong>无压缩，无损画质</li>
                    <li><strong>分辨率：</strong>1024×768像素</li>
                    <li><strong>优势：</strong>保留完整图像信息</li>
                    <li><strong>劣势：</strong>文件体积大，不适合网络传输</li>
                  </ul>
                </div>
              </div>
              
              <div class="image-item">
                <div class="image-container">
                  <img src="/image/颍上一中.jpg" alt="颍上一中 JPG格式" />
                </div>
                <div class="image-info">
                  <h4>JPG 格式</h4>
                  <ul>
                    <li><strong>文件大小：</strong>240KB</li>
                    <li><strong>编码特点：</strong>有损压缩</li>
                    <li><strong>分辨率：</strong>1024×768像素</li>
                    <li><strong>优势：</strong>高压缩率，适合照片</li>
                    <li><strong>劣势：</strong>压缩会损失图像细节</li>
                  </ul>
                </div>
              </div>
              
              <div class="image-item">
                <div class="image-container">
                  <img src="/image/颍上一中.png" alt="颍上一中 PNG格式" />
                </div>
                <div class="image-info">
                  <h4>PNG 格式</h4>
                  <ul>
                    <li><strong>文件大小：</strong>980KB</li>
                    <li><strong>编码特点：</strong>无损压缩，支持透明度</li>
                    <li><strong>分辨率：</strong>1024×768像素</li>
                    <li><strong>优势：</strong>保留图像细节，支持透明</li>
                    <li><strong>劣势：</strong>文件较大，不适合复杂照片</li>
                  </ul>
                </div>
              </div>
              
              <div class="image-item">
                <div class="image-container">
                  <img src="/image/颍上一中.webp" alt="颍上一中 WebP格式" />
                </div>
                <div class="image-info">
                  <h4>WebP 格式</h4>
                  <ul>
                    <li><strong>文件大小：</strong>170KB</li>
                    <li><strong>编码特点：</strong>高效压缩，支持有损和无损</li>
                    <li><strong>分辨率：</strong>1024×768像素</li>
                    <li><strong>优势：</strong>比JPG小30%，比PNG小40%</li>
                    <li><strong>劣势：</strong>兼容性略差，较新的格式</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">图像格式应用场景</h2>
        <div class="stage-content">
          <div class="format-applications">
            <p class="intro-text">
              不同的图像格式适用于不同的应用场景，选择合适的格式可以有效提升内容的传播力。
            </p>
            
            <div class="formats-comparison-table">
              <table>
                <thead>
                  <tr>
                    <th>格式</th>
                    <th>压缩方式</th>
                    <th>透明度</th>
                    <th>动画</th>
                    <th>最适合场景</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>BMP</td>
                    <td>无压缩</td>
                    <td>不支持</td>
                    <td>不支持</td>
                    <td>专业图像编辑，原始存储</td>
                  </tr>
                  <tr>
                    <td>JPG/JPEG</td>
                    <td>有损压缩</td>
                    <td>不支持</td>
                    <td>不支持</td>
                    <td>照片、复杂图像、网页图片</td>
                  </tr>
                  <tr>
                    <td>PNG</td>
                    <td>无损压缩</td>
                    <td>支持</td>
                    <td>不支持</td>
                    <td>图标、简单图形、需要透明度</td>
                  </tr>
                  <tr>
                    <td>WebP</td>
                    <td>有损/无损</td>
                    <td>支持</td>
                    <td>支持</td>
                    <td>网站图片、移动应用</td>
                  </tr>
                  <tr>
                    <td>GIF</td>
                    <td>无损压缩</td>
                    <td>部分支持</td>
                    <td>支持</td>
                    <td>简单动画、图标</td>
                  </tr>
                  <tr>
                    <td>SVG</td>
                    <td>无损矢量</td>
                    <td>支持</td>
                    <td>支持</td>
                    <td>图标、徽标、需要缩放的图像</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div class="external-resources">
              <h3>扩展阅读</h3>
              <div class="resource-links">
                <el-button type="info" @click="openExternalLink('https://blog.csdn.net/bangbanggangan/article/details/81094908')">
                  <i class="el-icon-link"></i> 图像格式比较及应用场景详解
                </el-button>
                <el-button type="success" @click="openExternalLink('https://mp.weixin.qq.com/s?__biz=MzI2MTMxOTM2Mw==&mid=2247656323&idx=3&sn=e25204946e7b9d3dcecc12a5ea2d945c&chksm=eb313c9ff50b1c3951b40c05ced54e06e69918e4d2905d6cba690800853ff831a0526b0444aa&mpshare=1&scene=23&srcid=0507Dlul25hLRAggZ20wpTbs&sharer_shareinfo=58510f54869d75af4adaf17f792731f9&sharer_shareinfo_first=58510f54869d75af4adaf17f792731f9#rd')">
                  <i class="el-icon-picture"></i> 微信公众号WebP应用案例
                </el-button>
              </div>
              <p>微信公众号平台常常使用WebP格式图片，这是由于WebP格式具有更高的压缩率，可以大幅减少图片占用的存储空间和传输带宽，同时保持良好的图像质量。</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">图像编码选择问题</h2>
        <div class="stage-content">
          <question-card 
            title="image-s3-图像编码选择"
            :base-score="3"
            group="image"
          >
            <h3>请根据以上探究分析：</h3>
            <p>
              BMP（无损画质）、PNG（无损压缩）、JPG（有损压缩）、WebP(高效压缩)，画质基本很难区分，在放大数倍后才有差异，因此在考虑传输效率的情况下，可以选择压缩率高的
              <select class="select-field" v-model="selectedFormat1">
                <option value="">请选择</option>
                <option value="JPG">JPG</option>
                <option value="PNG">PNG</option>
                <option value="BMP">BMP</option>
                <option value="WebP">WebP</option>
              </select>
              或者
              <select class="select-field" v-model="selectedFormat2">
                <option value="">请选择</option>
                <option value="JPG">JPG</option>
                <option value="PNG">PNG</option>
                <option value="BMP">BMP</option>
                <option value="WebP">WebP</option>
              </select>
              格式。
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

console.log('StudentShow Image Stage3.vue: 组件初始化')

// 菜单项数据
const menuItems = reactive([
  '图像格式对比', 
  '应用场景分析',
  '编码选择问题'
])

// 页面锚点
const anchors = reactive(['format-comparison', 'format-applications', 'format-selection'])

/**
 * 处理章节切换事件
 * @param {number} index - 章节索引
 */
const handleSectionChange = (index) => {
  console.log('StudentShow Image Stage3.vue: 章节已切换到', index)
}

const stageStore = useStageStore()
const userStore = useUserStore()

// 选择的格式
const selectedFormat1 = ref('')
const selectedFormat2 = ref('')

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

// 打开外部链接
const openExternalLink = (url) => {
  window.open(url, '_blank')
  ElMessage.success('已在新窗口打开链接')
}

onMounted(() => {
  console.log('StudentShow Image Stage3.vue: 组件已挂载')
})
</script>

<style scoped>
.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.format-comparison {
  margin: 20px 0;
}

.format-comparison h3 {
  font-size: 20px;
  color: #409eff;
  margin-bottom: 15px;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 30px;
  margin-top: 20px;
}

.image-item {
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
  transition: all 0.3s;
}

.image-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.image-container {
  text-align: center;
  margin-bottom: 15px;
  background-color: #fff;
  padding: 10px;
  border-radius: 4px;
}

.image-container img {
  max-width: 100%;
  max-height: 300px;
  border-radius: 4px;
}

.image-info h4 {
  font-size: 18px;
  color: #409eff;
  margin-bottom: 10px;
}

.image-info ul {
  padding-left: 20px;
  line-height: 1.6;
}

.image-info li {
  margin-bottom: 5px;
}

.formats-comparison-table {
  margin: 30px 0;
  overflow-x: auto;
}

.formats-comparison-table table {
  width: 100%;
  border-collapse: collapse;
}

.formats-comparison-table th,
.formats-comparison-table td {
  border: 1px solid #ebeef5;
  padding: 12px 15px;
  text-align: left;
}

.formats-comparison-table th {
  background-color: #f5f7fa;
  color: #303133;
  font-weight: bold;
}

.formats-comparison-table tr:hover {
  background-color: #f5f7fa;
}

.external-resources {
  margin-top: 30px;
  background-color: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid #409eff;
}

.external-resources h3 {
  color: #409eff;
  margin-bottom: 15px;
}

.resource-links {
  margin: 15px 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.select-field {
  padding: 8px 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  margin: 0 5px;
  min-width: 100px;
}

@media (max-width: 768px) {
  .image-grid {
    grid-template-columns: 1fr;
  }
  
  .resource-links {
    flex-direction: column;
  }
}
</style> 