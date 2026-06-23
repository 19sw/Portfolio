请根据下面的整体计划，帮我一步一步完成一个简单的视频剪辑作品集 Portfolio 网站。

我的核心目标是：
我是一个剪辑新手，我想做一个网页，让别人打开后可以看到我的剪辑作品，并且可以直接播放或点击观看视频。

请保持项目简单，不要做复杂功能。

---

# Video Editor Portfolio 项目整体计划表

## 项目定位

项目名称：DiFeng Liu Video Editor Portfolio

项目类型：静态个人作品集网站

目标用户：

* 招聘者
* 老师
* 同学
* 可能想了解我剪辑能力的人

核心功能：

* 展示我的个人介绍
* 展示我的剪辑作品
* 让别人可以播放或点击观看我的视频
* 显示我的联系方式

暂时不需要：

* 登录系统
* 数据库
* 后端 API
* 上传功能
* 增加作品功能
* 删除作品功能
* 修改作品功能
* 复杂动画
* 复杂框架

---

# 技术选择

请使用最简单的静态网页技术：

1. HTML
2. CSS
3. JavaScript

不要使用：

* React
* Next.js
* Node.js 后端
* 数据库
* 复杂 UI 框架

---

# 文件结构

请按照下面的结构创建项目：

portfolio/
index.html
style.css
script.js
videos/
sample-video-1.mp4
sample-video-2.mp4
images/
thumbnail-1.jpg
thumbnail-2.jpg

说明：

* 如果我使用本地视频，就把 mp4 文件放进 videos 文件夹
* 如果我使用视频链接，例如 YouTube、Vimeo、Google Drive，就不一定需要 videos 文件夹
* images 文件夹可以用来放视频封面图
* 请在代码注释里告诉我以后应该替换哪里

---

# 页面结构计划

## 第一部分：Hero 首页区域

目的：
让别人一进入网页就知道这是我的剪辑作品集。

内容：

* 名字：DiFeng Liu
* 标题：Video Editor Portfolio
* 简短介绍：
  I am a beginner video editor who enjoys creating clean, engaging, and story-driven videos.
* 一个按钮：View My Work
* 点击按钮后跳转到作品展示区域

要求：

* 简洁
* 干净
* 不要太夸张
* 适合大学生和剪辑新手

---

## 第二部分：About Me 个人介绍区域

目的：
简单介绍我是谁，我为什么做这个 Portfolio。

内容方向：

* 我是一名正在学习视频剪辑的学生
* 我对短视频、视觉表达、故事节奏和剪辑感兴趣
* 我正在不断练习，让自己的作品更清楚、更有吸引力

语气：

* 自然
* 简洁
* 不要写得太夸张
* 不要假装我是专业剪辑师

---

## 第三部分：My Work 作品展示区域

这是整个网站最重要的部分。

目的：
让别人看到我的剪辑作品，并且可以播放或点击观看。

请展示 3 到 4 个作品卡片。

示例作品可以先使用：

1. Graduation Day Short Video
   描述：
   A short video capturing graduation day moments with clean pacing and emotional storytelling.

2. Gaming Edit
   描述：
   A fast-paced gaming edit focused on rhythm, keyframes, and visual impact.

3. Logo Animation
   描述：
   A simple logo animation using fade, blur, and reveal effects.

4. Social Media Promo Video
   描述：
   A short promotional video designed for social media platforms.

每个作品卡片需要包含：

* 视频标题
* 视频描述
* 视频预览区域
* Watch Video 按钮

---

# 视频展示方式

请同时支持两种简单方式：

## 方式一：本地视频

使用 HTML video 标签：

<video controls>
  <source src="videos/sample-video-1.mp4" type="video/mp4">
</video>

请在代码注释中告诉我：

* mp4 文件应该放在 videos 文件夹
* src 应该改成我自己的视频文件名
* 浏览器可以直接播放视频

## 方式二：外部视频链接

如果是 YouTube 或 Vimeo，请使用 iframe 嵌入视频。

如果是 Google Drive 或其他链接，可以用 Watch Video 按钮打开新页面。

请在代码注释中告诉我：

* YouTube 链接应该换成 embed 链接
* 普通视频链接可以放在 Watch Video 按钮里
* 我以后如何替换成自己的视频链接

---

# 第四部分：Skills 技能区域

目的：
展示我和视频剪辑相关的基础技能。

请展示这些技能：

* Video Editing
* Storytelling
* Short-form Content
* Basic Motion Graphics
* Keyframes
* Social Media Videos
* Clean Cuts
* Visual Pacing

要求：

* 用简单的标签或卡片展示
* 不需要复杂效果

---

# 第五部分：Contact 联系方式区域

目的：
让别人可以联系我。

内容：

* Email: [your-email@example.com](mailto:your-email@example.com)
* Instagram: 放一个占位链接
* TikTok: 放一个占位链接
* LinkedIn: 放一个占位链接

要求：

* 不需要真的发送邮件功能
* 只需要显示联系方式和链接位置
* 请在代码注释里告诉我如何替换成自己的邮箱和社交媒体链接

---

# 设计风格

整体风格：

* 简洁
* 现代
* 干净
* 适合视频剪辑作品集
* 适合大学生
* 不要太花哨

颜色方向：

* 可以使用深色背景
* 黑色、白色、灰色为主
* 可以加一点点强调色

布局要求：

* 手机和电脑都能正常浏览
* 作品卡片在电脑上可以横向排列
* 在手机上自动变成上下排列
* 视频区域不能变形
* 按钮和文字要清楚可读

---

# JavaScript 计划

请用 JavaScript 数组保存作品信息。

例如：

const projects = [
{
title: "Graduation Day Short Video",
description: "A short video capturing graduation day moments with clean pacing and emotional storytelling.",
type: "local",
videoSrc: "videos/sample-video-1.mp4",
watchUrl: "videos/sample-video-1.mp4"
},
{
title: "Gaming Edit",
description: "A fast-paced gaming edit focused on rhythm, keyframes, and visual impact.",
type: "external",
embedUrl: "https://www.youtube.com/embed/example",
watchUrl: "https://www.youtube.com/watch?v=example"
}
];

要求：

* 页面应该根据这个数组自动生成作品卡片
* 我以后只需要修改这个数组，就可以替换视频
* 请写清楚注释，告诉我哪里改标题、描述、视频链接

---

# 执行步骤

请按照下面顺序完成项目：

## Step 1：创建基础文件

创建：

* index.html
* style.css
* script.js

## Step 2：完成 HTML 结构

包括：

* Hero
* About Me
* My Work
* Skills
* Contact

## Step 3：完成作品展示逻辑

在 script.js 中：

* 创建 projects 数组
* 用 JavaScript 自动生成作品卡片
* 支持本地视频和外部视频链接

## Step 4：完成 CSS 样式

要求：

* 简洁现代
* 响应式布局
* 适合手机和电脑
* 作品卡片美观
* 视频播放器大小正常

## Step 5：添加基础交互

只需要：

* View My Work 按钮平滑滚动
* Watch Video 按钮打开视频链接
* 简单 hover 效果

## Step 6：写清楚使用说明

请告诉我：

1. 如何在本地打开这个网站
2. 如何替换我的名字
3. 如何替换视频标题
4. 如何替换视频描述
5. 如何替换本地 mp4 视频
6. 如何替换 YouTube / Vimeo / Google Drive 链接
7. 如何替换邮箱和社交媒体链接
8. 如何部署到 GitHub Pages 或 Netlify

---

# 最终交付要求

请直接生成完整代码。

请按照下面格式输出：

1. 项目文件结构
2. index.html 完整代码
3. style.css 完整代码
4. script.js 完整代码
5. 如何运行
6. 如何替换成我的视频
7. 如何部署给别人看

---

# 重要提醒

请不要增加复杂功能。

不要做：

* 登录
* 数据库
* 后端
* 上传系统
* 管理后台
* 增删改查功能
* 复杂动画
* 复杂依赖

现在只需要完成最基础的目标：
别人打开我的网页，可以看到我的剪辑作品，并且可以播放或点击观看视频。
