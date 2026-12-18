# Snowdown Theme

A winter and Christmas theme plugin for [DeepSeek Harness](https://deepseek.com) (DSH).

Real screenshots of the plugin running in DeepSeek Harness:

![Snowdown Theme in dark mode, screenshot of the running plugin](docs/preview.png)

![Snowdown Theme in light mode, screenshot of the running plugin](docs/preview-light.png)

![Snowdown Theme on the DSH home screen with the sidebar and composer decorated](docs/preview-home.png)

## What it does

- Aurora gradient background, drifting snowflakes, and large slow-spinning snowflake decorations.
- Snow caps on the composer input and on message bubbles, with Christmas tree, star and gift decorations.
- A snowy composer cap decorated with holly, a Christmas tree, star, gift and a flying reindeer.
- Sidebar decorations: garland with stockings, candy, baubles and a star; a Santa hat on the sidebar logo; a snow-capped "new session" button.
- Light and dark theme variants, following DSH's theme switch; animations stop when the system prefers reduced motion.

## Install

From the DSH plugin market, or directly from GitHub source in a terminal:

```sh
dsh plugin add github:PandaHYY/dsh-snowdown-theme
```

The package is not published to npm yet; installing from GitHub source works without an npm package. The plugin declares `dsh.bundle.patch` in `package.json` (`./cordis.patch.yml`), so `dsh plugin add` can install it from this repository.

## Compatibility

- DeepSeek Harness web client, `engines.dsh: >=0.2.0-rc.1`
- Node.js >= 20 for building from source

## Development

Source lives in `src/`; `client.js` is generated from `src/client.template.js` and `src/symbols.json`:

```sh
node src/build.js
```

## License

MIT

---

# Snowdown Theme（雪夜圣诞主题）

给 DeepSeek Harness 用的冬日圣诞主题插件。

以下是插件在 DeepSeek Harness 中实际运行的截图：

![Snowdown Theme 深色主题实际运行截图](docs/preview.png)

![Snowdown Theme 浅色主题实际运行截图](docs/preview-light.png)

![Snowdown Theme 在 DSH 首页的实际效果：侧边栏与输入框装饰](docs/preview-home.png)

## 功能

- 极光渐变背景、飘雪，以及缓慢旋转的大雪花装饰。
- 输入框与消息气泡顶部有积雪；气泡上带圣诞树、星星与礼物装饰。
- 输入框上方的雪坡装饰：冬青、圣诞树、星星、礼物与飞行的驯鹿。
- 侧边栏装饰：袜子、糖果、彩球和星星组成的挂饰；侧边栏 logo 的圣诞帽；带积雪的「新会话」按钮。
- 跟随 DSH 的浅色 / 深色主题切换；系统开启「减少动态效果」时停止动画。

## 安装

在 DSH 插件市场搜索 Snowdown Theme，或直接从 GitHub 源码安装：

```sh
dsh plugin add github:PandaHYY/dsh-snowdown-theme
```

当前尚未发布到 npm；直接从 GitHub 源码安装即可，不需要 npm 包。插件在 `package.json` 中声明了 `dsh.bundle.patch`（`./cordis.patch.yml`），因此 `dsh plugin add` 可以从本仓库安装。

## 兼容性

- DeepSeek Harness Web 客户端，`engines.dsh: >=0.2.0-rc.1`
- 从源码构建需要 Node.js >= 20

## 开发

源码在 `src/`，`client.js` 由 `src/client.template.js` 与 `src/symbols.json` 生成：

```sh
node src/build.js
```

## 许可证

MIT
