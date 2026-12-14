export type ProjectCard = { href: string; name: string; blurb: string; thumb: string; external?: boolean };
export type Section = { id: string; title: string; cards: ProjectCard[] };

// This profile URL carries his personal handle, which the public-identity
// rule otherwise keeps off the site. Daniel accepted it here on 15 November
// 2026 ("musescore link being personal handle is OK ish"): it has been linked
// from the hero since before that rule, and his LinkedIn links the same profile.
// Swap in a handle-free address if MuseScore offers one. Changing it here
// changes every MuseScore link on the homepage.
// Numeric profile URL: survives username changes and keeps the personal
// handle off the page (musescore.com may still redirect to it).
export const MUSESCORE_URL = "https://musescore.com/user/3321261";

// Steady, Just Fits and Talks are static pages served from this same
// origin, so they are ordinary navigations. Down the Line is served on this
// origin too, by a Cloudflare Worker routed at /down-the-line (its builds sit
// behind a password). PianoRoom, MuseScore, BYOself, Reclaim and Fourspell live
// on their own domains.
export const SECTIONS: Section[] = [
  {
    id: "apps",
    title: "Apps",
    cards: [
      {
        href: "/steady/",
        name: "Steady",
        blurb: "A calm metronome and tuner for iPhone and Android.",
        thumb: "/apps/steady.webp",
      },
      {
        href: "https://whatsonmydisk.com/",
        name: "Reclaim Disk Space",
        blurb: "See what is using the space on your Mac.",
        thumb: "/apps/reclaim.webp",
        external: true,
      },
      {
        href: "https://byoself.com",
        name: "BYOself",
        blurb: "Holds what your AI agents need you to decide. In private testing.",
        thumb: "/apps/byoself.webp",
        external: true,
      },
      {
        href: "/livepad/",
        name: "LivePad",
        blurb: "Draw and talk, and pictures come. In the making.",
        thumb: "/apps/livepad.webp",
      },
    ],
  },
  {
    id: "music",
    title: "Music",
    cards: [
      {
        href: "https://pianoroom.live",
        name: "PianoRoom",
        blurb: "Play piano with a friend online, in real time.",
        thumb: "/apps/pianoroom.webp",
        external: true,
      },
      {
        href: MUSESCORE_URL,
        name: "Compositions",
        blurb: "Original piano pieces, with scores on MuseScore.",
        thumb: "/apps/musescore.webp",
        external: true,
      },
    ],
  },
  {
    id: "games",
    title: "Games",
    cards: [
      // Down the Line first: the bigger, longer game (Daniel, 2026-11-15).
      {
        href: "/down-the-line/",
        name: "Down the Line",
        blurb: "Co-op horror on a steam train across the outback at night.",
        thumb: "/apps/downtheline.webp",
      },
      {
        href: "/just-fits/",
        name: "Just Fits",
        blurb: "Grow a shape, let go, fit the hole. On iPhone, iPad and Android.",
        thumb: "/apps/justfits.webp",
      },
      {
        href: "https://fourspell.com/",
        name: "Fourspell",
        blurb: "A daily word game on a grid of sixteen letters. In private testing.",
        thumb: "/apps/fourspell.webp",
        external: true,
      },
    ],
  },
  {
    id: "talks",
    title: "Talks",
    cards: [
      {
        href: "/talks/",
        name: "SREcon talks",
        blurb: "Monitoring Jira at scale, from SREcon APAC and Americas.",
        thumb: "/apps/talks.webp",
      },
    ],
  },
];
