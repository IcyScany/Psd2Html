import { onMounted, onUnmounted, ref, watch, type Ref } from "vue";
import { catchEvent } from ".";

export const useMousemove = (
  mouseKey: 0 | 1 | 2,
  el: Ref<HTMLElement | undefined>
) => {
  const isMousedown = ref(false);

  watch(isMousedown, (val) => {
    if (val) {
      if (el.value) {
        el.value.style.cursor = "grabbing";
      }
    } else {
      if (el.value) {
        el.value.style.cursor = "grab";
      }
    }
  });

  const handleMousedown = (e: MouseEventInit) => {
    catchEvent(e as Event);
    if (e.button === mouseKey) {
      isMousedown.value = true;
    }
  };
  const handleMouseup = (e: MouseEventInit) => {
    catchEvent(e as Event);
    if (e.button === mouseKey) {
      isMousedown.value = false;
    }
  };
  const handleMousemove = (e: MouseEventInit) => {
    catchEvent(e as Event);
    if (isMousedown.value) {
      if (el.value) {
        el.value.scrollLeft -= e.movementX || 0;
        el.value.scrollTop -= e.movementY || 0;
      }
    }
  };

  onMounted(() => {
    if (el.value) {
      el.value.style.cursor = "grab";
      el.value.addEventListener("mousedown", handleMousedown);
      window.addEventListener("mouseup", handleMouseup);
      el.value.addEventListener("mousemove", handleMousemove);
    }
  });

  onUnmounted(() => {
    if (el.value) {
      el.value.removeEventListener("mousedown", handleMousedown);
      window.removeEventListener("mouseup", handleMouseup);
      el.value.removeEventListener("mousemove", handleMousemove);
    }
  });
};
