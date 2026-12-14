// 视图组件属性

// 定位属性（公共）
interface CommonPositionProps {
  position: "absolute" | "fixed";
  left: number;
  top: number;
  width: number;
  height: number;
}
// 动画属性（公共）
interface CommonAnimateProps {
  animateName?: string; // animate.css动画类名
  isAnimateInfinity?: boolean; // 是否无限循环
  isAnimateScroll?: boolean; // 是否滚动触发
  animatDelay?: number; // 延迟触发
}

interface CommonData {
  id: string;
  name: string;
}

// 普通图片元素
interface ImgViewDataProps extends CommonPositionProps {
  src: string;
  class?: string;
}
interface ImgViewData extends CommonData {
  tag: "img";
  props: ImgViewDataProps;
}

// 华为跳转按钮
interface HuaweiLinkViewDataProps extends CommonPositionProps {
  src?: string;
  class?: string;
  dataForumid?: string;
  dataPostid?: string;
}
interface HuaweiLinkViewData extends CommonData {
  tag: "huaweiLink";
  props: HuaweiLinkViewDataProps;
}

interface SwiperViewData {}

interface VideoViewData {}

type ViewData = ImgViewData | HuaweiLinkViewData;
