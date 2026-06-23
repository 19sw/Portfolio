/*
  Edit this list when you want to replace the sample projects.

  YouTube:
  1. Open your YouTube video.
  2. Copy the video ID from the URL.
     Example: https://www.youtube.com/watch?v=abc123 means the ID is abc123.
  3. Change embedUrl to: https://www.youtube.com/embed/abc123
  4. Change watchUrl to: https://www.youtube.com/watch?v=abc123

  Vimeo:
  1. Copy the Vimeo video number.
  2. Change embedUrl to: https://player.vimeo.com/video/YOUR_VIDEO_NUMBER
  3. Change watchUrl to: https://vimeo.com/YOUR_VIDEO_NUMBER

  Local MP4 video:
  1. Put your .mp4 file inside the videos folder.
  2. Change type to "local".
  3. Change videoSrc to something like: videos/my-video.mp4
  4. Change watchUrl to the same file path.
*/
const videoProjects = [
  {
    title: "Graduation Day",
    description: "Video produced for the school's social media.",
    type: "youtube",
    embedUrl: "https://www.youtube.com/embed/KjJwBmdJgPU?feature=oembed",
    watchUrl: "https://www.youtube.com/watch?v=KjJwBmdJgPU"
  },
  {
    title: "Gaming Edit",
    description: "A fast-paced gaming edit with music timing, quick transitions, and highlight moments.",
    type: "youtube",
    embedUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID_2",
    watchUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_2"
  },
  {
    title: "Social Media Promo Video",
    description: "A short promo-style video designed for social media and quick viewer attention.",
    type: "vimeo",
    embedUrl: "https://player.vimeo.com/video/YOUR_VIDEO_ID_3",
    watchUrl: "https://vimeo.com/YOUR_VIDEO_ID_3"
  },
  {
    title: "Logo Animation",
    description: "A simple motion graphics practice project using basic movement and keyframes.",
    type: "local",
    videoSrc: "videos/sample-video.mp4",
    watchUrl: "videos/sample-video.mp4"
  }
];

const portfolioGrid = document.querySelector("#portfolioGrid");

function createVideoPreview(project) {
  const frame = document.createElement("div");
  frame.className = "video-frame";

  if (project.type === "local") {
    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";

    const source = document.createElement("source");
    source.src = project.videoSrc;
    source.type = "video/mp4";

    video.appendChild(source);
    video.append("Your browser does not support the video tag.");
    frame.appendChild(video);
    return frame;
  }

  const iframe = document.createElement("iframe");
  iframe.src = project.embedUrl;
  iframe.title = project.title;
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;

  frame.appendChild(iframe);
  return frame;
}

function renderProjects() {
  videoProjects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const content = document.createElement("div");
    content.className = "project-content";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const button = document.createElement("a");
    button.className = "watch-button";
    button.href = project.watchUrl;
    button.target = "_blank";
    button.rel = "noreferrer";
    button.textContent = "Watch Video";

    content.append(title, description, button);
    card.append(createVideoPreview(project), content);
    portfolioGrid.appendChild(card);
  });
}

renderProjects();
