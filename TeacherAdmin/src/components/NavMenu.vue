<template>
  <div class="nav-menu">
    <ul>
      <li 
        v-for="(item, index) in menuItems" 
        :key="index" 
        :class="{ active: currentIndex === index }"
        @click="navigate(index)"
      >
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  menuItems: {
    type: Array,
    required: true
  },
  currentIndex: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['navigate'])

const navigate = (index) => {
  emit('navigate', index)
}
</script>

<style scoped>
.nav-menu {
  position: fixed;
  top:50%;
  left:20px;
  transform: translateY(-50%);
  z-index: 100;
  /* background-color: #ccc; */
}

.nav-menu ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nav-menu li {
  font-weight: bolder;
  writing-mode: vertical-lr;
  width: auto;
  background-color: #ccc;
  padding: 10px;
  /* background-color: rgba(255, 255, 255, 0.9); */
  border-radius: 5px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  font-size: 14px;
  color: #606266;
}

.nav-menu li:hover {
  background-color: #409eff;
  color: white;
  transform: translateX(-5px);
}

.nav-menu li.active {
  background-color: #409eff;
  color: white;
  font-weight: bold;
}
</style> 