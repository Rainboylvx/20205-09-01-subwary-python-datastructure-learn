<template>
    <div class="section-container">
        <div class="stage3-audio-change-item">
            <div class="stage3-audio-change-item-title">
                <h3>声音编码参数对比实验</h3>
                <p class="description">
                    对比不同声音编码参数对音质的影响。请分别播放下面的两段音频，感受不同采样率和量化位数对声音品质的影响。
                </p>
                
                <div class="audio-comparison">
                    <div class="audio-card">
                        <div class="audio-title">高品质音频</div>
                        <div class="audio-params">
                            <div class="param">
                                <span class="param-label">采样率:</span>
                                <span class="param-value">44.1 kHz (CD质量)</span>
                            </div>
                            <div class="param">
                                <span class="param-label">量化位数:</span>
                                <span class="param-value">16 位</span>
                            </div>
                            <div class="param">
                                <span class="param-label">声道:</span>
                                <span class="param-value">立体声</span>
                            </div>
                            <div class="param">
                                <span class="param-label">文件大小:</span>
                                <span class="param-value">约 3.3 MB</span>
                            </div>
                        </div>
                        <div class="audio-player">
                            <audio ref="originalAudio" src="/audio/蜜雪冰城主题曲——原版.mp3" controls @play="onPlayOriginal"></audio>
                        </div>
                    </div>
                    
                    <div class="audio-card">
                        <div class="audio-title">低品质音频</div>
                        <div class="audio-params">
                            <div class="param">
                                <span class="param-label">采样率:</span>
                                <span class="param-value">8 kHz (低质量)</span>
                            </div>
                            <div class="param">
                                <span class="param-label">量化位数:</span>
                                <span class="param-value">8 位</span>
                            </div>
                            <div class="param">
                                <span class="param-label">声道:</span>
                                <span class="param-value">单声道</span>
                            </div>
                            <div class="param">
                                <span class="param-label">文件大小:</span>
                                <span class="param-value">约 628 KB</span>
                            </div>
                        </div>
                        <div class="audio-player">
                            <audio ref="modifiedAudio" src="/audio/蜜雪冰城主题曲—改变编码.mp3" controls @play="onPlayModified"></audio>
                        </div>
                    </div>
                </div>
                
                <div class="comparison-tips">
                    <h4>观察要点</h4>
                    <ul>
                        <li>高频部分的清晰度有何不同？</li>
                        <li>声音的立体感如何变化？</li>
                        <li>背景噪音有明显区别吗？</li>
                        <li>文件大小与音质的关系如何？</li>
                    </ul>
                </div>
                
                <div v-if="showAnalysis" class="analysis-result">
                    <h4>分析结论</h4>
                    <p>
                        高品质音频（44.1kHz/16位/立体声）保留了声音的完整频谱信息，高频细节丰富，声音清晰自然，立体感强。
                        低品质音频（8kHz/8位/单声道）丢失了大量高频信息，声音听起来有明显的"机械感"和"颗粒感"，音色单薄，空间感缺失。
                        文件大小相差约5倍，说明音频编码参数对存储需求有显著影响。
                    </p>
                </div>
                
                <div class="action-buttons">
                    <el-button type="primary" @click="showAnalysis = !showAnalysis">
                        {{ showAnalysis ? '隐藏分析' : '显示分析' }}
                    </el-button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

// 音频元素引用
const originalAudio = ref(null)
const modifiedAudio = ref(null)
const showAnalysis = ref(false)

// 播放控制
const onPlayOriginal = () => {
    if (modifiedAudio.value) {
        modifiedAudio.value.pause()
    }
}

const onPlayModified = () => {
    if (originalAudio.value) {
        originalAudio.value.pause()
    }
}
</script>

<style scoped>
.section-container {
    padding: 20px;
}

.stage3-audio-change-item {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
    padding: 20px;
}

.stage3-audio-change-item-title h3 {
    color: #409EFF;
    margin-bottom: 15px;
}

.description {
    margin-bottom: 20px;
    line-height: 1.6;
    color: #606266;
}

.audio-comparison {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 20px;
}

.audio-card {
    flex: 1;
    min-width: 300px;
    background-color: #f5f7fa;
    border-radius: 8px;
    padding: 15px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.audio-title {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 15px;
    color: #303133;
    text-align: center;
}

.audio-params {
    border-top: 1px solid #dcdfe6;
    border-bottom: 1px solid #dcdfe6;
    padding: 10px 0;
    margin-bottom: 15px;
}

.param {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
}

.param-label {
    font-weight: bold;
    color: #606266;
}

.param-value {
    color: #303133;
}

.audio-player {
    margin-top: 15px;
}

audio {
    width: 100%;
}

.comparison-tips {
    margin-top: 30px;
    background-color: #ecf5ff;
    padding: 15px;
    border-radius: 4px;
}

.comparison-tips h4 {
    margin-bottom: 10px;
    color: #409EFF;
}

.comparison-tips ul {
    padding-left: 20px;
}

.comparison-tips li {
    margin-bottom: 5px;
    color: #606266;
}

.analysis-result {
    margin-top: 20px;
    padding: 15px;
    background-color: #f0f9eb;
    border-radius: 4px;
}

.analysis-result h4 {
    margin-bottom: 10px;
    color: #67c23a;
}

.analysis-result p {
    line-height: 1.6;
    color: #303133;
}

.action-buttons {
    margin-top: 20px;
    display: flex;
    justify-content: center;
}
</style>