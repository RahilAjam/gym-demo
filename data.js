/*
 * DEMO DATA — fictional sample content for a gym website.
 * Replace every detail with the real gym's verified information before launch.
 *
 * Clearly marked placeholders ([Add ...]) are intentional: reviews, prices,
 * trainer names and ratings must never be invented. Fill them in only with
 * information the client has supplied and verified.
 *
 * The phone and WhatsApp numbers below point to the demo owner's number so the
 * buttons work during an in-person pitch. Change them for each real client.
 */
window.SITE_DATA = {
  meta: {
    isFictionalSample: true,
    sampleNote: "Fictional sample gym — replace every detail with the real gym's verified information."
  },

  business: {
    name: "Pulse Fitness",
    tagline: "Train hard, feel good, stay consistent.",
    intro: "A neighbourhood gym in Indiranagar. Coached sessions, a well-kept floor, and a plan that fits your week.",
    phone: "+91 96411 00957",
    whatsapp: "919641100957",
    whatsappMessage: "Hi Pulse Fitness, I would like to book a free trial/visit. Please let me know the timings.",
    address: "12 Demo Street, Indiranagar, Bengaluru 560038",
    locality: "Indiranagar, Bengaluru",
    rating: "[Add rating]",
    reviewCount: "[Add review count]",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Indiranagar%2C%20Bengaluru%2C%20India"
  },

  developer: {
    name: "Molla Rahil Ajam",
    number: "9641100957"
  },

  labels: {
    pageTitle: "Pulse Fitness — Demo website",
    skipToContent: "Skip to content",

    heroEyebrow: "Strength studio · Indiranagar",
    heroHeadline: "Show up. Get stronger. Come back tomorrow.",
    heroCta: "Book a free trial/visit on WhatsApp",
    heroSecondary: "Call now",
    ratingLabel: "Rating",
    highlightsTitle: "What you get",

    servicesTitle: "Services & prices",
    servicesSubtitle: "Pick a category to see what is usually included and what it costs.",
    servicesTabsLabel: "Price categories",
    priceNote: "[Sample prices — replace with the gym's verified rates]",
    enquireLabel: "Ask on WhatsApp",

    trainersTitle: "Meet the coaches",
    trainersSubtitle: "The people who will plan your sessions and keep you moving.",

    galleryTitle: "Inside the gym",
    gallerySubtitle: "[Add real gym photos — these tiles are placeholders]",

    packagesTitle: "Pick your plan",
    packagesSubtitle: "Start light or go all in. Every plan is built around your week.",
    featuredTag: "Most popular",
    packageCta: "Choose this plan",
    packageNote: "[Sample plans and prices — replace with verified details]",

    timingsTitle: "Open hours",
    timingsSubtitle: "Drop in for a session or book a slot that suits you.",
    closedLabel: "Closed",
    timingsNote: "[Add any note, e.g. Peak hours get busy — message before you visit]",

    reviewsTitle: "What members say",
    reviewsSubtitle: "[Reviews below are placeholders — add real, verified reviews]",

    mapTitle: "Find us",
    mapSubtitle: "We are in Indiranagar, close to the metro. Message us if you need the exact gate.",
    addressTitle: "Address",
    directions: "Get directions",

    call: "Call",
    whatsapp: "WhatsApp",
    footerNotePrefix: "Demo website by ",
    sampleNote: "Fictional sample gym — replace every detail with the real gym's verified information.",
    scrollHint: "Scroll to explore",

    navServices: "Services",
    navCoaches: "Coaches",
    navPlans: "Plans",
    navHours: "Hours",
    navReviews: "Reviews",
    navContact: "Contact",
    menuOpen: "Menu",
    menuClose: "Close",
    loading: "Loading",
    openNow: "Open now",
    closedNow: "Closed now",
    todayLabel: "Today",
    contactTitle: "Contact",
    contactEyebrow: "Say hello",
    servicesLinkLabel: "Services",
    reviewsPrev: "Previous review",
    reviewsNext: "Next review",
    aboutEyebrow: "About",
    aboutCta: "See plans"
  },

  hero: {
    highlights: ["Strength training", "Personal coaching", "Early morning slots"]
  },

  /* Each tab holds a price list. Prices are deliberately marked placeholders. */
  serviceTabs: [
    {
      id: "memberships",
      label: "Memberships",
      items: [
        { name: "Monthly membership", detail: "Gym floor access and a basic plan", price: "[Add price, e.g. ₹2,999/mo]" },
        { name: "Quarterly membership", detail: "Three months with a check-in each month", price: "[Add price, e.g. ₹7,999/3mo]" },
        { name: "Annual membership", detail: "Twelve months with a plan review each quarter", price: "[Add price, e.g. ₹24,999/yr]" }
      ]
    },
    {
      id: "training",
      label: "Training",
      items: [
        { name: "Personal training", detail: "One-to-one session with a coach", price: "[Add price, e.g. ₹1,200/session]" },
        { name: "Small group training", detail: "Four people, coached together", price: "[Add price, e.g. ₹800/session]" },
        { name: "Form check", detail: "A single session to fix technique", price: "[Add price, e.g. ₹700/session]" }
      ]
    },
    {
      id: "addons",
      label: "Add-ons",
      items: [
        { name: "Diet plan", detail: "A simple plan built around your routine", price: "[Add price, e.g. ₹1,500]" },
        { name: "Recovery session", detail: "Stretching and mobility work", price: "[Add price, e.g. ₹600/session]" },
        { name: "Locker facility", detail: "Your own locker for the term", price: "[Add price, e.g. ₹500/term]" }
      ]
    }
  ],

  /* Names and bios are placeholders until the gym supplies real profiles. */
  trainers: [
    {
      name: "[Add trainer name]",
      role: "[Add role, e.g. Strength coach]",
      focus: "[Add one line about their experience]",
      tone: "a"
    },
    {
      name: "[Add trainer name]",
      role: "[Add role, e.g. Conditioning coach]",
      focus: "[Add one line about their experience]",
      tone: "b"
    },
    {
      name: "[Add trainer name]",
      role: "[Add role, e.g. Yoga & mobility]",
      focus: "[Add one line about their experience]",
      tone: "c"
    }
  ],

  gallery: [
    { tag: "Before", label: "[Add photo caption]", tone: "a" },
    { tag: "After", label: "[Add photo caption]", tone: "b" },
    { tag: "Inside", label: "[Add photo caption]", tone: "c" },
    { tag: "Inside", label: "[Add photo caption]", tone: "d" },
    { tag: "Training", label: "[Add photo caption]", tone: "e" },
    { tag: "Training", label: "[Add photo caption]", tone: "f" }
  ],

  /* One card is highlighted with featured: true. */
  packages: [
    {
      name: "Starter",
      price: "[Add price]",
      per: "[Add period, e.g. per month]",
      blurb: "[Add one line about who this plan suits]",
      features: ["[Add inclusion]", "[Add inclusion]", "[Add inclusion]"],
      featured: false
    },
    {
      name: "Transform",
      price: "[Add price]",
      per: "[Add period, e.g. per month]",
      blurb: "[Add one line about who this plan suits]",
      features: ["[Add inclusion]", "[Add inclusion]", "[Add inclusion]", "[Add inclusion]"],
      featured: true
    },
    {
      name: "Pro",
      price: "[Add price]",
      per: "[Add period, e.g. per month]",
      blurb: "[Add one line about who this plan suits]",
      features: ["[Add inclusion]", "[Add inclusion]", "[Add inclusion]", "[Add inclusion]"]
    }
  ],

  timings: [
    { day: "Monday", slots: ["5:00 AM – 10:00 PM"] },
    { day: "Tuesday", slots: ["5:00 AM – 10:00 PM"] },
    { day: "Wednesday", slots: ["5:00 AM – 10:00 PM"] },
    { day: "Thursday", slots: ["5:00 AM – 10:00 PM"] },
    { day: "Friday", slots: ["5:00 AM – 10:00 PM"] },
    { day: "Saturday", slots: ["6:00 AM – 9:00 PM"] },
    { day: "Sunday", slots: ["7:00 AM – 8:00 PM"] }
  ],

  reviews: [
    { text: "[Add real review — one short line about the gym]", author: "[Add reviewer name]" },
    { text: "[Add real review — one short line about the coaching]", author: "[Add reviewer name]" },
    { text: "[Add real review — one short line about the results]", author: "[Add reviewer name]" }
  ]
};
