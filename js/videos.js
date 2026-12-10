/*
 * Lightweight YouTube embeds.
 * Each .video-yt link shows a thumbnail and opens the video on YouTube without JS.
 * With JS, a click swaps the thumbnail for the player, so the page loads no
 * YouTube iframe until a visitor asks for one.
 */
(function () {
  "use strict";

  function play(link) {
    var id = link.getAttribute("data-yt");
    var label = link.querySelector(".sr-only");
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    iframe.title = label ? label.textContent.trim() : "YouTube";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;

    var box = document.createElement("div");
    box.className = "video";
    box.appendChild(iframe);
    link.replaceWith(box);
    iframe.focus();
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest(".video-yt[data-yt]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    play(link);
  });
})();
