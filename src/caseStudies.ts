export type Screen = {
  src: string;
  title: string;
  alt: string;
};

export type CaseStudyData = {
  slug: string;
  title: string;
  meta: string;
  lede: string;
  galleryTitle: string;
  gallerySub: string;
  screens: Screen[];
};

export const caseStudies: CaseStudyData[] = [
  {
    slug: "wayward-games",
    title: "Wayward Games Network Infrastructure",
    meta: "AutoCAD · Canva · Figma · Cisco Packet Tracer",
    lede: "Strategizing, designing, and configuring network infrastructure for Wayward Games through network simulation. Covers how a 5-story building's network connections are laid out, with recommended PC specs for each department to operate flawlessly.",
    galleryTitle: "Layout diagrams",
    gallerySub: "Click any diagram to view it full size.",
    screens: [
      { src: "/assets/wayward-1-parking-lot.png", title: "Parking Lot", alt: "Parking lot layout" },
      { src: "/assets/wayward-2-ground-floor.png", title: "Ground Floor", alt: "Ground floor network layout" },
      { src: "/assets/wayward-3-second-floor.png", title: "Second Floor", alt: "Second floor network layout" },
      { src: "/assets/wayward-4-third-floor.png", title: "Third Floor", alt: "Third floor network layout" },
      { src: "/assets/wayward-5-fourth-floor.png", title: "Fourth Floor", alt: "Fourth floor network layout" },
      { src: "/assets/wayward-6-fifth-floor.png", title: "Fifth Floor", alt: "Fifth floor network layout" },
    ],
  },
  {
    slug: "protech",
    title: "ProTech",
    meta: "HTML · CSS · Figma · Canva",
    lede: "A hand-coded UI/UX design concept for a mobile digital-privacy and security app. Covers the full experience, from login through nine core features, focused on helping users protect their personal data, passwords, and privacy online.",
    galleryTitle: "Screens",
    gallerySub: "Click any screen to view it full size.",
    screens: [
      { src: "/assets-protech/protech-1-home.png", title: "Home", alt: "Home screen" },
      { src: "/assets-protech/protech-2-home-features.png", title: "Home: Feature List", alt: "Home features list" },
      { src: "/assets-protech/protech-3-login.png", title: "Login", alt: "Login screen" },
      { src: "/assets-protech/protech-4-know-your-rights.png", title: "Know Your Rights", alt: "Know Your Rights feature" },
      { src: "/assets-protech/protech-5-consent-databreach.png", title: "Consent Tracker & Data Breach Alerts", alt: "Consent Tracker and Data Breach Alerts" },
      { src: "/assets-protech/protech-6-privacy-password.png", title: "Privacy Settings & Password Strength", alt: "Privacy Settings Checker and Password Strength Analyzer" },
      { src: "/assets-protech/protech-7-file-encryption.png", title: "Secure File Encryption", alt: "Secure File Encryption feature" },
      { src: "/assets-protech/protech-8-phishing-detector.png", title: "Phishing Detector", alt: "Phishing Detector feature" },
      { src: "/assets-protech/protech-9-privacy-policy.png", title: "Privacy Policy Analyzer", alt: "Privacy Policy Analyzer feature" },
    ],
  },
  {
    slug: "fempreneur",
    title: "Fempreneur",
    meta: "Canva",
    lede: "A commissioned website wireframe for Fempreneur, a small business selling handmade beaded jewelry and vintage clothing. My first web design project, designed entirely in Canva, covering the homepage, product catalog pages, and footer/about section.",
    galleryTitle: "Screens",
    gallerySub: "Click any screen to view it full size.",
    screens: [
      { src: "/assets-fempreneur/fempreneur-1-homepage.png", title: "Homepage", alt: "Fempreneur homepage" },
      { src: "/assets-fempreneur/fempreneur-2-beaded-jewelry.png", title: "Beaded Jewelry Catalog", alt: "Beaded Jewelry catalog page" },
      { src: "/assets-fempreneur/fempreneur-3-vintage-shirts.png", title: "Vintage Shirts Catalog", alt: "Vintage Shirts catalog page" },
      { src: "/assets-fempreneur/fempreneur-4-about-footer.png", title: "About & Footer", alt: "About and footer section" },
    ],
  },
];