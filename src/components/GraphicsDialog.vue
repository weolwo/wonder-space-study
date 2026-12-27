<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useGraphicsSettings } from '@/composables/useGraphicsSettings.js';

const {
  isLightMode,
  isDialogOpen,
  isUnavailable,
  isDockedInHud,
  hasNotice,
  copyButtonText,
  copyResultText,
  directDesktop,
  settingsUrl,
  isMac,
  guideTitle,
  guideNote,
  guideSteps,
  qualityText,
  footText,
  openDialog,
  setDialogOpen,
  toggleLightMode,
} = useGraphicsSettings();

const dialogRef = ref(null);
const addrInputRef = ref(null);

const buttonTarget = computed(() =>
  isDockedInHud.value && !isUnavailable.value ? '#gj-tune-slot' : 'body'
);

watch(isDialogOpen, (open) => {
  const el = dialogRef.value;
  if (!el) return;
  if (open && !el.open) {
    el.showModal();
    el.scrollTop = 0;
  } else if (!open && el.open) {
    el.close();
  }
});

function handleClose() {
  setDialogOpen(false);
}

function handleBackdropClick(event) {
  const el = dialogRef.value;
  if (!el || event.target !== el) return;
  const r = el.getBoundingClientRect();
  if (
    event.clientY < r.top ||
    event.clientY > r.bottom ||
    event.clientX < r.left ||
    event.clientX > r.right
  ) {
    el.close();
  }
}

function selectAddress() {
  addrInputRef.value?.select();
}

async function copyAddress() {
  let ok = false;
  try {
    await navigator.clipboard.writeText(settingsUrl);
    ok = true;
  } catch {
    const input = addrInputRef.value;
    if (input) {
      input.focus();
      input.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
    }
  }
  copyButtonText.value = ok ? '已复制' : '手动复制';
  copyResultText.value = ok
    ? '已复制。请在新标签页的地址栏粘贴并回车。'
    : `地址已选中，请按 ${isMac ? '⌘ + C' : 'Ctrl + C'} 复制。`;
}

function interceptKeydown(event) {
  if (!isDialogOpen.value) return;
  event.stopImmediatePropagation();
  if (event.key === 'Escape') {
    event.preventDefault();
    dialogRef.value?.close();
  }
}

function interceptKeyup(event) {
  if (isDialogOpen.value) {
    event.stopImmediatePropagation();
  }
}

onMounted(() => {
  window.addEventListener('keydown', interceptKeydown, true);
  window.addEventListener('keyup', interceptKeyup, true);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', interceptKeydown, true);
  window.removeEventListener('keyup', interceptKeyup, true);
});
</script>

<template>
  <Teleport :to="buttonTarget">
    <button
      id="gj-tune"
      type="button"
      class="gj-icon"
      aria-label="卡顿处理"
      title="卡顿处理与画面设置"
      aria-haspopup="dialog"
      aria-controls="gj-comfort"
      :data-notice="hasNotice ? '' : null"
      @click.stop.prevent="openDialog"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.65"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d="M3 18a10 10 0 1 1 18 0M12 4v2m-7 3 1.5 1M19 9l-1.5 1M12 15l3.2-6.1" />
        <circle cx="12" cy="15" r="1.6" />
        <path d="M6.6 19h10.8" />
      </svg>
      <span>卡顿<span>处理</span></span>
    </button>
  </Teleport>

  <Teleport to="body">
    <dialog
      id="gj-comfort"
      ref="dialogRef"
      aria-labelledby="gc-title"
      @close="handleClose"
      @click="handleBackdropClick"
    >
      <div class="gc-frame">
        <div class="gc-head">
          <div>
            <div class="gc-kicker"><b>✦</b> 归界　·　画面设置</div>
            <h2 id="gc-title">卡顿处理</h2>
          </div>
          <button
            type="button"
            class="gc-close"
            aria-label="关闭卡顿处理"
            @click="dialogRef?.close()"
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              aria-hidden="true"
            >
              <path d="M5 5l14 14M5 19L19 5" />
            </svg>
          </button>
        </div>

        <div v-show="!isUnavailable" class="gc-mode">
          <div>
            <h3 id="gc-switch-label">流畅模式</h3>
            <p id="gc-quality">{{ qualityText }}</p>
          </div>
          <button
            role="switch"
            type="button"
            :aria-checked="String(isLightMode)"
            aria-labelledby="gc-switch-label"
            aria-describedby="gc-quality"
            @click="toggleLightMode"
          >
            <i></i>
          </button>
        </div>

        <section id="gc-guide">
          <h3 id="gc-browser">{{ guideTitle }}</h3>
          <p v-show="guideNote" id="gc-note">{{ guideNote }}</p>
          <div v-show="directDesktop" id="gc-addr">
            <input
              ref="addrInputRef"
              aria-label="浏览器设置地址"
              type="text"
              readonly
              spellcheck="false"
              :value="settingsUrl"
              @click="selectAddress"
            />
            <button id="gc-copy" type="button" @click="copyAddress">{{ copyButtonText }}</button>
          </div>
          <p v-show="copyResultText" id="gc-result" aria-live="polite">{{ copyResultText }}</p>
          <ol id="gc-steps">
            <li v-for="(step, idx) in guideSteps" :key="idx" v-html="step"></li>
          </ol>
        </section>

        <p v-show="footText" class="gc-foot">{{ footText }}</p>
      </div>
    </dialog>
  </Teleport>
</template>
