<script setup>
import { useGraphicsSettings } from '@/composables/useGraphicsSettings.js';

const { isLoading, isUnavailable, failureMessage, openDialog } = useGraphicsSettings();

function reloadPage() {
  location.reload();
}
</script>

<template>
  <Teleport to="body">
    <div
      v-show="isLoading || isUnavailable"
      id="load"
      role="status"
      :class="{ failure: isUnavailable }"
      :style="
        isUnavailable
          ? { display: 'grid', zIndex: 10200, opacity: 1, pointerEvents: 'auto' }
          : undefined
      "
    >
      <template v-if="!isUnavailable">
        <i class="gj-spark"></i>
        归界　·　正在前往摘星桥
      </template>
      <template v-else>
        {{ failureMessage }}
        <button type="button" @click="reloadPage">重新加载</button>
        <button type="button" class="gc-repair" @click="openDialog">卡顿处理 · 检查图形加速</button>
      </template>
    </div>
  </Teleport>
</template>
