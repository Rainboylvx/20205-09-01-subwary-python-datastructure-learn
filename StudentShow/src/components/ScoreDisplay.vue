<template>
  <div class="score-display">
    <div class="score-card">
      <h4>您的得分</h4>
      <div class="score-value">{{ currentScore }}/{{ totalScore }}</div>
      <div class="score-percentage">{{ scorePercentage }}%</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// 定义 props
const props = defineProps({
  currentScore: {
    type: Number,
    required: true,
    default: 0
  },
  totalScore: {
    type: Number,
    required: true,
    default: 100
  }
})

// 计算百分比
const scorePercentage = computed(() => {
  if (props.totalScore === 0) return 0
  return Math.round((props.currentScore / props.totalScore) * 100)
})
</script>

<style scoped>
.score-display {
  margin-top: 20px;
  margin-bottom: 20px;
  text-align: center;
}

.score-card {
  display: inline-block;
  padding: 20px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  min-width: 200px;
}

.score-card h4 {
  margin: 0 0 10px 0;
  font-size: 16px;
  font-weight: 500;
  opacity: 0.9;
}

.score-value {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.score-percentage {
  font-size: 14px;
  opacity: 0.8;
  font-weight: 500;
}
</style>
