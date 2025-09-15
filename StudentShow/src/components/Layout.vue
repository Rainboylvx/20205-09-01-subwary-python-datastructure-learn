<template>
  <div class="layout-container">
    <div class="layout-header">
      <slot name="header">
        <div class="header-placeholder">
          <p>头部区域</p>
        </div>
      </slot>
    </div>

    <!-- 左侧：Cytoscape.js 图形区域 -->
    <div class="left-section">
      <div class="graph-container">
        <slot name="graph">
          <div class="graph-placeholder">
            <p>图形区域</p>
          </div>
        </slot>
      </div>
    </div>

    <!-- 右侧：题目容器区域 -->
    <div class="right-section">
      <div class="content-container">
        <slot name="content">
          <div class="content-placeholder">
            <p>题目内容区域</p>
          </div>
        </slot>
      </div>
    </div>

  </div>
</template>

<script setup>
// 组件props
const props = defineProps({
  // 是否显示边框
  showBorder: {
    type: Boolean,
    default: true
  },
  // 左右比例
  leftRatio: {
    type: String,
    default: '1fr'
  },
  rightRatio: {
    type: String,
    default: '1fr'
  }
})
</script>

<style scoped>
.layout-container {
  max-width: 1400px;
  margin: 0 auto;
  height: 100vh;
  /* padding: 20px; */
  box-sizing: border-box;
  background: #f5f7fa;
  display: grid;
  grid-template-rows: 130px 1fr;
  grid-template-columns: 1fr 1fr;
  grid-template-areas: "header header"
    "left right";
  gap:10px;
  /* overflow: hidden; */
}


.left-section {
  grid-area: left;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.right-section {
  grid-area: right;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.graph-container {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.content-container {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  min-height: 0;
}

.graph-placeholder,
.content-placeholder,
.header-placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 16px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  background: #fafafa;
}

.header-section {
  text-align: center;
  padding: 20px;
}

.header-title {
  color: #2c3e50;
  font-size: 28px;
  margin-bottom: 10px;
  font-weight: 600;
}

.header-description {
  color: #5a6c7d;
  line-height: 1.6;
  margin: 0;
  font-size: 16px;
  max-width: 800px;
  margin: 0 auto;
}



/* 响应式布局 */
@media (max-width: 1024px) {
  .layout-grid {
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr;
  }

  .layout-container {
    height: auto;
    min-height: 100vh;
  }

  .left-section,
  .right-section {
    min-height: 400px;
  }
}

@media (max-width: 768px) {
  .layout-container {
    padding: 15px;
  }

  .layout-grid {
    gap: 15px;
  }

  .graph-container,
  .content-container {
    padding: 15px;
  }

  .left-section,
  .right-section {
    min-height: 350px;
  }
}

.layout-header {
  grid-area: header;
  width: 100%;
  /* background-color: red; */
  /* max-width: 1400px; */
  /* background-color: red; */
  /* margin: 0 auto; */
  display: grid;
  place-items: center;
}
</style>
