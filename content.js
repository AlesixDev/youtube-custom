const CHANNEL_ROOT = /^\/(@[^/]+|(channel|c|user)\/[^/]+)\/?$/;

function openVideosTab() {
  if (!CHANNEL_ROOT.test(location.pathname)) return;

  location.replace(`${location.pathname.replace(/\/$/, "")}/videos`);
}

openVideosTab();
document.addEventListener("yt-navigate-finish", openVideosTab);
const guideObserver = new MutationObserver(closeGuide);

function closeGuide() {
  if (!document.querySelector("ytd-app[guide-persistent-and-visible]")) return;

  const button = document.querySelector("ytd-masthead #guide-button button");
  if (!button) return;

  guideObserver.disconnect();
  document.removeEventListener("yt-navigate-finish", closeGuide);
  document.removeEventListener("yt-page-data-updated", closeGuide);
  button.click();
}

guideObserver.observe(document.documentElement, {
  subtree: true,
  attributes: true,
  attributeFilter: ["guide-persistent-and-visible"],
});
document.addEventListener("yt-navigate-finish", closeGuide);
document.addEventListener("yt-page-data-updated", closeGuide);
window.addEventListener("load", () => {
  setTimeout(() => document.documentElement.classList.add("yc-ready"), 800);
});
