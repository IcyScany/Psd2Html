// 加载项目文件
import JSZip from "jszip";
import { ElMessage } from "element-plus";
import { catchEvent } from "@/utils";
import { useDataStore } from "@/stores/data";
import { loader as imgLoader } from "@/components/img/useImg";

// 文件检查
const fileCheck = (file?: File): file is File => {
  if (!file) {
    ElMessage.warning("文件不存在！");
    return false;
  }
  return true;
};

// 拖拽导入
export const handleDrag = (e: InputEvent | DragEvent) => {
  catchEvent(e);
  const file = e.dataTransfer?.files?.[0];
  return loader(file);
};

// 文件上传
export const handleInput = (e: Event) => {
  catchEvent(e);
  const file = (<HTMLInputElement>e.target)?.files?.[0];
  (<HTMLInputElement>e.target).value = "";
  return loader(file);
};

export const loader = async (file?: File) => {
  if (!fileCheck(file)) {
    return;
  }
  // 解析zip
  let zip;
  try {
    zip = await JSZip.loadAsync(file);
  } catch (e) {
    console.log(e);
    ElMessage.error("项目文件解析失败，请检查文件是否损坏");
    return;
  }

  // 加载data.json
  const data = await zip?.file("data.json")?.async("string");
  if (!data) {
    ElMessage.error("data.json加载失败！");
    return;
  }

  // 解析json
  let json: {
    meta: MetaData;
    view: ViewData[];
  };
  try {
    json = JSON.parse(data);
  } catch (e) {
    ElMessage.error("data.json解析失败！");
    return;
  }

  // 数据导入
  const store = useDataStore();
  store.initData();
  store.meta = json.meta;
  for (const view of json.view) {
    if (view.tag === "img") {
      store.view.push(await imgLoader(view, zip));
    }
  }
};
