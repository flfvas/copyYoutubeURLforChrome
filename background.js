// 监听扩展图标点击
chrome.action.onClicked.addListener((tab) => {
  // 在当前标签页执行脚本
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: copyCleanUrl
  });
});

// 复制纯净URL的函数
function copyCleanUrl() {
  // 获取当前URL并去除 &list= 参数
  const cleanUrl = location.href.split('&list=')[0];
  
  // 在URL前添加 yt-dlp 命令
  const command = 'yt-dlp --cookies "F:\\kormkuki.txt" ' + cleanUrl;
  
  // 复制到剪贴板
  navigator.clipboard.writeText(command).then(() => {
    // 显示成功提示
    const notification = document.createElement('div');
    notification.textContent = 'yt-dlp command has been copied';
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 15px 25px;
      border-radius: 5px;
      font-size: 16px;
      z-index: 999999;
      box-shadow: 0 4px 6px rgba(0,0,0,0.3);
    `;
    document.body.appendChild(notification);
    
    // 2秒后移除提示
    setTimeout(() => {
      notification.remove();
    }, 2000);
  }).catch(err => {
    console.error('复制失败:', err);
    alert('复制失败，请重试');
  });
}




