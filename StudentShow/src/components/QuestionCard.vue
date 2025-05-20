<template>
  <div class="question-card" :class="{ 'submitted': isSubmitted }">
    <div class="question-header">
      <div class="question-title">
        <h3>{{ title }}</h3>
        <span v-if="baseScore" class="question-score">{{ baseScore }}分</span>
      </div>
      <el-tag v-if="status" :type="tagType">{{ statusText }}</el-tag>
    </div>

    <div class="question-content" ref="contentRef">
      <slot></slot>
    </div>

    <!-- 可以一直提交 -->
    <div class="question-actions">
      <el-button type="primary" @click="submitAnswer" :loading="loading" :disabled="false">
        提交答案
      </el-button>
    </div>

    <div v-if="feedback" class="feedback-section">
      <el-alert :title="feedback" :type="feedbackType" :closable="false" show-icon></el-alert>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElNotification, ElMessage } from 'element-plus'
import { useStageStore } from '@/store/useStageStore'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  baseScore: {
    type: Number,
    default: 10
  },
  group: {
    type: String,
    default: 'audio' // 默认组为audio，可以根据实际需要修改
  },
  needTeacherCheck: {
    type: Boolean,
    default: true
  },
  /**
   * 预检查函数
   * 返回值为: questionData 里的 status: 'pending', 'completed', 'rejected'
   * 如果检查不通过，就会 throw 一个错误
   * 
   * 
   */
  preCheckFunction: {
    type: Function,
    default: null
  },
  // 有用户提供的 getHhtml
  getHmtlByUser: {
    type:Function,
    default:null
  }
})

// 引入store获取当前阶段
const stageStore = useStageStore()
const userStore = useUserStore()

// 状态管理
const contentRef = ref(null)
const loading = ref(false)
const status = ref('')  // 'pending', 'completed', 'rejected'
const feedback = ref('')
const isSubmitted = ref(false)

// 计算属性
const tagType = computed(() => {
  switch (status.value) {
    case 'pending': return 'warning'
    case 'completed': return 'success'
    case 'rejected': return 'danger'
    default: return 'info'
  }
})

const statusText = computed(() => {
  switch (status.value) {
    case 'pending': return '待审核'
    case 'completed': return '已通过'
    case 'rejected': return '已拒绝,可以重新提交'
    default: return '未提交'
  }
})

const feedbackType = computed(() => {
  switch (status.value) {
    case 'pending': return 'warning'
    case 'completed': return 'success'
    case 'rejected': return 'error'
    default: return 'info'
  }
})

// 获取表单元素值并生成HTML
const getFormattedHTML = () => {
  if (!contentRef.value) return ''

  if(props.getHmtlByUser){
    return props.getHmtlByUser(contentRef.value)
  }

  // 在克隆前先获取原始DOM中的select选中值
  const originalSelects = contentRef.value.querySelectorAll('select')
  const selectValues = Array.from(originalSelects).map(select => {
    // 增强获取select值的逻辑
    let hasValue = false
    let selectedIndex = select.selectedIndex
    let selectedText = ''
    let selectedValue = ''

    // 检查是否通过v-model设置了值
    if (select._vModels && select._vModels.size > 0) {
      const vModelValue = Array.from(select._vModels)[0].value
      if (vModelValue) {
        // 查找匹配v-model值的选项
        for (let i = 0; i < select.options.length; i++) {
          if (select.options[i].value === vModelValue) {
            selectedIndex = i
            selectedText = select.options[i].textContent
            selectedValue = vModelValue
            hasValue = true
            break
          }
        }
      }
    }

    // 如果没有通过v-model设置值，检查选中状态
    if (!hasValue) {
      selectedIndex = select.selectedIndex

      // 检查是否有有效选择
      // 1. 选中了非第一个选项
      // 2. 或者选中了第一个选项且该选项有值
      // 3. 或者只有唯一选项且该选项有值
      hasValue =
        (selectedIndex > 0) ||
        (selectedIndex === 0 && select.options[selectedIndex]?.value !== "") ||
        (select.options.length === 1 && select.options[0]?.value !== "");

      if (hasValue && selectedIndex >= 0 && selectedIndex < select.options.length) {
        selectedText = select.options[selectedIndex].textContent
        selectedValue = select.options[selectedIndex].value
      }
    }

    return {
      selectedIndex,
      selectedText,
      selectedValue,
      hasValue
    }
  })

  // 克隆DOM以避免修改原始DOM
  const clonedContent = contentRef.value.cloneNode(true)

  // 处理输入框
  const inputs = clonedContent.querySelectorAll('input[type="text"], input:not([type])')
  inputs.forEach(input => {
    if (input.value.trim()) {
      const span = document.createElement('span')
      span.innerHTML = `<strong><u>${input.value}</u></strong>`
      input.parentNode.replaceChild(span, input)
    } else {
      const span = document.createElement('span')
      span.innerHTML = `<u>___</u>`
      input.parentNode.replaceChild(span, input)
    }
  })

  // 处理单选框组
  const radioGroups = {}
  const radios = clonedContent.querySelectorAll('input[type="radio"]')
  radios.forEach(radio => {
    const name = radio.name
    if (!radioGroups[name]) radioGroups[name] = []
    radioGroups[name].push(radio)
  })

  // 处理每个单选框组
  Object.keys(radioGroups).forEach(groupName => {
    const group = radioGroups[groupName]
    const selectedRadio = group.find(radio => radio.checked)

    // 找到包含这组单选框的父元素(.radio-group)
    if (group.length > 0) {
      const radioGroup = group[0].closest('.radio-group')
      if (radioGroup) {
        const radioItems = radioGroup.querySelectorAll('.radio-item')

        radioItems.forEach(item => {
          const radio = item.querySelector('input[type="radio"]')
          const label = item.querySelector('label')

          if (radio && radio.checked && label) {
            item.style.backgroundColor = 'rgba(64, 158, 255, 0.2)'
            item.style.fontWeight = 'bold'
            item.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)'

            // 检查是否有data-src属性来确定是否添加媒体标签
            const mediaSrc = radio.getAttribute('data-src')
            if (mediaSrc) {
              // 根据data-src属性值的类型决定生成什么媒体标签
              let mediaTag = ''
              if (mediaSrc.match(/\.(mp3|wav|ogg|m4a)$/i)) {
                // 音频文件
                mediaTag = `<audio src="${mediaSrc}" controls>${label.textContent}</audio>`
              } else if (mediaSrc.match(/\.(mp4|webm|ogg|mov)$/i)) {
                // 视频文件
                mediaTag = `<video src="${mediaSrc}" controls>${label.textContent}</video>`
              } else if (mediaSrc.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) {
                // 图片文件
                mediaTag = `<img src="${mediaSrc}" alt="${label.textContent}" />`
              } else {
                // 默认为链接
                mediaTag = `<a href="${mediaSrc}">${label.textContent}</a>`
              }

              item.innerHTML = `<span><strong><u>${label.textContent}</u></strong> ${mediaTag}</span>`
            } else {
              item.innerHTML = `<span><strong><u>${label.textContent}</u></strong></span>`
            }
          } else if (!selectedRadio) {
            // 如果没有选择任何单选框，添加一个占位符
            radioGroup.innerHTML = `<div class="no-selection"><u>未选择</u></div>`
            return
          }
        })

        // 删除未选中的项
        if (selectedRadio) {
          radioItems.forEach(item => {
            const radio = item.querySelector('input[type="radio"]')
            if (radio && !radio.checked) {
              item.remove()
            }
          })
        }
      }
    }
  })

  // 处理复选框组
  const checkboxGroups = clonedContent.querySelectorAll('.checkbox-group')
  checkboxGroups.forEach(group => {
    const checkboxItems = group.querySelectorAll('.checkbox-item')
    const checkedItems = []

    checkboxItems.forEach(item => {
      const checkbox = item.querySelector('input[type="checkbox"]')
      const label = item.querySelector('label')

      if (checkbox && checkbox.checked && label) {
        checkedItems.push(label.textContent)
      }
    })

    if (checkedItems.length > 0) {
      const selectedDiv = document.createElement('div')
      selectedDiv.classList.add('selected-items')
      selectedDiv.innerHTML = `<strong><u>${checkedItems.join('、')}</u></strong>`
      group.innerHTML = ''
      group.appendChild(selectedDiv)
    } else {
      group.innerHTML = `<div class="no-selection"><u>未选择</u></div>`
    }
  })

  // 处理下拉选择框 - 使用之前保存的选中值
  const selects = clonedContent.querySelectorAll('select')
  selects.forEach((select, index) => {
    // 使用保存的状态
    if (index < selectValues.length) {
      const selectData = selectValues[index]

      if (selectData.hasValue) {
        const span = document.createElement('span')
        span.innerHTML = `<strong><u>${selectData.selectedText}</u></strong>`
        select.parentNode.replaceChild(span, select)

        console.log(`下拉框已选择: "${selectData.selectedText}" (值: "${selectData.selectedValue}")`)
      } else {
        console.log('下拉框未选择有效值')
        const span = document.createElement('span')
        span.innerHTML = `<u>___</u>`
        select.parentNode.replaceChild(span, select)
      }
    }
  })

  // 处理文本域
  const textareas = clonedContent.querySelectorAll('textarea')
  textareas.forEach(textarea => {
    if (textarea.value.trim()) {
      const div = document.createElement('div')
      div.innerHTML = `<strong><u>${textarea.value}</u></strong>`
      textarea.parentNode.replaceChild(div, textarea)
    } else {
      const div = document.createElement('div')
      div.innerHTML = `<u>___</u>`
      textarea.parentNode.replaceChild(div, textarea)
    }
  })

  return clonedContent.innerHTML
}

// 提交答案
const submitAnswer = async () => {
  loading.value = true

  // 检查所有必填项是否已填写
  const inputs = contentRef.value.querySelectorAll('input')
  const selects = contentRef.value.querySelectorAll('select')
  const textareas = contentRef.value.querySelectorAll('textarea')

  // 检查input
  for (const input of inputs) {
    if (!input.value.trim()) {
      if (input.classList.contains('el-select__input')) continue;
      console.log(input)
      ElMessage.warning('请填写所有输入项')
      loading.value = false
      return
      
    }
  }

  // 检查select 
  for (const select of selects) {
    if (!select.value || select.value === '') {
      ElMessage.warning('请选择所有下拉选项')
      loading.value = false
      return
    }
  }

  // 检查textarea
  for (const textarea of textareas) {
    if (!textarea.value.trim()) {
      ElMessage.warning('请填写所有文本框')
      loading.value = false
      return
    }
  }

  let question_status = 'pending'
  try {
    if (props.preCheckFunction) {
      const result = props.preCheckFunction()
      //
      if (result.status !== 'pending') {
        question_status = result.status
        ElMessage.warning(result.message)
        loading.value = false
        return
      }
    }
  } catch (error) {
    console.error('预检查失败:', error)
    ElMessage.error('检查失败: ' + error.message)
    loading.value = false
    return
  }

  try {
    // 确保所有表单元素都更新了其DOM值
    // 特别处理select元素
    const selects = contentRef.value.querySelectorAll('select')
    selects.forEach(select => {
      if (select._vModels && select._vModels.size > 0) {
        // 对于v-model绑定的select，确保DOM元素值与v-model一致
        const vModel = Array.from(select._vModels)[0]
        if (vModel.value) {
          // 找到与v-model值匹配的选项并选中它
          for (let i = 0; i < select.options.length; i++) {
            if (select.options[i].value === vModel.value) {
              select.selectedIndex = i
              break
            }
          }
        }
      }
    })

    // 获取处理后的HTML
    const htmlContent = getFormattedHTML()
    console.log('question answer is : ' ,htmlContent)

    // 准备提交的数据
    const questionData = {
      title: props.title,
      description: props.title, // 可以添加更详细的描述
      group: props.group,
      stage: stageStore.currentStage, // 从store获取当前阶段
      needTeacherCheck: props.needTeacherCheck,
      baseScore: props.baseScore,
      answer: htmlContent,
      status: question_status
    }

    // 检查问题是否已提交
    try {
      const existingQuestions = await questionApi.getQuestions({
        stage: stageStore.currentStage,
        group: props.group
      })

      const existingQuestion = existingQuestions.find(q =>
        q.title === props.title
      )

      if (existingQuestion && existingQuestion.status !== 'rejected') {
        //if (existingQuestion.answeredBy?._id !== userStore.user.id) {
        ElNotification({title:'提交成功!',message:'但是有同学提交的比你更快哦😲!',type:'warning'})
        loading.value = false
        return
        //}
      }
    } catch (err) {
      console.error('检查问题状态失败:', err)
    }

    // 发送答案到服务器
    const response = await questionApi.createQuestion(questionData)

    // 处理响应
    isSubmitted.value = true
    status.value = 'pending'
    feedback.value = '回答已提交，等待教师审核'

    ElNotification({
      title: '提交成功',
      message: feedback.value,
      type: 'success'
    })

  } catch (error) {
    console.error('提交答案失败:', error)

    ElNotification({
      title: '提交失败',
      message: error.response?.data?.msg || '未知错误',
      type: 'error'
    })
  } finally {
    loading.value = false
  }
}

// 在组件挂载时检查问题状态
onMounted(async () => {
  try {
    const questions = await questionApi.getQuestions({
      stage: stageStore.currentStage,
      group: props.group
    })

    const question = questions.find(q =>
      q.title === props.title
    )

    if (question) {
      status.value = question.status
      isSubmitted.value = true

      if (question.answeredBy?._id === userStore.user.id) {
        feedback.value = '您已回答此问题'
      } else {
        feedback.value = '此问题已被其他用户先回答'
      }
    }
  } catch (err) {
    console.error('获取问题状态失败:', err)
  }
})
</script>

<style scoped>
.question-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 16px;
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.question-card.submitted {
  border-left: 4px solid #67c23a;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.question-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.question-title h3 {
  margin: 0;
  font-size: 18px;
  color: #303133;
}

.question-score {
  color: #f56c6c;
  font-weight: bold;
  font-size: 14px;
}

.question-content {
  margin-bottom: 16px;
  color: #606266;
  line-height: 1.6;
}

.question-actions {
  margin-top: 16px;
}

.feedback-section {
  margin-top: 16px;
}

/* 表单元素样式 */
.question-content :deep(input[type="text"]),
.question-content :deep(input:not([type])) {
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

.question-content :deep(input[type="text"]:focus),
.question-content :deep(input:not([type]):focus) {
  border-bottom: 2px solid #409eff;
  background-color: rgba(64, 158, 255, 0.05);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.question-content :deep(select) {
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
  transition: all 0.3s;
}

.question-content :deep(select:focus) {
  border-bottom: 2px solid #409eff;
  background-color: rgba(64, 158, 255, 0.05);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.question-content :deep(textarea) {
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
  transition: all 0.3s;
}

.question-content :deep(textarea:focus) {
  border: 1px solid #409eff;
  background-color: rgba(64, 158, 255, 0.05);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.question-content :deep(input[type="radio"]),
.question-content :deep(input[type="checkbox"]) {
  margin-right: 6px;
  cursor: pointer;
  accent-color: #409eff;
}

.question-content :deep(label) {
  margin-right: 12px;
  cursor: pointer;
  user-select: none;
}

/* 自定义单选框和复选框的样式 */
.question-content :deep(.radio-group),
.question-content :deep(.checkbox-group) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 8px 0;
}

.question-content :deep(.radio-item),
.question-content :deep(.checkbox-item) {
  display: flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 4px;
  background-color: rgba(245, 247, 250, 0.5);
  transition: all 0.3s;
}

.question-content :deep(.radio-item:hover),
.question-content :deep(.checkbox-item:hover) {
  background-color: rgba(64, 158, 255, 0.1);
}

/* 输入时的反馈样式 */
.question-content :deep(input:not(:placeholder-shown)),
.question-content :deep(select:not(:placeholder-shown)),
.question-content :deep(textarea:not(:placeholder-shown)) {
  border-color: #67c23a;
}

/* 如果使用了必填标记 */
.question-content :deep(.required::after) {
  content: '*';
  color: #f56c6c;
  margin-left: 4px;
}
</style>