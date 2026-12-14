import { defineStore } from "pinia";
import { ref } from "vue";

export const useDataStore = defineStore("data", () => {
  const meta = ref<MetaData>({
    title: "",
    channel: "huawei",
    width: 0,
    height: 0,
  });

  const view = ref<ViewData[]>([]);

  const initData = () => {
    meta.value = {
      title: "",
      channel: "huawei",
      width: 0,
      height: 0,
    };
    view.value = [];
  };

  return { meta, view, initData };
});
