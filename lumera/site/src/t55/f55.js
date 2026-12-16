/* /test55/ the house's channels: set each address here once it opens; until then its icon stays quiet and does nothing */
window.SILAVU_SOCIAL = window.SILAVU_SOCIAL || { instagram: "", tiktok: "", pinterest: "", youtube: "", whatsapp: "" };
(function () {
  [].forEach.call(document.querySelectorAll("#end .f13soc a[data-soc]"), function (a) {
    var u = window.SILAVU_SOCIAL[a.getAttribute("data-soc")];
    if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; a.classList.remove("soon"); a.setAttribute("aria-label", a.title); }
    else a.addEventListener("click", function (e) { e.preventDefault(); });
  });
})();
