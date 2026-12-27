/**
 * Search content for the product category pages (/products/<id>/) and the home page.
 * Written as general buying guidance, not as claims about Provident: no prices, warranties,
 * response times or certifications. ‼ Ask the client before adding any of those.
 */
export type CategoryGuide = {
  /** a few extra search phrases worked into the page naturally */
  phrase: string;
  intro: string;
  choose: string[];
  faq: { q: string; a: string }[];
};

const ask = "Message us on WhatsApp or call with your clinic details and we will share current models, price and availability.";

export const GUIDES: Record<string, CategoryGuide> = {
  chairs: {
    phrase: "dental chair price in Kerala",
    intro: "A dental chair unit is the biggest single purchase in a clinic and the one your patients notice first. Our range covers chair-mounted units with an LED or halogen operating light, an instrument delivery system, spittoon and an operator stool, ready to be plumbed, wired and connected to your compressor and suction.",
    choose: [
      "Delivery system: hanging (over-the-patient) or cart-style, and how many handpiece outlets you need.",
      "Operating light: LED gives cooler, whiter light than halogen and lasts longer.",
      "Upholstery colour and seamless covers that are easy to disinfect between patients.",
      "Space: chair footprint and the swing of the light arm in your operatory.",
      "Utilities: water inlet, drain, air line from the compressor and a suction line need to be in place before installation.",
    ],
    faq: [
      { q: "How much does a dental chair cost in Kerala?", a: "Price depends on the model, the delivery system and accessories such as the light, stool and X-ray viewer. " + ask },
      { q: "Do you install the dental chair?", a: "Yes. We supply, install and test dental chairs, including the water, drain, air and suction connections, and show your team how to use them." },
      { q: "What do I need ready before the chair arrives?", a: "A water inlet, a drain point, a power socket and an air line from the compressor at the chair position. We can mark these for you during planning." },
    ],
  },
  "our-chairs": {
    phrase: "dental chair manufacturer in Kerala",
    intro: "Alongside the brands we distribute, we build our own dental chair units and install them in clinics. The photos here are taken in real clinics, so you can see the upholstery colours and layouts as they look in use.",
    choose: [
      "Pick an upholstery colour that suits your clinic's interior; several colours are available.",
      "Decide on the instrument delivery layout and the number of handpiece outlets.",
      "Ask about the operating light, spittoon and chairside monitor options shown in the photos.",
      "Plan the water, drain, air and power points at the chair position before delivery.",
    ],
    faq: [
      { q: "Can I choose the colour of the chair?", a: "Yes, different upholstery colours are available. Tell us your preference and we will confirm what can be supplied." },
      { q: "Who installs and services these chairs?", a: "Our own team installs, tests and services the chairs we build." },
    ],
  },
  endo: {
    phrase: "endo motor and apex locator",
    intro: "Endo motors and apex locators make root canal treatment faster and more predictable. We supply cordless and wireless endo motors and colour-display apex locators, including models that work together so the motor can respond to the apex reading.",
    choose: [
      "Cordless or wireless handpiece, and battery life for a full day of cases.",
      "Rotary and reciprocating modes, auto-reverse and preset programs for your file system.",
      "Torque and speed range that match the files you use.",
      "Integrated apex locator, or a separate locator that can pair with the motor.",
    ],
    faq: [
      { q: "Which endo motor works with my file system?", a: "Most motors offer presets for common rotary and reciprocating systems. Tell us the files you use and we will suggest a suitable model." },
      { q: "Do you supply apex locators separately?", a: "Yes. Apex locators are available on their own or as a pair with an endo motor." },
    ],
  },
  imaging: {
    phrase: "intraoral camera and intraoral scanner",
    intro: "Intraoral cameras help patients see what you see, and intraoral scanners replace impression material with digital models. We supply chairside camera-and-monitor sets and 3D intraoral scanners for clinics moving to digital workflows.",
    choose: [
      "Camera: sensor resolution, autofocus and how images are saved or shared.",
      "Monitor size and mounting at the chair.",
      "Scanner: scanning speed, colour scanning and the file formats your lab accepts (such as STL).",
      "Computer requirements and software for viewing and sending scans.",
    ],
    faq: [
      { q: "Will an intraoral scanner work with my dental lab?", a: "Most scanners export open formats such as STL. Check with your lab which formats and workflows they accept, and we will help you match a scanner to it." },
      { q: "Can the intraoral camera connect to my existing monitor?", a: "Many cameras offer HDMI, VGA or USB outputs. Share your monitor details and we will confirm compatibility." },
    ],
  },
  xray: {
    phrase: "dental X-ray and RVG sensor in Kerala",
    intro: "Digital radiography gives an image in seconds with a lower dose than film. We supply handheld portable dental X-rays, wall and floor mounted intraoral X-ray units and digital RVG sensors from established brands.",
    choose: [
      "Handheld portable X-ray or a wall/floor mounted unit, depending on how many operatories share it.",
      "Sensor size (size 1 or 1.5 and so on) for the views you take most.",
      "Connection type (direct USB) and software compatibility with your computer.",
      "Room layout and shielding: dental X-ray installations in India need AERB registration, so plan for it before installation.",
    ],
    faq: [
      { q: "What is an RVG sensor?", a: "RVG (radiovisiography) is a digital intraoral sensor that replaces X-ray film. The image appears on the computer within seconds and can be stored and shared." },
      { q: "Does a dental X-ray need AERB registration?", a: "Yes, dental X-ray equipment in India must be registered with the Atomic Energy Regulatory Board (AERB) through its eLORA portal. Ask us about the documents that come with the unit." },
      { q: "Handheld or wall-mounted X-ray: which is better?", a: "A handheld unit moves between rooms and suits smaller clinics; a mounted unit is fixed and convenient for busy operatories. Tell us your layout and we will suggest one." },
    ],
  },
  handpieces: {
    phrase: "dental handpieces and airotor",
    intro: "Handpieces are used on every patient, so reliability and the right coupling matter. We supply high-speed airotors, air motors, straight and contra-angle handpieces, micromotors, and portable turbine units for camps and home visits.",
    choose: [
      "Coupling type (for example 2-hole or 4-hole) that matches your chair's delivery system.",
      "Push-button or latch chuck, and LED light if your chair supports it.",
      "Speed and torque for the procedures you do, and the noise level.",
      "Sterilization: autoclavable handpieces and regular lubrication extend their life.",
    ],
    faq: [
      { q: "How do I know which airotor fits my chair?", a: "Check the coupling at the end of the handpiece tubing on your chair. Send us a photo and we will confirm the matching handpiece." },
      { q: "Do you repair handpieces?", a: "Yes, handpiece service and replacement parts are part of our service work. Contact us with the model and the problem." },
    ],
  },
  restorative: {
    phrase: "LED curing light",
    intro: "A good curing light gives a strong, even cure so composite restorations last. We supply cordless LED curing lights with multiple intensity modes.",
    choose: [
      "Light intensity and the curing modes available (full power, ramp, pulse).",
      "Cordless battery life and charging base.",
      "Light guide size and whether it is autoclavable.",
      "Check the output periodically with a radiometer to keep cures consistent.",
    ],
    faq: [
      { q: "How long should I cure composite?", a: "Follow the composite manufacturer's instructions for the shade and thickness; high-intensity lights shorten the time but layer thickness still matters." },
    ],
  },
  surgery: {
    phrase: "dental laser and implant motor",
    intro: "For surgical and implant work we supply dental diode lasers and implant motors with foot control, for clinics adding soft-tissue procedures and implantology.",
    choose: [
      "Laser wavelengths and the procedures you plan to offer.",
      "Implant motor torque control, speed range and the contra-angle handpiece supplied.",
      "Irrigation, foot control and programmable settings for each implant system.",
      "Training on safe use before the first case.",
    ],
    faq: [
      { q: "Is training provided with a dental laser or implant motor?", a: "We demonstrate the equipment at installation. Ask us about further training for the procedures you plan to do." },
    ],
  },
  sterilization: {
    phrase: "dental autoclave and sterilization equipment",
    intro: "Instrument sterilization protects patients and staff. We supply Class B and tabletop autoclaves, portable autoclaves, ultrasonic cleaners, UV storage chambers and water distillers so you can set up a complete sterilization area.",
    choose: [
      "Autoclave class: Class B cycles (with vacuum) suit wrapped and hollow instruments such as handpieces.",
      "Chamber capacity for the number of instruments you process each day.",
      "Ultrasonic cleaner tank size, heater and timer for pre-cleaning.",
      "Distilled water supply: autoclaves need distilled water to protect the chamber.",
    ],
    faq: [
      { q: "What is a Class B autoclave?", a: "A Class B autoclave uses vacuum cycles to remove air before sterilizing, so it can sterilize wrapped, porous and hollow instruments such as handpieces." },
      { q: "Why do I need a water distiller?", a: "Autoclaves need distilled water; tap water leaves mineral deposits that damage the chamber and valves." },
    ],
  },
  infrastructure: {
    phrase: "dental suction system",
    intro: "Suction and storage keep the operatory working smoothly. We supply wet-line central suction systems for one to several chairs, mobile suction units and dental trolleys.",
    choose: [
      "Number of chairs the suction motor must serve at the same time.",
      "Central (plumbed) suction or a mobile unit on castors.",
      "Where the motor will sit and how the suction line runs to each chair.",
      "Trolley size, shelves and power sockets for chairside devices.",
    ],
    faq: [
      { q: "Do you install central suction?", a: "Yes. We plan the suction line route, install the motor and connect it to each chair." },
    ],
  },
  compressors: {
    phrase: "dental compressor",
    intro: "The compressor supplies clean, dry air to your chair and handpieces. We supply dental compressors for single-chair and multi-chair clinics, including oil-free and low-noise types.",
    choose: [
      "Air flow for the number of chairs that run at the same time.",
      "Oil-free air for dental use, with a dryer and filters.",
      "Noise level and where the compressor will be placed.",
      "Tank size and the distance of the air line to each chair.",
    ],
    faq: [
      { q: "Which compressor size do I need?", a: "It depends on how many chairs and handpieces run at once. Tell us your chair count and we will suggest a size." },
      { q: "Why oil-free?", a: "Oil-free compressors avoid oil traces in the air that reaches handpieces and the patient's mouth." },
    ],
  },
  stools: {
    phrase: "dental operator stool",
    intro: "Long hours at the chair make posture important. We supply surgi, saddle and operating stools with height adjustment and a choice of upholstery colours.",
    choose: [
      "Saddle seats open the hip angle and help a more upright posture.",
      "Backrest support and height range for your chair height.",
      "Castors and a foot ring for easy movement.",
      "Upholstery colour to match your chair.",
    ],
    faq: [
      { q: "Is a saddle stool better for dentists?", a: "Many dentists find a saddle stool helps them sit more upright; try both styles if you can before choosing." },
    ],
  },
  lights: {
    phrase: "dental operating light",
    intro: "A good operating light gives shadow-free, colour-accurate light in the mouth. We supply overhead dental operating lights in different lens layouts and control types.",
    choose: [
      "LED lens layout and how evenly it lights the working area.",
      "Brightness and colour temperature settings.",
      "Touch, sensor or switch controls that are easy to clean.",
      "Mounting on the chair post or on the ceiling.",
    ],
    faq: [
      { q: "Can I replace the light on my existing chair?", a: "Often yes, if the mounting matches. Send us photos of your chair post and current light and we will check." },
    ],
  },
  dermatology: {
    phrase: "dermatology treatment chair",
    intro: "Beyond dental clinics, we supply upholstered treatment chairs for dermatology and aesthetic clinics, with padded armrests, headrests and wheeled bases.",
    choose: [
      "Recline positions for the treatments you offer.",
      "Face-opening headrest for procedures on the back.",
      "Upholstery colour and easy-clean covers.",
      "Mobility on wheels and a stable base.",
    ],
    faq: [
      { q: "Do you supply chairs for aesthetic clinics?", a: "Yes, these treatment chairs suit dermatology and aesthetic clinics. " + ask },
    ],
  },
  spares: {
    phrase: "dental chair spare parts in Kerala",
    intro: "A small part can stop a whole chair. We supply replacement parts for dental chairs, handpieces, suction and air systems, and electrical controls.",
    choose: [
      "Send a clear photo of the part and the chair or equipment model.",
      "Note any numbers printed on the part.",
      "Mention the fault you see, so we can check whether the part is the cause.",
    ],
    faq: [
      { q: "How do I find the right spare part?", a: "Send a photo of the part, the equipment model and the fault on WhatsApp. We will confirm the matching part before you order." },
      { q: "Can you fit the part for me?", a: "Yes, our service team can replace parts during a service visit." },
    ],
  },
};

/** Home page: a short, plain description of what the business does, with links to every category. */
export const HOME_SEO = {
  title: "Dental equipment & dental products in Kerala",
  paragraphs: [
    "Provident Dental Equipments is a dental equipment and dental products supplier based in Mannanchery, Alappuzha. We supply dental chairs, X-ray and RVG sensors, intraoral cameras and scanners, endo motors, handpieces, curing lights, autoclaves and sterilization equipment, compressors, suction systems, stools, operating lights and spare parts to dental clinics across Kerala.",
    "Setting up a new clinic? We plan the layout, the plumbing, power and air lines, supply the equipment, install and test it, and train your team. After that, the same team looks after service, repairs and Annual Maintenance Contracts.",
  ],
};
