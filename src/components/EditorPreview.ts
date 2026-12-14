import { h, defineComponent } from "vue";
import { storeToRefs } from "pinia";
import { useDataStore } from "@/stores/data";
import { useInteractStore } from "@/stores/interact";
import { previewer as imgPreviewer } from "@/components/img/useImg";

export default defineComponent({
  setup() {
    const data = useDataStore();
    const { meta, view } = storeToRefs(data);

    const interact = useInteractStore();
    const { hoverId, clickId } = storeToRefs(interact);
    const handleHover = (id: string) => {
      hoverId.value = id;
    };
    const handleClick = (id: string) => {
      clickId.value = id;
    };
    const isActived = (id: string) => {
      return hoverId.value === id || clickId.value === id;
    };

    const render = (node: ViewData) => {
      if (node.tag === "img") {
        return imgPreviewer(node, handleHover, handleClick, isActived);
      }
      if (node.tag === "huaweiLink") {
        return h(node.props.src ? "img" : "div", {
          src: node.props.src,
          dataForumid: node.props.dataForumid,
          dataPostid: node.props.dataPostid,
          style: {
            position: node.props.position,
            left: `${node.props.left}px`,
            top: `${node.props.top}px`,
            width: `${node.props.width}px`,
            height: `${node.props.height}px`,
          },
        });
      }
    };
    return { meta, view, render };
  },
  render() {
    return h(
      "div",
      {
        style: {
          position: "relative",
          width: `${this.meta.width}px`,
          height: `${this.meta.height}px`,
          margin: "50vh 50vw",
        },
      },
      this.view.map((node) => this.render(node))
    );
  },
});
