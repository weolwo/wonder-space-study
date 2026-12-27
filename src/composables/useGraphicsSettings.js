import { computed, readonly, ref } from 'vue';

const STORAGE_KEY = 'guijie.moon.graphics.v1';

const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
const isEdge =
  /Edg\//.test(ua) ||
  (typeof navigator !== 'undefined' &&
    navigator.userAgentData?.brands?.some((v) => v.brand === 'Microsoft Edge'));
const isMobile =
  /Android|iPhone|iPad|iPod|Mobile/i.test(ua) ||
  (typeof navigator !== 'undefined' && /Macintosh/.test(ua) && navigator.maxTouchPoints > 2);
const isChrome = !isEdge && /Chrome\//.test(ua) && !/OPR\/|YaBrowser\/|Vivaldi\//.test(ua);
const isFirefox = /Firefox\//.test(ua);
const isMac = /Macintosh/.test(ua);

const savedMode = ref(null);
try {
  savedMode.value = localStorage.getItem(STORAGE_KEY);
} catch {
  savedMode.value = null;
}

const isSoftwareRenderer = ref(false);
const isSlowFps = ref(false);
const isUnavailable = ref(false);
const isRecovering = ref(false);
const isDialogOpen = ref(false);
const isLoading = ref(true);
const isDockedInHud = ref(false);
const failureMessage = ref('');
const copyButtonText = ref('复制地址');
const copyResultText = ref('');

let pauseCb = () => {};
let resizeCb = () => {};
let pendingResize = false;
let lastFrames = 0;
let frames = 0;
let slowWindows = 0;
let readyAt = 0;
let bridgeInstalled = false;

const isLightMode = computed(() =>
  savedMode.value === null ? isSoftwareRenderer.value : savedMode.value === 'light'
);

const hasNotice = computed(
  () => !isRecovering.value && (isSoftwareRenderer.value || isSlowFps.value || isUnavailable.value)
);

const directDesktop = !isMobile && (isChrome || isEdge);
const targetBrowserName = isEdge ? 'Edge' : 'Chrome';
const settingsUrl = directDesktop ? `${isEdge ? 'edge' : 'chrome'}://settings/system` : '';

const guideTitle = computed(() =>
  directDesktop ? `${targetBrowserName} 图形加速` : isMobile ? '手机和平板' : '浏览器图形加速'
);

const guideNote = computed(() => {
  if (isUnavailable.value) return '三维画面未能正常显示。';
  if (isSoftwareRenderer.value) return '当前正在用软件渲染，建议检查硬件加速。';
  if (isSlowFps.value) return '近期帧率偏低，建议先试试流畅模式。';
  if (directDesktop) return '画面仍卡顿时，请检查浏览器的硬件加速。';
  return '';
});

const guideSteps = computed(() => {
  if (directDesktop) {
    const paste = isMac ? '⌘ + V' : 'Ctrl + V';
    const newTab = isMac ? '⌘ + T' : 'Ctrl + T';
    return [
      `复制地址，按 <b>${newTab}</b> 新建标签页，粘贴到地址栏（${paste}）并回车。`,
      `开启<b>“使用图形加速”</b>或“使用硬件加速”，按提示重新启动 ${targetBrowserName}。`,
    ];
  }
  if (isMobile) {
    return [
      !isUnavailable.value
        ? '先开启上方的流畅模式，关闭其他大型应用。'
        : '关闭其他大型应用后重试。',
      '请使用独立浏览器打开，避免在聊天窗口中运行。',
    ];
  }
  if (isFirefox) {
    return [
      '进入设置 → 常规 → 性能，取消勾选推荐的性能设置。',
      '启用可用的硬件加速并重新启动浏览器。',
    ];
  }
  return [
    '在浏览器设置中搜索“图形加速”或“硬件加速”，若有该选项，将其打开。',
    '若没有此选项，可用最新的 Chrome 或 Edge 打开游戏。',
  ];
});

const qualityText = computed(() =>
  isLightMode.value ? '已降低分辨率，精简水面和街道倒影。' : '降低分辨率，精简水面和街道倒影。'
);

const footText = computed(() =>
  !isUnavailable.value && !isMobile ? '重新启动浏览器后，本局进度会重置。' : ''
);

function setDialogOpen(open) {
  isDialogOpen.value = open;
  if (!open && pendingResize) {
    pendingResize = false;
    resizeCb();
  }
}

function openDialog() {
  if (isDialogOpen.value) return;
  isRecovering.value = true;
  copyButtonText.value = '复制地址';
  copyResultText.value = '';
  pauseCb();
  isDialogOpen.value = true;
}

function toggleLightMode() {
  savedMode.value = isLightMode.value ? 'full' : 'light';
  try {
    localStorage.setItem(STORAGE_KEY, savedMode.value);
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
  pendingResize = true;
}

function reportFailure(message) {
  if (isUnavailable.value) return;
  failureMessage.value = message || '加载失败，请重新加载或检查浏览器图形加速。';
  isUnavailable.value = true;
  isDockedInHud.value = false;
  isLoading.value = true;
}

function markLoaded() {
  if (!isUnavailable.value) {
    isLoading.value = false;
  }
}

function resetDockState() {
  isDockedInHud.value = false;
  pauseCb = () => {};
  resizeCb = () => {};
  readyAt = 0;
  lastFrames = 0;
  frames = 0;
  slowWindows = 0;
}

function installGraphicsBridge() {
  if (bridgeInstalled) return;
  bridgeInstalled = true;

  window.reportGameFailure = reportFailure;
  window.guijieGraphics = {
    get light() {
      return isLightMode.value;
    },
    get opened() {
      return isDialogOpen.value;
    },
    fail: () => reportFailure(failureMessage.value),
    show: openDialog,
    detect(renderer) {
      try {
        const gl = renderer.getContext();
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const driver = gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL || gl.RENDERER);
        isSoftwareRenderer.value =
          /swiftshader|llvmpipe|software rasterizer|microsoft basic render|softpipe|lavapipe|WARP\b/i.test(
            driver
          );
      } catch {
        // Ignore renderer info access errors
      }
    },
    connect(_root, reset, fit) {
      if (isUnavailable.value) return;
      pauseCb = reset;
      resizeCb = fit;
    },
    ready() {
      if (isUnavailable.value) return;
      if (document.getElementById('gj-tune-slot')) {
        isDockedInHud.value = true;
      }
      readyAt = performance.now() + 3800;
    },
    sample(t) {
      if (
        !readyAt ||
        t < readyAt ||
        document.hidden ||
        isDialogOpen.value ||
        isRecovering.value ||
        window.__lens
      ) {
        lastFrames = 0;
        return;
      }
      if (!lastFrames) {
        lastFrames = t;
        frames = 0;
        return;
      }
      frames += 1;
      if (t - lastFrames < 2400) return;
      slowWindows = (frames * 1000) / (t - lastFrames) < 23 ? slowWindows + 1 : 0;
      lastFrames = t;
      frames = 0;
      if (slowWindows >= 2 && !isSlowFps.value) {
        isSlowFps.value = true;
      }
    },
  };
}

export function useGraphicsSettings() {
  installGraphicsBridge();
  return {
    isLightMode: readonly(isLightMode),
    isDialogOpen: readonly(isDialogOpen),
    isUnavailable: readonly(isUnavailable),
    isLoading: readonly(isLoading),
    isDockedInHud: readonly(isDockedInHud),
    hasNotice: readonly(hasNotice),
    failureMessage: readonly(failureMessage),
    copyButtonText,
    copyResultText,
    directDesktop,
    settingsUrl,
    isMac,
    guideTitle: readonly(guideTitle),
    guideNote: readonly(guideNote),
    guideSteps: readonly(guideSteps),
    qualityText: readonly(qualityText),
    footText: readonly(footText),
    openDialog,
    setDialogOpen,
    toggleLightMode,
    reportFailure,
    markLoaded,
    resetDockState,
  };
}
