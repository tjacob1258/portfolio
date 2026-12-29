// Everything the site says lives here. Edit this file, save, and the page updates.
// Leave a value as "" and the site hides it.

export const me = {
  name: "Tarun Jacob",
  headerName: "Tarun", // drawn in the header grid; short words read best
  intro: "I’m Tarun Jacob, a junior at Penn studying electrical engineering and bioengineering.",
  about:
    "Most of what I build measures something, like light, muscle activity, or X-rays. I’m planning on a PhD and a career in research. Outside the lab, I play chess, piano, and violin.",
  email: "tarunj@engineering.upenn.edu",
  github: "https://github.com/tjacob1258",
  linkedin: "https://www.linkedin.com/in/tarunjacob1/",
  cv: "/Tarun_Jacob_CV.pdf", // the file is in /public
  site: "https://tarun-jacob.vercel.app", // used for link previews
};

// symbol: a line drawing from app/Symbol.jsx
// Optional on any project: motion ("rise" or "color"), part, tools, play (a page to try it), link, linkText, image (a file in /public), imageAlt
export const projects = [
  {
    title: "Synthetic Mind",
    symbol: "neuron",
    status: "Open source",
    text: "This is a 3D simulation based on Ray Kurzweil’s book How to Create a Mind. You draw something, like a house, and watch it figure out what you drew, going from pixels to edges to shapes. Then it pulls up related memories. You can also teach it new things with a few examples.",
    image: "/synthetic-mind.webp",
    motion: "rise",
    imageAlt: "The Synthetic Mind app recognizing a line drawing of a house. Activity rises through layers of pixels, edges, shapes, objects, and concepts to a sphere of linked memories.",
    part: "Concept, scope, and requirements, built with AI assistance",
    tools: "Godot, Blender, Python",
    link: "https://github.com/tjacob1258/synthetic-mind",
    linkText: "Synthetic Mind on GitHub",
  },
  {
    title: "Electronic retina",
    symbol: "phototransistor",
    status: "In progress",
    text: "I’m building a circuit that picks out edges the way your retina does. Each pixel compares its light with its neighbors’. So far, a six-pixel Arduino version works in Tinkercad, and an analog version works in LTspice. I also have a 16-pixel PCB designed, but I haven’t built it yet.",
    part: "Simulation and testing, with AI-assisted circuit design",
    demo: "board", // the clickable PCB, in app/Board.jsx
    tools: "LTspice, KiCad, Tinkercad, Arduino",
    link: "https://github.com/tjacob1258/electronic-retina",
    linkText: "Electronic retina on GitHub",
  },
  {
    title: "Roacheration",
    symbol: "amplifier",
    status: "Fall 2026",
    text: "It’s the game Operation, but with a cockroach leg. You aim the leg with a joystick, then flex your bicep to make it move. My team built it for BE 3090, a bioengineering lab class at Penn. In 20 test trials, the servo followed the joystick correctly every time.",
    image: "/roacheration.webp",
    imageAlt: "The Roacheration game board, a large laser-cut wooden cockroach with targets and obstacles on its back, next to a breadboard with the joystick and wiring.",
    part: "Joystick code, circuit, and enclosure",
    tools: "Arduino, MATLAB, Biopac, myDAQ",
  },
  {
    title: "Octopus VR",
    symbol: "eye",
    status: "Fall 2026",
    text: "You play as an octopus. Everything looks gray until you touch it, because you sense color through your skin. Each controller moves one tentacle. If you hold on to something, you blend in and the shark can’t see you. I made it for a class on VR and perception.",
    part: "Concept, game design, starfish and shell models, and playtesting, with AI-assisted modeling and code",
    tools: "Blender, Godot 4, WebXR, Meta Quest 3",
    image: "/octopus-vr.webp",
    motion: "color",
    imageAlt: "View from inside the octopus: a gray seabed with coral and a glowing shell. Both tentacles have turned yellow, and a message says: Camouflaged, the shark can't see you.",
    play: "https://tjacob1258.github.io/octopus-vr/",
    link: "https://github.com/tjacob1258/octopus-vr",
    linkText: "Octopus VR on GitHub",
  },
];

export const research = [
  {
    place: "LACTI lab",
    symbol: "scanner",
    when: "Current",
    text: "I work on spectral CT. My projects include CrossView, a web tool for comparing CT images, and using machine learning to fuse images.",
  },
  {
    place: "National Institutes of Health",
    symbol: "antibody",
    when: "BESIP summer program",
    text: "I spent a summer in the joint Lutas–Cheloha labs at NIDDK, where Andrew Lutas and Ross Cheloha mentored me.",
  },
  {
    place: "National Institute of Standards and Technology",
    symbol: "chamber",
    when: "SURF, summer 2025",
    text: "I interned in Csilla Szabo-Foster’s group in the Radiation Physics Division.",
  },
];
