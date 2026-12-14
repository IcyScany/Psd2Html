// 解析psd
import PSD from "psd";
import { ElMessage } from "element-plus";
import { nanoid } from "nanoid/non-secure";
import { Buffer } from "buffer";
import { useDataStore } from "@/stores/data";

// 输入文件检查
const fileCheck = (file?: File): file is File => {
  if (!file) {
    ElMessage.error("文件不存在！");
    return false;
  } else {
    if (!/\.psd$/.test(file.name)) {
      ElMessage.error("请上传PSD文件！");
      return false;
    }
    if (file.size > 600 * 1024 * 1024) {
      ElMessage.error("文件大小限制在600M里面！");
      return false;
    }
  }
  return true;
};

const dataURLtoBlob = (dataurl: string) => {
  const arr = dataurl.split(",");
  //注意base64的最后面中括号和引号是不转译的
  const _arr = arr[1].substring(0, arr[1].length - 2),
    mime = arr[0].match(/:(.*?);/)?.[1],
    bstr = Buffer.from(_arr, "base64");
  return new Blob([bstr], {
    type: mime,
  });
};

// 递归处理psd树
const convertPsdTree = (node: PsdNode, dataList: ViewData[]) => {
  if (node.hasChildren()) {
    node._children.forEach((child) => {
      convertPsdTree(child, dataList);
    });
  } else {
    if (node.layer.image.file) {
      const base64 = node.layer.image.toBase64();
      const url = URL.createObjectURL(dataURLtoBlob(base64));
      dataList.unshift({
        id: `h5-${nanoid(10)}`,
        name: node.name,
        tag: "img",
        props: {
          position: "absolute",
          left: node.left,
          top: node.top,
          width: node.width,
          height: node.height,
          src: url,
        },
      });
    }
  }
};

const psdToData = async (e: {
  dataTransfer: { files: File[] | null | FileList } | null;
}) => {
  const store = useDataStore();
  if (e.dataTransfer?.files?.[0]) {
    store.meta.title = e.dataTransfer?.files?.[0].name.replace(/\.psd$/i, "");
  }
  let psd;
  try {
    psd = await PSD.fromEvent(e);
  } catch (e) {
    ElMessage.error("解析psd文件失败，请确认格式是否正确！");
    return;
  }
  const tree: PsdNode = psd.tree();
  const data: ViewData[] = [];
  convertPsdTree(tree, data);
  store.initData();
  store.view = data;
  store.meta.width = tree.width;
  store.meta.height = tree.height;
};

// 传入file
export const handleLoadFild = (file?: File) => {
  if (!fileCheck(file)) {
    return;
  }
  const fakeInputEvent = {
    dataTransfer: {
      files: [file],
    },
  };
  return psdToData(fakeInputEvent);
};
