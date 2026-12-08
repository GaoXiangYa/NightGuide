<script setup lang="ts">
import { onLaunch } from "@dcloudio/uni-app";

onLaunch(() => {
  // 首版数据全部内置，无需登录与网络请求。
  console.log("[NightGuide] launched");
});
</script>

<style>
/* ============================================================
   NightGuide · global design tokens
   ============================================================ */
page,
uni-page-body {
  background: #05080e;
}

html,
body {
  margin: 0;
  padding: 0;
  background: #05080e;
}

view,
text,
scroll-view,
input,
button {
  box-sizing: border-box;
}

.ng-page {
  --bg: #070c14;
  --bg-soft: #0a111c;
  --surface: #101a28;
  --surface-2: #162234;
  --surface-3: #1c2a3e;
  --line: rgba(255, 255, 255, 0.075);
  --line-strong: rgba(255, 255, 255, 0.14);
  --text: #e9eff8;
  --text-2: #a4b2c6;
  --text-3: #6e8098;
  --amber: #f2c879;
  --amber-strong: #ffd894;
  --amber-weak: rgba(242, 200, 121, 0.12);
  --teal: #6ee7d8;
  --teal-weak: rgba(110, 231, 216, 0.1);
  --danger: #ff8a8a;
  --danger-weak: rgba(255, 122, 122, 0.11);
  --warn: #f5b84c;
  --warn-weak: rgba(245, 184, 76, 0.1);
  --shadow: 0 22px 60px rgba(0, 0, 0, 0.5);
  position: relative;
  min-height: 100vh;
  width: 100%;
  background:
    radial-gradient(120% 70% at 50% -10%, rgba(38, 59, 92, 0.55) 0%, rgba(7, 12, 20, 0) 55%),
    var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB",
    "Noto Sans SC", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  font-size: 15px;
  line-height: 1.65;
}

.ng-page.theme-light {
  --bg: #f2eee5;
  --bg-soft: #f8f5ee;
  --surface: #fffdf8;
  --surface-2: #f2ece0;
  --surface-3: #e9e1d2;
  --line: rgba(27, 39, 56, 0.1);
  --line-strong: rgba(27, 39, 56, 0.18);
  --text: #172235;
  --text-2: #4d5b70;
  --text-3: #8491a4;
  --amber: #a96c0b;
  --amber-strong: #8b5707;
  --amber-weak: rgba(169, 108, 11, 0.1);
  --teal: #0d7c71;
  --teal-weak: rgba(13, 124, 113, 0.08);
  --danger: #bb3a32;
  --danger-weak: rgba(187, 58, 50, 0.08);
  --warn: #a86a0c;
  --warn-weak: rgba(168, 106, 12, 0.1);
  --shadow: 0 22px 60px rgba(64, 50, 30, 0.12);
  background:
    radial-gradient(120% 70% at 50% -10%, rgba(255, 255, 255, 0.9) 0%, rgba(242, 238, 229, 0) 60%),
    var(--bg);
}

.shell {
  position: relative;
  width: 100%;
  max-width: 560px;
  min-height: 100vh;
  margin: 0 auto;
}

@media (min-width: 720px) {
  .shell {
    box-shadow: 0 0 0 1px var(--line), 0 40px 90px rgba(0, 0, 0, 0.55);
  }
  .ng-page.theme-light .shell {
    box-shadow: 0 0 0 1px var(--line), 0 40px 90px rgba(74, 58, 32, 0.16);
  }
}

/* ---------- typography ---------- */
.eyebrow {
  display: block;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--amber);
}

.display {
  display: block;
  font-family: "Noto Serif SC", "Songti SC", STSong, "Source Han Serif SC", serif;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--text);
}

.muted {
  color: var(--text-2);
}

.tiny {
  font-size: 11px;
  color: var(--text-3);
}

.mono-num {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum";
}

/* ---------- primitives ---------- */
.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 18px;
}

.chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.025);
  color: var(--text-2);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}

.ng-page.theme-light .chip {
  background: rgba(255, 255, 255, 0.6);
}

.chip:active {
  background: var(--amber-weak);
  border-color: rgba(242, 200, 121, 0.35);
  color: var(--amber);
}

.chip--amber {
  border-color: rgba(242, 200, 121, 0.32);
  background: var(--amber-weak);
  color: var(--amber);
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.035);
  color: var(--text-2);
  font-size: 18px;
  line-height: 1;
}

.icon-btn:active {
  background: var(--surface-2);
}

.press:active {
  opacity: 0.72;
}

.search-glyph {
  position: relative;
  width: 17px;
  height: 17px;
  border: 1.6px solid var(--text-3);
  border-radius: 50%;
  flex: 0 0 auto;
}

.search-glyph::after {
  content: "";
  position: absolute;
  right: -5px;
  bottom: -2px;
  width: 7px;
  height: 1.6px;
  border-radius: 2px;
  background: var(--text-3);
  transform: rotate(45deg);
}

.hairline {
  height: 1px;
  background: var(--line);
}

/* ---------- buttons ---------- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 46px;
  padding: 0 18px;
  margin: 0;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface-2);
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
}

.btn::after {
  border: none;
}

.btn--primary {
  border-color: transparent;
  background: var(--amber);
  color: #1a1408;
}

.btn--ghost {
  background: transparent;
}

.btn:active {
  opacity: 0.75;
}

/* ---------- motion ---------- */
@keyframes ng-rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.rise {
  animation: ng-rise 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

@keyframes ng-pulse {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 0.9;
  }
}

/* ---------- scrollbars ---------- */
::-webkit-scrollbar {
  width: 0;
  height: 0;
  background: transparent;
}
</style>
