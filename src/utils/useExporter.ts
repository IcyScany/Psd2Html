// 生成导出代码压缩包
import Handlebar from "handlebars";
import { camel2kebab, addSpaceStr, downloadFile } from "@/utils";
import { dayjs } from "element-plus";
import JSZip from "jszip";

import htmlTemplate from "@/template/index.html.hbs?raw";
import appJsTemplate from "@/template/app.js.hbs?raw";

// 视图组件导出函数
import { exporter as imgExporter } from "@/components/img/useImg";

// 渠道规范css
import standardCssHuawei from "@/template/standard.css.huawei.hbs?raw";
import standardCssXiaomi from "@/template/standard.css.xiaomi.hbs?raw";

// 助手代码 处理html
const htmlData2Str = (data: RenderHtmlData, pre = 0): string => {
  let propsData = "";
  if (data.props) {
    for (const key in data.props) {
      propsData += ` ${camel2kebab(key)}="${data.props[key]}"`;
    }
  }
  if (data.children) {
    return `${addSpaceStr(pre)}<${data.tag}${propsData}>\n${data.children
      .map((e) => htmlData2Str(e, pre + 2))
      .join("\n")}${addSpaceStr(pre)}</${data.tag}>\n`;
  }
  return `${addSpaceStr(pre)}<${data.tag}${propsData} />`;
};
Handlebar.registerHelper("html", (data: RenderHtmlData[], pre = 0): string =>
  data.map((e) => htmlData2Str(e, pre)).join("\n")
);

// 视图数据转化为导出数据
export const view2exporter = (data: ViewData[]): ExporterData[] =>
  data.map((el) => {
    if (el.tag === "img") {
      return imgExporter(el);
    }
    return {};
  });

// 导出数据转化为html模板数据
export const exporter2html = (
  title: string,
  data: ExporterData[]
): HtmlTemplateData => {
  const result: HtmlTemplateData = {
    title,
    date: dayjs().format("YYYYMMDD"),
    css: [],
    js: [],
    html: [],
  };
  data.forEach((el) => {
    if (el.dependenciesCss) {
      result.css = Array.from(new Set([...result.css, ...el.dependenciesCss]));
    }
    if (el.dependenciesJs) {
      result.js = Array.from(new Set([...result.js, ...el.dependenciesJs]));
    }
    if (el.html) {
      result.html.push(el.html);
    }
  });
  return result;
};

// 输出html
export const outputHtml = (data: HtmlTemplateData): string => {
  const template = Handlebar.compile(htmlTemplate);
  return template(data);
};

// 输出css
export const outputCss = (meta: MetaData, data: ExporterData[]): string => {
  let result = "";
  let cssList: RenderCssData[] = [
    {
      seletor: "#app",
      props: {
        position: "relative",
        maxWidth: `${meta.width / 100}rem`,
        height: `${meta.height / 100}rem`,
        fontSize: "0.16rem",
        margin: "auto",
        overflow: "hidden",
      },
    },
  ];
  data.forEach((d) => {
    if (d.css) {
      cssList = cssList.concat(d.css);
    }
  });
  cssList.forEach((css) => {
    result += `${css.seletor} {\n`;
    for (const key in css.props) {
      result += `  ${camel2kebab(key)}: ${css.props[key]};\n`;
    }
    result += "}\n";
  });
  return result;
};

// 导出zip
export const outputZip = async (meta: MetaData, view: ViewData[]) => {
  const exporterList = view2exporter(view);
  const htmlData = exporter2html(meta.title, exporterList);
  const zip = new JSZip();
  zip.file("index.html", outputHtml(htmlData));

  // 处理img文件夹
  const img = zip.folder("img");
  for (const exporter of exporterList) {
    if (exporter.img) {
      for (const curImg of exporter.img) {
        const imgBlob = await fetch(curImg.src).then((r) => r.blob());
        img?.file(curImg.name, imgBlob);
      }
    }
  }

  // 处理css文件夹
  const css = zip.folder("css");
  css?.file("app.css", outputCss(meta, exporterList));
  const standardCssMap = {
    huawei: standardCssHuawei,
    xiaomi: standardCssXiaomi,
    oppo: "",
  };
  css?.file("standard.css", standardCssMap[meta.channel]);

  // 处理js文件夹
  const js = zip.folder("js");
  js?.file("app.js", Handlebar.compile(appJsTemplate)(meta));

  // 下载zip
  const content = await zip.generateAsync({ type: "blob" });
  downloadFile(content, `${meta.channel}-${htmlData.date}.zip`);
};
