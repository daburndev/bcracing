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
  footer: {
    wordmark: "B.C Racing",
    rights: "B.C Racing. All rights reserved.",
  },
} as const;
