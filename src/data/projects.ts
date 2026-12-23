import countedLaptopShot from "../assets/screenshots/stocktake-laptop-hero.png";
import countedPhoneShot from "../assets/screenshots/stocktake-phone-hero.png";
import trailWeightHero from "../assets/screenshots/trail-weight-hero.png";

import waymarkHero from "../assets/screenshots/waymark-hero.png";


import fiveCutHero from "../assets/screenshots/five-cut-hero-2.png"
import fiveCut2 from "../assets/screenshots/five-cut-2.png";


import norrskenHero from "../assets/screenshots/norrsken-hero.png";



export const projects = [
  {
    id: "portfolio",
    category: "websites",
    featured: true,
    key: "index.work.portfolio",
    href: "https://adam-hodges.vercel.app",
    images: []
  },
  {
    id: "pottery",
    category: "websites",
    featured: true,
    key: "index.work.pottery",
    href: "https://www.johnhodgespottery.com/",
    images: []
  },
  {
    id: "counted",
    category: "tools",
    featured: true,
    key: "index.work.counted",
    href: null,
    images: [countedLaptopShot, countedPhoneShot]
  },
  {
    id: "trailweight",
    category: "apps",
    featured: true,
    key: "index.work.trailweight",
    href: "https://play.google.com/store/apps/details?id=dev.auroralaboratories.trailweight",
    images:[trailWeightHero]
  },
  {
    id: "fivecut",
    category: "apps",
    featured: true,
    key: "index.work.fivecut",
    href: "https://play.google.com/store/apps/details?id=dev.auroralaboratories.fivecutmethod",
    images: [fiveCutHero, fiveCut2]
  },
  {
    id: "waymark",
    category: "apps",
    featured: true,
    key: "index.work.waymark",
    href: null,
    images: [waymarkHero]
  },
  {
    id: "norrsken",
    category: "apps",
    featured: true,
    key: "index.work.norrsken",
    href: null,
    images: [norrskenHero]
  }
] as const;