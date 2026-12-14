<script lang="ts" setup>
import { nextTick, ref } from "vue";
import {
  ElButton,
  ElSwitch,
  ElMessageBox,
  ElDialog,
  ElUpload,
  ElIcon,
  ElTabs,
  ElTabPane
} from "element-plus";
import { UploadFilled, Sunny, Moon } from "@element-plus/icons-vue";
import { useDark } from "@vueuse/core";
import { storeToRefs } from "pinia";
import { useDataStore } from "@/stores/data";
import EditorPreview from "@/components/EditorPreview";
import ComponentsList from "@/components/ComponentsList.vue";
import { handleLoadFild as psdHandleLoadFild } from "@/utils/usePsd";
import { outputZip } from "@/utils/useExporter";
import { saveZip } from "@/utils/useSaver";
import { handleInput as loaderHandleInput } from "@/utils/useLoader";
import { useMousemove } from "@/utils/useMousemove";

const isDark = useDark();
const pageLoading = ref(false);

const previewRef = ref<HTMLElement>();
useMousemove(1, previewRef);
const relocatePreview = () => {
  if (previewRef.value) {
    previewRef.value.scrollLeft = (previewRef.value.scrollWidth - previewRef.value.clientWidth) / 2;
    previewRef.value.scrollTop = document.body.clientHeight / 2;
  }
}

const isShowLoadPsdDialog = ref(false);
const handleLoadPsd = (file: File) => {
  ElMessageBox.confirm(
    "此操作会覆盖当前编辑中的文件，请确认已保存当前项目！是否继续？",
    "警告",
    {
      confirmButtonText: "确认",
      cancelButtonText: "取消",
      type: "warning",
    }
  ).then(() => {
    pageLoading.value = true;
    psdHandleLoadFild(file)?.then(() => {
      pageLoading.value = false;
      nextTick(() => {
        relocatePreview();
      });
    });
    isShowLoadPsdDialog.value = false;
  });
  return false;
};

const data = useDataStore();
const { meta, view } = storeToRefs(data);
const handleDownload = () => {
  outputZip(meta.value, view.value);
};
const handleSave = () => {
  saveZip(meta.value, view.value);
};

const projectFileInput = ref<HTMLInputElement>();
const handleClickLoadProject = () => {
  projectFileInput.value?.click();
};

const tabModel = ref("0");
</script>

<template>
  <div class="editor-container" v-loading="pageLoading">
    <div class="editor-header">
      <ElButton type="primary" size="small" @click="isShowLoadPsdDialog = true">
        解析PSD
        <ElDialog v-model="isShowLoadPsdDialog" :append-to-body="true">
          <ElUpload :before-upload="handleLoadPsd" drag accept=".psd">
            <ElIcon class="el-icon--upload"><UploadFilled /></ElIcon>
            <div class="el-upload__text">
              将PSD文件拖拽到此处或<em>点击打开</em>
            </div>
            <template #tip>
              <div class="el-upload__tip">
                文件大小需小于600mb，请提前将图层合并
              </div>
            </template>
          </ElUpload>
        </ElDialog>
      </ElButton>
      <ElButton type="primary" size="small" @click="handleClickLoadProject">
        打开项目
        <input
          ref="projectFileInput"
          type="file"
          accept=".zip"
          style="display: none"
          @change="loaderHandleInput"
        />
      </ElButton>
      <ElButton type="primary" size="small" @click="handleSave"
        >保存项目</ElButton
      >
      <ElButton type="primary" size="small" @click="handleDownload"
        >导出文件</ElButton
      >
      <ElButton type="primary" size="small" @click="handleDownload"
        >MP4转TS</ElButton
      >
      <ElSwitch
        v-model="isDark"
        style="margin-left: 12px"
        size="small"
        inline-prompt
        :active-icon="Moon"
        :inactive-icon="Sunny"
      />
    </div>
    <div style="position: relative; display: flex; height: 0; flex-grow: 1">
      <div class="editor-preveiew-container" ref="previewRef">
        <EditorPreview />
      </div>
      <ElTabs v-model="tabModel" style="flex-shrink: 0; width: 250px">
        <ElTabPane label="组件管理" name="0">
          <ComponentsList />
        </ElTabPane>
      </ElTabs>
    </div>
  </div>
</template>

<style lang="less" scoped>
.editor-container {
  position: relative;
  display: flex;
  width: 100vw;
  height: 100vh;
  flex-direction: column;
  overflow: hidden;

  .editor-header {
    display: flex;
    height: 32px;
    padding: 0 12px;
    border-bottom: 1px solid var(--el-border-color);
    align-items: center;
    justify-content: flex-end;
  }

  .editor-preveiew-container {
    width: 0;
    height: 100%;
    flex-grow: 1;
    overflow: auto;

    &::-webkit-scrollbar {
      display: none;
    }
  }
}
</style>

<style lang="less">
.editor-preview-actived::before {
  @border-width: 1px;

  content: "";
  position: absolute;
  left: -@border-width;
  top: -@border-width;
  right: -@border-width;
  bottom: -@border-width;
  border: @border-width solid var(--el-color-primary);
  z-index: 10;
  pointer-events: none;
}
</style>
