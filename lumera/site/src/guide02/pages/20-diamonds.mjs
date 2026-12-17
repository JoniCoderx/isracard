/* Chapter 02 — The Diamond Library: diamonds/ (the viewer as the centrepiece, the twelve shapes, the way to the tools)
   and one page per shape, diamonds/<slug>/, in English and Hebrew.
   Interactive code: public/guide01/js/diamonds.js (mod "diamonds") over the shared 3D viewer js/diamond3d.js;
   styles: public/guide01/assets/diamonds.css; stills of the 3D stones (rendered from the same engine, see
   media/diamonds/README in the report): public/guide01/media/diamonds/<shape>-{300,600}.webp.

   Facts: GIA (4cs.gia.edu shape guides; Gems & Gemology, Fall 2024, on oval, pear and marquise diamonds), IGI, and
   trade references for typical proportions. Every proportion below is a typical range, a guideline and not a rule;
   the face-up areas are computed from the modelled outlines at the trade's approximate 1 ct dimensions. */

const SHAPES = ["round", "oval", "emerald", "radiant", "cushion", "princess", "pear", "marquise", "asscher", "heart", "baguette", "trillion"];
const SLUG = { round: "round", oval: "oval", emerald: "emerald-cut", radiant: "radiant", cushion: "cushion", princess: "princess", pear: "pear", marquise: "marquise", asscher: "asscher", heart: "heart", baguette: "baguette", trillion: "trillion" };
const NAMES = {
  round: ["Round Brilliant", "בריליאנט עגול"], oval: ["Oval", "אובל"], emerald: ["Emerald Cut", "אמרלד"], radiant: ["Radiant", "רדיאנט"],
  cushion: ["Cushion", "קושן"], princess: ["Princess", "פרינסס"], pear: ["Pear", "טיפה"], marquise: ["Marquise", "מרקיזה"],
  asscher: ["Asscher", "אשר"], heart: ["Heart", "לב"], baguette: ["Baguette", "באגט"], trillion: ["Trillion", "טריליון"],
};
const FAMILY = { round: "brilliant", oval: "brilliant", emerald: "step", radiant: "mixed", cushion: "brilliant", princess: "mixed", pear: "brilliant", marquise: "brilliant", asscher: "step", heart: "brilliant", baguette: "step", trillion: "brilliant" };
const FAM = { en: { brilliant: "Brilliant cut", step: "Step cut", mixed: "Mixed cut" }, he: { brilliant: "ליטוש בריליאנט", step: "ליטוש מדרגות", mixed: "ליטוש משולב" } };
/* face-up outlines (north up) in a 40 × 40 box, generated with diamond3d.js's outlinePath(shape, 40) */
const PATH = {"round": "M20.0 2.0L20.7 2.0L21.4 2.0L22.1 2.1L22.8 2.2L23.5 2.3L24.2 2.5L24.8 2.6L25.5 2.8L26.2 3.1L26.8 3.3L27.5 3.6L28.1 3.9L28.8 4.3L29.4 4.6L30.0 5.0L30.5 5.4L31.1 5.8L31.6 6.3L32.2 6.7L32.7 7.2L33.2 7.7L33.6 8.3L34.1 8.8L34.5 9.4L34.9 10.0L35.3 10.6L35.7 11.2L36.0 11.8L36.3 12.4L36.6 13.1L36.8 13.7L37.1 14.4L37.3 15.1L37.5 15.8L37.6 16.4L37.7 17.1L37.8 17.8L37.9 18.5L37.9 19.2L38.0 20.0L37.9 20.7L37.9 21.4L37.8 22.1L37.7 22.8L37.6 23.5L37.5 24.2L37.3 24.8L37.1 25.5L36.8 26.2L36.6 26.8L36.3 27.5L36.0 28.1L35.7 28.8L35.3 29.4L34.9 30.0L34.5 30.5L34.1 31.1L33.6 31.6L33.2 32.2L32.7 32.7L32.2 33.2L31.6 33.6L31.1 34.1L30.5 34.5L30.0 34.9L29.4 35.3L28.8 35.7L28.1 36.0L27.5 36.3L26.8 36.6L26.2 36.8L25.5 37.1L24.8 37.3L24.2 37.5L23.5 37.6L22.8 37.7L22.1 37.8L21.4 37.9L20.7 37.9L20.0 38.0L19.2 37.9L18.5 37.9L17.8 37.8L17.1 37.7L16.4 37.6L15.8 37.5L15.1 37.3L14.4 37.1L13.7 36.8L13.1 36.6L12.4 36.3L11.8 36.0L11.2 35.7L10.6 35.3L10.0 34.9L9.4 34.5L8.8 34.1L8.3 33.6L7.7 33.2L7.2 32.7L6.7 32.2L6.3 31.6L5.8 31.1L5.4 30.5L5.0 30.0L4.6 29.4L4.3 28.8L3.9 28.1L3.6 27.5L3.3 26.8L3.1 26.2L2.8 25.5L2.6 24.8L2.5 24.2L2.3 23.5L2.2 22.8L2.1 22.1L2.0 21.4L2.0 20.7L2.0 20.0L2.0 19.2L2.0 18.5L2.1 17.8L2.2 17.1L2.3 16.4L2.5 15.8L2.6 15.1L2.8 14.4L3.1 13.7L3.3 13.1L3.6 12.4L3.9 11.8L4.3 11.2L4.6 10.6L5.0 10.0L5.4 9.4L5.8 8.8L6.3 8.3L6.7 7.7L7.2 7.2L7.7 6.7L8.3 6.3L8.8 5.8L9.4 5.4L10.0 5.0L10.6 4.6L11.2 4.3L11.8 3.9L12.4 3.6L13.1 3.3L13.7 3.1L14.4 2.8L15.1 2.6L15.8 2.5L16.4 2.3L17.1 2.2L17.8 2.1L18.5 2.0L19.2 2.0Z", "oval": "M20.0 2.0L20.5 2.0L21.0 2.0L21.5 2.1L22.0 2.2L22.5 2.3L23.0 2.5L23.5 2.6L24.0 2.8L24.5 3.1L24.9 3.3L25.4 3.6L25.9 3.9L26.3 4.3L26.8 4.6L27.2 5.0L27.6 5.4L28.0 5.8L28.4 6.3L28.8 6.7L29.2 7.2L29.5 7.7L29.9 8.3L30.2 8.8L30.5 9.4L30.8 10.0L31.1 10.6L31.3 11.2L31.6 11.8L31.8 12.4L32.0 13.1L32.2 13.7L32.4 14.4L32.5 15.1L32.6 15.8L32.7 16.4L32.8 17.1L32.9 17.8L33.0 18.5L33.0 19.2L33.0 20.0L33.0 20.7L33.0 21.4L32.9 22.1L32.8 22.8L32.7 23.5L32.6 24.2L32.5 24.8L32.4 25.5L32.2 26.2L32.0 26.8L31.8 27.5L31.6 28.1L31.3 28.8L31.1 29.4L30.8 30.0L30.5 30.5L30.2 31.1L29.9 31.6L29.5 32.2L29.2 32.7L28.8 33.2L28.4 33.6L28.0 34.1L27.6 34.5L27.2 34.9L26.8 35.3L26.3 35.7L25.9 36.0L25.4 36.3L24.9 36.6L24.5 36.8L24.0 37.1L23.5 37.3L23.0 37.5L22.5 37.6L22.0 37.7L21.5 37.8L21.0 37.9L20.5 37.9L20.0 38.0L19.4 37.9L18.9 37.9L18.4 37.8L17.9 37.7L17.4 37.6L16.9 37.5L16.4 37.3L15.9 37.1L15.4 36.8L15.0 36.6L14.5 36.3L14.0 36.0L13.6 35.7L13.1 35.3L12.7 34.9L12.3 34.5L11.9 34.1L11.5 33.6L11.1 33.2L10.7 32.7L10.4 32.2L10.0 31.6L9.7 31.1L9.4 30.5L9.1 30.0L8.8 29.4L8.6 28.8L8.3 28.1L8.1 27.5L7.9 26.8L7.7 26.2L7.5 25.5L7.4 24.8L7.3 24.2L7.2 23.5L7.1 22.8L7.0 22.1L7.0 21.4L6.9 20.7L6.9 20.0L6.9 19.2L7.0 18.5L7.0 17.8L7.1 17.1L7.2 16.4L7.3 15.8L7.4 15.1L7.5 14.4L7.7 13.7L7.9 13.1L8.1 12.4L8.3 11.8L8.6 11.2L8.8 10.6L9.1 10.0L9.4 9.4L9.7 8.8L10.0 8.3L10.4 7.7L10.7 7.2L11.1 6.7L11.5 6.3L11.9 5.8L12.3 5.4L12.7 5.0L13.1 4.6L13.6 4.3L14.0 3.9L14.5 3.6L15.0 3.3L15.4 3.1L15.9 2.8L16.4 2.6L16.9 2.5L17.4 2.3L17.9 2.2L18.4 2.1L18.9 2.0L19.4 2.0Z", "emerald": "M11.1 2.0L28.8 2.0L32.6 5.8L32.6 34.2L28.8 38.0L11.1 38.0L7.3 34.2L7.3 5.8Z", "radiant": "M9.0 2.0L30.9 2.0L34.4 5.4L34.4 34.5L30.9 38.0L9.0 38.0L5.6 34.5L5.6 5.4Z", "cushion": "M20.0 2.0L22.1 2.0L23.3 2.0L24.3 2.0L25.1 2.1L25.9 2.2L26.7 2.3L27.3 2.4L28.0 2.5L28.6 2.7L29.2 2.9L29.7 3.0L30.3 3.2L30.8 3.5L31.2 3.7L31.7 4.0L32.1 4.3L32.5 4.6L32.9 4.9L33.3 5.2L33.7 5.6L34.0 5.9L34.3 6.3L34.6 6.7L34.9 7.2L35.2 7.6L35.4 8.1L35.7 8.6L35.9 9.1L36.1 9.7L36.2 10.3L36.4 10.9L36.6 11.5L36.7 12.2L36.8 12.9L36.9 13.7L37.0 14.5L37.0 15.4L37.1 16.5L37.1 17.7L37.1 20.0L37.1 22.2L37.1 23.4L37.0 24.5L37.0 25.4L36.9 26.2L36.8 27.0L36.7 27.7L36.6 28.4L36.4 29.0L36.2 29.6L36.1 30.2L35.9 30.8L35.7 31.3L35.4 31.8L35.2 32.3L34.9 32.7L34.6 33.2L34.3 33.6L34.0 34.0L33.7 34.3L33.3 34.7L32.9 35.0L32.5 35.4L32.1 35.7L31.7 35.9L31.2 36.2L30.8 36.4L30.3 36.7L29.7 36.9L29.2 37.1L28.6 37.2L28.0 37.4L27.3 37.5L26.7 37.6L25.9 37.7L25.1 37.8L24.3 37.9L23.3 37.9L22.1 37.9L20.0 38.0L17.8 37.9L16.6 37.9L15.6 37.9L14.8 37.8L14.0 37.7L13.2 37.6L12.6 37.5L11.9 37.4L11.3 37.2L10.7 37.1L10.2 36.9L9.7 36.7L9.2 36.4L8.7 36.2L8.2 35.9L7.8 35.7L7.4 35.4L7.0 35.0L6.6 34.7L6.2 34.3L5.9 34.0L5.6 33.6L5.3 33.2L5.0 32.7L4.7 32.3L4.5 31.8L4.3 31.3L4.0 30.8L3.8 30.2L3.7 29.6L3.5 29.0L3.4 28.4L3.2 27.7L3.1 27.0L3.0 26.2L2.9 25.4L2.9 24.5L2.8 23.4L2.8 22.2L2.8 20.0L2.8 17.7L2.8 16.5L2.9 15.4L2.9 14.5L3.0 13.7L3.1 12.9L3.2 12.2L3.4 11.5L3.5 10.9L3.7 10.3L3.8 9.7L4.0 9.1L4.3 8.6L4.5 8.1L4.7 7.6L5.0 7.2L5.3 6.7L5.6 6.3L5.9 5.9L6.2 5.6L6.6 5.2L7.0 4.9L7.4 4.6L7.8 4.3L8.2 4.0L8.7 3.7L9.2 3.5L9.7 3.2L10.2 3.0L10.7 2.9L11.3 2.7L11.9 2.5L12.6 2.4L13.2 2.3L14.0 2.2L14.8 2.1L15.6 2.0L16.6 2.0L17.8 2.0Z", "princess": "M2.0 2.0L38.0 2.0L38.0 38.0L2.0 38.0Z", "pear": "M20.0 2.0L20.3 2.5L20.7 3.0L21.0 3.5L21.3 4.0L21.7 4.4L22.0 4.9L22.3 5.4L22.6 5.9L23.0 6.4L23.3 6.9L23.6 7.4L23.9 7.9L24.2 8.4L24.5 8.9L24.8 9.4L25.1 9.9L25.3 10.4L25.6 10.9L25.9 11.4L26.2 11.9L26.4 12.4L26.7 12.9L26.9 13.4L27.2 13.9L27.4 14.4L27.6 14.9L27.9 15.4L28.1 15.9L28.3 16.4L28.5 16.9L28.7 17.4L28.9 17.9L29.1 18.4L29.3 18.9L29.5 19.4L29.7 19.9L29.9 20.4L30.0 20.9L30.2 21.4L30.3 21.9L30.5 22.4L30.6 22.9L30.7 23.4L30.8 23.9L30.9 24.4L31.0 24.9L31.1 25.4L31.2 25.9L31.2 26.4L31.2 26.9L31.2 27.5L31.1 28.1L31.0 28.7L30.9 29.2L30.8 29.8L30.6 30.4L30.4 30.9L30.2 31.4L29.9 32.0L29.6 32.5L29.3 33.0L29.0 33.4L28.6 33.9L28.2 34.3L27.8 34.7L27.4 35.1L27.0 35.5L26.5 35.9L26.0 36.2L25.5 36.5L25.0 36.8L24.5 37.0L23.9 37.2L23.4 37.4L22.8 37.6L22.3 37.7L21.7 37.8L21.1 37.9L20.5 37.9L20.0 38.0L19.4 37.9L18.8 37.9L18.2 37.8L17.6 37.7L17.1 37.6L16.5 37.4L16.0 37.2L15.4 37.0L14.9 36.8L14.4 36.5L13.9 36.2L13.4 35.9L13.0 35.5L12.5 35.1L12.1 34.7L11.7 34.3L11.3 33.9L10.9 33.4L10.6 33.0L10.3 32.5L10.0 32.0L9.7 31.4L9.5 30.9L9.3 30.4L9.1 29.8L9.0 29.2L8.9 28.7L8.8 28.1L8.7 27.5L8.7 26.9L8.7 26.4L8.8 25.9L8.8 25.4L8.9 24.9L9.0 24.4L9.1 23.9L9.2 23.4L9.3 22.9L9.4 22.4L9.6 21.9L9.7 21.4L9.9 20.9L10.1 20.4L10.2 19.9L10.4 19.4L10.6 18.9L10.8 18.4L11.0 17.9L11.2 17.4L11.4 16.9L11.6 16.4L11.8 15.9L12.0 15.4L12.3 14.9L12.5 14.4L12.7 13.9L13.0 13.4L13.2 12.9L13.5 12.4L13.8 11.9L14.0 11.4L14.3 10.9L14.6 10.4L14.9 9.9L15.1 9.4L15.4 8.9L15.7 8.4L16.0 7.9L16.3 7.4L16.6 6.9L17.0 6.4L17.3 5.9L17.6 5.4L17.9 4.9L18.2 4.4L18.6 4.0L18.9 3.5L19.3 3.0L19.6 2.5Z", "marquise": "M20.0 2.0L20.0 2.0L20.0 2.0L20.1 2.1L20.2 2.2L20.4 2.3L20.6 2.5L20.8 2.6L21.1 2.8L21.3 3.1L21.6 3.3L21.9 3.6L22.2 3.9L22.6 4.3L22.9 4.6L23.3 5.0L23.6 5.4L24.0 5.8L24.3 6.3L24.7 6.7L25.0 7.2L25.3 7.7L25.7 8.3L26.0 8.8L26.3 9.4L26.6 10.0L26.9 10.6L27.2 11.2L27.4 11.8L27.7 12.4L27.9 13.1L28.1 13.7L28.3 14.4L28.4 15.1L28.6 15.8L28.7 16.4L28.8 17.1L28.9 17.8L28.9 18.5L28.9 19.2L29.0 20.0L28.9 20.7L28.9 21.4L28.9 22.1L28.8 22.8L28.7 23.5L28.6 24.2L28.4 24.8L28.3 25.5L28.1 26.2L27.9 26.8L27.7 27.5L27.4 28.1L27.2 28.8L26.9 29.4L26.6 30.0L26.3 30.5L26.0 31.1L25.7 31.6L25.3 32.2L25.0 32.7L24.7 33.2L24.3 33.6L24.0 34.1L23.6 34.5L23.3 34.9L22.9 35.3L22.6 35.7L22.2 36.0L21.9 36.3L21.6 36.6L21.3 36.8L21.1 37.1L20.8 37.3L20.6 37.5L20.4 37.6L20.2 37.7L20.1 37.8L20.0 37.9L20.0 37.9L20.0 38.0L19.9 37.9L19.9 37.9L19.8 37.8L19.7 37.7L19.5 37.6L19.3 37.5L19.1 37.3L18.9 37.1L18.6 36.8L18.3 36.6L18.0 36.3L17.7 36.0L17.3 35.7L17.0 35.3L16.7 34.9L16.3 34.5L15.9 34.1L15.6 33.6L15.2 33.2L14.9 32.7L14.6 32.2L14.2 31.6L13.9 31.1L13.6 30.5L13.3 30.0L13.0 29.4L12.7 28.8L12.5 28.1L12.3 27.5L12.0 26.8L11.8 26.2L11.7 25.5L11.5 24.8L11.4 24.2L11.2 23.5L11.1 22.8L11.1 22.1L11.0 21.4L11.0 20.7L11.0 20.0L11.0 19.2L11.0 18.5L11.1 17.8L11.1 17.1L11.2 16.4L11.4 15.8L11.5 15.1L11.7 14.4L11.8 13.7L12.0 13.1L12.3 12.4L12.5 11.8L12.7 11.2L13.0 10.6L13.3 10.0L13.6 9.4L13.9 8.8L14.2 8.3L14.6 7.7L14.9 7.2L15.2 6.7L15.6 6.3L15.9 5.8L16.3 5.4L16.7 5.0L17.0 4.6L17.3 4.3L17.7 3.9L18.0 3.6L18.3 3.3L18.6 3.1L18.9 2.8L19.1 2.6L19.3 2.5L19.5 2.3L19.7 2.2L19.8 2.1L19.9 2.0L19.9 2.0Z", "asscher": "M9.7 2.0L30.2 2.0L38.0 9.7L38.0 30.2L30.2 38.0L9.7 38.0L2.0 30.2L2.0 9.7Z", "heart": "M20.0 37.1L18.7 35.5L17.3 34.0L16.0 32.5L14.7 31.0L13.4 29.5L12.1 28.0L10.8 26.5L9.5 25.0L8.2 23.5L6.9 21.9L5.6 20.4L4.3 18.9L4.1 18.6L3.8 18.3L3.6 18.0L3.4 17.6L3.2 17.3L3.0 16.9L2.8 16.6L2.7 16.2L2.5 15.8L2.4 15.4L2.3 15.1L2.2 14.7L2.1 14.3L2.0 13.9L2.0 13.5L2.0 13.1L2.0 12.7L2.0 12.3L2.0 11.9L2.0 11.5L2.1 11.1L2.1 10.7L2.2 10.3L2.3 9.9L2.4 9.5L2.6 9.1L2.7 8.8L2.9 8.4L3.1 8.0L3.3 7.7L3.5 7.3L3.7 7.0L3.9 6.7L4.2 6.4L4.5 6.1L4.7 5.8L5.0 5.5L5.3 5.2L5.6 5.0L5.9 4.7L6.3 4.5L6.6 4.3L6.9 4.1L7.3 3.9L7.7 3.7L8.0 3.6L8.4 3.4L8.8 3.3L9.2 3.2L9.6 3.1L10.0 3.0L10.4 2.9L10.8 2.9L11.2 2.9L11.6 2.9L12.0 2.9L12.4 2.9L12.8 2.9L13.2 3.0L13.5 3.0L13.9 3.1L14.3 3.2L14.7 3.3L15.1 3.5L15.5 3.6L15.8 3.8L16.2 4.0L16.5 4.2L16.9 4.4L17.2 4.6L17.5 4.8L17.9 5.1L18.2 5.3L18.5 5.6L18.7 5.9L19.0 6.2L19.3 6.5L19.5 6.8L19.7 7.1L20.0 7.5L20.2 7.1L20.4 6.8L20.6 6.5L20.9 6.2L21.2 5.9L21.5 5.6L21.7 5.3L22.1 5.1L22.4 4.8L22.7 4.6L23.0 4.4L23.4 4.2L23.7 4.0L24.1 3.8L24.4 3.6L24.8 3.5L25.2 3.3L25.6 3.2L26.0 3.1L26.4 3.0L26.8 3.0L27.2 2.9L27.6 2.9L28.0 2.9L28.4 2.9L28.8 2.9L29.2 2.9L29.6 2.9L30.0 3.0L30.3 3.1L30.7 3.2L31.1 3.3L31.5 3.4L31.9 3.6L32.2 3.7L32.6 3.9L33.0 4.1L33.3 4.3L33.6 4.5L34.0 4.7L34.3 5.0L34.6 5.2L34.9 5.5L35.2 5.8L35.5 6.1L35.7 6.4L36.0 6.7L36.2 7.0L36.4 7.3L36.6 7.7L36.8 8.0L37.0 8.4L37.2 8.8L37.3 9.1L37.5 9.5L37.6 9.9L37.7 10.3L37.8 10.7L37.8 11.1L37.9 11.5L37.9 11.9L38.0 12.3L38.0 12.7L37.9 13.1L37.9 13.5L37.9 13.9L37.8 14.3L37.7 14.7L37.6 15.1L37.5 15.4L37.4 15.8L37.3 16.2L37.1 16.6L36.9 16.9L36.7 17.3L36.5 17.6L36.3 18.0L36.1 18.3L35.9 18.6L35.6 18.9L34.3 20.4L33.0 21.9L31.7 23.5L30.4 25.0L29.1 26.5L27.8 28.0L26.5 29.5L25.2 31.0L23.9 32.5L22.6 34.0L21.3 35.5Z", "baguette": "M12.5 2.0L27.5 2.0L27.5 38.0L12.5 38.0Z", "trillion": "M20.0 3.6L26.6 12.2L33.8 24.7L38.0 34.8L27.2 36.3L12.8 36.3L2.0 34.8L6.1 24.7L13.3 12.2Z"};

/* ───────────────────────── content ───────────────────────── */
const SD = {};

SD.round = {
  n: { facets: "57–58", lwT: "1.00–1.02", lwDraw: null, lwBase: 1, table: "53–58%", depth: "59–62.5%", extra: [["Crown angle", "זווית הכתר", "34–35°"], ["Pavilion angle", "זווית הפביליון", "40.6–41°"]], area: 32, rel: 100, bow: "no" },
  en: {
    title: "Round Brilliant Diamonds: Proportions and Light | SILAVU",
    desc: "The round brilliant explained: its 57 facets, the proportions behind its light, colour and clarity advice, how large it looks per carat, and the right settings.",
    h1: "The Round Brilliant",
    line: "The benchmark for brilliance; 57 or 58 facets.",
    answer: "The round brilliant is the most light-efficient diamond shape and the most widely chosen. Its 57 or 58 facets are arranged so that light entering the top returns through the top as brightness, fire and sparkle. It is the only shape that GIA grades for cut, and usually the most expensive per carat.",
    history: [
      "Diamonds were cut round long before they were cut brilliantly. The old mine and old European cuts of the eighteenth and nineteenth centuries were round or roundish, with high crowns, small tables and open culets, shaped by eye and by hand. Mechanical bruting late in the nineteenth century made truly circular outlines practical, and with them came a search for the proportions that would make a round stone as bright as possible.",
      "In 1919 the mathematician and cutter Marcel Tolkowsky published <em>Diamond Design</em>, proposing angles and a table size that balanced brightness against fire. Cutters have refined those numbers ever since, helped in recent decades by optical scanning and light-performance research. The modern round brilliant is the result of a century of that refinement: it is less a style than a standard.",
    ],
    facets: [
      "Above the girdle sit 33 facets: the table, eight star facets, eight kite-shaped bezel (or main) facets and sixteen upper girdle facets. Below it are 24: eight pavilion mains and sixteen lower girdle facets, plus an optional culet, which most modern stones leave as a point. The girdle itself is usually faceted or polished.",
      "The pavilion does the essential work. At a pavilion angle close to 41°, light entering through the crown strikes the pavilion facets at angles beyond diamond’s critical angle of about 24.4°, so it is totally reflected rather than leaking out of the back. It crosses the stone and leaves through the crown. The crown angle then decides how much of that light is spread into colour: steeper crowns favour fire, shallower crowns favour brightness.",
    ],
    look: [
      "A well-cut round shows three things together: brightness (white light returned to the eye), fire (flashes of spectral colour as the stone moves) and scintillation (the pattern of light and dark flashes). The dark areas matter too; the contrast is what makes a diamond read as sparkling rather than glassy.",
      "In stones cut with exceptional optical symmetry, a viewer can show eight arrows face-up and eight hearts through the pavilion. The pattern is a sign of precision rather than a grade in itself. Move the light in the viewer above and watch the arrows of the mains sweep across the table.",
    ],
    props: [
      "GIA grades the cut of standard round brilliants from Excellent to Poor, weighing brightness, fire and scintillation together with design and craftsmanship. Its Excellent grade spans a range of combinations; the figures in the table are the ones most often associated with top light performance. A pavilion angle far outside 40.6–41° is the most common cause of a dull centre (too shallow: a glassy “fish-eye” window; too deep: a dark centre).",
    ],
    colour: [
      "The brilliant pattern breaks up colour well, so a round tends to look whiter than a step cut of the same grade. Many people find stones in the G–H range face up white in white metal, and I–J warm but bright in yellow or rose gold. The faceting also hides small inclusions: clarity of VS2 or SI1 is often eye-clean in a round, though each stone should be checked individually, because an inclusion under the table is more visible than one near the girdle.",
    ],
    bowtie: [],
    size: [
      "A one-carat round of good proportions measures about 6.4 mm across (roughly 6.3–6.5 mm). It serves as the reference for every other shape on this page: a stone cut deep will look smaller than its weight suggests, and one cut shallow will look larger but lose light.",
    ],
    settings: [
      "The round suits every setting: four-prong solitaires (which show more of the stone) and six-prong solitaires (which hold it more securely and look rounder), bezels, halos, three-stone rings, pavé bands and the classic stud and tennis bracelet. Because its outline is the same in every direction, it is also the easiest shape to match in pairs and lines.",
    ],
    pros: ["The most brightness, fire and sparkle of any shape when well cut.", "Hides colour and small inclusions well.", "A GIA cut grade makes quality easier to compare.", "No points to chip; suits every setting and every style."],
    cons: ["Usually the highest price per carat.", "Looks slightly smaller per carat than elongated shapes.", "Its very familiarity can feel less personal than a fancy shape."],
    buy: [
      "Ask for the cut grade on a GIA report, then look at the stone: two Excellent rounds can still differ in life.",
      "Favour a pavilion angle of about 40.6–41° and a crown angle of about 34–35°; check the depth and table fall in a coherent range rather than chasing a single number.",
      "Avoid very thick or very thin girdles; extremely thin girdles are vulnerable to chipping.",
      "Compare stones in the same light and from the same distance; small differences in brightness show best side by side.",
    ],
    faq: [
      ["How many facets does a round brilliant diamond have?", "Fifty-seven, or fifty-eight when the point at the bottom is polished into a tiny culet facet: 33 on the crown and 24 on the pavilion. Facets on the girdle are not usually counted."],
      ["What are the best proportions for a round diamond?", "As a guideline: a table of about 53–58%, a crown angle of about 34–35°, a pavilion angle of about 40.6–41° and a total depth of about 59–62.5%. These are typical ranges for top light performance, not rules; the GIA cut grade summarises how the combination performs."],
      ["Why are round diamonds more expensive?", "Demand is highest, and cutting a round from a rough crystal usually removes more material than cutting many fancy shapes, so more weight is lost for each finished carat."],
      ["What are hearts and arrows?", "A pattern of eight arrows seen face-up and eight hearts seen through the pavilion, visible with a special viewer in rounds cut with very precise optical symmetry. It shows symmetry, not overall cut quality."],
    ],
  },
  he: {
    title: "יהלום בריליאנט עגול: פרופורציות ואור | SILAVU",
    desc: "הבריליאנט העגול בהסבר מלא: 57 הפאות, הפרופורציות שמאחורי האור, המלצות לצבע וניקיון, כמה גדול הוא נראה לכל קראט והשיבוצים שמתאימים לו.",
    h1: "הבריליאנט העגול",
    line: "אמת המידה לברק; 57 או 58 פאות.",
    answer: "הבריליאנט העגול הוא צורת היהלום שמנצלת את האור בצורה היעילה ביותר, וגם הנבחרת ביותר. 57 או 58 הפאות שלו מסודרות כך שאור שנכנס מלמעלה חוזר דרך החלק העליון כברק, כאש וכנצנוץ. זו הצורה היחידה ש־GIA מדרג לה את איכות הליטוש, ובדרך כלל היקרה ביותר לקראט.",
    history: [
      "יהלומים לוטשו עגולים הרבה לפני שלוטשו כבריליאנט. ליטושי ה־Old Mine וה־Old European של המאות ה־18 וה־19 היו עגולים או כמעט עגולים, עם כתר גבוה, שולחן קטן וקולט פתוח, ועוצבו ביד ובעין. העיבוד המכני של קו המתאר בסוף המאה ה־19 איפשר סוף־סוף עיגול מושלם, ואיתו התחיל החיפוש אחר הפרופורציות שיהפכו אבן עגולה לבוהקת ככל האפשר.",
      "ב־1919 פרסם המתמטיקאי והמלטש מרסל טולקובסקי את <em>Diamond Design</em>, ובו הציע זוויות וגודל שולחן שמאזנים בין ברק לאש. מאז ממשיכים המלטשים לשכלל את המספרים, ובעשורים האחרונים בעזרת סריקה אופטית ומחקר על ביצועי אור. הבריליאנט העגול של היום הוא תוצאה של מאה שנות שכלול: פחות סגנון ויותר תקן.",
    ],
    facets: [
      "מעל החגורה יש 33 פאות: השולחן, שמונה פאות כוכב, שמונה פאות עפיפון (בזל) ושש־עשרה פאות חגורה עליונות. מתחתיה 24: שמונה פאות ראשיות בפביליון ושש־עשרה פאות חגורה תחתונות, ולעיתים גם קולט — אבל ברוב האבנים המודרניות הקצה התחתון נשאר מחודד. גם החגורה עצמה מלוטשת או מחולקת לפאות.",
      "את העבודה העיקרית עושה הפביליון. בזווית של כ־41°, אור שנכנס דרך הכתר פוגע בפאות התחתונות בזווית גדולה מהזווית הקריטית של היהלום (כ־24.4°), ולכן הוא מוחזר כולו פנימה במקום לברוח מהגב. הוא חוצה את האבן ויוצא דרך הכתר. זווית הכתר קובעת אז כמה מן האור יתפרק לצבעים: כתר תלול מעדיף אש, כתר נמוך מעדיף ברק.",
    ],
    look: [
      "בריליאנט מלוטש היטב מראה שלושה דברים יחד: ברק (אור לבן שחוזר לעין), אש (הבזקי צבעי קשת כשהאבן זזה) ונצנוץ (דפוס ההבזקים הבהירים והכהים). גם האזורים הכהים חשובים: הניגוד הוא שגורם ליהלום להיראות מנצנץ ולא זגוגי.",
      "באבנים שלוטשו בסימטריה אופטית יוצאת דופן, צופן מיוחד מראה שמונה חצים במבט מלמעלה ושמונה לבבות דרך הפביליון. זה סימן לדיוק, לא דירוג בפני עצמו. הזיזו את האור בתצוגה למעלה וצפו בחצים של הפאות הראשיות חולפים על פני השולחן.",
    ],
    props: [
      "GIA מדרג את הליטוש של בריליאנט עגול סטנדרטי מ־Excellent ועד Poor, ושוקל ברק, אש ונצנוץ לצד תכנון ואומנות. דירוג Excellent כולל מגוון צירופים; המספרים בטבלה הם אלה שמקושרים לרוב לביצועי האור הטובים ביותר. זווית פביליון רחוקה מ־40.6–41° היא הסיבה הנפוצה ביותר למרכז עמום: רדודה מדי — „חלון“ זגוגי באמצע; עמוקה מדי — מרכז כהה.",
    ],
    colour: [
      "דפוס הבריליאנט מפזר צבע היטב, ולכן אבן עגולה נוטה להיראות לבנה יותר מליטוש מדרגות באותו דירוג. רבים מוצאים שאבנים בטווח G–H נראות לבנות בזהב לבן, ו־I–J נראות חמימות אך בוהקות בזהב צהוב או אדום. הפאות מסתירות גם הכללות קטנות: ניקיון VS2 או SI1 נקי לא פעם לעין בליטוש עגול, אבל כדאי לבדוק כל אבן לגופה — הכללה מתחת לשולחן בולטת יותר מאשר ליד החגורה.",
    ],
    bowtie: [],
    size: [
      "קוטרו של בריליאנט עגול במשקל קראט אחד, בפרופורציות טובות, הוא כ־6.4 מ״מ (בערך 6.3–6.5 מ״מ). הוא משמש נקודת ייחוס לכל הצורות האחרות כאן: אבן שלוטשה עמוק תיראה קטנה ממשקלה, ואבן רדודה תיראה גדולה יותר אבל תאבד אור.",
    ],
    settings: [
      "העגול מתאים לכל שיבוץ: סוליטר בארבע שיניים (מראה יותר מן האבן) או בשש שיניים (מחזיק אותה בבטחה ונראה עגול יותר), מסגרת, הילה, טבעת שלוש אבנים, טבעת פאווה, וכמובן עגילים צמודים וצמיד טניס. מכיוון שקו המתאר זהה לכל כיוון, קל מאוד להתאים זוגות ושורות.",
    ],
    pros: ["הברק, האש והנצנוץ הגבוהים ביותר מכל הצורות כשהוא מלוטש היטב.", "מסתיר היטב גוון והכללות קטנות.", "דירוג ליטוש של GIA מקל על השוואה.", "אין קצוות שעלולים להיסדק; מתאים לכל שיבוץ וסגנון."],
    cons: ["בדרך כלל המחיר הגבוה ביותר לקראט.", "נראה מעט קטן יותר לכל קראט מצורות מוארכות.", "דווקא המוכרות שלו עלולה להרגיש פחות אישית מצורה מיוחדת."],
    buy: [
      "בקשו את דירוג הליטוש בדוח GIA, ואז הסתכלו על האבן עצמה: גם שתי אבנים בדירוג Excellent יכולות להיות שונות בחיוניות.",
      "העדיפו זווית פביליון של כ־40.6–41° וזווית כתר של כ־34–35°; ודאו שהעומק והשולחן נמצאים בטווח עקבי, במקום לרדוף אחרי מספר אחד.",
      "הימנעו מחגורה עבה מאוד או דקה מאוד; חגורה דקה במיוחד פגיעה לסדקים.",
      "השוו אבנים באותו אור ומאותו מרחק; הבדלי ברק קטנים נראים הכי טוב זה לצד זה.",
    ],
    faq: [
      ["כמה פאות יש ליהלום בריליאנט עגול?", "חמישים ושבע, או חמישים ושמונה כשהקצה התחתון מלוטש לפאה זעירה (קולט): 33 בכתר ו־24 בפביליון. פאות החגורה בדרך כלל אינן נספרות."],
      ["מהן הפרופורציות הטובות ביותר ליהלום עגול?", "כקו מנחה: שולחן של כ־53–58%, זווית כתר של כ־34–35°, זווית פביליון של כ־40.6–41° ועומק כולל של כ־59–62.5%. אלה טווחים טיפוסיים לביצועי אור מעולים, לא חוקים; דירוג הליטוש של GIA מסכם איך הצירוף מתפקד."],
      ["למה יהלומים עגולים יקרים יותר?", "הביקוש להם הגבוה ביותר, וליטוש אבן עגולה מגביש גולמי מסיר בדרך כלל יותר חומר מאשר ליטוש צורות מיוחדות רבות — כלומר, יותר משקל הולך לאיבוד על כל קראט מוגמר."],
      ["מה זה לבבות וחצים?", "דפוס של שמונה חצים במבט מלמעלה ושמונה לבבות דרך הפביליון, שנראה בצופן מיוחד באבנים עגולות בעלות סימטריה אופטית מדויקת מאוד. הוא מעיד על סימטריה, לא על איכות הליטוש הכוללת."],
    ],
  },
};

SD.oval = {
  n: { facets: "56–58", lwT: "1.30–1.50", lwDraw: [1.3, 1.4, 1.5], lwBase: 1.38, table: "53–63%", depth: "58–64%", extra: [], area: 35, rel: 108, bow: "yes" },
  en: {
    title: "Oval Diamonds: Ratio, Bow-Tie and Buying Guide | SILAVU",
    desc: "Oval diamonds explained: brilliant faceting, the 1.30–1.50 ratio most people prefer, the bow-tie effect, how much larger an oval looks per carat, and settings.",
    h1: "The Oval Diamond",
    line: "A stretched brilliant: more length per carat.",
    answer: "An oval is a brilliant-cut diamond stretched into an ellipse. It keeps much of a round’s sparkle, looks larger for its weight because its length spreads across the finger, and usually costs less per carat. Most buyers prefer a length-to-width ratio of about 1.30–1.50, and a faint, not a heavy, bow-tie.",
    history: [
      "Oval diamonds have existed for centuries, but early ones were shaped to save weight from the rough rather than to perform. The modern oval brilliant is generally credited to the cutter Lazare Kaplan, who developed it in 1957, and it became widely popular from the 1960s onwards.",
      "Its appeal has only grown. The oval reads as soft and modern at once: rounded like a brilliant, elongated like an emerald, with a slimming effect on the hand. Laboratory research shows how cutters have adapted to taste — GIA found that the share of submitted ovals cut without “belly” mains, a design that reduces the bow-tie, rose from under half before 2014 to nearly 90% in 2023.",
    ],
    facets: [
      "Most ovals carry about 56 to 58 facets in a modified brilliant arrangement: a table, stars, bezels and upper girdle facets on the crown, and pavilion mains with lower girdle facets beneath. GIA’s study of fancy shapes notes that ovals typically have eight bezels and four, six or eight pavilion mains.",
      "The elongation is the challenge. Light behaves differently along the length and across the width, because the pavilion angles change around the outline. A cutter can keep the ends bright and the centre lively only by balancing those angles carefully; where they fall out of balance, the stone shows dark zones.",
    ],
    look: [
      "A fine oval sparkles with the bright, broken pattern of a brilliant, spread over a longer surface. Its curves have no corners to catch, and its ends taper gently. Look for an even outline with full, symmetrical shoulders — neither pinched nor flat-sided.",
    ],
    props: [
      "Ratios between about 1.30 and 1.50 are the classic range. Below about 1.30 an oval can look like a slightly misshapen round; above about 1.55 it begins to look slender, almost like a marquise with rounded ends. GIA’s research shows ovals are commonly designed anywhere from 1.2 to 1.7, so the right ratio is a matter of taste, not quality.",
    ],
    colour: [
      "Colour tends to gather slightly at the narrow ends of elongated shapes, so an oval may show a touch more warmth than a round of the same grade. In white metal, G–H is a common choice for a white look; warmer grades sit beautifully in yellow and rose gold. The brilliant faceting hides small inclusions well, though a dark bow-tie can draw the eye to the centre, where an inclusion would be noticed first.",
    ],
    bowtie: [
      "Many ovals show a darker band across the middle, shaped like a bow-tie. It appears because, across the stone’s width, the pavilion returns less light to the eye from some viewing angles. Almost every oval has some; the question is how much. A light bow-tie that changes as the stone moves adds contrast. A broad, persistent black band is a flaw of cut. GIA’s observers strongly disliked dark, persistent bow-ties, while opinions varied on narrow ones — so judge it on video or in person, from a normal viewing distance.",
    ],
    size: [
      "A one-carat oval measures about 7.7–8.0 × 5.6–5.8 mm. Its face-up area is roughly 8% larger than a round’s of the same weight, and its length makes the difference look greater still.",
    ],
    settings: [
      "Solitaires with four or six prongs (a six-prong setting holds the ends securely), halos that frame the curve, three-stone rings with smaller ovals or pears, and the east–west setting, where the stone lies across the finger, all suit the oval. In earrings and pendants it hangs naturally as a gentle drop.",
    ],
    pros: ["Looks larger per carat than a round, and lengthens the finger.", "Brilliant sparkle, with no corners or points to chip.", "Usually less expensive per carat than a round.", "Works with vintage and modern settings alike."],
    cons: ["A bow-tie is almost always present; strong ones spoil the stone.", "No GIA cut grade — the stone must be judged by eye and by its proportions.", "Colour can show slightly more at the ends."],
    buy: [
      "Decide your preferred ratio first; 1.35–1.45 is a widely loved middle.",
      "Watch the stone move on video or in person: the bow-tie should be soft and change with the light.",
      "Check the outline’s symmetry — even shoulders, matching ends — and an Excellent or Very Good symmetry grade.",
      "Keep depth within about 58–64%; deeper ovals hide weight and look smaller.",
    ],
    faq: [
      ["What is the best length-to-width ratio for an oval diamond?", "Most people prefer about 1.30–1.50. It is a guideline: GIA’s research found ovals designed from about 1.2 to 1.7, and the right choice depends on the look and the hand."],
      ["Do all oval diamonds have a bow-tie?", "Nearly all show some darker zone across the width. Well-cut ovals keep it light and shifting; avoid stones where a broad dark band stays put as the stone moves."],
      ["Does an oval look bigger than a round of the same carat?", "Yes. Its face-up area is about 8% larger at one carat, and its length makes it read larger still on the finger."],
      ["Is an oval cheaper than a round?", "Usually, yes, for the same weight and grades — partly because less of the rough is lost when cutting it."],
    ],
  },
  he: {
    title: "יהלום אובל: יחס, אפקט הפפיון ומדריך קנייה | SILAVU",
    desc: "יהלום אובל בהסבר מלא: ליטוש בריליאנט, היחס 1.30–1.50 שרוב האנשים מעדיפים, אפקט הפפיון, כמה גדול יותר נראה אובל לכל קראט ואילו שיבוצים מתאימים.",
    h1: "יהלום האובל",
    line: "בריליאנט מתוח: יותר אורך לכל קראט.",
    answer: "אובל הוא יהלום בליטוש בריליאנט שנמתח לצורת אליפסה. הוא שומר על רוב הנצנוץ של העגול, נראה גדול יותר ממשקלו משום שהאורך שלו נפרש לאורך האצבע, ובדרך כלל עולה פחות לקראט. רוב הקונים מעדיפים יחס אורך לרוחב של כ־1.30–1.50, ופפיון קל — לא כבד.",
    history: [
      "יהלומים אובליים קיימים מאות שנים, אבל בעבר עוצבו בעיקר כדי לחסוך במשקל הגביש, לא כדי להחזיר אור. האובל המודרני בליטוש בריליאנט מיוחס בדרך כלל למלטש לזר קפלן, שפיתח אותו ב־1957, והוא הפך פופולרי מאוד משנות ה־60.",
      "מאז הקסם שלו רק גבר. האובל נראה רך ומודרני בעת ובעונה אחת: מעוגל כמו בריליאנט, מוארך כמו אמרלד, ומאריך את מראה היד. המחקר במעבדות מראה איך המלטשים הסתגלו לטעם: GIA מצא שחלקם של האובלים שנשלחו לדירוג בלי פאות „בטן“ — תכנון שמחליש את הפפיון — עלה ממחצית בערך לפני 2014 לכמעט 90% ב־2023.",
    ],
    facets: [
      "לרוב האובלים יש כ־56 עד 58 פאות בסידור בריליאנט מותאם: שולחן, פאות כוכב, פאות בזל ופאות חגורה עליונות בכתר, ומתחתן פאות ראשיות בפביליון עם פאות חגורה תחתונות. המחקר של GIA על צורות מיוחדות מציין שלאובלים יש בדרך כלל שמונה פאות בזל וארבע, שש או שמונה פאות ראשיות בפביליון.",
      "ההתארכות היא האתגר. האור מתנהג אחרת לאורך האבן ולרוחבה, כי זוויות הפביליון משתנות לאורך קו המתאר. רק איזון מדויק בין הזוויות שומר על קצוות בוהקים ועל מרכז חי; כשהאיזון מופר, מופיעים אזורים כהים.",
    ],
    look: [
      "אובל משובח מנצנץ בדפוס השבור והבהיר של בריליאנט, פרוש על פני משטח ארוך יותר. לקימורים שלו אין פינות שעלולות להיתפס, והקצוות מתחדדים בעדינות. חפשו קו מתאר אחיד עם „כתפיים“ מלאות וסימטריות — לא צבוטות ולא שטוחות.",
    ],
    props: [
      "יחס של כ־1.30 עד 1.50 הוא הטווח הקלאסי. מתחת ל־1.30 בערך, אובל עלול להיראות כמו עגול מעט עקום; מעל 1.55 בערך הוא מתחיל להיראות צר, כמעט כמו מרקיזה עם קצוות מעוגלים. המחקר של GIA מראה שאובלים מתוכננים בטווח של 1.2 עד 1.7, ולכן היחס הנכון הוא עניין של טעם, לא של איכות.",
    ],
    colour: [
      "בצורות מוארכות הצבע נוטה להתרכז מעט בקצוות הצרים, ולכן אובל עשוי להראות מעט יותר חום מעגול באותו דירוג. בזהב לבן, G–H היא בחירה נפוצה למראה לבן; דירוגים חמים יותר יושבים יפה בזהב צהוב ואדום. פאות הבריליאנט מסתירות היטב הכללות קטנות, אבל פפיון כהה מושך את העין למרכז — ושם הכללה תיראה ראשונה.",
    ],
    bowtie: [
      "באובלים רבים נראית רצועה כהה לרוחב האמצע, בצורת עניבת פרפר. היא נוצרת משום שלרוחב האבן הפביליון מחזיר פחות אור לעין מזוויות צפייה מסוימות. כמעט לכל אובל יש קצת; השאלה היא כמה. פפיון בהיר שמשתנה כשהאבן זזה מוסיף ניגוד. רצועה שחורה רחבה וקבועה היא פגם בליטוש. המשתתפים במחקר של GIA לא אהבו פפיונים כהים וקבועים, ואילו לגבי פפיונים צרים הדעות נחלקו — לכן כדאי לשפוט בווידאו או פנים אל פנים, ממרחק צפייה רגיל.",
    ],
    size: [
      "אובל במשקל קראט אחד הוא בערך 7.7–8.0 × 5.6–5.8 מ״מ. שטח הפנים שלו גדול בכ־8% מזה של עגול באותו משקל, והאורך גורם להבדל להיראות גדול עוד יותר.",
    ],
    settings: [
      "סוליטר בארבע או שש שיניים (שש שיניים מחזיקות היטב את הקצוות), הילה שממסגרת את הקימור, טבעת שלוש אבנים עם אובלים או טיפות קטנים, ושיבוץ מזרח־מערב, שבו האבן שוכבת לרוחב האצבע — כולם מתאימים לאובל. בעגילים ובתליונים הוא נתלה באופן טבעי כטיפה רכה.",
    ],
    pros: ["נראה גדול יותר לכל קראט מעגול, ומאריך את האצבע.", "נצנוץ של בריליאנט, בלי פינות או קצוות שעלולים להיסדק.", "בדרך כלל זול יותר לקראט מעגול.", "מתאים לשיבוצים וינטג׳ ומודרניים כאחד."],
    cons: ["כמעט תמיד יש פפיון; פפיון חזק מקלקל את האבן.", "אין דירוג ליטוש של GIA — את האבן שופטים בעין ולפי הפרופורציות.", "הצבע עשוי להיראות מעט יותר בקצוות."],
    buy: [
      "החליטו קודם על היחס המועדף; 1.35–1.45 הוא אמצע אהוב במיוחד.",
      "צפו באבן בתנועה, בווידאו או פנים אל פנים: הפפיון צריך להיות רך ולהשתנות עם האור.",
      "בדקו את סימטריית קו המתאר — כתפיים שוות, קצוות תואמים — ודירוג סימטריה Excellent או Very Good.",
      "שמרו על עומק של כ־58–64%; אובלים עמוקים יותר מסתירים משקל ונראים קטנים יותר.",
    ],
    faq: [
      ["מה יחס האורך לרוחב הטוב ביותר ליהלום אובל?", "רוב האנשים מעדיפים כ־1.30–1.50. זה קו מנחה: המחקר של GIA מצא אובלים שתוכננו מ־1.2 בערך ועד 1.7, והבחירה הנכונה תלויה במראה ובכף היד."],
      ["האם לכל יהלומי האובל יש פפיון?", "כמעט לכולם יש אזור כהה כלשהו לרוחב. באובלים מלוטשים היטב הוא בהיר ומשתנה; הימנעו מאבנים שבהן רצועה כהה ורחבה נשארת במקומה כשהאבן זזה."],
      ["האם אובל נראה גדול יותר מעגול באותו משקל?", "כן. בקראט אחד שטח הפנים שלו גדול בכ־8%, והאורך גורם לו להיראות גדול עוד יותר על האצבע."],
      ["האם אובל זול יותר מעגול?", "בדרך כלל כן, באותו משקל ובאותם דירוגים — בין השאר משום שבליטושו הולך לאיבוד פחות מן הגביש."],
    ],
  },
};

SD.emerald = {
  n: { facets: "50–58", lwT: "1.30–1.50", lwDraw: [1.3, 1.42, 1.5], lwBase: 1.42, table: "60–70%", depth: "60–69%", extra: [], area: 34, rel: 105, bow: "no" },
  en: {
    title: "Emerald Cut Diamonds: Step Cut, Clarity, Ratio | SILAVU",
    desc: "The emerald cut explained: its stepped facets and hall-of-mirrors light, why clarity and colour matter more, the 1.30–1.50 ratio, apparent size and settings.",
    h1: "The Emerald Cut",
    line: "Long steps and a hall of mirrors.",
    answer: "The emerald cut is a rectangular step cut with cut corners. Instead of sparkle, it gives long flashes of light and deep, mirror-like reflections — the “hall of mirrors”. Its open table shows the stone’s clarity and colour plainly, so higher grades matter more than in a brilliant. A length-to-width ratio of about 1.30–1.50 is classic.",
    history: [
      "Step cutting is among the oldest ways of faceting a stone: the table cuts of the sixteenth century were early steps. The emerald cut takes its name from the gem for which it was refined. Emerald crystals are brittle and often included, and parallel rows of facets with cut corners reduce stress during cutting and protect the corners in wear.",
      "Applied to diamond, the style became the signature of the Art Deco years of the 1920s and 1930s, when geometry, symmetry and clean lines defined fine jewellery. It has never left: the emerald cut remains the choice of those who prefer restraint and depth to fireworks.",
    ],
    facets: [
      "A typical emerald cut has three rows of step facets on the crown and three or more on the pavilion, around a large rectangular table, with the corners cut at roughly 45° — about 50 to 58 facets in all. The pavilion steps descend to a keel line rather than to a point.",
      "Because the facets are few and broad, light leaves the stone in large planes. Instead of many small flashes, you see wide flashes that switch on and off as the stone moves, separated by bands of dark: the step cut’s characteristic play of light and shadow. Total internal reflection still does the work, but the pattern it draws is architectural.",
    ],
    look: [
      "The emerald cut looks calm, glassy and deep. A well-cut stone shows clean, evenly spaced steps that seem to recede into the stone. A poorly cut one shows a large dead “window” in the centre (if too shallow) or a dark, heavy look (if too deep). Turn the viewer above and watch the steps light up in sequence.",
    ],
    props: [
      "Ratios between about 1.30 and 1.50 are traditional; around 1.40–1.45 gives the elegant, slightly long rectangle many associate with the cut. Squarer stones begin to resemble an Asscher; longer ones read as dramatic and slim. Tables of about 60–70% and depths of about 60–69% are typical; the corners should be cut evenly and not too small.",
    ],
    colour: [
      "Here the step cut’s honesty matters. The large open table and long facets do not break up colour or hide inclusions as a brilliant does, so many specialists recommend at least VS2 clarity and G colour, and higher grades for stones of two or three carats and more. Look especially for inclusions under the table and for any cloudiness, which a step cut shows plainly.",
    ],
    bowtie: [],
    size: [
      "A one-carat emerald cut measures about 7.0 × 5.0 mm. Its face-up area is close to a round’s, slightly larger, and its length makes it look generous on the finger; very deep stones lose that advantage.",
    ],
    settings: [
      "Four prongs at the corners (double prongs for larger stones), a slim bezel, or a three-stone ring with tapered baguettes or trapezoids — the Art Deco signature — all suit it. It also sits beautifully east–west, and in long drop earrings. Platinum and white gold emphasise its whiteness; yellow gold gives it a warm, vintage air.",
    ],
    pros: ["A distinctive, sophisticated play of light.", "Elongated: looks generous per carat and slims the hand.", "Cut corners protect against chipping.", "Usually less expensive per carat than a round."],
    cons: ["Shows inclusions and body colour more than brilliant cuts.", "Less sparkle and fire; can look glassy in poor light.", "Poor proportions are easy to see."],
    buy: [
      "Prioritise clarity: look closely at the table area, ideally under magnification or on high-quality video.",
      "Choose colour with the metal in mind; step cuts reveal warmth more readily.",
      "Check that the steps are even and parallel, and the corners symmetrical.",
      "Avoid both extremes of depth: a window in the centre, or a stone that looks dark and small for its weight.",
    ],
    faq: [
      ["Why is it called an emerald cut?", "The style was refined for emeralds, whose brittle crystals benefit from rows of parallel facets and cut corners. The name stayed when the cut was applied to diamonds."],
      ["What clarity do I need for an emerald cut?", "As a guideline, VS2 or better for most sizes, and higher for stones above about two carats, because the open step facets show inclusions plainly. Some SI1 stones are clean to the eye — they have to be checked one by one."],
      ["What is the hall-of-mirrors effect?", "The impression of looking down a series of receding steps, as reflections of the parallel facets repeat inside the stone. It is the step cut’s answer to a brilliant’s sparkle."],
      ["Is an emerald cut the same as an Asscher?", "They are siblings. Both are step cuts with cut corners, but the Asscher is square with larger corners, a higher crown and a deeper pavilion; the emerald cut is rectangular."],
    ],
  },
  he: {
    title: "יהלום בליטוש אמרלד: מדרגות, ניקיון ויחס | SILAVU",
    desc: "ליטוש האמרלד בהסבר מלא: פאות המדרגות ואפקט היכל המראות, למה ניקיון וצבע חשובים כאן יותר, היחס 1.30–1.50, הגודל הנראה ושיבוצים מתאימים.",
    h1: "ליטוש האמרלד",
    line: "מדרגות ארוכות והיכל של מראות.",
    answer: "ליטוש האמרלד הוא ליטוש מדרגות מלבני עם פינות קטומות. במקום נצנוץ, הוא מעניק הבזקי אור ארוכים והשתקפויות עמוקות כמו במראות — „היכל המראות“. השולחן הפתוח מראה בגלוי את הניקיון ואת הצבע, ולכן דירוגים גבוהים חשובים כאן יותר מאשר בבריליאנט. יחס של כ־1.30–1.50 הוא הקלאסי.",
    history: [
      "ליטוש מדרגות הוא מן הדרכים הוותיקות ביותר ללטש אבן: ליטושי השולחן של המאה ה־16 היו מדרגות מוקדמות. ליטוש האמרלד קרוי על שם אבן החן שעבורה שוכלל. גבישי אזמרגד שבירים ולרוב מלאים הכללות, ושורות מקבילות של פאות עם פינות קטומות מפחיתות את המתח בזמן הליטוש ומגינות על הפינות בענידה.",
      "על יהלומים, הסגנון הפך לחתימה של תקופת הארט דקו בשנות ה־20 וה־30, כשגיאומטריה, סימטריה וקווים נקיים הגדירו את עולם התכשיטים. הוא מעולם לא נעלם: האמרלד נשאר הבחירה של מי שמעדיף איפוק ועומק על פני זיקוקים.",
    ],
    facets: [
      "לליטוש אמרלד טיפוסי שלוש שורות של פאות מדרגה בכתר ושלוש או יותר בפביליון, סביב שולחן מלבני גדול, כשהפינות קטומות בכ־45° — בסך הכול כ־50 עד 58 פאות. מדרגות הפביליון יורדות לקו שדרה ולא לנקודה.",
      "מכיוון שהפאות מעטות ורחבות, האור יוצא מן האבן במישורים גדולים. במקום הבזקים קטנים ורבים רואים הבזקים רחבים שנדלקים ונכבים כשהאבן זזה, ובינם רצועות כהות: משחק האור והצל האופייני לליטוש מדרגות. ההחזרה הפנימית המלאה עדיין עושה את העבודה, אבל הדפוס שהיא מציירת אדריכלי.",
    ],
    look: [
      "האמרלד נראה שקט, צלול ועמוק. אבן מלוטשת היטב מראה מדרגות נקיות ומרווחות באופן שווה, שנדמה שהן נסוגות אל תוך האבן. אבן מלוטשת רע מראה „חלון“ מת וגדול במרכז (אם היא רדודה מדי) או מראה כהה וכבד (אם עמוקה מדי). סובבו את התצוגה למעלה וצפו במדרגות נדלקות זו אחר זו.",
    ],
    props: [
      "יחס של כ־1.30 עד 1.50 הוא המסורתי; סביב 1.40–1.45 מתקבל המלבן האלגנטי והמעט ארוך שרבים מקשרים לליטוש הזה. אבנים ריבועיות יותר מתחילות להזכיר אשר; ארוכות יותר נראות דרמטיות ודקות. שולחן של כ־60–70% ועומק של כ־60–69% הם טיפוסיים; הפינות צריכות להיות קטומות באופן שווה ולא קטנות מדי.",
    ],
    colour: [
      "כאן הכנות של ליטוש המדרגות משנה הכול. השולחן הפתוח והפאות הארוכות אינם מפזרים צבע ואינם מסתירים הכללות כמו בריליאנט, ולכן מומחים רבים ממליצים על ניקיון VS2 לפחות ועל צבע G, ועל דירוגים גבוהים יותר באבנים של שניים־שלושה קראט ומעלה. חפשו במיוחד הכללות מתחת לשולחן ועכירות, שליטוש מדרגות מראה בבירור.",
    ],
    bowtie: [],
    size: [
      "אמרלד במשקל קראט אחד הוא בערך 7.0 × 5.0 מ״מ. שטח הפנים שלו קרוב לזה של עגול, מעט גדול יותר, והאורך גורם לו להיראות נדיב על האצבע; אבנים עמוקות מאוד מאבדות את היתרון הזה.",
    ],
    settings: [
      "ארבע שיניים בפינות (שיניים כפולות באבנים גדולות), מסגרת דקה, או טבעת שלוש אבנים עם באגטים מתחדדים או טרפזים — חתימת הארט דקו — כולם מתאימים לו. הוא יושב יפה גם במזרח־מערב ובעגילי טיפה ארוכים. פלטינה וזהב לבן מדגישים את הלובן שלו; זהב צהוב מעניק לו אווירת וינטג׳ חמימה.",
    ],
    pros: ["משחק אור ייחודי ומתוחכם.", "מוארך: נראה נדיב לכל קראט ומעדן את היד.", "פינות קטומות מגינות מפני סדקים.", "בדרך כלל זול יותר לקראט מעגול."],
    cons: ["מראה הכללות וגוון יותר מליטושי בריליאנט.", "פחות נצנוץ ואש; עלול להיראות זגוגי באור חלש.", "פרופורציות לקויות בולטות לעין."],
    buy: [
      "תנו עדיפות לניקיון: הסתכלו היטב על אזור השולחן, רצוי בהגדלה או בווידאו איכותי.",
      "בחרו צבע לפי המתכת; ליטוש מדרגות חושף חמימות בקלות רבה יותר.",
      "ודאו שהמדרגות שוות ומקבילות ושהפינות סימטריות.",
      "הימנעו משני הקצוות של העומק: חלון במרכז, או אבן שנראית כהה וקטנה ביחס למשקלה.",
    ],
    faq: [
      ["למה הוא נקרא ליטוש אמרלד?", "הסגנון שוכלל עבור אזמרגדים, שהגבישים השבירים שלהם נהנים משורות של פאות מקבילות ומפינות קטומות. השם נשאר כשהליטוש עבר ליהלומים."],
      ["איזה ניקיון צריך לליטוש אמרלד?", "כקו מנחה, VS2 ומעלה ברוב הגדלים, ויותר מכך באבנים מעל שני קראט בערך, כי פאות המדרגות הפתוחות מראות הכללות בבירור. יש אבני SI1 שנקיות לעין — צריך לבדוק כל אחת לגופה."],
      ["מהו אפקט היכל המראות?", "התחושה של מבט אל רצף מדרגות שנסוגות פנימה, כשההשתקפויות של הפאות המקבילות חוזרות על עצמן בתוך האבן. זו התשובה של ליטוש המדרגות לנצנוץ של הבריליאנט."],
      ["האם אמרלד ואשר הם אותו דבר?", "הם אחים. שניהם ליטושי מדרגות עם פינות קטומות, אבל האשר ריבועי, עם פינות גדולות יותר, כתר גבוה יותר ופביליון עמוק יותר; האמרלד מלבני."],
    ],
  },
};

SD.radiant = {
  n: { facets: "62–70", lwT: "1.00–1.05 · 1.20–1.35", lwDraw: [1.0, 1.25, 1.35], lwBase: 1.25, table: "61–69%", depth: "61–67%", extra: [], area: 33, rel: 102, bow: "some" },
  en: {
    title: "Radiant Cut Diamonds: Brilliance With Corners | SILAVU",
    desc: "The radiant cut explained: a cut-corner outline with brilliant faceting, square and rectangular ratios, crushed-ice sparkle, colour, size per carat and settings.",
    h1: "The Radiant Cut",
    line: "An emerald’s outline, a brilliant’s fire.",
    answer: "The radiant has the cut-corner outline of an emerald cut and the lively faceting of a brilliant. It sparkles intensely, often with a fine “crushed ice” texture, hides small inclusions well, and its cut corners make it sturdy. It comes square (about 1.00–1.05) or rectangular (commonly about 1.20–1.35).",
    history: [
      "Square and rectangular diamonds were long cut with steps, which looked calm but lacked sparkle. In 1977 the cutter Henry Grossbard introduced a modified brilliant for the rectangular outline: the radiant. It was the first cut to apply brilliant faceting to both crown and pavilion of a cut-corner rectangle, and it became a modern classic within a generation.",
      "The radiant answered a practical wish as much as an aesthetic one — the clean lines of an emerald cut with the light of a round. It has also become a favourite for coloured diamonds, because its faceting tends to concentrate and intensify body colour.",
    ],
    facets: [
      "Radiants usually carry around 62 to 70 facets. The pavilion is brilliant-faceted with many small facets running towards the culet, which break the light into many small reflections. Facet plans vary between cutters; in the model above the crown is shown in stepped rows over a brilliant pavilion, one of several plans in use — many radiants carry brilliant-style facets on the crown as well.",
      "The cut corners are part of the design: they remove the weak, sharp points of a rectangle and give the setting four short sides to hold.",
    ],
    look: [
      "Expect bright, busy sparkle. Many radiants show a “crushed ice” look, where countless tiny reflections merge into a glittering texture; others show slightly larger, more distinct flashes. Both are legitimate styles. A well-cut radiant should not show a large dark zone in the centre.",
    ],
    props: [
      "Square radiants usually measure about 1.00–1.05; rectangular ones commonly 1.20–1.35, with some cut longer. Typical tables are around 61–69% and depths around 61–67%; rectangular stones may run a little deeper. The table here gives guidelines only — two radiants with similar numbers can look quite different.",
    ],
    colour: [
      "The deep, many-faceted pavilion intensifies colour. That is a gift for fancy yellow and other coloured diamonds, and a reason for care with colourless ones: a radiant may show warmth sooner than a round of the same grade. Clarity is forgiving — the busy pattern hides small inclusions well, which often makes SI1 clarity an excellent value if the stone is checked for clean areas under the table.",
    ],
    bowtie: [
      "Rectangular radiants can show a faint bow-tie across the middle, as other elongated brilliants do. It is usually less pronounced than in ovals or pears, because the dense faceting spreads light more evenly.",
    ],
    size: [
      "A one-carat radiant measures roughly 6.5 × 5.2 mm in a rectangular stone, or about 5.5–5.8 mm square. Its face-up area is close to a round’s; deeper radiants look smaller for their weight.",
    ],
    settings: [
      "Four prongs at the corners, a bezel, a halo — which softens the outline — or a three-stone ring with trapezoids or half-moons. Because the corners are cut, a radiant can be set with ordinary prongs where a princess would need V-shaped protection.",
    ],
    pros: ["Intense brilliance in a square or rectangular outline.", "Hides small inclusions well.", "Cut corners make it durable.", "Usually less expensive per carat than a round."],
    cons: ["Intensifies body colour, which can show warmth in colourless stones.", "Some stones are cut deep and look small for their weight.", "Crushed-ice texture is a matter of taste."],
    buy: [
      "Decide between square and rectangular first, then narrow by ratio.",
      "Choose colour a little more carefully than for a round if you want a white look.",
      "Check depth: very deep radiants hide weight in the pavilion.",
      "Watch for a dark centre or a strong bow-tie in rectangular stones.",
    ],
    faq: [
      ["What is the difference between a radiant and a princess cut?", "Both are square or rectangular with brilliant-style pavilions, but the radiant’s corners are cut, while the princess has sharp corners. The radiant comes in elongated shapes more often."],
      ["What is the difference between a radiant and an emerald cut?", "They share the cut-corner outline. The emerald cut has long step facets and a calm hall-of-mirrors look; the radiant has many small brilliant facets and sparkles."],
      ["What does crushed ice mean?", "A texture of countless tiny reflections, common in radiants and some cushions. It is a style rather than a flaw; some people love it, others prefer larger, distinct flashes."],
      ["Is a radiant good for coloured diamonds?", "Yes. Its faceting tends to deepen body colour, which is why many fancy yellow diamonds are cut as radiants."],
    ],
  },
  he: {
    title: "יהלום רדיאנט: ברק של בריליאנט עם פינות קטומות | SILAVU",
    desc: "ליטוש הרדיאנט בהסבר מלא: קו מתאר עם פינות קטומות ופאות בריליאנט, יחסים ריבועיים ומלבניים, נצנוץ „קרח כתוש“, צבע, גודל לקראט ושיבוצים.",
    h1: "ליטוש הרדיאנט",
    line: "קו המתאר של אמרלד, האש של בריליאנט.",
    answer: "לרדיאנט יש קו המתאר הקטום של אמרלד והפאות החיות של בריליאנט. הוא מנצנץ בעוצמה, לא פעם במרקם עדין של „קרח כתוש“, מסתיר היטב הכללות קטנות, והפינות הקטומות הופכות אותו לעמיד. הוא מגיע ריבועי (כ־1.00–1.05) או מלבני (בדרך כלל כ־1.20–1.35).",
    history: [
      "יהלומים ריבועיים ומלבניים לוטשו במשך שנים במדרגות, שנראו שקטות אבל חסרו נצנוץ. ב־1977 הציג המלטש הנרי גרוסברד ליטוש בריליאנט מותאם לקו המתאר המלבני: הרדיאנט. זה היה הליטוש הראשון שהחיל פאות בריליאנט גם על הכתר וגם על הפביליון של מלבן קטום פינות, ובתוך דור אחד הוא הפך לקלאסיקה מודרנית.",
      "הרדיאנט ענה על רצון מעשי לא פחות מאשר אסתטי — הקווים הנקיים של אמרלד עם האור של עגול. הוא גם הפך לאהוב במיוחד ביהלומים צבעוניים, כי הפאות שלו נוטות לרכז ולהעמיק את הצבע.",
    ],
    facets: [
      "לרדיאנטים יש בדרך כלל כ־62 עד 70 פאות. הפביליון מלוטש בסגנון בריליאנט, עם פאות קטנות רבות שיורדות לעבר הקולט ומפרקות את האור להשתקפויות קטנות רבות. תוכניות הפאות משתנות ממלטש למלטש; במודל שלמעלה הכתר מוצג בשורות מדרגה מעל פביליון בריליאנט, אחת מכמה תוכניות מקובלות — ברדיאנטים רבים גם הכתר מלוטש בסגנון בריליאנט.",
      "הפינות הקטומות הן חלק מהתכנון: הן מסירות את הקצוות החדים והפגיעים של המלבן ונותנות לשיבוץ ארבע צלעות קצרות לאחוז בהן.",
    ],
    look: [
      "צפו לנצנוץ בהיר ועשיר. ברדיאנטים רבים יש מראה של „קרח כתוש“, שבו אינספור השתקפויות זעירות מתמזגות למרקם נוצץ; באחרים ההבזקים מעט גדולים ומובחנים יותר. שני הסגנונות לגיטימיים. ברדיאנט מלוטש היטב לא אמור להופיע אזור כהה גדול במרכז.",
    ],
    props: [
      "רדיאנטים ריבועיים הם בדרך כלל ביחס של כ־1.00–1.05; מלבניים לרוב 1.20–1.35, ויש שמלוטשים ארוכים יותר. שולחן טיפוסי הוא כ־61–69% ועומק כ־61–67%; אבנים מלבניות עשויות להיות מעט עמוקות יותר. הטבלה כאן נותנת קווים מנחים בלבד — שני רדיאנטים עם מספרים דומים יכולים להיראות שונים מאוד.",
    ],
    colour: [
      "הפביליון העמוק ורב הפאות מעמיק את הצבע. זו מתנה ליהלומים צהובים ולצבעוניים אחרים, וסיבה לזהירות ביהלומים חסרי צבע: רדיאנט עשוי להראות חמימות מוקדם יותר מעגול באותו דירוג. בניקיון הוא סלחני — הדפוס העשיר מסתיר היטב הכללות קטנות, ולכן SI1 הוא לא פעם בחירה משתלמת, אם בודקים שהאזור מתחת לשולחן נקי.",
    ],
    bowtie: [
      "רדיאנטים מלבניים עשויים להראות פפיון קל לרוחב האמצע, כמו בריליאנטים מוארכים אחרים. בדרך כלל הוא פחות בולט מאשר באובלים או בטיפות, כי הפאות הצפופות מפזרות את האור באופן אחיד יותר.",
    ],
    size: [
      "רדיאנט מלבני במשקל קראט אחד הוא בערך 6.5 × 5.2 מ״מ, וריבועי — כ־5.5–5.8 מ״מ. שטח הפנים שלו קרוב לזה של עגול; רדיאנטים עמוקים נראים קטנים ממשקלם.",
    ],
    settings: [
      "ארבע שיניים בפינות, מסגרת, הילה — שמרככת את קו המתאר — או טבעת שלוש אבנים עם טרפזים או חצאי ירח. מכיוון שהפינות קטומות, אפשר לשבץ רדיאנט בשיניים רגילות, במקום שבו פרינסס היה צריך הגנה בצורת V.",
    ],
    pros: ["ברק עז בקו מתאר ריבועי או מלבני.", "מסתיר היטב הכללות קטנות.", "פינות קטומות הופכות אותו לעמיד.", "בדרך כלל זול יותר לקראט מעגול."],
    cons: ["מעמיק את גוון האבן, וכך עלול להראות חמימות ביהלום חסר צבע.", "חלק מהאבנים מלוטשות עמוק ונראות קטנות ממשקלן.", "מרקם הקרח הכתוש הוא עניין של טעם."],
    buy: [
      "החליטו קודם בין ריבועי למלבני, ואז צמצמו לפי היחס.",
      "בחרו צבע בקפידה מעט רבה יותר מאשר בעגול, אם אתם רוצים מראה לבן.",
      "בדקו את העומק: רדיאנטים עמוקים מאוד מסתירים משקל בפביליון.",
      "שימו לב למרכז כהה או לפפיון חזק באבנים מלבניות.",
    ],
    faq: [
      ["מה ההבדל בין רדיאנט לפרינסס?", "שניהם ריבועיים או מלבניים עם פביליון בסגנון בריליאנט, אבל לרדיאנט פינות קטומות ולפרינסס פינות חדות. הרדיאנט מגיע לעיתים קרובות יותר בצורות מוארכות."],
      ["מה ההבדל בין רדיאנט לאמרלד?", "הם חולקים את קו המתאר הקטום. לאמרלד פאות מדרגה ארוכות ומראה שקט של היכל מראות; לרדיאנט פאות בריליאנט קטנות ורבות, והוא מנצנץ."],
      ["מה פירוש „קרח כתוש“?", "מרקם של אינספור השתקפויות זעירות, נפוץ ברדיאנטים ובחלק מהקושנים. זה סגנון ולא פגם; יש שאוהבים אותו ויש שמעדיפים הבזקים גדולים ומובחנים."],
      ["האם רדיאנט מתאים ליהלומים צבעוניים?", "כן. הפאות שלו נוטות להעמיק את הצבע, ולכן יהלומים צהובים רבים מלוטשים כרדיאנט."],
    ],
  },
};

SD.cushion = {
  n: { facets: "58–64", lwT: "1.00–1.08 · 1.15–1.25", lwDraw: [1.0, 1.05, 1.2], lwBase: 1.05, table: "56–68%", depth: "61–68%", extra: [], area: 28, rel: 88, bow: "some" },
  en: {
    title: "Cushion Cut Diamonds: Antique Soul, Modern Fire | SILAVU",
    desc: "The cushion cut explained: from the old mine cut to today’s brilliant and crushed-ice styles, ratios, colour and clarity, why it faces up smaller, and settings.",
    h1: "The Cushion Cut",
    line: "Soft corners, broad flashes, a long history.",
    answer: "A cushion is a square or slightly rectangular diamond with rounded corners and gently curved sides, cut in brilliant style. It descends from the old mine cut of the eighteenth and nineteenth centuries and has a soft, romantic look with strong fire. Cushions are often cut deep, so they can face up smaller than other shapes of the same weight.",
    history: [
      "The cushion is one of the oldest diamond shapes still cut. Its ancestor, the old mine cut, was the dominant style from the eighteenth century until the early twentieth: squarish with softly rounded corners, a high crown, a small table and an open culet, shaped by hand to follow the crystal. Candlelight favoured its broad facets, which threw strong flashes of colour.",
      "As round brilliants took over in the twentieth century, cushions fell out of fashion, then returned with modern faceting. Today’s cushion keeps the pillow-like outline but uses brilliant pavilions — in two broad styles, the classic cushion brilliant and the “modified” cushion with extra facets.",
    ],
    facets: [
      "A cushion brilliant has about 58 facets, with fairly large pavilion mains that give broad, distinct flashes. A modified cushion adds a row of facets on the pavilion, often around 64 in total, which produces a finer “crushed ice” sparkle. GIA notes that the larger-faceted style tends to emphasise clarity, while the crushed-ice style is busier and more glittering.",
      "The curved sides and rounded corners change angle continuously around the stone, so a cushion’s light pattern is less regular than a round’s — part of its charm.",
    ],
    look: [
      "Cushions often show more fire than brightness: large, colourful flashes against darker areas, especially in classic cushion brilliants. Under a spotlight they can look spectacular; in diffused light they look soft and glowing. The modern “crushed ice” cushion looks more uniform and glittery. Move the light in the viewer above to see the broad flashes pass.",
    ],
    props: [
      "Square cushions usually measure about 1.00–1.08; rectangular ones commonly about 1.15–1.25, with some longer. Typical tables run about 56–68% and depths about 61–68%. Because the cushion has no standard design, proportions vary more than for other shapes; the look of each stone matters more than the numbers.",
    ],
    colour: [
      "Cushions can show body colour, particularly in the corners, and their deep pavilions can intensify it. Choose colour with the metal in mind: a slightly warm cushion can look beautiful in yellow gold, which flatters its antique character. Large-faceted cushions show clarity more readily than crushed-ice ones; in either case, check the centre for inclusions.",
    ],
    bowtie: [
      "Elongated cushions can show a bow-tie across the middle, as other elongated brilliants do. Square cushions rarely show one clearly.",
    ],
    size: [
      "A one-carat square cushion measures about 5.5–5.8 mm. Because cushions are often cut deep, their face-up area at the same weight is usually around 10–15% smaller than a round’s. GIA makes the same point: deeper proportions can make a cushion look smaller than other shapes of the same weight.",
    ],
    settings: [
      "The cushion is at home in halo settings, which its softness suits perfectly, and in antique-inspired designs with milgrain and engraving. Four-prong solitaires, double-prong settings and three-stone rings with smaller cushions or pears are also classic.",
    ],
    pros: ["Romantic, antique character with strong fire.", "Rounded corners resist chipping.", "Usually less expensive per carat than a round.", "Comes in two distinct styles, to suit different tastes."],
    cons: ["Often faces up smaller than its weight suggests.", "Can show colour, especially in the corners.", "Proportions vary widely; quality differs a great deal between stones."],
    buy: [
      "Decide between classic cushion brilliant and crushed-ice styles by eye; photographs alone can mislead.",
      "Compare face-up dimensions, not only weight: a shallower cushion can look noticeably larger.",
      "Look for an even outline with balanced curves and corners.",
      "Check the centre for a dark zone or an obvious inclusion.",
    ],
    faq: [
      ["What is the difference between a cushion and a cushion modified brilliant?", "A cushion brilliant has larger facets and gives broad, distinct flashes; a modified cushion adds an extra row of pavilion facets for a busier “crushed ice” sparkle."],
      ["Why does a cushion look smaller than a round of the same carat?", "Many cushions are cut deep, so more weight sits in the pavilion, below the girdle, where it cannot be seen from above."],
      ["Is a cushion an antique cut?", "Its ancestor, the old mine cut, was the main diamond style of the eighteenth and nineteenth centuries. Today’s cushion is a modern brilliant in that historic outline."],
      ["Do cushion diamonds sparkle?", "Yes — often with stronger fire than brightness, in large colourful flashes. Crushed-ice cushions glitter more evenly."],
    ],
  },
  he: {
    title: "יהלום קושן: נשמה עתיקה ואש מודרנית, מדריך מלא | SILAVU",
    desc: "ליטוש הקושן בהסבר מלא: מליטוש ה־Old Mine ועד סגנונות הבריליאנט והקרח הכתוש, יחסים, צבע וניקיון, למה הוא נראה קטן יותר ואילו שיבוצים מתאימים.",
    h1: "ליטוש הקושן",
    line: "פינות רכות, הבזקים רחבים, היסטוריה ארוכה.",
    answer: "קושן הוא יהלום ריבועי או מלבני מעט, עם פינות מעוגלות וצלעות מקומרות בעדינות, בליטוש בריליאנט. הוא צאצא של ליטוש ה־Old Mine מן המאות ה־18 וה־19, ומראהו רך ורומנטי עם הרבה אש. קושנים מלוטשים לרוב עמוק, ולכן עשויים להיראות קטנים יותר מצורות אחרות באותו משקל.",
    history: [
      "הקושן הוא מן הצורות הוותיקות ביותר שעדיין מלוטשות. אבי אבותיו, ליטוש ה־Old Mine, היה הסגנון השולט מן המאה ה־18 ועד תחילת המאה ה־20: כמעט ריבועי עם פינות מעוגלות ברכות, כתר גבוה, שולחן קטן וקולט פתוח, מעוצב ביד לפי הגביש. אור הנרות החמיא לפאות הרחבות שלו, שהטילו הבזקי צבע חזקים.",
      "כשהבריליאנט העגול השתלט במאה ה־20, הקושן יצא מהאופנה, ואז חזר עם פאות מודרניות. הקושן של היום שומר על קו המתאר דמוי הכרית אבל משתמש בפביליון בריליאנט — בשני סגנונות עיקריים: הקושן בריליאנט הקלאסי והקושן ה„מותאם“ עם פאות נוספות.",
    ],
    facets: [
      "לקושן בריליאנט יש כ־58 פאות, עם פאות ראשיות גדולות יחסית בפביליון שמעניקות הבזקים רחבים ומובחנים. קושן מותאם מוסיף שורת פאות בפביליון, לרוב כ־64 בסך הכול, ויוצר נצנוץ עדין של „קרח כתוש“. GIA מציין שהסגנון בעל הפאות הגדולות נוטה להדגיש את הניקיון, ואילו סגנון הקרח הכתוש עשיר ונוצץ יותר.",
      "הצלעות המקומרות והפינות המעוגלות משנות את הזווית ברציפות סביב האבן, ולכן דפוס האור של הקושן פחות סדיר משל העגול — וזה חלק מהקסם שלו.",
    ],
    look: [
      "קושנים מראים לעיתים קרובות יותר אש מברק: הבזקים גדולים וצבעוניים על רקע אזורים כהים יותר, במיוחד בקושן בריליאנט קלאסי. תחת זרקור הם נראים מרהיבים; באור מפוזר — רכים וזוהרים. הקושן המודרני בסגנון קרח כתוש נראה אחיד ונוצץ יותר. הזיזו את האור בתצוגה למעלה וצפו בהבזקים הרחבים חולפים.",
    ],
    props: [
      "קושנים ריבועיים הם בדרך כלל ביחס של כ־1.00–1.08; מלבניים לרוב כ־1.15–1.25, ויש ארוכים יותר. שולחן טיפוסי הוא כ־56–68% ועומק כ־61–68%. מכיוון שאין לקושן תכנון סטנדרטי, הפרופורציות משתנות יותר מאשר בצורות אחרות; המראה של כל אבן חשוב יותר מהמספרים.",
    ],
    colour: [
      "קושנים עשויים להראות גוון, במיוחד בפינות, והפביליון העמוק עלול להעמיק אותו. בחרו צבע לפי המתכת: קושן מעט חמים יכול להיראות נפלא בזהב צהוב, שמחמיא לאופי העתיק שלו. קושנים בעלי פאות גדולות מראים את הניקיון בקלות רבה יותר מקושני קרח כתוש; בשני המקרים, בדקו את המרכז.",
    ],
    bowtie: [
      "קושנים מוארכים עשויים להראות פפיון לרוחב האמצע, כמו בריליאנטים מוארכים אחרים. בקושנים ריבועיים הוא כמעט אינו בולט.",
    ],
    size: [
      "קושן ריבועי במשקל קראט אחד הוא כ־5.5–5.8 מ״מ. מכיוון שקושנים מלוטשים לרוב עמוק, שטח הפנים שלהם באותו משקל קטן בדרך כלל בכ־10–15% משל עגול. גם GIA מציין שפרופורציות עמוקות עלולות לגרום לקושן להיראות קטן מצורות אחרות באותו משקל.",
    ],
    settings: [
      "הקושן מרגיש בבית בשיבוצי הילה, שמתאימים לרכות שלו באופן מושלם, ובעיצובים בהשראה עתיקה עם מילגריין וחריטה. גם סוליטר בארבע שיניים, שיניים כפולות וטבעת שלוש אבנים עם קושנים או טיפות קטנים הם קלאסיקה.",
    ],
    pros: ["אופי רומנטי ועתיק עם הרבה אש.", "פינות מעוגלות עמידות בפני סדקים.", "בדרך כלל זול יותר לקראט מעגול.", "מגיע בשני סגנונות שונים, לטעמים שונים."],
    cons: ["לעיתים קרובות נראה קטן ממשקלו.", "עשוי להראות גוון, במיוחד בפינות.", "הפרופורציות משתנות מאוד; ההבדלים באיכות בין אבנים גדולים."],
    buy: [
      "החליטו בין קושן בריליאנט קלאסי לבין קרח כתוש לפי העין; תמונות לבדן עלולות להטעות.",
      "השוו מידות פנים ולא רק משקל: קושן רדוד יותר יכול להיראות גדול יותר באופן ניכר.",
      "חפשו קו מתאר אחיד עם קימורים ופינות מאוזנים.",
      "בדקו שאין במרכז אזור כהה או הכללה בולטת.",
    ],
    faq: [
      ["מה ההבדל בין קושן לקושן מותאם (Modified)?", "לקושן בריליאנט פאות גדולות יותר והבזקים רחבים ומובחנים; קושן מותאם מוסיף שורת פאות בפביליון לנצנוץ עשיר יותר של „קרח כתוש“."],
      ["למה קושן נראה קטן יותר מעגול באותו משקל?", "קושנים רבים מלוטשים עמוק, כך שיותר משקל יושב בפביליון, מתחת לחגורה, שם אי אפשר לראות אותו מלמעלה."],
      ["האם קושן הוא ליטוש עתיק?", "אבי אבותיו, ליטוש ה־Old Mine, היה סגנון היהלום המרכזי במאות ה־18 וה־19. הקושן של היום הוא בריליאנט מודרני בקו המתאר ההיסטורי הזה."],
      ["האם יהלומי קושן מנצנצים?", "כן — לעיתים קרובות עם יותר אש מברק, בהבזקים גדולים וצבעוניים. קושני קרח כתוש נוצצים באופן אחיד יותר."],
    ],
  },
};

SD.princess = {
  n: { facets: "50–76", lwT: "1.00–1.05", lwDraw: null, lwBase: 1, table: "64–75%", depth: "68–75%", extra: [], area: 30, rel: 94, bow: "no" },
  en: {
    title: "Princess Cut Diamonds: Square Brilliance Explained | SILAVU",
    desc: "The princess cut explained: a square brilliant with chevron pavilion facets, how it handles light, why its corners need protecting, its size per carat and settings.",
    h1: "The Princess Cut",
    line: "A square brilliant with sharp, clean corners.",
    answer: "The princess is a square diamond with sharp corners and a brilliant-style pavilion of chevron facets that forms a striking X face-up. It is the most popular square shape, sparkles strongly, and usually costs less per carat than a round. Its deep pavilion makes it face up a little smaller for its weight, and its points need a protective setting.",
    history: [
      "For centuries, square diamonds were step cut and looked calm rather than brilliant. Experiments with square brilliants in the 1960s, such as the “profile” cut, led to the princess cut of around 1980. Accounts of its exact date differ by a year or two — GIA’s own articles give 1979, 1981 and “the 1980s” — but its rise was swift: by the 1990s it was the favourite square shape for engagement rings.",
      "Its success was also economic. A princess uses the shape of a natural diamond crystal efficiently: two princess cuts can often be sawn from one octahedral crystal with relatively little loss, which helps keep its price per carat lower than a round’s.",
    ],
    facets: [
      "Princess cuts vary from about 50 to 76 facets. The crown may carry brilliant-style or stepped facets; the pavilion carries chevron-shaped facets in rows, pointing towards the centre, and four long corner mains that form the X. The more chevrons, the finer and busier the sparkle.",
      "The pavilion is deep — necessarily so, because the corners lie far from the centre and need steep angles to return light. That depth gives strong brilliance but places more weight below the girdle.",
    ],
    look: [
      "A princess looks crisp, modern and bright, with an X of light and dark radiating from the centre to the corners and lively, broken sparkle between. A well-cut stone keeps that pattern balanced on all four sides; a poorly cut one shows dark corners or a washed-out centre.",
    ],
    props: [
      "A square princess measures about 1.00–1.05; anything beyond about 1.05 begins to look rectangular. Tables of about 64–75% and depths of about 68–75% are typical. Because the princess has no GIA cut grade, the visual balance of the X pattern and the evenness of the corners are the best guides.",
    ],
    colour: [
      "The brilliant faceting hides colour fairly well, though colour can gather in the corners. Clarity is forgiving: inclusions near the corners can often be hidden under the prongs that protect them — but an inclusion that reaches a corner can weaken it, so look at where inclusions sit, not only how many there are.",
    ],
    bowtie: [],
    size: [
      "A one-carat princess measures about 5.5 mm square. Its face-up area is roughly 5–10% smaller than a round’s of the same weight, because of its deep pavilion — though its corners make it span a longer diagonal.",
    ],
    settings: [
      "The corners need protection: V-shaped prongs, claw prongs over each corner, or a bezel. Princess cuts are classic in solitaires, three-stone rings, channel-set bands (where their straight sides sit edge to edge) and stud earrings.",
    ],
    pros: ["Strong brilliance in a crisp square outline.", "Usually less expensive per carat than a round.", "Hides small inclusions, especially near the corners.", "Sits neatly side by side in channel settings."],
    cons: ["Sharp corners are vulnerable to chipping.", "Deep pavilion: faces up a little smaller per carat.", "Quality varies widely; no GIA cut grade."],
    buy: [
      "Insist on a setting that protects all four corners.",
      "Check that the X pattern is centred and the corners equally bright.",
      "Avoid inclusions that reach the corners, which can weaken them.",
      "Compare face-up dimensions; two one-carat princesses can differ by several tenths of a millimetre.",
    ],
    faq: [
      ["Is a princess cut a brilliant cut?", "Yes — it is usually described as a square modified brilliant, with chevron facets on the pavilion rather than a round’s kites."],
      ["Do princess cut diamonds chip easily?", "Their sharp corners are their weak points. In a setting that covers the corners — V-prongs or a bezel — a princess is perfectly suitable for daily wear."],
      ["Why are princess cuts cheaper than round diamonds?", "The shape uses a natural diamond crystal more efficiently, so less weight is lost in cutting, and demand is lower than for rounds."],
      ["What is the difference between princess and Asscher?", "Both are square. The princess has sharp corners and brilliant sparkle; the Asscher has cut corners and step facets with a hall-of-mirrors look."],
    ],
  },
  he: {
    title: "יהלום פרינסס: הברק הריבועי בהסבר מלא | SILAVU",
    desc: "ליטוש הפרינסס בהסבר מלא: בריליאנט ריבועי מותאם עם פאות שברון בפביליון, איך הוא מתנהג באור, למה הפינות צריכות הגנה, גודל לקראט ושיבוצים.",
    h1: "ליטוש הפרינסס",
    line: "בריליאנט ריבועי עם פינות חדות ונקיות.",
    answer: "הפרינסס הוא יהלום ריבועי עם פינות חדות ופביליון בסגנון בריליאנט עשוי פאות שברון, שיוצר X בולט במבט מלמעלה. זו הצורה הריבועית הפופולרית ביותר, היא מנצנצת בעוצמה ובדרך כלל עולה פחות לקראט מעגול. הפביליון העמוק גורם לה להיראות מעט קטנה ממשקלה, והפינות צריכות שיבוץ מגן.",
    history: [
      "במשך מאות שנים יהלומים ריבועיים לוטשו במדרגות ונראו שקטים ולא בוהקים. ניסיונות בבריליאנטים ריבועיים בשנות ה־60, כמו ליטוש ה־Profile, הובילו לליטוש הפרינסס בסביבות 1980. התאריך המדויק שנוי במחלוקת בשנה או שנתיים — במאמרים של GIA עצמו מופיעים 1979, 1981 ו„שנות ה־80“ — אבל העלייה שלו הייתה מהירה: בשנות ה־90 הוא כבר היה הצורה הריבועית האהובה לטבעות אירוסין.",
      "ההצלחה הייתה גם כלכלית. הפרינסס מנצל ביעילות את צורת הגביש הטבעי: מגביש אוקטהדרלי אחד אפשר לא פעם לנסר שני פרינסס באובדן קטן יחסית, וזה עוזר לשמור על מחיר נמוך יותר לקראט מאשר בעגול.",
    ],
    facets: [
      "בליטושי פרינסס יש כ־50 עד 76 פאות. בכתר יכולות להיות פאות בסגנון בריליאנט או מדרגות; בפביליון — שורות של פאות שברון המצביעות אל המרכז, וארבע פאות ראשיות ארוכות בפינות שיוצרות את ה־X. ככל שיש יותר שברונים, הנצנוץ עדין ועשיר יותר.",
      "הפביליון עמוק — ובהכרח, כי הפינות רחוקות מהמרכז וזקוקות לזוויות תלולות כדי להחזיר אור. העומק הזה נותן ברק חזק, אבל מניח יותר משקל מתחת לחגורה.",
    ],
    look: [
      "פרינסס נראה חד, מודרני ובוהק, עם X של אור וצל שיוצא מן המרכז אל הפינות ונצנוץ שבור וחי ביניהם. באבן מלוטשת היטב הדפוס מאוזן בכל ארבע הצלעות; באבן מלוטשת רע הפינות כהות או המרכז דהוי.",
    ],
    props: [
      "פרינסס ריבועי הוא ביחס של כ־1.00–1.05; מעבר ל־1.05 בערך הוא מתחיל להיראות מלבני. שולחן של כ־64–75% ועומק של כ־68–75% הם טיפוסיים. מכיוון שאין לפרינסס דירוג ליטוש של GIA, האיזון החזותי של ה־X ואחידות הפינות הם המדריך הטוב ביותר.",
    ],
    colour: [
      "פאות הבריליאנט מסתירות גוון די היטב, אף שהצבע יכול להתרכז בפינות. בניקיון הוא סלחני: הכללות ליד הפינות מוסתרות לא פעם מתחת לשיניים שמגינות עליהן — אבל הכללה שמגיעה עד הפינה עלולה להחליש אותה, ולכן חשוב לבדוק היכן ההכללות יושבות, לא רק כמה יש.",
    ],
    bowtie: [],
    size: [
      "פרינסס במשקל קראט אחד הוא כ־5.5 מ״מ על 5.5 מ״מ. שטח הפנים שלו קטן בכ־5–10% משל עגול באותו משקל, בגלל הפביליון העמוק — אף שהפינות פורשות אותו על אלכסון ארוך יותר.",
    ],
    settings: [
      "הפינות צריכות הגנה: שיניים בצורת V, שיניים שעוטפות כל פינה, או מסגרת. פרינסס הוא קלאסיקה בסוליטר, בטבעת שלוש אבנים, בטבעות בשיבוץ תעלה (שם הצלעות הישרות יושבות זו לצד זו) ובעגילים צמודים.",
    ],
    pros: ["ברק חזק בקו מתאר ריבועי חד.", "בדרך כלל זול יותר לקראט מעגול.", "מסתיר הכללות קטנות, במיוחד ליד הפינות.", "יושב מסודר זה לצד זה בשיבוצי תעלה."],
    cons: ["פינות חדות פגיעות לסדקים.", "פביליון עמוק: נראה מעט קטן יותר לכל קראט.", "האיכות משתנה מאוד; אין דירוג ליטוש של GIA."],
    buy: [
      "התעקשו על שיבוץ שמגן על כל ארבע הפינות.",
      "ודאו שה־X ממורכז ושכל הפינות בוהקות באותה מידה.",
      "הימנעו מהכללות שמגיעות לפינות ועלולות להחליש אותן.",
      "השוו מידות פנים; בין שני פרינסס של קראט אחד יכול להיות הבדל של כמה עשיריות מילימטר.",
    ],
    faq: [
      ["האם פרינסס הוא ליטוש בריליאנט?", "כן — בדרך כלל הוא מתואר כבריליאנט ריבועי מותאם, עם פאות שברון בפביליון במקום פאות העפיפון של העגול."],
      ["האם יהלומי פרינסס נסדקים בקלות?", "הפינות החדות הן נקודות התורפה שלהם. בשיבוץ שמכסה את הפינות — שיני V או מסגרת — פרינסס מתאים לחלוטין לענידה יומיומית."],
      ["למה פרינסס זול יותר מיהלום עגול?", "הצורה מנצלת את הגביש הטבעי ביעילות רבה יותר, כך שפחות משקל הולך לאיבוד בליטוש, והביקוש לה נמוך מזה של העגול."],
      ["מה ההבדל בין פרינסס לאשר?", "שניהם ריבועיים. לפרינסס פינות חדות ונצנוץ בריליאנט; לאשר פינות קטומות ופאות מדרגה עם מראה של היכל מראות."],
    ],
  },
};

SD.pear = {
  n: { facets: "56–58", lwT: "1.45–1.75", lwDraw: [1.45, 1.6, 1.75], lwBase: 1.6, table: "53–63%", depth: "58–64%", extra: [], area: 30, rel: 93, bow: "yes" },
  en: {
    title: "Pear Shaped Diamonds: Ratio, Symmetry, Settings | SILAVU",
    desc: "Pear shaped diamonds explained: a brilliant teardrop with a rounded end and a point, the 1.45–1.75 ratio, bow-tie, symmetry checks, size per carat and settings.",
    h1: "The Pear Shape",
    line: "A teardrop: one rounded end, one point.",
    answer: "A pear is a brilliant-cut diamond shaped like a teardrop, rounded at one end and pointed at the other. It combines the sparkle of a round with the elongating effect of a marquise. Most pears fall between about 1.45 and 1.75 in length-to-width ratio; symmetry, a soft bow-tie and a protected point matter most.",
    history: [
      "Pear-shaped diamonds trace their history to the fifteenth century. The Flemish cutter Lodewyk van Berquem of Bruges is traditionally credited with refining diamond polishing and with early pear shapes, though records from that time are thin. Brilliant-style faceting came to the pear in the eighteenth century.",
      "Some of history’s most famous diamonds are pears, and the shape has long been favoured for pendants and drop earrings, where it hangs like a drop of light. In rings it has become a confident, individual alternative to the oval.",
    ],
    facets: [
      "Most pears carry about 56–58 facets in a modified brilliant pattern. GIA’s research found that pears typically have seven or eight bezel facets and anywhere from three to nine pavilion mains — a sign of how much the faceting can vary between cutters.",
      "A pear is really two designs in one: a half-round at one end and a tapering point at the other. Light must be managed differently at each, which is why proportions and symmetry are especially important for this shape.",
    ],
    look: [
      "A fine pear sparkles evenly from the rounded end to the point, with rounded, full “shoulders” and a point that lines up with the centre of the rounded end. The point is worn towards the fingertips in a ring, which lengthens the hand.",
    ],
    props: [
      "Ratios of about 1.45–1.75 are the common range; around 1.55–1.65 gives the classic teardrop. GIA’s research found pears designed from about 1.3 to 1.8, so the range is wide and personal. Look at the outline as much as the number: avoid flat, high shoulders, a bulging belly or a point that leans to one side.",
    ],
    colour: [
      "Colour tends to gather at the point, so a pear may show warmth there before anywhere else. Many buyers choose one colour grade higher than they would for a round if a white look matters. The brilliant faceting hides small inclusions well; an inclusion near the point is best avoided, because the point is the stone’s most vulnerable area.",
    ],
    bowtie: [
      "Like ovals and marquises, most pears show some bow-tie across the widest part. A faint, shifting one adds contrast; a dark band that stays fixed as the stone moves weakens it. Judge it in motion, at a normal viewing distance.",
    ],
    size: [
      "A one-carat pear measures roughly 8.0–8.5 × 5.3–5.5 mm. Its face-up area is close to a round’s — sometimes a little smaller — but its length makes it look larger on the finger.",
    ],
    settings: [
      "The point needs protection: a V-shaped prong or a bezel. Five-prong solitaires (one at the point) and halos are classic; three-stone rings often pair a pear with smaller pears or rounds. In pendants and drop earrings it is perhaps the most natural shape of all.",
    ],
    pros: ["Elongates the finger and looks generous per carat.", "Brilliant sparkle in a distinctive, personal outline.", "Usually less expensive per carat than a round.", "Ideal for pendants and drop earrings."],
    cons: ["The point is vulnerable and needs a protective setting.", "Bow-tie is common.", "Symmetry problems are easy to see."],
    buy: [
      "Check that the point aligns with the centre of the rounded end.",
      "Look for full, even shoulders and a smooth outline.",
      "Watch the bow-tie in motion; avoid a fixed dark band.",
      "Prefer a setting with a V-prong or bezel at the point.",
    ],
    faq: [
      ["Which way should a pear diamond point?", "In a ring, usually towards the fingertips, which lengthens the hand. Point-up, angled and east–west settings are also worn; it is a matter of style."],
      ["What is a good ratio for a pear shaped diamond?", "About 1.45–1.75, with 1.55–1.65 a classic middle. GIA’s research found pears designed from about 1.3 to 1.8, so taste decides."],
      ["Do pear diamonds have a bow-tie?", "Most show some across the widest part. Well-cut pears keep it light and shifting."],
      ["Are pear shaped diamonds durable?", "The rounded end is robust; the point should be protected by a V-prong or a bezel."],
    ],
  },
  he: {
    title: "יהלום בצורת טיפה: יחס, סימטריה ושיבוץ | SILAVU",
    desc: "יהלום טיפה בהסבר מלא: בריליאנט בצורת דמעה עם קצה מעוגל וחוד, היחס 1.45–1.75, אפקט הפפיון, בדיקות סימטריה, גודל לקראט ושיבוצים מתאימים.",
    h1: "צורת הטיפה",
    line: "דמעה: קצה אחד מעוגל, קצה אחד מחודד.",
    answer: "יהלום טיפה (Pear) הוא בריליאנט בצורת דמעה, מעוגל בקצה אחד ומחודד בשני. הוא משלב את הנצנוץ של העגול עם האפקט המאריך של המרקיזה. רוב הטיפות ביחס אורך לרוחב של כ־1.45 עד 1.75; הסימטריה, פפיון רך וחוד מוגן הם החשובים ביותר.",
    history: [
      "ההיסטוריה של יהלומי הטיפה מגיעה עד המאה ה־15. למלטש הפלמי לודוויק ואן ברקם מברוז' מיוחסים, לפי המסורת, שכלול ליטוש היהלומים וטיפות מוקדמות, אף שהתיעוד מאותה תקופה דל. פאות בסגנון בריליאנט הגיעו לטיפה במאה ה־18.",
      "כמה מן היהלומים המפורסמים בהיסטוריה הם טיפות, והצורה אהובה מזמן בתליונים ובעגילים תלויים, שם היא נתלית כמו טיפת אור. בטבעות היא הפכה לחלופה בטוחה בעצמה ואישית לאובל.",
    ],
    facets: [
      "לרוב הטיפות כ־56–58 פאות בדפוס בריליאנט מותאם. המחקר של GIA מצא שלטיפות יש בדרך כלל שבע או שמונה פאות בזל ובין שלוש לתשע פאות ראשיות בפביליון — עדות לכמה שהפאות משתנות ממלטש למלטש.",
      "טיפה היא בעצם שני תכנונים באחד: חצי עיגול בקצה אחד וחוד מתחדד בשני. צריך לנהל את האור אחרת בכל אחד מהם, ולכן הפרופורציות והסימטריה חשובות במיוחד בצורה הזו.",
    ],
    look: [
      "טיפה משובחת מנצנצת באופן אחיד מן הקצה המעוגל ועד החוד, עם „כתפיים“ מלאות ומעוגלות וחוד שמתיישר עם מרכז הקצה המעוגל. בטבעת, החוד פונה לקצות האצבעות ומאריך את כף היד.",
    ],
    props: [
      "יחס של כ־1.45–1.75 הוא הטווח הנפוץ; סביב 1.55–1.65 מתקבלת הדמעה הקלאסית. המחקר של GIA מצא טיפות שתוכננו מ־1.3 בערך ועד 1.8, כך שהטווח רחב ואישי. הסתכלו על קו המתאר לא פחות מעל המספר: הימנעו מכתפיים שטוחות וגבוהות, מבטן בולטת או מחוד שנוטה הצידה.",
    ],
    colour: [
      "הצבע נוטה להתרכז בחוד, ולכן טיפה עשויה להראות חמימות שם לפני כל מקום אחר. קונים רבים בוחרים דירוג צבע אחד גבוה יותר מאשר בעגול, אם מראה לבן חשוב להם. פאות הבריליאנט מסתירות היטב הכללות קטנות; עדיף להימנע מהכללה ליד החוד, כי שם האבן פגיעה ביותר.",
    ],
    bowtie: [
      "כמו אובלים ומרקיזות, ברוב הטיפות יש פפיון כלשהו לרוחב החלק הרחב. פפיון קל ומשתנה מוסיף ניגוד; רצועה כהה שנשארת במקומה כשהאבן זזה מחלישה אותה. שפטו אותו בתנועה, ממרחק צפייה רגיל.",
    ],
    size: [
      "טיפה במשקל קראט אחד היא בערך 8.0–8.5 × 5.3–5.5 מ״מ. שטח הפנים שלה קרוב לזה של עגול — לעיתים מעט קטן יותר — אבל האורך גורם לה להיראות גדולה יותר על האצבע.",
    ],
    settings: [
      "החוד צריך הגנה: שן בצורת V או מסגרת. סוליטר בחמש שיניים (אחת בחוד) והילה הם קלאסיקה; טבעות שלוש אבנים משלבות לרוב טיפה עם טיפות או עגולים קטנים. בתליונים ובעגילים תלויים זו אולי הצורה הטבעית ביותר.",
    ],
    pros: ["מאריכה את האצבע ונראית נדיבה לכל קראט.", "נצנוץ של בריליאנט בקו מתאר ייחודי ואישי.", "בדרך כלל זולה יותר לקראט מעגול.", "אידיאלית לתליונים ולעגילים תלויים."],
    cons: ["החוד פגיע וצריך שיבוץ מגן.", "פפיון נפוץ.", "בעיות סימטריה בולטות לעין."],
    buy: [
      "ודאו שהחוד מתיישר עם מרכז הקצה המעוגל.",
      "חפשו כתפיים מלאות ושוות וקו מתאר חלק.",
      "צפו בפפיון בתנועה; הימנעו מרצועה כהה קבועה.",
      "העדיפו שיבוץ עם שן V או מסגרת בחוד.",
    ],
    faq: [
      ["לאיזה כיוון צריך יהלום טיפה להצביע?", "בטבעת, בדרך כלל לעבר קצות האצבעות, וכך כף היד נראית ארוכה יותר. עונדים גם עם החוד כלפי מעלה, באלכסון או במזרח־מערב; זה עניין של סגנון."],
      ["מה יחס טוב ליהלום טיפה?", "כ־1.45–1.75, ואמצע קלאסי של 1.55–1.65. המחקר של GIA מצא טיפות שתוכננו מ־1.3 בערך ועד 1.8, כך שהטעם מכריע."],
      ["האם ליהלומי טיפה יש פפיון?", "ברובן יש פפיון כלשהו לרוחב החלק הרחב. בטיפות מלוטשות היטב הוא בהיר ומשתנה."],
      ["האם יהלומי טיפה עמידים?", "הקצה המעוגל חזק; את החוד כדאי להגן בשן V או במסגרת."],
    ],
  },
};

SD.marquise = {
  n: { facets: "56–58", lwT: "1.75–2.25", lwDraw: [1.75, 2.0, 2.25], lwBase: 2.0, table: "53–63%", depth: "58–63%", extra: [], area: 35, rel: 108, bow: "yes" },
  en: {
    title: "Marquise Diamonds: Ratio, Bow-Tie and Settings | SILAVU",
    desc: "The marquise explained: a boat-shaped brilliant with two points, the 1.75–2.25 ratio, bow-tie and symmetry, why it looks largest per carat, and settings.",
    h1: "The Marquise",
    line: "Two points, long curves: the most length per carat.",
    answer: "The marquise, or navette, is a long brilliant-cut diamond with curved sides and a point at each end. Of all shapes it tends to look largest for its weight, and it makes the finger look long and slim. A length-to-width ratio of about 1.75–2.25 is typical; symmetry, a soft bow-tie and well-protected points matter most.",
    history: [
      "The marquise is usually traced to eighteenth-century France. A popular story says King Louis XV commissioned a diamond shaped like the smile of his mistress, the Marquise de Pompadour; it is charming and unverified. Its other name, navette, means “little boat” in French, a plainer description of the same outline.",
      "The shape had strong revivals in the 1970s and again recently, often set east–west or in clusters and vintage-inspired designs.",
    ],
    facets: [
      "Most marquises carry about 56–58 facets in a modified brilliant pattern. As with ovals and pears, the elongated outline changes the pavilion angles along the stone, and the cutter must balance the light at the points against the light across the middle.",
    ],
    look: [
      "A fine marquise sparkles along its whole length, with points that line up exactly and curves that match on both sides. Its long outline catches the eye from a distance, which is part of why it looks larger than its weight.",
    ],
    props: [
      "Ratios of about 1.75–2.25 are the common range; 1.85–2.10 is a classic middle. GIA’s research found marquises designed across a wide span, from about 1.5 to 2.5. Very short marquises look stubby; very long ones look thin and are more fragile at the points.",
    ],
    colour: [
      "Colour gathers at the points, so a marquise may show warmth there first. Many buyers choose one colour grade higher than for a round if a white look matters. Small inclusions hide well in the brilliant faceting; avoid inclusions near the points, where the stone is most vulnerable.",
    ],
    bowtie: [
      "Almost every marquise has some bow-tie across the middle; the long outline makes it hard to avoid. A light, shifting one is acceptable and even attractive; a broad, fixed black band is not. IGI’s fancy-shape guidelines specifically consider the bow-tie for ovals and marquises.",
    ],
    size: [
      "A one-carat marquise measures about 10 × 5 mm. Its face-up area is roughly 8% larger than a round’s of the same weight, and its length — over 50% longer than a round’s diameter — makes it look larger still. GIA notes the marquise often appears larger than other shapes of the same weight.",
    ],
    settings: [
      "Protect both points with V-shaped prongs or a bezel. Six-prong settings (two V-prongs and four side claws), halos, east–west solitaires and vintage clusters all suit it; small marquises also make beautiful side stones and leaf-like patterns.",
    ],
    pros: ["Looks the largest per carat of the common shapes.", "Makes the finger look long and slender.", "Brilliant sparkle, distinctive vintage character.", "Usually less expensive per carat than a round."],
    cons: ["Two points to protect.", "Bow-tie is almost always present.", "Symmetry flaws are very visible."],
    buy: [
      "Check that the points align along the length and the curves match on both sides.",
      "Look at the bow-tie in motion; avoid fixed dark bands.",
      "Insist on V-prongs or a bezel at both points.",
      "Prefer an Excellent or Very Good symmetry grade.",
    ],
    faq: [
      ["What is a marquise diamond?", "A long brilliant-cut diamond with curved sides and two points, also called a navette (“little boat”)."],
      ["Does a marquise look bigger than a round?", "Yes. At one carat it measures about 10 × 5 mm, with a face-up area about 8% larger than a round’s and a much longer outline."],
      ["What is the best ratio for a marquise?", "About 1.75–2.25 is common; 1.85–2.10 is a classic middle. It is a guideline — taste decides."],
      ["Is a marquise suitable for everyday wear?", "Yes, when both points are protected by V-prongs or a bezel."],
    ],
  },
  he: {
    title: "יהלום מרקיזה: יחס אורך לרוחב, פפיון ושיבוצים | SILAVU",
    desc: "יהלום המרקיזה בהסבר מלא: בריליאנט בצורת סירה עם שני חודים, היחס 1.75–2.25, פפיון וסימטריה, למה הוא נראה הגדול ביותר לקראט, ושיבוצים.",
    h1: "המרקיזה",
    line: "שני חודים, קימורים ארוכים: הכי הרבה אורך לקראט.",
    answer: "המרקיזה, או נבט (Navette), היא יהלום ארוך בליטוש בריליאנט עם צלעות מקומרות וחוד בכל קצה. מכל הצורות היא נוטה להיראות הגדולה ביותר ביחס למשקלה, והיא גורמת לאצבע להיראות ארוכה ודקה. יחס של כ־1.75–2.25 הוא טיפוסי; הסימטריה, פפיון רך וחודים מוגנים היטב הם החשובים ביותר.",
    history: [
      "את המרקיזה מייחסים בדרך כלל לצרפת של המאה ה־18. סיפור אהוב מספר שהמלך לואי ה־15 הזמין יהלום בצורת חיוכה של פילגשו, המרקיזה דה פומפדור; הוא מקסים ואינו מאומת. שמה האחר, נבט, פירושו „סירה קטנה“ בצרפתית — תיאור פשוט יותר של אותו קו מתאר.",
      "הצורה חזרה בגדול בשנות ה־70 ושוב בשנים האחרונות, לעיתים קרובות בשיבוץ מזרח־מערב או באשכולות ובעיצובים בהשראת וינטג׳.",
    ],
    facets: [
      "לרוב המרקיזות כ־56–58 פאות בדפוס בריליאנט מותאם. כמו באובלים ובטיפות, קו המתאר המוארך משנה את זוויות הפביליון לאורך האבן, והמלטש צריך לאזן בין האור בחודים לבין האור לרוחב האמצע.",
    ],
    look: [
      "מרקיזה משובחת מנצנצת לכל אורכה, עם חודים שמתיישרים בדיוק וקימורים תואמים משני הצדדים. קו המתאר הארוך שלה מושך את העין גם ממרחק, וזה חלק מהסיבה שהיא נראית גדולה ממשקלה.",
    ],
    props: [
      "יחס של כ־1.75–2.25 הוא הטווח הנפוץ; 1.85–2.10 הוא אמצע קלאסי. המחקר של GIA מצא מרקיזות שתוכננו בטווח רחב, מ־1.5 בערך ועד 2.5. מרקיזות קצרות מאוד נראות גוצות; ארוכות מאוד נראות דקות ופגיעות יותר בחודים.",
    ],
    colour: [
      "הצבע מתרכז בחודים, ולכן מרקיזה עשויה להראות חמימות שם קודם. קונים רבים בוחרים דירוג צבע אחד גבוה יותר מאשר בעגול, אם מראה לבן חשוב להם. הכללות קטנות מוסתרות היטב בפאות הבריליאנט; הימנעו מהכללות ליד החודים, שם האבן פגיעה ביותר.",
    ],
    bowtie: [
      "כמעט לכל מרקיזה יש פפיון כלשהו לרוחב האמצע; קו המתאר הארוך מקשה להימנע ממנו. פפיון בהיר ומשתנה מקובל ואף יפה; רצועה שחורה רחבה וקבועה — לא. הקווים המנחים של IGI לצורות מיוחדות מתייחסים במפורש לפפיון באובלים ובמרקיזות.",
    ],
    size: [
      "מרקיזה במשקל קראט אחד היא כ־10 × 5 מ״מ. שטח הפנים שלה גדול בכ־8% משל עגול באותו משקל, והאורך שלה — יותר מפי 1.5 מקוטר העגול — גורם לה להיראות גדולה עוד יותר. גם GIA מציין שמרקיזה נראית לעיתים קרובות גדולה מצורות אחרות באותו משקל.",
    ],
    settings: [
      "הגנו על שני החודים בשיני V או במסגרת. שיבוץ בשש שיניים (שתי שיני V וארבע שיניים בצדדים), הילה, סוליטר במזרח־מערב ואשכולות וינטג׳ — כולם מתאימים לה; מרקיזות קטנות הן גם אבני צד יפהפיות ויוצרות דפוסים דמויי עלים.",
    ],
    pros: ["נראית הגדולה ביותר לכל קראט מבין הצורות הנפוצות.", "גורמת לאצבע להיראות ארוכה ודקה.", "נצנוץ של בריליאנט, אופי וינטג׳ ייחודי.", "בדרך כלל זולה יותר לקראט מעגול."],
    cons: ["שני חודים שצריך להגן עליהם.", "כמעט תמיד יש פפיון.", "פגמי סימטריה בולטים מאוד."],
    buy: [
      "ודאו שהחודים מתיישרים לאורך האבן ושהקימורים תואמים משני הצדדים.",
      "צפו בפפיון בתנועה; הימנעו מרצועות כהות קבועות.",
      "התעקשו על שיני V או מסגרת בשני החודים.",
      "העדיפו דירוג סימטריה Excellent או Very Good.",
    ],
    faq: [
      ["מהו יהלום מרקיזה?", "יהלום ארוך בליטוש בריליאנט עם צלעות מקומרות ושני חודים, הנקרא גם נבט („סירה קטנה“)."],
      ["האם מרקיזה נראית גדולה יותר מעגול?", "כן. בקראט אחד היא כ־10 × 5 מ״מ, עם שטח פנים גדול בכ־8% משל עגול וקו מתאר ארוך בהרבה."],
      ["מה היחס הטוב ביותר למרקיזה?", "כ־1.75–2.25 הוא הנפוץ; 1.85–2.10 הוא אמצע קלאסי. זה קו מנחה — הטעם מכריע."],
      ["האם מרקיזה מתאימה לענידה יומיומית?", "כן, כששני החודים מוגנים בשיני V או במסגרת."],
    ],
  },
};

SD.asscher = {
  n: { facets: "58–74", lwT: "1.00–1.05", lwDraw: null, lwBase: 1, table: "55–68%", depth: "60–70%", extra: [], area: 28, rel: 85, bow: "no" },
  en: {
    title: "Asscher Cut Diamonds: Art Deco Step Cut Guide | SILAVU",
    desc: "The Asscher cut explained: Joseph Asscher’s 1902 square step cut, its high crown and windmill pattern, clarity and colour advice, size per carat and settings.",
    h1: "The Asscher Cut",
    line: "A square step cut with an Art Deco soul.",
    answer: "The Asscher is a square step cut with large cut corners, a high crown, a small table and a deep pavilion. Face-up it shows concentric squares and a windmill-like X — a hall of mirrors in a square. Created in 1902 and loved in the Art Deco years, it rewards high clarity and colour, and faces up smaller per carat than most shapes.",
    history: [
      "The cut was developed in 1902 by Joseph Asscher of the Asscher diamond firm in Amsterdam — the house whose workshop would cleave the great Cullinan diamond a few years later. His square step cut, with its deep pavilion and cropped corners, suited the geometry of the coming Art Deco era perfectly.",
      "The original design had 58 facets. In 2001 the family’s company introduced the Royal Asscher, a refined version with 74 facets. Today “Asscher cut” is used widely in the trade for square step cuts in this style; true Royal Asscher stones are a branded subset.",
    ],
    facets: [
      "Like the emerald cut, the Asscher is built of rows of parallel step facets around a table, typically three rows on the crown and several on the pavilion, with large corners cut at 45°. The high crown and small table give the steps room; the deep pavilion draws the eye down into the stone.",
      "Its light is the step cut’s: broad flashes and dark bands that move as the stone turns. In a well-cut Asscher the reflections of the corner facets form an X, sometimes called the windmill, crossing a set of concentric squares.",
    ],
    look: [
      "The Asscher looks deep, architectural and mesmerising — less sparkle than a brilliant, more depth and order. Large corner bevels can make it look almost octagonal, as many vintage stones do. Turn the viewer above slowly to see the concentric squares open and close.",
    ],
    props: [
      "Asschers should look square: about 1.00–1.05. Tables are relatively small — around 55–68% — and depths run around 60–70%, deeper than most shapes because of the high crown and deep pavilion. Every figure here is a guideline; the evenness of the steps and corners is a better guide than any single number.",
    ],
    colour: [
      "The open step facets show colour and clarity plainly. GIA recommends clarity of VS2 or higher and colour of G or better, especially for stones above two or three carats. Look closely under the table, where any inclusion is framed by the receding squares.",
    ],
    bowtie: [],
    size: [
      "A one-carat Asscher measures about 5.5 mm square. Because of its deep pavilion and high crown, its face-up area is roughly 15% smaller than a round’s of the same weight — something to weigh against its very distinctive look.",
    ],
    settings: [
      "Four prongs at the corners, or double prongs at each corner for stones of three carats and more, as GIA suggests. Art Deco settings with baguette side stones, halos, bezels and engraved Georgian-style mounts all suit the Asscher’s geometry.",
    ],
    pros: ["A unique, hypnotic depth and order.", "Cut corners resist chipping.", "Strong vintage and Art Deco character.", "Usually less expensive per carat than a round."],
    cons: ["Faces up smaller per carat than most shapes.", "Shows inclusions and colour plainly.", "Less sparkle than brilliant cuts."],
    buy: [
      "Prioritise clarity and colour over size; this shape shows both.",
      "Check that the steps are concentric and the X centred.",
      "Compare face-up dimensions: a shallower Asscher looks bigger, but too shallow loses the hall of mirrors.",
      "Ask whether a stone is a branded Royal Asscher or a generic Asscher-style square step cut.",
    ],
    faq: [
      ["Who created the Asscher cut?", "Joseph Asscher of the Asscher firm in Amsterdam, in 1902. The family’s company introduced the 74-facet Royal Asscher in 2001."],
      ["What is the difference between an Asscher and an emerald cut?", "Both are step cuts with cut corners. The Asscher is square, with larger corners, a higher crown and a deeper pavilion; the emerald cut is rectangular."],
      ["Why does an Asscher look smaller than a round of the same carat?", "Its high crown and deep pavilion hold more of the weight above and below the girdle, so less of it shows as face-up area."],
      ["What clarity should an Asscher have?", "As a guideline, VS2 or higher, with G colour or better — more important as the stone gets larger."],
    ],
  },
  he: {
    title: "יהלום בליטוש אשר: מדרגות ברוח הארט דקו | SILAVU",
    desc: "ליטוש האשר בהסבר מלא: ליטוש המדרגות הריבועי של יוסף אשר מ־1902, הכתר הגבוה ודפוס טחנת הרוח, המלצות לצבע ולניקיון, הגודל הנראה לקראט ושיבוצים מתאימים.",
    h1: "ליטוש האשר",
    line: "ליטוש מדרגות ריבועי עם נשמה של ארט דקו.",
    answer: "האשר הוא ליטוש מדרגות ריבועי עם פינות קטומות גדולות, כתר גבוה, שולחן קטן ופביליון עמוק. במבט מלמעלה הוא מראה ריבועים מקוננים ו־X דמוי טחנת רוח — היכל מראות בתוך ריבוע. הוא נוצר ב־1902, נאהב בשנות הארט דקו, מתגמל ניקיון וצבע גבוהים, ונראה קטן יותר לכל קראט מרוב הצורות.",
    history: [
      "הליטוש פותח ב־1902 על ידי יוסף אשר מבית היהלומים אשר באמסטרדם — הבית שבסדנתו בוקע כעבור כמה שנים יהלום הקולינן הגדול. ליטוש המדרגות הריבועי שלו, עם הפביליון העמוק והפינות הקטומות, התאים בדיוק לגיאומטריה של תקופת הארט דקו שבאה אחריו.",
      "בתכנון המקורי היו 58 פאות. ב־2001 הציגה חברת המשפחה את ה־Royal Asscher, גרסה משוכללת עם 74 פאות. כיום השם „ליטוש אשר“ משמש בענף באופן רחב לליטושי מדרגות ריבועיים בסגנון הזה; אבני Royal Asscher הן קבוצה ממותגת מתוכם.",
    ],
    facets: [
      "כמו האמרלד, האשר בנוי משורות של פאות מדרגה מקבילות סביב השולחן, בדרך כלל שלוש שורות בכתר וכמה בפביליון, עם פינות גדולות קטומות ב־45°. הכתר הגבוה והשולחן הקטן נותנים מקום למדרגות; הפביליון העמוק מושך את העין פנימה אל תוך האבן.",
      "האור שלו הוא אור של ליטוש מדרגות: הבזקים רחבים ורצועות כהות שזזים כשהאבן מסתובבת. באשר מלוטש היטב, ההשתקפויות של פאות הפינה יוצרות X — שמכונה לפעמים טחנת רוח — החוצה סדרה של ריבועים מקוננים.",
    ],
    look: [
      "האשר נראה עמוק, אדריכלי ומהפנט — פחות נצנוץ מבריליאנט, יותר עומק וסדר. פינות קטומות גדולות עשויות לגרום לו להיראות כמעט מתומן, כמו באבנים וינטג׳ רבות. סובבו את התצוגה למעלה לאט כדי לראות את הריבועים המקוננים נפתחים ונסגרים.",
    ],
    props: [
      "אשר צריך להיראות ריבועי: כ־1.00–1.05. השולחן קטן יחסית — כ־55–68% — והעומק כ־60–70%, עמוק מרוב הצורות בגלל הכתר הגבוה והפביליון העמוק. כל המספרים כאן הם קווים מנחים; אחידות המדרגות והפינות היא מדריך טוב יותר מכל מספר בודד.",
    ],
    colour: [
      "פאות המדרגה הפתוחות מראות צבע וניקיון בגלוי. GIA ממליץ על ניקיון VS2 ומעלה ועל צבע G ומעלה, במיוחד באבנים מעל שניים־שלושה קראט. הסתכלו היטב מתחת לשולחן, שם כל הכללה ממוסגרת בריבועים הנסוגים.",
    ],
    bowtie: [],
    size: [
      "אשר במשקל קראט אחד הוא כ־5.5 מ״מ על 5.5 מ״מ. בגלל הפביליון העמוק והכתר הגבוה, שטח הפנים שלו קטן בכ־15% משל עגול באותו משקל — שיקול שכדאי לשקול מול המראה הייחודי מאוד שלו.",
    ],
    settings: [
      "ארבע שיניים בפינות, או שיניים כפולות בכל פינה באבנים של שלושה קראט ומעלה, כפי ש־GIA מציע. שיבוצי ארט דקו עם באגטים בצדדים, הילה, מסגרת ומשבצות חרוטות בסגנון גאורגיאני — כולם מתאימים לגיאומטריה של האשר.",
    ],
    pros: ["עומק וסדר ייחודיים ומהפנטים.", "פינות קטומות עמידות בפני סדקים.", "אופי וינטג׳ וארט דקו חזק.", "בדרך כלל זול יותר לקראט מעגול."],
    cons: ["נראה קטן יותר לכל קראט מרוב הצורות.", "מראה הכללות וגוון בגלוי.", "פחות נצנוץ מליטושי בריליאנט."],
    buy: [
      "תנו עדיפות לניקיון ולצבע על פני גודל; הצורה הזו מראה את שניהם.",
      "ודאו שהמדרגות מקוננות באופן אחיד ושה־X ממורכז.",
      "השוו מידות פנים: אשר רדוד יותר נראה גדול יותר, אבל רדוד מדי מאבד את היכל המראות.",
      "שאלו אם האבן היא Royal Asscher ממותג או ליטוש מדרגות ריבועי כללי בסגנון אשר.",
    ],
    faq: [
      ["מי יצר את ליטוש האשר?", "יוסף אשר מבית אשר באמסטרדם, ב־1902. חברת המשפחה הציגה את ה־Royal Asscher בעל 74 הפאות ב־2001."],
      ["מה ההבדל בין אשר לאמרלד?", "שניהם ליטושי מדרגות עם פינות קטומות. האשר ריבועי, עם פינות גדולות יותר, כתר גבוה יותר ופביליון עמוק יותר; האמרלד מלבני."],
      ["למה אשר נראה קטן יותר מעגול באותו משקל?", "הכתר הגבוה והפביליון העמוק מחזיקים יותר מהמשקל מעל ומתחת לחגורה, כך שפחות ממנו נראה כשטח פנים."],
      ["איזה ניקיון כדאי לאשר?", "כקו מנחה, VS2 ומעלה, עם צבע G ומעלה — וזה חשוב יותר ככל שהאבן גדולה יותר."],
    ],
  },
};

SD.heart = {
  n: { facets: "56–59", lwT: "0.90–1.10", lwDraw: [0.9, 1.0, 1.1], lwBase: 0.95, table: "53–63%", depth: "56–62%", extra: [], area: 26, rel: 82, bow: "some" },
  en: {
    title: "Heart Shaped Diamonds: Symmetry, Size, Settings | SILAVU",
    desc: "Heart shaped diamonds explained: a brilliant with two lobes and a cleft, why symmetry and size matter, the 0.90–1.10 ratio, colour, apparent size and settings.",
    h1: "The Heart Shape",
    line: "Two lobes, a cleft, a point: symmetry above all.",
    answer: "A heart is a brilliant-cut diamond with two rounded lobes, a cleft between them and a point. It is the most technically demanding fancy shape: the lobes must match, the cleft must be crisp and the point aligned. Most hearts are about as long as they are wide, and the shape reads best from about half a carat upwards.",
    history: [
      "Heart-shaped diamonds have been recorded since the fifteenth century as tokens of love and diplomacy. One often-told example: in 1562 Mary, Queen of Scots, sent Elizabeth I a ring set with a heart-shaped diamond as a gesture of friendship. Early hearts were simple, cut by hand with few facets; modern brilliant hearts arrived in the twentieth century.",
      "Because cutting a heart wastes a good deal of rough and demands great skill, well-made hearts have always been rarer than their popularity suggests.",
    ],
    facets: [
      "Most hearts carry about 56 to 59 facets in a modified brilliant pattern, adapted to the lobes, the cleft and the point. The cleft — the notch between the lobes — is the only inward curve among the twelve shapes. In the model above, the heart is built as two mirror-image halves, and light crosses freely from one half to the other, exactly as in a real stone.",
    ],
    look: [
      "A fine heart shows even sparkle across both lobes, a clearly defined but not over-deep cleft, gently rounded shoulders and a crisp point in line with the cleft. Small hearts lose their shape: below about half a carat the outline tends to blur into a rounded triangle — GIA suggests 0.50 carat or larger, and larger still inside a halo.",
    ],
    props: [
      "Length-to-width ratios of about 0.90–1.10 are usual, and GIA notes that most hearts sold in the United States are close to 1:1; some cultures prefer a slightly longer heart. Symmetry matters more than any number: the two lobes should be the same size and height.",
    ],
    colour: [
      "Colour can gather at the point and in the lobes. Many buyers choose a grade higher than they would for a round if a white look matters, especially in smaller hearts where the outline is busy. The brilliant faceting hides small inclusions well; avoid inclusions at the point.",
    ],
    bowtie: [
      "A heart can show a bow-tie across its width, as other brilliant fancy shapes do. Well-cut hearts keep it faint and shifting.",
    ],
    size: [
      "A one-carat heart measures about 6.3–6.5 mm in each direction. Its outline covers less area than its bounding square, so its face-up area is roughly 15–20% smaller than a round’s of the same weight — one more reason to choose a heart of at least half a carat.",
    ],
    settings: [
      "Three prongs — one at the point and one on each lobe, never in the cleft — or a bezel. Hearts suit solitaires, three-stone rings and, perhaps above all, pendants.",
    ],
    pros: ["Unmistakable, romantic symbolism.", "Brilliant sparkle.", "Usually less expensive per carat than a round.", "Beautiful in pendants and earrings."],
    cons: ["The most demanding shape to cut well; symmetry varies widely.", "Small stones lose their shape.", "Faces up smaller per carat; the point needs protection."],
    buy: [
      "Look for matching lobes, a crisp cleft and a point aligned with the cleft.",
      "Prefer half a carat or more, and more inside a halo.",
      "Ask for an Excellent or Very Good symmetry grade.",
      "Protect the point with a V-prong or bezel.",
    ],
    faq: [
      ["What size should a heart shaped diamond be?", "GIA suggests at least half a carat so the shape reads clearly, and larger if it will be surrounded by a halo."],
      ["Where should the prongs go on a heart diamond?", "One at the point and one on each lobe. Prongs should not sit in the cleft."],
      ["Do heart shaped diamonds look smaller?", "Yes, somewhat: at one carat the face-up area is roughly 15–20% smaller than a round’s."],
      ["What ratio is best for a heart?", "About 0.90–1.10; close to 1:1 is the most common preference."],
    ],
  },
  he: {
    title: "יהלום בצורת לב: סימטריה, גודל ושיבוץ | SILAVU",
    desc: "יהלום בצורת לב בהסבר מלא: בריליאנט עם שתי אונות ושקע, למה סימטריה וגודל חשובים כל כך, היחס 0.90–1.10, צבע, הגודל הנראה לקראט ושיבוצים מתאימים.",
    h1: "צורת הלב",
    line: "שתי אונות, שקע וחוד: סימטריה לפני הכול.",
    answer: "לב הוא יהלום בליטוש בריליאנט עם שתי אונות מעוגלות, שקע ביניהן וחוד. זו הצורה המיוחדת התובענית ביותר מבחינה טכנית: האונות צריכות להיות תואמות, השקע חד והחוד מיושר. רוב הלבבות ארוכים בערך כמו שהם רחבים, והצורה נקראת היטב מחצי קראט ומעלה.",
    history: [
      "יהלומים בצורת לב מתועדים מאז המאה ה־15 כסמלים של אהבה ושל דיפלומטיה. דוגמה שמסופרת לעיתים קרובות: ב־1562 שלחה מרי, מלכת הסקוטים, לאליזבת הראשונה טבעת משובצת יהלום בצורת לב כמחווה של ידידות. הלבבות המוקדמים היו פשוטים, מלוטשים ביד ובמעט פאות; הלבבות בליטוש בריליאנט הגיעו במאה ה־20.",
      "מכיוון שליטוש לב מבזבז הרבה מן הגביש ודורש מיומנות רבה, לבבות עשויים היטב היו תמיד נדירים יותר ממה שהפופולריות שלהם מרמזת.",
    ],
    facets: [
      "לרוב הלבבות כ־56 עד 59 פאות בדפוס בריליאנט מותאם לאונות, לשקע ולחוד. השקע — החריץ בין האונות — הוא הקימור הפנימי היחיד מבין שתים־עשרה הצורות. במודל שלמעלה הלב בנוי משני חצאים שהם תמונת ראי זה של זה, והאור עובר בחופשיות מחצי אחד לשני, בדיוק כמו באבן אמיתית.",
    ],
    look: [
      "לב משובח מראה נצנוץ אחיד בשתי האונות, שקע מוגדר היטב אך לא עמוק מדי, כתפיים מעוגלות בעדינות וחוד חד שמתיישר עם השקע. לבבות קטנים מאבדים את צורתם: מתחת לחצי קראט בערך קו המתאר מיטשטש למשולש מעוגל — GIA מציע 0.50 קראט ומעלה, ויותר מזה בתוך הילה.",
    ],
    props: [
      "יחס אורך לרוחב של כ־0.90–1.10 מקובל, ו־GIA מציין שרוב הלבבות הנמכרים בארצות הברית קרובים ל־1:1; בתרבויות אחרות מעדיפים לב מעט ארוך יותר. הסימטריה חשובה מכל מספר: שתי האונות צריכות להיות באותו גודל ובאותו גובה.",
    ],
    colour: [
      "הצבע יכול להתרכז בחוד ובאונות. קונים רבים בוחרים דירוג אחד גבוה יותר מאשר בעגול, אם מראה לבן חשוב להם, במיוחד בלבבות קטנים שבהם קו המתאר עמוס. פאות הבריליאנט מסתירות היטב הכללות קטנות; הימנעו מהכללות בחוד.",
    ],
    bowtie: [
      "לב עשוי להראות פפיון לרוחבו, כמו צורות בריליאנט מיוחדות אחרות. בלבבות מלוטשים היטב הוא קל ומשתנה.",
    ],
    size: [
      "לב במשקל קראט אחד הוא כ־6.3–6.5 מ״מ לכל כיוון. קו המתאר שלו מכסה פחות שטח מהריבוע התוחם אותו, ולכן שטח הפנים קטן בכ־15–20% משל עגול באותו משקל — עוד סיבה לבחור לב של חצי קראט לפחות.",
    ],
    settings: [
      "שלוש שיניים — אחת בחוד ואחת על כל אונה, לעולם לא בשקע — או מסגרת. לבבות מתאימים לסוליטר, לטבעת שלוש אבנים, ואולי יותר מכול — לתליונים.",
    ],
    pros: ["סמליות רומנטית שאין לטעות בה.", "נצנוץ של בריליאנט.", "בדרך כלל זול יותר לקראט מעגול.", "יפהפה בתליונים ובעגילים."],
    cons: ["הצורה התובענית ביותר לליטוש טוב; הסימטריה משתנה מאוד.", "אבנים קטנות מאבדות את הצורה.", "נראה קטן יותר לכל קראט; החוד צריך הגנה."],
    buy: [
      "חפשו אונות תואמות, שקע חד וחוד מיושר עם השקע.",
      "העדיפו חצי קראט ומעלה, ויותר בתוך הילה.",
      "בקשו דירוג סימטריה Excellent או Very Good.",
      "הגנו על החוד בשן V או במסגרת.",
    ],
    faq: [
      ["באיזה גודל כדאי יהלום בצורת לב?", "GIA מציע חצי קראט לפחות כדי שהצורה תיקרא בבירור, ויותר מזה אם הוא יוקף בהילה."],
      ["היכן צריכות השיניים לשבת ביהלום לב?", "אחת בחוד ואחת על כל אונה. אסור שהשיניים ישבו בשקע."],
      ["האם יהלומי לב נראים קטנים יותר?", "כן, במידה מסוימת: בקראט אחד שטח הפנים קטן בכ־15–20% משל עגול."],
      ["מה היחס הטוב ביותר ללב?", "כ־0.90–1.10; קרוב ל־1:1 הוא ההעדפה הנפוצה ביותר."],
    ],
  },
};

SD.baguette = {
  n: { facets: "≈ 14", lwT: "2.00–3.50", lwDraw: [2.0, 2.5, 3.5], lwBase: 2.4, table: "60–70%", depth: "60–70%", extra: [], area: 42, rel: 130, bow: "no" },
  en: {
    title: "Baguette Diamonds: Step-Cut Accents Explained | SILAVU",
    desc: "Baguette diamonds explained: small rectangular step cuts, straight or tapered, their Art Deco history, matching colour and clarity in sets, and their settings.",
    h1: "The Baguette",
    line: "A slim rectangle of light, mostly as an accent.",
    answer: "A baguette is a small, narrow rectangular step cut, usually with about 14 facets and no cut corners. Straight baguettes are true rectangles; tapered baguettes narrow at one end. They are used mostly as accents — beside a centre stone, in eternity bands, in channel settings — where their clean lines and flashes of light frame other diamonds.",
    history: [
      "The name comes from the French word for a rod or stick, the same word that names the long loaf. Baguettes became fashionable in the 1920s and 1930s, when Art Deco jewellery used geometric stones in lines, steps and blocks of light. Platinum’s strength allowed them to be set close together in delicate, precise patterns.",
      "They have remained the classic companion to emerald and Asscher cuts, and a modern favourite in bands and in contemporary jewellery that plays with straight lines.",
    ],
    facets: [
      "A typical baguette has about 14 facets: a table, a row of crown steps and two rows of pavilion steps, around a rectangle with square corners. The few, long facets give broad, clean flashes rather than sparkle — the hall-of-mirrors idea at a small scale.",
    ],
    look: [
      "Set in a line, baguettes read as a continuous ribbon of light with a calm, architectural rhythm. They are rarely the focus of a piece; their role is to frame, connect and order.",
    ],
    props: [
      "Proportions vary widely with use. Straight baguettes are often about 2:1 to 3.5:1; tapered ones are described by their two widths and length. Tables and depths of roughly 60–70% are common, but matching within a set matters far more than any single figure.",
    ],
    colour: [
      "As step cuts, baguettes show colour and clarity plainly, but their small size makes inclusions less visible. The real test is matching: in a pair or a line, every stone should share the same colour and a similar brightness, or the eye finds the odd one out at once.",
    ],
    bowtie: [],
    size: [
      "Baguettes are mostly small accent stones, often well under a quarter of a carat. One cut as large as a carat is unusual; at about 10 × 4.2 mm it would face up larger than a round of the same weight, because a long, shallow rectangle spreads its weight across the surface. The figure in the comparison is a geometric estimate, given for completeness.",
    ],
    settings: [
      "Side stones beside emerald, Asscher, round or oval centres; channel-set and eternity bands; tension and bar settings; and Art Deco-inspired designs. A pair of tapered baguettes leading the eye to a centre stone is a classic three-stone composition.",
    ],
    pros: ["Clean, architectural lines.", "Frames a centre stone elegantly.", "Sits edge to edge in channel settings.", "Timeless Art Deco character."],
    cons: ["Little sparkle compared with brilliant accents.", "Colour and clarity must be matched carefully across a set.", "Square corners need protecting in the setting."],
    buy: [
      "Ask for baguettes to be matched in colour, clarity and brightness as a set.",
      "Check that the corners are protected by the setting.",
      "For three-stone rings, choose tapered baguettes proportioned to the centre stone.",
    ],
    faq: [
      ["What is the difference between a straight and a tapered baguette?", "A straight baguette is a true rectangle; a tapered baguette is narrower at one end, so pairs of them lead the eye towards a centre stone."],
      ["Are baguette diamonds used as centre stones?", "Rarely. They are mainly accent stones; larger step-cut rectangles are usually called emerald cuts when their corners are cut."],
      ["Do baguettes sparkle?", "They flash rather than sparkle: their few long facets give broad, clean reflections, like a small emerald cut."],
    ],
  },
  he: {
    title: "יהלומי באגט: אבני צד בליטוש מדרגות, מדריך מלא | SILAVU",
    desc: "יהלומי באגט בהסבר מלא: ליטושי מדרגות מלבניים קטנים, ישרים ומתחדדים, ההיסטוריה שלהם בארט דקו, התאמת צבע וניקיון בסט והשיבוצים שמתאימים להם.",
    h1: "הבאגט",
    line: "מלבן דק של אור, לרוב כאבן צד.",
    answer: "באגט הוא ליטוש מדרגות מלבני, קטן וצר, בדרך כלל עם כ־14 פאות וללא פינות קטומות. באגט ישר הוא מלבן של ממש; באגט מתחדד (Tapered) צר יותר בקצה אחד. משתמשים בהם בעיקר כאבני צד — לצד אבן מרכזית, בטבעות נצח, בשיבוצי תעלה — שם הקווים הנקיים והבזקי האור שלהם ממסגרים יהלומים אחרים.",
    history: [
      "השם בא מן המילה הצרפתית למוט או מקל — אותה מילה שנותנת את שמה לכיכר הלחם הארוכה. הבאגטים נכנסו לאופנה בשנות ה־20 וה־30, כשתכשיטי הארט דקו השתמשו באבנים גיאומטריות בשורות, במדרגות ובגושים של אור. החוזק של הפלטינה איפשר לשבץ אותם צפופים בדפוסים עדינים ומדויקים.",
      "הם נשארו בני הלוויה הקלאסיים של ליטושי האמרלד והאשר, ואהובים גם היום בטבעות ובתכשיטים עכשוויים שמשחקים בקווים ישרים.",
    ],
    facets: [
      "לבאגט טיפוסי כ־14 פאות: שולחן, שורת מדרגות בכתר ושתי שורות מדרגות בפביליון, סביב מלבן עם פינות ישרות. הפאות המעטות והארוכות נותנות הבזקים רחבים ונקיים במקום נצנוץ — רעיון היכל המראות בקנה מידה קטן.",
    ],
    look: [
      "בשורה, באגטים נקראים כסרט רציף של אור בקצב שקט ואדריכלי. הם כמעט אף פעם אינם מרכז התכשיט; תפקידם למסגר, לחבר ולסדר.",
    ],
    props: [
      "הפרופורציות משתנות מאוד לפי השימוש. באגטים ישרים הם לרוב ביחס של כ־2:1 עד 3.5:1; מתחדדים מתוארים לפי שני הרוחבים והאורך. שולחן ועומק של כ־60–70% נפוצים, אבל ההתאמה בתוך הסט חשובה הרבה יותר מכל מספר בודד.",
    ],
    colour: [
      "כליטושי מדרגות, באגטים מראים צבע וניקיון בגלוי, אבל הגודל הקטן הופך הכללות לפחות בולטות. המבחן האמיתי הוא ההתאמה: בזוג או בשורה, כל האבנים צריכות לחלוק אותו צבע וברק דומה, אחרת העין מוצאת מיד את היוצאת מן הכלל.",
    ],
    bowtie: [],
    size: [
      "באגטים הם בעיקר אבני צד קטנות, לרוב הרבה פחות מרבע קראט. באגט בגודל קראט שלם אינו שכיח; בכ־10 × 4.2 מ״מ הוא היה נראה גדול מעגול באותו משקל, כי מלבן ארוך ורדוד פורש את משקלו על פני השטח. הנתון בהשוואה הוא הערכה גיאומטרית, לשם השלמות.",
    ],
    settings: [
      "אבני צד לצד אבן מרכזית באמרלד, אשר, עגול או אובל; טבעות בשיבוץ תעלה וטבעות נצח; שיבוצי מתח ומוטות; ועיצובים בהשראת ארט דקו. זוג באגטים מתחדדים שמוביל את העין אל אבן מרכזית הוא קומפוזיציית שלוש אבנים קלאסית.",
    ],
    pros: ["קווים נקיים ואדריכליים.", "ממסגר אבן מרכזית באלגנטיות.", "יושב קצה אל קצה בשיבוצי תעלה.", "אופי ארט דקו על־זמני."],
    cons: ["מעט נצנוץ בהשוואה לאבני צד בבריליאנט.", "צריך להתאים בקפידה צבע וניקיון בכל הסט.", "פינות ישרות צריכות הגנה בשיבוץ."],
    buy: [
      "בקשו שהבאגטים יותאמו כסט בצבע, בניקיון ובברק.",
      "ודאו שהשיבוץ מגן על הפינות.",
      "לטבעת שלוש אבנים, בחרו באגטים מתחדדים בפרופורציה לאבן המרכזית.",
    ],
    faq: [
      ["מה ההבדל בין באגט ישר לבאגט מתחדד?", "באגט ישר הוא מלבן של ממש; באגט מתחדד צר יותר בקצה אחד, כך שזוג כזה מוביל את העין אל האבן המרכזית."],
      ["האם משתמשים בבאגט כאבן מרכזית?", "לעיתים רחוקות. הם בעיקר אבני צד; מלבנים גדולים יותר בליטוש מדרגות נקראים לרוב אמרלד כשהפינות שלהם קטומות."],
      ["האם באגטים מנצנצים?", "הם מבזיקים יותר משהם מנצנצים: הפאות המעטות והארוכות נותנות השתקפויות רחבות ונקיות, כמו אמרלד קטן."],
    ],
  },
};

SD.trillion = {
  n: { facets: "31–50", lwT: "≈ 1.00", lwDraw: null, lwBase: 0.91, table: "55–65%", depth: "40–50%", extra: [], area: 26, rel: 81, bow: "no" },
  en: {
    title: "Trillion Cut Diamonds: The Triangular Brilliant | SILAVU",
    desc: "The trillion (trilliant) cut explained: a triangular brilliant with curved or straight sides, its wide spread, how it handles light, durability, and settings.",
    h1: "The Trillion",
    line: "A triangular brilliant with a wide, bright spread.",
    answer: "A trillion, or trilliant, is a triangular diamond, usually cut as a brilliant. Centre stones have gently curved sides; side stones often have straight ones. Trillions are typically cut fairly shallow, so they look wide and bright for their weight, but their three points need protecting.",
    history: [
      "Triangular diamonds have been cut for centuries, but the modern triangular brilliant dates from the 1960s. The Henry Meyer Diamond Company in New York is generally credited with the “Trilliant”, trademarked in the early 1960s, while the Finker family promoted a similar cut as the “Trillion”. In 1986 a US court found the two names too close to protect; today “trillion” and “trilliant” are used freely for any triangular brilliant.",
      "Accounts of the cut’s exact origins differ, and some sources point to much older triangular cuts from Amsterdam. What is not in doubt is its modern role: the trillion is the classic side stone for a three-stone ring, and a bold centre stone for those who like geometry.",
    ],
    facets: [
      "Trillions vary from about 31 facets (step-like crowns) to about 50 (full brilliant). Curved, or convex, sides help the stone look full and balanced as a centre stone; straight-sided trillions sit neatly against a centre stone in a ring. In the model above, the crown is shown in steps over a brilliant pavilion, one of the common plans.",
    ],
    look: [
      "A well-cut trillion shows bright, even sparkle across its face and crisp, symmetrical points. Because it is cut shallow, its spread is wide — but a stone cut too shallow shows a dull “window” in the centre.",
    ],
    props: [
      "Trillions are usually close to equilateral, about 1:1 in length to width. They are commonly cut shallow — roughly 40–50% total depth — with tables around 55–65%. These are approximate guidelines; check for a window and for even brightness at all three points.",
    ],
    colour: [
      "Colour can gather at the points. The brilliant faceting hides small inclusions well; avoid any inclusion near a point. Side-stone trillions should match each other and the centre stone in colour.",
    ],
    bowtie: [],
    size: [
      "A one-carat trillion measures about 7 mm across. A triangle covers less area than its width suggests, so its face-up area is roughly 20% smaller than a round’s of the same weight — yet its width and shallow cut make it look bold on the hand.",
    ],
    settings: [
      "Three prongs at the points, V-prongs or a bezel. As side stones, a pair of trillions flanking a round, oval, emerald or cushion is a classic three-stone design. As a centre stone it suits bold, modern settings.",
    ],
    pros: ["Wide, bright spread for its weight.", "Bold, modern geometry.", "The classic side stone for three-stone rings.", "Usually less expensive per carat than a round."],
    cons: ["Three points need protection.", "Too shallow a cut shows a window.", "Fewer stones available as centre stones."],
    buy: [
      "Choose curved sides for a centre stone, straight sides for side stones.",
      "Check for a window in the centre; the stone should look bright throughout.",
      "Protect all three points in the setting.",
      "Match side trillions to each other and to the centre stone.",
    ],
    faq: [
      ["Is it trillion or trilliant?", "Both. The names began as rival trademarks in the 1960s; since 1986 they have been used freely for any triangular brilliant."],
      ["Are trillion diamonds durable?", "Their three points are their weak spots. Set with protecting prongs or a bezel, they wear well."],
      ["Why use trillions as side stones?", "Their triangular outline points towards the centre stone and widens the look of the ring, while their brilliance matches round and oval centres well."],
    ],
  },
  he: {
    title: "יהלום טריליון: הבריליאנט המשולש, מדריך מלא | SILAVU",
    desc: "ליטוש הטריליון (טריליאנט) בהסבר מלא: בריליאנט משולש עם צלעות מקומרות או ישרות, הפריסה הרחבה, ההתנהגות באור, עמידות ושיבוצים מתאימים.",
    h1: "הטריליון",
    line: "בריליאנט משולש עם פריסה רחבה ובוהקת.",
    answer: "טריליון, או טריליאנט, הוא יהלום משולש, בדרך כלל בליטוש בריליאנט. לאבנים מרכזיות צלעות מקומרות בעדינות; לאבני צד לרוב צלעות ישרות. טריליונים מלוטשים בדרך כלל רדודים יחסית, ולכן נראים רחבים ובוהקים ביחס למשקלם, אבל שלושת החודים שלהם צריכים הגנה.",
    history: [
      "יהלומים משולשים לוטשו מאות שנים, אבל הבריליאנט המשולש המודרני הוא משנות ה־60. לחברת Henry Meyer Diamond בניו יורק מיוחס בדרך כלל ה־„Trilliant“, שנרשם כסימן מסחרי בתחילת שנות ה־60, ואילו משפחת פינקר קידמה ליטוש דומה בשם „Trillion“. ב־1986 קבע בית משפט בארצות הברית ששני השמות קרובים מדי זה לזה מכדי להגן עליהם; כיום משתמשים ב„טריליון“ וב„טריליאנט“ בחופשיות לכל בריליאנט משולש.",
      "הדיווחים על המקור המדויק של הליטוש חלוקים, ויש מקורות שמצביעים על ליטושים משולשים עתיקים בהרבה מאמסטרדם. מה שאינו שנוי במחלוקת הוא תפקידו המודרני: הטריליון הוא אבן הצד הקלאסית לטבעת שלוש אבנים, ואבן מרכזית נועזת למי שאוהב גיאומטריה.",
    ],
    facets: [
      "בטריליונים יש מכ־31 פאות (כתר דמוי מדרגות) ועד כ־50 (בריליאנט מלא). צלעות מקומרות עוזרות לאבן להיראות מלאה ומאוזנת כאבן מרכזית; טריליונים עם צלעות ישרות יושבים צמוד לאבן המרכזית בטבעת. במודל שלמעלה הכתר מוצג במדרגות מעל פביליון בריליאנט, אחת התוכניות המקובלות.",
    ],
    look: [
      "טריליון מלוטש היטב מראה נצנוץ בהיר ואחיד על פני כל פניו וחודים חדים וסימטריים. מכיוון שהוא מלוטש רדוד, הפריסה שלו רחבה — אבל אבן רדודה מדי מראה „חלון“ עמום במרכז.",
    ],
    props: [
      "טריליונים קרובים בדרך כלל למשולש שווה צלעות, ביחס של כ־1:1. הם מלוטשים לרוב רדודים — עומק כולל של כ־40–50% — עם שולחן של כ־55–65%. אלה קווים מנחים משוערים; בדקו שאין חלון ושהברק אחיד בשלושת החודים.",
    ],
    colour: [
      "הצבע יכול להתרכז בחודים. פאות הבריליאנט מסתירות היטב הכללות קטנות; הימנעו מהכללה ליד חוד. טריליונים כאבני צד צריכים להתאים זה לזה ולאבן המרכזית בצבע.",
    ],
    bowtie: [],
    size: [
      "טריליון במשקל קראט אחד הוא כ־7 מ״מ לרוחב. משולש מכסה פחות שטח ממה שהרוחב שלו מרמז, ולכן שטח הפנים קטן בכ־20% משל עגול באותו משקל — ובכל זאת הרוחב והליטוש הרדוד גורמים לו להיראות נועז על היד.",
    ],
    settings: [
      "שלוש שיניים בחודים, שיני V או מסגרת. כאבני צד, זוג טריליונים משני צדי עגול, אובל, אמרלד או קושן הוא עיצוב שלוש אבנים קלאסי. כאבן מרכזית הוא מתאים לשיבוצים מודרניים ונועזים.",
    ],
    pros: ["פריסה רחבה ובוהקת ביחס למשקל.", "גיאומטריה נועזת ומודרנית.", "אבן הצד הקלאסית לטבעות שלוש אבנים.", "בדרך כלל זול יותר לקראט מעגול."],
    cons: ["שלושה חודים שצריכים הגנה.", "ליטוש רדוד מדי מראה חלון.", "פחות אבנים זמינות כאבן מרכזית."],
    buy: [
      "בחרו צלעות מקומרות לאבן מרכזית וצלעות ישרות לאבני צד.",
      "בדקו שאין חלון במרכז; האבן צריכה להיראות בוהקת בכל שטחה.",
      "הגנו על שלושת החודים בשיבוץ.",
      "התאימו את טריליוני הצד זה לזה ולאבן המרכזית.",
    ],
    faq: [
      ["טריליון או טריליאנט?", "שניהם נכונים. השמות התחילו כסימנים מסחריים מתחרים בשנות ה־60; מאז 1986 משתמשים בהם בחופשיות לכל בריליאנט משולש."],
      ["האם יהלומי טריליון עמידים?", "שלושת החודים הם נקודות התורפה שלהם. בשיבוץ עם שיניים מגינות או מסגרת, הם עמידים היטב בענידה."],
      ["למה משתמשים בטריליונים כאבני צד?", "קו המתאר המשולש מצביע אל האבן המרכזית ומרחיב את מראה הטבעת, והברק שלהם מתאים היטב לאבנים מרכזיות עגולות ואובליות."],
    ],
  },
};

/* ───────────────────────── templates ───────────────────────── */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ARROW = `<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M15 1l4 4-4 4"/></svg>`;
const P = (list) => (list || []).map((p) => `<p>${p}</p>`).join("");
const TOOLS = [
  ["4cs", { en: ["The 4Cs, explained", "Cut, colour, clarity and carat — what each grade means, and which matters for which shape."], he: ["ה־4C, בהסבר פשוט", "ליטוש, צבע, ניקיון ומשקל — מה פירוש כל דירוג, ומה חשוב לאיזו צורה."] }],
  ["carat-size", { en: ["Carat and real size", "How large a given weight looks face-up, shape by shape, in millimetres."], he: ["קראט וגודל אמיתי", "כמה גדול נראה משקל נתון מלמעלה, צורה אחר צורה, במילימטרים."] }],
  ["compare", { en: ["Compare two shapes", "Two stones side by side, turned and lit together, at true relative size."], he: ["השוואה בין שתי צורות", "שתי אבנים זו לצד זו, מסתובבות ומוארות יחד, ביחס גודל אמיתי."] }],
  ["lab-vs-natural", { en: ["Lab-grown or natural", "The same material, different origins: how to tell them apart and how to choose."], he: ["מעבדה או טבעי", "אותו חומר, מקור שונה: איך מבחינים ביניהם ואיך בוחרים."] }],
  ["certificates", { en: ["Reading a certificate", "What a GIA or IGI report states, line by line, and what it does not."], he: ["איך קוראים תעודה", "מה מופיע בדוח GIA או IGI, שורה אחר שורה, ומה לא."] }],
  ["find-your-diamond", { en: ["Find your diamond", "A few questions about taste and setting, and the shapes that suit them."], he: ["מצאו את היהלום שלכם", "כמה שאלות על טעם ושיבוץ, והצורות שמתאימות להן."] }],
];
const UI = {
  en: {
    chapter: "Chapter 02 — Diamonds", lib: "The Diamond Library", drag: "Drag to turn", inspect: "Inspect", inspectOn: "Inspecting — pinch or scroll to zoom",
    zin: "Zoom in", zout: "Zoom out", reset: "Reset view", light: "Light", lightLabel: "Key light position: drag, or use the arrow keys",
    shapes: "Diamond shapes", readMore: "The guide to the %", facets: "facets", glance: "At a glance", family: "Cut family", facetsK: "Facets (typical)",
    lwK: "Length to width", areaK: "Face-up area at about 1 ct", ofRound: "of a round", history: "History and character", facetH: "Faceting and light performance",
    lookH: "Brilliance and appearance", propsH: "Typical proportions", propsNote: "Ranges are guidelines drawn from laboratory and trade practice, not rules: two stones with identical numbers can look different, and a stone outside a range can still be beautiful. Judge the stone, then the numbers.",
    tableK: "Table", depthK: "Total depth", colourH: "Colour and clarity", bowH: "The bow-tie effect", sizeH: "Apparent size", sizeLead: "Approximate face-up area of a well-proportioned stone of about one carat, by shape. Real stones vary with their proportions, often by 5–10%.",
    setH: "Settings and jewellery", prosH: "Advantages", consH: "Trade-offs", buyH: "Buying considerations", faqH: "Questions", prev: "Previous shape", next: "Next shape",
    toolsH: "Instruments for choosing", sources: "Sources", lwDraw: "Outlines at the low, typical and high ends of the usual range",
    cta: "Book a private viewing", cta2: "Speak to a jewellery specialist", find: "Find your diamond", allShapes: "All twelve shapes", viewerNote: "Each stone is modelled facet by facet and lit in real time; drag it, move the light, or inspect it closely.",
    approx: "approx.", mm2: "mm²", sq: "square", rect: "rectangular",
  },
  he: {
    chapter: "פרק 02 — יהלומים", lib: "ספריית היהלומים", drag: "גררו כדי לסובב", inspect: "בחינה מקרוב", inspectOn: "במצב בחינה — צבטו או גללו לזום",
    zin: "הגדלה", zout: "הקטנה", reset: "איפוס התצוגה", light: "אור", lightLabel: "מיקום מקור האור: גררו, או השתמשו במקשי החצים",
    shapes: "צורות יהלומים", readMore: "המדריך ל%", facets: "פאות", glance: "במבט אחד", family: "משפחת ליטוש", facetsK: "פאות (טיפוסי)",
    lwK: "יחס אורך לרוחב", areaK: "שטח הפנים בכקראט אחד", ofRound: "מעגול", history: "היסטוריה ואופי", facetH: "פאות וביצועי אור",
    lookH: "ברק ומראה", propsH: "פרופורציות טיפוסיות", propsNote: "הטווחים הם קווים מנחים מתוך הנוהג במעבדות ובענף, לא חוקים: שתי אבנים עם אותם מספרים יכולות להיראות שונה, ואבן מחוץ לטווח יכולה עדיין להיות יפהפייה. שופטים קודם את האבן, אחר כך את המספרים.",
    tableK: "שולחן", depthK: "עומק כולל", colourH: "צבע וניקיון", bowH: "אפקט הפפיון", sizeH: "גודל נראה", sizeLead: "שטח פנים משוער של אבן בפרופורציות טובות במשקל של כקראט אחד, לפי צורה. אבנים אמיתיות משתנות לפי הפרופורציות שלהן, לא פעם ב־5–10%.",
    setH: "שיבוצים ותכשיטים", prosH: "יתרונות", consH: "פשרות", buyH: "שיקולים בקנייה", faqH: "שאלות", prev: "הצורה הקודמת", next: "הצורה הבאה",
    toolsH: "כלים לבחירה", sources: "מקורות", lwDraw: "קווי מתאר בקצה הנמוך, הטיפוסי והגבוה של הטווח המקובל",
    cta: "קביעת פגישה פרטית", cta2: "שיחה עם מומחה תכשיטים", find: "מצאו את היהלום שלכם", allShapes: "כל שתים־עשרה הצורות", viewerNote: "כל אבן בנויה פאה אחר פאה ומוארת בזמן אמת: סובבו אותה, הזיזו את האור או בחנו אותה מקרוב.",
    approx: "בקירוב", mm2: "מ״מ²", sq: "ריבועי", rect: "מלבני",
  },
};
const n2 = (x) => x.toFixed(2);
const bdi = (s) => `<bdi>${s}</bdi>`;

function viewer(lang, shape, lock) {
  const he = lang === "he", L = he ? 1 : 0, U = UI[lang], fam = (k) => `${FAM[lang][FAMILY[k]]} · ${SD[k].n.facets} ${U.facets}`;
  const chips = lock ? "" : `<div class="dv-shapes" role="radiogroup" aria-label="${U.shapes}">${SHAPES.map((k) => `<button type="button" role="radio" class="dv-chip" data-dv-shape="${k}" data-fam="${esc(fam(k))}" aria-checked="${k === shape}" tabindex="${k === shape ? 0 : -1}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${PATH[k]}"/></svg><span>${NAMES[k][L]}</span></button>`).join("")}</div>`;
  return `<div class="dv${lock ? " dv-lock" : ""}" data-dv data-shape="${shape}">
  <div class="dv-stage">
    <canvas class="dv-cv"></canvas>
    <div class="dv-cap"><p class="dv-fam">${esc(fam(shape))}</p><p class="dv-name">${NAMES[shape][L]}</p></div>
    <p class="dv-hint" aria-hidden="true">${U.drag}</p>
    <p class="dv-insp" aria-hidden="true">${U.inspectOn}</p>
    <div class="dv-ctl">
      <button type="button" class="dv-b dv-ins" data-dv-act="inspect" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M12.6 12.6 17 17"/></svg><span>${U.inspect}</span></button>
      <button type="button" class="dv-b dv-i" data-dv-act="out" aria-label="${U.zout}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10"/></svg></button>
      <button type="button" class="dv-b dv-i" data-dv-act="in" aria-label="${U.zin}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M10 5v10"/></svg></button>
      <button type="button" class="dv-b dv-i" data-dv-act="reset" aria-label="${U.reset}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10a5.5 5.5 0 1 0 1.8-4.1M4.5 3.5v3.2h3.2"/></svg></button>
    </div>
    <div class="dv-lightw"><div class="dv-light" data-dv-light role="slider" tabindex="0" aria-label="${U.lightLabel}" aria-valuemin="0" aria-valuemax="360" aria-valuenow="317"><i></i></div><span aria-hidden="true">${U.light}</span></div>
  </div>
  ${chips}
  <p class="dv-live-msg dv-sr" aria-live="polite"></p>
</div>`;
}

const still = (k, size, alt, cls = "") => `<img class="${cls}" src="@/media/diamonds/${k}-${size}.webp" width="${size}" height="${size}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const sources = (lang) => `<p class="dl-src g-small"><span>${UI[lang].sources}:</span> GIA — <a href="https://4cs.gia.edu/en-us/blog/guide-diamond-shapes-engagement-rings/" rel="noopener">${lang === "he" ? "מדריך צורות היהלום" : "Guide to Diamond Shapes"}</a>, <a href="https://www.gia.edu/gems-gemology/fall-2024-fancy-shaped-diamonds" rel="noopener">Gems &amp; Gemology, Fall 2024</a>, <a href="https://4cs.gia.edu/en-us/diamond-cut/" rel="noopener">${lang === "he" ? "ליטוש היהלום" : "Diamond Cut"}</a>; IGI — <a href="https://www.igi.org/" rel="noopener">igi.org</a>.</p>`;
const toolsList = (lang, base) => `<ul class="dl-tools">${TOOLS.map(([slug, t]) => `<li><a href="@/${base}diamonds/${slug}/"><span class="dl-tools-t">${t[lang][0]}</span><span class="dl-tools-d">${t[lang][1]}</span>${ARROW}</a></li>`).join("")}</ul>`;
const faqBlock = (list) => `<div class="g-faq">${list.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join("")}</div>`;
const faqLD = (list) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q.replace(/<[^>]+>/g, ""), acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) });
const ORG = { "@type": "Organization", name: "SILAVU" };

/* the bars: face-up area at about 1 ct for all twelve, this shape marked */
function sizeBars(lang, cur) {
  const U = UI[lang], L = lang === "he" ? 1 : 0, max = Math.max(...SHAPES.map((k) => SD[k].n.area));
  const rows = SHAPES.filter((k) => k !== "baguette").sort((a, b) => SD[b].n.area - SD[a].n.area).map((k) => `<li class="${k === cur ? "on" : ""}"><span class="dl-bar-n">${NAMES[k][L]}</span><span class="dl-bar"><i style="width:${(SD[k].n.area / max * 100).toFixed(1)}%"></i></span><span class="dl-bar-v g-num">${bdi(SD[k].n.area + " " + U.mm2)}</span></li>`).join("");
  return `<ul class="dl-bars" aria-label="${U.sizeH}">${rows}</ul>`;
}
/* the length-to-width range drawn: three outlines, low · typical · high */
function lwDraw(lang, k) {
  const r = SD[k].n.lwDraw; if (!r) return "";
  const base = SD[k].n.lwBase, U = UI[lang];
  const fig = (x) => { let sy = x / base, sx = 1; const m = Math.max(sx, sy); sx /= m; sy /= m; return `<figure><svg viewBox="0 0 40 40" aria-hidden="true"><g transform="translate(20 20) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-20 -20)"><path d="${PATH[k]}" vector-effect="non-scaling-stroke"/></g></svg><figcaption class="g-num">${bdi(n2(x) + " : 1")}</figcaption></figure>`; };
  return `<div class="dl-lw" role="img" aria-label="${esc(U.lwDraw + ": " + r.map(n2).join(", "))}">${r.map(fig).join("")}</div>`;
}

function shapePage(k, lang) {
  const he = lang === "he", L = he ? 1 : 0, U = UI[lang], C = SD[k][lang], N = SD[k].n, base = he ? "he/" : "", i = SHAPES.indexOf(k);
  const prev = SHAPES[(i + 11) % 12], next = SHAPES[(i + 1) % 12];
  const path = `${base}diamonds/${SLUG[k]}/`, alt = he ? `diamonds/${SLUG[k]}/` : `he/diamonds/${SLUG[k]}/`;
  const extra = (N.extra || []).map(([en, h, v]) => `<tr><th scope="row">${he ? h : en}</th><td>${bdi(v)}</td></tr>`).join("");
  const body = `<link rel="stylesheet" href="@/assets/diamonds.css">
<article class="dl dl-shape" data-shape="${k}">
  <header class="g-wrap dl-head">
    <p class="g-k">${U.chapter}</p>
    <h1 class="g-h1">${C.h1}</h1>
    <p class="g-lede">${C.answer}</p>
    <dl class="dl-facts">
      <div><dt>${U.family}</dt><dd>${FAM[lang][FAMILY[k]]}</dd></div>
      <div><dt>${U.facetsK}</dt><dd class="g-num">${bdi(N.facets)}</dd></div>
      <div><dt>${U.lwK}</dt><dd class="g-num">${bdi(N.lwT)}</dd></div>
      <div><dt>${U.areaK}</dt><dd class="g-num">${bdi("≈ " + N.area + " " + U.mm2)} <span class="g-small">${bdi(N.rel + "%")} ${U.ofRound}</span></dd></div>
    </dl>
  </header>
  <section class="dl-view" aria-label="${esc(NAMES[k][0 + L])}">
    ${viewer(lang, k, true)}
    <p class="g-wrap g-small dl-view-note">${U.viewerNote}</p>
  </section>
  <section class="g-sec g-wrap dl-row"><div><h2 class="g-h2">${U.history}</h2>${still(k, 600, he ? `יהלום ${NAMES[k][1]} במבט מלמעלה, הדמיה תלת־ממדית` : `${NAMES[k][0]} diamond seen face-up, 3D render`, "dl-hist-img")}</div><div class="g-prose">${P(C.history)}</div></section>
  <section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.facetH}</h2><div class="g-prose">${P(C.facets)}</div></section>
  <section class="g-sec g-wrap dl-row dl-big"><h2 class="g-h2">${U.lookH}</h2><div class="g-prose">${P(C.look)}</div></section>
  <section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.propsH}</h2><div class="dl-props">
    <div class="g-table-wrap"><table class="g-table dl-ptable"><tbody>
      <tr><th scope="row">${U.lwK}</th><td>${bdi(N.lwT)}</td></tr>
      <tr><th scope="row">${U.tableK}</th><td>${bdi(N.table)}</td></tr>
      <tr><th scope="row">${U.depthK}</th><td>${bdi(N.depth)}</td></tr>${extra}
      <tr><th scope="row">${U.facetsK}</th><td>${bdi(N.facets)}</td></tr>
    </tbody></table></div>
    ${lwDraw(lang, k)}
    <div class="g-prose">${P(C.props)}<p class="g-small">${U.propsNote}</p></div>
  </div></section>
  <section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.colourH}</h2><div class="g-prose">${P(C.colour)}</div></section>
  ${C.bowtie && C.bowtie.length ? `<section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.bowH}</h2><div class="g-prose">${P(C.bowtie)}</div></section>` : ""}
  <section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.sizeH}</h2><div><div class="g-prose">${P(C.size)}<p class="g-small">${U.sizeLead}</p></div>${sizeBars(lang, k)}</div></section>
  <section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.setH}</h2><div class="g-prose">${P(C.settings)}</div></section>
  <section class="g-sec g-wrap dl-pc">
    <div><h2 class="g-h3">${U.prosH}</h2><ul class="dl-list">${C.pros.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div><h2 class="g-h3">${U.consH}</h2><ul class="dl-list dl-list-c">${C.cons.map((x) => `<li>${x}</li>`).join("")}</ul></div>
  </section>
  <section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.buyH}</h2><div><ul class="dl-list">${C.buy.map((x) => `<li>${x}</li>`).join("")}</ul></div></section>
  <section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.faqH}</h2>${faqBlock(C.faq)}</section>
  <nav class="g-wrap dl-nb" aria-label="${U.shapes}">
    <a class="dl-nb-a" href="@/${base}diamonds/${SLUG[prev]}/" rel="prev">${still(prev, 300, "")}<span class="g-k">${U.prev}</span><span class="dl-nb-n">${NAMES[prev][L]}</span></a>
    <a class="dl-nb-a dl-nb-all" href="@/${base}diamonds/"><span class="g-k">${U.lib}</span><span class="dl-nb-n">${U.allShapes}</span></a>
    <a class="dl-nb-a dl-nb-next" href="@/${base}diamonds/${SLUG[next]}/" rel="next">${still(next, 300, "")}<span class="g-k">${U.next}</span><span class="dl-nb-n">${NAMES[next][L]}</span></a>
  </nav>
  <section class="g-wrap dl-toolsec"><h2 class="g-h2">${U.toolsH}</h2>${toolsList(lang, base)}</section>
  <div class="g-wrap"><div class="g-next">
    <div class="g-acts"><a class="g-btn solid" href="@/${base}diamonds/find-your-diamond/">${U.find} ${ARROW}</a><a class="g-btn" href="@@/test69/#concierge">${U.cta}</a></div>
    ${sources(lang)}
  </div></div>
</article>`;
  return {
    path, lang, alt, chapter: "diamonds", mod: "diamonds", title: C.title, description: C.desc,
    crumbs: [[he ? "יהלומים" : "Diamonds", `${base}diamonds/`], [NAMES[k][L], path]],
    og: `@@/guide01/media/diamonds/${k}-600.webp`,
    schema: [{ "@context": "https://schema.org", "@type": "Article", headline: C.h1.replace(/<[^>]+>/g, ""), description: C.desc, inLanguage: he ? "he" : "en-GB", publisher: ORG, image: `https://jonicoderx.github.io/isracard/guide02/media/diamonds/${k}-600.webp`, about: { "@type": "Thing", name: NAMES[k][0] + " diamond" } }, faqLD(C.faq)],
    body,
  };
}

/* ───────────────────────── diamonds/ — the library ───────────────────────── */
const MAIN = {
  en: {
    title: "Diamond Shapes: The Diamond Library in 3D | SILAVU",
    desc: "Twelve diamond shapes modelled facet by facet in real time: round, oval, emerald, pear and more, with proportions, bow-tie notes and face-up size per carat.",
    h1: "The Diamond Library",
    lede: "A diamond’s shape is its outline seen from above; its cut style is the pattern of facets that gives it light. There are twelve classic shapes. Round brilliants return the most light; elongated shapes look larger per carat; step cuts trade sparkle for clarity and calm. Turn each one below, move the light, and look closely.",
    styleK: "Shape is not cut", styleH: "Three ways of shaping light",
    styles: [
      ["brilliant", "Brilliant", "Many triangular and kite-shaped facets radiating from the centre break light into bright, fast-moving flashes and spectral colour. Forgiving of small inclusions and a little body colour.", ["round", "oval", "cushion", "pear", "marquise", "heart", "trillion"]],
      ["step", "Step", "Long, parallel facets in rows, like the steps of a staircase, give broad flashes and deep, mirror-like reflections. Calm and architectural; they show clarity and colour plainly.", ["emerald", "asscher", "baguette"]],
      ["mixed", "Mixed", "Brilliant and step ideas combined — often a brilliant-style pavilion under a square or rectangular outline — for lively sparkle with clean, tailored corners.", ["princess", "radiant"]],
    ],
    indexK: "The twelve shapes", indexH: "Choose a shape to study",
    chooseK: "Choosing", chooseH: "Four questions that settle most choices",
    choose: [
      ["Sparkle or serenity?", "If you love lively, scintillating light, look at brilliant cuts: round, oval, cushion, pear, marquise, heart. If you prefer long, quiet flashes and a sense of depth, look at the step cuts: emerald, Asscher, baguette."],
      ["How large should it look?", "Weight is not size. For the same carat, elongated shapes — marquise, oval, emerald — usually spread across more of the finger than a round, while deep shapes such as Asscher and cushion often face up smaller. The carat-size tool shows this in millimetres."],
      ["Where will it be worn?", "Pointed tips (pear, marquise, heart, princess corners, trillion) need protecting prongs or a bezel. For a ring worn every day, cut corners and rounded outlines are the more forgiving choice."],
      ["What should the budget favour?", "Round brilliants usually cost the most per carat, partly because more of the rough crystal is lost in cutting them. Fancy shapes often cost less for the same weight — which can buy size, or a better colour and clarity."],
    ],
    tableK: "Side by side", tableH: "The twelve shapes compared",
    th: ["Shape", "Cut family", "Typical length : width", "Face-up area at about 1 ct", "Bow-tie"],
    bow: { yes: "Often", some: "Possible", no: "No" },
    tableNote: "Face-up areas are approximate, computed from typical 1 ct dimensions of well-proportioned stones; real stones vary with their proportions, often by 5–10%. The baguette is rarely cut as large as a carat and is shown here for completeness.",
    toolsK: "Instruments", toolsH: "Tools for choosing well",
    faq: [
      ["Which diamond shape sparkles the most?", "The round brilliant. Its facet arrangement was refined over a century for light return, and it is the only shape for which GIA issues a cut grade (from Excellent to Poor). Well-cut ovals, cushions and radiants come close in liveliness, each with its own character."],
      ["Which diamond shape looks biggest for its weight?", "Elongated shapes with modest depth: marquise, oval and pear, and among step cuts the emerald. Their length spreads the same weight over more of the finger. Deep shapes such as Asscher, cushion and princess tend to look smaller per carat."],
      ["What is the difference between shape and cut?", "Shape is the outline you see from above (round, oval, pear…). Cut describes the facet style (brilliant, step or mixed) and the quality of proportions, symmetry and polish that decide how the stone handles light."],
      ["Are fancy shapes graded for cut?", "GIA grades cut only for standard round brilliants; for fancy shapes its reports give polish and symmetry, with proportions to judge from. Some laboratories, including IGI, publish their own guidelines for fancy shapes. In every case, looking at the stone itself matters most."],
      ["Which shapes are most durable for everyday wear?", "Shapes without sharp points: round, oval, cushion, emerald, Asscher and radiant (whose corners are cut). Points on pears, marquises, hearts, princesses and trillions are perfectly wearable when protected by a well-made setting."],
    ],
    next: "Not sure where to begin? A few questions about taste and setting narrow the twelve down to two or three.",
  },
  he: {
    title: "צורות יהלומים: ספריית היהלומים בתלת־ממד | SILAVU",
    desc: "שתים־עשרה צורות יהלום, בנויות פאה אחר פאה ומוארות בזמן אמת: עגול, אובל, אמרלד, טיפה ועוד — עם פרופורציות, אפקט הפפיון וגודל נראה לקראט.",
    h1: "ספריית היהלומים",
    lede: "צורת היהלום היא קו המתאר שלו במבט מלמעלה; סגנון הליטוש הוא דפוס הפאות שמעניק לו את האור. יש שתים־עשרה צורות קלאסיות. הבריליאנט העגול מחזיר הכי הרבה אור, צורות מוארכות נראות גדולות יותר לכל קראט, וליטושי מדרגות מוותרים על מעט נצנוץ לטובת שקיפות ושקט. סובבו כל אחת מהן כאן, הזיזו את האור והתקרבו.",
    styleK: "צורה איננה ליטוש", styleH: "שלוש דרכים לעצב אור",
    styles: [
      ["brilliant", "בריליאנט", "פאות רבות, משולשות ודמויות עפיפון, היוצאות מן המרכז, מפרקות את האור להבזקים בהירים ומהירים ולצבעי קשת. סלחני להכללות קטנות ולמעט גוון.", ["round", "oval", "cushion", "pear", "marquise", "heart", "trillion"]],
      ["step", "מדרגות", "פאות ארוכות ומקבילות בשורות, כמו מדרגות, יוצרות הבזקים רחבים והשתקפויות עמוקות כמו במראות. רגוע ואדריכלי; מראה את הניקיון ואת הצבע בגלוי.", ["emerald", "asscher", "baguette"]],
      ["mixed", "משולב", "רעיונות של בריליאנט ושל מדרגות יחד — לרוב חלק תחתון בסגנון בריליאנט מתחת לקו מתאר ריבועי או מלבני — לנצנוץ חי עם פינות נקיות ומדויקות.", ["princess", "radiant"]],
    ],
    indexK: "שתים־עשרה הצורות", indexH: "בחרו צורה ללמוד עליה",
    chooseK: "הבחירה", chooseH: "ארבע שאלות שמכריעות את רוב הבחירות",
    choose: [
      ["נצנוץ או שלווה?", "אם אתם אוהבים אור חי ומרצד, הסתכלו על ליטושי הבריליאנט: עגול, אובל, קושן, טיפה, מרקיזה ולב. אם אתם מעדיפים הבזקים ארוכים ושקטים ותחושת עומק, הסתכלו על ליטושי המדרגות: אמרלד, אשר ובאגט."],
      ["כמה גדול הוא צריך להיראות?", "משקל איננו גודל. באותו משקל, צורות מוארכות — מרקיזה, אובל, אמרלד — פרושות בדרך כלל על יותר מן האצבע מאשר עגול, ואילו צורות עמוקות כמו אשר וקושן נראות לא פעם קטנות יותר. כלי הקראט והגודל מראה זאת במילימטרים."],
      ["איפה הוא ייענד?", "קצוות מחודדים (טיפה, מרקיזה, לב, פינות הפרינסס, טריליון) צריכים שיני הגנה או מסגרת. לטבעת לשימוש יומיומי, פינות קטומות וקווי מתאר מעוגלים סלחניים יותר."],
      ["למה כדאי שהתקציב ילך?", "בריליאנט עגול עולה בדרך כלל הכי הרבה לקראט, בין השאר משום שבליטושו הולך לאיבוד חלק גדול יותר מן הגביש הגולמי. צורות מיוחדות עולות לרוב פחות באותו משקל — וההפרש יכול לקנות גודל, או צבע וניקיון טובים יותר."],
    ],
    tableK: "זו לצד זו", tableH: "שתים־עשרה הצורות בהשוואה",
    th: ["צורה", "משפחת ליטוש", "יחס אורך לרוחב טיפוסי", "שטח פנים בכקראט אחד", "פפיון"],
    bow: { yes: "לעיתים קרובות", some: "אפשרי", no: "לא" },
    tableNote: "שטחי הפנים משוערים, מחושבים לפי מידות טיפוסיות של אבנים בפרופורציות טובות במשקל של כקראט אחד; אבנים אמיתיות משתנות לפי הפרופורציות שלהן, לא פעם ב־5–10%. באגט כמעט שאינו מלוטש בגודל של קראט, והוא מופיע כאן לשם השלמות.",
    toolsK: "כלים", toolsH: "כלים לבחירה נכונה",
    faq: [
      ["איזו צורת יהלום מנצנצת הכי הרבה?", "הבריליאנט העגול. סידור הפאות שלו שוכלל במשך מאה שנה כדי להחזיר כמה שיותר אור, והוא הצורה היחידה שעבורה GIA מעניק דירוג ליטוש (מ־Excellent ועד Poor). אובל, קושן ורדיאנט מלוטשים היטב מתקרבים אליו בחיוניות, כל אחד באופיו."],
      ["איזו צורה נראית הכי גדולה ביחס למשקלה?", "צורות מוארכות בעומק מתון: מרקיזה, אובל וטיפה, ומבין ליטושי המדרגות — האמרלד. האורך שלהן פורש את אותו משקל על פני יותר מן האצבע. צורות עמוקות כמו אשר, קושן ופרינסס נוטות להיראות קטנות יותר לכל קראט."],
      ["מה ההבדל בין צורה לליטוש?", "הצורה היא קו המתאר שרואים מלמעלה (עגול, אובל, טיפה…). הליטוש מתאר את סגנון הפאות (בריליאנט, מדרגות או משולב) ואת איכות הפרופורציות, הסימטריה והפוליש, שקובעים איך האבן מתנהגת באור."],
      ["האם צורות מיוחדות מקבלות דירוג ליטוש?", "GIA מדרג ליטוש רק לבריליאנט עגול סטנדרטי; בצורות מיוחדות הדוח מציין פוליש וסימטריה, ואת הפרופורציות אפשר לשפוט בעצמכם. מעבדות אחרות, ובהן IGI, מפרסמות קווים מנחים משלהן לצורות מיוחדות. בכל מקרה, המבט באבן עצמה חשוב מכול."],
      ["אילו צורות עמידות יותר לשימוש יומיומי?", "צורות בלי קצוות חדים: עגול, אובל, קושן, אמרלד, אשר ורדיאנט (שפינותיו קטומות). הקצוות של טיפה, מרקיזה, לב, פרינסס וטריליון מתאימים לחלוטין לענידה כשהם מוגנים בשיבוץ עשוי היטב."],
    ],
    next: "לא בטוחים מאיפה להתחיל? כמה שאלות על טעם ועל שיבוץ מצמצמות את השתים־עשרה לשתיים או שלוש.",
  },
};

function mainPage(lang) {
  const he = lang === "he", L = he ? 1 : 0, U = UI[lang], M = MAIN[lang], base = he ? "he/" : "", path = `${base}diamonds/`;
  const styles = M.styles.map(([id, h, p, list]) => `<div class="dl-style"><h3 class="g-h3">${h}</h3><p>${p}</p><p class="dl-style-l">${list.map((k) => `<a href="@/${base}diamonds/${SLUG[k]}/">${NAMES[k][L]}</a>`).join("<span aria-hidden=\"true\"> · </span>")}</p></div>`).join("");
  const index = SHAPES.map((k) => `<li class="dl-rise"><a href="@/${base}diamonds/${SLUG[k]}/">${still(k, 300, he ? `יהלום בצורת ${NAMES[k][1]}, הדמיה תלת־ממדית` : `${NAMES[k][0]} diamond, 3D render`)}<span class="dl-ix-n">${NAMES[k][L]}</span><span class="dl-ix-d">${SD[k][lang].line}</span></a></li>`).join("");
  const rows = SHAPES.map((k) => { const N = SD[k].n; return `<tr><th scope="row"><a href="@/${base}diamonds/${SLUG[k]}/">${NAMES[k][L]}</a></th><td>${FAM[lang][FAMILY[k]]}</td><td>${bdi(N.lwT)}</td><td>${bdi("≈ " + N.area + " " + U.mm2 + " · " + N.rel + "%")}</td><td>${M.bow[N.bow]}</td></tr>`; }).join("");
  const body = `<link rel="stylesheet" href="@/assets/diamonds.css">
<article class="dl dl-main">
  <header class="g-wrap dl-head dl-head-main">
    <p class="g-k">${U.chapter}</p>
    <h1 class="g-h1">${M.h1}</h1>
    <p class="g-lede">${M.lede}</p>
  </header>
  <section class="dl-view dl-hero" aria-label="${U.lib}">
    ${viewer(lang, "round", false)}
    <div class="g-wrap dl-more"><a data-dv-more data-tpl="${esc(UI.en.readMore)}" data-tpl-he="${esc(UI.he.readMore)}" href="@/${base}diamonds/round/"><span>${U.readMore.replace("%", NAMES.round[L])}</span>${ARROW}</a><p class="g-small">${U.viewerNote}</p></div>
  </section>
  <section class="g-sec g-wrap"><p class="g-k">${M.styleK}</p><h2 class="g-h2">${M.styleH}</h2><div class="dl-styles">${styles}</div></section>
  <section class="g-sec g-wrap"><p class="g-k">${M.indexK}</p><h2 class="g-h2">${M.indexH}</h2><ul class="dl-index">${index}</ul></section>
  <section class="g-sec g-wrap dl-row"><div><p class="g-k">${M.chooseK}</p><h2 class="g-h2">${M.chooseH}</h2></div><dl class="dl-q">${M.choose.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl></section>
  <section class="g-sec g-wrap"><p class="g-k">${M.tableK}</p><h2 class="g-h2">${M.tableH}</h2>
    <div class="g-table-wrap"><table class="g-table dl-ctable"><thead><tr>${M.th.map((t) => `<th scope="col">${t}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
    <p class="g-small dl-tnote">${M.tableNote}</p></section>
  <section class="g-sec g-wrap"><p class="g-k">${M.toolsK}</p><h2 class="g-h2">${M.toolsH}</h2>${toolsList(lang, base)}</section>
  <section class="g-sec g-wrap dl-row"><h2 class="g-h2">${U.faqH}</h2>${faqBlock(M.faq)}</section>
  <div class="g-wrap"><div class="g-next">
    <p class="g-lede">${M.next}</p>
    <div class="g-acts"><a class="g-btn solid" href="@/${base}diamonds/find-your-diamond/">${U.find} ${ARROW}</a><a class="g-btn" href="@@/test69/#concierge">${U.cta2}</a></div>
    ${sources(lang)}
  </div></div>
</article>`;
  return {
    path, lang, alt: he ? "diamonds/" : "he/diamonds/", chapter: "diamonds", mod: "diamonds", title: M.title, description: M.desc,
    crumbs: [[he ? "יהלומים" : "Diamonds", path]], og: "@@/guide01/media/diamonds/round-600.webp",
    schema: [
      { "@context": "https://schema.org", "@type": "ItemList", name: M.h1, itemListElement: SHAPES.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: NAMES[k][L], url: `https://jonicoderx.github.io/isracard/guide01/${base}diamonds/${SLUG[k]}/` })) },
      faqLD(M.faq),
    ],
    body,
  };
}

/* in Hebrew text, numeric ranges and dimensions (0.90–1.10, 7.7–8.0 × 5.6–5.8, 1:1) are isolated so that the
   bidirectional algorithm keeps them in reading order */
const isoNums = (html) => { let inBdi = 0; return html.split(/(<[^>]+>)/).map((t) => {
  if (t.startsWith("<")) { if (/^<bdi\b/.test(t)) inBdi++; else if (t === "</bdi>") inBdi--; return t; }
  return inBdi ? t : t.replace(/\d+(?:\.\d+)?(?:\s?[–×:]\s?\d+(?:\.\d+)?)+(?:\s?[%°])?/g, (m) => `<bdi>${m}</bdi>`); }).join(""); };
const pages = [];
for (const lang of ["en", "he"]) { pages.push(mainPage(lang)); for (const k of SHAPES) pages.push(shapePage(k, lang)); }
for (const p of pages) if (p.lang === "he") p.body = isoNums(p.body);
export default pages;
