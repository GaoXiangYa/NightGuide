import { createSSRApp } from "vue";
import App from "./App.vue";
import { App as CapacitorApp } from "@capacitor/app";
export function createApp() {
  const app = createSSRApp(App);
  return {
    app,
  };
}

// #ifdef H5
if (typeof navigator !== "undefined" && "serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* 离线能力不可用时静默降级 */
    });
  });
}

// Android WebView（Capacitor）硬件返回键：优先回退页面，首页才退出。
const capacitor = (window as unknown as { Capacitor?: any }).Capacitor;
if (capacitor?.isNativePlatform?.()) {
  CapacitorApp.addListener("backButton", () => {
    const hash = window.location.hash || "";
    const isHome = !hash || hash.includes("/pages/index/index");
    if (isHome) {
      CapacitorApp.exitApp();
      return;
    }
    // H5 hash 路由下 WebView 的 canGoBack 不可靠，按页面层级回到可预期的上一级。
    if (hash.includes("/pages/drugs/detail")) window.location.hash = "#/pages/drugs/index";
    else if (hash.includes("/pages/topic/detail")) window.location.hash = "#/pages/search/search";
    else window.location.hash = "#/pages/index/index";
  });
}
// #endif
