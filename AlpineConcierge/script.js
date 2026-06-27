const phone = "4367761410679";

const translations = {
  de: {
    navServices: "Services",
    navRegions: "Regionen",
    navRequest: "Anfrage",
    navFaq: "FAQ",
    navLegal: "Impressum",
    eyebrow: "Ihr persönlicher",
    heroTitle: "Concierge-Service in Tirol",
    heroText: "Wir kümmern uns um die Details, damit Sie Ihre Zeit in Tirol in vollen Zügen genießen können.",
    heroButton: "WhatsApp Concierge",
    heroNote: "Diskret · zuverlässig · persönlich",
    card1Title: "Exklusiv",
    card1Text: "Maßgeschneiderte Lösungen für höchste Ansprüche.",
    card2Title: "Persönlich",
    card2Text: "Individuelle Betreuung mit Herz und Diskretion.",
    card3Title: "Regional",
    card3Text: "Beste lokale Kontakte und Insider-Wissen.",
    card4Title: "Zeit sparen",
    card4Text: "Wir übernehmen die Organisation – Sie genießen.",
    introLabel: "Alpine Concierge Tirol",
    introTitle: "Mehr als Service. Ihr persönlicher Schlüssel zu Tirol.",
    introText: "Ob Restaurant, Transfer, Chalet, Familienprogramm oder kurzfristiger Wunsch: Alpine Concierge Tirol organisiert diskret, schnell und persönlich.",
    servicesLabel: "Premium Services",
    servicesTitle: "Alles, was Ihren Aufenthalt besonders macht",
    serviceRestaurant: "Restaurants",
    serviceRestaurantText: "Reservierungen, Empfehlungen und besondere kulinarische Erlebnisse.",
    serviceExperience: "Erlebnisse",
    serviceExperienceText: "Ski, Wandern, Kultur, private Guides und Hidden Gems.",
    serviceTransfer: "Chauffeur",
    serviceTransferText: "Transfers, Fahrer, Flughafentransfer und individuelle Mobilität.",
    serviceHotel: "Hotels & Chalets",
    serviceHotelText: "Exklusive Unterkünfte und besondere Hideaways.",
    serviceWellness: "Wellness",
    serviceWellnessText: "Spa, Beauty, Massage und private Wohlfühlmomente.",
    serviceVip: "VIP Service",
    serviceVipText: "Diskrete Organisation für besondere Wünsche.",
    regionsLabel: "Tirol entdecken",
    regionsTitle: "Region auswählen",
    promiseLabel: "Transparent · persönlich · fair",
    promiseTitle: "Keine klassische Preisliste.",
    promiseText: "Die erste Anfrage ist unverbindlich. Viele Empfehlungen und Vermittlungen sind kostenfrei. Sollte eine individuelle Concierge-Leistung oder besonderer Organisationsaufwand entstehen, erhalten Sie vorab ein klares Angebot.",
    requestLabel: "WhatsApp Anfrage",
    requestTitle: "Nachricht automatisch vorbereiten",
    selectService: "Service",
    selectRegion: "Region",
    selectTime: "Wann?",
    selectPeople: "Personen",
    extraLabel: "Zusätzliche Nachricht",
    sendWhatsapp: "Nachricht auf WhatsApp senden",
    faqTitle: "Häufige Fragen",
    faq1Q: "Kostet die erste Anfrage etwas?",
    faq1A: "Nein. Die erste Anfrage über WhatsApp ist unverbindlich.",
    faq2Q: "Wann entstehen Kosten?",
    faq2A: "Nur wenn eine individuelle Concierge-Leistung oder besonderer Organisationsaufwand entsteht. Sie erhalten vorher ein klares Angebot.",
    faq3Q: "Ist Alpine Concierge Tirol eine Buchungsplattform?",
    faq3A: "Nein. Wir sind persönlicher Concierge und vermitteln oder organisieren passende Leistungen auf Anfrage.",
    legalLabel: "Rechtliches",
    legalTitle: "Impressum & Datenschutz",
    legalText: "Personenbezogene Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nur weitergegeben, wenn dies zur gewünschten Concierge-Leistung erforderlich ist. Alpine Concierge Tirol organisiert und vermittelt Leistungen; Verträge mit Dritten kommen direkt mit dem jeweiligen Leistungserbringer zustande.",
    services: ["Restaurant / Gourmet", "Aktivitäten & Erlebnisse", "Transfer / Chauffeur", "Unterkunft / Chalet / Hotel", "Wellness / Spa", "VIP-Service", "Notfallhilfe", "Individueller Wunsch"],
    regions: ["Noch offen", "Innsbruck", "Kitzbühel", "Seefeld", "Ischgl", "St. Anton", "Sölden / Ötztal", "Zillertal", "Achensee", "Wilder Kaiser", "Osttirol"],
    times: ["Heute", "Morgen", "Dieses Wochenende", "Nächste Woche", "Datum noch offen"],
    people: ["1 Person", "2 Personen", "3–4 Personen", "Familie", "Gruppe", "Noch offen"],
    waIntro: "Hallo Alpine Concierge Tirol, ich möchte eine Anfrage stellen:"
  },
  en: {
    navServices: "Services",
    navRegions: "Regions",
    navRequest: "Request",
    navFaq: "FAQ",
    navLegal: "Legal",
    eyebrow: "Your personal",
    heroTitle: "Concierge Service in Tirol",
    heroText: "We take care of the details so you can fully enjoy your time in Tirol.",
    heroButton: "WhatsApp Concierge",
    heroNote: "Discreet · reliable · personal",
    card1Title: "Exclusive",
    card1Text: "Tailor-made solutions for premium expectations.",
    card2Title: "Personal",
    card2Text: "Individual support with discretion and care.",
    card3Title: "Local",
    card3Text: "Trusted local contacts and insider knowledge.",
    card4Title: "Time saving",
    card4Text: "We organise everything – you enjoy.",
    introLabel: "Alpine Concierge Tirol",
    introTitle: "More than service. Your personal key to Tirol.",
    introText: "Restaurants, transfers, chalets, family programmes or last-minute requests: Alpine Concierge Tirol organises discreetly, quickly and personally.",
    servicesLabel: "Premium Services",
    servicesTitle: "Everything that makes your stay exceptional",
    serviceRestaurant: "Restaurants",
    serviceRestaurantText: "Reservations, recommendations and special culinary experiences.",
    serviceExperience: "Experiences",
    serviceExperienceText: "Skiing, hiking, culture, private guides and hidden gems.",
    serviceTransfer: "Chauffeur",
    serviceTransferText: "Transfers, drivers, airport transfers and private mobility.",
    serviceHotel: "Hotels & Chalets",
    serviceHotelText: "Exclusive accommodation and special hideaways.",
    serviceWellness: "Wellness",
    serviceWellnessText: "Spa, beauty, massage and private relaxation moments.",
    serviceVip: "VIP Service",
    serviceVipText: "Discreet organisation for special wishes.",
    regionsLabel: "Discover Tirol",
    regionsTitle: "Select region",
    promiseLabel: "Transparent · personal · fair",
    promiseTitle: "No standard price list.",
    promiseText: "Your first enquiry is non-binding. Many recommendations and referrals are free. If an individual concierge service or special organisation is required, you receive a clear offer in advance.",
    requestLabel: "WhatsApp Request",
    requestTitle: "Prepare your message automatically",
    selectService: "Service",
    selectRegion: "Region",
    selectTime: "When?",
    selectPeople: "People",
    extraLabel: "Additional message",
    sendWhatsapp: "Send message on WhatsApp",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "Is the first enquiry free?",
    faq1A: "Yes. Your first WhatsApp enquiry is non-binding.",
    faq2Q: "When do costs arise?",
    faq2A: "Only if an individual concierge service or special organisational effort is required. You receive a clear offer in advance.",
    faq3Q: "Is Alpine Concierge Tirol a booking platform?",
    faq3A: "No. We are a personal concierge service and arrange or refer suitable services upon request.",
    legalLabel: "Legal",
    legalTitle: "Legal Notice & Privacy",
    legalText: "Personal data is used only to process your enquiry and shared only if required for the requested concierge service. Alpine Concierge Tirol organises and refers services; contracts with third-party providers are concluded directly with the respective provider.",
    services: ["Restaurant / Gourmet", "Activities & Experiences", "Transfer / Chauffeur", "Accommodation / Chalet / Hotel", "Wellness / Spa", "VIP Service", "Emergency support", "Individual request"],
    regions: ["Not decided yet", "Innsbruck", "Kitzbühel", "Seefeld", "Ischgl", "St. Anton", "Sölden / Ötztal", "Zillertal", "Achensee", "Wilder Kaiser", "East Tirol"],
    times: ["Today", "Tomorrow", "This weekend", "Next week", "Date not decided yet"],
    people: ["1 person", "2 people", "3–4 people", "Family", "Group", "Not decided yet"],
    waIntro: "Hello Alpine Concierge Tirol, I would like to make an enquiry:"
  },
  it: {
    navServices: "Servizi",
    navRegions: "Regioni",
    navRequest: "Richiesta",
    navFaq: "FAQ",
    navLegal: "Note legali",
    eyebrow: "Il tuo",
    heroTitle: "Concierge personale in Tirolo",
    heroText: "Ci occupiamo dei dettagli, così puoi goderti appieno il tuo soggiorno in Tirolo.",
    heroButton: "WhatsApp Concierge",
    heroNote: "Discreto · affidabile · personale",
    card1Title: "Esclusivo",
    card1Text: "Soluzioni su misura per esigenze elevate.",
    card2Title: "Personale",
    card2Text: "Assistenza individuale con cura e discrezione.",
    card3Title: "Locale",
    card3Text: "Contatti locali affidabili e conoscenza del territorio.",
    card4Title: "Risparmio di tempo",
    card4Text: "Organizziamo noi – tu ti godi il soggiorno.",
    introLabel: "Alpine Concierge Tirol",
    introTitle: "Più di un servizio. La tua chiave personale per il Tirolo.",
    introText: "Ristoranti, transfer, chalet, programmi per famiglie o richieste last minute: Alpine Concierge Tirol organizza in modo discreto, rapido e personale.",
    servicesLabel: "Servizi Premium",
    servicesTitle: "Tutto ciò che rende speciale il tuo soggiorno",
    serviceRestaurant: "Ristoranti",
    serviceRestaurantText: "Prenotazioni, consigli ed esperienze culinarie speciali.",
    serviceExperience: "Esperienze",
    serviceExperienceText: "Sci, trekking, cultura, guide private e luoghi nascosti.",
    serviceTransfer: "Chauffeur",
    serviceTransferText: "Transfer, autisti, aeroporto e mobilità privata.",
    serviceHotel: "Hotel & Chalet",
    serviceHotelText: "Alloggi esclusivi e hideaway speciali.",
    serviceWellness: "Wellness",
    serviceWellnessText: "Spa, beauty, massaggi e momenti di relax privati.",
    serviceVip: "Servizio VIP",
    serviceVipText: "Organizzazione discreta per desideri speciali.",
    regionsLabel: "Scopri il Tirolo",
    regionsTitle: "Scegli la regione",
    promiseLabel: "Trasparente · personale · corretto",
    promiseTitle: "Nessun listino classico.",
    promiseText: "La prima richiesta non è vincolante. Molti consigli e segnalazioni sono gratuiti. Se è richiesto un servizio individuale, riceverai prima un’offerta chiara.",
    requestLabel: "Richiesta WhatsApp",
    requestTitle: "Prepara automaticamente il messaggio",
    selectService: "Servizio",
    selectRegion: "Regione",
    selectTime: "Quando?",
    selectPeople: "Persone",
    extraLabel: "Messaggio aggiuntivo",
    sendWhatsapp: "Invia messaggio su WhatsApp",
    faqTitle: "Domande frequenti",
    faq1Q: "La prima richiesta è gratuita?",
    faq1A: "Sì. La prima richiesta via WhatsApp non è vincolante.",
    faq2Q: "Quando ci sono costi?",
    faq2A: "Solo se è richiesto un servizio concierge individuale o un’organizzazione speciale. Riceverai prima un’offerta chiara.",
    faq3Q: "Alpine Concierge Tirol è una piattaforma di prenotazione?",
    faq3A: "No. Siamo un concierge personale e organizziamo o segnaliamo servizi su richiesta.",
    legalLabel: "Note legali",
    legalTitle: "Note legali & Privacy",
    legalText: "I dati personali vengono utilizzati solo per elaborare la richiesta e trasmessi solo se necessario per il servizio richiesto. Alpine Concierge Tirol organizza e segnala servizi; i contratti con terzi sono conclusi direttamente con il rispettivo fornitore.",
    services: ["Ristorante / Gourmet", "Attività & Esperienze", "Transfer / Chauffeur", "Alloggio / Chalet / Hotel", "Wellness / Spa", "Servizio VIP", "Assistenza urgente", "Richiesta individuale"],
    regions: ["Non deciso", "Innsbruck", "Kitzbühel", "Seefeld", "Ischgl", "St. Anton", "Sölden / Ötztal", "Zillertal", "Achensee", "Wilder Kaiser", "Tirolo Orientale"],
    times: ["Oggi", "Domani", "Questo weekend", "La prossima settimana", "Data non ancora decisa"],
    people: ["1 persona", "2 persone", "3–4 persone", "Famiglia", "Gruppo", "Non deciso"],
    waIntro: "Ciao Alpine Concierge Tirol, vorrei inviare una richiesta:"
  }
};

let currentLang = "de";
let selectedService = "";
let selectedRegion = "";

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".language-switch button").forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

document.querySelectorAll(".service-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".service-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    selectedService = card.dataset.service;
    updateSelectToValue("serviceSelect", selectedService);
    location.hash = "#request";
    buildWhatsApp();
  });
});

document.querySelectorAll(".region-grid button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".region-grid button").forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
    selectedRegion = button.dataset.region;
    updateSelectToValue("regionSelect", selectedRegion);
    buildWhatsApp();
  });
});

function updateSelectToValue(id, value) {
  const select = document.getElementById(id);
  [...select.options].forEach((option, index) => {
    if (option.textContent === value || option.value === value) {
      select.selectedIndex = index;
    }
  });
}

function fillSelect(id, values) {
  const select = document.getElementById(id);
  const oldIndex = select.selectedIndex >= 0 ? select.selectedIndex : 0;
  select.innerHTML = "";
  values.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
  select.selectedIndex = Math.min(oldIndex, values.length - 1);
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll(".language-switch button").forEach(button => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  fillSelect("serviceSelect", translations[lang].services);
  fillSelect("regionSelect", translations[lang].regions);
  fillSelect("timeSelect", translations[lang].times);
  fillSelect("peopleSelect", translations[lang].people);

  document.getElementById("extraText").placeholder =
    lang === "de" ? "Zum Beispiel: Wir suchen ein besonderes Erlebnis für zwei Personen." :
    lang === "en" ? "For example: We are looking for a special experience for two people." :
    "Per esempio: Cerchiamo un’esperienza speciale per due persone.";

  buildWhatsApp();
}

["serviceSelect", "regionSelect", "timeSelect", "peopleSelect", "extraText"].forEach(id => {
  document.getElementById(id).addEventListener("input", buildWhatsApp);
  document.getElementById(id).addEventListener("change", buildWhatsApp);
});

function buildWhatsApp() {
  const t = translations[currentLang];
  const service = document.getElementById("serviceSelect").value;
  const region = document.getElementById("regionSelect").value;
  const time = document.getElementById("timeSelect").value;
  const people = document.getElementById("peopleSelect").value;
  const extra = document.getElementById("extraText").value.trim();

  let text = `${t.waIntro}\n\nService: ${service}\nRegion: ${region}\nZeitpunkt: ${time}\nPersonen: ${people}`;
  if (extra) text += `\n\nZusatzinfo: ${extra}`;

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  document.getElementById("sendWhatsapp").href = url;
  document.getElementById("floatingWhatsapp").href = url;
  document.getElementById("heroWhatsapp").href = url;
}

const browserLang = (navigator.language || "de").slice(0,2);
setLanguage(["de","en","it"].includes(browserLang) ? browserLang : "de");

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js").catch(() => {});
}
