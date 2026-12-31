export type ProjectKind = "Client website" | "Template" | "Design demo" | "Injaazh product";

export interface CatalogProject {
  slug: string;
  title: string;
  kind: ProjectKind;
  category: string;
  tags: string[];
  subtitle: string;
  overview: string;
  img: string;
  mobileImg?: string;
  desktopCapture?: { width: number; height: number; scroll?: boolean; fit?: "contain"; fullPage?: { src: string; width: number; height: number; scroll?: boolean } };
  mobileCrop?: { width: number; height: number; position?: string };
  accent: string;
  secondaryAccent?: string;
  lightAccent?: string;
  accentForeground?: string;
  link?: string;
  gallery?: { title: string; img: string }[];
}

// Only approved, viewable work belongs here. The archive, sitemap and detail routes
// all use this list. Never infer a client relationship from a URL or an ID.
export const catalogProjects: CatalogProject[] = [
  {
    slug: "the-ultrasound-source",
    title: "THE ULTRASOUND SOURCE",
    kind: "Client website",
    category: "Medical equipment",
    tags: [
      "Ultrasound",
      "Product catalog",
      "Quote requests"
    ],
    subtitle: "An equipment catalog for clinics comparing portable ultrasound machines and requesting quotes.",
    overview: "A buyer can browse equipment, open a model to review its specifications, and ask about pricing. The resource section gives readers a place to learn about the equipment before speaking with a supplier.",
    img: "/assets/tuss.png",
    accent: "#00E5FF",
    secondaryAccent: "#6324FC",
    link: "https://theultrasoundsource.com/",
    gallery: [
      {
        img: "/assets/tuss.png",
        title: "Homepage"
      },
      {
        img: "/assets/store-tuss.png",
        title: "Equipment catalog"
      },
      {
        img: "/assets/machine-tuss.png",
        title: "Product and quote request"
      },
      {
        img: "/assets/news-tuss.png",
        title: "Resource center"
      }
    ]
  },
  {
    slug: "aka-moving",
    title: "AKA MOVING",
    kind: "Client website",
    category: "Moving services",
    tags: [
      "Montreal",
      "English and French",
      "Moving estimates"
    ],
    subtitle: "A bilingual moving website for Montreal households and businesses planning a move.",
    overview: "Moving a home and relocating an office involve different questions. Dedicated service pages help visitors identify the right option before they request an estimate in English or French.",
    img: "/assets/aka-moving.png",
    mobileImg: "/assets/aka_moving_phone_view.jpeg",
    accent: "#00E5FF",
    secondaryAccent: "#6324FC",
    link: "https://akamoving.com",
    gallery: [
      {
        img: "/assets/aka-moving.png",
        title: "Moving estimate"
      },
      {
        img: "/assets/aka_moving_phone_view.jpeg",
        title: "Mobile navigation"
      },
      {
        img: "/assets/aka-moving.png",
        title: "Moving services"
      }
    ]
  },
  {
    slug: "deliver-my-motor",
    title: "DELIVER MY MOTOR",
    kind: "Client website",
    category: "Vehicle transport",
    tags: [
      "UK",
      "Transport quotes",
      "Marketplace"
    ],
    subtitle: "A UK vehicle transport marketplace where customers can request delivery quotes and carriers can find jobs.",
    overview: "Vehicle owners start with a transport request. A separate carrier view presents available work, while service categories and transporter reviews help customers compare options.",
    img: "/assets/deliver-my-motor.png",
    accent: "#FF6B00",
    secondaryAccent: "#0066FF",
    link: "https://www.delivermymotor.com/",
    gallery: [
      {
        img: "/assets/deliver-my-motor.png",
        title: "Transport request"
      },
      {
        img: "/assets/deliver_my_motor_1.png",
        title: "Delivery services"
      },
      {
        img: "/assets/deliver-my-motor.png",
        title: "Carrier view"
      },
      {
        img: "/assets/deliver_my_motor_1.png",
        title: "Transporter reviews"
      }
    ]
  },
  {
    slug: "salam-medical",
    title: "SALAM MEDICAL",
    kind: "Client website",
    category: "Home healthcare",
    tags: [
      "Jeddah",
      "Arabic",
      "Appointment booking"
    ],
    subtitle: "An Arabic healthcare website for families exploring home visits and medical services in Jeddah.",
    overview: "The right-to-left layout connects service descriptions with doctor profiles and appointment requests. Visitors can explore home testing separately from other types of care.",
    img: "/assets/salam-medical.png",
    accent: "#00A3FF",
    secondaryAccent: "#10B981",
    link: "https://salammedical.com/",
    gallery: [
      {
        img: "/assets/salam-medical.png",
        title: "Homepage"
      },
      {
        img: "/assets/salam_medical_1.png",
        title: "Medical services"
      },
      {
        img: "/assets/salam_medical_2.png",
        title: "Home testing"
      },
      {
        img: "/assets/salam_medical_3.png",
        title: "Doctor profiles"
      },
      {
        img: "/assets/salam_medical_4.png",
        title: "Appointment request"
      }
    ]
  },
  {
    slug: "ultrasound-battery",
    title: "ULTRASOUND BATTERY",
    kind: "Client website",
    category: "Medical equipment",
    tags: [
      "Replacement parts",
      "Batteries",
      "E-commerce"
    ],
    subtitle: "A specialist store for buyers looking for replacement batteries for ultrasound equipment.",
    overview: "For someone replacing a battery, the equipment model matters as much as the product name. The catalog puts battery options in the context of the machines they fit.",
    img: "/assets/ultrasound-battery-desktop.png",
    mobileImg: "/assets/ultrasound-battery-mobile.png",
    desktopCapture: {
      width: 2560,
      height: 4995
    },
    mobileCrop: {
      width: 720,
      height: 1403,
      position: "center 85%"
    },
    accent: "#6324FC",
    secondaryAccent: "#00E5FF",
    link: "https://ultrasoundbattery.com/"
  },
  {
    slug: "across-canada-movers",
    title: "ACROSS CANADA MOVERS",
    kind: "Client website",
    category: "Moving services",
    tags: [
      "Canada",
      "Long-distance moves",
      "Quotes"
    ],
    subtitle: "A long-distance moving website for people relocating between Canadian cities.",
    overview: "Visitors planning a move across provinces need to connect their route with the right service. The page introduces long-distance moving options and gives visitors a way to request pricing.",
    img: "/assets/across-canada-movers-featured.png",
    mobileImg: "/assets/across-canada-movers-mobile.png",
    desktopCapture: {
      width: 2545,
      height: 1277,
      scroll: false,
      fullPage: {
        src: "/assets/across-canada-movers-full.png",
        width: 2560,
        height: 6752
      }
    },
    mobileCrop: {
      width: 440,
      height: 957
    },
    accent: "#6324FC",
    secondaryAccent: "#00E5FF",
    link: "https://acrosscanadamovers.ca/"
  },
  {
    slug: "montreal-moving",
    title: "MONTREAL MOVING",
    kind: "Client website",
    category: "Moving services",
    tags: [
      "Montreal",
      "Local moving",
      "Quotes"
    ],
    subtitle: "A Montreal moving site that helps residents explore local movers and ask about pricing.",
    overview: "The opening section explains the cashback offer and invites visitors to describe their move. The following steps show how to request quotes and compare options.",
    img: "/assets/montreal-moving-featured.png",
    mobileImg: "/assets/montreal-moving-mobile.png",
    desktopCapture: {
      width: 2547,
      height: 1275,
      scroll: false,
      fullPage: {
        src: "/assets/montreal-moving-full.png",
        width: 2560,
        height: 10954
      }
    },
    mobileCrop: {
      width: 442,
      height: 954
    },
    accent: "#00E5FF",
    secondaryAccent: "#6324FC",
    link: "https://www.montrealmoving.co/"
  },
  {
    slug: "prime-ifs",
    title: "PRIME IFS",
    kind: "Client website",
    category: "Industrial supply",
    tags: [
      "B2B",
      "Hoses",
      "Expansion joints"
    ],
    subtitle: "An industrial product catalog covering flexible metal hoses, industrial hoses, and expansion joints.",
    overview: "The catalog groups parts by product family. Buyers can narrow the selection to the type of connection they need before discussing specifications with a supplier.",
    img: "/assets/prime-ifs-featured.png",
    mobileImg: "/assets/prime-ifs-mobile.png",
    desktopCapture: {
      width: 2544,
      height: 1280,
      scroll: false,
      fullPage: {
        src: "/assets/prime-ifs-full.png",
        width: 2560,
        height: 12596
      }
    },
    mobileCrop: {
      width: 441,
      height: 956
    },
    accent: "#6324FC",
    secondaryAccent: "#00E5FF",
    link: "https://prime-ifs.com/"
  },
  {
    slug: "sps-foods",
    title: "SPS FOODS",
    kind: "Client website",
    category: "Food products",
    tags: [
      "Food",
      "Product range",
      "Denmark"
    ],
    subtitle: "A Danish online grocery store with product search, shopping categories, and weekly offers.",
    overview: "Returning shoppers can search for a particular item. A shopper planning a meal can start with a category such as vegetables, rice, or flour and browse products from there.",
    img: "/assets/sps-foods-featured.png",
    mobileImg: "/assets/sps-foods-mobile.png",
    desktopCapture: {
      width: 1526,
      height: 1247,
      scroll: false
    },
    mobileCrop: {
      width: 441,
      height: 955
    },
    accent: "#FF9900",
    secondaryAccent: "#6324FC",
    link: "https://spsfoods.dk/"
  },
  {
    slug: "hostorient",
    title: "HOSTORIENT",
    kind: "Client website",
    category: "Web hosting",
    tags: [
      "Hosting plans",
      "Domains",
      "Bangladesh"
    ],
    subtitle: "A hosting website presenting domain services and hosting options in Bangladesh and the US.",
    overview: "The layout separates domain searches from hosting plans. Buyers can review the available options before choosing where to host their website.",
    img: "/assets/hostorient-featured.png",
    mobileImg: "/assets/hostorient-mobile.png",
    desktopCapture: {
      width: 2551,
      height: 1270,
      scroll: false,
      fullPage: {
        src: "/assets/hostorient-full.png",
        width: 2560,
        height: 9382
      }
    },
    mobileCrop: {
      width: 441,
      height: 953
    },
    accent: "#00E5FF",
    secondaryAccent: "#6324FC",
    link: "https://www.hostorient.com/"
  },
  {
    slug: "hexazn",
    title: "HEXAZN",
    kind: "Client website",
    category: "Web hosting",
    tags: [
      "Hosting",
      "VPS",
      "Dedicated servers"
    ],
    subtitle: "A hosting provider website covering web hosting, virtual private servers, and dedicated servers.",
    overview: "The page organizes infrastructure options by service type so visitors comparing hosting plans can distinguish shared services from a dedicated machine.",
    img: "/assets/hexazn-featured.png",
    mobileImg: "/assets/hexazn-mobile.png",
    desktopCapture: {
      width: 2546,
      height: 1280,
      scroll: false,
      fullPage: {
        src: "/assets/hexazn-full.png",
        width: 2560,
        height: 10456
      }
    },
    mobileCrop: {
      width: 440,
      height: 956
    },
    accent: "#A855F7",
    secondaryAccent: "#6324FC",
    link: "https://hexazn.com/"
  },
  {
    slug: "str-assistance",
    title: "STR ASSISTANCE",
    kind: "Client website",
    category: "Short-term rentals",
    tags: [
      "Virtual assistants",
      "Rental hosts",
      "Consultations"
    ],
    subtitle: "A website for short-term rental hosts looking for a virtual assistant to help manage their properties.",
    overview: "The opening section identifies the service and who it helps. Hosts can review the support available and schedule a call to discuss their rentals.",
    img: "/assets/str-assistance-featured.png",
    mobileImg: "/assets/str-assistance-mobile.png",
    desktopCapture: {
      width: 2540,
      height: 1276,
      scroll: false,
      fullPage: {
        src: "/assets/str-assistance-full.png",
        width: 2560,
        height: 14331
      }
    },
    mobileCrop: {
      width: 440,
      height: 956
    },
    accent: "#00E5FF",
    secondaryAccent: "#6324FC",
    link: "https://strassistance.com/"
  },
  {
    slug: "cleaning-depot",
    title: "CLEANING DEPOT",
    kind: "Template",
    category: "Industrial cleaning",
    tags: [
      "Cleaning",
      "Service pages",
      "Booking"
    ],
    subtitle: "An industrial cleaning template with service descriptions and a booking flow.",
    overview: "The design separates the cleaning options from the booking step so a facilities manager can explore the work involved before making a request.",
    img: "/assets/cleaning-depot-featured.png",
    mobileImg: "/assets/cleaning-depot-mobile.png",
    desktopCapture: {
      width: 2553,
      height: 1269,
      scroll: false,
      fullPage: {
        src: "/assets/cleaning-depot-full.png",
        width: 2560,
        height: 6432
      }
    },
    mobileCrop: {
      width: 439,
      height: 951
    },
    accent: "#FFD400",
    lightAccent: "#795300",
    secondaryAccent: "#FFAA00",
    accentForeground: "#181200",
    link: "https://cleaning-depot.netlify.app/"
  },
  {
    slug: "carpet-clean-uk",
    title: "CARPET CLEAN UK",
    kind: "Template",
    category: "Home services",
    tags: [
      "Carpet cleaning",
      "Upholstery",
      "Local services"
    ],
    subtitle: "A local service template for carpet and upholstery cleaning businesses in the UK.",
    overview: "This design helps homeowners identify the type of cleaning they need, check the service area, and find the quote request.",
    img: "/assets/carpet-clean-uk-featured.png",
    mobileImg: "/assets/carpet-clean-uk-mobile.png",
    desktopCapture: {
      width: 2553,
      height: 1230,
      scroll: false,
      fullPage: {
        src: "/assets/carpet-clean-uk-full.png",
        width: 2560,
        height: 11070
      }
    },
    mobileCrop: {
      width: 439,
      height: 956
    },
    accent: "#006AFF",
    lightAccent: "#0054C5",
    secondaryAccent: "#183665",
    accentForeground: "#FFFFFF",
    link: "https://carpet-cleanuk.netlify.app/"
  },
  {
    slug: "ironjet",
    title: "IRONJET",
    kind: "Template",
    category: "Fitness",
    tags: [
      "Gym",
      "Training",
      "Membership"
    ],
    subtitle: "A fitness club template for introducing training programs and membership options.",
    overview: "Photography introduces the club atmosphere, while the program and membership sections help visitors decide how they would like to train.",
    img: "/assets/ironjet-featured.png",
    mobileImg: "/assets/ironjet-mobile.png",
    desktopCapture: {
      width: 2555,
      height: 1272,
      scroll: false,
      fullPage: {
        src: "/assets/ironjet-full.png",
        width: 2560,
        height: 17487
      }
    },
    mobileCrop: {
      width: 442,
      height: 950
    },
    accent: "#FF5000",
    secondaryAccent: "#6324FC",
    link: "https://ironjet.netlify.app/"
  },
  {
    slug: "virtua-assistant",
    title: "VIRTUA ASSISTANT",
    kind: "Template",
    category: "Virtual staffing",
    tags: [
      "Hiring",
      "Remote teams",
      "Inquiries"
    ],
    subtitle: "A virtual assistant landing page for businesses looking for remote support.",
    overview: "The layout introduces the types of work an assistant can handle before asking visitors to discuss the support they need.",
    img: "/assets/virtua-assistant-featured.png",
    mobileImg: "/assets/virtua-assistant-mobile.png",
    desktopCapture: {
      width: 2552,
      height: 1277,
      scroll: false,
      fullPage: {
        src: "/assets/virtua-assistant-full.png",
        width: 2560,
        height: 6908
      }
    },
    mobileCrop: {
      width: 440,
      height: 958
    },
    accent: "#54B552",
    lightAccent: "#286B32",
    secondaryAccent: "#78CB75",
    accentForeground: "#091E10",
    link: "https://virtuaassistant.netlify.app/"
  },
  {
    slug: "jobnin",
    title: "JOBNIN",
    kind: "Template",
    category: "Recruiting",
    tags: [
      "Hiring",
      "Job board",
      "Job search"
    ],
    subtitle: "A job board template for browsing openings and finding relevant positions.",
    overview: "Search is the starting point for applicants. Repeated listing layouts let a reader scan openings and decide which role to explore in detail.",
    img: "/assets/jobnin-featured.png",
    mobileImg: "/assets/jobnin-mobile.png",
    desktopCapture: {
      width: 2547,
      height: 1275,
      scroll: false,
      fullPage: {
        src: "/assets/jobnin-full.png",
        width: 2560,
        height: 9279
      }
    },
    mobileCrop: {
      width: 443,
      height: 958
    },
    accent: "#249BFA",
    lightAccent: "#075B9D",
    secondaryAccent: "#77C6FF",
    accentForeground: "#061C2D",
    link: "https://job-nin.netlify.app/"
  },
  {
    slug: "trader-sme",
    title: "TRADER SME",
    kind: "Design demo",
    category: "Trading dashboard",
    tags: [
      "Fintech",
      "Dashboard",
      "Data visualization"
    ],
    subtitle: "A dashboard concept for reviewing market data and trading activity.",
    overview: "A date filter helps traders review a period of activity. The dashboard pairs summary figures with asset charts and individual trade records.",
    img: "/assets/trader-sme-featured.png",
    mobileImg: "/assets/trader-sme-mobile.png",
    desktopCapture: {
      width: 2559,
      height: 1280,
      scroll: false,
      fullPage: {
        src: "/assets/trader-sme-full.png",
        width: 2560,
        height: 1279,
        scroll: false
      }
    },
    mobileCrop: {
      width: 441,
      height: 959
    },
    accent: "#10B981",
    secondaryAccent: "#6324FC",
    link: "https://tradersme.netlify.app/"
  },
  {
    slug: "aegis",
    title: "AEGIS",
    kind: "Design demo",
    category: "Financial software",
    tags: [
      "Fintech",
      "Treasury",
      "Developer tools"
    ],
    subtitle: "A financial software concept showing treasury views, payment routing, and developer documentation.",
    overview: "The screens show how finance teams could review activity while developers explore an API. The dashboard and code examples illustrate the interface.",
    img: "/assets/aegis_hero.png",
    accent: "#0066FF",
    secondaryAccent: "#00E5FF",
    link: "https://aegis-fintech.netlify.app/",
    gallery: [
      {
        img: "/assets/aegis_hero.png",
        title: "Landing page"
      },
      {
        img: "/assets/aegis_dashboard.png",
        title: "Treasury dashboard"
      },
      {
        img: "/assets/aegis_api.png",
        title: "API overview"
      },
      {
        img: "/assets/aegis_routing.png",
        title: "Payment routing"
      },
      {
        img: "/assets/aegis_fraud.png",
        title: "Fraud controls"
      },
      {
        img: "/assets/aegis_developer.png",
        title: "Developer docs"
      }
    ]
  },
  {
    slug: "odyssey",
    title: "ODYSSEY",
    kind: "Design demo",
    category: "Business software",
    tags: [
      "Workspaces",
      "Analytics",
      "Permissions"
    ],
    subtitle: "A workspace management demo for teams switching between organizations.",
    overview: "A team member can explore a workspace and its reports, while the administration screens show where roles and settings would live.",
    img: "/assets/odyssey.png",
    accent: "#8B5CF6",
    secondaryAccent: "#6324FC",
    link: "https://odyssey-zeta-rouge.vercel.app/",
    gallery: [
      {
        img: "/assets/odyssey.png",
        title: "Dashboard"
      },
      {
        img: "/assets/odyssey_1.png",
        title: "Workspaces"
      },
      {
        img: "/assets/odyssey_2.png",
        title: "Reports"
      },
      {
        img: "/assets/odyssey_3.png",
        title: "Roles and permissions"
      },
      {
        img: "/assets/odyssey_4.png",
        title: "Settings"
      }
    ]
  },
  {
    slug: "purrfect-hub",
    title: "PURRFECT HUB",
    kind: "Design demo",
    category: "Pet adoption",
    tags: [
      "Pet profiles",
      "Adoption",
      "Care guides"
    ],
    subtitle: "A pet adoption concept that brings animal profiles and adoption information together.",
    overview: "The discovery screen introduces available pets. Profile cards lead into information about the adoption process and ways to support the organization.",
    img: "/assets/purrfect-hub.png",
    accent: "#10B981",
    secondaryAccent: "#052e16",
    link: "https://purrfect-hub.netlify.app/",
    gallery: [
      {
        img: "/assets/purrfect_hub_1.png",
        title: "Pet discovery"
      },
      {
        img: "/assets/purrfect_hub_2.png",
        title: "Pet profiles"
      },
      {
        img: "/assets/purrfect_hub_3.png",
        title: "Adoption steps"
      },
      {
        img: "/assets/purrfect_hub_4.png",
        title: "Support options"
      }
    ]
  },
  {
    slug: "pawsome",
    title: "PAWSOME",
    kind: "Design demo",
    category: "Pet supplies",
    tags: [
      "E-commerce",
      "Product discovery",
      "Pet care"
    ],
    subtitle: "A pet store concept for browsing supplies and finding products for a particular pet.",
    overview: "Product categories give shoppers a familiar place to start. The breed selector illustrates a second path for someone choosing products for a specific pet.",
    img: "/assets/pawsome.png",
    accent: "#FF7052",
    secondaryAccent: "#F59E0B",
    link: "https://pawsome-buddy.netlify.app/",
    gallery: [
      {
        img: "/assets/pawsome.png",
        title: "Store design"
      },
      {
        img: "/assets/pawsome_1.png",
        title: "Product categories"
      },
      {
        img: "/assets/pawsome_2.png",
        title: "Featured items"
      },
      {
        img: "/assets/pawsome_3.png",
        title: "Breed selector"
      },
      {
        img: "/assets/pawsome_4.png",
        title: "Community section"
      }
    ]
  },
  {
    slug: "exhaust-clean",
    title: "EXHAUST CLEAN",
    kind: "Design demo",
    category: "Automotive services",
    tags: [
      "Vehicle selection",
      "Diesel engines",
      "Service inquiries"
    ],
    subtitle: "An Australian automotive service concept for diesel exhaust cleaning.",
    overview: "The design uses vehicle categories to guide drivers toward a relevant service. The service and contact screens show where a driver could ask about a specific vehicle.",
    img: "/assets/exhaust-clean.png",
    accent: "#10B981",
    secondaryAccent: "#064E3B",
    link: "https://exhaust-cleaning.netlify.app/",
    gallery: [
      {
        img: "/assets/exhaust_clean_1.png",
        title: "Homepage"
      },
      {
        img: "/assets/exhaust_clean_2.png",
        title: "Service options"
      },
      {
        img: "/assets/exhaust_clean_3.png",
        title: "Vehicle selection"
      },
      {
        img: "/assets/exhaust_clean_4.png",
        title: "Company information"
      }
    ]
  },
  {
    slug: "velocity",
    title: "VELOCITY",
    kind: "Design demo",
    category: "Payments software",
    tags: [
      "Fintech",
      "Ledgers",
      "Developer tools"
    ],
    subtitle: "A payments interface concept with wallet views, transaction records, and developer examples.",
    overview: "The screens put a transaction in context by showing the wallet, its activity, and the API a developer might use to initiate a payout.",
    img: "/assets/velocity.png",
    mobileImg: "/assets/velocity_phone_view.png",
    accent: "#00E5FF",
    secondaryAccent: "#0066FF",
    link: "https://velocity-fintech.netlify.app/",
    gallery: [
      {
        img: "/assets/velocity.png",
        title: "Overview"
      },
      {
        img: "/assets/velocity_1.png",
        title: "Payout API"
      },
      {
        img: "/assets/velocity_2.png",
        title: "Transaction ledger"
      },
      {
        img: "/assets/velocity_3.png",
        title: "Wallets"
      },
      {
        img: "/assets/velocity_4.png",
        title: "Pricing and webhooks"
      }
    ]
  },
  {
    slug: "incode",
    title: "INCODE SAAS",
    kind: "Design demo",
    category: "Developer tools",
    tags: [
      "SaaS",
      "Cloud tools",
      "Landing page"
    ],
    subtitle: "A landing page concept for a cloud development platform, shown through desktop and phone screens.",
    overview: "The layout introduces the developer tools before directing readers to documentation. The phone view condenses the same product story for a smaller screen.",
    img: "/assets/incode.png",
    mobileImg: "/assets/InCode Neon Tech Smartphone Showcase.jpg",
    accent: "#8B5CF6",
    secondaryAccent: "#00E5FF",
    gallery: [
      {
        img: "/assets/incode_1.png",
        title: "Introduction"
      },
      {
        img: "/assets/incode_2.png",
        title: "Developer tools"
      },
      {
        img: "/assets/incode_3.png",
        title: "Documentation links"
      },
      {
        img: "/assets/InCode Neon Tech Smartphone Showcase.jpg",
        title: "Phone layout"
      }
    ]
  },
  {
    slug: "dev-api",
    title: "DEV API",
    kind: "Design demo",
    category: "Developer tools",
    tags: [
      "API",
      "Documentation",
      "Code examples"
    ],
    subtitle: "A developer platform concept with an API playground, pricing, and release notes.",
    overview: "The example request and playground show how developers might explore the product before reading about plans and recent changes.",
    img: "/assets/dev-api.png",
    accent: "#00FF66",
    secondaryAccent: "#00E5FF",
    link: "https://devapi-saas.netlify.app/",
    gallery: [
      {
        img: "/assets/dev-api.png",
        title: "API introduction"
      },
      {
        img: "/assets/devapi_1.png",
        title: "Infrastructure"
      },
      {
        img: "/assets/devapi_2.png",
        title: "Platform features"
      },
      {
        img: "/assets/devapi_3.png",
        title: "API playground"
      },
      {
        img: "/assets/devapi_4.png",
        title: "Pricing and releases"
      }
    ]
  },
  {
    slug: "nexus-esports",
    title: "NEXUS ESPORTS",
    kind: "Design demo",
    category: "Esports",
    tags: [
      "Gaming",
      "Team roster",
      "Video"
    ],
    subtitle: "An esports team concept that brings broadcasts, player profiles, and match videos into one site.",
    overview: "The layout gives fans different starting points depending on whether they want to watch a stream, learn about the team, or catch up on highlights.",
    img: "/assets/nexus_esports.png",
    mobileImg: "/assets/nexus_esports_phone_view.png",
    accent: "#FF2D55",
    secondaryAccent: "#00E5FF",
    link: "https://nexus-esports.netlify.app/",
    gallery: [
      {
        img: "/assets/nexus_esports.png",
        title: "Team homepage"
      },
      {
        img: "/assets/nexus_esports_1.png",
        title: "Broadcasts"
      },
      {
        img: "/assets/nexus_esports_3.png",
        title: "Player roster"
      },
      {
        img: "/assets/nexus_esports_4.png",
        title: "Video library"
      },
      {
        img: "/assets/nexus_esports_7.png",
        title: "Community"
      }
    ]
  },
  {
    slug: "novacore-esports",
    title: "NOVACORE ESPORTS",
    kind: "Design demo",
    category: "Esports",
    tags: [
      "Gaming",
      "Match center",
      "Tournaments"
    ],
    subtitle: "An esports interface concept built around match schedules, tournament information, and player profiles.",
    overview: "A match center separates fixtures from player details so fans can find an upcoming event or explore the lineup at their own pace.",
    img: "/assets/novacore.png",
    mobileImg: "/assets/novacore_phone_view.png",
    accent: "#00FF66",
    secondaryAccent: "#00E5FF",
    link: "https://novacore-esport.netlify.app/",
    gallery: [
      {
        img: "/assets/novacore.png",
        title: "Team homepage"
      },
      {
        img: "/assets/novacore_1.png",
        title: "Match center"
      },
      {
        img: "/assets/novacore_2.png",
        title: "Team roster"
      },
      {
        img: "/assets/novacore_3.png",
        title: "Tournaments"
      }
    ]
  },
  {
    slug: "themesjet",
    title: "THEMES JET",
    kind: "Injaazh product",
    category: "Digital marketplace",
    tags: [
      "Website templates",
      "Product discovery",
      "WordPress"
    ],
    subtitle: "A marketplace for browsing website templates, digital products, and design services.",
    overview: "The marketplace separates ready-made products from custom services. Visitors can explore templates by platform or find help adapting a design to their needs.",
    img: "/assets/themes-jet.png",
    mobileImg: "/assets/themesjet_phone_view.png",
    accent: "#6324FC",
    secondaryAccent: "#00E5FF",
    link: "https://themesjet.com",
    gallery: [
      {
        img: "/assets/themesjet_1.png",
        title: "Marketplace"
      },
      {
        img: "/assets/themesjet_2.png",
        title: "Custom services"
      },
      {
        img: "/assets/themesjet_3.png",
        title: "Platforms"
      },
      {
        img: "/assets/themesjet_4.png",
        title: "Community"
      },
      {
        img: "/assets/themesjet_phone_view.png",
        title: "Phone layout"
      }
    ]
  }
];

export function projectLinkLabel(project: CatalogProject) {
  if (project.kind === "Client website") return "Visit website";
  if (project.kind === "Template") return "Preview template";
  if (project.kind === "Design demo") return "Open demo";
  return "Visit product";
}

export function getProject(slug: string) {
  return catalogProjects.find(project => project.slug === slug);
}

export function getAllProjectSlugs() {
  return catalogProjects.map(project => project.slug);
}
