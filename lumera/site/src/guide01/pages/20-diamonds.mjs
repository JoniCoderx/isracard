/* Chapter 02 — The Diamond Library: diamonds/ (the viewer as the centrepiece, the twelve shapes, the way to the tools)
   and one page per shape, diamonds/<slug>/, in English and Hebrew.
   Interactive code: public/guide01/js/diamonds.js (mod "diamonds") over the shared 3D viewer js/diamond3d.js;
   styles: public/guide01/assets/diamonds.css; stills of the 3D stones (rendered from the same engine):
   public/guide01/media/diamonds/<shape>-{300,600}.webp.

   Facts: GIA (4cs.gia.edu shape guides; Gems & Gemology Fall 2024, "fancy-shaped diamonds"), IGI, and trade
   references for typical proportions. Every proportion below is a typical range, a guideline and not a rule; the
   face-up areas are computed from the modelled outlines at the trade's approximate 1 ct dimensions. */
import { SHAPE_DATA as SD } from "./20-diamonds-content.mjs";

const SHAPES = ["round", "oval", "emerald", "radiant", "cushion", "princess", "pear", "marquise", "asscher", "heart", "baguette", "trillion"];
const SLUG = { round: "round", oval: "oval", emerald: "emerald-cut", radiant: "radiant", cushion: "cushion", princess: "princess", pear: "pear", marquise: "marquise", asscher: "asscher", heart: "heart", baguette: "baguette", trillion: "trillion" };
const NAMES = {
  round: ["Round Brilliant", "בריליאנט עגול"], oval: ["Oval", "אובל"], emerald: ["Emerald Cut", "אמרלד"], radiant: ["Radiant", "רדיאנט"],
  cushion: ["Cushion", "קושן"], princess: ["Princess", "פרינסס"], pear: ["Pear", "טיפה"], marquise: ["Marquise", "מרקיזה"],
  asscher: ["Asscher", "אשר"], heart: ["Heart", "לב"], baguette: ["Baguette", "באגט"], trillion: ["Trillion", "טריליון"],
};
const FAMILY = { round: "brilliant", oval: "brilliant", emerald: "step", radiant: "mixed", cushion: "brilliant", princess: "mixed", pear: "brilliant", marquise: "brilliant", asscher: "step", heart: "brilliant", baguette: "step", trillion: "brilliant" };
const FAM = { en: { brilliant: "Brilliant cut", step: "Step cut", mixed: "Mixed cut" }, he: { brilliant: "ליטוש בריליאנט", step: "ליטוש מדרגות", mixed: "ליטוש משולב" } };
/* face-up outlines (north up) in a 40 × 40 box, generated from diamond3d.js's outlinePath(shape, 40) */
const PATH = {"round":"M20.0 2.0L20.7 2.0L21.4 2.0L22.1 2.1L22.8 2.2L23.5 2.3L24.2 2.5L24.8 2.6L25.5 2.8L26.2 3.1L26.8 3.3L27.5 3.6L28.1 3.9L28.8 4.3L29.4 4.6L30.0 5.0L30.5 5.4L31.1 5.8L31.6 6.3L32.2 6.7L32.7 7.2L33.2 7.7L33.6 8.3L34.1 8.8L34.5 9.4L34.9 10.0L35.3 10.6L35.7 11.2L36.0 11.8L36.3 12.4L36.6 13.1L36.8 13.8L37.0 14.4L37.3 15.1L37.4 15.8L37.6 16.5L37.7 17.2L37.8 17.9L37.9 18.6L37.9 19.3L38.0 20.0L37.9 20.7L37.9 21.4L37.8 22.1L37.7 22.8L37.6 23.5L37.4 24.2L37.3 24.8L37.0 25.5L36.8 26.2L36.6 26.8L36.3 27.5L36.0 28.1L35.7 28.8L35.3 29.4L34.9 30.0L34.5 30.5L34.1 31.1L33.6 31.6L33.2 32.2L32.7 32.7L32.2 33.2L31.6 33.6L31.1 34.1L30.5 34.5L30.0 34.9L29.4 35.3L28.8 35.7L28.1 36.0L27.5 36.3L26.8 36.6L26.2 36.8L25.5 37.0L24.8 37.3L24.2 37.4L23.5 37.6L22.8 37.7L22.1 37.8L21.4 37.9L20.7 37.9L20.0 38.0L19.3 37.9L18.6 37.9L17.9 37.8L17.2 37.7L16.5 37.6L15.8 37.4L15.1 37.3L14.4 37.0L13.8 36.8L13.1 36.6L12.4 36.3L11.8 36.0L11.2 35.7L10.6 35.3L10.0 34.9L9.4 34.5L8.8 34.1L8.3 33.6L7.7 33.2L7.2 32.7L6.7 32.2L6.3 31.6L5.8 31.1L5.4 30.5L5.0 30.0L4.6 29.4L4.3 28.8L3.9 28.1L3.6 27.5L3.3 26.8L3.1 26.2L2.8 25.5L2.6 24.8L2.5 24.2L2.3 23.5L2.2 22.8L2.1 22.1L2.0 21.4L2.0 20.7L2.0 20.0L2.0 19.3L2.0 18.6L2.1 17.9L2.2 17.2L2.3 16.5L2.5 15.8L2.6 15.1L2.8 14.4L3.1 13.8L3.3 13.1L3.6 12.4L3.9 11.8L4.3 11.2L4.6 10.6L5.0 10.0L5.4 9.4L5.8 8.8L6.3 8.3L6.7 7.7L7.2 7.2L7.7 6.7L8.3 6.3L8.8 5.8L9.4 5.4L10.0 5.0L10.6 4.6L11.2 4.3L11.8 3.9L12.4 3.6L13.1 3.3L13.8 3.1L14.4 2.8L15.1 2.6L15.8 2.5L16.5 2.3L17.2 2.2L17.9 2.1L18.6 2.0L19.3 2.0Z"};
