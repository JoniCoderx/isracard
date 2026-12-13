/* /test21/ (13 Dec 2026): the anatomy follows the reader; the designer gets a phone pose that fills the frame, a soft
   beat when a choice changes the piece, and a tick under the thumb */
(function () {
  const steps = [...document.querySelectorAll("#anatomy .an21steps li")], pics = [...document.querySelectorAll("#anatomy .an21stage picture")];
  if (steps.length && matchMedia("(min-width: 761px)").matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const i = steps.indexOf(e.target);
      steps.forEach((s, k) => s.classList.toggle("on", k === i)); pics.forEach((p, k) => p.classList.toggle("on", k === i)); }), { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
  }
  const sec = document.getElementById("build"); if (!sec) return;
  const fade = document.createElement("div"); fade.className = "d21fade"; fade.setAttribute("aria-hidden", "true"); sec.appendChild(fade);
  const phone = () => innerWidth <= 760;
  /* a choice: a short dip while the new piece is set, and a tick on phones that have one */
  sec.addEventListener("click", (e) => { const b = e.target.closest(".cuts button, .metals button, .seg button"); if (!b) return;
    if (phone() && navigator.vibrate) try { navigator.vibrate(6); } catch (x) {}
    if (!b.closest(".metals")) { sec.classList.add("swap"); setTimeout(() => sec.classList.remove("swap"), 160); } }, true);
  /* the phone frame is near square: look from higher so the ring fills it */
  let t = setInterval(() => { const d = window.__d21; if (!d) return; clearInterval(t); const st = d.st, V = st.THREE.Vector3, orig = st.fitPose;
    st.fitPose = (dir) => orig(dir || (phone() ? new V(0, 0.8, 0.6) : undefined));
    if (phone()) { const p = st.fitPose(); st.camera.position.copy(p.pos); st.controls.target.copy(p.target); st.controls.update(); }
  }, 200);
})();
