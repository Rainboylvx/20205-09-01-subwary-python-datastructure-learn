/**
 * fullpage.js 通用配置项
 * 
 * @param {Function} afterLoadCallback - 页面加载后的回调函数，接收当前节点索引
 * @param {Array} anchors - 页面锚点名称数组
 * @returns {Object} fullpage.js 配置对象
 */
export const createFullpageConfig = (afterLoadCallback, anchors = ['audio', 'video', 'image', 'text']) => {
  console.log('TeacherAdmin fullpageConfig.js: 创建fullpage配置 - 锚点:', anchors)
  
  return {
    licenseKey: 'OPEN-SOURCE-GPLV3-LICENSE', // 开源协议
    scrollingSpeed: 700, // 滚动速度
    anchors, // 锚点
    menu: '#menu', // 菜单选择器
    navigation: true, // 显示导航圆点
    navigationPosition: 'right', // 导航圆点位置
    showActiveTooltip: true, // 显示激活提示
    slidesNavigation: true, // 显示幻灯片导航
    controlArrows: true, // 显示控制箭头
    
    // 页面加载完成后的回调
    afterLoad: (origin, destination, direction) => {
      console.log('TeacherAdmin fullpageConfig.js: 节点加载完成 - 当前节点:', destination.index)
      if (typeof afterLoadCallback === 'function') {
        afterLoadCallback(destination.index)
      }
    },
    
    // 页面切换完成后的回调
    afterSlideLoad: (section, origin, destination, direction) => {
      console.log('TeacherAdmin fullpageConfig.js: 切换完成 - 节点:', section.index, '目标:', destination.index)
    }
  }
} 