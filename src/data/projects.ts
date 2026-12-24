import countedLaptopShot from "../assets/screenshots/stocktake-laptop-hero.png";
import countedPhoneShot from "../assets/screenshots/stocktake-phone-hero.png";
import trailWeightHero from "../assets/screenshots/trail-weight-hero.png";

import waymarkHero from "../assets/screenshots/waymark-hero.png";
import waymarkHike from "../assets/screenshots/waymark-hike.png";
import waymarkVindskydd from "../assets/screenshots/waymark-vindskydd.png";
import waymarkQr from "../assets/screenshots/waymark-qr.png";
import waymarkFilter from "../assets/screenshots/waymark-filter.png";


import fiveCutHero from "../assets/screenshots/five-cut-hero.png"
import fiveCut2 from "../assets/screenshots/five-cut-2.png";


import norrskenHero from "../assets/screenshots/norrsken-hero.png";



export const projects = [
  {
    id: "portfolio",
    category: "websites",
    featured: true,
    key: "projects.portfolio",
    href: "https://adam-hodges.vercel.app",
    images: []
  },
  {
    id: "pottery",
    category: "websites",
    featured: true,
    key: "projects.pottery",
    href: "https://www.johnhodgespottery.com/",
    images: []
  },
  {
    id: "counted",
    category: "tools",
    featured: true,
    key: "projects.counted",
    href: null,
    images: [countedLaptopShot, countedPhoneShot]
  },
  {
    id: "trailweight",
    category: "apps",
    featured: true,
    key: "projects.trailweight",
    href: "https://play.google.com/store/apps/details?id=dev.auroralaboratories.trailweight",
    images:[trailWeightHero]
  },
  {
    id: "fivecut",
    category: "apps",
    featured: true,
    key: "projects.fivecut",
    href: "https://play.google.com/store/apps/details?id=dev.auroralaboratories.fivecutmethod",
    images: [fiveCutHero, fiveCut2]
  },
  {
    id: "waymark",
    category: "apps",
    featured: true,
    key: "projects.waymark",
    href: null,
    images: [waymarkHero],
    shots: [
      { image: waymarkHike, alt: "projects.waymark.shots.route.alt", caption: "projects.waymark.shots.route.caption" },
      { image: waymarkVindskydd, alt: "projects.waymark.shots.entity.alt", caption: "projects.waymark.shots.entity.caption" },
      { image: waymarkQr, alt: "projects.waymark.shots.qr.alt", caption: "projects.waymark.shots.qr.caption" },
      { image: waymarkFilter, alt: "projects.waymark.shots.filter.alt", caption: "projects.waymark.shots.filter.caption" },
    ],
  },
  {
    id: "norrsken",
    category: "apps",
    featured: true,
    key: "projects.norrsken",
    href: null,
    images: [norrskenHero]
  }
] as const;