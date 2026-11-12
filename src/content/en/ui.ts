/** UI copy (English). Adding a locale later means adding a sibling file, not touching components. */
export const ui = {
  nav: {
    team: "The Team",
    drivers: "Our Drivers",
    racing: "Racing Programme",
    stories: "Latest Stories",
    partners: "Partners",
  },
  a11y: {
    skipToContent: "Skip to content",
    home: "B.C Racing — home",
    mainNav: "Main",
    footerNav: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    social: "B.C Racing on social media",
  },
  home: {
    heroLabel: "Featured",
    partners: "Partners",
    slideOf: (n: number, total: number) => `${n} of ${total}`,
    goToSlide: (n: number) => `Show slide ${n}`,
    pause: "Pause slideshow",
    play: "Play slideshow",
  },
  pages: {
    eyebrow: "B.C Racing",
    team: {
      intro: (name: string, positioning: string, series: string) => `${name} is ${positioning}, competing in ${series}.`,
      whoWeAre: "Who we are",
      people: "The people",
      next: "Meet our drivers",
    },
    drivers: {
      emptyTitle: "Driver profiles coming soon",
      emptyBody: "Our driver line-up will be introduced here.",
      emptyCta: "Discover the team",
      highlights: "Highlights",
      number: (n: string) => `No. ${n}`,
    },
    racing: {
      competingIn: (series: string) => `Competing in ${series}.`,
      series: "The series",
      car: "The car",
      season2026: "2026 season",
      calendar2027: "2027 calendar",
      next: "Latest stories",
      results: { round: "Round", circuit: "Circuit", date: "Date", race: "Race", position: "Pos", classPosition: "Class" },
    },
    partners: {
      title: "Title partner",
      others: "Partners",
    },
    stories: {
      emptyTitle: "No stories yet",
      emptyBody: "Race reports and team news will appear here.",
      emptyCta: "Discover the team",
      followCta: (network: string) => `Follow us on ${network}`,
      all: "All stories",
      newer: "Newer story",
      older: "Older story",
    },
    notFound: {
      body: "This page doesn't exist or has moved.",
      cta: "Back home",
    },
  },
  footer: {
    wordmark: "B.C Racing",
    rights: "B.C Racing. All rights reserved.",
  },
} as const;
