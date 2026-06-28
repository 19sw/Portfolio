/*
  Edit this list when you want to replace the sample projects.

  YouTube:
  1. Open your YouTube video.
  2. Copy the video ID from the URL.
     Example: https://www.youtube.com/watch?v=abc123 means the ID is abc123.
  3. Change youtubeId to that ID.
*/
const videoProjects = [
  {
    title: "Graduation Day",
    description: "Video produced for the school's social media.",
    type: "youtube",
    youtubeId: "KjJwBmdJgPU"
  },
  {
    title: "Gaming Edit",
    description: "A fast-paced gaming edit with music timing, quick transitions, and highlight moments.",
    type: "youtube",
    youtubeId: "YOUR_VIDEO_ID_2"
  },
  {
    title: "Social Media Promo Video",
    description: "A short promo-style video designed for social media and quick viewer attention.",
    type: "youtube",
    youtubeId: "YOUR_VIDEO_ID_3"
  },
  {
    title: "Logo Animation",
    description: "A simple motion graphics practice project using basic movement and keyframes.",
    type: "youtube",
    youtubeId: "YOUR_VIDEO_ID_4"
  }
];

const portfolioGrid = document.querySelector("#portfolioGrid");

function usesPlaceholderMedia(project) {
  const mediaValues = [project.youtubeId, project.embedUrl].filter(Boolean);

  return mediaValues.some((value) =>
    value.includes("YOUR_VIDEO_ID")
  );
}

function createPlaceholderPreview(project) {
  const placeholder = document.createElement("div");
  placeholder.className = "video-placeholder";

  const content = document.createElement("div");
  const playIcon = document.createElement("span");
  playIcon.className = "placeholder-play";

  const label = document.createElement("p");
  label.textContent = `${project.title} preview`;

  content.append(playIcon, label);
  placeholder.appendChild(content);

  return placeholder;
}

function appendPlayerParameter(url, name, value) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}${name}=${encodeURIComponent(value)}`;
}

function getEmbedUrl(project) {
  if (project.type === "youtube" && project.youtubeId) {
    return `https://www.youtube.com/embed/${project.youtubeId}`;
  }

  return project.embedUrl;
}

function createEmbeddedPlayer(project, autoplay = false) {
  const iframe = document.createElement("iframe");
  let embedSrc = getEmbedUrl(project);

  if (autoplay) {
    embedSrc = appendPlayerParameter(embedSrc, "autoplay", "1");
  }

  if (window.location.origin && window.location.origin !== "null") {
    embedSrc = appendPlayerParameter(embedSrc, "origin", window.location.origin);
  }

  iframe.src = embedSrc;
  iframe.title = project.title;
  iframe.loading = "lazy";
  iframe.referrerPolicy = "origin";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;

  return iframe;
}

function playProjectInFrame(frame, project) {
  frame.replaceChildren(createEmbeddedPlayer(project, true));
}

function canPlayEmbedded(project) {
  return Boolean(getEmbedUrl(project)) && !usesPlaceholderMedia(project);
}

function createThumbnailPreview(project, onPlay) {
  const thumbnail = document.createElement("button");
  thumbnail.className = "video-thumbnail youtube-preview";
  thumbnail.type = "button";
  thumbnail.setAttribute("aria-label", `Play ${project.title} on this page`);
  thumbnail.addEventListener("click", onPlay);

  const image = document.createElement("img");
  image.src = project.thumbnailUrl;
  image.alt = `${project.title} thumbnail`;
  image.loading = "lazy";

  const topMeta = document.createElement("div");
  topMeta.className = "youtube-meta";

  const avatar = document.createElement("span");
  avatar.className = "youtube-avatar";
  avatar.textContent = "D";

  const metaText = document.createElement("div");
  const videoTitle = document.createElement("p");
  videoTitle.className = "youtube-preview-title";
  videoTitle.textContent = project.previewTitle || project.title;

  const author = document.createElement("p");
  author.className = "youtube-preview-author";
  author.textContent = project.previewAuthor || "DiFeng Liu";

  metaText.append(videoTitle, author);
  topMeta.append(avatar, metaText);

  const playButton = document.createElement("span");
  playButton.className = "youtube-play-button";
  playButton.setAttribute("aria-hidden", "true");

  const bottomBar = document.createElement("div");
  bottomBar.className = "youtube-bottom-bar";

  const actionIcons = document.createElement("div");
  actionIcons.className = "youtube-action-icons";
  actionIcons.append(document.createElement("span"), document.createElement("span"));

  const watchLabel = document.createElement("span");
  watchLabel.className = "youtube-watch-label";
  watchLabel.textContent = "Play Video";

  bottomBar.append(actionIcons, watchLabel);
  thumbnail.append(image, topMeta, playButton, bottomBar);

  return thumbnail;
}

function createVideoPreview(project) {
  const frame = document.createElement("div");
  frame.className = "video-frame";

  if (project.thumbnailUrl) {
    frame.appendChild(createThumbnailPreview(project, () => playProjectInFrame(frame, project)));
    return frame;
  }

  if (usesPlaceholderMedia(project)) {
    frame.appendChild(createPlaceholderPreview(project));
    return frame;
  }

  frame.appendChild(createEmbeddedPlayer(project));
  return frame;
}

function renderProjects() {
  videoProjects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    const previewFrame = createVideoPreview(project);

    const content = document.createElement("div");
    content.className = "project-content";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    content.append(title, description);

    if (canPlayEmbedded(project)) {
      const button = document.createElement("button");
      button.className = "watch-button";
      button.type = "button";
      button.textContent = "Watch Video";
      button.addEventListener("click", () => {
        if (canPlayEmbedded(project)) {
          playProjectInFrame(previewFrame, project);
        }
      });

      content.appendChild(button);
    }
    card.append(previewFrame, content);
    portfolioGrid.appendChild(card);
  });
}

renderProjects();
