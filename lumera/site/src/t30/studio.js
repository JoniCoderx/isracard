// Only this preview uses this controller. The three choices and enquiry work offline from the renderer.
const $ = id => document.getElementById(id);
const root = $("build"), scene = root.querySelector(".scene30"), canvas = $("d21-c");
const angles = root.querySelector(".angles30"), note = root.querySelector(".note30"), photo = $("photo30");
const T = (en,he) => document.documentElement.lang === "he" ? he : en;
const cuts = {
  round:["Round","עגול"], oval:["Oval","אובל"], cushion:["Cushion","קושן"], princess:["Princess","פרינסס"],
  emerald:["Emerald","אמרלד"], marquise:["Marquise","מרקיזה"], pear:["Pear","טיפה"], baguette:["Baguette","באגט"]
};
const metals = {
  white:["White gold","זהב לבן","#d8d7d4"], yellow:["Yellow gold","זהב צהוב","#dfb055"],
  rose:["Rose gold","זהב ורוד","#d99d82"], platinum:["Platinum","פלטינה","#a5aab2"]
};
const tones = ["#e9c3a6","#d7a47f","#b47c56","#8a5a3c","#5e3c28"];
const plates = {
  f:{cx:.4771,cy:.6615,r:.106,u:[.9589,.2836],k:.24},
  m:{cx:.4866,cy:.704,r:.1272,u:[.9589,.2836],k:.24}
};
const state = {cut:"round",base:3,metal:"white",tone:2,hand:"f",view:"all"};
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let studio, engine, lastImage, failed = false, version = 0, active = false;
const cutLabel = () => T(...cuts[state.cut]), metalLabel = () => T(...metals[state.metal]);
function buttons(id, key, entries, change) {
  const container = $(id);
  for (const [value, label, icon] of entries) {
    const b = document.createElement("button");
    b.type = "button";
    b.id = "d21-"+key+"-"+String(value).replace(".","");
    if (icon) b.append(icon);
    const name = document.createElement("span");
    b.append(name);
    b.onclick = () => {
      if (value === state[key]) return;
      state[key] = value;
      paint();
      change();
    };
    container.append(b);
    paints.push(() => {
      name.textContent = label();
      b.setAttribute("aria-pressed",String(state[key] === value));
    });
  }
}
const paints = [];
function paint() {
  paints.forEach(fn => fn());
  $("cut30").textContent = cutLabel();
  $("finish30").textContent = metalLabel();
  const src = "line/"+state.cut+"-"+state.metal+"-1000.jpg";
  if (!studio && photo.getAttribute("src") !== src) {
    photo.style.opacity = "0";
    photo.src = src;
  }
  photo.alt = cutLabel() + " · " + metalLabel();
  note.textContent = failed ? T("Shape and metal preview · Size shown for reference","תצוגת צורה ומתכת · הגודל להמחשה") :
    T("Opening 3D view…","טוענים את התצוגה בתלת־ממד…");
  for (const b of angles.children) b.setAttribute("aria-pressed",String(b.id === "d21-v-"+state.view));
}
photo.onload = () => { photo.style.opacity = "1"; };
photo.onerror = () => { photo.style.opacity = "0"; note.textContent = T("Preview unavailable","התצוגה לא זמינה"); };
function fallback() {
  studio?.setActive(false);
  studio = null;
  version++;
  failed = true;
  state.view = "all";
  scene.classList.remove("live","wear");
  $("wear30").hidden = angles.hidden = true;
  paint();
}
function fit() {
  if (!studio || state.view !== "all") return;
  const pose = studio.fitPose();
  studio.camera.position.copy(pose.pos);
  studio.controls.target.copy(pose.target);
  studio.controls.update();
}
function build() {
  if (!studio) return;
  try {
    // Standard reference circumference is for rendering only. Never attach it to an enquiry.
    studio.build(engine.layout([{cut:state.cut, W:state.base}],17),17);
    studio.setMetal(state.metal);
    if (state.view === "close") detail();
    if (state.view === "wrist" && lastImage) wear();
  } catch { fallback(); }
}
function detail() {
  const list = studio.built.stones.list;
  const f = list[Math.floor(list.length/2)].f;
  // Low and close along the front row, so the stones fill the frame and the far side falls away behind them.
  const pos = f.p.clone().addScaledVector(f.U,2.3).addScaledVector(f.T,.9).add(new studio.THREE.Vector3(0,.62,0));
  studio.flyTo(pos,f.p.clone().add(new studio.THREE.Vector3(0,-.05,0)),motion.matches ? .001 : .65);
}
async function wear() {
  const request = ++version;
  const img = new Image();
  img.src = "img/wrist-"+state.hand+state.tone+"-"+(innerWidth < 700 ? 1000 : 1900)+".jpg";
  try {
    await img.decode();
    if (request !== version || !studio || state.view !== "wrist") return;
    lastImage = img;
    studio.wear({img,plate:plates[state.hand],wrist:17});
    scene.classList.add("wear");
  } catch { if (request === version) view("all"); }
}
function view(key) {
  if (!studio) return;
  version++;
  state.view = key;
  $("wear30").hidden = key !== "wrist";
  paint();
  if (key === "wrist") return wear();
  scene.classList.remove("wear");
  studio.unwear();
  studio.controls.autoRotate = key === "all" && !motion.matches;
  if (key === "close") return detail();
  const pose = studio.fitPose();
  studio.flyTo(pose.pos,pose.target,motion.matches ? .001 : .7);
}
function dot(color) {
  const i = document.createElement("i");
  i.style.setProperty("--swatch",color);
  return i;
}
buttons("d21-cuts","cut",Object.keys(cuts).map(k => {
  const img = new Image(32,32);
  img.alt = "";
  img.loading = "lazy";
  img.src = "cuts13/"+k+"-240.webp";
  return [k,()=>T(...cuts[k]),img];
}),build);
buttons("d21-base","base",[2.5,3,3.5,4].map(v=>[v,()=>String(v)]),build);
buttons("d21-metals","metal",Object.keys(metals).map(k=>[k,()=>T(...metals[k]),dot(metals[k][2])]),()=>studio?.setMetal(state.metal));
buttons("tones30","tone",tones.map((v,i)=>[i+1,()=>T("Tone ","גוון ")+(i+1),dot(v)]),wear);
buttons("hands30","hand",[["f",()=>T("Her wrist","יד אישה")],["m",()=>T("His wrist","יד גבר")]],wear);
for (const key of ["all","close","wrist"]) $("d21-v-"+key).onclick = () => view(key);
let down;
canvas.addEventListener("pointerdown",e=>{
  if (studio?.wearing) { down = e.clientX; canvas.setPointerCapture(e.pointerId); }
});
canvas.addEventListener("pointermove",e=>{
  if (down != null && studio?.wearing) { studio.turnOnWrist((e.clientX-down)*.012); down = e.clientX; }
});
canvas.addEventListener("lostpointercapture",()=>{down=null;});
canvas.addEventListener("webglcontextlost",fallback);
canvas.addEventListener("dblclick",()=>view(state.view === "all" ? "close" : "all"));
paint();
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

// Keep a customer's own words and replace only the summary this preview inserted.
const field = $("fMsg"), form = $("concierge");
let summary = "";
function cleanSummary() {
  if (summary && (field.value === summary || field.value.startsWith(summary+"\n\n"))) {
    field.value = field.value.slice(summary.length).replace(/^\n\n/,"");
    field.dispatchEvent(new Event("input",{bubbles:true}));
  }
  summary = "";
  form.removeAttribute("data-studio");
}
document.addEventListener("click",e=>{
  if (e.target.closest('a[href$="#concierge"],a[href$="#enquire"]') && form.hasAttribute("data-studio")) cleanSummary();
},true);
$("d21-enq").onclick = () => {
  cleanSummary();
  if (!$("csel").hidden) $("cselClear").click();
  form.setAttribute("data-studio","");
  const chip = form.querySelector('.want [data-en="Bespoke commission"]');
  if (!chip.classList.contains("on")) chip.click();
  summary = T("Tennis bracelet","צמיד טניס")+" · "+cutLabel()+" · "+state.base+T(" mm"," מ״מ")+" · "+metalLabel();
  field.value = summary + (field.value ? "\n\n"+field.value : "");
  field.dispatchEvent(new Event("input",{bubbles:true}));
  const target = $("cform");
  target.tabIndex = -1;
  target.focus({preventScroll:true});
  form.scrollIntoView({block:"start",behavior:"instant"});
};

// Load the existing renderer only near its viewport. UI and the photographic view stay available during import.
async function start() {
  try {
    if (!window.WebGL2RenderingContext) return fallback();
    engine = await Promise.race([
      import("./d21/engine.js"),
      new Promise((_,reject)=>setTimeout(()=>reject(new Error("Studio timeout")),12000))
    ]);
    if (failed || !canvas.getContext("webgl2",{powerPreference:"high-performance"})) return fallback();
    studio = engine.createStudio(canvas,{site:true,backdrop:"light"});
    studio.controls.enableZoom = false;
    // A higher eye: the ring reads round and fills the white stage instead of a thin ellipse.
    { const fp = studio.fitPose, V = studio.THREE.Vector3; studio.fitPose = d => fp(d || new V(0, innerWidth <= 1050 ? .8 : .72, innerWidth <= 1050 ? .6 : .69)); }
    studio.controls.autoRotate = !motion.matches;
    canvas.style.touchAction = "pan-y";
    build();
    if (!studio) return;
    fit();
    studio.setActive(active);
    let ready = false;
    studio.onFrame(()=>{
      if (ready) return;
      ready = true;
      requestAnimationFrame(()=>{
        if (!studio) return;
        scene.classList.add("live");
        angles.hidden = false;
      });
    });
    window.addEventListener("resize",fit);
    motion.addEventListener("change",()=>{if(studio) studio.controls.autoRotate = state.view === "all" && !motion.matches;});
  } catch { fallback(); }
}
let started = false;
new IntersectionObserver(([entry])=>{
  active = entry.isIntersecting;
  if (active && !started) { started=true; start(); }
  else studio?.setActive(active);
},{rootMargin:"240px 0px"}).observe(scene);
function headerSpace(){
  document.documentElement.style.setProperty("--top30",Math.ceil($("header").getBoundingClientRect().height + 22)+"px");
}
headerSpace();
new ResizeObserver(headerSpace).observe($("header"));
// The fixed booking bar must not cover an in-section action on short screens.
const shopping = new Set();
const shopObserver = new IntersectionObserver(entries=>{
  for (const e of entries) {
    if (e.isIntersecting) shopping.add(e.target);
    else shopping.delete(e.target);
  }
  document.body.toggleAttribute("data-shop30",shopping.size>0);
},{rootMargin:"0px 0px -2% 0px"});
shopObserver.observe($("collection"));
shopObserver.observe(root);
