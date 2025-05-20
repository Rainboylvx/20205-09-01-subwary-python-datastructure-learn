export const createFullpageConfig = (afterLoadCallback, anchors = ['section1', 'section2', 'section3']) => {
  return {}
}
/**
 * fullpage.js 通用配置项
 * 为所有阶段页面提供统一的全屏滚动配置
 * 
 * @param {Function} afterLoadCallback - 页面加载后的回调函数，用于更新当前节点索引
 * @param {Array} anchors - 页面锚点名称数组，默认使用通用锚点
 * @returns {Object} fullpage.js 配置对象
 */
// export const createFullpageConfig = (afterLoadCallback, anchors = ['section1', 'section2', 'section3']) => {
//   console.log('StudentShow fullpageConfig.js: 创建公共全屏滚动配置 - 锚点:', anchors)
  
//   return {
//     licenseKey: 'OPEN-SOURCE-GPLV3-LICENSE',
//     lockAnchors: true,  // 锁定anchors，防止修改URL
//     navigation: true,
//     navigationPosition: 'right',
//     anchors: anchors,
//     controlArrows: false,
//     paddingTop: '60px',
//     paddingBottom: '20px',
    
//     // 页面加载后的回调
//     afterLoad: (origin, destination, direction) => {
//       console.log('StudentShow fullpageConfig.js: 页面节点加载完成 - 当前节点:', destination.index)
      
//       // 如果提供了回调函数，则调用它并传递当前节点索引
//       if (typeof afterLoadCallback === 'function') {
//         afterLoadCallback(destination.index)
//       }
//     },
    
//     // 切换章节后的回调
//     afterSlideLoad: (section, origin, destination, direction) => {
//       console.log('StudentShow fullpageConfig.js: 章节切换完成 - 章节:', section.index, '目标:', destination.index)
//     }
//   }
// } 