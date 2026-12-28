export type ProjectCategory = 'All' | 'Lyrical' | 'Motion Design' | 'Commercial' | 'Party';

export interface ReelCut {
  id: string;
  timecodeStart: number; // seconds
  timecodeEnd: number;
  title: string;
  client: string;
  discipline: string;
  fps: string;
  ratio: string;
  image: string;
  video: string;
  portrait?: boolean;
  alt: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  duration: string;
  aspect: 'wide' | 'square';
  featured?: boolean;
  image: string;
  video: string;
  portraitVideo?: boolean;
  alt: string;
  summary: string;
  challenge: string;
  craftNote: string;
  deliverables: string[];
  credits: { role: string; name: string }[];
  metrics: { label: string; value: string }[];
  palette: [string, string, string];
}

export interface LutPreset {
  id: string;
  name: string;
  description: string;
  temperature: string;
  contrast: number;
  saturate: number;
  brightness: number;
  sepia: number;
  hueRotate: number;
  tintOverlay: string;
}

export interface DisciplineItem {
  number: string;
  title: string;
  summary: string;
  details: string[];
  turnaround: string;
  previewImage: string;
  previewVideo: string;
  portraitVideo?: boolean;
  previewAlt: string;
  frameLabel: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

// 100% real uploaded videos & frames extracted directly from the uploaded edits
export const MEDIA = {
  shikariVideo: '/assets/aistudio/shikari_web.mp4',
  shikariPoster: '/assets/aistudio/shikari_poster.jpg',
  shikariGradeStill: '/assets/aistudio/shikari_grade_still.jpg',

  gulaboVideo: '/assets/aistudio/gulabo_web.mp4',
  gulaboPoster: '/assets/aistudio/gulabo_poster.jpg',

  kokaVideo: '/assets/aistudio/koka_web.mp4',
  kokaPoster: '/assets/aistudio/koka_poster.jpg',

  partyVideo: '/assets/aistudio/party_halloween_web.mp4',
  partyPoster: '/assets/aistudio/party_halloween_poster.jpg',

  callerdeskVideo: '/assets/aistudio/callerdesk_ad_web.mp4',
  callerdeskPoster: '/assets/aistudio/callerdesk_ad_poster.jpg',

  callerdeskLeadsVideo: '/assets/aistudio/callerdesk_leads_web.mp4',
  callerdeskLeadsPoster: '/assets/aistudio/callerdesk_leads_poster.jpg',

  redBookVideo: '/assets/aistudio/red_book_web.mp4',
  redBookPoster: '/assets/aistudio/red_book_poster.jpg',
} as const;

export const HERO_REEL_CUTS: ReelCut[] = [
  {
    id: 'cut-1',
    timecodeStart: 0,
    timecodeEnd: 20,
    title: 'Shikari — Lyrical Edit',
    client: 'KP Visuals',
    discipline: 'Glass Shatter · 3D Type',
    fps: '30 fps',
    ratio: '4:3',
    image: MEDIA.shikariPoster,
    video: MEDIA.shikariVideo,
    alt: 'Shikari lyrical edit with extruded crimson typography and glass shatter transitions',
    note: 'Glass shatter intro, extruded crimson display type, and wireframe tracking',
  },
  {
    id: 'cut-2',
    timecodeStart: 20,
    timecodeEnd: 40,
    title: 'Gulabo — Kinetic Edit',
    client: 'Yashu × Arpit Bala',
    discipline: 'Glitch VFX · Lyric Film',
    fps: '30 fps',
    ratio: '4:3',
    image: MEDIA.gulaboPoster,
    video: MEDIA.gulaboVideo,
    alt: 'Gulabo kinetic typography edit with rose composites and glitch transitions',
    note: 'Displacement glitch sweeps layered with monochrome subject cutouts',
  },
  {
    id: 'cut-3',
    timecodeStart: 40,
    timecodeEnd: 60,
    title: 'Koka Mexico — Lyrical Cut',
    client: 'KP Visuals',
    discipline: 'Speed-Ramp · Chromatic Type',
    fps: '30 fps',
    ratio: '4:3',
    image: MEDIA.kokaPoster,
    video: MEDIA.kokaVideo,
    alt: 'Koka Mexico lyrical cut featuring vertical stencil typography and whip-pan wipes',
    note: 'Directional whip-pan blurs paired with stacked kinetic phrasing',
  },
  {
    id: 'cut-4',
    timecodeStart: 60,
    timecodeEnd: 80,
    title: 'Halloween Party Edit',
    client: 'Event Aftermovie',
    discipline: '9:16 Vertical · Beat Cuts',
    fps: '30 fps',
    ratio: '9:16',
    image: MEDIA.partyPoster,
    video: MEDIA.partyVideo,
    portrait: true,
    alt: 'Vertical 9:16 Halloween party aftermovie with costumes and group finale',
    note: 'High-energy event recap cut tightly to the vocal drop and balloon outro',
  },
];

export const STUDIO_METRICS = [
  { value: '7', label: 'Original edits showcased directly from our timeline' },
  { value: '30 fps', label: 'Smooth kinetic frame pacing across lyric and ad reels' },
  { value: '9:16 / 4:3', label: 'Mastered for both vertical feeds and widescreen reels' },
  { value: '48h', label: 'Fast first assembly turnaround on custom edit briefs' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shikari-lyrical',
    index: '01',
    title: 'Shikari — Lyrical Edit',
    client: 'KP Visuals Original',
    category: 'Lyrical',
    year: '2026',
    duration: '00:21',
    aspect: 'wide',
    featured: true,
    image: MEDIA.shikariPoster,
    video: MEDIA.shikariVideo,
    alt: 'Shikari lyrical edit with bold extruded crimson type and glass shatter effects',
    summary: 'High-voltage lyrical visual built with glass-shatter mask reveals, extruded crimson display typography, speed-ramped wipes, and 3D orbital tracking overlays.',
    challenge: 'Deliver aggressive beat-synced impact across every line while keeping bold typography crisp behind moving subjects.',
    craftNote: 'Layered fractured alpha mattes, rotoscoped depth passes, strobe kinetic slams, and dashed 3D camera-solved orbit paths locked to the beat.',
    deliverables: ['Master Lyrical Cut', '3D Title Reveal', 'Glitch Logo Outro'],
    credits: [
      { role: 'Editor & Motion', name: 'KP Visuals' },
      { role: 'Format', name: '4:3 Master' },
      { role: 'Style', name: 'Kinetic Typography' },
    ],
    metrics: [
      { label: 'Frame rate', value: '30 fps' },
      { label: 'Runtime', value: '00:21 sec' },
    ],
    palette: ['#0B0B0D', '#E12D39', '#38D6F5'],
  },
  {
    id: 'gulabo-motion-edit',
    index: '02',
    title: 'Gulabo — Kinetic Edit',
    client: 'Yashu × Arpit Bala',
    category: 'Motion Design',
    year: '2026',
    duration: '00:17',
    aspect: 'square',
    image: MEDIA.gulaboPoster,
    video: MEDIA.gulaboVideo,
    alt: 'Kinetic typography motion graphic edit featuring glitch transitions, bold crimson type, and rose composites',
    summary: 'Expressive kinetic lyric edit blending glitch displacement, chromatic sweeps, bold display typography, and beat-locked rose composites.',
    challenge: 'Sync frame-tight emotional typography to every vocal cadence without losing visual legibility across rapid transitions.',
    craftNote: 'Combined custom displacement maps, high-contrast monochrome subject cutouts, and kinetic camera push-ins locked to track harmonics.',
    deliverables: ['Master Motion Edit', 'Typography System', 'Social Cutdown'],
    credits: [
      { role: 'Motion Editor', name: 'Yashu' },
      { role: 'Song Credit', name: 'Arpit Bala' },
      { role: 'Studio', name: 'KP Visuals' },
    ],
    metrics: [
      { label: 'Frame rate', value: '30 fps' },
      { label: 'Runtime', value: '00:17 sec' },
    ],
    palette: ['#1A0B10', '#E12D66', '#F4F2EE'],
  },
  {
    id: 'koka-lyrical',
    index: '03',
    title: 'Koka Mexico — Lyrical Cut',
    client: 'KP Visuals Original',
    category: 'Lyrical',
    year: '2026',
    duration: '00:20',
    aspect: 'square',
    image: MEDIA.kokaPoster,
    video: MEDIA.kokaVideo,
    alt: 'Koka Mexico lyrical cut featuring vertical stencil typography and whip-pan wipes',
    summary: 'High-tempo lyrical visual mixing neon chromatic glows, bold vertical mask cutouts, directional whip-pan blurs, and frame-locked car reveals.',
    challenge: 'Maintain non-stop visual momentum between indoor chandelier shots, vertical stencil reveals, and exterior car scenes.',
    craftNote: 'Used directional whip-pan blurs, dual-layer condensed + script typography stacks, and crisp red color pops matched on movement.',
    deliverables: ['Master Lyrical Cut', 'Transition Pack', 'Motion Typography'],
    credits: [
      { role: 'Editor & Motion', name: 'KP Visuals' },
      { role: 'Format', name: '4:3 Master' },
      { role: 'Pacing', name: 'Speed-Ramp' },
    ],
    metrics: [
      { label: 'Frame rate', value: '30 fps' },
      { label: 'Runtime', value: '00:20 sec' },
    ],
    palette: ['#0F1013', '#E63946', '#D946EF'],
  },
  {
    id: 'party-halloween-reel',
    index: '04',
    title: 'Halloween Party Edit',
    client: 'Event Aftermovie',
    category: 'Party',
    year: '2026',
    duration: '00:30',
    aspect: 'square',
    image: MEDIA.partyPoster,
    video: MEDIA.partyVideo,
    portraitVideo: true,
    alt: 'Vertical 9:16 Halloween party aftermovie featuring venue decor, costumes, games, and group finale',
    summary: 'High-energy vertical aftermovie capturing venue setup, costume makeup prep, party games, and a beat-drop finale in thirty tight seconds.',
    challenge: 'Turn candid office event footage into a cohesive, punchy reel built for maximum mobile retention.',
    craftNote: 'Structured around rhythmic match-cuts, fast macro prop flashes, and a clean jump-scare transition into the group balloon toss outro.',
    deliverables: ['9:16 Vertical Reel', 'Sound-Synced Cuts', 'Color Polish'],
    credits: [
      { role: 'Event Editor', name: 'KP Visuals' },
      { role: 'Format', name: '9:16 Vertical' },
      { role: 'Duration', name: '00:30 sec' },
    ],
    metrics: [
      { label: 'Aspect ratio', value: '9:16 HD' },
      { label: 'Runtime', value: '00:30 sec' },
    ],
    palette: ['#120E0B', '#F97316', '#F4F2EE'],
  },
  {
    id: 'callerdesk-meta-ad',
    index: '05',
    title: 'Caller Desk — Meta Ad',
    client: 'Caller Desk',
    category: 'Commercial',
    year: '2026',
    duration: '00:52',
    aspect: 'square',
    image: MEDIA.callerdeskPoster,
    video: MEDIA.callerdeskVideo,
    portraitVideo: true,
    alt: 'Vertical 9:16 Meta performance ad featuring animated lead counters, Smart IVR flow, Auto Dialer mockups, and dashboard callouts for Caller Desk',
    summary: 'High-converting 9:16 Meta ad edit pairing live presenter footage with animated UI overlays, lead-flow graphics, Auto Dialer mockups, and Smart IVR storytelling.',
    challenge: 'Explain a B2B cloud telephony platform inside 52 vertical seconds without losing pace or viewer retention on mobile feeds.',
    craftNote: 'Built floating glassmorphic tracking badges, animated spreadsheet chaos, mobile dialer demos, and zoomed dashboard SLA callouts synced to the script.',
    deliverables: ['52s Vertical Ad', 'UI Motion Graphics Pack', 'CTA Hook Variants'],
    credits: [
      { role: 'Editor & Motion', name: 'KP Visuals' },
      { role: 'Client', name: 'Caller Desk' },
      { role: 'Format', name: '9:16 Meta Ad' },
    ],
    metrics: [
      { label: 'Aspect ratio', value: '9:16 HD' },
      { label: 'Runtime', value: '00:52 sec' },
    ],
    palette: ['#0E0E11', '#E62E4D', '#F4F2EE'],
  },
  {
    id: 'callerdesk-hot-leads',
    index: '06',
    title: 'Hot Sales Leads — UI Reel',
    client: 'Caller Desk',
    category: 'Commercial',
    year: '2026',
    duration: '00:28',
    aspect: 'square',
    image: MEDIA.callerdeskLeadsPoster,
    video: MEDIA.callerdeskLeadsVideo,
    portraitVideo: true,
    alt: 'Vertical 9:16 SaaS motion graphics ad showing missed call alerts, buying signal visualizations, and hot lead priority cards',
    summary: 'Pure kinetic UI motion ad visualizing missed-call leakage, repeat call signals, and smart lead prioritization with sleek crimson-and-white transitions.',
    challenge: 'Make abstract call analytics feel urgent, tactile, and crystal clear inside a fast 28-second vertical reel.',
    craftNote: 'Animated incoming/missed call cards, sweeping iris zoom transitions, floating signal charts, and priority selection callouts timed strictly to voiceover beats.',
    deliverables: ['28s Vertical Motion Ad', 'UI Component Animation', 'CTA End Card'],
    credits: [
      { role: 'Motion Design', name: 'KP Visuals' },
      { role: 'Client', name: 'Caller Desk' },
      { role: 'Format', name: '9:16 UI Reel' },
    ],
    metrics: [
      { label: 'Aspect ratio', value: '9:16 HD' },
      { label: 'Runtime', value: '00:28 sec' },
    ],
    palette: ['#9A0B24', '#F4F2EE', '#10B981'],
  },
  {
    id: 'little-red-book-explainer',
    index: '07',
    title: 'Little Red Book — Explainer',
    client: 'Caller Desk Sales Stories',
    category: 'Motion Design',
    year: '2026',
    duration: '00:38',
    aspect: 'square',
    image: MEDIA.redBookPoster,
    video: MEDIA.redBookVideo,
    portraitVideo: true,
    alt: 'Vertical 9:16 animated storytelling explainer breaking down The Little Red Book of Selling with 3D book animations and kinetic type',
    summary: 'Story-driven animated explainer breaking down Jeffrey Gitomer’s sales classic using 3D book renders, floating chat callouts, and kinetic lesson cards.',
    challenge: 'Keep viewers hooked across a 38-second educational breakdown with non-stop visual metaphor transitions.',
    craftNote: 'Combined isometric 3D book flips, globe lead networks, phone pitch UI scenes, animated balance scales, and stamped contract closures synced to narration.',
    deliverables: ['38s Animated Explainer', '3D Book & UI Scenes', 'Series Template'],
    credits: [
      { role: 'Motion & Edit', name: 'KP Visuals' },
      { role: 'Series', name: 'Sales Stories' },
      { role: 'Format', name: '9:16 Explainer' },
    ],
    metrics: [
      { label: 'Aspect ratio', value: '9:16 HD' },
      { label: 'Runtime', value: '00:38 sec' },
    ],
    palette: ['#2B1810', '#DC2626', '#F4EFE6'],
  },
];

export const LUT_PRESETS: LutPreset[] = [
  {
    id: 'kodak-2383',
    name: 'Kodak 2383 Warm',
    description: 'Deep obsidian toe with amber highlight roll-off for narrative edits.',
    temperature: '5400K · +08 Warm',
    contrast: 1.24,
    saturate: 1.18,
    brightness: 0.96,
    sepia: 0.14,
    hueRotate: -6,
    tintOverlay: 'radial-gradient(circle at 18% 35%, rgba(255,140,66,0.22), rgba(10,16,28,0.28))',
  },
  {
    id: 'bleach-bypass',
    name: 'Bleach Bypass',
    description: 'Desaturated silver-retention look engineered for sharp lyrical cuts.',
    temperature: '4700K · Metallic',
    contrast: 1.42,
    saturate: 0.56,
    brightness: 0.92,
    sepia: 0.08,
    hueRotate: -12,
    tintOverlay: 'linear-gradient(125deg, rgba(16,22,28,0.34), rgba(255,220,180,0.08))',
  },
  {
    id: 'nocturne-slate',
    name: 'Nocturne Slate',
    description: 'Cool steel shadows balanced against punchy crimson and amber accents.',
    temperature: '4100K · Split-Tone',
    contrast: 1.28,
    saturate: 1.08,
    brightness: 0.94,
    sepia: 0.04,
    hueRotate: 14,
    tintOverlay: 'linear-gradient(180deg, rgba(14,34,52,0.28), rgba(255,95,45,0.14))',
  },
  {
    id: 'silver-gelatin',
    name: 'Silver Gelatin',
    description: 'Archival monochrome print curve with luminous mid-tone separation.',
    temperature: 'Mono · Rich Contrast',
    contrast: 1.38,
    saturate: 0,
    brightness: 1.02,
    sepia: 0,
    hueRotate: 0,
    tintOverlay: 'radial-gradient(circle at 50% 50%, transparent 45%, rgba(0,0,0,0.35) 100%)',
  },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    number: '01',
    title: 'Lyrical & Music Edits',
    summary: 'Beat-locked kinetic typography, glass-shatter mask reveals, speed-ramped transitions, and 3D tracking synced to every vocal hit.',
    details: ['3D Extruded Type', 'Beat-Synced Flash Cuts', 'Chromatic Glitch VFX', 'Custom Outro Reveals'],
    turnaround: '2–4 days per cut',
    previewImage: MEDIA.shikariPoster,
    previewVideo: MEDIA.shikariVideo,
    previewAlt: 'Shikari lyrical edit with bold extruded crimson type',
    frameLabel: 'Lyrical Showcase',
  },
  {
    number: '02',
    title: 'Kinetic Motion Design',
    summary: 'Layered compositing, custom displacement glitch transitions, monochrome subject cutouts, and dynamic type choreography.',
    details: ['Title & Lyric Sequences', 'Displacement Glitch VFX', 'Roto & Depth Masking', 'Custom Easing Curves'],
    turnaround: '3–6 days per package',
    previewImage: MEDIA.gulaboPoster,
    previewVideo: MEDIA.gulaboVideo,
    previewAlt: 'Gulabo kinetic typography and glitch motion graphic edit preview',
    frameLabel: 'Kinetic Type & Glitch VFX',
  },
  {
    number: '03',
    title: 'Commercial & Meta Ad Edits',
    summary: 'Performance-driven vertical ads combining presenter footage with crisp UI mockups, animated counters, and high-retention hooks.',
    details: ['9:16 Meta & Reel Ads', 'Animated UI Mockups', 'Glassmorphic Callouts', 'Script-Synced Graphics'],
    turnaround: '2–5 days per ad',
    previewImage: MEDIA.callerdeskPoster,
    previewVideo: MEDIA.callerdeskVideo,
    portraitVideo: true,
    previewAlt: 'Caller Desk vertical Meta ad with animated UI motion graphics',
    frameLabel: '9:16 Performance Ad',
  },
  {
    number: '04',
    title: 'Event & Party Aftermovies',
    summary: 'Punchy vertical event recaps engineered to bottle crowd energy, candid reactions, and high-impact beat drops.',
    details: ['Vertical Reel Aftermovies', 'Match-Cut Transitions', 'Music Beat Syncing', 'Mobile-Ready Color Polish'],
    turnaround: '1–3 days per recap',
    previewImage: MEDIA.partyPoster,
    previewVideo: MEDIA.partyVideo,
    portraitVideo: true,
    previewAlt: 'Halloween party edit vertical reel preview',
    frameLabel: 'Event Aftermovie',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: 'KP Visuals turned our raw presenter footage into a razor-sharp Meta ad packed with smooth UI motion graphics that actually holds attention.',
    author: 'Caller Desk Team',
    role: 'Growth & Performance',
    company: 'Caller Desk',
    outcome: '52s vertical ad with animated UI & Smart IVR flow',
  },
  {
    quote: 'Every lyric hit, speed-ramp, and glitch transition lands right on the beat with zero clunky presets or filler frames.',
    author: 'Yashu',
    role: 'Creative Collaborator',
    company: 'KP Visuals Collective',
    outcome: 'Delivered across lyrical, motion, and event formats',
  },
];
