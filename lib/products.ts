/* ------------------------------------------------------------------
   Provident product catalogue (from the client's own product photos).
   ‼ Names / features: client-umaayi confirm cheyyanam.
   Puthiya product: ithil oru vari kootuka + /public/p/<id>.webp image.
------------------------------------------------------------------- */

export type Category = { id: string; name: string; blurb: string; tone: string; hero: string };
export type Product = { id: string; cat: string; name: string; features: string[] };

export const CATEGORIES: Category[] = [
  { id: "chairs", name: "Dental Chairs", blurb: "Chair-mounted units with LED light, delivery system and assistant stool — the heart of every clinic.", tone: "#e4f1ec", hero: "chair-chamundi-plus" },
  { id: "endo", name: "Endodontics", blurb: "Endo motors and apex locators for precise, comfortable root canal treatment.", tone: "#e7eff3", hero: "endo-motor-wireless" },
  { id: "imaging", name: "Imaging & Digital", blurb: "RVG sensors and intraoral cameras for clear diagnosis and patient education.", tone: "#e6eef1", hero: "i-sensor" },
  { id: "handpieces", name: "Handpieces & Motors", blurb: "Air motors, straight and contra-angle handpieces, portable turbine units and lab micromotors.", tone: "#eef1ee", hero: "portable-turbine" },
  { id: "restorative", name: "Restorative", blurb: "LED curing lights for fast, even polymerisation.", tone: "#ecf0f5", hero: "curing-light" },
  { id: "surgery", name: "Surgery & Laser", blurb: "Dental lasers and implant motors for advanced procedures.", tone: "#e9f0ee", hero: "laser-lx16" },
  { id: "sterilization", name: "Sterilization & Hygiene", blurb: "UV chambers, ultrasonic cleaners and water distillers for a safe sterilization zone.", tone: "#e5f0ed", hero: "uv-chamber" },
  { id: "infrastructure", name: "Clinic Infrastructure", blurb: "Suction systems, trolleys and operating stools that keep the clinic running.", tone: "#edf1ef", hero: "mobile-suction" },
];

export const PRODUCTS: Product[] = [
  { id: "chair-chamundi-plus", cat: "chairs", name: "Chamundi Plus Chair Unit", features: ["Chair-mounted unit", "LED operating light", "Assistant stool included"] },
  { id: "chair-meenakshi", cat: "chairs", name: "Meenakshi Chair Unit", features: ["Chair-mounted unit", "Delivery system with tray", "Assistant stool included"] },
  { id: "chair-chamundi-magic", cat: "chairs", name: "Chamundi Magic Chair Unit", features: ["Chair-mounted unit", "X-ray viewer arm", "Assistant stool included"] },

  { id: "endo-motor-wireless", cat: "endo", name: "Wireless Endo Motor ax-i-48", features: ["5 working modes", "Manual reverse mode", "9 preset memory procedures"] },
  { id: "endo-mate-dt", cat: "endo", name: "NSK Endo-Mate DT", features: ["Set with MP 1:16 head", "Digital display", "230 V"] },
  { id: "endo-pace-pro", cat: "endo", name: "Endo Pace Pro", features: ["Cordless endo motor", "Charging base"] },
  { id: "endo-motor", cat: "endo", name: "Cordless Endo Motor", features: ["Cordless handpiece", "Charging base"] },
  { id: "apex-locator", cat: "endo", name: "Apex Locator", features: ["Colour display", "Can pair with endo motor"] },

  { id: "rvg-sensor", cat: "imaging", name: "RVG Sensor", features: ["Digital intraoral sensor", "Wall holder"] },
  { id: "i-sensor", cat: "imaging", name: "i-Sensor RVG", features: ["Digital intraoral sensor", "USB connection"] },
  { id: "intraoral-camera", cat: "imaging", name: "M978 Intraoral Camera", features: ["17\" monitor", "1080P HD sensor, auto focus", "VGA, HDMI, USB & video input"] },

  { id: "air-motor", cat: "handpieces", name: "Air Motor", features: ["Low noise", "Durable", "Easy to maintain"] },
  { id: "straight-handpiece", cat: "handpieces", name: "NSK Straight Handpiece", features: ["Straight nose cone", "For low-speed motors"] },
  { id: "contra-angle", cat: "handpieces", name: "Contra-angle Handpiece", features: ["Up to 40,000 rpm", "58 g"] },
  { id: "portable-turbine", cat: "handpieces", name: "Portable Turbine Unit", features: ["Compact, portable", "Pressure gauge & foot control"] },
  { id: "portable-unit", cat: "handpieces", name: "Portable Dental Unit", features: ["Suitcase design", "For camps and home visits"] },
  { id: "lab-micromotor", cat: "handpieces", name: "Lab Micromotor", features: ["Speed control dial", "Foot pedal"] },

  { id: "curing-light", cat: "restorative", name: "LED Curing Light", features: ["Cordless", "Charging base"] },
  { id: "curing-light-1s", cat: "restorative", name: "1-Second Curing Light", features: ["Alloy light guide rod", "4 light intensity modes", "18 intensity levels"] },

  { id: "laser-lx16", cat: "surgery", name: "LX16 Plus Laser", features: ["Three wavelengths", "Semiconductor laser therapy"] },
  { id: "implanter", cat: "surgery", name: "Implanter", features: ["Implant motor with foot control", "Precision, strength, safety"] },

  { id: "uv-chamber", cat: "sterilization", name: "UV Chamber", features: ["Multi-tray storage", "UV-C sterilized storage"] },
  { id: "ultrasonic-cleaner", cat: "sterilization", name: "Codyson Ultrasonic Cleaner CD-4820", features: ["Stainless steel tank", "Digital timer, 5 cycles", "Heating function"] },
  { id: "water-distiller", cat: "sterilization", name: "Water Distiller", features: ["Distilled water for autoclaves", "Glass collection jar"] },

  { id: "suction-system", cat: "infrastructure", name: "Wet-line Suction System", features: ["High-power suction motor", "Models for 2–6 chairs"] },
  { id: "mobile-suction", cat: "infrastructure", name: "Mobile Suction Unit", features: ["On castors", "High & low volume tips"] },
  { id: "dental-trolley", cat: "infrastructure", name: "3-Layer Dental Trolley", features: ["Aluminium frame", "Power socket", "Easy-move wheels"] },
  { id: "operating-stool", cat: "infrastructure", name: "Comfort Operating Stool", features: ["Ergonomic backrest", "Adjustable height"] },
];

export const productsIn = (cat: string) => PRODUCTS.filter((p) => p.cat === cat);

