export const languages = {
  en: "English",
  sv: "Svenska",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "en";

// =====================================================================
// ENGLISH
// =====================================================================

const en = {
  // ---------- Site-wide ----------
  "meta.description": "Mobile apps and web tools built in northern Sweden",
  "nav.contact": "Contact",

  // ---------- Thank you page ----------
  "thanks.title": "Thank you for your message!",
  "thanks.text": `I’ll get back to you as soon as possible. In the meantime, feel free to check out my`,
  "thanks.link": "projects",

  // ---------- About page ----------
  "about.title": "About",
  "about.intro1": `I’m a software developer in northern Sweden, open to developer roles in Norrbotten and remotely. I’ve just finished a BSc in Computing and IT with the Open University (results due December 2026), and I’ve shipped five mobile apps along the way, two of them live on Google Play. I build native Android apps in Kotlin and Jetpack Compose, and I’m currently building web tools in React and TypeScript.`,
  "about.intro2": `Before software, I spent over ten years in hospitality, from hostels and cafés abroad to seven years running my own café in Cambridge. That’s where I learned what small businesses actually need from software, and how much a bad tool costs when you’re relying on it every day. It’s why I build things that are simple and dependable, and why most of my apps work offline.`,
  "about.intro3": `I can work in English or Swedish. Away from the keyboard I’m usually in the workshop, building computers, or out in the mountains as often as the weather allows, which is where Trail Weight and Waymark come in handy. I also take on the occasional freelance project.`,

  // About: skills
  "about.skills.title": "Skills",
  "about.skills.languages": "Languages",
  "about.skills.mobile": "Mobile",
  "about.skills.web": "Web",
  "about.skills.backend": "Backend and data",
  "about.skills.tools": "Tools",

  // ---------- Contact page ----------
  "contact.title": "Contact",
  "contact.intro": `I’m looking for developer roles in Norrbotten or remotely, and I’m always happy to talk about projects and ideas. Use the form, or email me directly.`,
  "contact.form.name": "Name",
  "contact.form.email": "Email",
  "contact.form.message": "Message",
  "contact.form.submit": "Send message",

  // ---------- Homepage ----------
  // Home: hero
  "index.title1": "Software developer in northern Sweden",
  "index.title2": "Native Android apps in Kotlin, web tools in React",
  "index.intro": `I take projects from the first sketch and database design through to launch, in English or Swedish.`,
  "index.availability": "Open to developer roles in Norrbotten and remote",
  "index.intro.button": "Get in touch",

  // Home: featured project
  "index.featuredproject.title1": "Featured project",
  "index.featuredproject.title2": "In development",
  "index.featuredproject.title3": "Counted",
  "index.featuredproject.subtitle": "Ditch the clipboard and count stock in minutes.",
  "index.featuredproject.description": `A stocktaking app for independent cafés, bars and restaurants. Set it up on your computer, count on your phone, even without signal, and finish with your order list ready.`,
  "index.featuredproject.cta": "See the project",

  // Home: project cards
  "index.mobileapps.title": "Mobile apps",
  "index.seeProject": "See the project",

  // Home: old card text (the cards now use projects.*)
  "index.mobileapps.trailweight.title": "Trail Weight",
  "index.mobileapps.trailweight.description": "Track the weight of your hiking gear.",
  "index.mobileapps.trailweight.status": "Live on Google Play",
  "index.mobileapps.trailweight.tech": "Kotlin, Jetpack Compose, Supabase",
  "index.mobileapps.trailweight.imagealt":
    "Trail Weight showing a pie chart of a 5 kg Kungsleden pack, broken down by gear category",
  "index.mobileapps.waymark.title": "Waymark",
  "index.mobileapps.waymark.description": "Plan and navigate your adventures.",
  "index.mobileapps.waymark.status": "Coming early 2027",
  "index.mobileapps.waymark.tech": "Kotlin, Jetpack Compose, Supabase, MapLibre, Room",
  "index.mobileapps.waymark.imagealt":
    "Waymark showing a topographic map of Sarek with a hiking route and saved pins",
  "index.mobileapps.woodworking.title": "Five Cut",
  "index.mobileapps.woodworking.description": "Five-cut method calculator for crosscut sleds.",
  "index.mobileapps.woodworking.status": "Live on Google Play",
  "index.mobileapps.woodworking.tech": "Kotlin, Jetpack Compose",
  "index.mobileapps.woodworking.imagealt":
    "Five Cut showing the five-cut method calculator with a fence adjustment result",

  // Home: about me
  "index.aboutme.alttext": "Adam at the start of a hike",
  "index.aboutme.title": "About me",
  "index.aboutme.description": `I spent over a decade in hospitality, including seven years running my own café in Cambridge, before retraining with the Open University. Now I build apps and web tools from northern Sweden, for small businesses and for the things I love, like hiking and woodworking.`,
  "index.aboutme.cta": "Learn more about me",

  // Home: get in touch
  "index.getintouch.title": "Get in touch",
  "index.getintouch.description": `Whether you’re hiring, have a project in mind or just want to talk software, send me a message and I’ll get back to you as soon as I can.`,
  "index.getintouch.cta": "Send me a message",

  // ---------- Projects page ----------
  "projects.meta.title": "Projects | Adam Hodges",
  "projects.meta.description": "Apps and tools I’ve built, from stocktaking to hiking.",
  "projects.title": "Projects",
  "projects.subtitle": "Apps and tools I’ve built, from stocktaking to hiking.",
  "projects.github": "GitHub",

  // Project: Portfolio
  "projects.portfolio.status": "Live",
  "projects.portfolio.title": "This website",
  "projects.portfolio.desc1": `My portfolio, built with Astro and Tailwind CSS, with full English and Swedish versions. It’s a static site with no client-side framework, so pages are fast and light, and all text lives in a single typed translation file.`,
  "projects.portfolio.desc2part1": `It’s deployed on Vercel, and the code is open source on`,
  "projects.portfolio.desc2part2": `.`,

  // Project: Counted
  "projects.counted.status": "In development",
  "projects.counted.title": "Counted",
  "projects.counted.subtitle": "Ditch the clipboard and count stock in minutes.",
  "projects.counted.description": `A stocktaking app for independent cafés, bars and restaurants. Set it up on your computer, count on your phone, even without signal, and finish with your order list ready.`,
  "projects.counted.laptopAlt":
    "Counted dashboard showing a stocktake in progress, with counts for each storage area",
  "projects.counted.phoneAlt":
    "Counting stock on the Counted phone app, with plus and minus buttons for each product",

  // Project: Trail Weight
  "projects.trailweight.status": "Now available on Google Play",
  "projects.trailweight.title": "Trail Weight",
  "projects.trailweight.description": "Track the weight of your hiking gear.",
  "projects.trailweight.tech": "Kotlin, Jetpack Compose, Room",
  "projects.trailweight.alt":
    "Trail Weight app showing a list of hiking gear with weights and a total weight",
  "projects.trailweight.desc1": `Trail Weight helps hikers and ultralight backpackers track the weight of their gear and instantly see what’s dragging them down. Your kit is sorted from heaviest to lightest, with a pie chart showing the weight distribution of each category.`,
  "projects.trailweight.desc2part1": `The app is built with Kotlin and Jetpack Compose, with a database handled with Room. The code is open source on`,
  "projects.trailweight.desc2part2": `.`,
  "projects.trailweight.cta": "View on Google Play",

  // Project: Waymark
  "projects.waymark.status": "Coming early 2027",
  "projects.waymark.title": "Waymark",
  "projects.waymark.description": "Plan and navigate your adventures.",
  "projects.waymark.tech": "Kotlin, Jetpack Compose, Supabase, MapLibre, Room",
  "projects.waymark.alt":
    "Waymark showing a topographic map of the Sarek area with a hiking route and saved pins.",
  "projects.waymark.desc1": `Waymark is a Sweden-focused hiking app for planning and saving your trips. Add routes, cabins (stugor), wind shelters (vindskydd), camping spots and fishing locations, and keep them with you offline, with maps that work without signal.`,
  "projects.waymark.desc2": `It’s built with Kotlin and Jetpack Compose, with Supabase and PostGIS for accounts and geospatial data, and Room for offline storage on the phone. MapLibre powers the maps, using tiles from Lantmäteriet, and Resend handles email.`,
  "projects.waymark.point1": `Get accurate elevation profiles and distance calculations for your hikes.`,
  "projects.waymark.point2":
    "Assign attributes to your saved locations, like names, descriptions, photos and notes.",
  "projects.waymark.point3": "Save and share your favourite locations and hikes via QR code.",
  "projects.waymark.point4": "Import or export routes as GPX files.",
  "projects.waymark.point5":
    "MVVM architecture, with ViewModels that can be unit tested without a real database.",
  "projects.waymark.point6":
    "Built as my final-year dissertation project, with JUnit and Mockito tests and CI through GitHub Actions.",
  "projects.waymark.shots.label": "Waymark screenshots",
  "projects.waymark.shots.route.caption": "Elevation profile, distance and photos for a route.",
  "projects.waymark.shots.route.alt":
    "Waymark showing the Salto–Kvikkjokk route, 71.2 km with 1,598 m of climbing, its elevation profile and a photo of a lake below mountains.",
  "projects.waymark.shots.entity.caption": "A saved vindskydd with facilities, photos and notes.",
  "projects.waymark.shots.entity.alt":
    "Waymark showing Sierre vindskydd, with icons for firewood and a toilet, a photo of the shelter and fire pit, and a note.",
  "projects.waymark.shots.qr.caption": "Share any route or spot with a QR code.",
  "projects.waymark.shots.qr.alt": "Waymark showing a QR code for sharing the Nikka–Vakko route.",
  "projects.waymark.shots.filter.caption": "Filter saved routes by distance and favourites.",
  "projects.waymark.shots.filter.alt":
    "Waymark's filter menu listing three routes with their distance and climb, and counts of saved places by type.",

  // Project: Five Cut
  "projects.fivecut.status": "Now available on Google Play",
  "projects.fivecut.title": "Five Cut",
  "projects.fivecut.description": "Five-cut method calculator for crosscut sleds.",
  "projects.fivecut.tech": "Kotlin, Jetpack Compose",
  "projects.fivecut.alt":
    "Five Cut app showing a calculator for the five-cut method to square up a table saw’s crosscut sled.",
  "projects.fivecut.desc1": `Not all apps are complex, and some solve a single problem. Five Cut works out exactly how far to adjust your crosscut sled’s fence using the five-cut method. It’s a small app, but it saves time, solves a real problem, and handles quick imperial to metric conversions too.`,
  "projects.fivecut.desc2part1": `The app is built with Kotlin and Jetpack Compose, and the code is open source on`,
  "projects.fivecut.desc2part2": `.`,

  // Project: Norrsken
  "projects.norrsken.status": "Coming soon to Google Play",
  "projects.norrsken.title": "Norrsken",
  "projects.norrsken.description": "Weather and northern lights forecasts in one app.",
  "projects.norrsken.tech": "Kotlin, Jetpack Compose",
  "projects.norrsken.alt":
    "Norrsken showing the current weather and aurora forecast for Boden kommun.",
  "projects.norrsken.desc1": `Norrsken (Swedish for northern lights) combines real-time weather data with live aurora tracking to help you plan around the weather and northern lights visibility. The app features reactive temperature-based colour coding, custom animated weather effects for rain and snow, and clean scrollable UI cards.`,
  "projects.norrsken.desc2part1": `It’s built with Kotlin and Jetpack Compose, with weather data from the Norwegian Meteorological Institute and aurora data from NOAA. The app is open source on`,
  "projects.norrsken.desc2part2": `.`,

  // ---------- Footer ----------
  "footer.role": "Developer in northern Sweden",
  "footer.nav.projects": "Projects",
  "footer.nav.about": "About",
  "footer.nav.contact": "Contact",
} as const;

type UIKey = keyof typeof en;

// =====================================================================
// SVENSKA
// =====================================================================

const sv: Record<UIKey, string> = {
  // ---------- Site-wide ----------
  "meta.description": "Mobilappar och webbverktyg byggda i norra Sverige",
  "nav.contact": "Kontakt",

  // ---------- Thank you page ----------
  "thanks.title": "Tack för ditt meddelande!",
  "thanks.text": `Jag återkommer så snart jag kan. Under tiden kan du gärna titta på mina`,
  "thanks.link": "projekt",

  // ---------- About page ----------
  "about.title": "Om mig",
  "about.intro1": `Jag är mjukvaruutvecklare i norra Sverige och öppen för utvecklarroller i Norrbotten och på distans. Jag har precis avslutat en kandidatexamen i Computing and IT vid Open University (resultat väntas i december 2026) och har byggt och släppt fem mobilappar längs vägen, varav två finns på Google Play. Jag bygger native Android-appar i Kotlin och Jetpack Compose, och bygger just nu webbverktyg i React och TypeScript.`,
  "about.intro2": `Innan jag började med programmering tillbringade jag över tio år inom besöksnäringen, från vandrarhem och kaféer utomlands till sju år med ett eget kafé i Cambridge. Det var där jag lärde mig vad småföretag faktiskt behöver av sin mjukvara, och vad ett dåligt verktyg kostar när man är beroende av det varje dag. Det är därför jag bygger enkla och pålitliga appar, och varför de flesta av mina appar fungerar offline.`,
  "about.intro3": `Jag arbetar gärna på både engelska och svenska. När jag inte sitter vid tangentbordet är jag oftast i verkstaden, bygger datorer eller ute i fjällen så ofta vädret tillåter, och det är då Trail Weight och Waymark kommer till nytta. Jag tar även emot enstaka frilansuppdrag.`,

  // About: skills
  "about.skills.title": "Kompetens",
  "about.skills.languages": "Språk",
  "about.skills.mobile": "Mobil",
  "about.skills.web": "Webb",
  "about.skills.backend": "Backend och data",
  "about.skills.tools": "Verktyg",

  // ---------- Contact page ----------
  "contact.title": "Kontakt",
  "contact.intro": `Jag söker utvecklarroller i Norrbotten eller på distans, och pratar alltid gärna om projekt och idéer. Använd formuläret eller mejla mig direkt.`,
  "contact.form.name": "Namn",
  "contact.form.email": "E-post",
  "contact.form.message": "Meddelande",
  "contact.form.submit": "Skicka meddelande",

  // ---------- Homepage ----------
  // Home: hero
  "index.title1": "Mjukvaruutvecklare i norra Sverige",
  "index.title2": "Native Android-appar i Kotlin, webbverktyg i React",
  "index.intro": `Jag tar projekt från första skiss och databasdesign till lansering, på svenska eller engelska.`,
  "index.availability": "Öppen för utvecklarroller i Norrbotten och på distans",
  "index.intro.button": "Hör av dig",

  // Home: featured project
  "index.featuredproject.title1": "Utvalt projekt",
  "index.featuredproject.title2": "Under utveckling",
  "index.featuredproject.title3": "Counted",
  "index.featuredproject.subtitle": "Släng skrivplattan och inventera lagret på några minuter.",
  "index.featuredproject.description": `En inventeringsapp för oberoende kaféer, barer och restauranger. Ställ in den på datorn, räkna på telefonen, även utan täckning, och avsluta med beställningslistan klar.`,
  "index.featuredproject.cta": "Se projektet",

  // Home: project cards
  "index.mobileapps.title": "Mobilappar",
  "index.seeProject": "Se projektet",

  // Home: old card text (the cards now use projects.*)
  "index.mobileapps.trailweight.title": "Trail Weight",
  "index.mobileapps.trailweight.description": "Håll koll på vikten på din vandringsutrustning.",
  "index.mobileapps.trailweight.status": "Finns på Google Play",
  "index.mobileapps.trailweight.tech": "Kotlin, Jetpack Compose, Supabase",
  "index.mobileapps.trailweight.imagealt":
    "Trail Weight visar ett cirkeldiagram över en 5 kg Kungsleden-packning, uppdelat efter utrustningskategori",
  "index.mobileapps.waymark.title": "Waymark",
  "index.mobileapps.waymark.description": "Planera och navigera på dina äventyr.",
  "index.mobileapps.waymark.status": "Kommer i början av 2027",
  "index.mobileapps.waymark.tech": "Kotlin, Jetpack Compose, Supabase, MapLibre, Room",
  "index.mobileapps.waymark.imagealt":
    "Waymark som visar en topografisk karta över Sarek med en vandringsrutt och sparade nålar",
  "index.mobileapps.woodworking.title": "Five Cut",
  "index.mobileapps.woodworking.description": "Kalkylator för femsnittsmetoden för kapslädar.",
  "index.mobileapps.woodworking.status": "Finns på Google Play",
  "index.mobileapps.woodworking.tech": "Kotlin, Jetpack Compose",
  "index.mobileapps.woodworking.imagealt":
    "Five Cut som visar kalkylatorn för femsnittsmetoden med ett beräknat justeringsmått för anhållet",

  // Home: about me
  "index.aboutme.alttext": "Adam i början av en vandring",
  "index.aboutme.title": "Om mig",
  "index.aboutme.description": `Jag tillbringade över ett årtionde inom besöksnäringen, varav sju år med mitt eget kafé i Cambridge, innan jag skolade om mig via Open University. Nu bygger jag appar och webbverktyg från norra Sverige, för småföretag och för det jag älskar, som vandring och träarbete.`,
  "index.aboutme.cta": "Läs mer om mig",

  // Home: get in touch
  "index.getintouch.title": "Hör av dig",
  "index.getintouch.description": `Oavsett om du rekryterar, har ett projekt i åtanke eller bara vill prata mjukvara, skicka ett meddelande så återkommer jag så snart jag kan.`,
  "index.getintouch.cta": "Skicka ett meddelande",

  // ---------- Projects page ----------
  "projects.meta.title": "Projekt | Adam Hodges",
  "projects.meta.description":
    "Appar och verktyg jag har byggt, från lagerinventering till vandring.",
  "projects.title": "Projekt",
  "projects.subtitle": "Appar och verktyg jag har byggt, från lagerinventering till vandring.",
  "projects.github": "GitHub",

  // Project: Portfolio
  "projects.portfolio.status": "Publicerad",
  "projects.portfolio.title": "Den här webbplatsen",
  "projects.portfolio.desc1": `Min portfolio, byggd med Astro och Tailwind CSS, med fullständiga versioner på engelska och svenska. Det är en statisk webbplats utan ramverk på klientsidan, så sidorna är snabba och lätta, och all text finns i en enda typad översättningsfil.`,
  "projects.portfolio.desc2part1": `Den driftas på Vercel, och koden är öppen källkod på`,
  "projects.portfolio.desc2part2": `.`,

  // Project: Counted
  "projects.counted.status": "Under utveckling",
  "projects.counted.title": "Counted",
  "projects.counted.subtitle": "Släng skrivplattan och inventera lagret på några minuter.",
  "projects.counted.description": `En inventeringsapp för oberoende kaféer, barer och restauranger. Ställ in den på datorn, räkna på telefonen, även utan täckning, och avsluta med beställningslistan klar.`,
  "projects.counted.laptopAlt":
    "Counteds kontrollpanel som visar en pågående inventering, med antal för varje förvaringsutrymme",
  "projects.counted.phoneAlt":
    "Inventering i Counteds mobilapp, med plus- och minusknappar för varje produkt",

  // Project: Trail Weight
  "projects.trailweight.status": "Finns nu på Google Play",
  "projects.trailweight.title": "Trail Weight",
  "projects.trailweight.description": "Håll koll på vikten på din vandringsutrustning.",
  "projects.trailweight.tech": "Kotlin, Jetpack Compose, Room",
  "projects.trailweight.alt":
    "Trail Weight-appen som visar en lista över vandringsutrustning med vikter och totalvikt",
  "projects.trailweight.desc1": `Trail Weight hjälper vandrare och ultralättvandrare att hålla koll på vikten på sin utrustning och direkt se vad som tynger mest. Packningen sorteras från tyngst till lättast, med ett cirkeldiagram som visar viktfördelningen per kategori.`,
  "projects.trailweight.desc2part1": `Appen är byggd med Kotlin och Jetpack Compose, med databas via Room. Koden är öppen källkod på`,
  "projects.trailweight.desc2part2": `.`,
  "projects.trailweight.cta": "Visa på Google Play",

  // Project: Waymark
  "projects.waymark.status": "Kommer i början av 2027",
  "projects.waymark.title": "Waymark",
  "projects.waymark.description": "Planera dina äventyr och hitta rätt.",
  "projects.waymark.tech": "Kotlin, Jetpack Compose, Supabase, MapLibre, Room",
  "projects.waymark.alt":
    "Waymark som visar en topografisk karta över Sarek med en vandringsrutt och sparade platser.",
  "projects.waymark.desc1": `Waymark är en vandringsapp för Sverige där du planerar och sparar dina turer. Lägg till rutter, stugor, vindskydd, lägerplatser och fiskeplatser, och ha dem med dig offline, med kartor som fungerar utan täckning.`,
  "projects.waymark.desc2": `Appen är byggd med Kotlin och Jetpack Compose, med Supabase och PostGIS för konton och geodata, och Room för offlinelagring i telefonen. MapLibre driver kartorna med kartplattor från Lantmäteriet, och Resend sköter e-posten.`,
  "projects.waymark.point1": `Få exakta höjdprofiler och avståndsberäkningar för dina vandringar.`,
  "projects.waymark.point2":
    "Lägg till information på dina sparade platser, som namn, beskrivningar, foton och anteckningar.",
  "projects.waymark.point3": "Spara och dela dina favoritplatser och vandringar med QR-kod.",
  "projects.waymark.point4": "Importera eller exportera rutter som GPX-filer.",
  "projects.waymark.point5":
    "MVVM-arkitektur med ViewModels som kan enhetstestas utan en riktig databas.",
  "projects.waymark.point6":
    "Byggd som mitt examensarbete, med tester i JUnit och Mockito och CI via GitHub Actions.",
  "projects.waymark.shots.label": "Skärmbilder från Waymark",
  "projects.waymark.shots.route.caption": "Höjdprofil, sträcka och foton för en rutt.",
  "projects.waymark.shots.route.alt":
    "Waymark som visar rutten Saltoluokta–Kvikkjokk, 71,2 km med 1 598 m stigning, dess höjdprofil och ett foto av en sjö nedanför fjällen.",
  "projects.waymark.shots.entity.caption":
    "Ett sparat vindskydd med faciliteter, foton och anteckningar.",
  "projects.waymark.shots.entity.alt":
    "Waymark som visar Sierre vindskydd, med ikoner för ved och dass, ett foto av vindskyddet och eldstaden samt en anteckning.",
  "projects.waymark.shots.qr.caption": "Dela rutter och platser med en QR-kod.",
  "projects.waymark.shots.qr.alt": "Waymark som visar en QR-kod för att dela rutten Nikka–Vakko.",
  "projects.waymark.shots.filter.caption": "Filtrera sparade rutter efter sträcka och favoriter.",
  "projects.waymark.shots.filter.alt":
    "Waymarks filtermeny med tre rutter, deras sträcka och stigning, samt antal sparade platser per typ.",

  // Project: Five Cut
  "projects.fivecut.status": "Finns nu på Google Play",
  "projects.fivecut.title": "Five Cut",
  "projects.fivecut.description": "Kalkylator för femsnittsmetoden för kapslädar.",
  "projects.fivecut.tech": "Kotlin, Jetpack Compose",
  "projects.fivecut.alt":
    "Five Cut-appen som visar en kalkylator för femsnittsmetoden för att justera en kapsläde till bordsågen.",
  "projects.fivecut.desc1": `Alla appar är inte komplexa, och vissa löser ett enda problem. Five Cut räknar ut exakt hur mycket du behöver justera kapslädens anhåll med femsnittsmetoden. Det är en liten app, men den sparar tid, löser ett verkligt problem och sköter dessutom snabba omvandlingar mellan tum och millimeter.`,
  "projects.fivecut.desc2part1": `Appen är byggd med Kotlin och Jetpack Compose, och koden är öppen källkod på`,
  "projects.fivecut.desc2part2": `.`,

  // Project: Norrsken
  "projects.norrsken.status": "Kommer snart till Google Play",
  "projects.norrsken.title": "Norrsken",
  "projects.norrsken.description": "Väder och norrskensprognoser i samma app.",
  "projects.norrsken.tech": "Kotlin, Jetpack Compose",
  "projects.norrsken.alt":
    "Norrsken som visar aktuellt väder och norrskensprognos för Boden kommun.",
  "projects.norrsken.desc1": `Norrsken kombinerar väderdata i realtid med live-spårning av norrsken för att hjälpa dig planera utifrån väder och norrskenssynlighet. Appen har reaktiv temperaturberoende färgkodning, egna animerade vädereffekter för regn och snö, samt rena, skrollbara UI-kort.`,
  "projects.norrsken.desc2part1": `Den är byggd med Kotlin och Jetpack Compose, med väderdata från norska Meteorologisk institutt och norrskensdata från NOAA. Appen är öppen källkod på`,
  "projects.norrsken.desc2part2": `.`,

  // ---------- Footer ----------
  "footer.role": "Utvecklare i norra Sverige",
  "footer.nav.projects": "Projekt",
  "footer.nav.about": "Om",
  "footer.nav.contact": "Kontakt",
};

// =====================================================================
// HELPERS
// =====================================================================

export const ui = { en, sv };

export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split("/");
  if (Object.hasOwn(ui, firstSegment)) return firstSegment as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}
