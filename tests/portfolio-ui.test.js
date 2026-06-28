const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const projectRoot = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(projectRoot, "index.html"), "utf8");
const css = fs.readFileSync(path.join(projectRoot, "style.css"), "utf8");
const js = fs.readFileSync(path.join(projectRoot, "script.js"), "utf8");

class TestElement {
  constructor(tagName) {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.className = "";
    this.eventListeners = {};
    this.parentNode = null;
    this.played = false;
    this.textContent = "";
  }

  setAttribute(name, value) {
    this[name] = value;
  }

  append(...children) {
    for (const child of children) {
      this.appendChild(child);
    }
  }

  appendChild(child) {
    if (typeof child === "string") {
      this.textContent += child;
      return child;
    }

    child.parentNode = this;
    this.children.push(child);
    return child;
  }

  replaceChildren(...children) {
    this.children = [];
    this.append(...children);
  }

  addEventListener(type, handler) {
    this.eventListeners[type] ||= [];
    this.eventListeners[type].push(handler);
  }

  dispatchEvent(event) {
    for (const handler of this.eventListeners[event.type] || []) {
      handler(event);
    }
  }

  play() {
    this.played = true;
    return Promise.resolve();
  }

  matches(selector) {
    if (selector.startsWith(".")) {
      return this.className.split(/\s+/).includes(selector.slice(1));
    }

    return this.tagName.toLowerCase() === selector;
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  querySelectorAll(selector) {
    const matches = [];

    function visit(node) {
      for (const child of node.children) {
        if (child.matches(selector)) {
          matches.push(child);
        }
        visit(child);
      }
    }

    visit(this);
    return matches;
  }
}

function renderScriptInTestDom() {
  const portfolioGrid = new TestElement("div");

  const document = {
    createElement: (tagName) => new TestElement(tagName),
    querySelector: (selector) => (selector === "#portfolioGrid" ? portfolioGrid : null)
  };

  const window = {
    location: {
      origin: "http://127.0.0.1:5501"
    }
  };

  vm.runInNewContext(js, { document, window });
  return portfolioGrid;
}

test("keeps the existing navigation section anchors", () => {
  for (const id of ["home", "about", "work", "skills", "contact"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }

  for (const href of ["#about", "#work", "#skills", "#contact"]) {
    assert.match(html, new RegExp(`href="${href}"`));
  }
});

test("uses the requested video editor supporting hero message", () => {
  assert.match(
    html,
    /Beginner video editor focused on short-form content, pacing, and visual storytelling\./
  );
});

test("shows the portfolio owner's name inside the hero section", () => {
  assert.match(html, /<p class="hero-name">DiFeng Liu<\/p>/);
});

test("makes DiFeng Liu the largest video-style hero message", () => {
  assert.match(html, /<h1 class="hero-title" aria-label="Hello, I'm DiFeng Liu">/);
  assert.match(html, /<span>HELLO<\/span>/);
  assert.match(html, /<span>I'M<\/span>/);
  assert.match(html, /<span>DIFENG<\/span>/);
  assert.match(html, /<span>LIU<\/span>/);
  assert.doesNotMatch(html, /<h1>Video Editor Portfolio<\/h1>/);
  assert.match(css, /\.hero-title\s*{[\s\S]*font-size:\s*clamp\(4\.8rem,\s*9vw,\s*8\.8rem\)/);
});

test("adds a dark animated glow visual inside the hero preview mockup", () => {
  assert.match(html, /<div class="motion-visual" aria-hidden="true">/);
  assert.match(html, /class="motion-orb motion-orb-main"/);
  assert.match(html, /class="motion-orb motion-orb-secondary"/);
  assert.match(html, /class="motion-noise"/);
  assert.doesNotMatch(html, /class="lily-visual"/);
  assert.doesNotMatch(html, /class="lily-flower"/);
  assert.doesNotMatch(html, /class="preview-tags"/);
  assert.doesNotMatch(html, /16:9/);
  assert.doesNotMatch(html, /Social Reel/);
  assert.doesNotMatch(html, /class="play-dot"/);
  assert.doesNotMatch(html, /Clean pacing \/ visual story/);
  assert.doesNotMatch(html, /Portfolio Preview 00:18/);
  assert.doesNotMatch(html, /Editing Timeline/i);
  assert.doesNotMatch(html, /class="timeline"/);
  assert.match(css, /@keyframes\s+orbFloat/);
  assert.match(css, /@keyframes\s+orbPulse/);
  assert.match(css, /@keyframes\s+panelSweep/);
  assert.match(css, /\.hero-preview:hover\s+\.motion-visual/);
});

test("shows only email and LinkedIn in the contact section", () => {
  assert.match(html, /mailto:difengbuhan2000@gmail\.com/);
  assert.match(html, /difengbuhan2000@gmail\.com/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/feed\/"[\s\S]*LinkedIn/);
  assert.doesNotMatch(html, />Instagram</);
  assert.doesNotMatch(html, />TikTok</);
});

test("keeps portfolio cards generated from script.js project data", () => {
  assert.match(js, /const\s+videoProjects\s*=/);
  assert.match(js, /document\.querySelector\("#portfolioGrid"\)/);
  assert.doesNotMatch(html, /class="project-card"/);
});

test("renders Graduation Day as a YouTube player from a video ID", () => {
  assert.match(js, /title:\s*"Graduation Day"[\s\S]*type:\s*"youtube"/);
  assert.match(js, /youtubeId:\s*"KjJwBmdJgPU"/);
  assert.doesNotMatch(js, /videoSrc:\s*"videos\/graduation-day\.mp4"/);

  const portfolioGrid = renderScriptInTestDom();
  const firstFrame = portfolioGrid.querySelector(".video-frame");
  const iframe = firstFrame.querySelector("iframe");

  assert.ok(iframe, "expected Graduation Day to render as a YouTube iframe");
  assert.equal(
    iframe.src,
    "https://www.youtube.com/embed/KjJwBmdJgPU?origin=http%3A%2F%2F127.0.0.1%3A5501"
  );
  assert.equal(firstFrame.querySelector("video"), null);
  assert.equal(firstFrame.querySelector(".youtube-preview"), null);
});

test("shows the Watch Video button for Graduation Day's YouTube player", () => {
  const portfolioGrid = renderScriptInTestDom();
  const firstCard = portfolioGrid.querySelector(".project-card");
  const watchButton = firstCard.querySelector(".watch-button");

  assert.ok(firstCard.querySelector("iframe"), "expected embedded YouTube player");
  assert.ok(watchButton, "expected YouTube project to keep the Watch Video button");
});

test("adds dark editor-style visual polish for project cards", () => {
  assert.match(css, /--bg:\s*#[0-9a-f]{6}/i);
  assert.match(css, /--accent:\s*#[0-9a-f]{6}/i);
  assert.match(css, /body\s*{[\s\S]*background:\s*(?:radial-gradient|linear-gradient)/);
  assert.match(css, /\.project-card:hover\s*{[\s\S]*transform:\s*translateY\(-\d+px\)\s*scale\(/);
  assert.match(css, /\.project-card:hover\s*{[\s\S]*box-shadow:/);
});

test("keeps portfolio cards one column on small screens", () => {
  assert.match(
    css,
    /@media\s*\(max-width:\s*780px\)\s*{[\s\S]*\.portfolio-grid\s*{[\s\S]*grid-template-columns:\s*1fr/
  );
});

test("keeps anchor navigation visible below the sticky header", () => {
  assert.match(css, /html\s*{[\s\S]*scroll-padding-top:\s*\d+px/);
  assert.match(css, /\.section\s*{[\s\S]*scroll-margin-top:\s*\d+px/);
});
