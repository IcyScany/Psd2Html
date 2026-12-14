import { defineStore } from "pinia";
import { ref } from "vue";

export const useInteractStore = defineStore("interact", () => {
  const hoverId = ref("");
  const clickId = ref("");

  return { hoverId, clickId };
});
