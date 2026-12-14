// 导出数据格式

type DependenciesJs = "jq" | "wow" | "swiper";

type DependenciesCss = "standard" | "animate" | "swiper";

interface RenderHtmlData {
  tag: string;
  props?: Record<string, string>;
  children?: RenderHtmlData[];
}

interface RenderCssData {
  seletor: string;
  props: Record<string, string>;
}

// 视图组件输出的导出数据
interface ExporterData {
  html?: RenderHtmlData;
  css?: RenderCssData[];
  appJs?: string; // 需要写入app.js的js代码
  dependenciesJs?: DependenciesJs[]; // 依赖的js框架
  dependenciesCss?: DependenciesCss[]; // 依赖的css框架
  img?: {
    name: string; // 文件名（不带路径）
    src: string; // 浏览器临时文件路径或者cdn地址
  }[]; // 需要输出到img文件夹的资源
}

// 渲染html模板的数据
interface HtmlTemplateData {
  title: string;
  date: string; // 日期，yyyymmdd
  css: DependenciesCss[];
  js: DependenciesJs[];
  html: RenderHtmlData[];
}
