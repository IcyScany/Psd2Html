// 驼峰命名转换成短横线命名
export const camel2kebab = (str: string): string =>
  str.replace(/([A-Z])/g, "-$1").toLowerCase();

// 生成空格字符串
export const addSpaceStr = (n = 0): string => {
  let res = "";
  for (let i = n; i--; ) {
    res += " ";
  }
  return res;
};

// 下载文件
export const downloadFile = (content: Blob, filename: string) => {
  // 创建隐藏的可下载链接
  const eleLink = document.createElement("a");
  eleLink.download = filename;
  eleLink.style.display = "none";
  eleLink.href = URL.createObjectURL(content);
  // 触发点击
  document.body.appendChild(eleLink);
  eleLink.click();
  // 然后移除
  document.body.removeChild(eleLink);
};

// 阻止事件冒泡和默认事件行为
export const catchEvent = (e: Event) => {
  e.stopPropagation();
  e.preventDefault();
};
