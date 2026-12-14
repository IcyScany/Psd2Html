import type JSZip from "jszip";
import { h, withModifiers } from "vue";
import { dayjs } from "element-plus";
import { cloneDeep } from "lodash";

export const previewer = (
  node: ImgViewData,
  handleHover: (id: string) => void,
  handleClick: (id: string) => void,
  isActived: (id: string) => boolean
) =>
  h(
    "div",
    {
      style: {
        position: node.props.position,
        left: `${node.props.left}px`,
        top: `${node.props.top}px`,
        width: `${node.props.width}px`,
        height: `${node.props.height}px`,
      },
      class: {
        "editor-preview-actived": isActived(node.id),
      },
      onMouseover: withModifiers(() => {
        handleHover(node.id);
      }, ["stop"]),
      onMouseout: withModifiers(() => {
        handleHover("");
      }, ["stop"]),
      onClick: withModifiers(() => {
        handleClick(node.id);
      }, ["stop"]),
    },
    [
      h("img", {
        src: node.props.src,
      }),
    ]
  );

export const saver = async (node: ImgViewData, zip: JSZip) => {
  const result = cloneDeep(node);
  result.props.src = `./img/${result.id}.png`;
  const img = zip.folder("img");
  const imgBlob = await fetch(node.props.src).then((r) => r.blob());
  img?.file(`${result.id}.png`, imgBlob);
  return result;
};

export const loader = async (node: ImgViewData, zip: JSZip) => {
  const result = cloneDeep(node);
  const img = zip.folder("img");
  const blob = await img?.file(`${node.id}.png`)?.async("blob");
  if (blob) {
    result.props.src = URL.createObjectURL(blob);
  } else {
    result.props.src = "";
  }
  return result;
};

export const exporter = (node: ImgViewData): ExporterData => ({
  html: {
    tag: "img",
    props: {
      id: node.id,
      src: `./img/${node.id}.png?jv=1.0.${dayjs().format("YYYYMMDD")}`,
      alt: "",
    },
  },
  css: [
    {
      seletor: `#${node.id}`,
      props: {
        position: node.props.position,
        left: `${node.props.left / 100}rem`,
        top: `${node.props.top / 100}rem`,
        width: `${node.props.width / 100}rem`,
        height: `${node.props.height / 100}rem`,
      },
    },
  ],
  img: [
    {
      name: `${node.id}.png`,
      src: node.props.src,
    },
  ],
});
