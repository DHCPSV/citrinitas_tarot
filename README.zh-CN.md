<div align="center">
  <img src="public/icon-192.png" alt="Citrinitas 图标" width="76" height="76" />
  <h1>Citrinitas</h1>
  <p>基于公有领域历史牌面与权威原典的塔罗工作台 —— 支持网页端与独立 Android App。</p>
  <p>
    <a href="README.md">English</a> · <strong>简体中文</strong>
  </p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-2d4a3d?style=flat-square" alt="AGPL-3.0 License" /></a>
    <img src="https://img.shields.io/badge/decks-Public%20Domain-8c7848?style=flat-square" alt="公有领域牌面" />
    <img src="https://img.shields.io/badge/platforms-Web%20%7C%20Android-2d4a3d?style=flat-square" alt="支持 Web 与 Android" />
    <img src="https://img.shields.io/badge/languages-6-2d4a3d?style=flat-square" alt="6 种语言" />
  </p>
</div>

<br />

<p align="center">
  <img src="docs/screenshots/mobile-showcase.png" alt="Citrinitas 手机端界面展示" width="100%" />
</p>

> **免责声明** — 现实生活中的选择，归根结底仍应由自身的品德与良知去引导；牌面更适合当作一面供思考与自省的镜子，而不是用来替代判断的依据。遇到拿不准的事，不妨放松心态，尽量避免反复抽牌，让它自然地作为参考而非打扰生活。Citrinitas 是一个基于历史牌面与原典文献的查阅工具，不构成医疗、法律、财务或心理建议。

## 为什么要做这个

应用商店里大多数塔罗软件要么广告密集，要么塞满了各种廉价特效和东拼西凑的解牌文案。我想做一个真正适合严肃阅读和日常实占的工具：忠实还原的历史牌面、随时可查阅的原典出处、数学上无偏的洗牌方式，以及针对手机竖屏重新设计、而不是把电脑版硬挤窄的操作界面。

Citrinitas 支持在电脑/手机浏览器中使用（可部署到任意服务器），同时通过 **Capacitor** 打包为独立的 **Android App**——所有牌面图片、原典文本与商标字体直接内置在 APK 中，安装后无需服务器也能完全离线运行。

## 界面预览

<p align="center">
  <img src="docs/screenshots/desktop-home.png" alt="桌面端主页与 1909 牌堆" width="100%" />
</p>

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/desktop-shelf.png" alt="体系切换铁盒抽屉" width="100%" />
      <br /><sub><strong>体系切换</strong> — 在韦特、马赛与索拉·布斯卡三大传统及各公版画风间切换。</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/desktop-reading.png" alt="深绿牌桌关系六牌展开" width="100%" />
      <br /><sub><strong>牌桌展开</strong> — 清晰留白布局，支持缩放平移、补牌、导出 PNG 与复制给 AI。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/desktop-inspector.png" alt="原典详情与对应表" width="100%" />
      <br /><sub><strong>原典查阅</strong> — 收录韦特 1910《塔罗图解之钥》、Book T、帕普斯 1889 及 1491 索拉·布斯卡考据，支持一键切回原著语种。</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/desktop-compendium.png" alt="78 张牌库检索" width="100%" />
      <br /><sub><strong>牌库检索</strong> — 按体系、花色、四元素与关键词浏览全部 78 张牌面。</sub>
    </td>
  </tr>
</table>

## 主要功能

- **三大历史体系、五套公版原件**：完整保留各历史版本的原始宽高比，不裁切牌面上下边缘。
- **直引权威典籍**：内置韦特《塔罗图解之钥》（1910）、金色黎明《Book T》（1888）、帕普斯《Le Tarot des Bohémiens》（1889）及大英博物馆 1907 年索拉·布斯卡编目参考；非原著语种下提供一键切换回原文的功能。
- **真实熵源无偏洗牌**：支持「自动洗牌」（硬件 CSPRNG + 交互微熵）与「手动洗牌」（采集用户在牌桌上的手势轨迹与节奏生成种子），经无偏算法生成牌序与正逆位。
- **桌面端与手机端分态交互**：针对竖屏全面屏手机独立设计了底部拇指操作栏、展开时自动收起导航栏、扇形滑选抽牌及可拖拽补牌，兼顾窄屏单手操作。
- **牌阵与实体牌录入**：内置单牌、三牌、圣三角、二择一、关系六牌、凯尔特十字、自由排布，支持可视化自定义牌阵与「记录实体牌」模式。
- **元素尊贵、归档与导出**：自动标注相邻元素尊贵关系；支持记录归档与事后验证状态、JSON 备份导入导出、高清 PNG 牌阵图导出，以及复制适合粘贴至任意 AI 工具的结构化文本。
- **六种界面语言**：`简体中文`、`English`、`日本語`、`Français`、`Español`、`Deutsch`。
- **外观与性能**：提供 4 套牌桌材质配色、牌背样式、待机背景流牌开关、UI 比例预设（小/中/大）、减少动效选项及自定义牌面上传；按需分包加载并内置 `320px` 缩略图，兼容低配安卓机与 Safari。

## 内置牌面与公有领域来源

`public/cards/` 内的所有历史牌面图像均已核验为**公有领域（Public Domain）**，可免费商用：

| 体系 | 软件内版本 | 来源与馆藏 | 授权状态 |
| --- | --- | --- | --- |
| 韦特塔罗（RWS） | 韦特世纪调色版 / 1909 Pam-A 初印原色 / 铜版单色蚀刻 | 1909 Pamela Colman Smith & A. E. Waite 原版（调色/蚀刻为 CSS 滤镜效果） | 公有领域 |
| 马赛塔罗 | 让·多达尔 1701 里昂古版 | 里昂 c. 1701，法国国家图书馆（BnF）/ Wikimedia Commons | 公有领域 |
| 马赛塔罗 | 康韦尔 1760 馆藏版 | BnF Gallica `btv1b10539497f`（Paul Marteau #411，1760 康韦尔版式） | 公有领域 |
| 马赛塔罗 | 贝桑松塔罗 · Lequart 1890 | Lequart（巴黎 c. 1890），BnF / Wikimedia Commons | 公有领域 |
| 索拉·布斯卡 | 1491 布雷拉手绘彩印原版 / 黑白铜版原拓 | 费拉拉 c. 1491，布雷拉美术馆 / 大英博物馆 1907 编目 | 公有领域 |

## 本地开发与构建

### Web 端

需要 Node.js 18+。

```bash
npm install
npm run dev       # 启动本地开发服务器（默认端口 5173）
npm run build     # 类型检查并构建静态产物到 dist/
npm run preview   # 本地预览生产构建
```

构建产物为 `dist/` 下的纯静态文件，可直接部署到任意服务器或静态托管平台。

### Android 客户端（Capacitor）

需要 Android Studio（含 Android SDK）与 JDK 21。

```bash
npm run android:sync   # 构建 dist/ 并同步所有离线资源进 android/
npm run android:open   # 用 Android Studio 打开项目以调试或打包 APK
```

所有牌面图片、原典数据与 *Marcellus* 商标字体均直接打包在 APK 内，可完全离线运行。

## 技术栈

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Framer Motion · Capacitor（Android）· Dexie（IndexedDB）· Lucide Icons

字体均采用可免费商用的 **SIL OFL 1.1** 开源字体：*Marcellus*（商标字标，已内置离线打包）、*Newsreader*、*DM Sans*、*IBM Plex Mono*、*Noto Sans/Serif SC*、*Noto Sans JP*、*Shippori Mincho*。

## 许可协议与商标说明

- **源代码协议**：本项目源代码以 [GNU Affero General Public License v3.0（AGPL-3.0）](LICENSE) 发布。若你修改本项目并分发或部署为在线服务，修改后的完整源码也必须以 AGPL-3.0 开源。
- **内置牌面图像**：均为公有领域（见上表）。
- **名称与商标保留**：AGPL-3.0 仅涵盖源代码，**不包含 `Citrinitas` 名称、商标与图标标识的使用授权**。如果你基于本项目发布分支或衍生服务，请更换产品名称。
- **关于后续 Pro 版**：本项目当前由作者独立维护，未来可能会在此核心版本之外单独提供包含云同步或扩展功能的商业 Pro 版本。

欢迎通过 Issue 反馈问题或建议；如需提交 PR，请先开 Issue 沟通改动范围与贡献条款。
