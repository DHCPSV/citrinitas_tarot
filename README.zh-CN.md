<div align="center">
  <img src="public/icon-192.png" alt="Citrinitas 图标" width="76" height="76" />
  <h1>Citrinitas</h1>
  <p>基于公有领域历史牌面与经典原典的塔罗工作台，支持网页端与独立 Android App。</p>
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
  <img src="docs/screenshots/mobile-showcase-zh.png" alt="Citrinitas 手机端界面" width="100%" />
</p>

> **免责声明** — 现实生活中的选择应由自身的品德与良知引导；牌面更适合当作供思考与自省的参考，而不是替代判断的依据。遇到拿不准的事不妨放松心态，尽量避免反复抽牌，让它自然地融入生活而非干扰生活。Citrinitas 是一个基于历史牌面与文献的查阅工具，不构成医疗、法律、财务或心理建议。

## 项目简介

大多数塔罗应用充斥着广告、随手编造的每日运势和极其主观的解牌摘要。Citrinitas 只保留真正用得到的部分：未裁切的历史牌面扫描件、直接取自公开文献与专业书籍的参考文本、无偏的洗牌方式，以及针对手机竖屏单独调整的界面。

本项目既可在电脑与手机浏览器中运行（可部署到任意服务器），也可以通过 **Capacitor** 打包为独立的 **Android App**。全部牌面图片、参考文本和主标识字体都打包在 APK 内，安装后不依赖外部服务器即可离线使用。首个测试版安装包见 [Releases](https://github.com/DHCPSV/citrinitas_tarot/releases)。

## 界面预览

<p align="center">
  <img src="docs/screenshots/desktop-home-zh.png" alt="桌面端主页与 1909 牌堆" width="100%" />
</p>

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/desktop-shelf-zh.png" alt="三大塔罗体系选择界面" width="100%" />
      <br /><sub><strong>体系切换</strong> — 在韦特、马赛与索拉·布斯卡三大传统及各公版画风间切换。</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/desktop-reading-zh.png" alt="深绿牌桌关系六牌展开" width="100%" />
      <br /><sub><strong>牌桌展开</strong> — 支持缩放平移、补牌、导出 PNG 与复制结构化文本给 AI。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/desktop-inspector-zh.png" alt="原典详情与对应表弹窗" width="100%" />
      <br /><sub><strong>牌面查阅</strong> — 收录韦特（1910）、Book T、帕普斯（1889）及索拉·布斯卡考据，支持一键切回原著语种。</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/desktop-compendium-zh.png" alt="78 张牌库检索" width="100%" />
      <br /><sub><strong>牌库浏览</strong> — 按体系、花色、四元素与关键词筛选全部 78 张牌面。</sub>
    </td>
  </tr>
</table>

## 主要功能

- **三大历史体系、五套公版原件**：保留各历史版本的原始宽高比，不裁切牌面边缘。
- **公开文献与专业书籍参考**：参考文本直接取自韦特《塔罗图解之钥》（1910）、金色黎明《Book T》（1888）、帕普斯《Le Tarot des Bohémiens》（1889）及大英博物馆 1907 年索拉·布斯卡编目等公开著作；在非原著语种界面下可一键切回原文。
- **无偏洗牌**：自动洗牌结合系统加密随机数与操作时机，手动洗牌采集你在牌桌上的划动轨迹作为随机种子，再经 Fisher–Yates 算法生成均匀分布的牌序与正逆位。
- **独立的桌面端与手机端布局**：竖屏手机采用底部操作栏、展开时自动收起导航、扇形滑选抽牌等适合单手操作的界面，而不是将桌面版直接缩窄。
- **牌阵与实体牌录入**：内置单牌、三牌、圣三角、二择一、关系六牌、凯尔特十字、自由排布，支持拖拽自定义牌阵及「记录实体牌」模式。
- **元素尊贵、记录与导出**：自动判断相邻元素尊贵关系；支持记录归档与事后核对、JSON 备份导入导出、导出 PNG 牌阵图，以及复制适合粘贴至任意 AI 工具的结构化文本。
- **六种界面语言**：`简体中文`、`English`、`日本語`、`Français`、`Español`、`Deutsch`。
- **外观与设置**：提供 4 套牌桌配色、多种牌背、可选的待机背景卡片、UI 大小预设（小/中/大）、减少动效开关及自定义牌面上传。
- **加载与兼容**：按需分包加载并内置 `320px` 缩略图，针对较旧安卓机型与 Safari 做了渲染优化。

## 牌面来源与授权

`public/cards/` 内的历史牌面图像均来自公有领域馆藏版本：

| 体系 | 软件内版本 | 来源与馆藏 | 授权 |
| --- | --- | --- | --- |
| 韦特塔罗（RWS） | 韦特世纪调色版 / 1909 Pam-A 初印原色 / 铜版单色蚀刻 | 1909 Pamela Colman Smith & A. E. Waite 原版（调色/蚀刻为 CSS 滤镜） | 公有领域 |
| 马赛塔罗 | 让·多达尔 1701 里昂古版 | 里昂 c. 1701 — 法国国家图书馆（BnF）/ Wikimedia Commons | 公有领域 |
| 马赛塔罗 | 康韦尔 1760 馆藏版 | BnF Gallica `btv1b10539497f`（Paul Marteau #411，1760 康韦尔版式） | 公有领域 |
| 马赛塔罗 | 贝桑松塔罗 · Lequart 1890 | Lequart（巴黎 c. 1890）— BnF / Wikimedia Commons | 公有领域 |
| 索拉·布斯卡 | 1491 布雷拉手绘彩印原版 / 黑白铜版原拓 | 费拉拉 c. 1491 — 布雷拉美术馆 / 大英博物馆 1907 编目 | 公有领域 |

## 本地开发与构建

### Web 端

需要 Node.js 18+。

```bash
npm install
npm run dev       # 启动开发服务器（端口 5173）
npm run build     # 类型检查并构建静态文件到 dist/
npm run preview   # 本地预览生产构建
```

`dist/` 为纯静态文件，可部署到任意服务器或静态托管平台。

### Android 客户端（Capacitor）

需要 Android Studio（含 Android SDK）与 JDK 21。

```bash
npm run android:sync   # 构建 dist/ 并同步资源进 android/
npm run android:open   # 用 Android Studio 打开工程
```

所有牌面图片、参考文本与 *Marcellus* 主标识字体均内置于 APK 内，无需联网或外部服务器即可运行。

## 技术栈

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Framer Motion · Capacitor（Android）· Dexie（IndexedDB）· Lucide Icons

字体均采用可免费商用的 **SIL OFL 1.1** 开源字体：*Marcellus*（主标识，已随包内置）、*Newsreader*、*DM Sans*、*IBM Plex Mono*、*Noto Sans/Serif SC*、*Noto Sans JP*、*Shippori Mincho*。

## 许可协议与商标说明

- **源代码协议**：采用 [GNU Affero General Public License v3.0（AGPL-3.0）](LICENSE)。修改后若对外分发或部署为在线服务，修改后的完整源码也须以 AGPL-3.0 开源。
- **内置牌面图像**：均为公有领域（见上表）。
- **名称与标志**：AGPL-3.0 仅涵盖源代码，**不包含 `Citrinitas` 名称与图标标识的使用授权**。如基于本项目发布分支或衍生应用，请更换产品名称。
- **关于后续 Pro 版**：本项目目前由作者独立维护，未来可能会在此核心版本之外单独发布包含扩展功能的商业 Pro 版本。

欢迎通过 Issue 反馈问题或建议；如需提交 PR，请先开 Issue 沟通改动范围与贡献条款。
