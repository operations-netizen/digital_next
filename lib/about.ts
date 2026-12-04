// About page content. Uses the group's real, established figures where they
// exist (see impactStats / timeline in site.ts) and clearly-marked, editable
// data elsewhere. Nothing here fabricates people, offices, or awards:
// sections whose arrays are empty simply do not render.

import type { ReactNode } from 'react'

// ── Leadership ────────────────────────────────────────────────────────────
// Empty by default - the Leadership section is hidden until real members are
// added. No stock photos: a member without a `photo` renders an initials
// monogram. Fill this in with real people before relying on the section.
export interface LeaderMember {
  name: string
  role: string
  bio: string
  /** Path under /public to a real headshot, or omit for an initials monogram. */
  photo?: string
  linkedin?: string
}

// Portraits are placeholders (initials monogram) until real headshots are
// added - set `photo` on any member to swap in a real image.
export const groupLeadership: LeaderMember[] = [
  {
    name: 'Vaibhav Kakkar',
    role: 'Founder & Group CEO',
    bio: 'Leads the long-term vision of Digital Next, driving strategy, innovation, and sustainable growth across the entire group.',
    photo: '/team/vaibhav-kakkar.png',
  },
  {
    name: 'Raghav Tayal',
    role: 'Group COO',
    bio: 'Oversees group operations, R&D, delivery excellence, and cross-brand execution throughout the Digital Next ecosystem.',
    photo: '/team/raghav-tayal.jpg',
  },
  {
    name: 'Tarun Gogia',
    role: 'Group Director of People Operations',
    bio: 'Leads business strategy, processes, and resource and financial planning, equipping every brand with resources and software.',
    photo: '/team/tarun-gogia.png',
  },
  {
    name: 'Mudassir',
    role: 'Finance & Accounts Head',
    bio: 'Oversees financial planning, governance, reporting, and commercial operations across the Digital Next group.',
    photo: '/team/mudassir.png',
  },
]

export const brandLeadership: LeaderMember[] = [
  {
    name: 'Dawood Bukhari',
    role: 'CEO - Digital Web Solutions',
    bio: 'Leads enterprise digital marketing initiatives with a focus on strategy, client partnerships, and long-term business growth.',
    photo: '/team/dawood-bukhari.png',
  },
  {
    name: 'Sahil Kakkar',
    role: 'CEO - RankWatch',
    bio: 'Leads product vision, engineering, and innovation for RankWatch, building intelligent SEO software used by businesses worldwide.',
    photo: '/team/sahil-kakkar.png',
  },
  {
    name: 'Yulia Aslamova',
    role: 'CEO - CollabX',
    bio: 'Leads brand development, partnerships, AI initiatives, and team growth across CollabX.',
    photo: '/team/yulia-aslamova.png',
  },
  {
    name: 'Abhishek Bazieal',
    role: 'Director & Partner - SmegoWeb (NZ)',
    bio: 'Partners on the New Zealand venture, leading its operations and business growth, and helping SMBs achieve measurable digital success.',
    photo: '/team/abhishek-bazieal.png',
  },
]

// ── Global presence ───────────────────────────────────────────────────────
// Countries the group operates across, per section 7 of the internal Company
// Reference Document (July 2026): Gurugram & Noida (India, primary delivery
// hubs), Newark DE and Anaheim CA (USA), Epping NSW (Australia), and Auckland
// (New Zealand). The document also lists a Manchester office; the UK is
// deliberately excluded from all public-facing copy.
export const locations = [
  'India',
  'United States',
  'Australia',
  'New Zealand',
]

// ── Technology ────────────────────────────────────────────────────────────
// Tools and platforms used across the group (client-provided). Trim to only
// those actually in use before publishing.
/** Platforms used across the group, with what each is used for. */
export const techStack: { name: string; role: string }[] = [
  { name: 'AWS', role: 'Cloud infrastructure' },
  { name: 'Google Cloud', role: 'Cloud & data' },
  { name: 'Cloudflare', role: 'Edge & security' },
  { name: 'OpenAI', role: 'AI models' },
  { name: 'GitHub', role: 'Code & delivery' },
  { name: 'Microsoft', role: 'Workplace' },
  { name: 'HubSpot', role: 'CRM & marketing' },
  { name: 'MongoDB', role: 'Databases' },
]

// ── Life at Digital Next ──────────────────────────────────────────────────
// Real photography from the office, launches and events. `shape` sets the
// tile in the gallery's bento grid: 'wide' (2 cols), 'tall' (2 rows),
// 'feature' (2 x 2). Captions describe the moment, not the people.
export interface LifeFrame {
  caption: string
  tag: 'Events' | 'Office' | 'Launches'
  image: string
  shape?: 'wide' | 'tall' | 'feature'
}

export const lifeFrames: LifeFrame[] = [
  { caption: 'The whole team, outside the office', tag: 'Office', image: '/life/team-outside.jpg', shape: 'feature' },
  { caption: 'Launching Digital PR Unfiltered', tag: 'Launches', image: '/life/book-launch-portrait.jpg', shape: 'tall' },
  { caption: 'The office floor', tag: 'Office', image: '/life/office-floor.jpg', shape: 'wide' },
  { caption: 'The DWS booth', tag: 'Events', image: '/life/dws-booth.jpg', shape: 'tall' },
  { caption: 'Conversations at the summit', tag: 'Events', image: '/life/summit-conversation.jpg', shape: 'wide' },
  { caption: 'At the booth', tag: 'Events', image: '/life/dws-booth-duo.jpg', shape: 'tall' },
  { caption: 'Book launch at the office', tag: 'Launches', image: '/life/book-launch-office.jpg', shape: 'tall' },
  { caption: 'Between sprints', tag: 'Office', image: '/life/office-breakout.jpg', shape: 'wide' },
  { caption: 'Halloween at the office', tag: 'Office', image: '/life/office-halloween.jpg', shape: 'wide' },
  { caption: 'The CollabX floor', tag: 'Office', image: '/life/collabx-floor.jpg' },
  { caption: 'Heads down at CollabX', tag: 'Office', image: '/life/collabx-desks.jpg' },
  { caption: 'The CollabX team at work', tag: 'Office', image: '/life/collabx-team.jpg', shape: 'tall' },
  { caption: 'Foosball in the lounge', tag: 'Office', image: '/life/office-lounge.jpg', shape: 'feature' },
  { caption: 'The team on the floor', tag: 'Office', image: '/life/office-team.jpg', shape: 'wide' },
  { caption: 'Desks under the quote wall', tag: 'Office', image: '/life/office-desk-rows.jpg', shape: 'wide' },
  { caption: 'Talking shop', tag: 'Events', image: '/life/summit-talk.jpg', shape: 'wide' },
  { caption: 'Meeting the community', tag: 'Events', image: '/life/dws-booth-guest.jpg', shape: 'tall' },
]

// ── Awards ────────────────────────────────────────────────────────────────
// Empty by default - the Awards section is hidden until real recognitions are
// added. Do not invent awards.
export interface Award {
  title: string
  org: string
  year: string
}

export const awards: Award[] = []

// ── Looking ahead ─────────────────────────────────────────────────────────
export const lookingAhead: { lead: string; body: ReactNode }[] = [
  {
    lead: 'More brands, held longer.',
    body: 'We will keep founding and acquiring internet businesses - and keep them well past the point most groups would sell.',
  },
  {
    lead: 'A deeper shared platform.',
    body: 'Every brand inherits more each year: better infrastructure, sharper hiring, and technology that compounds across the group.',
  },
  {
    lead: 'Patient by design.',
    body: 'The next decade is measured in durability and cash flow, not headlines, building the internet brands that are still here in twenty years.',
  },
]
