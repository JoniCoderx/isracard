/* the film answers the pointer (desktop): it tilts toward it, lifts, and a light runs across it */
addEventListener("DOMContentLoaded", function () {
  var c = document.getElementById("craft14"); if (!c) return; var reel = c.querySelector(".sg16reel"); if (!reel || matchMedia("(max-width: 760px)").matches) return;
  reel.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var r = reel.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    reel.classList.add("hov"); reel.style.setProperty("--ry", ((x - .5) * 8).toFixed(2) + "deg"); reel.style.setProperty("--rx", ((.5 - y) * 6).toFixed(2) + "deg");
    reel.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); reel.style.setProperty("--gy", (y * 100).toFixed(1) + "%"); reel.style.setProperty("--sx", (130 - x * 160).toFixed(1) + "%"); });
  reel.addEventListener("pointerleave", function () { reel.classList.remove("hov"); reel.style.setProperty("--ry", "0deg"); reel.style.setProperty("--rx", "0deg"); });
});
