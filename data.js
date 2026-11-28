/*
 * DEMO DATA — fictional sample content for a gym website.
 * Replace every detail with the real gym's verified information before launch.
 *
 * Clearly marked placeholders ([Add ...]) are intentional: reviews, prices
 * and ratings must never be invented. The trainer names and short bios below
 * are fictional samples supplied for this demo and are marked as such on the
 * page. Replace them with verified profiles before launch. Photos are
 * copyright-free Unsplash stock, documented in images/README.md.
 *
 * The phone and WhatsApp numbers below point to the demo owner's number so the
 * buttons work during an in-person pitch. Change them for each real client.
 */
window.SITE_DATA = {
  meta: {
    isFictionalSample: true,
    sampleNote: "Fictional sample gym — replace every detail with the real gym's verified information.",
    imageNote: "Stock photos from Unsplash, used for layout only — replace with verified gym photos."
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
    rating: "[Add rating]",          // kept in data only; not shown until verified
    reviewCount: "[Add review count]",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Indiranagar%2C%20Bengaluru%2C%20India"
  },

  developer: {
    name: "Molla Rahil Ajam",
    number: "9641100957"
  },

  /*
   * Note strings below (priceNote, trainersNote, gallerySubtitle, etc.) stay
   * in this file as replacement reminders only. They are deliberately not
   * rendered on the page, so the demo reads like a finished website.
   */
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
    trainersNote: "[Fictional trainer names and bios — replace with the real team's verified details]",

    galleryTitle: "Inside the gym",
    gallerySubtitle: "[Stock photos for demo — replace with verified gym photos]",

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

  /* Fictional sample names and roles — clearly marked as such on the page. */
  trainers: [
    {
      name: "Arjun Mehta",
      role: "Strength coach",
      focus: "Plans lifting sessions and checks your form.",
      image: "images/trainer-1.webp",
      tone: "a"
    },
    {
      name: "Neha Rao",
      role: "Conditioning coach",
      focus: "Keeps group sessions steady and focused.",
      image: "images/trainer-2.webp",
      tone: "b"
    },
    {
      name: "Vikram Shetty",
      role: "Yoga & mobility",
      focus: "Leads stretching and mobility work.",
      image: "images/trainer-3.webp",
      tone: "c"
    }
  ],

  /* Stock photos documented in images/README.md — not real gym photos. */
  gallery: [
    { tag: "Weights", label: "Weights floor", image: "images/gallery-1.webp", tone: "a" },
    { tag: "Training", label: "Training session", image: "images/gallery-2.webp", tone: "b" },
    { tag: "Inside", label: "Free weights", image: "images/gallery-3.webp", tone: "c" },
    { tag: "Inside", label: "Gym floor", image: "images/gallery-4.webp", tone: "d" },
    { tag: "Studio", label: "Studio corner", image: "images/gallery-5.webp", tone: "e" },
    { tag: "Coaching", label: "Coached session", image: "images/gallery-6.webp", tone: "f" }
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
