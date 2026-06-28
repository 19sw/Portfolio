# DiFeng Liu Video Editor Portfolio

这是一个简单的视频剪辑作品集网页。它只使用 HTML、CSS 和 JavaScript，不需要后端、数据库或复杂框架。

## 项目文件结构

```text
Portfolio/
  index.html
  style.css
  script.js
  README.md
  start.command
```

## 如何本地打开网站

推荐双击 `start.command` 打开网站。

这样网站会用这个地址打开：

```text
http://127.0.0.1:5500/index.html
```

这个方式更适合预览 YouTube 小窗，因为 YouTube 嵌入播放器需要网页有正常的网址来源。

如果只是看页面文字和样式，也可以直接双击 `index.html`。但是直接打开 `index.html` 时，YouTube 小窗可能会显示 `Error 153`，这是本地文件打开方式的问题，不是视频链接错。

## 如何替换名字和文字

打开 `index.html`：

- 修改页面顶部和首页里的 `DiFeng Liu`
- 修改 `Video Editor Portfolio`
- 修改 About Me 区域里的个人介绍
- 修改 Contact 区域里的邮箱和社交媒体链接

## 如何替换作品标题、描述和视频

打开 `script.js`，找到 `videoProjects` 这个列表。

每一个 `{ ... }` 就是一个作品卡片。你可以修改：

- `title`：作品标题
- `description`：作品描述
- `type`：保持 `"youtube"`
- `youtubeId`：YouTube 视频 ID

## 使用 YouTube 视频 ID

YouTube 视频链接通常长这样：

```text
https://www.youtube.com/watch?v=KjJwBmdJgPU
```

这里的 YouTube 视频 ID 是：

```text
KjJwBmdJgPU
```

把这个 ID 放进 `script.js` 的 `youtubeId`：

```js
type: "youtube",
youtubeId: "KjJwBmdJgPU"
```

如果要换成另一个 YouTube 视频，只需要替换 `youtubeId` 后面的内容。

这个网页现在不再使用本地 mp4 文件作为作品视频来源。

## 如何替换联系方式

打开 `index.html`，找到 Contact 区域：

- 把 `your-email@example.com` 换成你的邮箱
- 把 Instagram、TikTok、LinkedIn 的 `href="#"` 换成你的真实链接

## 如何部署给别人看

最简单的两个选择：

1. GitHub Pages：把这些文件上传到 GitHub 仓库，然后在仓库设置里开启 Pages。
2. Netlify：把整个文件夹拖到 Netlify 的部署页面，生成公开网址。

如果只是自己预览，不需要部署，直接打开 `index.html` 就可以。
