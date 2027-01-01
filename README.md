# 观止 · 网页版

电视上的「观止」搬到浏览器了，同一个玻璃皮肤：胶囊导航、底部深色遮罩的海报卡片、亮/暗跟随系统。

- 打开 `index.html` 就是一个完整网页应用，加到桌面后全屏运行，没有地址栏。
- 影视源与电视版同一套：填 TVBox 配置地址即可，可以存多个、随时切换。
- 播放走系统播放器直连，iPhone 原生支持 m3u8。

> 本仓库需要放入 `index.html`（观止网页本体）才能开 Pages。

## 支持范围

网页版只能读**接口类站点**（TVBox 配置里 `type: 1` 的 JSON 接口、`type: 0` 的 XML 接口）。

爬虫站点（`api` 形如 `csp_xxx`、`type: 3`）依赖安卓端的 JS 引擎与网络栈，浏览器里跑不起来，会自动从列表里隐藏。某个源点开一片空白，多半是它全是爬虫站，换一个源即可。

## 部署三步

1. **放文件**：把 `index.html` 上传到仓库根目录（Add file → Upload files）。
2. **开 Pages**：`Settings → Pages → Source: Deploy from a branch → main / (root) → Save`，几十秒后访问 `https://mochi-aa.github.io/guanzhi-web/`。
3. **加中转**（影视源接口基本都禁止网页跨域，必须做一次）：
   - Cloudflare 控制台 → `Workers & Pages` → `Create` → `Worker`，把本仓库 `worker.js` 整段粘进去部署；
   - 记下 `https://xxx.workers.dev`；
   - 观止里 `设置 → 中转地址` 粘贴保存。
   判断标准：不填时大概率一直转圈，填上就正常出片单。

最后在手机上打开站点 → Safari 分享 → 添加到主屏幕。

## 数据

配置、收藏、历史只存在本机浏览器 localStorage 里，换浏览器或清缓存即丢；网页本身没有任何统计上报。
