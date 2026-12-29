// Everything the site says lives here. Edit this file, save, and the page updates.
// Leave a value as "" and the site hides it.

export const me = {
  name: "Tarun Jacob",
  headerName: "Tarun", // drawn in the header grid; short words read best
  intro: "I’m Tarun Jacob, a junior at Penn studying electrical engineering and bioengineering.",
  about:
    "I work on hardware and software that sense things: light, muscle signals, X-rays. I plan to do a PhD and stay in research. Away from the lab I play chess, piano, and violin.",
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
    text: "An explorable 3D simulation of pattern recognition and memory, inspired by Ray Kurzweil’s How to Create a Mind. Draw a picture and watch it get recognized layer by layer, from pixels to edges, shapes, and concepts, until it activates linked memories. You can teach it new concepts from a few examples.",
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
    text: "A circuit that responds to light the way retinal cells do, comparing each point with its surroundings. A one-row Arduino version passed its tests in Tinkercad, and a six-pixel analog version works in LTspice. The next version, a 16-pixel PCB, is designed but not yet built.",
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
    text: "A version of the game Operation played with a cockroach leg. Players aim the leg with a joystick, then flex their bicep to make it contract over the right target. Built by a team for Penn’s bioengineering design lab (BE 3090). In 20 validation trials, the servo responded correctly to the joystick every time.",
    image: "/roacheration.webp",
    imageAlt: "The Roacheration game board, a large laser-cut wooden cockroach with targets and obstacles on its back, next to a breadboard with the joystick and wiring.",
    part: "Joystick code, circuit, and enclosure",
    tools: "Arduino, MATLAB, Biopac, myDAQ",
  },
  {
    title: "Octopus VR",
    symbol: "eye",
    status: "Fall 2026",
    text: "A first-person game where you are an octopus. The world is gray, but you sense color through your skin, drive two tentacles with two controllers, and camouflage to hide from predators. Final project for a course on VR and perception.",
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
    text: "Spectral CT research, including CrossView and a project on fusing medical images with machine learning.",
  },
  {
    place: "National Institutes of Health",
    symbol: "antibody",
    when: "BESIP summer program",
    text: "Summer research in the joint Lutas–Cheloha labs at NIDDK, mentored by Andrew Lutas and Ross Cheloha.",
  },
  {
    place: "National Institute of Standards and Technology",
    symbol: "chamber",
    when: "SURF, summer 2025",
    text: "Internship in Csilla Szabo-Foster’s group in the Radiation Physics Division.",
  },
];
