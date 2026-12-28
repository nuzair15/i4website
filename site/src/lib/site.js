// Site-wide settings, navigation and shared content. Edit here; every page reads from this file.
export const SITE = {
  name: "i4 Technologies",
  legalName: "i4 Technologies",
  tagline: "Building the future through printed intelligence",
  motto: "Inform. Interact. Integrate. Innovate.",
  url: "https://i4techno.com",
  email: "info@i4techno.com",
  academicsEmail: "academics@i4techno.com",
  finlandEmail: "info@i4techno.fi",
  finlandPhone: "+358 40 703 0052",
  foundingYear: "2005",
};

// Offices as listed on the previous i4techno.com (Connect page) and the i4techno.fi site.
export const OFFICES = [
  { region: "Finland", company: "i4 Technologies Oy (formerly Keeploop Oy)", role: "European technology and development hub",
    street: "Vestonkulma 1", locality: "Tampere", country: "Finland", countryCode: "FI",
    phone: "+358 40 703 0052", email: "info@i4techno.fi" },
  { region: "United Arab Emirates", company: "i4 Technologies FZC", role: "Gulf deployment and international partnerships",
    street: "Dubai Silicon HQ", locality: "Dubai", country: "United Arab Emirates", countryCode: "AE", email: "info@i4techno.com" },
  { region: "India", company: "i4 Technologies, camp office", role: "Skilling, deployment and the National Printed Intelligence Mission",
    street: "Level 2, City Centre", locality: "Kerala", postalCode: "680001", country: "India", countryCode: "IN", email: "info@i4techno.com" },
];

// Social profiles linked from the previous i4techno.com footer. Add LinkedIn here when the company page URL is confirmed.
export const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/i4technologies" },
  { label: "Instagram", href: "https://www.instagram.com/i4techno/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCTq_cXfTHegGeLi86oqSNhw/" },
];

// Main navigation. The four i's (the meaning of "i4") lead; each opens a panel of its sections.
export const NAV = [
  { label: "Inform", href: "/inform/", blurb: "Who we are: vision, founder and the i4 group", children: [
    { label: "Vision and mission", href: "/inform/#vision" },
    { label: "Founder", href: "/inform/#founder" },
    { label: "Board", href: "/inform/#board" },
    { label: "The i4 group", href: "/inform/#group" },
    { label: "Where we work", href: "/inform/#presence" } ] },
  { label: "Interact", href: "/interact/", blurb: "Our story, our partners and how to work with us", children: [
    { label: "Who we are", href: "/interact/#who" },
    { label: "History", href: "/interact/#history" },
    { label: "Partnerships", href: "/interact/#partners" },
    { label: "How a partnership starts", href: "/interact/#start" } ] },
  { label: "Integrate", href: "/integrate/", blurb: "From knowledge to industry: the i4 ecosystem", children: [
    { label: "The ecosystem", href: "/integrate/#ecosystem" },
    { label: "Industry 5.0", href: "/integrate/#industry" },
    { label: "Services to industry", href: "/integrate/#services" },
    { label: "Commercialisation", href: "/integrate/#commercialisation" } ] },
  { label: "Innovate", href: "/innovate/", blurb: "Printed intelligence, research, IP and applications", children: [
    { label: "Printed intelligence", href: "/innovate/" },
    { label: "Research and IP", href: "/ip-lead/" },
    { label: "Usability and utility", href: "/u-u/" } ] },
  { label: "Education", href: "/education/" },
  { label: "NPIM", href: "/npim/" },
  { label: "News", href: "/news-media/" },
  { label: "Connect", href: "/connect/", button: true },
];

export const FOOTER = [
  { title: "i4", links: [
    { label: "Inform", href: "/inform/" }, { label: "Interact", href: "/interact/" },
    { label: "Integrate", href: "/integrate/" }, { label: "Innovate", href: "/innovate/" } ] },
  { title: "Programmes", links: [
    { label: "Education 5.0", href: "/education/" }, { label: "NPIM", href: "/npim/" },
    { label: "Research and IP", href: "/ip-lead/" }, { label: "Usability and utility", href: "/u-u/" } ] },
  { title: "Company", links: [
    { label: "News and media", href: "/news-media/" }, { label: "Events", href: "/news-media/#events" },
    { label: "Connect", href: "/connect/" }, { label: "Imprint", href: "/imprint/" }, { label: "Sitemap", href: "/sitemap/" } ] },
  { title: "Our sites", links: [
    { label: "i4techno.fi", href: "https://i4techno.fi" }, { label: "npim.in", href: "https://npim.in" }, { label: "umersalim.com", href: "https://umersalim.com" } ] },
];

// The 14-stage ecosystem flow from the i4 website brief.
export const ECOSYSTEM = [
  { phase: "Knowledge intelligence", stages: [
    { t: "Global technology intelligence" }, { t: "KIT", s: "Knowledge Intelligence" }, { t: "Education 5.0" },
    { t: "Curriculum and faculty development" }, { t: "Student skilling" } ] },
  { phase: "Business integration", stages: [
    { t: "Research and innovation" }, { t: "PoC and prototype" }, { t: "Pilot manufacturing" }, { t: "Testing and IP" },
    { t: "Technology transfer" }, { t: "BIT", s: "Business Integration" } ] },
  { phase: "Global leadership", stages: [ { t: "Industrial manufacturing" }, { t: "Industry 5.0" }, { t: "Global markets" } ] },
];

export const STAKEHOLDERS = ["Government", "Universities", "Research institutes", "Industry", "Investors", "Startups"];
