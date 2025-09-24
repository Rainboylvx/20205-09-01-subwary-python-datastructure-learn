<template>
  <Layout>
    <template #header>
      <div class="header-section">
        <h1 class="header-title">组{{ userStore.userGroup }}:实践任务三：交通网络形成</h1>
        <p class="header-description">
          请根据实际地图的站点之间的联系，形成交通站点的连接网络图，并进行路线分析。通过连接不同的站点，构建完整的交通网络，体验图论数据结构在实际应用中的重要作用。
        </p>
      </div>
    </template>
    <!-- 左侧：Cytoscape.js 交互网络图 -->
    <template #graph>
      <div class="graph-section">
        <h3 class="graph-title">交通网络构建工具</h3>
        <div class="graph-instructions">
          <p>💡 <strong>操作说明：</strong></p>
          <p>
            1.单击两个站点可以创建连接线
            2. 构建完整的交通网络图
            3. 选择起点和终点进行路线分析
          </p>
        </div>
        <div class="cytoscape-container" ref="cytoscapeContainer"></div>
        <div class="graph-controls">
          <div class="control-row">
            <el-button @click="clearAllEdges" type="warning" size="small">
              <el-icon>
                <Delete />
              </el-icon>
              清除所有连线
            </el-button>
            <el-button @click="resetGraph" type="info" size="small">
              <el-icon>
                <Refresh />
              </el-icon>
              重置图形
            </el-button>
            <el-button @click="addStation" type="primary" size="small" round plain class="add-station-btn">
              <el-icon>
                <Plus />
              </el-icon>
              添加站点
            </el-button>
          </div>
          <div class="connection-info">
            <p>已创建连接: <strong>{{ edgeCount }}</strong> 条</p>
          </div>
        </div>
      </div>
    </template>

    <!-- 右侧：题目和AI分析区域 -->
    <template #content>
      <div class="content-section" ref="contentSectionRef">
        <!-- 标题区域 -->
        <div class="stage-header">
          <h1 class="stage-title">实践任务三：交通网络形成</h1>
          <p class="stage-description">
            请根据实际地图的站点之间的联系，形成交通站点的连接网络图，并进行路线分析。
          </p>
        </div>

        <!-- 站点信息区域 -->
        <div class="stations-info">
          <h4>📍 所有站点信息</h4>
          <div class="stations-grid">
            <div v-for="(group, groupIndex) in allGroupsData" :key="groupIndex" class="group-stations">
              <h5>{{ group.lineName }}</h5>
              <div class="stations-list">
                <span v-for="station in group.stations" :key="station" class="station-tag"
                  :class="`group-${groupIndex + 1}`">
                  {{ station }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 路线分析区域 -->
        <div class="route-analysis">
          <h4>🚇 路线分析</h4>
          <div class="route-selector">
            <div class="selector-row">
              <div class="selector-item">
                <label>起点站：</label>
                <el-select v-model="startStation" placeholder="选择起点站" @change="handleStationChange">
                  <el-option v-for="station in allStations" :key="station" :label="station" :value="station" />
                </el-select>
              </div>
              <div class="selector-item">
                <label>终点站：</label>
                <el-select v-model="endStation" placeholder="选择终点站" @change="handleStationChange">
                  <el-option v-for="station in allStations" :key="station" :label="station" :value="station" />
                </el-select>
              </div>
            </div>

            <div class="analysis-button">
              <el-button type="primary" @click="analyzeRoute" :disabled="!canAnalyze" :loading="analyzing" size="large">
                <img src="@/assets/deepseek.svg" alt="DeepSeek" style="width: 20px; height: 20px; margin-right: 10px;">
                {{ isDeepSeekConfigured() ? 'DeepSeek AI 路线分析' : '本地算法路线分析' }}
              </el-button>

              <!-- API配置提示 -->
              <div v-if="!isDeepSeekConfigured()" class="api-config-tip">
                <el-alert title="DeepSeek AI未配置" description="要使用AI分析功能，请在 /src/config/deepseek.js 文件中配置您的API Key"
                  type="info" :closable="false" show-icon style="margin-top: 10px;" />
              </div>
            </div>
          </div>
        </div>

        <!-- AI分析结果按钮（结果以Modal显示） -->
        <div v-if="analysisResult" class="analysis-result">
          <el-button type="info" size="small" @click="showAnalysisModal = true">显示分析结果</el-button>
        </div>

        <!-- 路径高亮显示 -->
        <div v-if="highlightedPath.length > 0" class="path-highlight">
          <h4>🛤️ 推荐路径</h4>
          <div class="path-display">
            <div class="path-stations">
              <span v-for="(station, index) in highlightedPath" :key="station" class="path-station">
                {{ station }}
                <el-icon v-if="index < highlightedPath.length - 1" class="path-arrow">
                  <Right />
                </el-icon>
              </span>
            </div>
            <p class="path-info">总共 {{ highlightedPath.length }} 个站点，{{ highlightedPath.length - 1 }} 段路程</p>
          </div>
        </div>

        <!-- 提交区域 -->
        <div class="submit-section">
          <div class="submit-info">
            <h4>📤 提交网络图</h4>
            <p>完成网络构建和路线分析后，点击下方按钮提交您的作品</p>
          </div>
          <el-button type="success" size="large" @click="submitNetworkGraph" :loading="submitting"
            :disabled="edgeCount === 0 || hasSubmitted || !hasAnalyzed" class="submit-btn">
            <el-icon>
              <Upload />
            </el-icon>
            提交网络图
          </el-button>
        </div>
      </div>
    </template>
  </Layout>
  
  <!-- 分析结果 Modal -->
  <el-dialog
    v-model="showAnalysisModal"
    title="AI 分析结果"
    width="60%"
    :close-on-click-modal="false"
    :show-close="!analyzing"
    :close-on-press-escape="!analyzing"
    :draggable="false"
  >
    <div v-if="analysisResult" class="analysis-result-body">
      <div class="analysis-text">
        <p><strong>分析路径：</strong>{{ startStation }} → {{ endStation }}</p>
        <div class="ai-response">
          <div class="response-text" v-html="formatAIResponse(analysisResult.response)"></div>
        </div>
      </div>

      <div v-if="analysisResult.pythonCode" class="python-code">
        <h5>📝 生成的 Python 代码 (DFS算法)：</h5>
        <div class="code-container">
          <pre><code>{{ analysisResult.pythonCode }}</code></pre>
          <button
            style="cursor: pointer; background-color: #409eff; color: #fff; border: none; padding: 5px 10px; border-radius: 5px; position: absolute; right: 10px; top: 5px;"
            id="copy-code-btn">复制代码</button>
        </div>
      </div>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="showAnalysisModal = false" :disabled="analyzing">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/store/useUserStore'
import { questionApi, uploadApi } from '@/api'
import { celebtrate } from '@/api/confetti'
import { ElIcon } from 'element-plus'
import { Delete, Refresh, Cpu, CopyDocument, Right, Upload, Plus } from '@element-plus/icons-vue'
import { marked } from 'marked'
import Layout from '@/components/Layout.vue'
import cytoscape from 'cytoscape'
import { getStage3AllGroupsData, getAllStations, getAllCytoscapeElements, stationNodes, defaultStationNodesStyle, defaultStationNodesLineStyle } from '@/data/stationsData'
import { DEEPSEEK_CONFIG, isDeepSeekConfigured, getApiUrl, getHeaders, createChatRequest } from '@/config/deepseek'

console.log('Stage3.vue: 组件初始化')

const userStore = useUserStore()
const cytoscapeContainer = ref(null)
const contentSectionRef = ref(null)
let cy = null

// 响应式数据
const submitting = ref(false)
const hasSubmitted = ref(false)
const hasAnalyzed = ref(false)
const analyzing = ref(false)
const startStation = ref('')
const endStation = ref('')
const edgeCount = ref(0)
const analysisResult = ref(null)
const highlightedPath = ref([])
const userAddedStations = ref([])

const clipboard = ref(null)
const showAnalysisModal = ref(false)

// 使用导入的数据
const allGroupsData = getStage3AllGroupsData()

// 计算属性
const allStations = computed(() => {
  const base = getAllStations()
  const extras = userAddedStations.value
  return Array.from(new Set([...base, ...extras]))
})

const canAnalyze = computed(() => {
  return startStation.value &&
    endStation.value &&
    startStation.value !== endStation.value &&
    edgeCount.value > 0
})


// 方法
const initCytoscape = () => {
  if (!cytoscapeContainer.value) return

  // 使用新的数据结构获取所有站点元素
  const elements = getAllCytoscapeElements()

  // 为每个站点添加组别信息（用于颜色区分）
  elements.forEach(element => {
    const stationName = element.data.label
    // 根据站点名称确定所属组别
    let group = 1
    if (['人民广场', '卫星广场', '市政府', '华庆路'].includes(stationName)) {
      group = 2
    } else if (['电台街', '卫星广场', '职业学校', '长影世纪城'].includes(stationName)) {
      group = 3
    } else if (['硅谷广场', '华庆路', '福祉大路', '长影世纪城'].includes(stationName)) {
      group = 4
    }
    element.data.group = group
  })

  cy = cytoscape({
    container: cytoscapeContainer.value,
    elements: elements,
    style: [
      {
        selector: 'node',
        style: {
          ...defaultStationNodesStyle,
          'background-color': function (ele) {
            const group = ele.data('group')
            const colors = ['#409eff', '#67c23a', '#e6a23c', '#f56c6c']
            return colors[group - 1] || '#909399'
          },
        }
      },
      {
        selector: 'node.highlighted',
        style: {
          'border-color': '#ff6b6b',
          'border-width': '5px',
          'background-color': '#ff6b6b'
        }
      },
      {
        selector: 'node.selected',
        style: {
          'border-color': 'red',
          'border-width': '5px'
        }
      },
      {
        selector: 'edge',
        style: {
          ...defaultStationNodesLineStyle
        }
      },
      {
        selector: 'node.start-station',
        style: {
          'border-color': 'blue',
          'border-width': '7px',
          "width": "50px",
          height: "50px"
        }
      },
      {
        selector: 'node.end-station',
        style: {
          'border-color': 'red',
          'border-width': '7px',
          "width": "50px",
          height: "50px"
        }
      },
      {
        selector: 'edge.highlighted',
        style: {
          'width': 6,
          'line-color': '#ff6b6b',
        }
      }
    ],
    layout: {
      name: 'preset',
      positions: function (node) {
        const nodeData = stationNodes.find(n => n.data.id === node.id())
        return nodeData ? nodeData.position : { x: Math.random() * 400 + 50, y: Math.random() * 300 + 50 }
      }
    },
    userZoomingEnabled: false,
    userPanningEnabled: false,
    boxSelectionEnabled: false,
    autoungrabify: false
  })

  // 添加点击事件处理
  let selectedNode = null

  cy.on('tap', 'node', function (evt) {
    const node = evt.target

    if (!selectedNode) {
      // 选择第一个节点
      selectedNode = node
      node.addClass('selected')
    } else if (selectedNode === node) {
      // 取消选择
      selectedNode.removeClass('selected')
      selectedNode = null
    } else {
      // 选择第二个节点，创建连接
      const sourceId = selectedNode.id()
      const targetId = node.id()
      const edgeId = `edge-${sourceId}-${targetId}`

      // 检查是否已存在连接
      const existingEdge = cy.getElementById(edgeId)
      const reverseEdgeId = `edge-${targetId}-${sourceId}`
      const reverseEdge = cy.getElementById(reverseEdgeId)

      if (existingEdge.length === 0 && reverseEdge.length === 0) {
        // 创建新连接
        cy.add({
          data: {
            id: edgeId,
            source: sourceId,
            target: targetId
          }
        })

        edgeCount.value++
        ElMessage.success(`已创建连接：${selectedNode.data('label')} ↔ ${node.data('label')}`)
      } else {
        existingEdge.remove()
        reverseEdge.remove()
        edgeCount.value--
        ElMessage.success('删除这两个站点的连接')
      }

      // 重置选择状态
      selectedNode.removeClass('selected')
      selectedNode = null
    }
  })

  // 适配容器大小
  cy.fit()
  cy.center()
}

const clearAllEdges = () => {
  if (!cy) return

  ElMessageBox.confirm('确定要清除所有连线吗？', '确认操作', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    cy.edges().remove()
    edgeCount.value = 0
    ElMessage.success('已清除所有连线')
  }).catch(() => { })
}

const resetGraph = () => {
  if (!cy) return

  ElMessageBox.confirm('确定要重置整个图形吗？这将清除所有连线并重新布局。', '确认操作', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    cy.destroy()
    edgeCount.value = 0
    startStation.value = ''
    endStation.value = ''
    analysisResult.value = null
    highlightedPath.value = []
    hasAnalyzed.value = false
    nextTick(() => {
      initCytoscape()
    })
    ElMessage.success('图形已重置')
  }).catch(() => { })
}

// 添加新站点
const addStation = async () => {
  if (!cy) return

  try {
    const { value } = await ElMessageBox.prompt('请输入新站点名称(1.不要与现有站点名称重复, 2.添加站点之后，可以通过鼠标拖动改变其位置)', '添加站点', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputPlaceholder: '例如：新站点A',
      inputValidator: (val) => {
        const name = (val || '').trim()
        if (!name) return '站点名称不能为空'
        const existsInBase = getAllStations().includes(name)
        const existsInAdded = userAddedStations.value.includes(name)
        const existsInGraph = cy.nodes().some(n => n.data('label') === name)
        if (existsInBase || existsInAdded || existsInGraph) return '该站点名称已存在'
        return true
      }
    })

    const name = value.trim()

    // 放置在当前视图中心
    const extent = cy.extent()
    // const x = (extent.x1 + extent.x2) / 2
    // const y = (extent.y1 + extent.y2) / 2
    const x = Math.random() * (extent.x2 - extent.x1) + extent.x1
    const y = Math.random() * (extent.y2 - extent.y1) + extent.y1

    const nodeId = `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

    cy.add({
      data: { id: nodeId, label: name, group: 1 },
      position: { x, y }
    })

    userAddedStations.value.push(name)
    ElMessage.success(`已添加站点：${name}`)

  } catch (e) {
    // 用户取消或验证失败不提示错误
  }
}

const handleStationChange = () => {
  if (!cy) return

  // 清除之前的高亮
  cy.nodes().removeClass('start-station end-station')

  // 高亮起点和终点
  if (startStation.value) {
    const startNode = cy.nodes().filter(node => node.data('label') === startStation.value)
    startNode.addClass('start-station')
  }

  if (endStation.value) {
    const endNode = cy.nodes().filter(node => node.data('label') === endStation.value)
    endNode.addClass('end-station')
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    if (contentSectionRef.value) {
      contentSectionRef.value.scrollTop = contentSectionRef.value.scrollHeight
    }
  })
}

const analyzeRoute = async () => {
  if (!canAnalyze.value) {
    ElMessage.warning('请选择起点和终点，并确保网络中有连接')
    return
  }

  analyzing.value = true
  showAnalysisModal.value = true
  analysisResult.value = null // Reset before analysis
  highlightedPath.value = []

  try {
    // 获取网络数据
    const networkData = getNetworkData()

    // 调用AI分析, this function now streams the result into analysisResult
    const finalResult = await callDeepSeekAPI(networkData)

    // 高亮路径
    if (finalResult && finalResult.path && finalResult.path.length > 0) {
      highlightPath(finalResult.path)
      highlightedPath.value = finalResult.path
    }

    ElMessage.success('AI分析完成！')
    hasAnalyzed.value = true

  } catch (error) {
    console.error('AI分析失败:', error)
    ElMessage.error('AI分析失败，请重试')
  } finally {
    analyzing.value = false
  }
}

const getNetworkData = () => {
  const nodes = []
  const edges = []

  cy.nodes().forEach(node => {
    nodes.push({
      id: node.id(),
      label: node.data('label')
    })
  })

  cy.edges().forEach(edge => {
    const sourceLabel = edge.source().data('label')
    const targetLabel = edge.target().data('label')
    edges.push({
      from: sourceLabel,
      to: targetLabel
    })
  })

  return {
    nodes,
    edges,
    startStation: startStation.value,
    endStation: endStation.value
  }
}

const callDeepSeekAPI = async (networkData) => {
  if (!isDeepSeekConfigured()) {
    console.warn('DeepSeek API Key未配置，使用模拟响应')
    ElMessage.info('DeepSeek API未配置，使用本地算法分析')
    return await simulateAIResponse(networkData)
  }

  const prompt = `
作为一个交通路线规划专家，请分析以下地铁网络数据，并找出从"${networkData.startStation}"到"${networkData.endStation}"的可行路线。

网络数据：
站点: ${networkData.nodes.map(n => n.label).join(', ')}
连接关系: ${networkData.edges.map(e => `${e.from} ↔ ${e.to}`).join(', ')}

请提供：
1. 详细的路线分析
2. 推荐的最短路径
3. 使用深度优先搜索(DFS)算法的Python代码实现

图的数据机构样例:

\`\`\`python

  stations =  [
    {"name": "超强街", "isTransfer": true },
    ...
  ],

  # 邻接表，记录每个点相邻的点                    
  linklist = {
    "超强街": ["硅谷广场",...],
  }

\`\`\`
"isTransfer": 如果一个点它的度>=3,那么它就是换乘站,否则就是普通站。

注意遵循原则:
1. 不要使用函数计算出图的数据,而是直接给出图的数据.
2. 根据直接给出的数据,然后调用dfs函数进行计算

要求Python代码要完整可运行，包含图的构建和路径查找功能。
请用中文回答，并将Python代码放在\`\`\`python和\`\`\`之间。
`

  try {
    ElMessage.info('正在调用DeepSeek AI分析')

    analysisResult.value = {
      response: '',
      pythonCode: '',
      path: []
    }

    const response = await fetch(getApiUrl('/chat/completions'), {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(createChatRequest(prompt, {
        max_tokens: 3000,
        temperature: 0.3, // 降低温度以获得更稳定的结果
        stream: true
      }))
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`DeepSeek API请求失败: ${response.status} ${response.statusText} - ${errorText}`)
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let fullResponse = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      const chunk = decoder.decode(value)
      const lines = chunk.split('\n')

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const jsonStr = line.slice(6)
          if (jsonStr.trim() === '[DONE]') {
            break
          }
          try {
            const data = JSON.parse(jsonStr)
            if (data.choices && data.choices[0].delta && data.choices[0].delta.content) {
              const content = data.choices[0].delta.content
              analysisResult.value.response += content
              fullResponse += content
              scrollToBottom()
            }
          } catch (e) {
            console.error('JSON parsing error:', e)
          }
        }
      }
    }

    const pythonCodeMatch = fullResponse.match(/```python\n([\s\S]*?)\n```/)
    const pythonCode = pythonCodeMatch ? pythonCodeMatch[1] : generateDefaultPythonCode(networkData)
    const path = findShortestPath(networkData)

    analysisResult.value.pythonCode = pythonCode
    analysisResult.value.path = path

    return {
      response: fullResponse,
      pythonCode: pythonCode,
      path: path
    }

  } catch (error) {
    console.error('DeepSeek API调用失败:', error)
    ElMessage.warning(`AI服务调用失败: ${error.message}，使用本地分析`)
    return await simulateAIResponse(networkData)
  }
}

// 生成默认的Python代码（当AI响应中没有代码时使用）
const generateDefaultPythonCode = (networkData) => {
  return `# 地铁网络路径查找 - DFS算法实现
from collections import defaultdict

class MetroNetwork:
    def __init__(self):
        self.graph = defaultdict(list)
        self.stations = set()

    def add_connection(self, station1, station2):
        """添加站点连接"""
        self.graph[station1].append(station2)
        self.graph[station2].append(station1)
        self.stations.add(station1)
        self.stations.add(station2)

    def dfs_find_path(self, start, end, visited=None, path=None):
        """使用DFS算法查找路径"""
        if visited is None:
            visited = set()
        if path is None:
            path = []

        visited.add(start)
        path.append(start)

        if start == end:
            return path.copy()

        for neighbor in self.graph[start]:
            if neighbor not in visited:
                result = self.dfs_find_path(neighbor, end, visited, path)
                if result:
                    return result

        path.pop()
        visited.remove(start)
        return None

    def find_all_paths(self, start, end):
        """查找所有可能的路径"""
        all_paths = []

        def dfs_all_paths(current, target, visited, path):
            visited.add(current)
            path.append(current)

            if current == target:
                all_paths.append(path.copy())
            else:
                for neighbor in self.graph[current]:
                    if neighbor not in visited:
                        dfs_all_paths(neighbor, target, visited, path)

            path.pop()
            visited.remove(current)

        dfs_all_paths(start, end, set(), [])
        return all_paths

# 创建网络并添加连接
metro = MetroNetwork()

# 添加站点连接${networkData.edges.map(e => `\nmetro.add_connection("${e.from}", "${e.to}")`).join('')}

# 查找路径
start_station = "${networkData.startStation}"
end_station = "${networkData.endStation}"

print(f"正在查找从 {start_station} 到 {end_station} 的路径...")
path = metro.dfs_find_path(start_station, end_station)

if path:
    print(f"找到路径: {' → '.join(path)}")
    print(f"总站数: {len(path)}")
    print(f"需要经过: {len(path) - 1} 段路程")
else:
    print("未找到可行路径")

# 查找所有可能路径
all_paths = metro.find_all_paths(start_station, end_station)
print(f"\\n共找到 {len(all_paths)} 条可行路径:")
for i, path in enumerate(all_paths, 1):
    print(f"{i}. {' → '.join(path)} (共{len(path)}站)")`
}

const simulateAIResponse = async (networkData) => {
  // 模拟AI分析延迟
  await new Promise(resolve => setTimeout(resolve, 2000))

  // 使用简单的BFS算法找到路径
  const path = findShortestPath(networkData)

  const pythonCode = `# 地铁网络路径查找 - DFS算法实现
from collections import defaultdict, deque

class MetroNetwork:
    def __init__(self):
        self.graph = defaultdict(list)
        self.stations = set()

    def add_connection(self, station1, station2):
        """添加站点连接"""
        self.graph[station1].append(station2)
        self.graph[station2].append(station1)
        self.stations.add(station1)
        self.stations.add(station2)

    def dfs_find_path(self, start, end, visited=None, path=None):
        """使用DFS算法查找路径"""
        if visited is None:
            visited = set()
        if path is None:
            path = []

        visited.add(start)
        path.append(start)

        if start == end:
            return path.copy()

        for neighbor in self.graph[start]:
            if neighbor not in visited:
                result = self.dfs_find_path(neighbor, end, visited, path)
                if result:
                    return result

        path.pop()
        visited.remove(start)
        return None

    def find_all_paths(self, start, end):
        """查找所有可能的路径"""
        all_paths = []

        def dfs_all_paths(current, target, visited, path):
            visited.add(current)
            path.append(current)

            if current == target:
                all_paths.append(path.copy())
            else:
                for neighbor in self.graph[current]:
                    if neighbor not in visited:
                        dfs_all_paths(neighbor, target, visited, path)

            path.pop()
            visited.remove(current)

        dfs_all_paths(start, end, set(), [])
        return all_paths

# 创建网络并添加连接
metro = MetroNetwork()

# 添加站点连接${networkData.edges.map(e => `\nmetro.add_connection("${e.from}", "${e.to}")`).join('')}

# 查找路径
start_station = "${networkData.startStation}"
end_station = "${networkData.endStation}"

print(f"正在查找从 {start_station} 到 {end_station} 的路径...")
path = metro.dfs_find_path(start_station, end_station)

if path:
    print(f"找到路径: {' → '.join(path)}")
    print(f"总站数: {len(path)}")
    print(f"需要经过: {len(path) - 1} 段路程")
else:
    print("未找到可行路径")

# 查找所有可能路径
all_paths = metro.find_all_paths(start_station, end_station)
print(f"\\n共找到 {len(all_paths)} 条可行路径:")
for i, path in enumerate(all_paths, 1):
    print(f"{i}. {' → '.join(path)} (共{len(path)}站)")`

  return {
    response: `经过分析您构建的交通网络，从"${networkData.startStation}"到"${networkData.endStation}"${path ? `的推荐路径为：${path.join(' → ')}。这条路径共经过${path.length}个站点，需要${path.length - 1}段路程。` : '暂时没有找到直接连通的路径，请检查网络连接是否完整。'}

该网络包含${networkData.nodes.length}个站点和${networkData.edges.length}条连接线。网络的连通性${path ? '良好' : '需要改进'}，建议${path ? '保持当前的连接方式' : '增加更多站点间的连接以提高网络的可达性'}。`,
    pythonCode: pythonCode,
    path: path
  }
}

const findShortestPath = (networkData) => {
  // 构建图
  const graph = {}
  networkData.nodes.forEach(node => {
    graph[node.label] = []
  })

  networkData.edges.forEach(edge => {
    graph[edge.from].push(edge.to)
    graph[edge.to].push(edge.from)
  })

  // BFS查找最短路径
  const queue = [[networkData.startStation]]
  const visited = new Set([networkData.startStation])

  while (queue.length > 0) {
    const path = queue.shift()
    const current = path[path.length - 1]

    if (current === networkData.endStation) {
      return path
    }

    if (graph[current]) {
      for (const neighbor of graph[current]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor)
          queue.push([...path, neighbor])
        }
      }
    }
  }

  return null
}

const highlightPath = (path) => {
  if (!cy || !path || path.length === 0) return

  // 清除之前的高亮
  cy.nodes().removeClass('highlighted')
  cy.edges().removeClass('highlighted')

  // 高亮路径中的节点
  path.forEach(stationName => {
    const node = cy.nodes().filter(node => node.data('label') === stationName)
    node.addClass('highlighted')
  })

  // 高亮路径中的边
  for (let i = 0; i < path.length - 1; i++) {
    const from = path[i]
    const to = path[i + 1]

    const edge = cy.edges().filter(edge => {
      const sourceLabel = edge.source().data('label')
      const targetLabel = edge.target().data('label')
      return (sourceLabel === from && targetLabel === to) ||
        (sourceLabel === to && targetLabel === from)
    })

    edge.addClass('highlighted')
  }
}

const formatAIResponse = (response) => {
  try {
    return marked.parse(response || '')
  } catch (e) {
    return (response || '').replace(/\n/g, '<br>')
  }
}

const copyCode = async () => {
  if (!analysisResult.value?.pythonCode) return

  try {
    await navigator.clipboard.writeText(analysisResult.value.pythonCode)
    ElMessage.success('代码已复制到剪贴板')
  } catch (error) {
    console.error('复制失败:', error)
    ElMessage.error('复制失败，请手动选择复制')
  }
}

const submitNetworkGraph = async () => {
  if (edgeCount.value === 0) {
    ElMessage.warning('请先构建网络连接')
    return
  }

  submitting.value = true

  try {
    // 1. Get network graph image as a blob
    const blob = await cy.png({ output: 'blob', full: true, scale: 2 });

    // 2. Upload the image
    const formData = new FormData();
    formData.append('myImage', blob, `network-graph-${userStore.userGroup}-${Date.now()}.png`);

    const uploadResult = await uploadApi.uploadImage(formData);
    const imageUrl = uploadResult.file;

    // 3. Submit the question with the image URL
    const networkData = getNetworkData();
    const response = await questionApi.createQuestion({
      id: `stage3_group${userStore.userGroup}`,
      title: `实践任务三：交通网络形成`,
      description: '交通站点连接网络图构建和路线分析',
      group: userStore.userGroup,
      stage: 3,
      needTeacherCheck: true,
      isReviewed: true,
      baseScore: 50,
      questionType: 'network_construction',
      answer: JSON.stringify({
        networkData: networkData,
        imageUrl: imageUrl, // Add image URL to the answer
        edgeCount: edgeCount.value,
        analysisResult: analysisResult.value,
        highlightedPath: highlightedPath.value,
        timestamp: new Date().toISOString()
      })
    });

    if (response) {
      celebtrate();
      ElMessage.success('网络图提交成功！等待老师审核');
      // 标记为已提交，持久化，防止再次提交
      hasSubmitted.value = true
      localStorage.setItem(`stage3_submitted_group_${userStore.userGroup}`, 'true')
    } else {
      throw new Error('提交失败');
    }

  } catch (error) {
    console.error('Submit error:', error)
    ElMessage.error('提交失败，请重试')
  } finally {
    submitting.value = false
  }
}

// 生命周期
onMounted(async () => {
  console.log('Stage3.vue: 组件已挂载')
  console.log('所有站点:', allStations.value)

  // 等待DOM更新后初始化Cytoscape
  await nextTick()
  initCytoscape()

  // 我们需要一个触发元素，这里是 #copyButton
  clipboard.value = new ClipboardJS('#copy-code-btn', {
    // text 属性是一个函数，返回你想复制的字符串
    text: function (trigger) {
      // 在这里你可以返回任何动态生成的字符串
      const date = new Date().toLocaleString();
      return analysisResult.value.pythonCode
    }
  });

  // 监听成功/失败事件
  clipboard.value.on('success', function (e) {
    console.info('Action:', e.action);
    console.info('Text:', e.text);
    console.info('Trigger:', e.trigger);

    // alert('文本已成功复制!');
    ElMessage.success('代码已复制到剪贴板')
    e.clearSelection();
  });

  clipboard.value.on('error', function (e) {
    console.error('Action:', e.action);
    console.error('Trigger:', e.trigger);
    // alert('复制失败!');
    ElMessage.error('复制失败，请手动选择复制')
  });
  // 从本地存储恢复提交状态
  // const flag = localStorage.getItem(`stage3_submitted_group_${userStore.userGroup}`)
  // hasSubmitted.value = flag === 'true'
})

onUnmounted(() => {
  if (cy) {
    cy.destroy()
  }
})
</script>

<style scoped>
.graph-section {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.graph-title {
  color: #2c3e50;
  font-size: 18px;
  margin-bottom: 10px;
  text-align: center;
  font-weight: 600;
}

.graph-instructions {
  background: #f0f7ff;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 15px;
  border-left: 4px solid #409eff;
}

.graph-instructions p {
  margin: 0 0 8px 0;
  color: #2c3e50;
  font-weight: 500;
  font-size: 14px;
}

.graph-instructions ul {
  margin: 0;
  padding-left: 20px;
  color: #5a6c7d;
  font-size: 13px;
  line-height: 1.5;
}

.cytoscape-container {
  flex: 1;
  min-height: 350px;
  border: 2px solid #e1e8ed;
  border-radius: 8px;
  background: #fafafa;
}

.graph-controls {
  margin-top: 15px;
}

.control-row {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 10px;
}

.add-station-btn {
  border-style: dashed;
}

.connection-info {
  text-align: center;
}

.connection-info p {
  color: #2c3e50;
  font-size: 14px;
  margin: 0;
}

.content-section {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.stage-header {
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 2px solid #f0f0f0;
}

.stage-title {
  color: #2c3e50;
  font-size: 24px;
  margin-bottom: 10px;
  font-weight: 600;
}

.stage-description {
  color: #5a6c7d;
  line-height: 1.6;
  margin: 0;
  font-size: 15px;
}

.stations-info {
  margin-bottom: 25px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  border-left: 4px solid #67c23a;
}

.stations-info h4 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
  font-weight: 600;
}

.stations-grid {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.group-stations h5 {
  color: #2c3e50;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
}

.stations-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.station-tag {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  color: white;
}

.station-tag.group-1 {
  background: #409eff;
}

.station-tag.group-2 {
  background: #67c23a;
}

.station-tag.group-3 {
  background: #e6a23c;
}

.station-tag.group-4 {
  background: #f56c6c;
}

.route-analysis {
  margin-bottom: 25px;
  padding: 20px;
  background: #fff2e6;
  border-radius: 12px;
  border-left: 4px solid #e6a23c;
}

.route-analysis h4 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
  font-weight: 600;
}

.route-selector {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.selector-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.selector-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.selector-item label {
  color: #2c3e50;
  font-weight: 500;
  font-size: 14px;
}

.analysis-button {
  text-align: center;
}

.analysis-result {
  margin-bottom: 25px;
  padding: 25px;
  background: #f0f9ff;
  border-radius: 12px;
  border-left: 4px solid #409eff;
}

.analysis-result h4 {
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 18px;
  font-weight: 600;
}

.result-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.analysis-text h5 {
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 600;
}

.ai-response {
  background: white;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
}

.response-text {
  color: #5a6c7d;
  line-height: 1.6;
  font-size: 14px;
}

.python-code {
  background: white;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
  overflow: hidden;
}

.python-code h5 {
  color: #2c3e50;
  margin: 0 0 15px 0;
  padding: 15px 15px 0 15px;
  font-size: 16px;
  font-weight: 600;
}

.code-container {
  position: relative;
  background: #2c3e50;
  margin: 0 15px;
  border-radius: 6px;
  overflow: hidden;
}

.code-container pre {
  margin: 0;
  padding: 20px;
  overflow-x: auto;
}

.code-container code {
  color: #67c23a;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  white-space: pre;
}

.copy-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  padding: 5px 10px;
  font-size: 12px;
}

.copy-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.code-tip {
  padding: 15px;
  background: #f8f9fa;
  border-top: 1px solid #e1e8ed;
}

.code-tip p {
  margin: 0;
  color: #5a6c7d;
  font-size: 14px;
  line-height: 1.5;
}

.path-highlight {
  margin-bottom: 25px;
  padding: 20px;
  background: #f0f9ff;
  border-radius: 12px;
  border-left: 4px solid #67c23a;
}

.path-highlight h4 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
  font-weight: 600;
}

.path-display {
  background: white;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
}

.path-stations {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.path-station {
  padding: 6px 12px;
  background: #67c23a;
  color: white;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
}

.path-arrow {
  color: #67c23a;
  font-weight: bold;
  font-size: 16px;
}

.path-info {
  color: #5a6c7d;
  font-size: 14px;
  margin: 0;
  text-align: center;
}

.submit-section {
  text-align: center;
  padding: 30px 20px;
  background: #f0f9ff;
  border-radius: 12px;
  border: 2px solid #67c23a;
  margin-top: auto;
}

.submit-info h4 {
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 18px;
  font-weight: 600;
}

.submit-info p {
  color: #5a6c7d;
  margin-bottom: 20px;
  font-size: 15px;
}

.submit-btn {
  padding: 15px 40px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(103, 194, 58, 0.3);
}

/* 响应式调整 */
@media (max-width: 768px) {
  .selector-row {
    grid-template-columns: 1fr;
  }

  .control-row {
    flex-direction: column;
    align-items: center;
  }

  .path-stations {
    flex-direction: column;
    align-items: stretch;
  }

  .path-arrow {
    align-self: center;
    transform: rotate(90deg);
  }

  .code-container pre {
    padding: 15px;
  }

  .code-container code {
    font-size: 12px;
  }

  .stations-list {
    justify-content: center;
  }
}
</style>
