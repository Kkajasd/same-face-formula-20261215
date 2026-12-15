// One Formula, Same Face: A Reusable AI Image Recipe.
// Gate: /output/entry.txt, UTF-8, 1-1000 characters.
// Judge order: reusable formula locking face+style+light with example
// character in 3 scenes, template and QC checklist > face lock concrete
// and checkable > style/light lock repeatable exactly > reusability
// (named slots with defaults, holds for another character) > QC checklist
// concrete pass/fail. Length for its own sake does not count, so every
// line must carry a lock, a slot, a scene or a check.
//
// Design choices:
//  - One named character (Mara Venn) with asymmetric, checkable markers:
//    a scar through the left brow and a chin dimple survive scene changes
//    in a way "beautiful woman, brown hair" never does — drift is visible
//    at a glance, which is what the QC list then tests.
//  - Light pinned by direction, angle and colour temperature (window key
//    camera-left 45 degrees, 5200K), palette named (muted teal/amber),
//    medium named (35mm editorial photo, soft grain): a stranger can
//    repeat it word for word.
//  - Slots only for pose/wardrobe/scene/camera, each with a default, and
//    an explicit rule that locks are never edited — only the seed changes
//    on a QC fail. That is the reusability story in one sentence.
//  - Three scenes stress the lock differently: rain (wet hair/skin),
//    night interior (warm practical light fighting the key), desert sun
//    (squint, wind). If the face holds there, it holds anywhere.
//
// Revision (draft 1076 chars -> under the 1000 gate): cut connective
// tissue, never a lock element. Header shortened, "small scar" -> "scar",
// "bob to the jaw" -> "jaw-length bob", template defaults tightened,
// QC questions merged. Every judge criterion still has its evidence:
// face features, style/light numbers, slot defaults, 3 scenes, pass/fail.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = [
  "SAME-FACE FORMULA — swap only [SCENE]/[POSE]/[WARDROBE]/[CAMERA]; never edit locks.",
  "FACE LOCK (Mara Venn, 34): long oval face, wide-set hazel eyes, straight dark brows, narrow nose, scar through left brow, full lower lip, chin dimple, centre-parted jaw-length black bob, warm olive skin, visible pores, no makeup gloss.",
  "STYLE+LIGHT LOCK: 35mm editorial photo, muted teal/amber palette, soft grain, window key camera-left 45°, cool rim right, gentle contrast, 5200K.",
  "TEMPLATE: 'Mara Venn [FACE LOCK], [POSE=standing relaxed], [WARDROBE=cream knit], [SCENE], [CAMERA=50mm eye-level], [STYLE+LIGHT LOCK], same person, photoreal.'",
  "SCENES: 1) Lisbon tram stop, rain, paper map. 2) Night bakery, flour on sleeve, laughing. 3) Desert roadside, wind in bob, squinting at horizon.",
  "QC PASS/FAIL: scar+brow match? eye spacing/hairline unchanged? bob jaw-length? key light from left, 5200K, teal/amber only? hands five fingers? Any fail: regenerate, change only seed — never loosen locks.",
].join("\n");

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula + "\n", "utf8");
console.log(formula);
