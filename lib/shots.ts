/** AI-generated product photography (Google Flow · Nano Banana 3), made from the real product photo as reference.
    clinic = the product placed in a Kerala clinic setting (16:9) — this is the main view on the site.
    studio = optional clean studio shot (square); without it the "Product" view uses the cut-out in /p-square.
    pos = object-position for cropping the clinic photo so the product stays in frame.
    Products not listed here fall back to the cut-out in /p-square. */
export const SHOTS: Record<string, { studio?: string; clinic?: string; place?: string; pos?: string }> = {
  "chair-chamundi-plus": { studio: "/p-studio/chair-chamundi-plus.webp", clinic: "/p-clinic/chair-chamundi-plus.webp", place: "Operatory", pos: "42% 55%" },
  "endo-pace-pro": { studio: "/p-studio/endo-pace-pro.webp", clinic: "/p-clinic/endo-pace-pro.webp", place: "Doctor's side cabinet", pos: "82% 50%" },
  "uv-chamber": { studio: "/p-studio/uv-chamber.webp", clinic: "/p-clinic/uv-chamber.webp", place: "Sterilization area", pos: "62% 50%" },
  "apex-locator": { clinic: "/p-clinic/apex-locator.webp", place: "Doctor\'s side cabinet", pos: "55% 55%" },
  "curing-light": { clinic: "/p-clinic/curing-light.webp", place: "Doctor\'s side cabinet", pos: "52% 55%" },
  "air-motor": { clinic: "/p-clinic/air-motor.webp", place: "Instrument tray", pos: "68% 55%" },
  "laser-lx16": { clinic: "/p-clinic/laser-lx16.webp", place: "Doctor\'s side cabinet", pos: "42% 55%" },
  "dental-trolley": { clinic: "/p-clinic/dental-trolley.webp", place: "Beside the chair", pos: "16% 55%" },
  "implanter": { clinic: "/p-clinic/implanter.webp", place: "Implant surgery room", pos: "65% 55%" },
  "lab-micromotor": { clinic: "/p-clinic/lab-micromotor.webp", place: "Dental lab bench", pos: "0% 55%" },
  "rvg-sensor": { clinic: "/p-clinic/rvg-sensor.webp", place: "Wall holder by the chair", pos: "0% 55%" },
  "suction-system": { clinic: "/p-clinic/suction-system.webp", place: "Utility room", pos: "23% 55%" },
  "i-sensor": { clinic: "/p-clinic/i-sensor.webp", place: "Doctor\'s side cabinet", pos: "6% 55%" },
  "operating-stool": { clinic: "/p-clinic/operating-stool.webp", place: "Operatory", pos: "10% 55%" },
  "endo-mate-dt": { clinic: "/p-clinic/endo-mate-dt.webp", place: "Doctor\'s side cabinet", pos: "48% 55%" },
  "contra-angle": { clinic: "/p-clinic/contra-angle.webp", place: "Doctor\'s side cabinet", pos: "16% 55%" },
  "intraoral-camera": { clinic: "/p-clinic/intraoral-camera.webp", place: "Chair-mounted monitor", pos: "48% 55%" },
  "curing-light-1s": { clinic: "/p-clinic/curing-light-1s.webp", place: "Doctor\'s side cabinet", pos: "42% 55%" },
  "mobile-suction": { clinic: "/p-clinic/mobile-suction.webp", place: "Beside the chair", pos: "16% 55%" },
  "endo-motor-wireless": { clinic: "/p-clinic/endo-motor-wireless.webp", place: "Doctor\'s side cabinet", pos: "42% 55%" },
  "portable-turbine": { clinic: "/p-clinic/portable-turbine.webp", place: "Doctor\'s side cabinet", pos: "0% 55%" },
  "portable-unit": { clinic: "/p-clinic/portable-unit.webp", place: "Operatory", pos: "6% 55%" },
  "chair-chamundi-magic": { clinic: "/p-clinic/chair-chamundi-magic.webp", place: "Operatory", pos: "0% 55%" },
  "straight-handpiece": { clinic: "/p-clinic/straight-handpiece.webp", place: "Instrument tray", pos: "26% 55%" },
  "ultrasonic-cleaner": { clinic: "/p-clinic/ultrasonic-cleaner.webp", place: "Sterilization area", pos: "0% 55%" },
  "water-distiller": { clinic: "/p-clinic/water-distiller.webp", place: "Sterilization area", pos: "65% 55%" },
  "chair-meenakshi": { clinic: "/p-clinic/chair-meenakshi.webp", place: "Operatory", pos: "16% 55%" },
  "endo-motor": { clinic: "/p-clinic/endo-motor.webp", place: "Doctor\'s side cabinet", pos: "55% 55%" },
};
