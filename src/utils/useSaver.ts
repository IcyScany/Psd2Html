// 保存项目文件
import JSZip from "jszip";
import { downloadFile } from "@/utils";

import { saver as imgSaver } from "@/components/img/useImg";

export const saveZip = async (meta: MetaData, view: ViewData[]) => {
  const zip = new JSZip();
  const data = {
    meta,
    view: [] as ViewData[],
  };
  for (const el of view) {
    if (el.tag === "img") {
      data.view.push(await imgSaver(el, zip));
    }
  }
  zip.file("data.json", JSON.stringify(data));
  const content = await zip.generateAsync({ type: "blob" });
  downloadFile(content, `${meta.title}.project.zip`);
};
