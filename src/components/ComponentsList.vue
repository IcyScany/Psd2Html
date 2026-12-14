<script lang="ts" setup>
import { storeToRefs } from "pinia";
import { useDataStore } from "@/stores/data";
import { useInteractStore } from "@/stores/interact";
import { map as componentsMap } from "@/utils/components";
const data = useDataStore();
const { view } = storeToRefs(data);
const interact = useInteractStore();
const { hoverId, clickId } = storeToRefs(interact);
</script>

<template>
  <div>
    <div
      v-for="item in view"
      :key="item.id"
      :class="{
        'editor-preview-actived': hoverId === item.id || clickId === item.id,
      }"
    >
      {{ componentsMap[item.tag] }}： {{ item.name }}
    </div>
  </div>
</template>

<style lang="less" scoped></style>
