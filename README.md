# WhaleOcean · 巨鲸深海

在三片由 Canvas 绘制的海域观察 54 个虚构钱包。生物大小随模拟资产变化。

- 点击生物或用搜索查找物种和钱包，查看持仓、收发记录并关注地址。
- 大额流动会产生水波，点击动态可分别查看收发双方。
- 切换 Ethereum、Solana 和 Arbitrum 收集六种生物。在翡翠环礁寻找星海鲸。
- 可隐藏地址标签，进入沉浸模式后点击空白处或按 Esc 退出。

![桌面预览](docs/preview.png)

[手机预览](docs/mobile.png)

## 本地运行

建议 Node.js 22 或更新版本。

```sh
npm ci
npm run dev
```

访问 http://127.0.0.1:5181/ 。运行 `npm run build` 生成 dist。运行 `npm test` 构建并用 Playwright 测试桌面和移动视口，需要安装 Chrome。

纯前端演示，所有数据均为模拟，无真实链上操作。存档使用 localStorage，按浏览器和访问地址隔离，可在设置内重置。
