import { SPARE_PARTS } from "./spare-parts";
/* ------------------------------------------------------------------
   Provident product catalogue (from the client's own product photos).
   ‼ Names / features: client-umaayi confirm cheyyanam.
   Puthiya product: ithil oru vari kootuka + /public/p/<id>.webp image.
------------------------------------------------------------------- */

export type Category = { id: string; name: string; blurb: string; tone: string; hero: string };
export type Product = { id: string; cat: string; name: string; features: string[]; brand?: string; group?: string; illustrative?: boolean };

export const CATEGORIES: Category[] = [
  { id: "chairs", name: "Dental Chairs", blurb: "Chair-mounted units with operating light, delivery system and operator stool - the heart of every clinic.", tone: "#e4f1ec", hero: "chair-chamundi-plus" },
  { id: "our-chairs", name: "Our Manufactured Chairs", blurb: "Our in-house manufactured dental chair units, photographed in real clinic settings.", tone: "#e5efeb", hero: "own-chair-blue" },
  { id: "endo", name: "Endodontics", blurb: "Endo motors and apex locators for precise, comfortable root canal treatment.", tone: "#e7eff3", hero: "endo-motor-wireless" },
  { id: "imaging", name: "Imaging & Digital", blurb: "Intraoral cameras, digital scanners and chairside monitors for dental imaging.", tone: "#e6eef1", hero: "intraoral-camera" },
  { id: "xray", name: "X-ray & RVG", blurb: "Portable dental X-rays, mounted X-ray units and digital intraoral sensors.", tone: "#e9f0ed", hero: "woodpecker-ai-ray" },
  { id: "handpieces", name: "Handpieces & Motors", blurb: "Airotors, air motors, straight and contra-angle handpieces, portable turbine units and lab micromotors.", tone: "#eef1ee", hero: "portable-turbine" },
  { id: "restorative", name: "Restorative", blurb: "LED curing lights for fast, even polymerisation.", tone: "#ecf0f5", hero: "curing-light" },
  { id: "surgery", name: "Surgery & Laser", blurb: "Dental lasers and implant motors for advanced procedures.", tone: "#e9f0ee", hero: "laser-lx16" },
  { id: "sterilization", name: "Sterilization & Hygiene", blurb: "Autoclaves, UV chambers, ultrasonic cleaners and water distillers for instrument care.", tone: "#e5f0ed", hero: "uv-chamber" },
  { id: "infrastructure", name: "Clinic Infrastructure", blurb: "Suction systems and trolleys that keep the clinic running.", tone: "#edf1ef", hero: "mobile-suction" },
  { id: "compressors", name: "Dental Compressors", blurb: "Explore dental compressed-air equipment options for individual chairs and multi-chair clinics.", tone: "#e6eeed", hero: "compressor-horizontal" },
  {id: "stools",name: "Dental Stools",blurb: "Surgi, saddle and operating stools with selectable rexine upholstery colours.",tone: "#e7f1ed",hero: "confident-surgi-stool"},
  {"id":"lights","name":"Dental Operating Lights","blurb":"Explore overhead dental operating light designs with different lens layouts and controls.","tone":"#edf3f0","hero":"light-6-round"},
  { id: "dermatology", name: "Dermatology Chairs", blurb: "Upholstered treatment chairs for dermatology and aesthetic clinic setups.", tone: "#efece6", hero: "dermatology-white" },
  { id: "spares", name: "Spare Parts", blurb: "Replacement components for dental chairs, handpieces, suction, air systems and electrical controls.", tone: "#e3efe8", hero: "spare-06" },
];

export const PRODUCTS: Product[] = [
  {id: "chair-chamundi-plus", cat: "chairs", name: "Chamundi Plus Chair Unit", brand: "Confident", features: ["Chair-mounted unit", "LED operating light", "Assistant stool included"]},
  {id: "chair-chamundi-magic", cat: "chairs", name: "Chamundi Magic Chair Unit", brand: "Confident", features: ["Chair-mounted unit", "X-ray viewer arm", "Assistant stool included"]},
  {id: "chair-meenakshi", cat: "chairs", name: "Meenakshi Chair Unit", brand: "Confident", features: ["Chair-mounted unit", "Delivery system with tray", "Assistant stool included"]},
  {id: "chair-mookambika", cat: "chairs", name: "Mookambika Dental Chair", brand: "Confident", features: ["Electric chair with LED operating light", "Hanging instrument delivery system", "Dental operator stool"]},
  {id: "chair-wave", cat: "chairs", name: "Wave Dental Chair", brand: "Confident", features: ["Electric dental chair with halogen light", "Porcelain spittoon and hanging delivery system", "Dental operator stool"]},
  { id: "own-chair-yellow", cat: "our-chairs", name: "Yellow Dental Chair Unit", features: ["Yellow upholstery", "Overhead operating light", "Chairside monitor and instrument tray shown"] },
  { id: "own-chair-blue", cat: "our-chairs", name: "Blue Dental Chair Unit", features: ["Blue upholstery", "Overhead operating light", "Glass spittoon and instrument delivery tray shown"] },
  { id: "own-chair-orange", cat: "our-chairs", name: "Orange Dental Chair Unit", features: ["Orange upholstery", "Overhead operating light", "Chairside monitor and hanging instrument delivery system shown"] },
  {id: "confident-surgi-stool",cat: "stools",name: "Surgi Dental Stool",brand: "Confident",features: ["Sculpted backrest","Height adjustment lever","Chrome foot ring and castors"]},
  {id: "saddle-dental-stool",cat: "stools",name: "Saddle Dental Stool",features: ["Split saddle seat","Padded backrest","Chrome foot ring and castors"]},

  {id: "endo-motor-wireless", cat: "endo", name: "Wireless Endo Motor ax-i-48", features: ["5 working modes", "Manual reverse mode", "9 preset memory procedures"]},
  {id: "endo-mate-dt", cat: "endo", name: "Endo-Mate DT", brand: "NSK", features: ["Set with MP 1:16 head", "Digital display", "230 V"]},
  {id: "endo-pace-pro", cat: "endo", name: "Endo Pace Pro", features: ["Cordless endo motor", "Charging base"]},
  {id: "endo-motor", cat: "endo", name: "Cordless Endo Motor", brand: "Woodpecker", features: ["Cordless handpiece", "Charging base"]},
  {id: "apex-locator", cat: "endo", name: "Apex Locator", brand: "Woodpecker", features: ["Colour display", "Can pair with endo motor"]},

  {id: "waldent-intraoral-camera", cat: "imaging", name: "Intraoral Camera with Monitor", brand: "Waldent", features: ["Chairside monitor", "Handheld intraoral camera"]},
  {id: "alpha-m668", cat: "imaging", name: "M668 Intraoral Camera", brand: "Alpha Premium", features: ["17-inch HD screen", "1080P sensor with autofocus", "QR image and video download"]},
  {id: "intraoral-camera", cat: "imaging", name: "M978 Intraoral Camera", brand: "Alpha Premium", features: ["17\" monitor", "1080P HD sensor, auto focus", "VGA, HDMI, USB & video input"]},
  {id: "alpha-m978-plus", cat: "imaging", name: "M978 Plus Intraoral Camera", brand: "Alpha Premium", features: ["17-inch touchscreen monitor", "1080P sensor with autofocus", "Tempered glass monitor"]},
  {id: "confident-digital-arch-3ds", cat: "imaging", name: "Digital Arch 3DS 3.0 Intraoral Scanner", brand: "Confident", features: ["Digital dental impressions","True-colour scanning","USB 3.0 connectivity"]},
  {id: "upcera-flntscan-r1", cat: "imaging", name: "FLNTScan R1 Intraoral Scanner", brand: "UPCERA", features: ["Calibration-free 3D scanning","Metal scanning and margin line tools","Digital model builder"]},

  {id: "air-motor", cat: "handpieces", name: "Air Motor", features: ["Low noise", "Durable", "Easy to maintain"]},
  {id: "straight-handpiece", cat: "handpieces", name: "Straight Handpiece", brand: "NSK", features: ["Straight nose cone", "For low-speed motors"]},
  {id: "contra-angle", cat: "handpieces", name: "Contra-angle Handpiece", features: ["Up to 40,000 rpm", "58 g"]},
  {id: "portable-turbine", cat: "handpieces", name: "Portable Turbine Unit", features: ["Compact, portable", "Pressure gauge & foot control"]},
  {id: "portable-unit", cat: "handpieces", name: "Portable Dental Unit", features: ["Suitcase design", "For camps and home visits"]},
  {id: "lab-micromotor", cat: "handpieces", name: "Lab Micromotor", features: ["Speed control dial", "Foot pedal"]},
  {id: "marathon-micromotor", cat: "handpieces", name: "Dental Micromotor", brand: "Marathon", features: ["Variable-speed control dial","Corded micromotor handpiece","Handpiece rest"]},
  { id: "airotor-standard", cat: "handpieces", name: "Dental Airotor Handpiece", features: ["High-speed air turbine type", "Confirm coupling and bur compatibility"] },
  { id: "airotor-led", cat: "handpieces", name: "LED Airotor Handpiece", illustrative: true, features: ["High-speed air turbine with light", "Confirm coupling and lighting options"] },
  { id: "airotor-push-button", cat: "handpieces", name: "Push Button Airotor", illustrative: true, features: ["Push-button chuck type", "Confirm coupling and bur compatibility"] },

  {id: "curing-light", cat: "restorative", name: "LED Curing Light", brand: "Woodpecker", features: ["Cordless", "Charging base"]},
  {id: "curing-light-1s", cat: "restorative", name: "1-Second Curing Light", features: ["Alloy light guide rod", "4 light intensity modes", "18 intensity levels"]},

  {id: "laser-lx16", cat: "surgery", name: "LX16 Plus Laser", features: ["Three wavelengths", "Semiconductor laser therapy"]},
  {id: "implanter", cat: "surgery", name: "Implanter", features: ["Implant motor with foot control", "Precision, strength, safety"]},

  {id: "uv-chamber", cat: "sterilization", name: "UV Chamber", features: ["Multi-tray storage", "UV-C sterilized storage"]},
  {id: "ultrasonic-cleaner", cat: "sterilization", name: "Ultrasonic Cleaner CD-4820", brand: "Codyson", features: ["Stainless steel tank", "Digital timer, 5 cycles", "Heating function"]},
  {id: "water-distiller", cat: "sterilization", name: "Water Distiller", features: ["Distilled water for autoclaves", "Glass collection jar"]},
  {id: "steri-care-autoclave", cat: "sterilization", name: "Portable Autoclave", brand: "Steri Care", features: ["Portable steam autoclave","Pressure gauge and locking lid","Stainless steel instrument container"]},
  {id: "sun-23-ii-p", cat: "sterilization", name: "23-II-P B-Class Autoclave", brand: "SUN", features: ["Class B steam autoclave","23 L capacity as listed in brochure","LCD control panel"]},
  { id: "autoclave-digital", cat: "sterilization", name: "Digital Tabletop Autoclave", illustrative: true, features: ["Tabletop steam sterilizer type", "Digital cycle controls; confirm cycle class and chamber capacity"] },

  {id: "suction-system", cat: "infrastructure", name: "Wet-line Suction System", brand: "Galaxy", features: ["High-power suction motor", "Models for 2–6 chairs"]},
  {id: "mobile-suction", cat: "infrastructure", name: "Mobile Suction Unit", features: ["On castors", "High & low volume tips"]},
  {id: "dental-trolley", cat: "infrastructure", name: "3-Layer Dental Trolley", features: ["Aluminium frame", "Power socket", "Easy-move wheels"]},
  { id: "compressor-horizontal", cat: "compressors", name: "Horizontal Tank Dental Compressor", features: ["Horizontal air tank", "Wheels and transport handle"] },
  { id: "compressor-vertical", cat: "compressors", name: "Vertical Tank Dental Compressor", features: ["Upright air tank", "Two pressure gauges", "Fixed support legs"] },
  { id: "compressor-single-chair", cat: "compressors", name: "Single Chair Dental Compressor", illustrative: true, features: ["Compressed-air option for a single-chair clinic", "Confirm delivery pressure and airflow requirements"] },
  { id: "compressor-double-chair", cat: "compressors", name: "Double Chair Dental Compressor", illustrative: true, features: ["Compressed-air option for two-chair clinics", "Confirm simultaneous airflow and tank capacity"] },
  { id: "compressor-oil-free", cat: "compressors", name: "Oil-Free Dental Compressor", illustrative: true, features: ["Oil-free compressor type", "Confirm filtration and air quality requirements"] },
  { id: "compressor-silent", cat: "compressors", name: "Silent Dental Compressor", illustrative: true, features: ["Enclosed low-noise compressor type", "Confirm sound level, airflow and ventilation requirements"] },
  {id: "operating-stool", cat: "stools", name: "Comfort Operating Stool", features: ["Ergonomic backrest", "Adjustable height"]},

  {id: "woodpecker-ai-ray", cat: "xray", name: "Ai Ray", brand: "Woodpecker", features: ["Handheld portable dental X-ray", "Integrated hand grip"]},
  {id: "alerio-neo-ultra", cat: "xray", name: "Neo Ultra", brand: "Alerio", features: ["Battery-powered handheld X-ray", "Digital control panel", "Digital angle indicator"]},
  {id: "alerio-dc-optima", cat: "xray", name: "DC Optima", brand: "Alerio", features: ["Intraoral DC X-ray", "Wall and floor mounting options", "Digital sensor compatible"]},
  {id: "alerio-flavio", cat: "xray", name: "Flavio", brand: "Alerio", features: ["Intraoral DC X-ray", "Wireless remote control", "Sensor, PSP and film compatibility"]},
  {id: "i-sensor", cat: "xray", name: "i-Sensor", brand: "Woodpecker", features: ["Digital intraoral sensor", "USB connection"]},
  {id: "vatech-ezsensor", cat: "xray", name: "EzSensor Classic", brand: "Vatech", features: ["Intraoral digital sensor", "Size 1.5", "Direct USB connection"]},
  {id: "carestream-rvg-5200", cat: "xray", name: "RVG 5200", brand: "Carestream Dental", features: ["Digital intraoral sensor", "USB connection"]},
  {id: "rvg-sensor", cat: "xray", name: "RVG Sensor", brand: "Vatech", features: ["Digital intraoral sensor", "Wall holder"]},
  {"id":"light-6-round","cat":"lights","name":"6-Lens Round Operating Light","brand":"Provident","features":["Six lens round head","Curved supporting bracket","Horizontal handle"]},
  {"id":"light-4-lens","cat":"lights","name":"4-Lens Dental Operating Light","features":["Four lens light head","Articulated mounting arm","Dual side handles"]},
  {"id":"light-6-digital","cat":"lights","name":"6-Lens Digital-Control Operating Light","brand":"Provident","features":["Digital brightness control","Adjustable colour temperature","Anti-cure mode and inductive switch"]},
  {"id":"light-8-lens","cat":"lights","name":"8-Lens Dental Operating Light","brand":"Provident","features":["Eight lens rectangular head","Dual side handles","Chair-mounted design"]},
  {"id":"light-10-lens","cat":"lights","name":"10-Lens Dental Operating Light","brand":"Provident","features":["Ten lens light head","Articulated mounting arm","Dual integrated handles"]},
  { id: "dermatology-black", cat: "dermatology", name: "Black Dermatology Treatment Chair", features: ["Black segmented upholstery", "Padded side armrests", "Reclined treatment chair design"] },
  { id: "dermatology-beige", cat: "dermatology", name: "Beige Dermatology Treatment Chair", features: ["Beige segmented upholstery", "Padded headrest and armrests", "Wheeled base"] },
  { id: "dermatology-white", cat: "dermatology", name: "White Dermatology Treatment Chair", features: ["White upholstery with dark piping", "Face-opening headrest", "Padded armrests and wheeled base"] },
  ...SPARE_PARTS,
];

export const productsIn = (cat: string) => PRODUCTS.filter((p) => p.cat === cat);

