<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import GraphicsDialog from '@/components/GraphicsDialog.vue';
import LoadingOverlay from '@/components/LoadingOverlay.vue';
import { useGraphicsSettings } from '@/composables/useGraphicsSettings.js';
import { bootEngine, showGJPortrait, syncPortraitHashMode } from '@/engine/index.js';

const canvasRef = ref(null);
const { reportFailure, markLoaded, resetDockState } = useGraphicsSettings();

let engineHandle = null;
let portraitActive = false;

function handleContextCreationError() {
  reportFailure('三维画面没有启动。请在开启图形加速的 Chrome 或 Edge 中打开。');
}

function handleContextLost() {
  reportFailure('三维画面已暂停。重新加载可以回到摘星桥。');
}

function handleHashChange() {
  const isPortrait = syncPortraitHashMode();
  if (isPortrait && !portraitActive && window.filmReady) {
    portraitActive = true;
    showGJPortrait(null, true);
  }
}

onMounted(async () => {
  const canvas = canvasRef.value;
  if (canvas) {
    canvas.addEventListener('webglcontextcreationerror', handleContextCreationError);
    canvas.addEventListener('webglcontextlost', handleContextLost);
  }

  const startInPortrait = syncPortraitHashMode();
  window.addEventListener('hashchange', handleHashChange);

  try {
    engineHandle = await bootEngine({
      canvas,
      onError(msg) {
        reportFailure(msg);
      },
    });
    markLoaded();
    if (startInPortrait && !portraitActive) {
      portraitActive = true;
      showGJPortrait(null, true);
    }
  } catch {
    // Error UI is already triggered via onError / reportFailure
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', handleHashChange);
  const canvas = canvasRef.value;
  if (canvas) {
    canvas.removeEventListener('webglcontextcreationerror', handleContextCreationError);
    canvas.removeEventListener('webglcontextlost', handleContextLost);
  }
  resetDockState();
  engineHandle?.dispose?.();
  engineHandle = null;
});
</script>

<template>
  <Teleport to="body">
    <canvas ref="canvasRef" aria-label="自由探索姐妹的故乡"></canvas>
  </Teleport>
  <LoadingOverlay />
  <GraphicsDialog />
</template>
