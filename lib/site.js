/**
 * ---------------------------------------------------------------------------
 * OWASP CUJ - single source of truth for all site content.
 *
 * Everything a chapter officer is likely to change lives here, so the React
 * components stay untouched. Anything wrapped in [SQUARE BRACKETS] is a
 * placeholder that must be replaced before going live.
 * ---------------------------------------------------------------------------
 */

export const siteConfig = {
  name: 'OWASP CUJ',
  longName: 'OWASP Student Chapter - Central University of Jammu',
  university: 'Central University of Jammu',
  // Year the chapter was officially recognised by the OWASP Foundation.
  founded: '2026',
  tagline: "Securing Tomorrow's Applications, Today",
  intro:
    'A student-led security community at Central University of Jammu building real-world offensive and defensive skills - through workshops, CTFs, open-source contribution and hands-on projects.',
  description:
    'The official OWASP Student Chapter at Central University of Jammu. We run application-security workshops, Capture The Flag competitions, bug bounty sessions and hackathons for students across every branch.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://owaspcujammu.vercel.app',
  email: 'owaspcujammu@gmail.com',
  address: {
    line1: 'Central University of Jammu, Rahya-Suchani (Bagla)',
    line2: 'District Samba, Jammu & Kashmir - 181143, India',
  },
  /**
   * Wide chapter wordmark (header, hero, footer), as a background-free pair.
   *
   * Background-free PNGs generated from source artwork in /public/brand.
   * `dark` keeps the white line art; `light` turns it navy (#0a1c40) so it
   * stays legible on a white page. Both carry the same blue accent (#4775d1).
   *
   * To swap the artwork, replace both files and update the size below.
   *
   * Set this to `null` to fall back to the built-in shield mark; the hero
   * also falls back on its own if either file goes missing.
   */
  heroLogo: {
    dark: '/brand/chapter-wasp-v2-dark.png',
    light: '/brand/chapter-wasp-v2-light.png',
    width: 823,
    height: 256,
    alt: 'Chapter WASP - OWASP Student Chapter at Central University of Jammu',
  },
  owaspChapterUrl: 'https://owasp.org/chapters/central-university-jammu',
  owaspFoundationUrl: 'https://owasp.org/',
  // Community invite links. Not shown on the site at the moment - Join Us
  // shows the membership form instead.
  community: {
    whatsapp: 'https://chat.whatsapp.com/B7jiHm17SLZ3yqdxLBIkn7',
    discord: 'https://discord.gg/kc6suNdqs',
  },
  /**
   * Google Forms. Paste each form's link from Google Forms (Send -> link
   * icon).
   * - membership: shown in the Join Us section (empty: a "registrations open
   *   soon" note with the chapter email).
   * - query: embedded in the Contact section in place of the contact form
   *   (empty: the built-in contact form).
   */
  forms: {
    membership: 'https://docs.google.com/forms/d/e/1FAIpQLSdpmldd8DjQSfafL3lFiRLsrMRmJf4QNJFzBtdMppSnBkuydA/viewform',
    query: '',
  },
  /**
   * Chapter social profiles. Keys must match components/SocialIcons.jsx;
   * order here is the order the icons render in the footer and contact card.
   * Add `linkedin` and `github` back once those accounts exist - a wrong or
   * dead profile link is worse than no icon.
   */
  socials: {
    facebook: 'https://www.facebook.com/share/p/19gB18YTp3/',
    instagram: 'https://www.instagram.com/owaspcujammu',
    twitter: 'https://x.com/OWASPCUJammu',
  },
};

/**
 * `icon` names map to lucide-react icons in components/Navbar.jsx. The desktop
 * header shows the icon alone (label via tooltip + aria-label); the mobile
 * menu and the footer still use the text label.
 */
export const navLinks = [
  { label: 'Home', href: '#home', icon: 'Home' },
  { label: 'About', href: '#about', icon: 'Info' },
  { label: 'Missions', href: '#activities', icon: 'Target' },
  { label: 'Events', href: '#events', icon: 'CalendarDays' },
  { label: 'Gallery', href: '#gallery', icon: 'Camera' },
  { label: 'Team', href: '#team', icon: 'Users' },
  { label: 'Join Us', href: '#join', icon: 'UserPlus' },
  { label: 'Contact', href: '#contact', icon: 'Mail' },
];

/** Hero rotating words for the typewriter line. */
export const heroKeywords = [
  'AppSec',
  'Capture The Flag',
  'Bug Bounty',
  'Open Source',
  'DevSecOps',
];

/** Section 3 - What we do. `detail` is revealed by the "Show more" toggle. */
export const activities = [
  {
    icon: 'ShieldCheck',
    title: 'Web & App Security Workshops',
    summary:
      'Hands-on labs built around the OWASP Top 10 - injection, broken access control, SSRF and friends - attacked and then patched in the same session.',
    detail:
      'Every workshop runs against a deliberately vulnerable target (Juice Shop, DVWA or a purpose-built lab) inside a sandboxed environment. You break the app with Burp Suite, trace the root cause in the source, then ship the fix and re-test it. No prior security background needed - we start from HTTP fundamentals and build up.',
  },
  {
    icon: 'Flag',
    title: 'Capture The Flag (CTF)',
    summary:
      'Weekly practice rooms plus our own campus-wide CTF, covering web exploitation, cryptography, forensics, reversing and OSINT.',
  },
  {
    icon: 'Bug',
    title: 'Bug Bounty Sessions',
    summary:
      'Responsible-disclosure clinics: recon methodology, report writing, and how to turn a finding into a paid, ethical submission.',
    detail:
      'Sessions cover scope reading, asset discovery, automation with sane rate limits, and the discipline of staying strictly inside authorised targets. We review anonymised real reports line by line - what earned a bounty, what was closed as informative, and why. Program rules and ethics are non-negotiable ground rules here.',
  },
  {
    icon: 'Terminal',
    title: 'Cybersecurity Bootcamps',
    summary:
      'Multi-week intensive tracks that take a complete beginner from Linux and networking basics to a working security toolchain.',
    detail:
      'A structured semester track: Linux and shell, networking and TCP/IP, scripting in Python and Bash, threat modelling, then a specialisation of your choice - AppSec, cloud security, or blue-team detection. Each cohort closes with a graded capstone assessed by seniors and our faculty coordinator.',
  },
  {
    icon: 'Code2',
    title: 'Hackathons & Build Sprints',
    summary:
      'Weekend sprints where teams ship a secure-by-design product - and then get it stress-tested by another team.',
  },
  {
    icon: 'Mic',
    title: 'Guest Tech Talks',
    summary:
      'Practitioners from industry, OWASP chapter leaders and alumni share what security work actually looks like day to day.',
    detail:
      'Fireside sessions with penetration testers, security engineers, SOC analysts and researchers - covering their toolchains, career paths, which certifications are worth the money, and the interview loops they have sat on both sides of. Recordings and slides are archived for members who cannot attend live.',
  },
];

/** Section 4 - Why join. */
export const missionPoints = [
  {
    icon: 'CalendarClock',
    title: 'Regular Meetups',
    body: 'Consistent weekly sessions on campus - never a club that goes quiet after the first month.',
  },
  {
    icon: 'Wrench',
    title: 'Hands-on Skill Development',
    body: 'Labs, live tooling and real targets in a safe sandbox. You learn by doing, not by watching slides.',
  },
  {
    icon: 'Rocket',
    title: 'Real Project Experience',
    body: 'Contribute to open-source security tooling and chapter projects that live on a public GitHub profile.',
  },
  {
    icon: 'Users',
    title: 'Mentorship & Alumni Network',
    body: 'Seniors, alumni and industry mentors who review your work, your resume and your interview prep.',
  },
  {
    icon: 'Palette',
    title: 'Design & Content Opportunities',
    body: 'Not a coder? Drive our design, writing, outreach and event production - every chapter needs it.',
  },
  {
    icon: 'Trophy',
    title: 'Flagship Events',
    body: 'Lead or compete in our annual CTF and hackathon, and represent CUJ at inter-college competitions.',
  },
];

/**
 * Section 5 - Events.
 * `status`: 'upcoming' | 'past'
 * `banner`: optional path under /public/events (e.g. '/events/ctf-2026.jpg').
 *           Leave null to render the marked [ADD EVENT BANNER] placeholder tile.
 */
export const events = [
  {
    title: 'Black Basta CTF',
    date: '2026-11-27',
    location: 'Computer Lab Prefab, CUJ',
    status: 'past',
    tag: 'Flagship',
    description:
      'A 4-hour campus-wide jeopardy CTF(Capture the flag) with beginner and open tracks. Web, crypto, forensics, reversing and OSINT categories, with prizes and full solution write-ups afterwards.',
    banner: '/events/black-basta-ctf.jpg',
    // Album id in `galleries` below - adds a "View photos" link to this card.
    gallery: 'black-basta-ctf',
  },
  {
    title: 'OWASP Top 10 - Hands-on Lab',
    // null = announced but not scheduled; the card reads 'Date coming soon'
    date: null,
    location: 'Online (link shared with members)',
    status: 'upcoming',
    tag: 'Workshop',
    description:
      'Exploit and then remediate each of the OWASP Top 10 categories against a deliberately vulnerable application. Bring a laptop with Burp Suite Community installed.',
    banner: null,
  },
  {
    title: 'Chapter Kickoff & Orientation',
    date: '2026-10-05',
    location: 'Prefab, Department of Computer Science & Engineering',
    status: 'past',
    tag: 'Meetup',
    description:
      'Our opening session of the semester: what OWASP is, what the chapter is building this year, how the teams are structured, and how to join one.',
    banner: '/events/chapter-kickoff.png',
    // Album id in `galleries` below - adds a "View photos" link to this card.
    gallery: 'chapter-kickoff',
  },
];

/**
 * Section - Gallery. One album per event, newest first; the first album is the
 * one shown when the page loads, and tabs appear once there is more than one.
 *
 * To add an album: put the photos in /public/gallery/<id>/ and add an entry
 * here. `width` and `height` are each file's real pixel size - they let the
 * grid reserve the right space before a photo loads, so nothing jumps around.
 * `alt` describes the photo for screen readers and is never shown. Add
 * `caption` to show a line of text under the photo in the full-size view.
 */
export const galleries = [
  {
    id: 'black-basta-ctf',
    title: 'Black Basta CTF',
    date: '2026-11-27',
    location: 'Computer Lab Prefab, CUJ',
    photos: [
      { src: '/gallery/black-basta-ctf/01.jpg', width: 1280, height: 960, alt: "Black Basta CTF participants and organisers with the Chapter WASP banner outside the lab" },
      { src: '/gallery/black-basta-ctf/02.jpg', width: 1600, height: 725, alt: "The live scoreboard on the main screen, with the Chapter WASP banner beside it" },
      { src: '/gallery/black-basta-ctf/03.jpg', width: 1600, height: 725, alt: "Participants working on challenges while an organiser helps one team" },
      { src: '/gallery/black-basta-ctf/04.jpg', width: 1600, height: 725, alt: "Participants at their workstations, one screen showing the Black Basta challenge portal" },
      { src: '/gallery/black-basta-ctf/05.jpg', width: 1600, height: 725, alt: "Rows of participants solving challenges in the computer lab" },
      { src: '/gallery/black-basta-ctf/06.jpg', width: 1600, height: 725, alt: "A wide view of the lab during the competition" },
      { src: '/gallery/black-basta-ctf/07.jpg', width: 1600, height: 725, alt: "Organisers keeping an eye on the live scoreboard at the front of the lab" },
      { src: '/gallery/black-basta-ctf/08.jpg', width: 1600, height: 725, alt: "Close-up of the live scoreboard charting each crew's points over time" },
      { src: '/gallery/black-basta-ctf/09.jpg', width: 1600, height: 725, alt: "Team members in front of the live scoreboard" },
      { src: '/gallery/black-basta-ctf/10.jpg', width: 1280, height: 960, alt: "The organising team with Dr. Jasvinder Pal Sir after the event", caption: "The organising team with Dr. Jasvinder Pal Sir" },
      { src: '/gallery/black-basta-ctf/11.jpg', width: 1280, height: 960, alt: "The organising team after the event", caption: "The organising team" },
    ],
  },
  {
    id: 'chapter-kickoff',
    title: 'Chapter Kickoff & Orientation',
    date: '2026-10-05',
    location: 'Prefab, Department of Computer Science & Engineering',
    photos: [
      { src: '/gallery/chapter-kickoff/01.jpg', width: 722, height: 1600, alt: "A chapter member presenting the current team openings at the kickoff" },
      { src: '/gallery/chapter-kickoff/02.jpg', width: 722, height: 1600, alt: "Chapter members presenting the Join the community slide to students" },
      { src: '/gallery/chapter-kickoff/03.jpg', width: 1600, height: 721, alt: "Chapter members inviting students to join the WhatsApp community" },
      { src: '/gallery/chapter-kickoff/04.jpg', width: 1600, height: 721, alt: "Introducing the people behind OWASP CUJ to students in the lab" },
      { src: '/gallery/chapter-kickoff/05.jpg', width: 1600, height: 721, alt: "Students listening during the Chapter Kickoff and Orientation" },
    ],
  },
];

/**
 * Section 6 - Team.
 * `photo`: optional path under /public/team (e.g. '/team/president.jpg').
 *          Leave null to render an initials avatar with an [ADD PHOTO] marker.
 */
export const facultyCoordinator = {
  name: 'Dr Jasvinder Pal Singh',
  role: 'Faculty Coordinator',
  department: 'Department of Computer Science & Information Technology',
  photo: '/team/jasvinder-pal-singh.jpg',
  socials: { linkedin: 'https://www.linkedin.com/in/dr-jasvinder-pal-singh-b8028938/', github: null },
};

/*
 * `id` must be unique - it is the React list key. Roles are not, since there
 * are two Co-Leads.
 *
 * Array order is render order in components/Team.jsx: the President and the
 * two Co-Leads first, then the department leads.
 *
 * `name: null` marks an open position: the card reads "To be selected soon"
 * and hides the social links. To fill a role, set a name and add its socials.
 */
export const coreTeam = [
  {
    id: 'president',
    name: 'Purushottam Kumar',
    role: 'Chapter Leader',
    photo: '/team/purushottam-k.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/purushottam-k-08a414383/',
      github: 'https://github.com/purushottamcuj62045-alt',
    },
  },
  {
    id: 'co-lead-1',
    name: 'Parth Sharma',
    role: 'Co-Lead',
    photo: '/team/parth-sharma.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/parth-sharma-641814386/',
      github: 'https://github.com/Parth-Sharma-25',
    },
  },
  {
    id: 'co-lead-2',
    name: 'Shristi Nayak',
    role: 'Co-Lead',
    photo: '/team/shristi-nayak.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/shristi-nayak-426a21383/',
      github: 'https://github.com/shristinayak18-bit',
    },
  },
  {
    id: 'technical-lead',
    name: 'Anuj Kumar',
    role: 'Technical Lead',
    photo: '/team/technical-lead.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/anuj-kumar18b',
      github: 'https://github.com/AnujKumar-tech',
    },
  },
  {
    id: 'ctf-lead',
    name: 'Darsh Dhawan',
    role: 'CTF Lead',
    photo: '/team/ctf-lead.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/darshdhawan/',
      github: 'https://github.com/DarshDhawan',
    },
  },
  {
    id: 'social-marketing-lead',
    name: 'Parthiv',
    role: 'Social & Marketing Lead',
    photo: '/team/social-marketing-lead.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/parthiv-jimmy-ab9628383',
      github: 'https://github.com/dcparthiv-ai',
    },
  },
  {
    id: 'operations-lead',
    name: 'Devanshi Rajput',
    role: 'Operations Lead',
    photo: '/team/operations-lead.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/devanshi-rajput-984458384',
      github: 'https://github.com/devanshi27-ra',
    },
  },
  {
    id: 'operations-secretary',
    name: 'Hansini Nalli',
    role: 'Operations Secretary',
    photo: '/team/operations-secretary.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/hansini-nalli-09278b1b6',
      github: 'https://github.com/H-20122112',
    },
  },
];

